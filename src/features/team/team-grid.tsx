import Image from 'next/image';
import { team } from './team';

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/** Team cards; members without a portrait get a branded monogram placeholder. */
export function TeamGrid() {
  return (
    <ul className="team-grid">
      {team.map((member) => (
        <li key={member.name}>
          <div className="team-portrait">
            {member.photo ? (
              <Image
                src={member.photo.src}
                alt={member.photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 25vw"
              />
            ) : (
              <span className="team-monogram" aria-hidden="true">
                {initials(member.name)}
              </span>
            )}
          </div>
          <div className="team-info">
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
