import { CandlestickChart } from 'lucide-react';

export function Logo() {
  return (
    <a href="/" className="flex items-center gap-2" aria-label="Vertex Trade Home">
      <CandlestickChart className="h-6 w-6 text-primary" />
      <span className="font-headline text-xl font-bold">Vertex Trade</span>
    </a>
  );
}
