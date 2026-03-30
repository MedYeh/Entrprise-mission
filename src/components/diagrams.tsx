export function ProfitDiagram() {
  return (
    <svg viewBox="0 0 300 200" className="w-full max-w-md" fill="none">
      {/* Dollar sign center */}
      <circle cx="150" cy="100" r="55" stroke="#9b5de5" strokeWidth="3" opacity="0.4" />
      <circle cx="150" cy="100" r="40" stroke="#9b5de5" strokeWidth="2" opacity="0.6" />
      <text x="150" y="115" textAnchor="middle" fill="#9b5de5" fontSize="42" fontWeight="bold">€</text>
      {/* Arrows pointing inward */}
      <line x1="35" y1="35" x2="105" y2="70" stroke="#f15bb5" strokeWidth="2" strokeDasharray="5 5" opacity="0.6" />
      <line x1="265" y1="35" x2="195" y2="70" stroke="#f15bb5" strokeWidth="2" strokeDasharray="5 5" opacity="0.6" />
      <line x1="35" y1="165" x2="105" y2="130" stroke="#f15bb5" strokeWidth="2" strokeDasharray="5 5" opacity="0.6" />
      <line x1="265" y1="165" x2="195" y2="130" stroke="#f15bb5" strokeWidth="2" strokeDasharray="5 5" opacity="0.6" />
      {/* Labels */}
      <text x="25" y="28" fill="#fff" fontSize="12" opacity="0.7" fontWeight="500">Ressources</text>
      <text x="225" y="28" fill="#fff" fontSize="12" opacity="0.7" fontWeight="500">Travail</text>
      <text x="15" y="180" fill="#fff" fontSize="12" opacity="0.7" fontWeight="500">Capital</text>
      <text x="225" y="180" fill="#fff" fontSize="12" opacity="0.7" fontWeight="500">Marché</text>
    </svg>
  );
}

export function ChallengesDiagram() {
  return (
    <svg viewBox="0 0 400 200" className="w-full max-w-lg" fill="none">
      {/* Earth */}
      <circle cx="200" cy="90" r="50" stroke="#00f5d4" strokeWidth="2.5" opacity="0.5" />
      <circle cx="200" cy="90" r="47" stroke="#00f5d4" strokeWidth="1" opacity="0.3" strokeDasharray="4 4" />
      <text x="200" y="100" textAnchor="middle" fill="#00f5d4" fontSize="36">🌍</text>
      {/* Warning icons around */}
      <text x="60" y="55" textAnchor="middle" fontSize="28">🌡️</text>
      <text x="60" y="80" textAnchor="middle" fill="#ff6b35" fontSize="13" fontWeight="600">Climat</text>
      <text x="340" y="55" textAnchor="middle" fontSize="28">⚖️</text>
      <text x="340" y="80" textAnchor="middle" fill="#f15bb5" fontSize="13" fontWeight="600">Inégalités</text>
      <text x="60" y="140" textAnchor="middle" fontSize="28">🏭</text>
      <text x="60" y="165" textAnchor="middle" fill="#fee440" fontSize="13" fontWeight="600">Pollution</text>
      <text x="340" y="140" textAnchor="middle" fontSize="28">📉</text>
      <text x="340" y="165" textAnchor="middle" fill="#9b5de5" fontSize="13" fontWeight="600">Crises</text>
      {/* Arrow to responsibility */}
      <line x1="200" y1="150" x2="200" y2="180" stroke="#00f5d4" strokeWidth="2.5" markerEnd="url(#arrowG)" />
      <defs><marker id="arrowG" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10" fill="#00f5d4" /></marker></defs>
      <text x="200" y="198" textAnchor="middle" fill="#00f5d4" fontSize="14" fontWeight="bold">→ Responsabilité exigée</text>
    </svg>
  );
}

export function MissionDiagram() {
  return (
    <svg viewBox="0 0 380 220" className="w-full max-w-lg" fill="none">
      {/* Two overlapping circles - Venn */}
      <circle cx="150" cy="100" r="70" stroke="#9b5de5" strokeWidth="2.5" fill="#9b5de5" fillOpacity="0.06" />
      <circle cx="230" cy="100" r="70" stroke="#00f5d4" strokeWidth="2.5" fill="#00f5d4" fillOpacity="0.06" />
      <text x="110" y="95" fill="#9b5de5" fontSize="16" fontWeight="bold">PROFIT</text>
      <text x="105" y="115" fill="#9b5de5" fontSize="12" opacity="0.8">Commercial</text>
      <text x="230" y="95" fill="#00f5d4" fontSize="16" fontWeight="bold">MISSION</text>
      <text x="225" y="115" fill="#00f5d4" fontSize="12" opacity="0.8">Sociale/Env.</text>
      <text x="190" y="100" textAnchor="middle" fill="#fee440" fontSize="24">⚡</text>
      <text x="190" y="190" textAnchor="middle" fill="#fee440" fontSize="15" fontWeight="bold">Entreprise à Mission</text>
      <text x="190" y="210" textAnchor="middle" fill="#fff" fontSize="12" opacity="0.6">Profit encadré par la mission</text>
    </svg>
  );
}

export function ComiteDiagram() {
  return (
    <svg viewBox="0 0 400 220" className="w-full max-w-lg" fill="none">
      {/* Enterprise box */}
      <rect x="130" y="10" width="140" height="45" rx="10" stroke="#9b5de5" strokeWidth="2" fill="#9b5de5" fillOpacity="0.1" />
      <text x="200" y="40" textAnchor="middle" fill="#9b5de5" fontSize="15" fontWeight="bold">Entreprise</text>
      {/* Arrow down */}
      <line x1="200" y1="55" x2="200" y2="80" stroke="#fff" strokeWidth="1.5" opacity="0.4" />
      {/* Mission statuts */}
      <rect x="110" y="80" width="180" height="45" rx="10" stroke="#00f5d4" strokeWidth="2" fill="#00f5d4" fillOpacity="0.1" />
      <text x="200" y="110" textAnchor="middle" fill="#00f5d4" fontSize="14" fontWeight="bold">Mission dans les Statuts</text>
      {/* Two branches */}
      <line x1="145" y1="125" x2="90" y2="155" stroke="#fee440" strokeWidth="1.5" opacity="0.5" />
      <line x1="255" y1="125" x2="310" y2="155" stroke="#f15bb5" strokeWidth="1.5" opacity="0.5" />
      {/* Comité */}
      <rect x="25" y="155" width="130" height="50" rx="10" stroke="#fee440" strokeWidth="2" fill="#fee440" fillOpacity="0.1" />
      <text x="90" y="178" textAnchor="middle" fill="#fee440" fontSize="13" fontWeight="bold">Comité</text>
      <text x="90" y="195" textAnchor="middle" fill="#fee440" fontSize="11" opacity="0.8">de Mission</text>
      {/* OTI */}
      <rect x="245" y="155" width="130" height="50" rx="10" stroke="#f15bb5" strokeWidth="2" fill="#f15bb5" fillOpacity="0.1" />
      <text x="310" y="178" textAnchor="middle" fill="#f15bb5" fontSize="13" fontWeight="bold">Organisme</text>
      <text x="310" y="195" textAnchor="middle" fill="#f15bb5" fontSize="11" opacity="0.8">Tiers Indépendant</text>
    </svg>
  );
}

export function EnergyExample() {
  return (
    <svg viewBox="0 0 420 180" className="w-full max-w-lg" fill="none">
      {/* Factory */}
      <rect x="30" y="40" width="100" height="80" rx="8" stroke="#ff6b35" strokeWidth="2" fill="#ff6b35" fillOpacity="0.1" />
      <text x="80" y="75" textAnchor="middle" fontSize="32">🏭</text>
      <text x="80" y="100" textAnchor="middle" fill="#ff6b35" fontSize="12" fontWeight="600">Entreprise</text>
      <text x="80" y="115" textAnchor="middle" fill="#ff6b35" fontSize="10" opacity="0.8">Énergétique</text>
      {/* Arrow */}
      <line x1="140" y1="80" x2="200" y2="80" stroke="#00f5d4" strokeWidth="2.5" strokeDasharray="6 4" />
      <polygon points="200,74 214,80 200,86" fill="#00f5d4" />
      <text x="175" y="68" textAnchor="middle" fill="#00f5d4" fontSize="12" fontWeight="600">Mission</text>
      {/* Green result */}
      <rect x="225" y="40" width="130" height="80" rx="8" stroke="#00c853" strokeWidth="2" fill="#00c853" fillOpacity="0.1" />
      <text x="290" y="75" textAnchor="middle" fontSize="32">🌱</text>
      <text x="290" y="100" textAnchor="middle" fill="#00c853" fontSize="12" fontWeight="bold">Réduction CO₂</text>
      <text x="290" y="115" textAnchor="middle" fill="#00c853" fontSize="10" opacity="0.8">Investissement durable</text>
      {/* Cost note */}
      <text x="210" y="155" textAnchor="middle" fill="#fee440" fontSize="13" fontWeight="500">💰 Coût court terme → 🌍 Bénéfice long terme</text>
      <text x="210" y="175" textAnchor="middle" fill="#fff" fontSize="11" opacity="0.5">Ex: Danone, MAIF</text>
    </svg>
  );
}

export function StatutDiagram() {
  return (
    <svg viewBox="0 0 400 220" className="w-full max-w-lg" fill="none">
      {/* Top: Statut juridique */}
      <rect x="125" y="5" width="150" height="45" rx="10" stroke="#00bbf9" strokeWidth="2" fill="#00bbf9" fillOpacity="0.1" />
      <text x="200" y="35" textAnchor="middle" fill="#00bbf9" fontSize="14" fontWeight="bold">Statut Juridique</text>
      {/* Three branches */}
      <line x1="150" y1="50" x2="70" y2="85" stroke="#fff" strokeWidth="1" opacity="0.4" />
      <line x1="200" y1="50" x2="200" y2="85" stroke="#fff" strokeWidth="1" opacity="0.4" />
      <line x1="250" y1="50" x2="330" y2="85" stroke="#fff" strokeWidth="1" opacity="0.4" />
      {/* SA */}
      <rect x="15" y="85" width="110" height="65" rx="10" stroke="#9b5de5" strokeWidth="2" fill="#9b5de5" fillOpacity="0.1" />
      <text x="70" y="110" textAnchor="middle" fill="#9b5de5" fontSize="20" fontWeight="bold">SA</text>
      <text x="70" y="128" textAnchor="middle" fill="#fff" fontSize="10" opacity="0.7">Conseil d'admin.</text>
      <text x="70" y="143" textAnchor="middle" fill="#fff" fontSize="10" opacity="0.7">Min. 37 000€</text>
      {/* SARL */}
      <rect x="145" y="85" width="110" height="65" rx="10" stroke="#f15bb5" strokeWidth="2" fill="#f15bb5" fillOpacity="0.1" />
      <text x="200" y="110" textAnchor="middle" fill="#f15bb5" fontSize="20" fontWeight="bold">SARL</text>
      <text x="200" y="128" textAnchor="middle" fill="#fff" fontSize="10" opacity="0.7">Gestion simple</text>
      <text x="200" y="143" textAnchor="middle" fill="#fff" fontSize="10" opacity="0.7">2-100 associés</text>
      {/* SAS */}
      <rect x="275" y="85" width="110" height="65" rx="10" stroke="#00f5d4" strokeWidth="2" fill="#00f5d4" fillOpacity="0.1" />
      <text x="330" y="110" textAnchor="middle" fill="#00f5d4" fontSize="20" fontWeight="bold">SAS</text>
      <text x="330" y="128" textAnchor="middle" fill="#fff" fontSize="10" opacity="0.7">Très flexible</text>
      <text x="330" y="143" textAnchor="middle" fill="#fff" fontSize="10" opacity="0.7">Libre organisation</text>
      {/* Bottom: what it determines */}
      <rect x="50" y="170" width="300" height="40" rx="10" stroke="#fee440" strokeWidth="1.5" fill="#fee440" fillOpacity="0.06" strokeDasharray="5 5" />
      <text x="200" y="193" textAnchor="middle" fill="#fee440" fontSize="12" fontWeight="500">Pouvoirs • Responsabilité • Organisation</text>
    </svg>
  );
}

export function StatutCompare() {
  return (
    <svg viewBox="0 0 400 200" className="w-full max-w-lg" fill="none">
      {/* SA row */}
      <rect x="15" y="10" width="370" height="55" rx="10" stroke="#9b5de5" strokeWidth="2" fill="#9b5de5" fillOpacity="0.07" />
      <text x="55" y="38" fill="#9b5de5" fontSize="22" fontWeight="bold">SA</text>
      <text x="55" y="55" fill="#fff" fontSize="11" opacity="0.7">Conseil d'administration → Décisions stratégiques</text>
      <text x="360" y="45" textAnchor="middle" fontSize="24">🏛️</text>
      {/* SARL row */}
      <rect x="15" y="75" width="370" height="55" rx="10" stroke="#f15bb5" strokeWidth="2" fill="#f15bb5" fillOpacity="0.07" />
      <text x="55" y="103" fill="#f15bb5" fontSize="22" fontWeight="bold">SARL</text>
      <text x="55" y="120" fill="#fff" fontSize="11" opacity="0.7">Gérant unique → Gestion simplifiée</text>
      <text x="360" y="110" textAnchor="middle" fontSize="24">📋</text>
      {/* SAS row */}
      <rect x="15" y="140" width="370" height="55" rx="10" stroke="#00f5d4" strokeWidth="2" fill="#00f5d4" fillOpacity="0.07" />
      <text x="55" y="168" fill="#00f5d4" fontSize="22" fontWeight="bold">SAS</text>
      <text x="55" y="185" fill="#fff" fontSize="11" opacity="0.7">Président + statuts libres → Flexibilité maximale</text>
      <text x="360" y="175" textAnchor="middle" fontSize="24">🔧</text>
    </svg>
  );
}

export function GouvClassique() {
  return (
    <svg viewBox="0 0 340 200" className="w-full max-w-md" fill="none">
      {/* Pyramid */}
      <polygon points="170,20 50,170 290,170" stroke="#9b5de5" strokeWidth="2" fill="#9b5de5" fillOpacity="0.06" />
      <text x="170" y="60" textAnchor="middle" fill="#fee440" fontSize="14" fontWeight="bold">💰 Actionnaires</text>
      <text x="170" y="100" textAnchor="middle" fill="#fff" fontSize="13" opacity="0.6">Dirigeants</text>
      <text x="170" y="135" textAnchor="middle" fill="#fff" fontSize="12" opacity="0.4">Salariés</text>
      <text x="170" y="165" textAnchor="middle" fill="#fff" fontSize="11" opacity="0.3">Société</text>
      {/* Label */}
      <text x="170" y="195" textAnchor="middle" fill="#9b5de5" fontSize="12" fontWeight="500">Modèle Shareholder — Top-down</text>
    </svg>
  );
}

export function GouvMission() {
  return (
    <svg viewBox="0 0 360 220" className="w-full max-w-md" fill="none">
      {/* Balance */}
      <line x1="180" y1="30" x2="180" y2="85" stroke="#fff" strokeWidth="2" opacity="0.4" />
      <line x1="80" y1="85" x2="280" y2="85" stroke="#fff" strokeWidth="2" opacity="0.4" />
      <circle cx="180" cy="28" r="6" fill="#fee440" />
      {/* Left plate */}
      <rect x="45" y="95" width="110" height="50" rx="10" stroke="#9b5de5" strokeWidth="2" fill="#9b5de5" fillOpacity="0.1" />
      <text x="100" y="118" textAnchor="middle" fill="#9b5de5" fontSize="13" fontWeight="bold">💰 Performance</text>
      <text x="100" y="136" textAnchor="middle" fill="#9b5de5" fontSize="11" opacity="0.8">Économique</text>
      {/* Right plate */}
      <rect x="205" y="95" width="110" height="50" rx="10" stroke="#00f5d4" strokeWidth="2" fill="#00f5d4" fillOpacity="0.1" />
      <text x="260" y="118" textAnchor="middle" fill="#00f5d4" fontSize="13" fontWeight="bold">🌍 Impact</text>
      <text x="260" y="136" textAnchor="middle" fill="#00f5d4" fontSize="11" opacity="0.8">Sociétal</text>
      {/* Shield */}
      <rect x="100" y="165" width="160" height="45" rx="10" stroke="#fee440" strokeWidth="1.5" fill="#fee440" fillOpacity="0.06" strokeDasharray="5 5" />
      <text x="180" y="188" textAnchor="middle" fill="#fee440" fontSize="13" fontWeight="500">🛡️ Protection juridique</text>
      <text x="180" y="203" textAnchor="middle" fill="#fff" fontSize="10" opacity="0.5">des dirigeants alignés</text>
    </svg>
  );
}

export function ESGDiagram() {
  return (
    <svg viewBox="0 0 360 220" className="w-full max-w-md" fill="none">
      {/* Three circles for E, S, G */}
      <circle cx="180" cy="75" r="50" stroke="#00c853" strokeWidth="2.5" fill="#00c853" fillOpacity="0.06" />
      <circle cx="130" cy="155" r="50" stroke="#00bbf9" strokeWidth="2.5" fill="#00bbf9" fillOpacity="0.06" />
      <circle cx="230" cy="155" r="50" stroke="#f15bb5" strokeWidth="2.5" fill="#f15bb5" fillOpacity="0.06" />
      <text x="180" y="68" textAnchor="middle" fill="#00c853" fontSize="28">🌿</text>
      <text x="180" y="92" textAnchor="middle" fill="#00c853" fontSize="16" fontWeight="bold">E</text>
      <text x="130" y="148" textAnchor="middle" fill="#00bbf9" fontSize="28">👥</text>
      <text x="130" y="172" textAnchor="middle" fill="#00bbf9" fontSize="16" fontWeight="bold">S</text>
      <text x="230" y="148" textAnchor="middle" fill="#f15bb5" fontSize="28">⚖️</text>
      <text x="230" y="172" textAnchor="middle" fill="#f15bb5" fontSize="16" fontWeight="bold">G</text>
    </svg>
  );
}

export function StakeholderDiagram() {
  return (
    <svg viewBox="0 0 400 260" className="w-full max-w-lg" fill="none">
      {/* Center enterprise */}
      <circle cx="200" cy="130" r="45" stroke="#9b5de5" strokeWidth="2.5" fill="#9b5de5" fillOpacity="0.1" />
      <text x="200" y="125" textAnchor="middle" fontSize="28">🏢</text>
      <text x="200" y="148" textAnchor="middle" fill="#9b5de5" fontSize="12" fontWeight="bold">Entreprise</text>
      {/* Stakeholders around */}
      {/* Salariés */}
      <circle cx="70" cy="55" r="32" stroke="#00f5d4" strokeWidth="1.5" fill="#00f5d4" fillOpacity="0.07" />
      <text x="70" y="50" textAnchor="middle" fontSize="20">👷</text>
      <text x="70" y="70" textAnchor="middle" fill="#00f5d4" fontSize="10" fontWeight="500">Salariés</text>
      <line x1="98" y1="78" x2="160" y2="100" stroke="#00f5d4" strokeWidth="1" opacity="0.4" />
      {/* Clients */}
      <circle cx="330" cy="55" r="32" stroke="#f15bb5" strokeWidth="1.5" fill="#f15bb5" fillOpacity="0.07" />
      <text x="330" y="50" textAnchor="middle" fontSize="20">🛒</text>
      <text x="330" y="70" textAnchor="middle" fill="#f15bb5" fontSize="10" fontWeight="500">Clients</text>
      <line x1="302" y1="78" x2="240" y2="100" stroke="#f15bb5" strokeWidth="1" opacity="0.4" />
      {/* Fournisseurs */}
      <circle cx="50" cy="185" r="32" stroke="#fee440" strokeWidth="1.5" fill="#fee440" fillOpacity="0.07" />
      <text x="50" y="180" textAnchor="middle" fontSize="20">📦</text>
      <text x="50" y="200" textAnchor="middle" fill="#fee440" fontSize="10" fontWeight="500">Fournisseurs</text>
      <line x1="78" y1="168" x2="160" y2="145" stroke="#fee440" strokeWidth="1" opacity="0.4" />
      {/* Investisseurs */}
      <circle cx="350" cy="185" r="32" stroke="#ff6b35" strokeWidth="1.5" fill="#ff6b35" fillOpacity="0.07" />
      <text x="350" y="180" textAnchor="middle" fontSize="20">💼</text>
      <text x="350" y="200" textAnchor="middle" fill="#ff6b35" fontSize="10" fontWeight="500">Investisseurs</text>
      <line x1="322" y1="168" x2="240" y2="145" stroke="#ff6b35" strokeWidth="1" opacity="0.4" />
      {/* Société */}
      <circle cx="200" cy="240" r="32" stroke="#00bbf9" strokeWidth="1.5" fill="#00bbf9" fillOpacity="0.07" />
      <text x="200" y="235" textAnchor="middle" fontSize="20">🌍</text>
      <text x="200" y="255" textAnchor="middle" fill="#00bbf9" fontSize="10" fontWeight="500">Société</text>
      <line x1="200" y1="210" x2="200" y2="175" stroke="#00bbf9" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

export function StakeholderExample() {
  return (
    <svg viewBox="0 0 440 160" className="w-full max-w-lg" fill="none">
      {/* Flow: Raw materials → Enterprise → Client trust */}
      <rect x="20" y="35" width="110" height="75" rx="10" stroke="#fee440" strokeWidth="2" fill="#fee440" fillOpacity="0.07" />
      <text x="75" y="65" textAnchor="middle" fontSize="26">🌿</text>
      <text x="75" y="88" textAnchor="middle" fill="#fee440" fontSize="12" fontWeight="bold">Matières</text>
      <text x="75" y="103" textAnchor="middle" fill="#fee440" fontSize="10" opacity="0.8">durables</text>
      <line x1="135" y1="72" x2="165" y2="72" stroke="#00f5d4" strokeWidth="2.5" />
      <polygon points="165,66 180,72 165,78" fill="#00f5d4" />
      <rect x="185" y="35" width="90" height="75" rx="10" stroke="#9b5de5" strokeWidth="2" fill="#9b5de5" fillOpacity="0.07" />
      <text x="230" y="65" textAnchor="middle" fontSize="26">🏢</text>
      <text x="230" y="88" textAnchor="middle" fill="#9b5de5" fontSize="11" fontWeight="500">Entreprise</text>
      <text x="230" y="103" textAnchor="middle" fill="#9b5de5" fontSize="9" opacity="0.8">à Mission</text>
      <line x1="280" y1="72" x2="310" y2="72" stroke="#00f5d4" strokeWidth="2.5" />
      <polygon points="310,66 325,72 310,78" fill="#00f5d4" />
      <rect x="330" y="35" width="110" height="75" rx="10" stroke="#00f5d4" strokeWidth="2" fill="#00f5d4" fillOpacity="0.07" />
      <text x="385" y="65" textAnchor="middle" fontSize="26">🤝</text>
      <text x="385" y="88" textAnchor="middle" fill="#00f5d4" fontSize="12" fontWeight="bold">Confiance</text>
      <text x="385" y="103" textAnchor="middle" fill="#00f5d4" fontSize="10" opacity="0.8">& Image +</text>
      <text x="220" y="140" textAnchor="middle" fill="#fff" fontSize="11" opacity="0.6">Ex: Patagonia choisit du coton bio → fidélité client ↑</text>
      <text x="220" y="158" textAnchor="middle" fill="#00f5d4" fontSize="12" fontWeight="500">Cercle vertueux de la mission</text>
    </svg>
  );
}
