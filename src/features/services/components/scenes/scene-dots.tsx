/** Phone-only progress dots for a pinned scroll scene: shows how far through it the visitor is. */
export function SceneDots({
  count,
  step,
  onJump,
}: {
  count: number;
  step: number;
  onJump: (index: number) => void;
}) {
  return (
    <div className="scene-dots" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          tabIndex={-1}
          data-active={index <= step || undefined}
          onClick={() => onJump(index)}
        />
      ))}
    </div>
  );
}
