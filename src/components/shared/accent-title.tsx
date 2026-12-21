/** Section title text with its closing words in the orange italic accent. */
export function AccentTitle({ text, words = 2 }: { text: string; words?: number }) {
  const parts = text.split(' ');
  const lead = parts.slice(0, -words).join(' ');

  return (
    <>
      {lead} <span className="accent">{parts.slice(-words).join(' ')}</span>
    </>
  );
}
