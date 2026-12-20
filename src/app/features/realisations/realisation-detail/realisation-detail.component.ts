import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioService } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-realisation-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (realisation(); as r) {
      <a routerLink="/realisations" class="lien-retour">← Toutes les réalisations</a>
      <p class="eyebrow">réalisation</p>
      <h1>{{ r.nom }}</h1>
      @if (r.imageUrl) {
        <img class="hero-img" [src]="r.imageUrl" [alt]="r.nom" />
      }

      <article>
        <section><h2>Présentation</h2>@for (t of r.presentation; track $index) { <p>{{ t }}</p> }</section>

        <section>
          <h2>Objectifs, contexte, enjeu, risques</h2>
          <p><strong>Objectifs :</strong> {{ r.cadre.objectifs }}</p>
          <p><strong>Contexte :</strong> {{ r.cadre.contexte }}</p>
          <p><strong>Enjeu :</strong> {{ r.cadre.enjeu }}</p>
          <p><strong>Risques :</strong> {{ r.cadre.risques }}</p>
        </section>

        <section>
          <h2>Les étapes</h2>
          <ol class="etapes">
            @for (e of r.etapes; track e.titre) {
              <li>
                <h3>{{ e.titre }}</h3>
                @for (t of e.detail; track $index) { <p>{{ t }}</p> }
              </li>
            }
          </ol>
        </section>
        <section>
          <h2>Arbitrages techniques</h2>
          @for (a of r.arbitrages; track a.question) {
            <div class="arbitrage">
              <h3>{{ a.question }}</h3>
              <p><strong>Options envisagées :</strong> {{ a.options }}</p>
              <p><strong>Choix et raisons :</strong> {{ a.choix }}</p>
              <p><strong>Risques et parade :</strong> {{ a.risques }}</p>
            </div>
          }
        </section>
        <section>
          <h2>Preuves techniques</h2>
          @for (pt of r.preuvesTechniques; track pt.titre) {
            <figure class="preuve">
              <h3>{{ pt.titre }}</h3>
              @if (pt.reconstitution) { <p class="preuve-avertissement">Reconstitution anonymisée : le code d’origine est confidentiel.</p> }
              @if (pt.code) { <pre><code [attr.data-langage]="pt.langage">{{ pt.code }}</code></pre> }
              @if (pt.imageUrl) { <img [src]="pt.imageUrl" [alt]="pt.titre" /> }
              <figcaption>{{ pt.legende }}</figcaption>
            </figure>
          }
        </section>

        <section><h2>Les acteurs</h2>@for (t of r.acteurs; track $index) { <p>{{ t }}</p> }</section>
        <section><h2>Les résultats</h2>@for (t of r.resultats; track $index) { <p>{{ t }}</p> }</section>
        <section><h2>Les lendemains</h2>@for (t of r.lendemains; track $index) { <p>{{ t }}</p> }</section>
        <section><h2>Mon regard critique</h2>@for (t of r.regardCritique; track $index) { <p>{{ t }}</p> }</section>

        @if (r.technologies.length) {
          <section>
            <h2>Technologies</h2>
            <ul class="chips">@for (t of r.technologies; track t) { <li class="chip">{{ t }}</li> }</ul>
          </section>
        }
        @if (r.liens.length) {
          <section>
            <ul class="chips">
              @for (l of r.liens; track l.url) {
                <li><a class="chip" [href]="l.url" target="_blank" rel="noopener">{{ l.label }} ↗</a></li>
              }
            </ul>
          </section>
        }
      </article>

      <div class="crosslinks">
        <p class="eyebrow">compétences mobilisées</p>
        <ul class="chips">
          @for (c of competencesLiees(); track c.id) {
            <li><a class="chip chip--link" [routerLink]="['/competences', c.slug]">{{ c.nom }}</a></li>
          } @empty {
            <li class="chip">—</li>
          }
        </ul>
      </div>
    } @else {
      <p>Réalisation introuvable. <a routerLink="/realisations">Retour</a></p>
    }
  `,
})
export class RealisationDetailComponent {
  protected readonly p = inject(PortfolioService);
  slug = input.required<string>();
  protected readonly realisation = computed(() => this.p.realisationBySlug(this.slug()));
  protected readonly competencesLiees = computed(() => {
    const r = this.realisation();
    return r ? this.p.competencesDeRealisation(r.id) : [];
  });
}
