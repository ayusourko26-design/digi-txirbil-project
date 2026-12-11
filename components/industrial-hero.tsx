export function IndustrialHero() {
  return (
    <div className="relative mx-auto w-full max-w-[620px]" role="img" aria-label="Visual de mecánica de fresado y torneado">
      <div className="absolute inset-8 rounded-full bg-amber-400/10 blur-3xl" />
      <svg
        viewBox="0 0 720 520"
        className="relative h-auto w-full drop-shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="steel" x1="80" y1="90" x2="640" y2="450" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E7E9EC" />
            <stop offset=".38" stopColor="#7C8490" />
            <stop offset=".72" stopColor="#30343A" />
            <stop offset="1" stopColor="#AEB4BC" />
          </linearGradient>
          <linearGradient id="darkSteel" x1="100" y1="120" x2="620" y2="450" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4B535E" />
            <stop offset=".5" stopColor="#242931" />
            <stop offset="1" stopColor="#11151B" />
          </linearGradient>
          <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#FDE68A" />
            <stop offset=".42" stopColor="#D97706" />
            <stop offset="1" stopColor="#78350F" />
          </linearGradient>
          <radialGradient id="workpiece" cx="0" cy="0" r="1" gradientTransform="translate(470 300) rotate(25) scale(120 50)">
            <stop stopColor="#F8FAFC" />
            <stop offset=".45" stopColor="#94A3B8" />
            <stop offset="1" stopColor="#334155" />
          </radialGradient>
          <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" stroke="#94A3B8" strokeOpacity=".12" />
          </pattern>
        </defs>

        <rect x="30" y="28" width="660" height="464" rx="38" fill="#0B0F14" stroke="#64748B" strokeOpacity=".32" />
        <rect x="30" y="28" width="660" height="464" rx="38" fill="url(#grid)" />
        <path d="M30 115H690" stroke="#64748B" strokeOpacity=".25" />
        <circle cx="66" cy="72" r="5" fill="#F59E0B" />
        <circle cx="84" cy="72" r="5" fill="#64748B" />
        <circle cx="102" cy="72" r="5" fill="#64748B" />
        <text x="608" y="77" fill="#94A3B8" fontSize="13" fontFamily="sans-serif" letterSpacing="3">
          TX-4.0
        </text>

        <g>
          <path d="M75 158H319V407H75V158Z" fill="url(#darkSteel)" stroke="url(#steel)" strokeWidth="3" />
          <path d="M92 179H302V352H92V179Z" fill="#11151B" stroke="#475569" strokeWidth="2" />
          <path d="M129 179H264V212H129V179Z" fill="#222A35" stroke="#64748B" />
          <rect x="144" y="225" width="105" height="72" rx="7" fill="#0A0D11" stroke="#475569" />
          <circle cx="196" cy="261" r="24" fill="#111827" stroke="#F59E0B" strokeWidth="3" />
          <path d="M196 247V275M182 261H210" stroke="#F59E0B" strokeWidth="3" />
          <path d="M102 352H292V383H102V352Z" fill="#1F2937" stroke="#64748B" />
          <path d="M121 383H273L295 407H99L121 383Z" fill="url(#steel)" />
          <path d="M244 212V241" stroke="#CBD5E1" strokeWidth="12" strokeLinecap="round" />
          <path d="M237 239H251L258 299H230L237 239Z" fill="url(#steel)" />
          <path d="M230 299H258L266 313H222L230 299Z" fill="#F59E0B" />
          <path d="M196 313H284V335H196V313Z" fill="url(#workpiece)" />
          <path d="M196 313V335M284 313V335" stroke="#CBD5E1" strokeWidth="3" />
          <text x="104" y="145" fill="#CBD5E1" fontSize="14" fontFamily="sans-serif" letterSpacing="4">
            FRESADO CNC
          </text>
        </g>

        <g>
          <path d="M390 158H647V407H390V158Z" fill="url(#darkSteel)" stroke="url(#steel)" strokeWidth="3" />
          <path d="M407 179H630V352H407V179Z" fill="#11151B" stroke="#475569" strokeWidth="2" />
          <path d="M429 199H609V229H429V199Z" fill="#222A35" stroke="#64748B" />
          <path d="M420 267H616V326H420V267Z" fill="#0A0D11" stroke="#475569" />
          <path d="M428 280H608V313H428V280Z" fill="#1F2937" />
          <circle cx="462" cy="296" r="31" fill="#111827" stroke="url(#steel)" strokeWidth="8" />
          <circle cx="462" cy="296" r="8" fill="#F59E0B" />
          <path d="M462 296L504 296" stroke="#CBD5E1" strokeWidth="13" strokeLinecap="round" />
          <path d="M504 296H572" stroke="url(#workpiece)" strokeWidth="25" strokeLinecap="round" />
          <path d="M572 296H595" stroke="#CBD5E1" strokeWidth="13" strokeLinecap="round" />
          <path d="M594 277V315" stroke="#94A3B8" strokeWidth="10" />
          <path d="M407 352H630V383H407V352Z" fill="#1F2937" stroke="#64748B" />
          <path d="M428 383H609L632 407H405L428 383Z" fill="url(#steel)" />
          <text x="422" y="145" fill="#CBD5E1" fontSize="14" fontFamily="sans-serif" letterSpacing="4">
            TORNEADO CNC
          </text>
        </g>

        <g>
          <path d="M339 407V248" stroke="#94A3B8" strokeWidth="3" strokeDasharray="5 8" />
          <circle cx="339" cy="248" r="26" fill="#0B0F14" stroke="#F59E0B" strokeWidth="3" />
          <path d="M339 237V259M328 248H350" stroke="#F59E0B" strokeWidth="3" />
          <path d="M339 407V438" stroke="#94A3B8" strokeWidth="3" />
        </g>

        <g>
          <circle cx="339" cy="324" r="28" fill="#D97706" stroke="#FDE68A" strokeWidth="3" />
          <path d="M315 366C315 344 328 335 339 335C350 335 363 344 363 366V411H315V366Z" fill="url(#brass)" stroke="#FDE68A" strokeWidth="2" />
          <path d="M320 368L294 387M358 368L383 386" stroke="#D97706" strokeWidth="11" strokeLinecap="round" />
          <path d="M292 385L281 399M382 385L394 399" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
          <path d="M319 386H359V424H319V386Z" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
          <path d="M330 352H348" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <path d="M318 308C327 300 351 300 360 308L354 289H324L318 308Z" fill="#F59E0B" />
          <path d="M323 290H355" stroke="#FDE68A" strokeWidth="5" strokeLinecap="round" />
        </g>

        <path d="M74 438H648" stroke="#64748B" strokeWidth="3" />
        <path d="M100 438L83 462M621 438L638 462" stroke="#64748B" strokeWidth="3" />
        <rect x="252" y="449" width="174" height="28" rx="14" fill="#F59E0B" />
        <text x="339" y="468" textAnchor="middle" fill="#1C1917" fontSize="12" fontWeight="700" fontFamily="sans-serif" letterSpacing="2">
          MECÁNICA DE PRECISIÓN
        </text>
      </svg>
    </div>
  );
}
