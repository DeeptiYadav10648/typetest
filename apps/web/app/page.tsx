"use client";

import {
  ArrowDown,
  ArrowRight,
  Check,
  Clock3,
  CircleUserRound,
  Crown,
  DoorOpen,
  Flag,
  Flame,
  Gauge,
  Gamepad2,
  Menu,
  Play,
  RotateCcw,
  Route,
  Sparkles,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import HubScreen, { type HubView, type SessionResult } from "@/components/hub-screens";
import HubWorldScene from "@/components/hub-world-scene";
import RacingScene from "@/components/racing-scene";
import WorldScene from "@/components/world-scene";
import { modes, type ModeId, type PlayableModeId } from "@/lib/modes";
import {
  generateWordsForMode,
  STORY_WORD_COUNT,
  type PromptOptions,
} from "@/lib/game-content";
import {
  playModeEffect,
  setSoundEnabled as setAudioEnabled,
  setSoundMode,
  stopSounds,
} from "@/lib/sound";
import {
  getRaceProgress,
  getTypingAccuracy,
  getTypingRawWpm,
  getTypingWpm,
  scoreTypedInput,
} from "@/lib/typing-engine";

type GameStatus = "ready" | "racing" | "finished" | "failed";
type TestType = "story" | "time" | "words";

type TestSettings = {
  testType: TestType;
  duration: number;
  wordCount: number;
  punctuation: boolean;
  numbers: boolean;
};

function promptOptions(settings: TestSettings): PromptOptions {
  return {
    wordCount: settings.testType === "time"
      ? 1000
      : settings.testType === "words"
        ? settings.wordCount
        : STORY_WORD_COUNT,
    punctuation: settings.punctuation,
    numbers: settings.numbers,
  };
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

function formatClock(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

export default function Home() {
  const [selectedMode, setSelectedMode] = useState<ModeId>("racing");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [soundError, setSoundError] = useState("");
  const [raceStatus, setRaceStatus] = useState<GameStatus>("ready");
  const [wordIndex, setWordIndex] = useState(0);
  const [entry, setEntry] = useState("");
  const [completedEntries, setCompletedEntries] = useState<string[]>([]);
  const [activeWords, setActiveWords] = useState(() =>
    generateWordsForMode("racing", { wordCount: STORY_WORD_COUNT }),
  );
  const [testType, setTestType] = useState<TestType>("story");
  const [testDuration, setTestDuration] = useState(30);
  const [testWordCount, setTestWordCount] = useState(25);
  const [punctuationEnabled, setPunctuationEnabled] = useState(false);
  const [numbersEnabled, setNumbersEnabled] = useState(false);
  const [correctKeys, setCorrectKeys] = useState(0);
  const [totalKeys, setTotalKeys] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [health, setHealth] = useState(5);
  const [mainView, setMainView] = useState<HubView>("home");
  const [sessionResults, setSessionResults] = useState<SessionResult[]>([]);
  const [lastResult, setLastResult] = useState<SessionResult | null>(null);
  const [roomCode, setRoomCode] = useState("");
  const [roomAction, setRoomAction] = useState<"created" | "entered" | null>(null);
  const [roomInput, setRoomInput] = useState("");
  const [gameOpen, setGameOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const metricsRef = useRef({ correctCharacters: 0, typedCharacters: 0, elapsedSeconds: 0 });
  const gameMode = useMemo(
    () => modes.find((mode) => mode.id === selectedMode) ?? modes[0],
    [selectedMode],
  );
  const progress = getRaceProgress(wordIndex, activeWords.length);
  const wpm = getTypingWpm(correctKeys, elapsed);
  const rawWpm = getTypingRawWpm(totalKeys, elapsed);
  const accuracy = getTypingAccuracy(correctKeys, totalKeys);
  const racePosition = progress >= 75 ? 1 : progress >= 45 ? 2 : progress >= 15 ? 3 : 4;
  const worldStatus = {
    tower: { label: "CURRENT FLOOR", value: `${Math.min(wordIndex + 1, activeWords.length)} / ${activeWords.length}` },
    dungeon: { label: "HEARTS LEFT", value: `${health} / 5` },
    space: { label: "TARGETS", value: `${wordIndex} / ${activeWords.length}` },
    zombie: { label: "HEARTS LEFT", value: `${health} / 5` },
    parkour: { label: "CHECKPOINT", value: `${Math.min(Math.floor(wordIndex / 5) + 1, 4)} / 4` },
    treasure: { label: "RELICS FOUND", value: `${wordIndex} / ${activeWords.length}` },
    battle: { label: "WIN STREAK", value: `${Math.min(wordIndex, 5)}x` },
  }[selectedMode === "racing" ? "tower" : selectedMode];
  const practiceGrid = [
    { name: "NeonNova", avatar: "N", style: "avatar-blue", place: 1 },
    { name: "SpeedStar", avatar: "S", style: "avatar-pink", place: 2 },
    { name: "PixelPilot", avatar: "P", style: "avatar-gold", place: 3 },
    { name: "You", avatar: "Y", style: "avatar-you", place: racePosition, player: true },
  ]
    .map((racer) => ({
      ...racer,
      position: racer.player ? racePosition : racer.place + (racer.place >= racePosition ? 1 : 0),
    }))
    .sort((first, second) => first.position - second.position);

  useEffect(() => {
    return () => {
      void stopSounds();
    };
  }, []);

  useEffect(() => {
    if (!gameOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [gameOpen]);

  const resetRace = useCallback((modeId: ModeId = selectedMode, settings?: TestSettings) => {
    const nextSettings = settings ?? {
      testType,
      duration: testDuration,
      wordCount: testWordCount,
      punctuation: punctuationEnabled,
      numbers: numbersEnabled,
    };
    setActiveWords(generateWordsForMode(modeId, promptOptions(nextSettings)));
    setWordIndex(0);
    setEntry("");
    setCompletedEntries([]);
    setCorrectKeys(0);
    setTotalKeys(0);
    setElapsed(0);
    metricsRef.current = { correctCharacters: 0, typedCharacters: 0, elapsedSeconds: 0 };
    setHealth(5);
    setRaceStatus("ready");
  }, [numbersEnabled, punctuationEnabled, selectedMode, testDuration, testType, testWordCount]);

  const startMode = useCallback((modeId: PlayableModeId) => {
    resetRace(modeId);
    setSelectedMode(modeId);
    setMainView("home");
    setGameOpen(true);
  }, [resetRace]);

  const beginRace = useCallback(() => startMode("racing"), [startMode]);

  const reportSoundError = useCallback((error: unknown) => {
    setSoundEnabled(false);
    setSoundError(
      error instanceof Error ? error.message : "Could not start game audio.",
    );
  }, []);

  const startGame = useCallback(() => {
    if (soundEnabled) {
      void setSoundMode(gameMode)
        .then(() => playModeEffect(gameMode, "start"))
        .catch(reportSoundError);
    }
    setRaceStatus("racing");
    window.setTimeout(() => inputRef.current?.focus(), 0);
  }, [gameMode, reportSoundError, soundEnabled]);

  const toggleSound = useCallback(async () => {
    const enabled = !soundEnabled;
    setSoundError("");
    try {
      await setAudioEnabled(enabled, gameMode);
      setSoundEnabled(enabled);
    } catch (error) {
      reportSoundError(error);
    }
  }, [gameMode, reportSoundError, soundEnabled]);

  const onType = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const nextEntry = event.target.value;
      if (raceStatus !== "racing") return;
      const previousEntry = entry;
      const expectedWord = activeWords[wordIndex];
      if (!expectedWord) return;
      const score = scoreTypedInput(expectedWord, previousEntry, nextEntry);
      metricsRef.current.typedCharacters += score.typedCharacters;
      metricsRef.current.correctCharacters += score.correctCharacters;
      setTotalKeys((value) => value + score.typedCharacters);
      setCorrectKeys((value) => value + score.correctCharacters);
      setEntry(nextEntry);
    },
    [activeWords, entry, raceStatus, wordIndex],
  );

  const navigateView = useCallback((view: HubView) => {
    setMainView(view);
    setMobileMenuOpen(false);
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 0);
  }, []);

  const navigateHome = useCallback((section?: string) => {
    setMainView("home");
    setMobileMenuOpen(false);
    window.setTimeout(() => {
      if (section) document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 0);
  }, []);

  const finishRun = useCallback((completed: boolean, elapsedOverride?: number) => {
    const elapsedSeconds = elapsedOverride ?? metricsRef.current.elapsedSeconds;
    const { correctCharacters, typedCharacters } = metricsRef.current;
    const result: SessionResult = {
      modeId: selectedMode,
      wpm: getTypingWpm(correctCharacters, elapsedSeconds),
      rawWpm: getTypingRawWpm(typedCharacters, elapsedSeconds),
      accuracy: getTypingAccuracy(correctCharacters, typedCharacters),
      elapsed: elapsedSeconds,
      completedAt: Date.now(),
      completed,
    };
    setLastResult(result);
    setSessionResults((current) => [result, ...current].slice(0, 20));
    setRaceStatus(completed ? "finished" : "failed");
  }, [selectedMode]);

  useEffect(() => {
    if (raceStatus !== "racing") return;
    const interval = window.setInterval(() => {
      const nextElapsed = metricsRef.current.elapsedSeconds + 1;
      metricsRef.current.elapsedSeconds = nextElapsed;
      setElapsed(nextElapsed);
      if (testType === "time" && nextElapsed >= testDuration) {
        finishRun(true, nextElapsed);
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [finishRun, raceStatus, testDuration, testType]);

  const closeGame = useCallback(() => {
    resetRace();
    setGameOpen(false);
  }, [resetRace]);

  const updateTestSettings = useCallback((changes: Partial<TestSettings>) => {
    const settings: TestSettings = {
      testType,
      duration: testDuration,
      wordCount: testWordCount,
      punctuation: punctuationEnabled,
      numbers: numbersEnabled,
      ...changes,
    };
    setTestType(settings.testType);
    setTestDuration(settings.duration);
    setTestWordCount(settings.wordCount);
    setPunctuationEnabled(settings.punctuation);
    setNumbersEnabled(settings.numbers);
    resetRace(selectedMode, settings);
  }, [
    numbersEnabled,
    punctuationEnabled,
    resetRace,
    selectedMode,
    testDuration,
    testType,
    testWordCount,
  ]);

  const promptStart = Math.max(0, Math.min(wordIndex - 2, activeWords.length - 8));

  const soundControl = (
    <button
      className={`sound-control ${soundEnabled ? "sound-enabled" : ""} ${gameOpen ? "sound-compact" : ""}`}
      onClick={() => void toggleSound()}
      aria-label={soundEnabled ? "Mute sound" : "Unmute sound"}
      title={soundEnabled ? "Mute sound" : "Unmute sound"}
    >
      {soundEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
      <span>{soundEnabled ? "SOUND ON" : "SOUND OFF"}</span>
    </button>
  );

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#top" aria-label="TypeTest home" onClick={() => navigateHome()}>
          <span className="brand-mark"><span /><span /><span /><span /></span>
          <span>type<span className="brand-light">test</span><i>.</i></span>
        </a>
        <nav className={mobileMenuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <button className={`nav-link ${mainView === "home" ? "active" : ""}`} onClick={() => navigateHome()}>Home</button>
          <button className="nav-link" onClick={() => navigateHome("game-modes")}>Game modes</button>
          <button className={`nav-link ${mainView === "leaderboard" ? "active" : ""}`} onClick={() => navigateView("leaderboard")}>Leaderboard</button>
          <button className="nav-link" onClick={() => navigateHome("how-to-play")}>How to play</button>
        </nav>
        <div className="top-actions">
          {!gameOpen && soundControl}
          <button className="profile-open-button" onClick={() => navigateView("profile")} aria-label="Open practice profile"><CircleUserRound size={20} /><span>PROFILE</span></button>
          <button
            className="mobile-menu-button"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {mainView === "home" && <>
      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT ADVENTURE STARTS HERE</div>
          <h1>Type faster.<br /><span>Play harder<span className="headline-period">.</span></span></h1>
          <p className="hero-description">
            Jump into a living 3D universe. Race, climb, escape, and explore —
            every word moves your world forward.
          </p>
          <div className="hero-actions">
            <button className="button-primary" onClick={beginRace}>
              <Play size={15} fill="currentColor" /> START PLAYING <ArrowRight size={15} />
            </button>
            <button className="button-quiet" onClick={() => navigateHome("game-modes")}>
              EXPLORE MODES <ArrowDown size={15} />
            </button>
          </div>
          <div className="hero-footnote">
            <span className="avatar-stack" aria-hidden="true"><i>✦</i><i>⚡</i><i>◈</i></span>
            <span><b>Eight worlds ready to play</b><small>Solo practice · no account needed</small></span>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-image-wrap">
            <HubWorldScene />
            <div className="hero-image-shade" />
            <div className="hero-image-caption"><span className="live-pill"><i /> SOLO PRACTICE</span><span>WORLD 01 <b>·</b> MUSHROOM CIRCUIT</span></div>
          </div>
          <div className="float-stat stat-wpm"><span>YOUR PACE</span><strong>WPM <i>↑</i></strong><small>Every word moves you forward</small></div>
          <div className="float-stat stat-accuracy"><span className="accuracy-ring"><Check size={14} /></span><span><small>ACCURACY BONUS</small><strong>Stay in the zone</strong></span></div>
          <div className="hero-sticker">TYPE<br /><span>→</span><br />FLY</div>
          <div className="art-glow" />
        </div>
      </section>

      <section className="quick-play section-shell" id="play">
        <div className="section-heading compact-heading">
          <div><span className="eyebrow">PICK YOUR NEXT CHALLENGE</span><h2>Choose your adventure<span>.</span></h2></div>
          <div className="section-note"><span className="ready-dot" /> Eight solo worlds are ready</div>
        </div>
        <div className="quick-grid">
          <button className="quick-card quick-card-featured" onClick={beginRace}>
            <span className="quick-icon"><Zap size={19} fill="currentColor" /></span>
            <span className="quick-card-copy"><strong>Quick race</strong><small>Hop in and see how fast you really are.</small></span>
            <span className="quick-arrow"><ArrowRight size={19} /></span>
          </button>
          <button className="quick-card" onClick={() => navigateHome("game-modes")}>
            <span className="quick-icon icon-outline"><Gamepad2 size={19} /></span>
            <span className="quick-card-copy"><strong>Explore worlds</strong><small>Find a game that fits your style.</small></span>
            <span className="quick-arrow"><ArrowRight size={19} /></span>
          </button>
          <button className="quick-card quick-card-lobby" onClick={() => navigateView("lobby")}>
            <span className="quick-icon icon-outline"><Users size={19} /></span>
            <span className="quick-card-copy"><strong>Private lobby</strong><small>Set up a local room preview.</small></span>
            <span className="quick-arrow"><ArrowRight size={19} /></span>
          </button>
        </div>
        {soundError && <p className="inline-error" role="status">{soundError}</p>}
      </section>

      <section className="game-stats-strip section-shell" aria-label="TypeTest game stats">
        <div><strong>08</strong><span>UNIQUE WORLDS</span></div>
        <i />
        <div><strong>160</strong><span>WORDS IN A STORY</span></div>
        <i />
        <div><strong>01</strong><span>PLAYER PER PRACTICE RUN</span></div>
      </section>

      <section className="modes-section section-shell" id="game-modes">
        <div className="section-heading">
          <div><span className="eyebrow">ONE KEYBOARD. EIGHT WORLDS.</span><h2>Find your <span>game.</span></h2></div>
          <p className="heading-copy">Eight different challenges. One shared rule:<br />type well to keep moving.</p>
        </div>
        <div className="mode-grid">
          {modes.map((mode, index) => (
            <button
              className={`mode-card ${selectedMode === mode.id ? "selected" : ""}`}
              key={mode.id}
              style={{ "--mode-accent": mode.accent } as React.CSSProperties}
              onClick={() => startMode(mode.id)}
              aria-pressed={selectedMode === mode.id}
            >
              <span className="mode-image">
                <Image src={mode.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                <span className="mode-image-gradient" />
                <span className="mode-category">{mode.category}</span>
                <span className="mode-emoji" aria-hidden="true">{mode.icon}</span>
                <span className="mode-number">0{index + 1}</span>
              </span>
              <span className="mode-info">
                <span className="mode-title-row"><strong>{mode.name}</strong><ArrowRight size={16} /></span>
                <span className="mode-description">{mode.description}</span>
                <span className="mode-meta">
                  <span>{mode.difficulty}</span><i />
                  <span>{mode.playerCapacity} PLAYER</span><i />
                  <span>{mode.duration}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="how-section section-shell" id="how-to-play">
        <div className="how-copy"><span className="eyebrow">NO CONTROLLER REQUIRED</span><h2>Type a word.<br /><span>Change your world.</span></h2><p>Good typing is more than a high score. Here, every correct word powers your next move, every streak builds momentum, and every race is a chance to beat your best.</p><button className="text-link" onClick={beginRace}>Try your first race <ArrowRight size={16} /></button></div>
        <div className="how-steps">
          <div className="step-row"><span className="step-number">01</span><span className="step-icon"><Menu size={18} /></span><span><strong>Choose your world</strong><small>Pick the kind of challenge that feels like you.</small></span></div>
          <div className="step-row"><span className="step-number">02</span><span className="step-icon"><span className="typing-cursor">|</span></span><span><strong>Type to take action</strong><small>Words power your car, your character, your score.</small></span></div>
          <div className="step-row"><span className="step-number">03</span><span className="step-icon"><Crown size={18} /></span><span><strong>Chase your next best</strong><small>Build speed, find your flow, go again.</small></span></div>
        </div>
      </section>

      <footer className="footer section-shell">
        <a className="brand footer-brand" href="#top"><span className="brand-mark"><span /><span /><span /><span /></span><span>type<span className="brand-light">test</span><i>.</i></span></a>
        <span className="footer-center">A little more game in every keystroke.</span>
      </footer>
      </>}

      {mainView !== "home" && (
        <HubScreen
          view={mainView}
          results={sessionResults}
          lastResult={lastResult}
          roomCode={roomCode}
          roomAction={roomAction}
          roomInput={roomInput}
          onRoomInputChange={setRoomInput}
          onCreateRoom={() => {
            setRoomCode(Math.random().toString(36).slice(2, 8).padEnd(6, "0").toUpperCase());
            setRoomAction("created");
          }}
          onJoinRoom={() => {
            setRoomCode(roomInput.trim().toUpperCase());
            setRoomAction("entered");
          }}
          onStartMode={startMode}
          onHome={() => navigateHome()}
          onOpenProfile={() => navigateView("profile")}
        />
      )}

      {gameOpen && (
        <div className={`game-overlay ${selectedMode === "racing" ? "racing-overlay" : `world-overlay world-overlay--${selectedMode}`}`} role="dialog" aria-modal="true" aria-labelledby="game-title">
          <div className={`game-panel ${selectedMode === "racing" ? "racing-panel" : "world-panel"}`}>
            {selectedMode === "racing"
              ? <RacingScene progress={progress} racing={raceStatus === "racing"} />
              : <WorldScene mode={selectedMode} progress={progress} playing={raceStatus === "racing"} />}
            <div className={selectedMode === "racing" ? "race-vignette" : "world-vignette"} />

            <header className="race-topline">
              <a
                className="brand race-brand"
                href="#top"
                aria-label="TypeTest home"
                onClick={(event) => {
                  event.preventDefault();
                  closeGame();
                  navigateHome();
                }}
              >
                <span className="brand-mark"><span /><span /><span /><span /></span>
                <span>type<span className="brand-light">test</span><i>.</i></span>
                <small>SOLO PRACTICE</small>
              </a>
              <div className="race-progress-head">
                <h2 id="game-title"><Flag size={21} /> {selectedMode === "racing" ? "Race to Finish!" : gameMode.name}</h2>
                <div className="race-progress-rail" role="progressbar" aria-label={`${gameMode.name} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
                  <span style={{ width: `${progress}%` }} />
                </div>
              </div>
              <div className="race-top-actions">
                <div className="race-clock"><Clock3 size={19} /><strong>{formatClock(testType === "time" ? Math.max(0, testDuration - elapsed) : elapsed)}</strong></div>
                {soundControl}
                <button className="icon-button race-close" onClick={closeGame} aria-label="Close game"><X size={20} /></button>
              </div>
            </header>

            <aside className="race-left-hud">
              {selectedMode === "racing" ? <>
                <div className="race-position-card">
                  <Trophy size={22} />
                  <span><small>POSITION</small><strong>{racePosition} <i>/ 4</i></strong></span>
                </div>
                <div className="race-leaderboard">
                  <span className="race-hud-kicker">PRACTICE GRID · BOTS</span>
                  <ol>
                    {practiceGrid.map((racer) => (
                      <li className={racer.player ? "you-ahead" : ""} key={racer.name}>
                        <b>{racer.position}</b>
                        <span className={`race-avatar ${racer.style}`}>{racer.avatar}</span>
                        <span>{racer.name}<small>{racer.player ? "SOLO RUN" : "PACE BOT"}</small></span>
                      </li>
                    ))}
                  </ol>
                </div>
              </> : (
                <div className="world-status-card">
                  {selectedMode === "tower" || selectedMode === "treasure" ? <Sparkles size={23} /> : <DoorOpen size={23} />}
                  <span><small>{worldStatus.label}</small><strong>{worldStatus.value}</strong></span>
                </div>
              )}
            </aside>

            <aside className="race-right-hud">
              <div className="race-metric">
                <Zap size={24} fill="currentColor" />
                <span>NET WPM<strong>{wpm}</strong><small>{rawWpm} RAW</small></span>
              </div>
              <div className="race-metric">
                <Gauge size={23} />
                <span>ACCURACY<strong>{accuracy}<i>%</i></strong></span>
              </div>
              <div className="race-metric">
                <Flame size={24} fill="currentColor" />
                <span>{selectedMode === "tower" || selectedMode === "treasure" ? "GEMS" : "COMBO"}<strong>{selectedMode === "tower" || selectedMode === "treasure" ? wordIndex : `x${Math.min(wordIndex, 5)}`}</strong></span>
              </div>
            </aside>

            <div className="race-boost-chip"><Zap size={24} fill="currentColor" /><span><strong>{selectedMode === "tower" ? "JUMP" : selectedMode === "dungeon" || selectedMode === "parkour" ? "DASH" : selectedMode === "space" || selectedMode === "battle" ? "ATTACK" : "BOOST"}</strong><small>{selectedMode === "tower" ? "Type to bounce" : selectedMode === "dungeon" || selectedMode === "zombie" ? "Type to survive" : selectedMode === "treasure" ? "Type to discover" : "Type to move"}</small></span></div>
            {selectedMode === "racing" ? (
              <div className="race-mini-map" role="img" aria-label={`Course progress ${Math.round(progress)} percent`}>
                <Route size={14} />
                <svg viewBox="0 0 100 120" aria-hidden="true"><path d="M52 5 C28 12 78 24 54 35 S24 52 48 62 S76 78 52 89 S26 103 50 115" /></svg>
                <span style={{ top: `${8 + progress * 0.82}%`, left: `${47 + Math.sin(progress / 100 * Math.PI * 3) * 18}%` }} />
              </div>
            ) : (
              <div className="world-progress-badge"><span>{selectedMode === "tower" ? "FLOORS" : selectedMode === "dungeon" ? "ROOMS" : selectedMode === "space" ? "TARGETS" : selectedMode === "zombie" ? "WAVES" : selectedMode === "parkour" ? "CHECKPOINTS" : selectedMode === "treasure" ? "RELICS" : "DUELS"}</span><strong>{wordIndex} / {activeWords.length}</strong><i style={{ width: `${progress}%` }} /></div>
            )}

            <div
              className={`race-input-panel ${selectedMode !== "racing" ? "world-input-panel" : ""} ${entry && !activeWords[wordIndex]?.startsWith(entry.trim()) ? "typing-error" : ""}`}
              onClick={() => inputRef.current?.focus()}
            >
              <div className="race-input-heading">
                <span>{selectedMode === "racing" ? "TYPE TO MOVE FORWARD" : "TYPE THE HIGHLIGHTED WORD"}</span>
                <b>{testType === "time" ? `${testDuration} SECOND TEST` : `${String(Math.min(wordIndex + 1, activeWords.length)).padStart(2, "0")} / ${activeWords.length} WORDS`}</b>
              </div>
              {raceStatus === "ready" && (
                <div className="test-settings">
                  <div className="test-setting-tabs" role="group" aria-label="Test type">
                    {(["story", "time", "words"] as const).map((type) => (
                      <button
                        aria-pressed={testType === type}
                        className={testType === type ? "active" : ""}
                        key={type}
                        onClick={() => updateTestSettings({ testType: type })}
                        type="button"
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                  <div className="test-option-controls">
                    {testType === "time" && (
                      <label>
                        <span className="visually-hidden">Test duration</span>
                        <select
                          aria-label="Test duration"
                          onChange={(event) => updateTestSettings({ duration: Number(event.target.value) })}
                          value={testDuration}
                        >
                          {[15, 30, 60, 120].map((duration) => <option key={duration} value={duration}>{duration}s</option>)}
                        </select>
                      </label>
                    )}
                    {testType === "words" && (
                      <label>
                        <span className="visually-hidden">Word count</span>
                        <select
                          aria-label="Word count"
                          onChange={(event) => updateTestSettings({ wordCount: Number(event.target.value) })}
                          value={testWordCount}
                        >
                          {[10, 25, 50, 100].map((count) => <option key={count} value={count}>{count} words</option>)}
                        </select>
                      </label>
                    )}
                    <label className="test-option-toggle">
                      <input
                        checked={punctuationEnabled}
                        onChange={(event) => updateTestSettings({ punctuation: event.target.checked })}
                        type="checkbox"
                      />
                      Punctuation
                    </label>
                    <label className="test-option-toggle">
                      <input
                        checked={numbersEnabled}
                        onChange={(event) => updateTestSettings({ numbers: event.target.checked })}
                        type="checkbox"
                      />
                      Numbers
                    </label>
                  </div>
                </div>
              )}
              {selectedMode === "racing" ? (
                <div className="race-target-word" aria-hidden="true">
                  {activeWords[wordIndex]?.split("").map((character, index) => (
                    <span
                      className={
                        index < entry.length
                          ? entry[index] === character ? "letter-done" : "letter-error"
                          : index === entry.length ? "letter-current" : ""
                      }
                      key={`${wordIndex}-${index}`}
                    >
                      {character}
                    </span>
                  ))}
                  {entry.length > (activeWords[wordIndex]?.length ?? 0) && (
                    <span className="letter-error">{entry.slice(activeWords[wordIndex]?.length ?? 0)}</span>
                  )}
                </div>
              ) : (
                <div className="world-prompt" aria-hidden="true">
                  {activeWords.slice(promptStart, promptStart + 8).map((word, index) => {
                    const wordPosition = promptStart + index;
                    const state = wordPosition < wordIndex ? "world-word-done" : wordPosition === wordIndex ? "world-word-current" : "";
                    const typedWord = wordPosition === wordIndex ? entry : completedEntries[wordPosition] ?? "";
                    return (
                      <span className={state} key={`${wordPosition}-${word}`}>
                        {wordPosition <= wordIndex
                          ? word.split("").map((character, characterIndex) => {
                              const typed = characterIndex < typedWord.length;
                              const correct = typedWord[characterIndex] === character;
                              const letterState = typed
                                ? correct ? "world-letter--correct" : "world-letter--wrong"
                                : wordPosition < wordIndex ? "world-letter--wrong" : characterIndex === entry.length ? "world-letter--next" : "";
                              return <span className={letterState} key={`${wordPosition}-${characterIndex}`}>{character}</span>;
                            })
                          : word}
                        {wordPosition === wordIndex && entry.length > word.length && (
                          <span className="world-letter--wrong">{entry.slice(word.length)}</span>
                        )}{" "}
                      </span>
                    );
                  })}
                </div>
              )}
              <div className="race-input-footer">
                <span>{raceStatus === "ready" ? "Ready when you are" : "Space submits this word, including mistakes"}</span>
                {raceStatus === "ready"
                  ? <button className="race-start-button" onClick={startGame}><Play size={14} fill="currentColor" /> START {gameMode.subtitle}</button>
                  : <kbd>SPACE ↵</kbd>}
              </div>
              <div className="race-input-progress"><span style={{ width: `${progress}%` }} /></div>
              <input
                ref={inputRef}
                aria-label="Type the displayed word and press space"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                value={entry}
                onChange={onType}
                onKeyDown={(event) => {
                  if (event.key !== " ") return;
                  event.preventDefault();
                  if (raceStatus !== "racing") return;
                  const expectedWord = activeWords[wordIndex];
                  if (!expectedWord) return;
                  const correctWord = entry === expectedWord;
                  metricsRef.current.typedCharacters += 1;
                  metricsRef.current.correctCharacters += Number(correctWord);
                  setTotalKeys((value) => value + 1);
                  setCorrectKeys((value) => value + Number(correctWord));
                  setCompletedEntries((current) => {
                    const next = [...current];
                    next[wordIndex] = entry;
                    return next;
                  });
                  const nextIndex = wordIndex + 1;
                  setWordIndex(nextIndex);
                  setEntry("");
                  if (!correctWord) {
                    void playModeEffect(gameMode, "error").catch(reportSoundError);
                    if (selectedMode === "dungeon" || selectedMode === "zombie") {
                      const nextHealth = health - 1;
                      setHealth(nextHealth);
                      if (nextHealth <= 0) {
                        finishRun(false);
                        return;
                      }
                    }
                  }
                  void playModeEffect(
                    gameMode,
                    nextIndex === activeWords.length ? "finish" : "advance",
                    nextIndex / activeWords.length,
                  ).catch(reportSoundError);
                  if (nextIndex === activeWords.length) finishRun(true);
                }}
                onPaste={(event) => event.preventDefault()}
                onBlur={() => { if (raceStatus === "racing") inputRef.current?.focus(); }}
                placeholder="Type the displayed word..."
                disabled={raceStatus !== "racing"}
              />
            </div>

            {soundError && <div className="race-status-error" role="status">{soundError}</div>}

            {(raceStatus === "finished" || raceStatus === "failed") && (
              <div className="race-results-overlay">
                <div className="results-view">
                  <span className="result-kicker"><Crown size={15} /> {raceStatus === "failed" ? "RUN ENDED" : "LEVEL COMPLETE"}</span>
                  <h2>{raceStatus === "failed" ? selectedMode === "zombie" ? <>The horde <span>caught you.</span></> : <>The dungeon <span>caught you.</span></> : selectedMode === "tower" ? <>You made it <span>higher.</span></> : <>Look at you <span>go.</span></>}</h2>
                  <p className="results-copy">{raceStatus === "failed" ? selectedMode === "zombie" ? "The safehouse is still out there. Try another run." : "Take a breath, then make another escape attempt." : `${gameMode.name} complete. Ready for another run?`}</p>
                  <div className="result-stats"><div><strong>{lastResult?.wpm ?? wpm}</strong><small>NET WPM</small></div><div><strong>{lastResult?.rawWpm ?? rawWpm}</strong><small>RAW WPM</small></div><div><strong>{lastResult?.accuracy ?? accuracy}<i>%</i></strong><small>ACCURACY</small></div><div><strong>{formatTime(lastResult?.elapsed ?? elapsed)}</strong><small>TIME</small></div></div>
                  <div className="game-result-actions">
                    <button className="button-primary" onClick={() => { setGameOpen(false); setMainView("results"); }}>VIEW RESULTS <ArrowRight size={14} /></button>
                    <button className="button-quiet" onClick={() => startMode(selectedMode)}><RotateCcw size={14} /> PLAY AGAIN</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
