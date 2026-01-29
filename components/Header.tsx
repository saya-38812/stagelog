import Link from 'next/link';

export default function Header() {
  return (
    <header>
      <Link href="/search">
        <h1>StageLog</h1>
      </Link>
    </header>
  );
}

