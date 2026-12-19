/** Hero headline that wipes in line by line, closing words in the orange italic. */
export function HeroTitle({ text }: { text: string }) {
  const words = text.split(' ');
  const count = words.length > 2 ? 2 : 1;

  return (
    <>
      <span className="hero-line">{words.slice(0, -count).join(' ')}</span>{' '}
      <em className="hero-line">{words.slice(-count).join(' ')}</em>
    </>
  );
}
