import { Sparkles } from "lucide-react";

export function MakerHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-black/10 bg-white/90 px-4 py-4 backdrop-blur-xl sm:px-6">
      <div className="mx-auto flex max-w-5xl items-center gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-800 text-white shadow-lg shadow-emerald-900/10">
          <Sparkles className="h-5 w-5" strokeWidth={2} />
        </div>
        <div>
          <h1 className="font-serif text-xl font-semibold tracking-tight text-stone-950">
            Gesprekskaarten Maker
          </h1>
          <p className="text-sm text-stone-500">Moreel beraad - ETZ & Algemeen</p>
        </div>
      </div>
    </header>
  );
}
