export function calcReadingTime(text: string): { words: number; minutes: number } {
  const clean = (text || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#>*_~\-\[\]()]/g, ' ');
  const cjkCount = (clean.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const nonCjk = clean.replace(/[\u4e00-\u9fff]/g, ' ');
  const latinWords = (nonCjk.match(/[A-Za-z0-9_]+/g) ?? []).length;
  const words = cjkCount + latinWords;
  const minutes = Math.max(1, Math.ceil(words / 350));
  return { words, minutes };
}
