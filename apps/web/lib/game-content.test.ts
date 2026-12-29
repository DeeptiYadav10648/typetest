import assert from "node:assert/strict";
import test from "node:test";
import { generateWordsForMode, STORY_WORD_COUNT } from "./game-content";
import { modes, type ModeId } from "./modes";

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

test("every game mode generates a long, readable story prompt", () => {
  for (const [index, mode] of modes.entries()) {
    const words = generateWordsForMode(mode.id, { random: seededRandom(index + 1) });

    assert.equal(words.length, STORY_WORD_COUNT, `${mode.name} should have a long prompt`);
    assert.ok(words.some((word) => /[.,;]/.test(word)), `${mode.name} should include punctuation`);
    assert.ok(words.every((word) => word.length > 0), `${mode.name} should not include empty tokens`);
    assert.equal(mode.playerCapacity, 1, `${mode.name} must not imply unimplemented multiplayer`);
  }
});

test("word count and punctuation options shape the generated prompt", () => {
  const words = generateWordsForMode("racing", {
    wordCount: 35,
    punctuation: false,
    random: seededRandom(23),
  });

  assert.equal(words.length, 35);
  assert.ok(words.every((word) => !/[.,;:!?'"’]/.test(word)));
});

test("number mode includes digits and prompts can be reproduced with a seed", () => {
  const options = { wordCount: 80, numbers: true, random: seededRandom(71) };
  const first = generateWordsForMode("tower", options);
  const second = generateWordsForMode("tower", { ...options, random: seededRandom(71) });

  assert.equal(first.length, 80);
  assert.ok(first.some((word) => /\d/.test(word)));
  assert.deepEqual(second, first);
});

test("recent production runs do not reuse an identical prompt", () => {
  const prompts = Array.from({ length: 3 }, () => generateWordsForMode("racing").join(" "));
  assert.equal(new Set(prompts).size, prompts.length);
});

test("different modes use their own story vocabulary", () => {
  const options = { wordCount: 160, random: seededRandom(101) };
  const racing = generateWordsForMode("racing", options).join(" ").toLowerCase();
  const dungeon = generateWordsForMode("dungeon", options).join(" ").toLowerCase();

  assert.match(racing, /driver|circuit|speedway|track/);
  assert.match(dungeon, /scout|torch|castle|dungeon|gate/);
});

test("all declared mode ids are covered by the story generator", () => {
  const ids: ModeId[] = modes.map((mode) => mode.id);
  assert.equal(new Set(ids).size, 8);
});
