import { Outlet } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { AmbientGrid } from '@/components/ui/AmbientGrid';

export function Layout() {
  return (
    <div className="relative isolate flex min-h-screen flex-col bg-bg text-text">
      <AmbientGrid />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
