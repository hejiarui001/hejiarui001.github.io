/**
 * Clean heading text extracted by Astro when `rehype-katex` is enabled.
 * Astro's heading extractor concatenates MathML, `\annotation` TeX source,
 * and visual HTML output (e.g. `α\alphaα` or `Δt\Delta tΔt`).
 */
export function cleanTocText(raw: string): string {
  if (!raw) return '';
  let text = raw;

  // Pattern 1: MathML unicode + LaTeX command + visual unicode
  // e.g. `α\alphaα` -> `α`, `Δt\Delta tΔt` -> `Δt`
  text = text.replace(/([α-ωΑ-ΩΔθτπλσμΩ±×÷≈≤≥≠∞]+)(\s*[a-zA-Z0-9_]*?)(\\[a-zA-Z]+(?:\s+[a-zA-Z]+)*)\1\2/g, '$1$2');

  // Pattern 2: Generic duplicated block around a backslash LaTeX command (e.g. `x\alpha x`)
  text = text.replace(/([^\s\\]+)\\[a-zA-Z]+(?:\s+[a-zA-Z]+)*\1/g, '$1');

  // Pattern 3: Strip any leftover inline TeX annotation runs like `\alpha`, `\Delta t`
  text = text.replace(/\\[a-zA-Z]+(?:\{[^}]*\})*/g, '');

  // Pattern 4: Collapse triple-repeated single non-CJK tokens left by KaTeX (`αα` -> `α`)
  text = text.replace(/([α-ωΑ-ΩΔθτπλσμΩ])\1+/g, '$1');

  return text.replace(/\s{2,}/g, ' ').trim();
}
