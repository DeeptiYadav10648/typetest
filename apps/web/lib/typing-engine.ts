export type TypedInputScore = {
  typedCharacters: number;
  correctCharacters: number;
};

export function scoreTypedInput(
  expected: string,
  previousInput: string,
  nextInput: string,
): TypedInputScore {
  let sharedPrefixLength = 0;
  while (
    sharedPrefixLength < previousInput.length
    && sharedPrefixLength < nextInput.length
    && previousInput[sharedPrefixLength] === nextInput[sharedPrefixLength]
  ) {
    sharedPrefixLength += 1;
  }
  let sharedSuffixLength = 0;
  while (
    sharedSuffixLength < previousInput.length - sharedPrefixLength
    && sharedSuffixLength < nextInput.length - sharedPrefixLength
    && previousInput[previousInput.length - sharedSuffixLength - 1]
      === nextInput[nextInput.length - sharedSuffixLength - 1]
  ) {
    sharedSuffixLength += 1;
  }
  const addedCharacters = nextInput.slice(
    sharedPrefixLength,
    nextInput.length - sharedSuffixLength,
  );
  let correctCharacters = 0;

  for (let index = 0; index < addedCharacters.length; index += 1) {
    if (addedCharacters[index] === expected[sharedPrefixLength + index]) {
      correctCharacters += 1;
    }
  }

  return {
    typedCharacters: addedCharacters.length,
    correctCharacters,
  };
}

export function isWordCorrect(expected: string, input: string): boolean {
  return input === expected;
}

export function getTypingWpm(correctCharacters: number, elapsedSeconds: number): number {
  if (elapsedSeconds <= 0 || correctCharacters <= 0) return 0;
  return Math.round(correctCharacters / 5 / (elapsedSeconds / 60));
}

export function getTypingRawWpm(typedCharacters: number, elapsedSeconds: number): number {
  if (elapsedSeconds <= 0 || typedCharacters <= 0) return 0;
  return Math.round(typedCharacters / 5 / (elapsedSeconds / 60));
}

export function getTypingAccuracy(correctCharacters: number, typedCharacters: number): number {
  if (typedCharacters <= 0) return 100;
  return Math.max(0, Math.min(100, Math.round((correctCharacters / typedCharacters) * 100)));
}

export function getRaceProgress(completedWords: number, totalWords: number): number {
  if (totalWords <= 0) return 0;
  return Math.max(0, Math.min(100, (completedWords / totalWords) * 100));
}
