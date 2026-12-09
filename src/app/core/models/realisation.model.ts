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
