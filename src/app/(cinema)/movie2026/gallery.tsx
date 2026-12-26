'use client';

import Link from 'next/link';
import { MovieEditions } from '../movie-editions';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  GalleryHorizontal,
  List,
  Plus,
  Minus,
  ZoomIn,
  X,
} from 'lucide-react';
import { useState, useRef, useEffect, type CSSProperties } from 'react';
import { films } from './films';
import s from './movie.module.css';

export function Gallery() {
  const [active, setActive] = useState(0);
  const [extended, setExtended] = useState(false);
  const [list, setList] = useState(false);
  const viewer = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const touch = useRef({ x: 0, y: 0 });
  const count = extended ? films.length : 10;
  const selection = films.slice(0, count);
  const film = films[active];

  function move(step: number) {
    setActive((i) => (i + step + count) % count);
  }

  useEffect(() => {
    function navigate(e: KeyboardEvent) {
      if (list || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        setActive(
          (i) => (i + (e.key === 'ArrowRight' ? 1 : -1) + count) % count
        );
      }
    }
    window.addEventListener('keydown', navigate);
    return () => window.removeEventListener('keydown', navigate);
  }, [count, list]);

  return (
    <main className={s.page}>
      <header className={s.bar}>
        <Link href="https://bethere.cyrildegraeve.dev/" className={s.brand}>
          <svg viewBox="0 0 40 40" width="36" aria-hidden="true">
            <circle cx="19" cy="19" r="18" fill="currentColor" />
            {[0, 72, 144, 216, 288].map((angle) => (
              <circle
                key={angle}
                cx="19"
                cy="8.5"
                r="4.3"
                transform={`rotate(${angle} 19 19)`}
                fill="var(--paper)"
              />
            ))}
            <circle cx="19" cy="19" r="2" fill="var(--paper)" />
            <path d="M19 36H40" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span>Cyril De Graeve</span>
        </Link>
        <MovieEditions current={2026} />
        <button ref={toggle} onClick={() => setList(!list)}>
          {list ? <GalleryHorizontal /> : <List />}
          {list ? 'Galerie' : 'Liste'}
        </button>
      </header>
      <h1 className={s.title}>
        Mon top ciné{' '}
        <span>
          2026
          <svg viewBox="0 0 240 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M1 17Q87 -4 234 3L239 6Q98 7 11 22Z M40 21Q120 9 216 12L220 14Q118 15 40 24Z"
            />
          </svg>
        </span>
      </h1>
      {list ? (
        <ol className={s.list}>
          {selection.map(({ rank, title, poster, director }, i) => (
            <li key={rank}>
              <button
                onClick={() => {
                  setActive(i);
                  setList(false);
                  toggle.current?.focus();
                  window.scrollTo(0, 0);
                }}
              >
                <b>{rank}</b>
                <Image src={poster} alt="" width={50} height={72} />
                <span>
                  {title}
                  <small>{director}</small>
                </span>
                <ArrowRight />
              </button>
            </li>
          ))}
        </ol>
      ) : (
        <section
          aria-label="Galerie des affiches"
          aria-roledescription="carrousel"
        >
          <div
            className={s.stage}
            onTouchStart={({ touches }) => {
              const t = touches[0];
              touch.current = { x: t.clientX, y: t.clientY };
            }}
            onTouchEnd={({ changedTouches }) => {
              const t = changedTouches[0];
              const dx = t.clientX - touch.current.x;
              if (
                Math.abs(dx) >
                Math.max(40, Math.abs(t.clientY - touch.current.y))
              )
                move(dx < 0 ? 1 : -1);
            }}
          >
            {selection.map(({ rank, title, poster }, i) => {
              const half = Math.floor(count / 2);
              const offset = ((i - active + count + half) % count) - half;
              const distance = Math.abs(offset);
              return (
                <button
                  key={rank}
                  className={s.card}
                  data-center={!distance}
                  disabled={distance > 3}
                  tabIndex={distance ? -1 : 0}
                  aria-label={
                    distance
                      ? `Voir le nº ${rank} : ${title}`
                      : `Agrandir l’affiche de ${title}`
                  }
                  style={
                    {
                      '--i': offset,
                      '--d': distance,
                      '--drop': distance ** 2,
                      zIndex: 10 - distance,
                    } as CSSProperties
                  }
                  onClick={() =>
                    distance ? setActive(i) : viewer.current?.showModal()
                  }
                >
                  <Image
                    src={poster}
                    alt=""
                    width={440}
                    height={650}
                    sizes="(max-width: 700px) 64vw, 440px"
                    priority={i === 0}
                    draggable={false}
                  />
                  {!distance && (
                    <>
                      <span className={s.stamp}>{rank}</span>
                      <ZoomIn className={s.zoom} />
                    </>
                  )}
                </button>
              );
            })}
          </div>
          <div className={s.controls}>
            <button aria-label="Film précédent" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <div aria-live="polite" aria-atomic="true">
              <h2 key={film.rank}>
                <span className="sr-only">
                  {film.rank} sur {count} :{' '}
                </span>
                {film.title}
              </h2>
              <p>{film.director}</p>
            </div>
            <button aria-label="Film suivant" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </section>
      )}
      <footer className={s.footer}>
        {!list && (
          <div className={s.progress}>
            {film.rank}
            <span>
              <i style={{ width: (100 * (active + 1)) / count + '%' }} />
            </span>
            {count}
          </div>
        )}
        <button
          className={extended ? undefined : s.encore}
          onClick={() => {
            if (extended && active >= 10) setActive(0);
            if (!extended && !list) setActive(10);
            setExtended(!extended);
          }}
        >
          {!extended && (
            <svg className={s.marker} viewBox="0 0 94 36" aria-hidden="true">
              <path d="M1 26Q35 8 84 15L86 19Q41 14 5 30ZM9 31Q35 18 69 19Q36 21 11 33Z" />
              <path d="M65 1Q80 6 93 17L92 20Q76 26 63 35L60 32Q70 22 85 17L63 5Z" />
            </svg>
          )}
          {extended ? <Minus /> : <Plus />}
          {extended ? 'Revenir au top 10' : 'Un peu de rab ? Top 15 si tu cliques ici'}
        </button>
      </footer>
      <p className="mt-6 text-center font-mono text-xs opacity-70">
        © 2027 • CDG
      </p>
      <dialog
        ref={viewer}
        aria-label={film.title}
        className={s.viewer}
        onClick={() => viewer.current?.close()}
      >
        <button aria-label="Fermer">
          <X />
        </button>
        <Image
          src={film.poster}
          width={1100}
          height={1600}
          alt={film.title}
          unoptimized
        />
      </dialog>
    </main>
  );
}
