<template>
  <InfoPage title="Privatumo politika">
    <p>Atnaujinta 2026 m. gruodžio 1 d.</p>

    <h2>Kas tvarko duomenis</h2>
    <p>
      Duomenų valdytojas yra Tomas Konovalovas (<a href="/apie">kontaktai</a>, <a href="mailto:t.konovalovas@gmail.com">t.konovalovas@gmail.com</a>).
      Svetainė neturi paskyrų ir neprašo jokių asmens duomenų: nereikia registruotis, nėra formų.
    </p>

    <h2>Ką išsaugome jūsų įrenginyje</h2>
    <ul>
      <li>
        Slapukas <code>zp-prefs</code>: jūsų pasirinkta apskritis ar savivaldybė, žaidimo trukmė ir aikštelės tipo filtrai,
        kad kitą kartą jų nereikėtų rinkti iš naujo. Jis nenaudojamas jūsų atpažinimui ir niekur nesiunčiamas, išskyrus mūsų serverį su pačia užklausa.
      </li>
      <li>Programos talpykla (service worker), kad įdiegta programa atsidarytų ir be interneto.</li>
    </ul>

    <h2>Vietos nustatymas</h2>
    <p>
      Jei paspaudžiate „Šalia manęs“, naršyklė paprašo leidimo. Koordinatės naudojamos tik jūsų naršyklėje, kad būtų parinkta savivaldybė;
      jos nesiunčiamos į serverį ir neišsaugomos. Leidimą bet kada galite atšaukti naršyklės nustatymuose.
    </p>

    <h2>Lankomumo skaičiavimas</h2>
    <p>
      Serveris skaičiuoja bendrą puslapio atidarymų skaičių per dieną. Išsaugomas tik skaičius, be IP adreso, įrenginio ar kitų identifikatorių.
      Kaip ir kiekvienas tinklalapis, hostingo paslauga trumpam gali užfiksuoti IP adresą techniniuose žurnaluose saugumui ir klaidų paieškai.
    </p>

    <h2>Skelbimai (Google AdSense)</h2>
    <p>
      Svetainėje rodomi Google AdSense skelbimai. Google ir jos partneriai gali naudoti slapukus ir panašias technologijas, kad rodytų skelbimus,
      matuotų jų veikimą ir, jei sutinkate, juos pritaikytų jūsų interesams. Šiems tikslams Google gali gauti jūsų IP adresą, įrenginio ir naršyklės informaciją.
      Europos ekonominės erdvės lankytojams skelbimų slapukai naudojami tik gavus jūsų sutikimą, kurį galite bet kada pakeisti paspaudę
      „Slapukų nustatymai“ puslapio apačioje.
    </p>
    <ul>
      <li><a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">Kaip Google naudoja duomenis svetainėse, kuriose naudojamos jos paslaugos</a></li>
      <li><a href="https://adssettings.google.com" target="_blank" rel="noopener">Skelbimų personalizavimo nustatymai</a></li>
      <li><a href="https://www.aboutads.info" target="_blank" rel="noopener">aboutads.info</a>: atsisakymas nuo trečiųjų šalių skelbimų</li>
    </ul>

    <h2>Nuorodos į kitas svetaines</h2>
    <p>
      Paspaudę nuorodą į klubo rezervacijos sistemą ar paaukojimo puslapį, patenkate į kitą svetainę, kurios privatumo taisyklės nuo mūsų nepriklauso.
    </p>

    <h2>Jūsų teisės</h2>
    <p>
      Pagal BDAR turite teisę susipažinti su duomenimis, juos ištaisyti, ištrinti, apriboti tvarkymą ir nesutikti su juo, taip pat atšaukti sutikimą.
      Kadangi pats nesaugome duomenų, leidžiančių jus atpažinti, dažniausiai užtenka išvalyti naršyklės slapukus. Klausimus rašykite
      <a href="mailto:t.konovalovas@gmail.com">t.konovalovas@gmail.com</a>. Skundą taip pat galite pateikti
      <a href="https://vdai.lrv.lt" target="_blank" rel="noopener">Valstybinei duomenų apsaugos inspekcijai</a>.
    </p>
  </InfoPage>
</template>

<script setup lang="ts">
useHead({ title: 'Privatumo politika · Žaisk Padelį' })
useSeoMeta({ description: 'Kokius duomenis tvarko Žaisk Padelį, slapukai ir Google skelbimai.' })
</script>
