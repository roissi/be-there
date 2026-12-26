import s from './portfolio.module.css';

export function Brand({ href }: { href: string }) {
  return (
    <a href={href} className={s.brand}>
      <svg
        width="76"
        height="32"
        viewBox="0 0 76 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        aria-hidden="true"
      >
        <path d="M17 10.5a8.5 8.5 0 1 0 0 11" />
        <path d="M22 7.5h6a8.5 8.5 0 0 1 0 17h-6z" />
        <path d="M56.5 10.5A8.5 8.5 0 1 0 57 21v-4h-7" />
        <path d="M73 2 62 30" stroke="var(--green)" />
      </svg>
      <span>Cyril De Graeve</span>
    </a>
  );
}
