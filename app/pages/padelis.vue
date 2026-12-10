<template>
  <InfoPage title="Padelis pradedantiesiems">
    <p>
      Padelis yra raketės sportas, kuriame susitinka tenisas ir skvošas: žaidžiama poromis nedidelėje aikštelėje,
      aptvertoje stiklo sienomis, o kamuoliukas gali atšokti nuo sienų ir likti žaidime.
      Taisyklės paprastos, todėl jau po pirmos valandos dažniausiai pavyksta žaisti tikrą žaidimą.
      Šiame puslapyje rasite pagrindines taisykles, taškų skaičiavimą ir patarimus, kaip pasiruošti pirmam kartui.
    </p>

    <nav aria-label="Turinys" class="rounded-2xl border border-court-line bg-white px-4 py-3">
      <p class="text-xs font-semibold uppercase tracking-wide text-gray-600">Turinys</p>
      <ul class="mt-1">
        <li v-for="s in SECTIONS" :key="s.id"><a :href="`#${s.id}`">{{ s.title }}</a></li>
      </ul>
    </nav>

    <h2 :id="SECTIONS[0].id">{{ SECTIONS[0].title }}</h2>
    <p>
      Aikštelė yra 20 m ilgio ir 10 m pločio, per vidurį perskirta tinklu (centre jis 88 cm, prie kraštų 92 cm aukščio).
      Galinės sienos ir dalis šoninių yra stiklinės, likusi aptvaro dalis yra metalinis tinklas.
      Kiekvienoje pusėje už 6,95 m nuo tinklo nubrėžta padavimo linija, o centrinė linija dalija plotą tarp jos ir tinklo į dvi padavimo zonas.
    </p>
    <p>
      Dauguma aikštelių skirtos dvejetams (2v2, keturiems žaidėjams). Kai kurie klubai turi ir siauresnių 1v1 aikštelių žaisti dviese.
      Žaisk Padelį jas rodo atskirai: filtras „Kortas“ leidžia rinktis 2v2 arba 1v1.
    </p>

    <h2 :id="SECTIONS[1].id">{{ SECTIONS[1].title }}</h2>
    <ul>
      <li>Padavimas atliekamas <strong>iš apačios</strong>: žaidėjas stovi už padavimo linijos, kartą atmuša kamuoliuką į žemę ir smūgiuoja ne aukščiau juosmens.</li>
      <li>Kamuoliukas turi perskristi tinklą ir atšokti <strong>įstrižai esančioje</strong> priešininkų padavimo zonoje. Pirmas padavimas atliekamas iš dešinės pusės, vėliau pusės keičiamos po kiekvieno taško.</li>
      <li>Kiekvienam taškui yra <strong>du bandymai</strong>. Jei kamuoliukas paliečia tinklą ir nusileidžia teisingoje zonoje, padavimas kartojamas.</li>
      <li>Po atšokimo padavimo zonoje kamuoliukas gali atsitrenkti į stiklą, bet jei jis atsimuša į metalinį tinklą, padavimas neįskaitomas.</li>
      <li>Priimantis žaidėjas padavimą turi atmušti tik kamuoliukui atšokus nuo žemės.</li>
    </ul>

    <h2 :id="SECTIONS[2].id">{{ SECTIONS[2].title }}</h2>
    <p>
      Būtent sienos padelį ir išskiria. Svarbiausia taisyklė paprasta: <strong>kamuoliukas jūsų pusėje gali atšokti nuo žemės tik kartą</strong>,
      o nuo sienų – kiek kartų nori.
    </p>
    <ul>
      <li>Kamuoliuką galima atmušti iš oro (voleju) arba po vieno atšokimo nuo žemės, taip pat ir po to, kai jis atšoko nuo jūsų pusės sienos.</li>
      <li>Jūsų smūgiuotas kamuoliukas pirmiausia turi nusileisti priešininkų pusėje ant žemės. Jei jis tiesiai pataiko į priešininkų sieną ar tinklą, taškas pralaimėtas.</li>
      <li>Galima smūgiuoti ir į savo pusės sieną, kad kamuoliukas atšoktų per tinklą į priešininkų pusę.</li>
      <li>Taškas pralaimimas, jei kamuoliukas du kartus atšoka nuo žemės jūsų pusėje, jei jį paliečia žaidėjas ar jo apranga, arba jei jis nuskrieja už aikštelės ribų nepalietęs priešininkų žemės.</li>
    </ul>

    <h2 :id="SECTIONS[3].id">{{ SECTIONS[3].title }}</h2>
    <p>
      Taškai skaičiuojami kaip tenise: 15, 30, 40 ir geimas. Esant 40:40 (lygu), reikia laimėti du taškus iš eilės:
      pirmasis suteikia pranašumą, antrasis – geimą. Mėgėjų žaidimuose dažnai sutariama žaisti <strong>auksinį tašką</strong>:
      esant 40:40 žaidžiamas vienas lemiamas taškas, o priimanti pora renkasi, kuris žaidėjas priims padavimą.
    </p>
    <p>
      Setą laimi pora, pirmoji laimėjusi 6 geimus bent dviejų geimų skirtumu. Esant 6:6 dažniausiai žaidžiamas pratęsimas (tie-break) iki 7 taškų.
      Varžybose žaidžiama iki dviejų laimėtų setų, o įprastoje 90 minučių rezervacijoje paprastai spėjama sužaisti du ar tris setus.
      Padavimas keičiasi po kiekvieno geimo tarp porų, o poroje žaidėjai paduoda paeiliui. Pusėmis keičiamasi po nelyginio geimų skaičiaus.
    </p>

    <h2 :id="SECTIONS[4].id">{{ SECTIONS[4].title }}</h2>
    <ul>
      <li><strong>Raketė.</strong> Padelio raketė yra be stygų, iš kietos putos su skylutėmis. Pirmam kartui ją galima išsinuomoti klube; pradedantiesiems tinka apvalios formos, lengvesnė raketė su didele „saldžiąja zona“.</li>
      <li><strong>Kamuoliukai.</strong> Panašūs į teniso, bet šiek tiek mažesnio slėgio. Nauja skardinė kainuoja nedaug, o seni kamuoliukai atšoka prastai ir apsunkina žaidimą.</li>
      <li><strong>Avalynė.</strong> Geriausia padelio arba teniso bateliai su eglutės raštu ant padų: ant smėliuotos dirbtinės dangos bėgimo bateliai slysta.</li>
      <li><strong>Apranga ir vanduo.</strong> Patogūs sportiniai drabužiai, vanduo ir rankšluostis. Kai kurie klubai reikalauja dirželio ant riešo, kad raketė neišsprūstų.</li>
    </ul>

    <h2 :id="SECTIONS[5].id">{{ SECTIONS[5].title }}</h2>
    <ul>
      <li><strong>Neskubėkite smūgiuoti.</strong> Dažniausia naujokų klaida yra mušti kamuoliuką prieš pat sieną. Leiskite jam atšokti nuo stiklo ir smūgiuokite, kai jis grįžta į aikštelę.</li>
      <li><strong>Laikykitės kartu su partneriu.</strong> Pora juda kaip viena: abu prie tinklo arba abu gale. Plyšys tarp žaidėjų yra lengviausias taikinys priešininkams.</li>
      <li><strong>Užimkite tinklą.</strong> Daugiausia taškų laimima prie tinklo, voleju. Gale žaiskite kantriai ir laukite progos prieiti į priekį.</li>
      <li><strong>Lobas – jūsų draugas.</strong> Aukštas kamuoliukas per priešininkų galvas nustumia juos nuo tinklo ir leidžia jums jį užimti.</li>
      <li><strong>Mažiau jėgos, daugiau tikslumo.</strong> Stiprus smūgis į galinį stiklą dažnai grąžina kamuoliuką priešininkui patogiame aukštyje.</li>
    </ul>

    <h2 :id="SECTIONS[6].id">{{ SECTIONS[6].title }}</h2>
    <ul>
      <li><strong>Rinkitės trukmę.</strong> Pirmam kartui pakanka 60 minučių, bet populiariausia trukmė yra 90 minučių: lieka laiko apšilti ir sužaisti kelis setus.</li>
      <li><strong>Užsisakykite iš anksto.</strong> Vakarų darbo dienomis ir savaitgalio laikus didžiuosiuose miestuose verta rezervuoti bent kelias dienas į priekį. Rytais, dienomis ir vėlai vakare laisvų laikų paprastai daugiau.</li>
      <li><strong>Pasidalykite kainą.</strong> Klubai skelbia visos aikštelės kainą, kurią keturi žaidėjai paprastai pasidalija.</li>
      <li><strong>Patikrinkite atšaukimo taisykles.</strong> Daugelis klubų leidžia nemokamai atšaukti tik iki tam tikro laiko prieš žaidimą.</li>
      <li><strong>Atvykite anksčiau.</strong> 10 minučių atsargos užtenka persirengti ir išsinuomoti raketę, kad žaidimo laikas nenueitų perniek.</li>
    </ul>
    <p>
      Laisvą laiką visuose klubuose iš karto rasite <a href="/">pradžios puslapyje</a>: pasirinkite dieną, trukmę ir vietovę.
      Visi klubai su adresais surašyti <a href="/klubai">klubų sąraše</a>.
    </p>
  </InfoPage>
</template>

<script setup lang="ts">
const SECTIONS = [
  { id: 'aikstele', title: 'Aikštelė' },
  { id: 'padavimas', title: 'Padavimas' },
  { id: 'sienos', title: 'Žaidimas su sienomis' },
  { id: 'taskai', title: 'Taškų skaičiavimas' },
  { id: 'inventorius', title: 'Ko reikia žaidimui' },
  { id: 'patarimai', title: 'Patarimai pradedantiesiems' },
  { id: 'rezervacija', title: 'Kaip užsisakyti aikštelę' },
] as const

useHead({ title: 'Padelio taisyklės ir patarimai pradedantiesiems · Žaisk Padelį' })
useSeoMeta({
  description: 'Padelio taisyklės paprastai: aikštelė, padavimas, žaidimas su sienomis, taškų skaičiavimas, reikalingas inventorius ir patarimai pradedantiesiems.',
})
</script>
