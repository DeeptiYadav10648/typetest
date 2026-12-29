export type ModeId =
  | "racing"
  | "tower"
  | "dungeon"
  | "space"
  | "zombie"
  | "parkour"
  | "treasure"
  | "battle";

export type PlayableModeId = ModeId;

export type GameMode = {
  id: ModeId;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  category: string;
  players: string;
  playerCapacity: number;
  difficulty: "Easy" | "Medium" | "Hard";
  duration: string;
  accent: string;
  icon: string;
  bpm: number;
  notes: number[];
  wave: OscillatorType;
};

export const modes: GameMode[] = [
  {
    id: "racing",
    name: "Type Racer",
    subtitle: "RACE",
    description: "Hit the track. Every word is another gear.",
    image: "/images/racing.png",
    category: "Racing",
    players: "Solo practice",
    playerCapacity: 1,
    difficulty: "Medium",
    duration: "Story run",
    accent: "#ff674d",
    icon: "🏎️",
    bpm: 132,
    notes: [392, 494, 587, 494, 440, 523, 659, 523],
    wave: "sawtooth",
  },
  {
    id: "tower",
    name: "Tower Ball",
    subtitle: "CLIMB",
    description: "Bounce higher with every perfectly typed word.",
    image: "/images/tower.png",
    category: "Fantasy",
    players: "Solo practice",
    playerCapacity: 1,
    difficulty: "Easy",
    duration: "Story run",
    accent: "#40d8e8",
    icon: "🪄",
    bpm: 104,
    notes: [523, 659, 784, 659, 587, 698, 880, 698],
    wave: "sine",
  },
  {
    id: "dungeon",
    name: "Dungeon Escape",
    subtitle: "ESCAPE",
    description: "Type your way through traps, beasts, and darkness.",
    image: "/images/dungeon.png",
    category: "Adventure",
    players: "Solo practice",
    playerCapacity: 1,
    difficulty: "Hard",
    duration: "Story run",
    accent: "#ff9c4a",
    icon: "🗝️",
    bpm: 88,
    notes: [220, 262, 311, 262, 196, 247, 294, 247],
    wave: "triangle",
  },
  {
    id: "space",
    name: "Space Blaster",
    subtitle: "BLAST",
    description: "Power up your ship and type through the cosmos.",
    image: "/images/space.png",
    category: "Arcade",
    players: "Solo practice",
    playerCapacity: 1,
    difficulty: "Medium",
    duration: "Story run",
    accent: "#47d8e8",
    icon: "🚀",
    bpm: 118,
    notes: [440, 554, 659, 880, 659, 554, 494, 659],
    wave: "square",
  },
  {
    id: "zombie",
    name: "Zombie Survival",
    subtitle: "SURVIVE",
    description: "Keep your cool. Keep typing. Don't get caught.",
    image: "/images/zombie.png",
    category: "Survival",
    players: "Solo practice",
    playerCapacity: 1,
    difficulty: "Hard",
    duration: "Story run",
    accent: "#9de76b",
    icon: "🧟",
    bpm: 96,
    notes: [294, 349, 392, 349, 262, 330, 392, 330],
    wave: "triangle",
  },
  {
    id: "parkour",
    name: "Parkour Dash",
    subtitle: "DASH",
    description: "Sprint across rooftops and jump every obstacle.",
    image: "/images/parkour.svg",
    category: "Action",
    players: "Solo practice",
    playerCapacity: 1,
    difficulty: "Medium",
    duration: "Story run",
    accent: "#ffb44f",
    icon: "🏃",
    bpm: 126,
    notes: [392, 523, 659, 784, 659, 523, 440, 587],
    wave: "sawtooth",
  },
  {
    id: "treasure",
    name: "Treasure Hunt",
    subtitle: "EXPLORE",
    description: "Follow the clues, find the loot, and chase your best run.",
    image: "/images/treasure.png",
    category: "Exploration",
    players: "Solo practice",
    playerCapacity: 1,
    difficulty: "Easy",
    duration: "Story run",
    accent: "#ffc45c",
    icon: "🪙",
    bpm: 100,
    notes: [392, 494, 587, 659, 587, 494, 440, 523],
    wave: "sine",
  },
  {
    id: "battle",
    name: "Classic Type Battle",
    subtitle: "COMPETE",
    description: "A solo word duel. Build a streak and chase your personal best.",
    image: "/images/battle.svg",
    category: "Competitive",
    players: "Solo practice",
    playerCapacity: 1,
    difficulty: "Hard",
    duration: "Story run",
    accent: "#68a9ff",
    icon: "⌨️",
    bpm: 112,
    notes: [330, 392, 494, 392, 349, 440, 523, 440],
    wave: "triangle",
  },
];
