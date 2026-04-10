import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "No disponible",
  description: "Aquest lloc web no està disponible temporalment a causa d'una discrepància en la seva gestió i titularitat.",
};

export default function MensajePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white px-6 py-16">
      <div className="max-w-5xl w-full rounded-[2rem] border border-white/10 bg-slate-900/95 p-10 shadow-2xl shadow-black/50">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-center mb-8 break-words whitespace-normal">
Aquest lloc web no està disponible temporalment a causa d'una revisió en la seva gestió i titularitat.
       </h1>
        <div className="mx-auto max-w-3xl text-center text-base md:text-xl leading-9 text-slate-300 break-words whitespace-normal">
          <p className="mb-6">
Estem treballant per resoldre la situació al més aviat possible.          </p>
          <p>
Disculpeu les molèsties.          </p>
        </div>
      </div>
    </div>
  );
}
