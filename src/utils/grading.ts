export function isShortAnswerCorrect(userInput: string | undefined, expectedAnswer: string): boolean {
  const rawUser = (userInput || '').trim();
  const rawExpected = expectedAnswer.trim();
  if (!rawUser || !rawExpected) return false;

  const normalize = (val: string) =>
    val
      .trim()
      .toLowerCase()
      .replace(/,/g, '.')
      .replace(/\s+/g, ' ');

  const normUser = normalize(rawUser);
  const normExpected = normalize(rawExpected);

  if (normUser === normExpected) return true;
  if (normUser.replace(/\s+/g, '') === normExpected.replace(/\s+/g, '')) return true;

  // Match numeric values with optional chemistry units (g, gam, m, l, lít, ml, mol/l, %)
  const expectedMatch = normExpected.match(/^([-+]?\d+(?:\.\d+)?)\s*(g|gam|m|l|lít|ml|mol\/l|%)?$/i);
  const userNumMatch = normUser.match(/^([-+]?\d+(?:\.\d+)?)$/);

  if (expectedMatch && userNumMatch) {
    const expectedNum = parseFloat(expectedMatch[1]);
    const userNum = parseFloat(userNumMatch[1]);
    if (!Number.isNaN(expectedNum) && !Number.isNaN(userNum)) {
      return Math.abs(expectedNum - userNum) < 1e-6;
    }
  }

  return false;
}
