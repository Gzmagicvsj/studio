import StageMasterShell from '@/components/stagemaster-shell';
import { Music2 } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto p-4 md:p-8">
        <header className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center justify-center gap-4 mb-4">
             <Music2 className="h-10 w-10 text-primary" />
             <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary">
               StageMaster
             </h1>
          </div>
        </header>

        <StageMasterShell />
      </div>
    </main>
  );
}
