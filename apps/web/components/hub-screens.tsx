import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  Crown,
  DoorOpen,
  LockKeyhole,
  Plus,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { modes, type PlayableModeId } from "@/lib/modes";

export type HubView = "home" | "lobby" | "leaderboard" | "profile" | "results";

export type SessionResult = {
  modeId: PlayableModeId;
  wpm: number;
  rawWpm: number;
  accuracy: number;
  elapsed: number;
  completedAt: number;
  completed: boolean;
};

type HubScreensProps = {
  view: Exclude<HubView, "home">;
  results: SessionResult[];
  lastResult: SessionResult | null;
  roomCode: string;
  roomAction: "created" | "entered" | null;
  roomInput: string;
  onRoomInputChange: (value: string) => void;
  onCreateRoom: () => void;
  onJoinRoom: () => void;
  onStartMode: (mode: PlayableModeId) => void;
  onHome: () => void;
  onOpenProfile: () => void;
};

function modeName(modeId: PlayableModeId) {
  return modes.find((mode) => mode.id === modeId)?.name ?? "Practice";
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

function ScreenTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="platform-screen-title">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

export default function HubScreen({
  view,
  results,
  lastResult,
  roomCode,
  roomAction,
  roomInput,
  onRoomInputChange,
  onCreateRoom,
  onJoinRoom,
  onStartMode,
  onHome,
  onOpenProfile,
}: HubScreensProps) {
  if (view === "lobby") {
    return (
      <section className="platform-screen section-shell">
        <button className="screen-back-button" onClick={onHome}><ArrowLeft size={15} /> Back to home</button>
        <ScreenTitle
          eyebrow="PLAY TOGETHER"
          title="Find your lobby."
          description="Preview the private-room flow. Real online matchmaking and shared lobbies are not connected yet."
        />
        <div className="lobby-grid">
          <article className="lobby-card lobby-card--join">
            <span className="lobby-card-icon"><Users size={20} /></span>
            <h2>Join a lobby</h2>
            <p>Enter a room code to preview the join flow. No online room will be joined.</p>
            <form className="lobby-join-form" onSubmit={(event) => { event.preventDefault(); onJoinRoom(); }}>
              <label htmlFor="room-code">Room code</label>
              <input
                id="room-code"
                maxLength={8}
                onChange={(event) => onRoomInputChange(event.target.value.toUpperCase())}
                placeholder="E.G. TURBO7"
                value={roomInput}
              />
              <button className="button-primary" disabled={roomInput.trim().length < 4} type="submit">
                JOIN ROOM <ArrowRight size={15} />
              </button>
            </form>
          </article>
          <article className="lobby-card lobby-card--create">
            <span className="lobby-card-icon"><LockKeyhole size={20} /></span>
            <h2>Create a private lobby</h2>
            <p>Create a local room-code preview. It will not connect to another player yet.</p>
            <button className="button-primary" onClick={onCreateRoom}><Plus size={16} /> CREATE ROOM</button>
            {roomCode && <div className="room-code-result"><span>{roomAction === "entered" ? "PREVIEW CODE ENTERED" : "LOCAL PREVIEW CODE"}</span><strong>{roomCode}</strong></div>}
          </article>
        </div>
        <div className="local-only-note"><span className="ready-dot" /> Local lobby preview. Online matchmaking and shared rooms are not connected yet.</div>
      </section>
    );
  }

  if (view === "leaderboard") {
    const sortedResults = results.filter((result) => result.completed).sort((first, second) => second.wpm - first.wpm);
    return (
      <section className="platform-screen section-shell">
        <button className="screen-back-button" onClick={onHome}><ArrowLeft size={15} /> Back to home</button>
        <ScreenTitle
          eyebrow="YOUR PERSONAL RECORDS"
          title="Chase your best."
          description="These scores come from completed runs in this session. A global leaderboard is not connected yet."
        />
        <div className="records-card">
          <div className="records-heading"><span><Trophy size={18} /> SOLO PRACTICE</span><small>{sortedResults.length} {sortedResults.length === 1 ? "RUN" : "RUNS"}</small></div>
          {sortedResults.length ? (
            <ol className="records-list">
              {sortedResults.map((result, index) => (
                <li key={`${result.completedAt}-${index}`}>
                  <b className="record-place">{String(index + 1).padStart(2, "0")}</b>
                  <span className="record-mode">{modeName(result.modeId)}<small>{formatTime(result.elapsed)} · {result.accuracy}% accuracy</small></span>
                  <strong>{result.wpm}<small>WPM</small></strong>
                </li>
              ))}
            </ol>
          ) : (
            <div className="screen-empty-state"><Trophy size={28} /><strong>Your first score is waiting.</strong><span>Finish any practice run to see it here.</span><button className="button-primary" onClick={() => onStartMode("racing")}>START A RACE <ArrowRight size={15} /></button></div>
          )}
        </div>
      </section>
    );
  }

  if (view === "profile") {
    const completedResults = results.filter((result) => result.completed);
    const bestWpm = completedResults.reduce((best, result) => Math.max(best, result.wpm), 0);
    const averageAccuracy = completedResults.length
      ? Math.round(completedResults.reduce((total, result) => total + result.accuracy, 0) / completedResults.length)
      : 0;
    const earnedFirst = completedResults.length > 0;
    const earnedAccuracy = averageAccuracy >= 95;
    return (
      <section className="platform-screen section-shell">
        <button className="screen-back-button" onClick={onHome}><ArrowLeft size={15} /> Back to home</button>
        <ScreenTitle
          eyebrow="PRACTICE PROFILE"
          title="Your player card."
          description="A local snapshot of the runs you have completed in this session."
        />
        <div className="profile-overview">
          <div className="profile-identity"><div className="profile-avatar">P</div><span><strong>Practice Player</strong><small><BadgeCheck size={12} /> SOLO RUNNER</small></span></div>
          <div className="profile-stat"><strong>{completedResults.length}</strong><span>RUNS</span></div>
          <div className="profile-stat"><strong>{bestWpm}</strong><span>BEST WPM</span></div>
          <div className="profile-stat"><strong>{averageAccuracy}<i>%</i></strong><span>AVG. ACCURACY</span></div>
        </div>
        <div className="profile-panels">
          <article className="profile-panel">
            <div className="records-heading"><span><Crown size={17} /> ACHIEVEMENTS</span><small>{Number(earnedFirst) + Number(earnedAccuracy)} / 2 EARNED</small></div>
            <div className="achievement-grid">
              <div className={earnedFirst ? "achievement earned" : "achievement"}><span><Check size={18} /></span><strong>First finish</strong><small>Complete a practice run</small></div>
              <div className={earnedAccuracy ? "achievement earned" : "achievement"}><span><Zap size={18} /></span><strong>Sharp focus</strong><small>Reach 95% average accuracy</small></div>
            </div>
          </article>
          <article className="profile-panel">
            <div className="records-heading"><span><DoorOpen size={17} /> RECENT ACTIVITY</span><small>{results.length} {results.length === 1 ? "RUN" : "RUNS"}</small></div>
            {results.length ? (
              <ul className="activity-list">{results.slice(0, 4).map((result) => <li key={result.completedAt}><span>{modeName(result.modeId)}<small>{result.completed ? "Complete" : "Run ended"} · {formatTime(result.elapsed)} · {result.accuracy}% accuracy</small></span><b>{result.wpm} WPM</b></li>)}</ul>
            ) : <div className="profile-empty">Finish a run and your recent activity will appear here.</div>}
          </article>
        </div>
        <div className="local-only-note"><span className="ready-dot" /> Profile stats are session-only and are not saved to an account.</div>
      </section>
    );
  }

  return (
    <section className="platform-screen section-shell results-screen">
      <div className="results-scene" />
      <div className="full-results-card">
        {lastResult ? (
          <>
            <span className="result-kicker"><Crown size={15} /> {lastResult.completed ? "RUN COMPLETE" : "RUN ENDED"}</span>
            <h1>{lastResult.completed ? "Victory!" : "Try again!"}</h1>
            <p>{modeName(lastResult.modeId)} · {lastResult.completed ? "solo practice" : "incomplete run"}</p>
            <div className="full-result-stats">
              <div><strong>{lastResult.wpm}</strong><small>NET WPM</small></div>
              <div><strong>{lastResult.rawWpm}</strong><small>RAW WPM</small></div>
              <div><strong>{lastResult.accuracy}<i>%</i></strong><small>ACCURACY</small></div>
              <div><strong>{formatTime(lastResult.elapsed)}</strong><small>TIME</small></div>
            </div>
            <div className="full-results-actions">
              <button className="button-primary" onClick={() => onStartMode(lastResult.modeId)}><ArrowRight size={15} /> PLAY AGAIN</button>
              <button className="button-quiet" onClick={onOpenProfile}>VIEW PROFILE</button>
              <button className="button-quiet" onClick={onHome}>BACK HOME</button>
            </div>
          </>
        ) : (
          <>
            <span className="result-kicker"><Crown size={15} /> YOUR NEXT RECORD</span>
            <h1>Victory starts here.</h1>
            <p>Complete a practice run to see your personal results.</p>
            <button className="button-primary" onClick={() => onStartMode("racing")}>START A RACE <ArrowRight size={15} /></button>
          </>
        )}
      </div>
    </section>
  );
}
