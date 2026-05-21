import Navbar from './Navbar';
import ProgressBar from './ProgressBar';

export default function Layout({ children, sidebar }) {
  return (
    <div className="min-h-screen bg-ink-black">
      <Navbar />
      <div className="mx-auto flex max-w-7xl gap-8 px-4 lg:px-8">
        <aside className="hidden w-56 shrink-0 py-8 lg:block">
          <div className="sticky top-24 space-y-6">
            <p className="font-display text-xs tracking-[0.25em] text-ink-gold">EQUIP YOUR SUPERPOWER</p>
            <ProgressBar />
            {sidebar}
          </div>
        </aside>
        <main className="min-w-0 flex-1 pb-16">{children}</main>
      </div>
    </div>
  );
}
