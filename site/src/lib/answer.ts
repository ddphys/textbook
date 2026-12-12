export interface AnswerRule {
  correct: number;
  decimals?: number;
  domain?: 'signed' | 'nonnegative' | 'positive';
  /** Absolute experimental uncertainty, never a substitute for rounding. */
  tolerance?: number;
}

export type Verdict = 'right' | 'wrong' | 'invalid' | 'negative' | 'positive' | 'round';

// Keep the decimal digits supplied by the reader. Converting to a double alone
// loses the distinction between 3.438 and 3.4380000000000001.
function decimal(raw: string) {
  const text = raw.trim().replace(',', '.').replace(/^−/, '-');
  if (text.length > 128) return null;
  const match = /^([+-]?)(\d+(?:\.\d*)?|\.\d+)(?:e([+-]?\d+))?$/i.exec(text);
  if (!match || !Number.isFinite(Number(text))) return null;
  const [, sign, mantissa, exponent = '0'] = match;
  const [whole, fraction = ''] = mantissa.split('.');
  const digits = (whole + fraction).replace(/^0+/, '');
  if (!digits) return { coefficient: '0', power: 0, value: 0 };
  const value = Number(text);
  if (value === 0) return null; // Underflow cannot turn a nonzero answer into zero.
  const significant = digits.replace(/0+$/, '');
  const power = Number(exponent) - fraction.length + digits.length - significant.length;
  return { coefficient: (sign === '-' ? '-' : '') + significant, power, value };
}

export function validateRule(rule: AnswerRule) {
  const { correct, decimals, tolerance = 0, domain } = rule;
  const key = decimal(String(correct));
  if (!key || !Number.isFinite(tolerance) || tolerance < 0 ||
      (domain === 'positive' && correct <= 0) || (domain === 'nonnegative' && correct < 0)) {
    throw new Error('Недопустимый эталон ответа или допуск');
  }
  if (decimals !== undefined && (!Number.isInteger(decimals) || decimals < 0 ||
      tolerance !== 0 || key.power < -decimals)) {
    throw new Error('Для округления задайте готовый эталон нужной точности без допуска');
  }
}

export function checkAnswer(raw: string, rule: AnswerRule): Verdict {
  const answer = decimal(raw);
  if (!answer) return 'invalid';
  if (rule.domain === 'nonnegative' && answer.value < 0) return 'negative';
  if (rule.domain === 'positive' && answer.value <= 0) return 'positive';
  if (rule.decimals !== undefined && answer.power < -rule.decimals) return 'round';
  if (rule.tolerance) {
    return Math.abs(answer.value - rule.correct) <= rule.tolerance ? 'right' : 'wrong';
  }
  const key = decimal(String(rule.correct))!;
  return answer.coefficient === key.coefficient && answer.power === key.power ? 'right' : 'wrong';
}

// No submissions → null. A partial or incorrect set → false. Only a full set → true.
export function gradeTasks(fields: { task: string; result: boolean | null }[]) {
  const tasks: Record<string, boolean | null> = Object.create(null);
  for (const { task, result } of fields) {
    const previous = tasks[task];
    if (previous === undefined) tasks[task] = result;
    else if (previous !== null || result !== null) tasks[task] = previous === true && result === true;
  }
  return tasks;
}
