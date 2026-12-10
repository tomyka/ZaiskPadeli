<template>
  <InfoPage title="Padelio klubai Lietuvoje">
    <p>
      Žaisk Padelį renka laisvus laikus iš {{ VENUES.length }} {{ ltPlural(VENUES.length, 'padelio klubo', 'padelio klubų', 'padelio klubų') }}
      {{ groups.length }} {{ ltPlural(groups.length, 'apskrityje', 'apskrityse', 'apskričių') }}.
      Čia jie surašyti pagal vietovę su adresais ir nuorodomis į jų rezervacijos sistemas.
      Laisvus laikus visuose klubuose vienu metu rasite <a href="/">pradžios puslapyje</a>.
    </p>
    <p>
      Klubą įtraukiame, kai jis turi viešą internetinę rezervacijos sistemą, iš kurios matyti laisvi laikai.
      Jei jūsų klubo nėra arba duomenys pasenę, <a href="/apie">parašykite mums</a>.
    </p>

    <section v-for="g in groups" :key="g.county" :aria-labelledby="`county-${g.county}`">
      <h2 :id="`county-${g.county}`">{{ g.county }} apskritis</h2>
      <div v-for="m in g.municipalities" :key="m.name" class="mt-3">
        <h3 class="text-sm font-semibold uppercase tracking-wide text-gray-600">
          {{ m.name }} · {{ m.venues.length }} {{ ltPlural(m.venues.length, 'klubas', 'klubai', 'klubų') }}
        </h3>
        <div class="mt-2 divide-y divide-gray-100 rounded-2xl border border-court-line bg-white">
          <div v-for="v in m.venues" :key="v.id" class="flex items-start gap-3 px-4 py-3">
            <span class="mt-2 h-2 w-2 shrink-0 rounded-full" :style="{ backgroundColor: v.color }" aria-hidden="true"></span>
            <div class="min-w-0 flex-1">
              <p class="font-semibold text-ink">{{ v.name }}</p>
              <p class="text-sm">{{ v.address }}<template v-if="v.indoor !== undefined"> · {{ v.indoor ? 'vidaus aikštelės' : 'lauko aikštelės' }}</template></p>
            </div>
            <a :href="v.bookingUrl" target="_blank" rel="noopener"
              class="inline-flex min-h-[44px] shrink-0 items-center text-sm">
              Rezervuoti<span class="sr-only"> {{ v.name }} (atsidaro naujame lange)</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <h2>Kaip pasirinkti klubą</h2>
    <ul>
      <li><strong>Vidaus ar lauko aikštelės.</strong> Vidaus aikštelėse galima žaisti ištisus metus bet kokiu oru; lauko aikštelėse žaidžiama šiltuoju sezonu, o lietus ar vėjas gali sujaukti planus.</li>
      <li><strong>2v2 ar 1v1.</strong> Dauguma aikštelių skirtos dvejetams (keturiems žaidėjams). Siauresnės 1v1 aikštelės tinka žaisti dviese ir treniruotis.</li>
      <li><strong>Laikas ir kaina.</strong> Vakarais ir savaitgaliais aikštelės dažnai brangesnės ir greičiau užimamos; rytais ir dienomis darbo dienomis laisvų laikų paprastai daugiau.</li>
      <li><strong>Inventorius.</strong> Daugelis klubų nuomoja raketes ir parduoda kamuoliukus, bet prieš pirmą kartą verta pasitikrinti klubo svetainėje.</li>
    </ul>
  </InfoPage>
</template>

<script setup lang="ts">
import { VENUES, type VenueInfo } from '~~/server/utils/venues'
import { countyOf, type County } from '~~/server/utils/regions'
import { ltPlural } from '~/utils/format'

type Venue = VenueInfo

// County → municipality → venues, each in the order venues are first listed (venues.ts)
const groups = computed(() => {
  const byCounty = new Map<County, Map<string, Venue[]>>()
  for (const v of VENUES) {
    const county = countyOf(v.municipality)
    if (!byCounty.has(county)) byCounty.set(county, new Map())
    const byMunicipality = byCounty.get(county)!
    if (!byMunicipality.has(v.municipality)) byMunicipality.set(v.municipality, [])
    byMunicipality.get(v.municipality)!.push(v as VenueInfo)
  }
  return [...byCounty].map(([county, ms]) => ({
    county,
    municipalities: [...ms].map(([name, venues]) => ({ name, venues })),
  }))
})

useHead({ title: 'Padelio klubai Lietuvoje · Žaisk Padelį' })
useSeoMeta({
  description: 'Visi Lietuvos padelio klubai, kurių laisvus laikus rodo Žaisk Padelį: adresai, vidaus ir lauko aikštelės, nuorodos į rezervaciją.',
})
</script>
