import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import './globals.css';

export const metadata = {
  title: 'Zen-Money',
  description: 'Учёт доходов и расходов',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <header className="header">
          <Link className="header__title" href="/">
            Zen-Money
          </Link>
          <nav className="nav">
            <Link className="nav__link" href="/">
              Операции
            </Link>
            <Link className="nav__link" href="/add">
              Добавить
            </Link>
          </nav>
          <ThemeToggle />
        </header>
        <main className="layout">{children}</main>
      </body>
    </html>
  );
}
