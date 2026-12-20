export interface Realisation {
  id: string;
  slug: string;
  nom: string;
  descriptifCourt: string;
  imageUrl?: string;
  technologies: string[];
  liens: LienRealisation[];

  presentation: string[];
  cadre: CadreProjet;
  etapes: Etape[];
  /** Décisions techniques : options envisagées, choix, raisons et risques. */
  arbitrages: Arbitrage[];
  /** Preuves techniques : extraits de code, schémas, résultats de tests. */
  preuvesTechniques: PreuveTechnique[];
  acteurs: string[];
  resultats: string[];
  lendemains: string[];
  regardCritique: string[];

  competenceIds: string[];
}

export interface CadreProjet {
  objectifs: string;
  contexte: string;
  enjeu: string;
  risques: string;
}

/** Étape développée : ce qui a été fait, comment, et les choix ou difficultés rencontrés. */
export interface Etape {
  titre: string;
  detail: string[];
}

export interface LienRealisation {
  label: string;
  url: string;
}

export interface Arbitrage {
  question: string;
  options: string;
  choix: string;
  risques: string;
}

export interface PreuveTechnique {
  titre: string;
  /** Code affiché tel quel (bloc <pre>). Exclusif avec imageUrl. */
  code?: string;
  langage?: string;
  imageUrl?: string;
  legende: string;
  /** true = exemple reconstitué et anonymisé (code d'entreprise confidentiel). */
  reconstitution?: boolean;
}
