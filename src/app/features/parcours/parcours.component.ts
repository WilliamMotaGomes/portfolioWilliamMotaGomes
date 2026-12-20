import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Experience } from '../../core/models/experience.model';

@Component({
  selector: 'app-parcours',
  standalone: true,
  imports: [RouterLink],
  template: `
    <p class="eyebrow">parcours</p>
    <h1>Mon parcours</h1>

    <ol class="frise">
      @for (e of experiences; track e.id) {
        <li class="evenement" [attr.data-type]="e.type">
          <div class="evenement-entete">
            @if (e.type !== 'certification') {
              @if (e.logoUrl && !logosKO().has(e.id)) {
                <img class="evenement-logo" [src]="e.logoUrl" [alt]="'Logo ' + nomStructure(e)" (error)="logoKO(e.id)" />
              } @else {
                <span class="evenement-logo evenement-logo--initiales" aria-hidden="true">{{ initiales(nomStructure(e)) }}</span>
              }
            }
            <div>
              <time>{{ e.debut }}@if (e.fin) { – {{ e.fin }} } @else if (e.type === 'entreprise') { – aujourd’hui }</time>
              @switch (e.type) {
                @case ('entreprise') { <h2>{{ e.poste }} · {{ e.societe }}</h2> }
                @case ('formation') { <h2>{{ e.titre }} · {{ e.etablissement }}</h2> }
                @case ('certification') { <h2>{{ e.intitule }}</h2> }
              }
            </div>
          </div>

          @switch (e.type) {
            @case ('entreprise') {
              <p class="evenement-resume">{{ e.resume }}</p>
              <details>
                <summary>Lire le détail</summary>
                @if (e.statut) { <p><strong>Statut :</strong> {{ e.statut }}</p> }
                <p><strong>Contexte :</strong> {{ e.contexte }}</p>
                @if (e.responsabilite) { <p><strong>Responsabilité :</strong> {{ e.responsabilite }}</p> }
                <p><strong>Missions :</strong></p>
                <ul>@for (m of e.missions; track $index) { <li>{{ m }}</li> }</ul>
                <p><strong>Ce que cette expérience m’a apporté :</strong> {{ e.apports }}</p>
                @if (e.realisationIds.length) {
                  <p class="eyebrow">réalisations</p>
                  <ul class="chips">
                    @for (id of e.realisationIds; track id) {
                      @if (p.realisationById(id); as r) {
                        <li><a class="chip chip--link" [routerLink]="['/realisations', r.slug]">{{ r.nom }}</a></li>
                      }
                    }
                  </ul>
                }
                @if (e.competenceIds.length) {
                  <p class="eyebrow">compétences mobilisées</p>
                  <ul class="chips">
                    @for (id of e.competenceIds; track id) {
                      @if (p.competenceById(id); as c) {
                        <li><a class="chip chip--link" [routerLink]="['/competences', c.slug]">{{ c.nom }}</a></li>
                      }
                    }
                  </ul>
                }
              </details>
            }
            @case ('formation') {
              @if (e.urlEtablissement) {
                <ul class="chips"><li><a class="chip" [href]="e.urlEtablissement" target="_blank" rel="noopener">Site de l’établissement : {{ e.etablissement }} ↗</a></li></ul>
              }
              <details>
                <summary>Lire le détail</summary>
                @if (e.presentation) { <p>{{ e.presentation }}</p> }
                @if (e.competenceIds?.length) {
                  <p class="eyebrow">compétences développées</p>
                  <ul class="chips">
                    @for (id of e.competenceIds; track id) {
                      @if (p.competenceById(id); as c) {
                        <li><a class="chip chip--link" [routerLink]="['/competences', c.slug]">{{ c.nom }}</a></li>
                      }
                    }
                  </ul>
                }
              </details>
            }
          }
        </li>
      }
    </ol>
  `,
})
export class ParcoursComponent {
  protected readonly p = inject(PortfolioService);
  protected readonly experiences = this.p.experiencesAntiChrono();
  /** Logos introuvables : on bascule sur le monogramme. */
  protected readonly logosKO = signal(new Set<string>());

  protected logoKO(id: string): void {
    this.logosKO.update(s => new Set(s).add(id));
  }

  protected nomStructure(e: Experience): string {
    return e.type === 'entreprise' ? e.societe : e.type === 'formation' ? e.etablissement : e.intitule;
  }

  protected initiales(nom: string): string {
    return nom.split(/\s+/).filter(m => m.length > 2).slice(0, 2).map(m => m[0].toUpperCase()).join('');
  }
}
