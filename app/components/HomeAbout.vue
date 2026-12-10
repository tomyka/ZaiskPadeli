<template>
  <!-- Below the availability tool on the home page (#53): what the site is, how to use it, and answers
       to common questions, server-rendered so the page carries real text, not only an app screen -->
  <section aria-labelledby="home-about-title" class="border-t border-court-line bg-white/60">
    <div class="info-prose mx-auto max-w-3xl px-4 py-10 text-[15px] leading-relaxed text-gray-600 sm:px-6">
      <h2 id="home-about-title" class="font-display text-3xl font-bold uppercase tracking-wide text-ink">Kaip veikia Žaisk Padelį</h2>
      <p class="mt-3">
        Laisvos padelio aikštelės paprastai tenka ieškoti kiekvieno klubo rezervacijos sistemoje atskirai.
        Žaisk Padelį kas penkias minutes peržiūri {{ VENUES.length }} {{ ltPlural(VENUES.length, 'klubo', 'klubų', 'klubų') }}
        viešas rezervacijos sistemas ir viename sąraše parodo, kur ir kada galima žaisti jūsų pasirinktą laiką.
      </p>
      <ol class="mt-4 list-decimal space-y-1 pl-5">
        <li>Pasirinkite dieną (šios savaitės dienas rodo mygtukai, vėlesnes – kalendorius), žaidimo trukmę ({{ durations }}) ir apskritį arba spauskite „Mano vieta“.</li>
        <li>Jei reikia, atsirinkite aikštelės tipą (2v2 ar 1v1), vidaus ar lauko aikšteles ir ankstyviausią pradžios laiką.</li>
        <li>Klubų kortelėse matysite laisvus pradžios laikus ir kainą už visą žaidimo laiką.</li>
        <li>Paspaudę laiką, atsidarysite klubo rezervacijos sistemą ir ten užsisakysite aikštelę.</li>
      </ol>
      <p class="mt-4">
        Naujokas? Perskaitykite <a href="/padelis">padelio taisykles ir patarimus pradedantiesiems</a>
        arba peržiūrėkite <a href="/klubai">visų padelio klubų sąrašą</a> su adresais.
      </p>

      <h2 class="mt-10 font-display text-3xl font-bold uppercase tracking-wide text-ink">Dažni klausimai</h2>
      <div class="mt-2 space-y-5">
        <div>
          <h3>Ar aikštelę galima rezervuoti čia?</h3>
          <p>
            Ne. Žaisk Padelį rodo tik laisvus laikus. Rezervuojama ir mokama pačio klubo sistemoje, į kurią nuves paspaustas laikas,
            todėl taikomos klubo kainos, atšaukimo ir mokėjimo taisyklės.
          </p>
        </div>
        <div>
          <h3>Kaip dažnai atnaujinami duomenys?</h3>
          <p>
            Kas 5 minutes. Per tą laiką kas nors gali spėti užimti aikštelę, todėl prieš mokėdami laiką patikrinkite klubo sistemoje.
            Atnaujinimo laikas rodomas šalia rezultatų, o rodyklės mygtukas juos įkelia iš naujo.
          </p>
        </div>
        <div>
          <h3>Kokia kaina rodoma?</h3>
          <p>
            Visos aikštelės kaina už pasirinktą žaidimo trukmę, kaip ją skelbia klubas, o ne kaina vienam žaidėjui.
            Žaidžiant keturiese ją paprastai pasidalija visi žaidėjai. Narių, abonementų ir akcijų kainos klube gali skirtis.
          </p>
        </div>
        <div>
          <h3>Kuriuose miestuose ieškoma?</h3>
          <p>
            Šiuo metu klubai rodomi šiose savivaldybėse: {{ municipalities }}<template v-if="!municipalities.endsWith('.')">.</template> Visi klubai su adresais surašyti <a href="/klubai">klubų sąraše</a>.
          </p>
        </div>
        <div>
          <h3>Mano klubo nėra arba laikai rodomi neteisingai</h3>
          <p>
            Parašykite mums (kontaktai <a href="/apie">puslapyje „Apie“</a>). Klubą pridedame, jei jis turi viešą internetinę rezervacijos sistemą.
          </p>
        </div>
        <div>
          <h3>Ar galima įsidiegti kaip programėlę?</h3>
          <p>
            Taip. Telefone paspauskite „Įdiegti“ viršuje arba naršyklės meniu pasirinkite „Pridėti prie pradžios ekrano“.
            Įdiegta programėlė atsidaro visu ekranu ir be interneto parodo paskutinius įkeltus laikus.
          </p>
        </div>
        <div>
          <h3>Ar tai nemokama?</h3>
          <p>
            Taip, registruotis nereikia. Svetainės išlaidas padengia skelbimai ir savanoriškos paramos.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ACTIVE_MUNICIPALITIES, VENUES } from '~~/server/utils/venues'
import { MUNICIPALITIES } from '~~/server/utils/regions'
import { DURATIONS } from '~/utils/prefs'
import { ltPlural } from '~/utils/format'

const durations = `${DURATIONS.slice(0, -1).join(', ')} arba ${DURATIONS.at(-1)} min`
// Municipalities with at least one venue, in the filter's order (cities before districts, by county)
const municipalities = MUNICIPALITIES.filter(m => ACTIVE_MUNICIPALITIES.has(m)).join(', ')
</script>

<style scoped>
.info-prose h3 { @apply mb-1 font-semibold text-ink; }
.info-prose a { @apply font-semibold text-ball-text underline; }
</style>
