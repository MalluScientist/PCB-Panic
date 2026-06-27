interface HomeScreenProps {
  onStartCareer: () => void;
  onLevelSelect: () => void;
  onHowToPlay: () => void;
}

export function HomeScreen({ onStartCareer, onLevelSelect, onHowToPlay }: HomeScreenProps) {
  return (
    <main className="workbench-bg min-h-screen px-5 py-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center gap-8">
        <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-teal-700">Almost Working Electronics Pvt. Ltd.</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-black leading-tight text-slate-950 md:text-7xl">PCB Panic: Intern Edition</h1>
            <p className="mt-4 text-2xl font-bold text-amber-700">Design it. Route it. Smoke it. Learn it.</p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              A local web game where beginner engineers survive client briefs, suspicious components, and educational magic smoke.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={onStartCareer} className="rounded-md bg-slate-950 px-6 py-4 text-base font-black text-white shadow-panel hover:bg-slate-800">
                Start Career Mode
              </button>
              <button type="button" onClick={onLevelSelect} className="rounded-md border border-teal-700 bg-white px-6 py-4 text-base font-black text-teal-900 shadow-sm hover:bg-teal-50">
                Level Select
              </button>
              <button type="button" onClick={onHowToPlay} className="rounded-md border border-slate-300 bg-white px-6 py-4 text-base font-black text-slate-900 shadow-sm hover:bg-slate-50">
                How to Play
              </button>
            </div>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-panel">
            <div className="rounded-md bg-emerald-900 p-4">
              <svg viewBox="0 0 520 340" role="img" aria-label="Cartoon PCB preview" className="w-full">
                <rect x="16" y="16" width="488" height="308" rx="18" fill="#16a34a" />
                <path d="M70 95 H430 M110 245 H380 M180 70 V270 M345 70 V270" stroke="#fde68a" strokeWidth="8" strokeLinecap="round" opacity="0.5" />
                <circle cx="102" cy="95" r="15" fill="#facc15" />
                <circle cx="430" cy="95" r="15" fill="#facc15" />
                <rect x="188" y="122" width="144" height="86" rx="12" fill="#0f172a" />
                <text x="260" y="171" textAnchor="middle" fill="#e2e8f0" fontSize="18" fontWeight="900">INTERN IC</text>
                <rect x="76" y="220" width="92" height="44" rx="10" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4" />
                <text x="122" y="247" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">LED?</text>
                <circle cx="410" cy="238" r="31" fill="#94a3b8" opacity="0.9" />
                <circle cx="438" cy="204" r="20" fill="#cbd5e1" opacity="0.72" />
                <text x="330" y="294" fill="#dcfce7" fontSize="19" fontWeight="900">Warranty has left the chat</text>
              </svg>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
