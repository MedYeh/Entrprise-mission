import { SlideWrapper } from "../components/SlideWrapper";
import {
  ProfitDiagram,
  ChallengesDiagram,
  MissionDiagram,
  ComiteDiagram,
  EnergyExample,
  StatutDiagram,
  StatutCompare,
  GouvClassique,
  GouvMission,
  ESGDiagram,
  StakeholderDiagram,
  StakeholderExample,
} from "../components/diagrams";

const TOTAL = 16;

export function Slide1() {
  return (
    <SlideWrapper slideNumber={1} totalSlides={TOTAL} subtitle="Introduction">
      <div className="flex flex-col items-center gap-8 text-center">
        <div className="animate-scale-in">
          <div className="inline-flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-purple to-accent-pink shadow-lg shadow-accent-purple/30">
            <span className="text-5xl sm:text-6xl">🎯</span>
          </div>
        </div>
        <h1 className="animate-slide-up gradient-text text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight">
          Entreprise à Mission
        </h1>
        <h2 className="animate-slide-up delay-200 text-2xl sm:text-3xl md:text-4xl font-light text-white/60">
          &amp; <span className="text-accent-cyan font-semibold">Statut Juridique</span>
        </h2>
        <div className="animate-slide-up delay-400 mt-6 flex flex-wrap justify-center gap-4">
          <span className="glass rounded-full px-5 py-2.5 text-base sm:text-lg text-accent-yellow font-semibold border border-accent-yellow/30">Gouvernance</span>
          <span className="glass rounded-full px-5 py-2.5 text-base sm:text-lg text-accent-pink font-semibold border border-accent-pink/30">Parties prenantes</span>
          <span className="glass rounded-full px-5 py-2.5 text-base sm:text-lg text-accent-cyan font-semibold border border-accent-cyan/30">Impact sociétal</span>
        </div>
        <div className="animate-fade-in delay-800 mt-8 flex items-center gap-3 text-white/30 text-base">
          <span>Swipez pour naviguer</span>
          <span className="animate-pulse text-xl">→</span>
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide2() {
  return (
    <SlideWrapper slideNumber={2} totalSlides={TOTAL} subtitle="Sommaire">
      <div className="flex flex-col items-center gap-6 w-full max-w-3xl">
        <h2 className="animate-slide-up text-4xl sm:text-6xl font-bold text-white mb-6 tracking-tight">Plan de Présentation</h2>
        <div className="flex flex-col gap-3 w-full">
          {[
            { n: "01", label: "Contexte Économique", desc: "Vision historique de l'entreprise" },
            { n: "02", label: "Entreprise à Mission", desc: "Définition et mécanismes" },
            { n: "03", label: "Statut Juridique", desc: "Structures légales (SA, SARL, SAS)" },
            { n: "04", label: "Gouvernance", desc: "Impact sur la prise de décision" },
            { n: "05", label: "Parties Prenantes", desc: "Intérêts et responsabilités" },
            { n: "06", label: "Analyse & Conclusion", desc: "Avantages, limites et perspectives" },
          ].map((item, i) => (
            <div
              key={item.n}
              className="animate-slide-up flex items-center gap-5 px-6 py-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] transition-all border border-white/10"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center border border-cyan-400/30">
                <span className="text-2xl font-mono font-bold text-cyan-300">{item.n}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-bold text-white tracking-wide">{item.label}</span>
                <span className="text-base sm:text-lg text-white/50 font-light">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide3() {
  return (
    <SlideWrapper slideNumber={3} totalSlides={TOTAL} subtitle="Contexte 1/2">
      <div className="flex flex-col items-center gap-8 text-center">
        <h2 className="animate-slide-up text-3xl sm:text-5xl font-bold text-white">
          Le Modèle <span className="text-accent-purple">Classique</span>
        </h2>
        <div className="animate-scale-in delay-200">
          <ProfitDiagram />
        </div>
        <div className="animate-slide-up delay-400 flex flex-wrap justify-center gap-4">
          {["Maximisation du profit", "Centré actionnaires", "Performance financière"].map((kw, i) => (
            <span key={i} className="glass rounded-full px-5 py-2.5 text-base sm:text-xl text-accent-purple font-semibold border border-accent-purple/30">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide4() {
  return (
    <SlideWrapper slideNumber={4} totalSlides={TOTAL} subtitle="Contexte 2/2">
      <div className="flex flex-col items-center gap-8 text-center">
        <h2 className="animate-slide-up text-3xl sm:text-5xl font-bold text-white">
          Les <span className="text-accent-cyan">Défis</span> Actuels
        </h2>
        <div className="animate-scale-in delay-200">
          <ChallengesDiagram />
        </div>
        <div className="animate-slide-up delay-400 flex flex-wrap justify-center gap-4">
          {["Changement climatique", "Inégalités sociales", "Éthique & Durabilité"].map((kw, i) => (
            <span key={i} className="glass rounded-full px-5 py-2.5 text-base sm:text-xl text-accent-cyan font-semibold border border-accent-cyan/30">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide5() {
  return (
    <SlideWrapper slideNumber={5} totalSlides={TOTAL} subtitle="Entreprise à Mission 1/3">
      <div className="flex flex-col items-center gap-8 text-center">
        <h2 className="animate-slide-up text-2xl sm:text-4xl md:text-5xl font-bold text-white">
          Qu'est-ce qu'une <span className="gradient-text">Entreprise à Mission</span> ?
        </h2>
        <div className="animate-scale-in delay-200">
          <MissionDiagram />
        </div>
        <div className="animate-slide-up delay-400 glass rounded-2xl p-6 max-w-2xl border border-accent-cyan/20">
          <p className="text-lg sm:text-2xl text-white/70 leading-relaxed">
            <span className="text-accent-cyan font-bold">Mission</span> inscrite dans les <span className="text-accent-purple font-bold">statuts</span> = juridiquement <span className="text-accent-yellow font-bold">contraignante</span>
          </p>
        </div>
        <div className="animate-slide-up delay-500 flex flex-wrap justify-center gap-3">
          {["Intérêt général", "Sociale", "Environnementale", "Contraignante"].map((kw, i) => (
            <span key={i} className="rounded-full px-4 py-2 text-sm sm:text-lg bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30 font-medium">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide6() {
  return (
    <SlideWrapper slideNumber={6} totalSlides={TOTAL} subtitle="Entreprise à Mission 2/3">
      <div className="flex flex-col items-center gap-8 text-center">
        <h2 className="animate-slide-up text-2xl sm:text-4xl md:text-5xl font-bold text-white">
          <span className="text-accent-yellow">Contrôle</span> & <span className="text-accent-pink">Vérification</span>
        </h2>
        <div className="animate-scale-in delay-200">
          <ComiteDiagram />
        </div>
        <div className="animate-slide-up delay-400 flex flex-wrap justify-center gap-3">
          {["Comité de mission", "Organisme tiers", "Crédibilité", "Transparence"].map((kw, i) => (
            <span key={i} className="rounded-full px-4 py-2 text-sm sm:text-lg bg-accent-yellow/10 text-accent-yellow border border-accent-yellow/30 font-medium">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide7() {
  return (
    <SlideWrapper slideNumber={7} totalSlides={TOTAL} subtitle="Entreprise à Mission 3/3">
      <div className="flex flex-col items-center gap-8 text-center">
        <h2 className="animate-slide-up text-2xl sm:text-4xl md:text-5xl font-bold text-white">
          Exemple <span className="text-accent-green">Concret</span>
        </h2>
        <div className="animate-scale-in delay-200">
          <EnergyExample />
        </div>
        <div className="animate-slide-up delay-400 glass rounded-2xl p-6 max-w-2xl border border-accent-green/20">
          <p className="text-lg sm:text-2xl text-white/70 leading-relaxed">
            Les <span className="text-accent-green font-bold">décisions stratégiques</span> doivent être <span className="text-accent-yellow font-bold">cohérentes</span> avec la mission
          </p>
        </div>
        <div className="animate-slide-up delay-500 flex flex-wrap justify-center gap-3">
          {["Cohérence stratégique", "Réduction CO₂", "Vision long terme"].map((kw, i) => (
            <span key={i} className="rounded-full px-4 py-2 text-sm sm:text-lg bg-accent-green/10 text-accent-green border border-accent-green/30 font-medium">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide8() {
  return (
    <SlideWrapper slideNumber={8} totalSlides={TOTAL} subtitle="Statut Juridique 1/2">
      <div className="flex flex-col items-center gap-8 text-center">
        <h2 className="animate-slide-up text-2xl sm:text-4xl md:text-5xl font-bold text-white">
          Le <span className="text-accent-blue">Statut Juridique</span>
        </h2>
        <div className="animate-scale-in delay-200">
          <StatutDiagram />
        </div>
        <div className="animate-slide-up delay-400 flex flex-wrap justify-center gap-3">
          {["Structure légale", "SA • SARL • SAS", "Répartition des pouvoirs", "Responsabilité"].map((kw, i) => (
            <span key={i} className="rounded-full px-4 py-2 text-sm sm:text-lg bg-accent-blue/10 text-accent-blue border border-accent-blue/30 font-medium">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide9() {
  return (
    <SlideWrapper slideNumber={9} totalSlides={TOTAL} subtitle="Statut Juridique 2/2">
      <div className="flex flex-col items-center gap-8 text-center">
        <h2 className="animate-slide-up text-2xl sm:text-4xl md:text-5xl font-bold text-white">
          <span className="text-accent-blue">Comparaison</span> des Statuts
        </h2>
        <div className="animate-scale-in delay-200">
          <StatutCompare />
        </div>
        <div className="animate-slide-up delay-400 glass rounded-2xl p-6 max-w-2xl border border-accent-blue/20">
          <p className="text-lg sm:text-2xl text-white/70 leading-relaxed">
            Chaque statut offre un <span className="text-accent-blue font-bold">niveau de flexibilité</span> et une <span className="text-accent-purple font-bold">structure de gouvernance</span> différents
          </p>
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide10() {
  return (
    <SlideWrapper slideNumber={10} totalSlides={TOTAL} subtitle="Gouvernance 1/3">
      <div className="flex flex-col items-center gap-8 text-center">
        <h2 className="animate-slide-up text-2xl sm:text-4xl md:text-5xl font-bold text-white">
          Gouvernance <span className="text-accent-purple">Classique</span>
        </h2>
        <div className="animate-scale-in delay-200">
          <GouvClassique />
        </div>
        <div className="animate-slide-up delay-400 flex flex-wrap justify-center gap-3">
          {["Valeur actionnariale", "Rentabilité financière", "Modèle top-down"].map((kw, i) => (
            <span key={i} className="rounded-full px-4 py-2 text-sm sm:text-lg bg-accent-purple/10 text-accent-purple border border-accent-purple/30 font-medium">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide11() {
  return (
    <SlideWrapper slideNumber={11} totalSlides={TOTAL} subtitle="Gouvernance 2/3">
      <div className="flex flex-col items-center gap-8 text-center">
        <h2 className="animate-slide-up text-2xl sm:text-4xl md:text-5xl font-bold text-white">
          Gouvernance <span className="text-accent-cyan">à Mission</span>
        </h2>
        <div className="animate-scale-in delay-200">
          <GouvMission />
        </div>
        <div className="animate-slide-up delay-400 flex flex-wrap justify-center gap-3">
          {["Équilibre économique/sociétal", "Protection juridique", "Décisions alignées"].map((kw, i) => (
            <span key={i} className="rounded-full px-4 py-2 text-sm sm:text-lg bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30 font-medium">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide12() {
  return (
    <SlideWrapper slideNumber={12} totalSlides={TOTAL} subtitle="Gouvernance 3/3">
      <div className="flex flex-col items-center gap-8 text-center">
        <h2 className="animate-slide-up text-2xl sm:text-4xl md:text-5xl font-bold text-white">
          Critères <span className="text-accent-green">ESG</span>
        </h2>
        <div className="animate-scale-in delay-200">
          <ESGDiagram />
        </div>
        <div className="animate-slide-up delay-400 glass rounded-2xl p-6 max-w-2xl border border-accent-green/20">
          <p className="text-xl sm:text-2xl text-white/60 leading-relaxed">
            <span className="text-green-400 font-bold">Environnement</span> · <span className="text-accent-blue font-bold">Social</span> · <span className="text-accent-pink font-bold">Gouvernance</span>
          </p>
          <p className="text-base sm:text-lg text-white/40 mt-2">Transformation stratégique de la prise de décision</p>
        </div>
        <div className="animate-slide-up delay-500 flex flex-wrap justify-center gap-3">
          {["ESG", "Transformation", "Décision responsable"].map((kw, i) => (
            <span key={i} className="rounded-full px-4 py-2 text-sm sm:text-lg bg-accent-green/10 text-accent-green border border-accent-green/30 font-medium">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide13() {
  return (
    <SlideWrapper slideNumber={13} totalSlides={TOTAL} subtitle="Parties Prenantes 1/2">
      <div className="flex flex-col items-center gap-8 text-center">
        <h2 className="animate-slide-up text-2xl sm:text-4xl md:text-5xl font-bold text-white">
          Les <span className="text-accent-pink">Parties Prenantes</span>
        </h2>
        <div className="animate-scale-in delay-200">
          <StakeholderDiagram />
        </div>
        <div className="animate-slide-up delay-400 flex flex-wrap justify-center gap-3">
          {["Salariés", "Clients", "Fournisseurs", "Investisseurs", "Société"].map((kw, i) => (
            <span key={i} className="rounded-full px-4 py-2 text-sm sm:text-lg bg-accent-pink/10 text-accent-pink border border-accent-pink/30 font-medium">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide14() {
  return (
    <SlideWrapper slideNumber={14} totalSlides={TOTAL} subtitle="Parties Prenantes 2/2">
      <div className="flex flex-col items-center gap-8 text-center">
        <h2 className="animate-slide-up text-2xl sm:text-4xl md:text-5xl font-bold text-white">
          Exemple : <span className="text-accent-cyan">Cercle Vertueux</span>
        </h2>
        <div className="animate-scale-in delay-200">
          <StakeholderExample />
        </div>
        <div className="animate-slide-up delay-400 glass rounded-2xl p-6 max-w-2xl border border-accent-cyan/20">
          <p className="text-lg sm:text-2xl text-white/70 leading-relaxed">
            <span className="text-accent-yellow font-bold">Matières durables</span> → <span className="text-accent-cyan font-bold">Confiance client</span> → <span className="text-accent-green font-bold">Image améliorée</span>
          </p>
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide15() {
  return (
    <SlideWrapper slideNumber={15} totalSlides={TOTAL} subtitle="Analyse Critique">
      <div className="flex flex-col items-center gap-8 text-center w-full max-w-3xl">
        <h2 className="animate-slide-up text-2xl sm:text-4xl md:text-5xl font-bold text-white">
          Analyse <span className="text-accent-yellow">Critique</span>
        </h2>
        <div className="animate-slide-up delay-200 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          {/* Avantages */}
          <div className="glass rounded-2xl p-6 border border-accent-green/30 text-left">
            <h3 className="text-accent-green font-bold text-xl sm:text-2xl mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-accent-green/20 flex items-center justify-center text-base">✓</span>
              Avantages
            </h3>
            <ul className="space-y-3">
              {["Crédibilité renforcée", "Investisseurs responsables", "Vision long terme", "Image de marque"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-base sm:text-lg text-white/70">
                  <span className="h-2 w-2 rounded-full bg-accent-green flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {/* Limites */}
          <div className="glass rounded-2xl p-6 border border-accent-orange/30 text-left">
            <h3 className="text-accent-orange font-bold text-xl sm:text-2xl mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-accent-orange/20 flex items-center justify-center text-base">!</span>
              Limites
            </h3>
            <ul className="space-y-3">
              {["Risque de greenwashing", "Contraintes administratives", "Coûts supplémentaires", "Complexité juridique"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-base sm:text-lg text-white/70">
                  <span className="h-2 w-2 rounded-full bg-accent-orange flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="animate-slide-up delay-400 flex flex-wrap justify-center gap-3">
          {["Greenwashing", "Crédibilité", "Long terme", "Contraintes"].map((kw, i) => (
            <span key={i} className="rounded-full px-4 py-2 text-sm sm:text-lg bg-accent-yellow/10 text-accent-yellow border border-accent-yellow/30 font-medium">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}

export function Slide16() {
  return (
    <SlideWrapper slideNumber={16} totalSlides={TOTAL} subtitle="Conclusion">
      <div className="flex flex-col items-center gap-8 text-center">
        <div className="animate-scale-in">
          <div className="inline-flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple shadow-lg shadow-accent-cyan/30">
            <span className="text-5xl sm:text-6xl">🚀</span>
          </div>
        </div>
        <h2 className="animate-slide-up text-3xl sm:text-5xl md:text-6xl font-bold text-white">
          Conclusion
        </h2>
        <div className="animate-slide-up delay-200 flex flex-col sm:flex-row gap-6 max-w-3xl items-center">
          <div className="glass rounded-2xl p-6 border border-accent-blue/30 flex-1">
            <h3 className="text-accent-blue font-bold text-xl sm:text-2xl mt-2">Statut Juridique</h3>
            <p className="text-base sm:text-lg text-white/60 mt-3">Structure l'organisation <span className="text-accent-blue font-semibold">interne</span></p>
          </div>
          <div className="flex items-center justify-center text-white/30 text-3xl font-light">+</div>
          <div className="glass rounded-2xl p-6 border border-accent-cyan/30 flex-1">
            <h3 className="text-accent-cyan font-bold text-xl sm:text-2xl mt-2">Entreprise à Mission</h3>
            <p className="text-base sm:text-lg text-white/60 mt-3">Définit la <span className="text-accent-cyan font-semibold">finalité</span> stratégique</p>
          </div>
        </div>
        <div className="animate-slide-up delay-400 glass rounded-2xl p-6 max-w-2xl border border-accent-green/30">
          <p className="text-xl sm:text-2xl text-white/70 leading-relaxed">
            = Modèle économique <span className="text-accent-green font-bold">plus responsable</span> et <span className="text-accent-cyan font-bold">durable</span>
          </p>
        </div>
        <div className="animate-fade-in delay-600 text-white/40 text-lg sm:text-xl mt-4">
          Merci de votre attention 🙏
        </div>
      </div>
    </SlideWrapper>
  );
}

export const allSlides = [
  Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7, Slide8,
  Slide9, Slide10, Slide11, Slide12, Slide13, Slide14, Slide15, Slide16,
];
