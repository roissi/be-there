import Link from 'next/link';

const editions = [2024, 2025, 2026] as const;

export function MovieEditions({
  current,
  className,
}: {
  current: (typeof editions)[number];
  className?: string;
}) {
  return (
    <nav aria-label="Éditions" className={className}>
      {editions.map((year) =>
        year === current ? (
          <span key={year} aria-current="page">
            {year}
          </span>
        ) : (
          <Link key={year} href={`/movie${year}`}>
            {year}
          </Link>
        )
      )}
    </nav>
  );
}
