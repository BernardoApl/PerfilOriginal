import type { CSSProperties } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import type { Repository } from '../../services/github';
import type { Copy, Language } from '../../data/content';
import { projectDescription, projectPhoto, projectTitle } from '../../data/projects';

export function ProjectCard({
  repo,
  t,
  language,
}: {
  repo: Repository;
  t: Copy;
  language: Language;
}) {
  const title = projectTitle(repo.name, language);
  const longestWord = Math.max(...title.split(' ').map((word) => word.length));
  return (
    <article className="project-card">
      <a className="project-link" href={repo.html_url} target="_blank" rel="noreferrer">
        <img
          className="poster-art"
          src={projectPhoto(repo.name)}
          alt=""
          width={480}
          height={624}
          decoding="async"
          draggable={false}
          onError={(event) => event.currentTarget.remove()}
        />
        <div className="project-body">
          <h3 title={repo.name} style={{ '--longest': longestWord } as CSSProperties}>
            {title}
          </h3>
          <p>{repo.description || projectDescription(repo.name, language) || t.noDescription}</p>
          <div className="project-meta">
            <span className="project-language">{repo.language || 'GitHub'}</span>
            <span>
              <span className="sr-only">{t.updated} </span>
              <time dateTime={repo.updated_at}>
                {new Intl.DateTimeFormat(language).format(new Date(repo.updated_at))}
              </time>
            </span>
            <span className="project-stars" aria-label={`${repo.stargazers_count} ${t.stars}`}>
              <Star size={13} />
              {repo.stargazers_count}
            </span>
            <ArrowUpRight className="project-arrow" size={20} aria-hidden="true" />
          </div>
        </div>
        <span className="project-shade" aria-hidden="true" />
      </a>
    </article>
  );
}
