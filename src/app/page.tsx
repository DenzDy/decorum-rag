import { Inter } from 'next/font/google';
import { clsx } from 'clsx';
const inter = Inter({
  subsets: ['latin'],
});
export default function Home() {
  return (
    <main className="bg-background w-full h-full flex flex-col items-center">
      <h1 className={clsx(inter.className, 'text-foreground text-[2.25rem] font-semibold')}>Email Decorum Bot</h1>
    </main>
  );
}
