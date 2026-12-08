import { Scissors } from "lucide-react";

export function BarberEmblem({ name }: { name: string }) {
  return (
    <div className="brand-emblem" role="img" aria-label={name}>
      <svg className="emblem-sign" viewBox="0 0 480 320" aria-hidden="true">
        <defs>
          <linearGradient id="emblem-face" x2="0" y2="1">
            <stop stopColor="#183b67" />
            <stop offset=".56" stopColor="#0b1933" />
            <stop offset="1" stopColor="#071323" />
          </linearGradient>
          <linearGradient id="emblem-ribbon" x2="0" y2="1">
            <stop stopColor="#d2262c" />
            <stop offset="1" stopColor="#7f1118" />
          </linearGradient>
          <path id="emblem-outline" d="M240 42C297 42 337 61 365 98H408Q424 98 431 110Q438 122 453 124Q471 127 471 149V220Q471 242 451 245Q435 247 429 259Q422 271 407 271H358Q307 312 240 312Q173 312 122 271H73Q58 271 51 259Q45 247 29 245Q9 242 9 220V149Q9 127 27 124Q42 122 49 110Q56 98 72 98H115C143 61 183 42 240 42Z" />
        </defs>
        <use href="#emblem-outline" fill="url(#emblem-face)" stroke="#0b1220" strokeWidth="17" />
        <use href="#emblem-outline" fill="none" stroke="#315c89" strokeWidth="12" />
        <use href="#emblem-outline" fill="none" stroke="#f5f1e8" strokeWidth="7" />
        <use href="#emblem-outline" fill="none" stroke="#a81a22" strokeWidth="2.5" />
        <path d="M74 216Q240 168 406 216L390 230L402 249Q240 212 78 249L90 230Z" fill="url(#emblem-ribbon)" stroke="#f0c7a1" strokeWidth="2" strokeLinejoin="round" />
        <path d="M167 109l-20-19m15 30-29-10m180-1 20-19m-15 30 29-10M155 265h53m64 0h53" fill="none" stroke="#dcc9aa" strokeWidth="2.5" strokeLinecap="round" />
        <text className="emblem-name" x="240" y="184" textAnchor="middle" textLength="353" lengthAdjust="spacingAndGlyphs">{name.toUpperCase()}</text>
        <text className="emblem-ribbon-label" x="240" y="222" textAnchor="middle">CORTE &amp; BARBA</text>
      </svg>
      <span className="emblem-pole emblem-pole--center" aria-hidden="true" />
      <span className="emblem-pole emblem-pole--left" aria-hidden="true" />
      <span className="emblem-pole emblem-pole--right" aria-hidden="true" />
      <Scissors className="emblem-scissors" aria-hidden="true" />
    </div>
  );
}
