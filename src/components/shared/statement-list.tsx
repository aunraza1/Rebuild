import './statement-list.css';

type Statement = readonly [title: string, description: string];

/** Large lines that fill with ink as each one scrolls into the middle of the screen. */
export function StatementList({ items }: { items: readonly Statement[] }) {
  return (
    <ul className="statements">
      {items.map(([title, description]) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>
      ))}
    </ul>
  );
}
