import assert from "node:assert/strict";
import test from "node:test";
import {
  getRaceProgress,
  getTypingAccuracy,
  getTypingRawWpm,
  getTypingWpm,
  isWordCorrect,
  scoreTypedInput,
} from "./typing-engine";

test("scores correct and incorrect newly typed characters", () => {
  assert.deepEqual(scoreTypedInput("race", "ra", "rax"), {
    typedCharacters: 1,
    correctCharacters: 0,
  });
  assert.deepEqual(scoreTypedInput("race", "ra", "rac"), {
    typedCharacters: 1,
    correctCharacters: 1,
  });
});

test("backspaces do not count as newly typed characters", () => {
  assert.deepEqual(scoreTypedInput("race", "rac", "ra"), {
    typedCharacters: 0,
    correctCharacters: 0,
  });
  assert.deepEqual(scoreTypedInput("race", "rax", "ra"), {
    typedCharacters: 0,
    correctCharacters: 0,
  });
});

test("scores characters typed after editing an earlier position", () => {
  assert.deepEqual(scoreTypedInput("race", "raxe", "race"), {
    typedCharacters: 1,
    correctCharacters: 1,
  });
});

test("calculates standard WPM and handles a zero-duration race", () => {
  assert.equal(getTypingWpm(100, 60), 20);
  assert.equal(getTypingRawWpm(150, 60), 30);
  assert.equal(getTypingWpm(100, 0), 0);
  assert.equal(getTypingRawWpm(100, 0), 0);
});

test("keeps accuracy and race progress within valid bounds", () => {
  assert.equal(getTypingAccuracy(3, 4), 75);
  assert.equal(getTypingAccuracy(5, 0), 100);
  assert.equal(getTypingAccuracy(8, 4), 100);
  assert.equal(getRaceProgress(5, 20), 25);
  assert.equal(getRaceProgress(30, 20), 100);
});

test("accepts only the exact current word", () => {
  assert.equal(isWordCorrect("turbo", "turbo"), true);
  assert.equal(isWordCorrect("turbo", "turb"), false);
});
