import type { ModeId } from "./modes";

export const STORY_WORD_COUNT = 160;

export type PromptOptions = {
  wordCount?: number;
  punctuation?: boolean;
  numbers?: boolean;
  random?: () => number;
};

type StoryVocabulary = {
  leads: readonly string[];
  places: readonly string[];
  companions: readonly string[];
  tools: readonly string[];
  hazards: readonly string[];
  goals: readonly string[];
  landmarks: readonly string[];
  clues: readonly string[];
  rewards: readonly string[];
  sounds: readonly string[];
  weather: readonly string[];
  actions: readonly string[];
  events: readonly string[];
};

type StoryContext = {
  lead: string;
  place: string;
  companion: string;
  goal: string;
};

const vocabularyByMode: Record<ModeId, StoryVocabulary> = {
  racing: {
    leads: ["a rookie driver", "the veteran racer", "the patient mechanic", "a fearless navigator"],
    places: ["the coastal circuit", "the mountain pass", "the neon-lit boulevard", "the old speedway"],
    companions: ["their navigator", "the pit crew", "a rival driver", "the track marshal"],
    tools: ["a folded track map", "a spare tire", "a radio with a weak signal", "a set of silver keys"],
    hazards: ["a sudden rainstorm", "loose gravel", "a damaged barrier", "a sharp turn"],
    goals: ["the finish line", "the final checkpoint", "a clean record", "the open road"],
    landmarks: ["the floodlit tunnel", "the old bridge", "the red signal tower", "the crowded grandstand"],
    clues: ["a set of tire marks", "a blinking beacon", "a note beside the pit wall", "a fresh line of paint"],
    rewards: ["a clear lane", "a useful shortcut", "a fresh set of tires", "a moment to breathe"],
    sounds: ["the low rumble of engines", "the hiss of wet pavement", "the crowd's steady roar", "a bell from the pit lane"],
    weather: ["heavy clouds", "silver rain", "the last orange light", "a thin morning mist"],
    actions: ["check the gauges", "follow the beacon", "take the safer lane", "wait for the green signal"],
    events: ["the starting lights flashed", "the engine coughed once", "the storm swept across the track", "the crowd began to cheer"],
  },
  tower: {
    leads: ["a young climber", "the careful keeper", "a curious apprentice", "the small blue ball"],
    places: ["the cloud tower", "the sunlit garden", "the spiral staircase", "the floating courtyard"],
    companions: ["their patient guide", "a friendly bird", "the tower keeper", "a bright little firefly"],
    tools: ["a braided rope", "a smooth glass gem", "a hand-drawn map", "a padded pair of gloves"],
    hazards: ["a swaying bridge", "a gust of wind", "a loose platform", "a slippery stone step"],
    goals: ["the highest balcony", "the next safe platform", "the shining summit", "the open sky"],
    landmarks: ["the copper bell", "the blue window", "the mossy landing", "the lantern above the clouds"],
    clues: ["a trail of gold dust", "a painted arrow", "a bright mark on the wall", "a pattern of tiny stars"],
    rewards: ["a handful of gems", "a sturdy foothold", "a warm lantern", "a quiet place to rest"],
    sounds: ["the tower bell", "the soft rush of clouds", "a bird calling from above", "the wind around the stone"],
    weather: ["pale clouds", "a warm golden glow", "a ribbon of cool mist", "the first light of morning"],
    actions: ["test the next platform", "follow the painted arrow", "hold the rope firmly", "pause and study the steps"],
    events: ["the bridge began to sway", "the tower bell rang twice", "a cloud covered the sun", "the next platform drifted closer"],
  },
  dungeon: {
    leads: ["a brave scout", "the quiet historian", "a young torchbearer", "the castle's night guard"],
    places: ["the torch-lit corridor", "the buried archive", "the lower castle hall", "the echoing stone stair"],
    companions: ["their trusted scout", "the old gatekeeper", "a careful healer", "the castle librarian"],
    tools: ["a brass lantern", "a worn map", "a ring of iron keys", "a small healing charm"],
    hazards: ["a hidden floor trap", "a locked iron gate", "a cloud of cold mist", "a restless stone guardian"],
    goals: ["the forgotten library", "the open courtyard", "the sealed treasure room", "the stairs to daylight"],
    landmarks: ["the cracked statue", "the painted archway", "the old well", "the gate with three locks"],
    clues: ["a line of dusty footprints", "a symbol carved in stone", "a note beneath the torch", "a faint blue glow"],
    rewards: ["a silver key", "a warm torch", "a page from the old journal", "a safe place to recover"],
    sounds: ["the drip of water", "a chain moving in the dark", "the low groan of stone", "a distant bell"],
    weather: ["cold underground mist", "a red glow from the forge", "the smoke of old torches", "a draft from below"],
    actions: ["raise the lantern", "check the stone floor", "read the carved warning", "listen before opening the gate"],
    events: ["the old gate clicked", "a stone shifted beneath them", "the torch flame turned blue", "a chain rang in the distance"],
  },
  space: {
    leads: ["a rookie pilot", "the ship's calm captain", "a curious engineer", "the last star ranger"],
    places: ["the violet nebula", "the outer moon base", "the quiet flight deck", "the edge of the star map"],
    companions: ["their ship's navigator", "the repair drone", "a patient scientist", "the crew on the lower deck"],
    tools: ["a silver flight chart", "a portable scanner", "a repaired radio", "a sealed oxygen pack"],
    hazards: ["a field of drifting asteroids", "a failing beacon", "a cloud of solar dust", "a damaged engine coil"],
    goals: ["the blue planet", "the hidden relay station", "the safe landing zone", "the edge of the galaxy"],
    landmarks: ["the ringed moon", "the silent space station", "the red comet", "the distant signal tower"],
    clues: ["a pulse on the scanner", "a trail of blue light", "a message from the relay", "a pattern among the stars"],
    rewards: ["a clear flight path", "a fresh power cell", "a quiet landing place", "a signal from home"],
    sounds: ["the steady hum of the engines", "a soft warning chime", "the crackle of the radio", "the quiet of deep space"],
    weather: ["a curtain of solar dust", "a field of tiny blue stars", "the glow of a distant sun", "a ribbon of purple light"],
    actions: ["check the engine readings", "follow the blue signal", "plot a safer course", "send a message to the crew"],
    events: ["the warning beacon blinked", "the engine coil began to shake", "the comet crossed the window", "the relay answered at last"],
  },
  zombie: {
    leads: ["a careful night watchman", "the last town medic", "a young radio operator", "the quiet supply runner"],
    places: ["the empty market street", "the old railway yard", "the edge of the safehouse", "the overgrown city park"],
    companions: ["their trusted medic", "the neighborhood watch", "a tired scout", "the radio team"],
    tools: ["a hand-cranked radio", "a sealed first-aid kit", "a canvas food bag", "a map of the district"],
    hazards: ["a blocked alley", "a restless horde", "a broken street lamp", "a storm of falling rain"],
    goals: ["the safehouse gate", "the clinic on the hill", "the last supply depot", "a quiet room before dawn"],
    landmarks: ["the water tower", "the old bus stop", "the boarded library", "the green rooftop sign"],
    clues: ["a light in an upstairs window", "a fresh mark on the wall", "a radio signal from the east", "a trail of dropped supplies"],
    rewards: ["a clean water bottle", "a working flashlight", "a packet of medicine", "a few minutes of quiet"],
    sounds: ["a radio crackling softly", "rain on a metal roof", "footsteps in the next street", "a warning bell"],
    weather: ["thick gray clouds", "a low bank of fog", "rain against the rooftops", "the first pale light of dawn"],
    actions: ["keep the radio low", "check the next doorway", "share the last bandage", "move along the shadowed wall"],
    events: ["the warning bell rang", "a door slammed in the distance", "the radio caught a voice", "the street fell silent"],
  },
  parkour: {
    leads: ["a nimble rooftop runner", "the neighborhood courier", "a young traceur", "the evening messenger"],
    places: ["the old brick rooftops", "the riverside walkway", "the market district", "the glass-roofed station"],
    companions: ["their training partner", "a watchful coach", "the street artists", "a friend on the next roof"],
    tools: ["a chalk-marked map", "a sturdy pair of shoes", "a small first-aid pouch", "a bright signal ribbon"],
    hazards: ["a wide rooftop gap", "a slick metal ladder", "a loose sign", "a crowded stairwell"],
    goals: ["the blue checkpoint flag", "the station clock", "the open training ground", "the rooftop at the river bend"],
    landmarks: ["the red water tank", "the old clock tower", "the painted wall", "the bridge above the tracks"],
    clues: ["a chalk arrow", "a ribbon tied to a rail", "a handprint on the wall", "a lantern in the next window"],
    rewards: ["a safe landing", "a clear route", "a dry place to rest", "a new shortcut"],
    sounds: ["the echo of shoes on stone", "a train under the bridge", "the wind along the roof", "a whistle from the coach"],
    weather: ["a warm evening breeze", "thin clouds over the river", "the last gold light", "a light shower"],
    actions: ["test the handrail", "choose the lower ledge", "slow down near the gap", "signal to the next runner"],
    events: ["the station clock chimed", "a sign shook in the wind", "the rain began to fall", "the coach waved from below"],
  },
  treasure: {
    leads: ["a patient mapmaker", "the young island guide", "a curious archaeologist", "the traveling cartographer"],
    places: ["the jungle path", "the buried temple garden", "the quiet harbor", "the ruins beyond the dunes"],
    companions: ["their boat captain", "a local guide", "the museum keeper", "a cheerful pack mule"],
    tools: ["a weathered treasure map", "a brass compass", "a small digging spade", "a notebook of old clues"],
    hazards: ["a flooded passage", "a shifting sandbank", "a wall of thorny vines", "a sudden tropical storm"],
    goals: ["the hidden chest", "the temple's inner room", "the golden harbor bell", "the safe path back to camp"],
    landmarks: ["the split palm tree", "the stone bird", "the three carved steps", "the blue lagoon"],
    clues: ["a mark beneath the moss", "a line of shells", "a verse on the temple wall", "a compass pointing north"],
    rewards: ["a small gold coin", "a sealed travel journal", "a bright green jewel", "a safe place to rest"],
    sounds: ["the surf beyond the trees", "a parrot calling overhead", "the creak of the old dock", "rain on broad leaves"],
    weather: ["warm rain clouds", "a bright band of sunset", "mist above the lagoon", "the first breeze from the sea"],
    actions: ["compare the map to the shore", "brush dirt from the carving", "mark the trail with ribbon", "check the compass again"],
    events: ["the compass needle spun", "a hidden stone moved", "the harbor bell rang", "the clouds opened above the ruins"],
  },
  battle: {
    leads: ["a focused young duelist", "the arena's calm champion", "a patient training partner", "the new tournament rival"],
    places: ["the blue practice arena", "the old stone courtyard", "the lantern-lit training hall", "the quiet tournament floor"],
    companions: ["their fencing coach", "a patient rival", "the arena judge", "the team in the gallery"],
    tools: ["a practice blade", "a marked scorecard", "a blue training ribbon", "a polished wooden shield"],
    hazards: ["a feint from the left", "a loose floor tile", "a sudden change of rhythm", "a bright flash from the gallery"],
    goals: ["the final round", "a clean winning point", "the center of the arena", "the tournament's silver cup"],
    landmarks: ["the red corner flag", "the judge's tall chair", "the center line", "the arch above the gallery"],
    clues: ["a shift in the rival's stance", "a mark beside the center line", "a nod from the coach", "a pause before the next strike"],
    rewards: ["a fair point", "a nod from the judge", "a lesson worth keeping", "a moment to reset"],
    sounds: ["the judge's clear bell", "shoes crossing the floor", "the quiet of the gallery", "the crowd's held breath"],
    weather: ["the warm light of the hall", "a band of blue stage light", "the last gold light", "a cool draft from the entry"],
    actions: ["watch the rival's shoulders", "keep a steady guard", "wait for a clear opening", "step back to the center line"],
    events: ["the judge raised a hand", "the bell rang for the round", "the rival changed their stance", "the crowd grew quiet"],
  },
};

type SentenceBuilder = (
  context: StoryContext,
  vocabulary: StoryVocabulary,
  random: () => number,
  includeNumbers: boolean,
) => string;

const sentenceBuilders: readonly SentenceBuilder[] = [
  (story, words, random) =>
    `Before sunrise, ${story.lead} left ${story.place} with ${pick(words.tools, random)} and a plan to reach ${story.goal}.`,
  (story, words, random) =>
    `A quiet warning from ${story.companion} revealed that ${pick(words.hazards, random)} had changed the route overnight.`,
  (story, words, random) =>
    `Instead of rushing, ${story.lead} studied ${pick(words.clues, random)} and chose to ${pick(words.actions, random)} beside ${pick(words.landmarks, random)}.`,
  (story, words, random) =>
    `The sky above ${story.place} darkened beneath ${pick(words.weather, random)}, while ${story.companion} searched for a clear path.`,
  (story, words, random) =>
    `When ${pick(words.events, random)}, the team protected ${pick(words.tools, random)}, avoided ${pick(words.hazards, random)}, and kept moving toward ${story.goal}.`,
  (story, words, random) =>
    `Every careful decision brought the team closer to ${story.goal}, even when ${pick(words.hazards, random)} blocked the easiest route.`,
  (story, words, random) =>
    `For a moment, only ${pick(words.sounds, random)} could be heard across ${story.place}, and everyone paused to listen.`,
  (story, words, random) =>
    `Then ${story.companion} noticed ${pick(words.clues, random)}; it pointed past ${pick(words.landmarks, random)} toward a narrow opening.`,
  (story, words, random) =>
    `The route grew more difficult, but ${story.lead} shared ${pick(words.tools, random)} and explained a better strategy.`,
  (story, words, random) =>
    `They moved around ${pick(words.hazards, random)}, collected ${pick(words.rewards, random)}, and saved enough energy for the final stretch.`,
  (story, words, random, includeNumbers) => {
    const distance = includeNumbers ? `${pick(["12", "18", "24", "36"], random)} minutes` : "several minutes";
    return `A short detour added ${distance} to the trip, but the team's plan kept everyone moving.`;
  },
  (story, words, random) =>
    `Near the end, the team crossed ${pick(words.landmarks, random)}, and ${story.goal} finally came into view.`,
  (story) =>
    `No one celebrated early; ${story.lead} checked the plan again and made sure everyone stayed together.`,
  (story, words) =>
    `After the last obstacle, a calmer path led the team toward ${story.goal} and a safer place to rest.`,
  (story, words) =>
    `When the journey was over, ${story.lead} wrote each lesson down so the next crew would be ready.`,
];

const recentPrompts = new Map<ModeId, string[]>();

function pick<T>(values: readonly T[], random: () => number): T {
  const index = Math.min(values.length - 1, Math.max(0, Math.floor(random() * values.length)));
  return values[index];
}

function shuffledIndexes(length: number, random: () => number): number[] {
  const indexes = Array.from({ length }, (_, index) => index);
  for (let index = indexes.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [indexes[index], indexes[swapIndex]] = [indexes[swapIndex], indexes[index]];
  }
  return indexes;
}

function buildPrompt(mode: ModeId, options: PromptOptions, random: () => number): string[] {
  const vocabulary = vocabularyByMode[mode];
  const context: StoryContext = {
    lead: pick(vocabulary.leads, random),
    place: pick(vocabulary.places, random),
    companion: pick(vocabulary.companions, random),
    goal: pick(vocabulary.goals, random),
  };
  const requestedWords = Number.isFinite(options.wordCount)
    ? Math.min(1000, Math.max(1, Math.floor(options.wordCount ?? STORY_WORD_COUNT)))
    : STORY_WORD_COUNT;
  const numberSentence = `The team marked ${pick(["12", "18", "24", "36"], random)} steps on the route.`;
  const sentences = options.numbers
    ? [options.punctuation === false ? numberSentence.replace(/[.,;:!?'"’]/g, "") : numberSentence]
    : [];
  let wordTotal = sentences.length ? sentences[0].trim().split(/\s+/).length : 0;

  while (wordTotal < requestedWords) {
    for (const builderIndex of shuffledIndexes(sentenceBuilders.length, random)) {
      const sentence = sentenceBuilders[builderIndex](
        context,
        vocabulary,
        random,
        options.numbers ?? false,
      );
      const formatted = options.punctuation === false
        ? sentence.replace(/[.,;:!?'"’]/g, "")
        : sentence;
      sentences.push(formatted);
      wordTotal += formatted.trim().split(/\s+/).length;
      if (wordTotal >= requestedWords) break;
    }
  }

  const words = sentences.join(" ").trim().split(/\s+/).slice(0, requestedWords);
  const lastWordIndex = words.length - 1;
  if (
    options.punctuation !== false
    && lastWordIndex >= 0
    && !/[.!?;:]$/.test(words[lastWordIndex])
  ) {
    words[lastWordIndex] += ".";
  }
  return words;
}

export function generateWordsForMode(
  mode: ModeId,
  options: PromptOptions = {},
): string[] {
  const productionRandom = options.random === undefined;
  const random = options.random ?? Math.random;
  let words = buildPrompt(mode, options, random);

  if (productionRandom) {
    const previousPrompts = recentPrompts.get(mode) ?? [];
    let attempts = 0;
    while (previousPrompts.includes(words.join(" ")) && attempts < 4) {
      words = buildPrompt(mode, options, random);
      attempts += 1;
    }
    recentPrompts.set(mode, [words.join(" "), ...previousPrompts].slice(0, 8));
  }

  return words;
}
