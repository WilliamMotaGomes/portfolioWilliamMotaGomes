export type DomaineCompetence = 'technique' | 'humaine';

export interface Competence {
  id: string;
  slug: string;
  nom: string;
  domaine: DomaineCompetence;
  niveau: number;
  definition: string[];
  preuves: Anecdote[];
  autocritique: Autocritique;
  evolution: Evolution;
  realisationIds: string[];
}

/** Anecdote rédigée en 4 temps : situation, action, résultat, valeur ajoutée. */
export interface Anecdote {
  titre: string;
  contexte: string;
  action: string;
  resultat: string;
  valeurAjoutee: string;
  realisationId?: string;
}

export interface Autocritique {
  maitrise: string;
  importance: string;
  vitesseAcquisition: string;
  recul: string;
}

export interface Evolution {
  niveauVise: string;
  /** Formations envisagées : intitulé + raison concrète. */
  formations: FormationEnvisagee[];
}

export interface FormationEnvisagee {
  intitule: string;
  /** Horizon de la formation : « Court terme », « Moyen terme », « Long terme ». */
  echeance: string;
  pourquoi: string;
}
