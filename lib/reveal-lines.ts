/** Splits text wherever a browser may wrap it: after whitespace, hyphens, and dashes. */
export function wrapSegments(text: string) {
  return text.match(/[^\s—–-]+[—–-]*\s*|[—–-]+\s*|\s+/g) ?? [];
}

/** Groups measured segments into the lines the browser rendered. */
export function groupLines(segments: { text: string; top: number }[]) {
  const lines: { text: string; top: number }[] = [];
  for (const segment of segments) {
    const line = lines.at(-1);
    if (line && Math.abs(line.top - segment.top) <= 2) line.text += segment.text;
    else lines.push({ ...segment });
  }
  return lines.map(({ text }) => text);
}
