/** Title text with its key words (accent, an exact part of title) in the red serif italic. */
export function AccentTitle({ title, accent, light = false }: { title: string; accent?: string; light?: boolean }) {
  const start = accent ? title.indexOf(accent) : -1;
  if (!accent || start < 0) return <>{title}</>;
  return <>{title.slice(0, start)}<em className={`t-accent ${light ? "t-accent-light" : ""}`}>{accent}</em>{title.slice(start + accent.length)}</>;
}
