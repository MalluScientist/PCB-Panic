interface HowToPlayProps {
  onBack: () => void;
}

export function HowToPlay({ onBack }: HowToPlayProps) {
  return (
    <main className="workbench-bg min-h-screen px-5 py-8">
      <div className="mx-auto max-w-4xl">
        <button type="button" onClick={onBack} className="rounded-md border border-slate-300 bg-white px-4 py-2 font-bold text-slate-800 hover:bg-slate-50">
          Back
        </button>
        <section className="mt-8 rounded-md border border-slate-200 bg-white p-6 shadow-panel md:p-8">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-teal-700">How to Play</p>
          <h1 className="mt-3 text-4xl font-black text-slate-950">Survive the prototype review</h1>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              ["Read the brief", "Each client asks for a tiny electronics design with one or two traps."],
              ["Add components", "Click component cards to place them on the SVG board. Click selected parts to remove them."],
              ["Run the test", "The rule engine checks for missing parts, dangerous choices, and layout mistakes."],
              ["Learn and retry", "Every failure gives a joke, the real technical reason, and a practical fix."],
            ].map(([title, body]) => (
              <div key={title} className="rounded-md bg-slate-100 p-4">
                <h2 className="text-lg font-black text-slate-950">{title}</h2>
                <p className="mt-2 leading-6 text-slate-700">{body}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
