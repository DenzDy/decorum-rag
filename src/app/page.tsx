import { Inter } from 'next/font/google';
import { clsx } from 'clsx';
const inter = Inter({
  subsets: ['latin'],
});
export default function Home() {
  return (
    <main className="bg-background w-full h-full flex flex-col items-center">
      <h1 className={clsx(inter.className, 'text-foreground text-[3.25rem] font-bold')}>wmter.ai</h1>
      <form action="" method="post" className={clsx(inter.className, 'flex flex-col gap-2')}>
        <textarea name="email-content" id="" className='w-[40vw] h-[40vh] bg-[var(--muted-foreground)] rounded-xl p-4' placeholder='Enter your email content here.'></textarea>
        <button type="submit" className='w-full p-2 rounded-lg bg-[var(--button-background)]'>Check Email</button>
      </form>
    </main>
  );
}
