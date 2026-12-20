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
  /** Actualité précise, datée et sourcée, mise en relation avec la compétence. */
  actualite: Actualite;
  evolution: Evolution;
  realisationIds: string[];
}

export interface Actualite {
  titre: string;
  /** Date de l'événement, format lisible (« 17 janvier 2025 »). */
  date: string;
  source: string;
  url: string;
  /** En quoi cette actualité concerne la compétence et ma pratique (un élément = un paragraphe). */
  analyse: string[];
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
  /** Comment les acquis seront appliqués concrètement. */
  miseEnPratique: string;
  /** Responsabilités que je souhaite assumer progressivement. */
  responsabilites: string;
  /** Indicateurs qui permettront de mesurer la progression. */
  mesure: string;
}

export interface FormationEnvisagee {
  intitule: string;
  /** Horizon de la formation : « Court terme », « Moyen terme », « Long terme ». */
  echeance: string;
  pourquoi: string;
}
