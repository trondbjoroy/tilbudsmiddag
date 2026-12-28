// Oppskrifter. Mengder gjelder 4 porsjoner og skaleres i appen.
// ing: [varenøkkel, mengde, enhet, merknad]. Mengde null = etter smak.
// cat: kylling | storfe | svin | lam | fisk | vegetar
// tags: barn (barnevennlig), glutenfri, laktosefri, fredag (kosemat), helg (tar tid)

export const RECIPES = [
  // ---------- Kylling ----------
  {
    id: 'kylling-karri', name: 'Kyllinggryte med kokos og rød karri', cat: 'kylling', time: 30, tags: ['glutenfri', 'laktosefri'],
    ing: [['kyllingfilet', 600, 'g'], ['kokosmelk', 1, 'boks'], ['karripasta', 2, 'ss'], ['paprika', 2, 'stk'], ['lok', 1, 'stk'], ['ris', 4, 'dl'], ['koriander', null, '', 'til servering'], ['olje', 1, 'ss'], ['salt', null, '']],
    steps: ['Kok risen etter anvisningen på pakken.', 'Skjær kylling og paprika i biter. Hakk løken.', 'Stek løk og karripasta i olje i 1 minutt.', 'Tilsett kyllingen og stek til den får farge.', 'Hell i kokosmelk og paprika. Småkok i 10 minutter.', 'Smak til med salt. Server med ris og koriander.'],
  },
  {
    id: 'tikka-masala', name: 'Kylling tikka masala', cat: 'kylling', time: 30, tags: ['barn', 'glutenfri'],
    ing: [['kyllingfilet', 600, 'g'], ['tikkasaus', 1, 'glass'], ['lok', 1, 'stk'], ['yoghurt', 2, 'dl', 'til servering'], ['ris', 4, 'dl'], ['koriander', null, ''], ['olje', 1, 'ss']],
    steps: ['Kok risen.', 'Skjær kyllingen i biter og hakk løken.', 'Stek løk og kylling i olje til kyllingen er gyllen.', 'Hell i sausen og småkok i 10 minutter.', 'Server med ris, en klatt yoghurt og koriander.'],
  },
  {
    id: 'kylling-wok', name: 'Kyllingwok med nudler', cat: 'kylling', time: 20, tags: ['barn', 'laktosefri'],
    ing: [['kyllingfilet', 500, 'g'], ['nudler', 250, 'g'], ['wokgronnsaker', 600, 'g'], ['soyasaus', 4, 'ss'], ['hvitlok', 2, 'fedd'], ['ingefaer', 1, 'ss', 'revet'], ['olje', 2, 'ss']],
    steps: ['Kok nudlene og skyll dem i kaldt vann.', 'Skjær kyllingen i strimler.', 'Stek kyllingen i olje på høy varme i en wokpanne.', 'Tilsett hvitløk, ingefær og grønnsaker. Stek i 3–4 minutter.', 'Vend inn nudler og soyasaus. Server straks.'],
  },
  {
    id: 'kylling-fajitas', name: 'Kyllingfajitas', cat: 'kylling', time: 25, tags: ['barn', 'fredag'],
    ing: [['kyllingfilet', 600, 'g'], ['tortilla', 8, 'stk'], ['paprika', 2, 'stk'], ['rodlok', 1, 'stk'], ['tacokrydder', 1, 'pose'], ['romme', 3, 'dl'], ['avokado', 2, 'stk'], ['revetost', 150, 'g'], ['olje', 1, 'ss']],
    steps: ['Skjær kylling, paprika og rødløk i strimler.', 'Stek kyllingen i olje. Strø over krydderet.', 'Tilsett grønnsakene og stek til de er møre.', 'Varm tortillaene.', 'Server med rømme, avokado og revet ost.'],
  },
  {
    id: 'ovnskylling-lar', name: 'Ovnsbakte kyllinglår med rotgrønnsaker', cat: 'kylling', time: 50, tags: ['barn', 'glutenfri', 'laktosefri'],
    ing: [['kyllingklubber', 1.2, 'kg'], ['poteter', 800, 'g'], ['gulrot', 4, 'stk'], ['rodlok', 2, 'stk'], ['olivenolje', 3, 'ss'], ['krydder', 2, 'ts', 'paprikapulver'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 220 °C.', 'Del poteter, gulrøtter og løk i biter. Legg alt i en langpanne.', 'Legg kyllingen oppå. Drypp over olje og strø over krydder, salt og pepper.', 'Stek i 40–45 minutter til kyllingen er gjennomstekt.'],
  },
  {
    id: 'kylling-lar-ris', name: 'Sprø kyllinglårfilet med ris og brokkoli', cat: 'kylling', time: 30, tags: ['barn', 'glutenfri', 'laktosefri'],
    ing: [['kyllinglarfilet', 700, 'g'], ['ris', 4, 'dl'], ['brokkoli', 400, 'g'], ['soyasaus', 3, 'ss'], ['hvitlok', 2, 'fedd'], ['olje', 1, 'ss']],
    steps: ['Kok risen.', 'Stek lårfileten i olje på middels varme, 5–6 minutter på hver side.', 'Tilsett hvitløk og soyasaus de siste minuttene. Vend kjøttet i sausen.', 'Damp brokkolien i 4 minutter.', 'Server med ris og brokkoli.'],
  },
  {
    id: 'helstekt-kylling', name: 'Helstekt kylling med poteter og salat', cat: 'kylling', time: 90, tags: ['helg', 'glutenfri', 'laktosefri'],
    ing: [['helkylling', 1, 'stk'], ['poteter', 1, 'kg'], ['sitron', 1, 'stk'], ['hvitlok', 4, 'fedd'], ['salat', 1, 'pose'], ['tomater', 250, 'g'], ['olivenolje', 3, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 200 °C.', 'Gni kyllingen med olje, salt og pepper. Legg sitron og hvitløk inni.', 'Del potetene og legg dem rundt kyllingen.', 'Stek i cirka 75 minutter. Kjøttet skal være 75 °C innerst i låret.', 'La kyllingen hvile i 10 minutter. Server med salat og tomater.'],
  },
  {
    id: 'kylling-pasta-pesto', name: 'Pasta med kylling og pesto', cat: 'kylling', time: 20, tags: ['barn'],
    ing: [['pasta', 400, 'g'], ['kyllingfilet', 500, 'g'], ['pesto', 1, 'glass'], ['tomater', 250, 'g'], ['parmesan', 50, 'g'], ['olje', 1, 'ss']],
    steps: ['Kok pastaen.', 'Skjær kyllingen i biter og stek den i olje.', 'Del tomatene i to.', 'Vend pasta, kylling, pesto og tomater sammen.', 'Server med revet parmesan.'],
  },
  {
    id: 'kyllingburger', name: 'Kyllingburger med coleslaw', cat: 'kylling', time: 30, tags: ['barn', 'fredag'],
    ing: [['kyllingkjottdeig', 500, 'g'], ['hamburgerbrod', 4, 'stk'], ['kal', 300, 'g'], ['gulrot', 1, 'stk'], ['majones', 3, 'ss'], ['romme', 1, 'dl'], ['tomater', 2, 'stk'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Form kjøttdeigen til fire burgere. Krydre med salt og pepper.', 'Stek burgerne i 4–5 minutter på hver side.', 'Coleslaw: Strimle kål og riv gulrot. Bland med majones og rømme.', 'Varm brødene og bygg burgerne med tomat og coleslaw.'],
  },
  {
    id: 'pulled-chicken-taco', name: 'Myke tacos med pulled chicken', cat: 'kylling', time: 15, tags: ['barn', 'fredag'],
    ing: [['pulledchicken', 500, 'g'], ['tortilla', 8, 'stk'], ['mais', 1, 'boks'], ['salat', 1, 'pose'], ['romme', 2, 'dl'], ['revetost', 150, 'g']],
    steps: ['Varm kjøttet etter anvisningen på pakken.', 'Varm tortillaene.', 'Sett frem mais, salat, rømme og ost. Alle lager sin egen taco.'],
  },
  {
    id: 'kyllingsuppe', name: 'Kyllingsuppe med grønnsaker', cat: 'kylling', time: 35, tags: ['barn', 'laktosefri'],
    ing: [['kyllingfilet', 400, 'g'], ['gulrot', 3, 'stk'], ['purre', 1, 'stk'], ['poteter', 400, 'g'], ['buljong', 2, 'terninger'], ['vann', 1.5, 'l'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Kok opp vann med buljong.', 'Skjær poteter, gulrøtter og purre i biter. Kok i 10 minutter.', 'Skjær kyllingen i små biter og legg den i suppen.', 'Småkok i 10 minutter til kyllingen er gjennomkokt.', 'Smak til med salt og pepper.'],
  },

  // ---------- Kjøttdeig og storfe ----------
  {
    id: 'taco', name: 'Fredagstaco', cat: 'storfe', time: 25, tags: ['barn', 'fredag'],
    ing: [['kjottdeig', 400, 'g'], ['tacokrydder', 1, 'pose'], ['tortilla', 8, 'stk'], ['tacoskjell', 1, 'pk'], ['tacosaus', 1, 'glass'], ['salat', 1, 'pose'], ['tomater', 3, 'stk'], ['agurk', 1, 'stk'], ['mais', 1, 'boks'], ['romme', 3, 'dl'], ['revetost', 200, 'g'], ['avokado', 2, 'stk']],
    steps: ['Brun kjøttdeigen i en stekepanne.', 'Rør inn krydder og vann etter anvisningen. Småkok i 5 minutter.', 'Kutt grønnsakene og sett alt på bordet.', 'Varm tortillaer og tacoskjell. Alle lager sin egen taco.'],
  },
  {
    id: 'spaghetti-bolognese', name: 'Spaghetti bolognese', cat: 'storfe', time: 35, tags: ['barn', 'laktosefri'],
    ing: [['kjottdeig', 400, 'g'], ['pasta', 400, 'g', 'spaghetti'], ['hakkedetomater', 2, 'bokser'], ['tomatpure', 2, 'ss'], ['lok', 1, 'stk'], ['gulrot', 2, 'stk'], ['hvitlok', 2, 'fedd'], ['olje', 1, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Hakk løk, hvitløk og gulrot fint.', 'Stek grønnsakene i olje. Tilsett kjøttdeigen og brun den.', 'Rør inn tomatpuré og hakkede tomater.', 'Småkok i 20 minutter. Smak til med salt og pepper.', 'Kok pastaen og server med sausen.'],
  },
  {
    id: 'lasagne', name: 'Lasagne', cat: 'storfe', time: 75, tags: ['barn', 'helg'],
    ing: [['kjottdeig', 500, 'g'], ['hakkedetomater', 2, 'bokser'], ['lok', 1, 'stk'], ['pasta', 12, 'plater', 'lasagneplater'], ['melk', 6, 'dl'], ['smor', 3, 'ss'], ['mel', 3, 'ss'], ['revetost', 200, 'g'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Brun kjøttdeig og hakket løk. Tilsett tomatene og småkok i 15 minutter.', 'Hvit saus: Smelt smøret og rør inn melet. Spe med melk og kok i 5 minutter.', 'Sett ovnen på 200 °C.', 'Legg kjøttsaus, plater og hvit saus lagvis i en form. Avslutt med hvit saus og ost.', 'Stek i 35–40 minutter.'],
  },
  {
    id: 'hamburger', name: 'Hjemmelagde hamburgere', cat: 'storfe', time: 25, tags: ['barn', 'fredag'],
    ing: [['burgere', 4, 'stk'], ['hamburgerbrod', 4, 'stk'], ['salat', 1, 'pose'], ['tomater', 2, 'stk'], ['rodlok', 1, 'stk'], ['revetost', 4, 'skiver'], ['majones', null, ''], ['poteter', 800, 'g', 'til båter'], ['olje', 2, 'ss']],
    steps: ['Sett ovnen på 225 °C. Del potetene i båter, vend dem i olje og salt. Stek i 30 minutter.', 'Stek burgerne i 3–4 minutter på hver side. Legg på ost det siste minuttet.', 'Varm brødene.', 'Bygg burgerne med salat, tomat, løk og dressing.'],
  },
  {
    id: 'kjottboller-tomatsaus', name: 'Kjøttboller i tomatsaus med pasta', cat: 'storfe', time: 25, tags: ['barn', 'laktosefri'],
    ing: [['kjottboller', 600, 'g'], ['pastasaus', 1, 'glass'], ['pasta', 400, 'g'], ['parmesan', 50, 'g'], ['olje', 1, 'ss']],
    steps: ['Kok pastaen.', 'Brun kjøttbollene i olje.', 'Hell over pastasausen og småkok i 10 minutter.', 'Server med pasta og revet parmesan.'],
  },
  {
    id: 'kjottboller-brun', name: 'Kjøttboller i brun saus med potetmos', cat: 'storfe', time: 35, tags: ['barn'],
    ing: [['kjottboller', 600, 'g'], ['poteter', 1, 'kg'], ['melk', 2, 'dl'], ['smor', 2, 'ss'], ['erter', 300, 'g'], ['mel', 3, 'ss'], ['buljong', 1, 'terning'], ['vann', 5, 'dl']],
    steps: ['Kok potetene møre. Mos dem med varm melk og smør.', 'Brun melet i en kjele. Spe med vann og buljong til en jevn saus.', 'Legg kjøttbollene i sausen og varm dem i 10 minutter.', 'Kok ertene i 3 minutter. Server alt sammen.'],
  },
  {
    id: 'kjottkaker', name: 'Kjøttkaker i brun saus', cat: 'storfe', time: 45, tags: ['barn'],
    ing: [['kjottkaker', 600, 'g'], ['poteter', 1, 'kg'], ['kal', 400, 'g', 'til kålstuing'], ['melk', 3, 'dl'], ['smor', 2, 'ss'], ['mel', 3, 'ss'], ['buljong', 1, 'terning'], ['vann', 5, 'dl']],
    steps: ['Kok potetene.', 'Brun kjøttkakene i smør. Ta dem ut av pannen.', 'Rør mel i stekefettet. Spe med vann og buljong til saus.', 'Legg kjøttkakene i sausen og småkok i 15 minutter.', 'Kålstuing: Kok strimlet kål i melk i 5 minutter og jevn med litt mel.'],
  },
  {
    id: 'karbonader', name: 'Karbonader med løk', cat: 'storfe', time: 30, tags: ['barn'],
    ing: [['karbonader', 8, 'stk'], ['lok', 3, 'stk'], ['poteter', 1, 'kg'], ['gulrot', 4, 'stk'], ['smor', 2, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Kok poteter og gulrøtter.', 'Skjær løken i skiver og stek den myk i smør. Ta den ut.', 'Stek karbonadene i 3–4 minutter på hver side.', 'Legg løken over karbonadene og server med poteter og gulrøtter.'],
  },
  {
    id: 'karbonadedeig-wok', name: 'Karbonadewok med ris', cat: 'storfe', time: 20, tags: ['barn', 'laktosefri'],
    ing: [['karbonadedeig', 400, 'g'], ['wokgronnsaker', 600, 'g'], ['ris', 4, 'dl'], ['soyasaus', 3, 'ss'], ['sweetsour', 1, 'glass'], ['olje', 1, 'ss']],
    steps: ['Kok risen.', 'Brun karbonadedeigen i olje på høy varme.', 'Tilsett grønnsakene og stek i 4 minutter.', 'Rør inn sausene og varm alt gjennom. Server med ris.'],
  },
  {
    id: 'karbonade-burger', name: 'Karbonadeburger med løk', cat: 'storfe', time: 25, tags: ['barn', 'fredag'],
    ing: [['karbonadedeig', 500, 'g'], ['hamburgerbrod', 4, 'stk'], ['lok', 2, 'stk'], ['salat', 1, 'pose'], ['tomater', 2, 'stk'], ['sennep', null, ''], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Form deigen til fire flate burgere. Krydre med salt og pepper.', 'Stek løk i skiver til den er gyllen.', 'Stek burgerne i 3–4 minutter på hver side.', 'Bygg burgerne med salat, tomat, løk og sennep.'],
  },
  {
    id: 'chili-con-carne', name: 'Chili con carne', cat: 'storfe', time: 40, tags: ['glutenfri', 'laktosefri'],
    ing: [['kjottdeig', 400, 'g'], ['bonner', 2, 'bokser', 'kidneybønner'], ['hakkedetomater', 2, 'bokser'], ['lok', 1, 'stk'], ['paprika', 1, 'stk'], ['chili', 1, 'stk'], ['hvitlok', 2, 'fedd'], ['krydder', 2, 'ts', 'spisskummen'], ['ris', 4, 'dl']],
    steps: ['Hakk løk, paprika, chili og hvitløk.', 'Brun kjøttdeigen med grønnsakene og krydderet.', 'Tilsett tomater og skylte bønner.', 'Småkok i 25 minutter. Server med ris.'],
  },
  {
    id: 'biffwok', name: 'Biffstrimler i wok med nudler', cat: 'storfe', time: 20, tags: ['laktosefri'],
    ing: [['biffstrimler', 500, 'g'], ['nudler', 250, 'g'], ['brokkoli', 300, 'g'], ['paprika', 1, 'stk'], ['soyasaus', 4, 'ss'], ['ingefaer', 1, 'ss'], ['hvitlok', 2, 'fedd'], ['olje', 2, 'ss']],
    steps: ['Kok nudlene.', 'Stek kjøttet raskt i olje på høy varme. Ta det ut.', 'Stek grønnsaker, hvitløk og ingefær i 3 minutter.', 'Legg kjøttet tilbake og vend inn nudler og soyasaus.'],
  },
  {
    id: 'storfegryte', name: 'Høstgryte med storfe', cat: 'storfe', time: 120, tags: ['helg', 'glutenfri', 'laktosefri'],
    ing: [['grytekjott', 800, 'g'], ['rotgronnsaker', 800, 'g'], ['lok', 2, 'stk'], ['tomatpure', 2, 'ss'], ['buljong', 2, 'terninger'], ['vann', 7, 'dl'], ['poteter', 800, 'g'], ['olje', 2, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Brun kjøttet i olje i flere omganger.', 'Tilsett løk og tomatpuré og stek i 2 minutter.', 'Hell på vann og buljong. Småkok under lokk i 1 time.', 'Tilsett rotgrønnsakene og kok i 30 minutter til.', 'Server med kokte poteter.'],
  },

  // ---------- Svin ----------
  {
    id: 'koteletter', name: 'Svinekoteletter med ovnsgrønnsaker', cat: 'svin', time: 40, tags: ['glutenfri', 'laktosefri'],
    ing: [['koteletter', 4, 'stk'], ['poteter', 800, 'g'], ['gulrot', 3, 'stk'], ['rodlok', 2, 'stk'], ['olivenolje', 3, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 220 °C. Del poteter, gulrøtter og løk i biter.', 'Vend grønnsakene i olje, salt og pepper. Stek i 30 minutter.', 'Krydre kotelettene og stek dem i 3–4 minutter på hver side.', 'Server med ovnsgrønnsakene.'],
  },
  {
    id: 'svinefilet', name: 'Svinefilet med fløtesaus og sopp', cat: 'svin', time: 40, tags: ['glutenfri'],
    ing: [['svinefilet', 600, 'g'], ['champignon', 250, 'g'], ['flote', 3, 'dl'], ['poteter', 800, 'g'], ['brokkoli', 300, 'g'], ['smor', 2, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Kok potetene.', 'Brun filetene i smør. Stek dem ferdig i ovnen på 175 °C til 65 °C innvendig.', 'Stek soppen i samme panne. Hell på fløte og kok saus.', 'Damp brokkolien. Skjær kjøttet i skiver og server.'],
  },
  {
    id: 'svin-sweet-sour', name: 'Sweet & sour med svinekjøtt', cat: 'svin', time: 25, tags: ['barn', 'laktosefri'],
    ing: [['svinestrimler', 500, 'g'], ['sweetsour', 1, 'glass'], ['paprika', 2, 'stk'], ['lok', 1, 'stk'], ['ris', 4, 'dl'], ['olje', 1, 'ss']],
    steps: ['Kok risen.', 'Stek kjøttet i olje på høy varme.', 'Tilsett løk og paprika i biter. Stek i 3 minutter.', 'Hell i sausen og varm alt gjennom. Server med ris.'],
  },
  {
    id: 'pulled-pork-burger', name: 'Pulled pork-burger', cat: 'svin', time: 20, tags: ['barn', 'fredag'],
    ing: [['pulledpork', 500, 'g'], ['hamburgerbrod', 4, 'stk'], ['kal', 300, 'g'], ['gulrot', 1, 'stk'], ['majones', 3, 'ss'], ['romme', 1, 'dl']],
    steps: ['Varm kjøttet etter anvisningen på pakken.', 'Coleslaw: Strimle kål og riv gulrot. Bland med majones og rømme.', 'Varm brødene. Fyll dem med kjøtt og coleslaw.'],
  },
  {
    id: 'polse-potetstappe', name: 'Pølser med potetmos og erter', cat: 'svin', time: 25, tags: ['barn'],
    ing: [['polser', 600, 'g'], ['poteter', 1, 'kg'], ['erter', 300, 'g'], ['melk', 2, 'dl'], ['smor', 2, 'ss'], ['sennep', null, '']],
    steps: ['Kok potetene møre. Mos dem med varm melk og smør.', 'Varm pølsene i vann som ikke koker, eller stek dem.', 'Kok ertene i 3 minutter.', 'Server med sennep.'],
  },
  {
    id: 'polsegryte', name: 'Pølsegryte med tomat', cat: 'svin', time: 30, tags: ['barn', 'laktosefri'],
    ing: [['polser', 500, 'g'], ['hakkedetomater', 2, 'bokser'], ['lok', 1, 'stk'], ['paprika', 1, 'stk'], ['bonner', 1, 'boks'], ['ris', 4, 'dl'], ['olje', 1, 'ss']],
    steps: ['Kok risen.', 'Skjær pølser, løk og paprika i biter. Stek i olje.', 'Tilsett tomater og bønner. Småkok i 15 minutter.', 'Server med ris.'],
  },
  {
    id: 'carbonara', name: 'Pasta carbonara', cat: 'svin', time: 20, tags: ['barn'],
    ing: [['pasta', 400, 'g', 'spaghetti'], ['bacon', 250, 'g'], ['egg', 3, 'stk'], ['parmesan', 80, 'g'], ['pepper', null, '']],
    steps: ['Kok pastaen. Ta vare på en kopp kokevann.', 'Stek baconet sprøtt.', 'Visp egg og revet parmesan sammen.', 'Ta pannen av varmen. Vend pasta, bacon og eggeblandingen raskt sammen. Spe med kokevann.', 'Server med mye pepper.'],
  },
  {
    id: 'spareribs', name: 'Spareribs i ovn med potetbåter', cat: 'svin', time: 120, tags: ['helg', 'fredag', 'laktosefri'],
    ing: [['spareribs', 1.5, 'kg'], ['poteter', 1, 'kg'], ['kal', 300, 'g'], ['majones', 3, 'ss'], ['olje', 2, 'ss'], ['salt', null, '']],
    steps: ['Sett ovnen på 150 °C. Pakk ribbene i folie og stek i 1,5 time.', 'Del potetene i båter og vend dem i olje og salt.', 'Øk varmen til 225 °C. Stek potetene og ribbene uten folie i 25 minutter.', 'Server med coleslaw av kål og majones.'],
  },
  {
    id: 'baconpasta', name: 'Kremet pasta med bacon og brokkoli', cat: 'svin', time: 20, tags: ['barn'],
    ing: [['pasta', 400, 'g'], ['bacon', 200, 'g'], ['brokkoli', 300, 'g'], ['cremefraiche', 3, 'dl'], ['parmesan', 50, 'g'], ['pepper', null, '']],
    steps: ['Kok pastaen. Legg brokkolien i kjelen de siste 3 minuttene.', 'Stek baconet sprøtt.', 'Rør inn crème fraîche og varm opp.', 'Vend inn pasta og brokkoli. Server med parmesan.'],
  },

  // ---------- Lam ----------
  {
    id: 'farikal', name: 'Fårikål', cat: 'lam', time: 150, tags: ['helg', 'glutenfri', 'laktosefri'],
    ing: [['farikalkjott', 1.5, 'kg'], ['kal', 1.5, 'kg'], ['poteter', 1, 'kg'], ['krydder', 2, 'ss', 'hel pepper'], ['salt', 2, 'ts'], ['vann', 3, 'dl']],
    steps: ['Del kålen i båter.', 'Legg kjøtt og kål lagvis i en stor kjele. Strø salt og pepper mellom lagene.', 'Hell på vann og kok opp.', 'Småkok under lokk i 2–2,5 timer til kjøttet er mørt.', 'Server med kokte poteter.'],
  },
  {
    id: 'lammeskiver', name: 'Lammelårskiver med rotmos', cat: 'lam', time: 45, tags: ['glutenfri'],
    ing: [['lammelar', 800, 'g'], ['rotgronnsaker', 800, 'g'], ['poteter', 400, 'g'], ['smor', 3, 'ss'], ['hvitlok', 2, 'fedd'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Kok rotgrønnsaker og poteter møre. Mos dem med smør.', 'Krydre kjøttet med salt, pepper og hvitløk.', 'Stek skivene i 2–3 minutter på hver side.', 'Server med rotmosen.'],
  },
  {
    id: 'lammegryte', name: 'Lammegryte med tomat og bønner', cat: 'lam', time: 90, tags: ['helg', 'glutenfri', 'laktosefri'],
    ing: [['farikalkjott', 1, 'kg'], ['hakkedetomater', 2, 'bokser'], ['bonner', 1, 'boks'], ['lok', 2, 'stk'], ['gulrot', 3, 'stk'], ['hvitlok', 3, 'fedd'], ['buljong', 1, 'terning'], ['couscous', 4, 'dl'], ['olje', 2, 'ss']],
    steps: ['Brun kjøttet i olje.', 'Tilsett løk, gulrot og hvitløk.', 'Hell i tomater, buljong og 3 dl vann. Småkok under lokk i 1 time.', 'Tilsett bønnene de siste 10 minuttene.', 'Server med couscous.'],
  },
  {
    id: 'lammewok', name: 'Lammestrimler med paprika og ris', cat: 'lam', time: 25, tags: ['glutenfri', 'laktosefri'],
    ing: [['lammestrimler', 500, 'g'], ['paprika', 2, 'stk'], ['rodlok', 1, 'stk'], ['ris', 4, 'dl'], ['hvitlok', 2, 'fedd'], ['krydder', 2, 'ts', 'spisskummen'], ['olje', 2, 'ss']],
    steps: ['Kok risen.', 'Stek kjøttet raskt på høy varme. Ta det ut.', 'Stek paprika, løk og hvitløk med krydderet.', 'Legg kjøttet tilbake og server med ris.'],
  },

  // ---------- Fisk ----------
  {
    id: 'ovnslaks', name: 'Ovnsbakt laks med poteter og brokkoli', cat: 'fisk', time: 30, tags: ['barn', 'glutenfri', 'laktosefri'],
    ing: [['laks', 600, 'g'], ['poteter', 800, 'g'], ['brokkoli', 400, 'g'], ['sitron', 1, 'stk'], ['olivenolje', 2, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 200 °C. Kok potetene.', 'Legg laksen i en form. Drypp over olje og krydre med salt og pepper.', 'Bak laksen i 12–15 minutter.', 'Damp brokkolien. Server med sitronbåter.'],
  },
  {
    id: 'laks-teriyaki', name: 'Laks med soya og sesam, ris og grønnsaker', cat: 'fisk', time: 25, tags: ['laktosefri'],
    ing: [['laks', 600, 'g'], ['ris', 4, 'dl'], ['brokkoli', 300, 'g'], ['gulrot', 2, 'stk'], ['soyasaus', 4, 'ss'], ['sukker', 1, 'ss'], ['ingefaer', 1, 'ts']],
    steps: ['Kok risen.', 'Rør sammen soyasaus, sukker og ingefær.', 'Stek laksen i 3–4 minutter på hver side. Hell over sausen det siste minuttet.', 'Damp brokkoli og gulrøtter. Server med ris.'],
  },
  {
    id: 'laks-pasta', name: 'Kremet pasta med laks og spinat', cat: 'fisk', time: 20, tags: ['barn'],
    ing: [['laks', 400, 'g'], ['pasta', 400, 'g'], ['cremefraiche', 3, 'dl'], ['spinat', 100, 'g'], ['sitron', 1, 'stk'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Kok pastaen.', 'Skjær laksen i terninger.', 'Varm crème fraîche og legg i laksen. Trekk i 4 minutter.', 'Vend inn spinat, pasta og litt sitronsaft.'],
  },
  {
    id: 'orret', name: 'Stekt ørret med agurksalat', cat: 'fisk', time: 25, tags: ['glutenfri'],
    ing: [['orret', 600, 'g'], ['poteter', 800, 'g'], ['agurk', 1, 'stk'], ['romme', 2, 'dl'], ['eddik', 2, 'ss'], ['sukker', 1, 'ss'], ['smor', 2, 'ss'], ['salt', null, '']],
    steps: ['Kok potetene.', 'Agurksalat: Skjær agurken tynt. Bland med eddik, sukker og litt vann.', 'Stek fisken i smør, 3 minutter på hver side.', 'Server med poteter, agurksalat og rømme.'],
  },
  {
    id: 'torsk', name: 'Torsk med bacon og gulrotstuing', cat: 'fisk', time: 30, tags: ['glutenfri'],
    ing: [['torsk', 600, 'g'], ['bacon', 150, 'g'], ['gulrot', 5, 'stk'], ['poteter', 800, 'g'], ['smor', 2, 'ss'], ['flote', 1, 'dl'], ['salt', null, '']],
    steps: ['Kok potetene.', 'Kok gulrøttene møre. Mos dem grovt med smør og fløte.', 'Stek baconet sprøtt.', 'Salt fisken og stek den i 3 minutter på hver side.', 'Server fisken med bacon, stuing og poteter.'],
  },
  {
    id: 'sei', name: 'Panert sei med remulade', cat: 'fisk', time: 25, tags: ['barn'],
    ing: [['sei', 600, 'g'], ['egg', 1, 'stk'], ['mel', 1, 'dl'], ['poteter', 800, 'g'], ['gulrot', 4, 'stk'], ['majones', 3, 'ss'], ['smor', 2, 'ss'], ['salt', null, '']],
    steps: ['Kok poteter og gulrøtter.', 'Vend fisken i mel, deretter sammenvispet egg og mel igjen.', 'Stek fisken i smør, 3–4 minutter på hver side.', 'Server med grønnsaker og majones eller remulade.'],
  },
  {
    id: 'fiskesuppe', name: 'Bergensk fiskesuppe', cat: 'fisk', time: 35, tags: ['glutenfri'],
    ing: [['fiskesuppefisk', 500, 'g'], ['gulrot', 2, 'stk'], ['purre', 1, 'stk'], ['poteter', 300, 'g'], ['flote', 3, 'dl'], ['buljong', 2, 'terninger', 'fiskebuljong'], ['vann', 1, 'l'], ['romme', 1, 'dl'], ['salt', null, '']],
    steps: ['Kok opp vann med buljong.', 'Skjær gulrot, purre og poteter i små biter. Kok i 10 minutter.', 'Tilsett fløte og fisk. Trekk i 5 minutter uten å koke.', 'Server med en klatt rømme.'],
  },
  {
    id: 'fiskekaker', name: 'Fiskekaker med kokte grønnsaker', cat: 'fisk', time: 25, tags: ['barn'],
    ing: [['fiskekaker', 600, 'g'], ['poteter', 800, 'g'], ['gulrot', 4, 'stk'], ['brokkoli', 300, 'g'], ['smor', 2, 'ss']],
    steps: ['Kok poteter og gulrøtter.', 'Stek fiskekakene i smør, 3 minutter på hver side.', 'Damp brokkolien.', 'Server med smeltet smør.'],
  },
  {
    id: 'fiskepudding', name: 'Fiskepudding med hvit saus', cat: 'fisk', time: 25, tags: ['barn'],
    ing: [['fiskepudding', 1, 'stk'], ['poteter', 800, 'g'], ['gulrot', 4, 'stk'], ['melk', 4, 'dl'], ['smor', 2, 'ss'], ['mel', 2, 'ss'], ['salt', null, '']],
    steps: ['Kok poteter og gulrøtter.', 'Skjær puddingen i skiver og stek dem lett i smør.', 'Hvit saus: Smelt smør, rør inn mel og spe med melk. Kok i 5 minutter.', 'Server alt sammen.'],
  },
  {
    id: 'reketaco', name: 'Taco med scampi', cat: 'fisk', time: 20, tags: ['fredag'],
    ing: [['scampi', 400, 'g'], ['tortilla', 8, 'stk'], ['kal', 200, 'g'], ['avokado', 2, 'stk'], ['romme', 2, 'dl'], ['chili', 1, 'stk'], ['koriander', null, ''], ['sitron', 1, 'stk', 'eller lime'], ['hvitlok', 2, 'fedd'], ['olje', 1, 'ss']],
    steps: ['Stek scampien med hvitløk og chili i 2–3 minutter.', 'Strimle kålen. Mos avokadoen med litt sitronsaft.', 'Varm tortillaene.', 'Fyll lefsene med scampi, kål, avokado, rømme og koriander.'],
  },
  {
    id: 'reker-brod', name: 'Rekefest med loff og majones', cat: 'fisk', time: 10, tags: ['fredag'],
    ing: [['reker', 1, 'kg'], ['brod', 1, 'stk'], ['majones', 1, 'dl'], ['sitron', 1, 'stk'], ['salat', 1, 'pose']],
    steps: ['Pill rekene, eller la alle pille selv ved bordet.', 'Skjær brødet i skiver.', 'Server med majones, sitron og salat.'],
  },
  {
    id: 'tunfiskpasta', name: 'Pasta med tunfisk og tomat', cat: 'fisk', time: 20, tags: ['laktosefri'],
    ing: [['pasta', 400, 'g'], ['tunfisk', 2, 'bokser'], ['hakkedetomater', 1, 'boks'], ['lok', 1, 'stk'], ['hvitlok', 2, 'fedd'], ['olivenolje', 2, 'ss']],
    steps: ['Kok pastaen.', 'Stek hakket løk og hvitløk i olje.', 'Tilsett tomater og la sausen småkoke i 10 minutter.', 'Vend inn tunfisk og pasta.'],
  },

  // ---------- Vegetar ----------
  {
    id: 'falafel', name: 'Falafel i pita med tzatziki', cat: 'vegetar', time: 20, tags: ['fredag'],
    ing: [['falafel', 400, 'g'], ['tortilla', 4, 'stk', 'eller pitabrød'], ['salat', 1, 'pose'], ['tomater', 3, 'stk'], ['agurk', 1, 'stk'], ['rodlok', 1, 'stk'], ['tzatziki', 1, 'beger']],
    steps: ['Varm falafelen i ovnen etter anvisningen.', 'Kutt grønnsakene.', 'Varm brødene og fyll dem med falafel, grønnsaker og tzatziki.'],
  },
  {
    id: 'omelett', name: 'Ovnsomelett med grønnsaker', cat: 'vegetar', time: 35, tags: ['barn', 'glutenfri'],
    ing: [['egg', 8, 'stk'], ['melk', 2, 'dl'], ['paprika', 1, 'stk'], ['champignon', 200, 'g'], ['tomater', 2, 'stk'], ['revetost', 100, 'g'], ['salat', 1, 'pose'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 180 °C.', 'Visp egg, melk, salt og pepper.', 'Kutt grønnsakene og legg dem i en smurt form.', 'Hell over eggeblandingen og strø over ost.', 'Stek i 25 minutter. Server med salat.'],
  },
  {
    id: 'pizza', name: 'Hjemmelaget pizza', cat: 'vegetar', time: 35, tags: ['barn', 'fredag'],
    ing: [['pizzabunn', 2, 'stk'], ['pizzasaus', 1, 'boks'], ['mozzarella', 250, 'g'], ['revetost', 150, 'g'], ['paprika', 1, 'stk'], ['champignon', 150, 'g'], ['rodlok', 1, 'stk']],
    steps: ['Sett ovnen på 250 °C.', 'Kjevle ut bunnen og smør på sausen.', 'Fordel ost og grønnsaker.', 'Stek pizzaen nederst i ovnen i 10–12 minutter.'],
  },
  {
    id: 'pizza-pepperoni', name: 'Pizza med pepperoni', cat: 'svin', time: 30, tags: ['barn', 'fredag'],
    ing: [['pizzabunn', 2, 'stk'], ['pizzasaus', 1, 'boks'], ['pepperoni', 150, 'g'], ['revetost', 250, 'g'], ['mozzarella', 125, 'g']],
    steps: ['Sett ovnen på 250 °C.', 'Smør sausen på bunnene.', 'Fordel ost og pepperoni.', 'Stek i 10–12 minutter.'],
  },
  {
    id: 'pasta-pesto-veg', name: 'Pasta med pesto, tomat og mozzarella', cat: 'vegetar', time: 15, tags: ['barn'],
    ing: [['pasta', 400, 'g'], ['pesto', 1, 'glass'], ['tomater', 300, 'g'], ['mozzarella', 125, 'g'], ['spinat', 65, 'g']],
    steps: ['Kok pastaen.', 'Del tomater og mozzarella i biter.', 'Vend pasta, pesto, spinat, tomater og mozzarella sammen.'],
  },
  {
    id: 'linsesuppe', name: 'Linsesuppe med tomat og kokos', cat: 'vegetar', time: 30, tags: ['glutenfri', 'laktosefri'],
    ing: [['linser', 3, 'dl'], ['hakkedetomater', 1, 'boks'], ['kokosmelk', 1, 'boks'], ['lok', 1, 'stk'], ['gulrot', 2, 'stk'], ['hvitlok', 2, 'fedd'], ['krydder', 2, 'ts', 'karri'], ['buljong', 1, 'terning'], ['vann', 8, 'dl']],
    steps: ['Stek hakket løk, gulrot og hvitløk med karri.', 'Tilsett skylte linser, tomater, kokosmelk, vann og buljong.', 'Småkok i 20 minutter til linsene er møre.', 'Kjør suppen jevn med en stavmikser, eller server den som den er.'],
  },
  {
    id: 'kikertgryte', name: 'Kikertgryte med spinat og ris', cat: 'vegetar', time: 25, tags: ['glutenfri', 'laktosefri'],
    ing: [['kikerter', 2, 'bokser'], ['kokosmelk', 1, 'boks'], ['karripasta', 2, 'ss'], ['spinat', 100, 'g'], ['lok', 1, 'stk'], ['ris', 4, 'dl'], ['olje', 1, 'ss']],
    steps: ['Kok risen.', 'Stek hakket løk og karripasta i olje.', 'Tilsett skylte kikerter og kokosmelk. Småkok i 10 minutter.', 'Vend inn spinaten. Server med ris.'],
  },
  {
    id: 'vegetar-taco', name: 'Vegetartaco med bønner og søtpotet', cat: 'vegetar', time: 35, tags: ['fredag', 'barn'],
    ing: [['sotpotet', 600, 'g'], ['bonner', 1, 'boks', 'svarte bønner'], ['tortilla', 8, 'stk'], ['tacokrydder', 1, 'pose'], ['mais', 1, 'boks'], ['avokado', 2, 'stk'], ['romme', 2, 'dl'], ['revetost', 150, 'g'], ['olje', 2, 'ss']],
    steps: ['Sett ovnen på 220 °C.', 'Skjær søtpoteten i terninger. Vend i olje og tacokrydder. Stek i 25 minutter.', 'Varm bønnene.', 'Fyll lefsene med søtpotet, bønner, mais, avokado, rømme og ost.'],
  },
  {
    id: 'blomkalsuppe', name: 'Kremet blomkålsuppe', cat: 'vegetar', time: 30, tags: [],
    ing: [['blomkal', 1, 'stk'], ['poteter', 300, 'g'], ['lok', 1, 'stk'], ['flote', 2, 'dl'], ['buljong', 2, 'terninger', 'grønnsaksbuljong'], ['vann', 1, 'l'], ['brod', 1, 'stk', 'til servering']],
    steps: ['Kutt blomkål, poteter og løk i biter.', 'Kok grønnsakene i vann med buljong i 15 minutter.', 'Kjør suppen jevn med en stavmikser.', 'Rør inn fløte og smak til. Server med brød.'],
  },
  {
    id: 'grateng', name: 'Brokkoli- og blomkålgrateng', cat: 'vegetar', time: 40, tags: ['barn'],
    ing: [['brokkoli', 400, 'g'], ['blomkal', 1, 'stk'], ['egg', 3, 'stk'], ['melk', 3, 'dl'], ['revetost', 150, 'g'], ['brod', 1, 'stk', 'til servering']],
    steps: ['Sett ovnen på 200 °C.', 'Del grønnsakene i buketter og kok dem i 3 minutter.', 'Legg dem i en form. Visp egg og melk og hell over.', 'Strø over ost og stek i 25 minutter.'],
  },
  {
    id: 'shakshuka', name: 'Shakshuka med brød', cat: 'vegetar', time: 25, tags: ['laktosefri'],
    ing: [['egg', 8, 'stk'], ['hakkedetomater', 2, 'bokser'], ['paprika', 2, 'stk'], ['lok', 1, 'stk'], ['hvitlok', 2, 'fedd'], ['krydder', 2, 'ts', 'spisskummen og paprika'], ['brod', 1, 'stk'], ['olivenolje', 2, 'ss']],
    steps: ['Stek løk, paprika og hvitløk i olje med krydderet.', 'Tilsett tomatene og la sausen småkoke i 10 minutter.', 'Lag små groper og knekk eggene i dem.', 'Legg på lokk og trekk i 6–8 minutter. Server med brød.'],
  },
  {
    id: 'sotpotet-feta', name: 'Ovnsbakt søtpotet med kikerter og feta', cat: 'vegetar', time: 35, tags: ['glutenfri'],
    ing: [['sotpotet', 800, 'g'], ['kikerter', 1, 'boks'], ['feta', 150, 'g'], ['spinat', 65, 'g'], ['rodlok', 1, 'stk'], ['olivenolje', 3, 'ss'], ['krydder', 2, 'ts', 'spisskummen'], ['salt', null, '']],
    steps: ['Sett ovnen på 220 °C.', 'Skjær søtpotet og løk i biter. Vend dem med skylte kikerter, olje, krydder og salt.', 'Stek i 25–30 minutter.', 'Vend inn spinaten og strø over smuldret feta.'],
  },
  {
    id: 'gronnsakswok', name: 'Grønnsakswok med egg og nudler', cat: 'vegetar', time: 20, tags: ['barn', 'laktosefri'],
    ing: [['wokgronnsaker', 800, 'g'], ['nudler', 250, 'g'], ['egg', 4, 'stk'], ['soyasaus', 4, 'ss'], ['hvitlok', 2, 'fedd'], ['ingefaer', 1, 'ss'], ['olje', 2, 'ss']],
    steps: ['Kok nudlene.', 'Stek grønnsaker, hvitløk og ingefær i olje på høy varme i 4 minutter.', 'Skyv grønnsakene til siden. Knekk eggene i pannen og rør dem til eggerøre.', 'Vend inn nudler og soyasaus.'],
  },
  {
    id: 'tomatsuppe', name: 'Tomatsuppe med makaroni og egg', cat: 'vegetar', time: 25, tags: ['barn', 'laktosefri'],
    ing: [['hakkedetomater', 2, 'bokser'], ['lok', 1, 'stk'], ['gulrot', 1, 'stk'], ['pasta', 150, 'g', 'makaroni'], ['egg', 4, 'stk'], ['buljong', 1, 'terning', 'grønnsaksbuljong'], ['vann', 6, 'dl'], ['sukker', 1, 'ts'], ['olje', 1, 'ss']],
    steps: ['Stek hakket løk og gulrot i olje.', 'Tilsett tomater, vann, buljong og sukker. Småkok i 10 minutter og kjør suppen jevn.', 'Kok makaronien i suppen i 8 minutter.', 'Kok eggene i 9 minutter. Server suppen med halve egg.'],
  },
  {
    id: 'vegetar-chili', name: 'Vegetarchili med bønner og mais', cat: 'vegetar', time: 30, tags: ['glutenfri', 'laktosefri'],
    ing: [['bonner', 2, 'bokser'], ['hakkedetomater', 2, 'bokser'], ['paprika', 2, 'stk'], ['mais', 1, 'boks'], ['lok', 1, 'stk'], ['chili', 1, 'stk'], ['hvitlok', 2, 'fedd'], ['krydder', 2, 'ts', 'spisskummen'], ['ris', 4, 'dl'], ['olje', 1, 'ss']],
    steps: ['Kok risen.', 'Stek løk, paprika, chili og hvitløk med krydderet.', 'Tilsett tomater og skylte bønner. Småkok i 15 minutter.', 'Rør inn maisen og server med ris.'],
  },
  {
    id: 'soppasta', name: 'Kremet soppasta med parmesan', cat: 'vegetar', time: 20, tags: [],
    ing: [['pasta', 400, 'g'], ['champignon', 400, 'g'], ['flote', 3, 'dl'], ['parmesan', 60, 'g'], ['hvitlok', 2, 'fedd'], ['smor', 2, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Kok pastaen.', 'Skjær soppen i skiver og stek den gyllen i smør med hvitløk.', 'Hell på fløte og kok sausen litt inn.', 'Vend inn pasta og parmesan. Smak til med salt og pepper.'],
  },
  // ---------- Uke 42 ----------
  {
    id: 'svinekjottdeig-pasta', name: 'Kremet pasta med svinekjøttdeig og purre', cat: 'svin', time: 25, tags: ['barn'],
    ing: [['svinekjottdeig', 500, 'g'], ['pasta', 400, 'g'], ['purre', 1, 'stk'], ['flote', 3, 'dl'], ['tomatpure', 2, 'ss'], ['hvitlok', 2, 'fedd'], ['parmesan', 40, 'g'], ['olje', 1, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Kok pastaen.', 'Skjær purren i tynne ringer.', 'Brun kjøttdeigen i olje. Tilsett purre og hvitløk og stek i 3 minutter.', 'Rør inn tomatpuré og fløte. Småkok i 5 minutter.', 'Smak til med salt og pepper. Vend inn pastaen og server med revet parmesan.'],
  },
  {
    id: 'nakkekoteletter-loksaus', name: 'Nakkekoteletter med løksaus og poteter', cat: 'svin', time: 35, tags: ['barn'],
    ing: [['koteletter', 800, 'g', 'nakkekoteletter'], ['lok', 3, 'stk'], ['poteter', 1, 'kg'], ['erter', 300, 'g'], ['mel', 2, 'ss'], ['buljong', 1, 'terning'], ['vann', 4, 'dl'], ['smor', 2, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Kok potetene.', 'Krydre kotelettene med salt og pepper. Stek dem i smør, 4–5 minutter på hver side. Legg dem på et fat.', 'Skjær løken i båter og stek den myk i samme panne.', 'Strø over mel. Rør inn vann og buljong og kok sausen i 5 minutter.', 'Legg kotelettene i sausen og varm dem i 3 minutter. Server med poteter og erter.'],
  },
  {
    id: 'rokt-svinekam', name: 'Røkt svinekam med rotmos', cat: 'svin', time: 120, tags: ['helg', 'glutenfri'],
    ing: [['svinekam', 1.3, 'kg', 'røkt, med ben'], ['rotgronnsaker', 800, 'g', 'kålrot og gulrot'], ['poteter', 500, 'g'], ['smor', 3, 'ss'], ['melk', 1, 'dl'], ['vann', 2, 'dl'], ['pepper', null, '']],
    steps: ['Sett ovnen på 160 °C.', 'Legg kammen i en ildfast form og hell over vannet. Stek i cirka 1,5 time, til kjernetemperaturen er 68 °C.', 'Skrell og del rotgrønnsaker og poteter. Kok dem møre i usaltet vann i 20 minutter.', 'Hell av vannet. Mos med smør og melk, og smak til med pepper.', 'La kjøttet hvile i 10 minutter. Skjær det i skiver og server med rotmosen.'],
  },
  {
    id: 'svineknoke', name: 'Svineknoke med surkål og poteter', cat: 'svin', time: 180, tags: ['helg', 'laktosefri'],
    ing: [['svineknoke', 1.3, 'kg', 'lettsaltet'], ['kal', 1, 'kg', 'hodekål'], ['poteter', 1, 'kg'], ['eddik', 3, 'ss'], ['sukker', 2, 'ss'], ['krydder', 2, 'ts', 'karve'], ['sennep', null, '', 'til servering'], ['vann', null, ''], ['salt', null, '']],
    steps: ['Legg knoken i en stor kjele og dekk den med vann. Kok under lokk i 2,5 time, til kjøttet slipper beinet.', 'Strimle kålen. Kok den med karve og 2 dl kraft fra knoken i 30 minutter.', 'Smak til kålen med eddik, sukker og salt.', 'Kok potetene.', 'Server knoken med surkål, poteter og sennep.'],
  },
  {
    id: 'kyllinglar-sotpotet', name: 'Kyllinglårfilet i ovn med søtpotet og tzatziki', cat: 'kylling', time: 40, tags: ['barn'],
    ing: [['kyllinglarfilet', 700, 'g'], ['sotpotet', 800, 'g'], ['paprika', 2, 'stk'], ['rodlok', 1, 'stk'], ['tzatziki', 2, 'dl'], ['sitron', 1, 'stk'], ['olivenolje', 3, 'ss'], ['krydder', 2, 'ts', 'oregano og paprikapulver'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 220 °C.', 'Skjær søtpotet, paprika og rødløk i biter.', 'Legg grønnsakene og kyllingen i en langpanne. Vend alt med olje, krydder, salt og pepper.', 'Stek i 30 minutter til kyllingen er gjennomstekt.', 'Press over sitron og server med tzatziki.'],
  },
  {
    id: 'kyllingklubber-soya', name: 'Ovnsbakte kyllingklubber med soyaglasur og ris', cat: 'kylling', time: 50, tags: ['barn', 'laktosefri'],
    ing: [['kyllingklubber', 1.2, 'kg'], ['soyasaus', 4, 'ss'], ['sukker', 2, 'ss', 'eller honning'], ['hvitlok', 2, 'fedd'], ['ingefaer', 1, 'ss', 'revet'], ['ris', 4, 'dl'], ['agurk', 1, 'stk'], ['olje', 1, 'ss']],
    steps: ['Sett ovnen på 200 °C.', 'Rør sammen soyasaus, sukker, revet hvitløk, ingefær og olje.', 'Vend kyllingklubbene i marinaden og legg dem i en ildfast form.', 'Stek i 40 minutter. Pensle med saus fra formen et par ganger.', 'Kok risen. Server kyllingen med ris og agurkskiver.'],
  },
  {
    id: 'bacalao', name: 'Bacalao med poteter og paprika', cat: 'fisk', time: 60, tags: ['glutenfri', 'laktosefri'],
    ing: [['klippfisk', 800, 'g', 'bacalaofisk, utvannet'], ['poteter', 1, 'kg'], ['lok', 2, 'stk'], ['paprika', 2, 'stk'], ['hakkedetomater', 2, 'bokser'], ['hvitlok', 3, 'fedd'], ['chili', 1, 'stk'], ['olivenolje', 1, 'dl'], ['vann', 2, 'dl']],
    steps: ['Skjær fisken i store biter.', 'Skrell potetene og skjær dem i skiver. Skjær løk og paprika i strimler.', 'Legg poteter, løk, paprika, hvitløk, chili og fisk lagvis i en vid gryte.', 'Hell over tomater, olivenolje og vann.', 'Legg på lokk og småkok i 40 minutter, til potetene er møre. Ikke rør i gryta.'],
  },
  {
    id: 'gresskarsuppe', name: 'Gresskarsuppe med kokos og ingefær', cat: 'vegetar', time: 40, tags: ['glutenfri', 'laktosefri'],
    ing: [['gresskar', 1.2, 'kg'], ['lok', 1, 'stk'], ['gulrot', 2, 'stk'], ['hvitlok', 2, 'fedd'], ['ingefaer', 1, 'ss', 'revet'], ['kokosmelk', 1, 'boks'], ['buljong', 1, 'terning', 'grønnsaksbuljong'], ['vann', 7, 'dl'], ['olje', 1, 'ss'], ['salt', null, '']],
    steps: ['Skrell gresskaret, fjern kjernene og skjær det i terninger.', 'Stek hakket løk, gulrot, hvitløk og ingefær i olje i 3 minutter.', 'Tilsett gresskar, vann og buljong. Småkok i 20 minutter, til alt er mørt.', 'Hell i kokosmelken og kjør suppen jevn med en stavmikser.', 'Smak til med salt og server.'],
  },
  {
    id: 'hjortestek', name: 'Hjortestek med viltsaus og poteter', cat: 'storfe', time: 150, tags: ['helg'],
    ing: [['hjort', 1.2, 'kg', 'lårstek, surret'], ['poteter', 1, 'kg'], ['gulrot', 4, 'stk'], ['champignon', 200, 'g'], ['flote', 3, 'dl'], ['buljong', 1, 'terning', 'viltbuljong'], ['vann', 3, 'dl'], ['mel', 2, 'ss'], ['smor', 2, 'ss'], ['krydder', 1, 'ts', 'knuste einebær og timian'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Tin steken i kjøleskapet i to døgn. Sett ovnen på 140 °C.', 'Gni steken med salt, pepper og krydder. Brun den godt i smør i en panne.', 'Legg steken i en ildfast form og stek i cirka 1,5 time, til kjernetemperaturen er 58 °C.', 'Kok poteter og gulrøtter. Stek soppen i samme panne som kjøttet.', 'Strø mel over soppen. Rør inn vann, buljong og fløte og kok sausen i 10 minutter.', 'La steken hvile i 10 minutter. Skjær den i tynne skiver og server med saus, poteter og gulrøtter.'],
  },
  {
    id: 'karbonader-kalstuing', name: 'Karbonader med kålstuing og poteter', cat: 'storfe', time: 30, tags: ['barn'],
    ing: [['karbonader', 600, 'g'], ['kal', 600, 'g', 'spisskål eller hodekål'], ['poteter', 1, 'kg'], ['melk', 4, 'dl'], ['mel', 2, 'ss'], ['smor', 3, 'ss'], ['krydder', null, '', 'muskat'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Kok potetene.', 'Skjær kålen i biter og kok den i lettsaltet vann i 5 minutter. Hell av vannet.', 'Smelt 2 ss smør og rør inn melet. Spe med melk og kok sausen i 3 minutter.', 'Vend kålen i sausen. Smak til med salt, pepper og muskat.', 'Stek karbonadene i resten av smøret, 3–4 minutter på hver side. Server med kålstuing og poteter.'],
  },
  {
    id: 'fiskeburger-coleslaw', name: 'Fiskeburger med coleslaw og potetbåter', cat: 'fisk', time: 40, tags: ['barn', 'fredag'],
    ing: [['fiskekaker', 8, 'stk', 'fiskeburgere'], ['hamburgerbrod', 4, 'stk'], ['poteter', 1, 'kg'], ['kal', 300, 'g'], ['gulrot', 2, 'stk'], ['majones', 1, 'dl'], ['romme', 1, 'dl'], ['olje', 3, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 220 °C.', 'Skjær potetene i båter. Vend dem i 2 ss olje og salt, og stek i 30 minutter.', 'Strimle kålen og riv gulrøttene. Bland med majones og rømme, og smak til med salt og pepper.', 'Stek fiskeburgerne i resten av oljen, 3–4 minutter på hver side.', 'Varm brødene. Fyll dem med fiskeburger og coleslaw, og server med potetbåtene.'],
  },
  {
    id: 'pulled-pork-burritobolle', name: 'Burritobolle med pulled pork', cat: 'svin', time: 25, tags: ['barn'],
    ing: [['pulledpork', 500, 'g'], ['ris', 3, 'dl'], ['bonner', 1, 'boks', 'svarte bønner'], ['mais', 1, 'boks'], ['tomater', 2, 'stk'], ['avokado', 2, 'stk'], ['rodlok', 1, 'stk'], ['romme', 2, 'dl'], ['sitron', 1, 'stk', 'eller lime'], ['koriander', null, '', 'til servering']],
    steps: ['Kok risen.', 'Varm kjøttet etter anvisningen på pakken.', 'Skyll bønner og mais i kaldt vann.', 'Skjær tomater, avokado og rødløk i små biter. Press over litt sitron.', 'Fordel ris i boller. Legg på kjøtt, bønner, mais og grønnsaker, og server med rømme og koriander.'],
  },
  {
    id: 'lammelar-ovn', name: 'Lammelår i ovn med hvitløk og rosmarin', cat: 'lam', time: 150, tags: ['helg', 'glutenfri', 'laktosefri'],
    ing: [['lammelar', 1.8, 'kg', 'med ben'], ['poteter', 1, 'kg'], ['rotgronnsaker', 600, 'g'], ['hvitlok', 6, 'fedd'], ['olivenolje', 3, 'ss'], ['krydder', 2, 'ss', 'rosmarin'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Tin låret i kjøleskapet i to døgn hvis det er fryst. Sett ovnen på 160 °C.', 'Stikk små hull i kjøttet og stikk inn biter av hvitløk.', 'Gni låret med olje, rosmarin, salt og pepper. Legg det i en langpanne.', 'Del poteter og rotgrønnsaker i biter og legg dem rundt kjøttet.', 'Stek i cirka 1 time og 45 minutter, til kjernetemperaturen er 62 °C.', 'La kjøttet hvile i 15 minutter. Skjær det i skiver og server med grønnsakene.'],
  },
  {
    id: 'sei-tomat-paprika', name: 'Ovnsbakt sei med paprika, tomat og ris', cat: 'fisk', time: 30, tags: ['glutenfri', 'laktosefri'],
    ing: [['sei', 600, 'g'], ['paprika', 2, 'stk'], ['tomater', 4, 'stk'], ['lok', 1, 'stk'], ['hvitlok', 2, 'fedd'], ['ris', 3, 'dl'], ['sitron', 1, 'stk'], ['olivenolje', 3, 'ss'], ['krydder', 1, 'ts', 'oregano'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 200 °C. Kok risen.', 'Skjær paprika, tomater og løk i biter. Hakk hvitløken.', 'Legg grønnsakene i en ildfast form. Vend dem i olje, oregano og salt, og stek i 10 minutter.', 'Legg fisken oppå grønnsakene. Krydre med salt og pepper.', 'Stek i 12–15 minutter, til fisken flaker seg. Press over sitron og server med ris.'],
  },
  {
    id: 'fylt-paprika', name: 'Fylte paprika med svinekjøttdeig og ris', cat: 'svin', time: 55, tags: ['barn', 'glutenfri'],
    ing: [['svinekjottdeig', 400, 'g'], ['paprika', 4, 'stk'], ['ris', 1.5, 'dl'], ['lok', 1, 'stk'], ['hakkedetomater', 1, 'boks'], ['hvitlok', 2, 'fedd'], ['revetost', 100, 'g'], ['salat', null, '', 'til servering'], ['krydder', 1, 'ts', 'paprikapulver'], ['olje', 1, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 200 °C. Kok risen.', 'Brun kjøttdeigen i olje med hakket løk og hvitløk.', 'Rør inn tomatene, krydder og risen. Smak til med salt og pepper.', 'Del paprikaene på langs og fjern kjernene. Fyll dem med kjøttblandingen.', 'Strø over ost og stek i 25 minutter. Server med salat.'],
  },
  {
    id: 'linsebolognese', name: 'Linsebolognese med spaghetti', cat: 'vegetar', time: 35, tags: ['barn', 'laktosefri'],
    ing: [['linser', 2, 'dl', 'eller 2 bokser kokte linser'], ['pasta', 400, 'g', 'spaghetti'], ['hakkedetomater', 2, 'bokser'], ['lok', 1, 'stk'], ['gulrot', 2, 'stk'], ['hvitlok', 2, 'fedd'], ['tomatpure', 2, 'ss'], ['buljong', 1, 'terning', 'grønnsaksbuljong'], ['vann', 3, 'dl'], ['olivenolje', 2, 'ss'], ['krydder', 1, 'ts', 'oregano'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Hakk løk og hvitløk. Riv gulrøttene.', 'Stek løk, hvitløk og gulrot i olje i 5 minutter.', 'Rør inn tomatpuré, linser, tomater, vann, buljong og oregano.', 'Småkok i 20 minutter, til linsene er møre. Smak til med salt og pepper.', 'Kok pastaen og server med sausen.'],
  },
  {
    id: 'ribbe', name: 'Ribbe med surkål, rødkål og poteter', cat: 'svin', time: 210, tags: ['helg'],
    ing: [['ribbe', 2, 'kg', 'tynnribbe med svor'], ['poteter', 1.2, 'kg'], ['surkal', 450, 'g'], ['rodkal', 450, 'g'], ['tyttebaer', 1, 'dl', 'til servering'], ['vann', 3, 'dl'], ['mel', 3, 'ss', 'til sausen'], ['salt', 1, 'ss'], ['pepper', 1, 'ts']],
    steps: ['Gni ribba godt med salt og pepper. La den stå kaldt over natten.', 'Sett ovnen på 230 °C. Legg ribba i en langpanne med svoren opp, og hell i vannet.', 'Dekk med folie og stek i 45 minutter.', 'Ta av folien og skru ned til 200 °C. Stek i cirka 1,5 time. Skru opp til 250 °C de siste 10–15 minuttene, til svoren er sprø.', 'Kok potetene. Varm surkål og rødkål i hver sin kjele.', 'Sil kraften fra langpanna og skum av fettet. Jevn den med mel rørt ut i litt vann, og kok sausen i 5 minutter. Server med tyttebær.'],
  },
  {
    id: 'pinnekjott', name: 'Pinnekjøtt med kålrotstappe', cat: 'lam', time: 210, tags: ['helg', 'glutenfri'],
    ing: [['pinnekjott', 2, 'kg'], ['kalrot', 1, 'kg'], ['gulrot', 2, 'stk'], ['poteter', 1, 'kg'], ['smor', 2, 'ss'], ['melk', 1, 'dl'], ['vann', null, '', 'til damping'], ['krydder', null, '', 'muskat'], ['pepper', null, '']],
    steps: ['Legg kjøttet i kaldt vann i cirka 30 timer. Bytt vannet et par ganger.', 'Legg bjørkepinner eller en rist i bunnen av en stor kjele. Hell i vann til like under pinnene.', 'Legg kjøttet oppå og legg på lokk. Damp i cirka 3 timer, og fyll på vann underveis.', 'Skrell kålrot og gulrøtter. Del dem i biter og kok i 20–25 minutter, til de er møre.', 'Mos grønnsakene med smør og melk. Smak til med muskat og pepper.', 'Kok potetene. Server kjøttet med kålrotstappe, poteter og kraften fra kjelen.'],
  },
  {
    id: 'kalkunbryst', name: 'Kalkunbryst med rosenkål og tyttebær', cat: 'kylling', time: 120, tags: ['helg'],
    ing: [['kalkunbryst', 1.5, 'kg'], ['poteter', 1, 'kg'], ['rosenkal', 400, 'g'], ['tyttebaer', 1, 'dl'], ['flote', 3, 'dl', 'til sausen'], ['buljong', 1, 'terning', 'kyllingbuljong'], ['vann', 2, 'dl'], ['mel', 2, 'ss'], ['smor', 3, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Tin kalkunbrystet i kjøleskapet i et døgn. Sett ovnen på 160 °C.', 'Gni kjøttet med 2 ss smør, salt og pepper. Legg det i en ildfast form og hell i vannet.', 'Stek i cirka 1,5 time, til kjernetemperaturen er 70 °C. La kjøttet hvile under folie i 15 minutter.', 'Kok potetene. Del rosenkålen i to og stek den i resten av smøret i 5–6 minutter.', 'Sil kraften fra formen over i en kjele. Rør inn fløte og buljong, jevn med mel rørt ut i litt vann og kok i 5 minutter.', 'Skjær kjøttet i skiver. Server med saus, poteter, rosenkål og tyttebær.'],
  },
  {
    id: 'medisterkaker-rodkal', name: 'Medisterkaker med rødkål og poteter', cat: 'svin', time: 35, tags: ['barn'],
    ing: [['medisterkaker', 800, 'g'], ['rodkal', 450, 'g'], ['poteter', 1, 'kg'], ['smor', 1, 'ss'], ['mel', 2, 'ss'], ['buljong', 1, 'terning'], ['vann', 4, 'dl'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Kok potetene.', 'Stek medisterkakene i smør på middels varme i 8–10 minutter. Snu dem underveis.', 'Ta kakene ut av panna. Strø mel i stekefettet og rør til det blir brunt.', 'Spe med vann og buljong. Kok sausen i 5 minutter og smak til med salt og pepper.', 'Legg kakene tilbake i sausen. Varm rødkålen og server alt sammen.'],
  },
  {
    id: 'lutefisk', name: 'Lutefisk med bacon, ertestuing og mandelpoteter', cat: 'fisk', time: 60, tags: [],
    ing: [['lutefisk', 1.6, 'kg'], ['mandelpoteter', 1, 'kg'], ['bacon', 250, 'g', 'i terninger'], ['erter', 400, 'g', 'frosne'], ['smor', 2, 'ss'], ['salt', 1, 'ss'], ['pepper', null, '']],
    steps: ['Sett ovnen på 200 °C.', 'Legg fisken i en ildfast form med skinnsiden ned. Strø over salt og dekk formen med folie.', 'Stek i 40–50 minutter, til fisken er gjennomvarm.', 'Kok potetene med skallet.', 'Stek baconet sprøtt i en panne.', 'Kok ertene i 3 minutter. Mos dem grovt med smør og smak til med salt og pepper. Server alt sammen.'],
  },
  {
    id: 'kveite-sandefjordsmor', name: 'Stekt kveite med sandefjordsmør og mandelpoteter', cat: 'fisk', time: 30, tags: ['glutenfri'],
    ing: [['kveite', 700, 'g', 'i skiver'], ['mandelpoteter', 1, 'kg'], ['gulrot', 4, 'stk'], ['flote', 2, 'dl'], ['smor', 150, 'g'], ['sitron', 0.5, 'stk'], ['krydder', null, '', 'hakket gressløk'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Kok poteter og gulrøtter.', 'Krydre fiskeskivene med salt og pepper.', 'Stek fisken i litt av smøret på middels varme, 4–5 minutter på hver side.', 'Kok opp fløten og la den koke inn til halvparten.', 'Skru ned varmen. Pisk inn resten av smøret i terninger, litt om gangen. Sausen må ikke koke.', 'Smak til med sitron, salt og gressløk. Server fisken med sausen, poteter og gulrøtter.'],
  },
  {
    id: 'svinefilet-kalrot', name: 'Ovnsbakt svinefilet med kålrot og gulrot', cat: 'svin', time: 50, tags: ['glutenfri', 'laktosefri'],
    ing: [['svinefilet', 600, 'g'], ['kalrot', 500, 'g'], ['gulrot', 4, 'stk'], ['poteter', 600, 'g'], ['rodlok', 2, 'stk'], ['olivenolje', 3, 'ss'], ['krydder', 1, 'ts', 'timian'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 220 °C.', 'Skjær kålrot, gulrøtter og poteter i terninger. Del løken i båter.', 'Vend grønnsakene i olje, timian og salt. Stek dem i en langpanne i 20 minutter.', 'Brun kjøttet raskt i en varm panne. Krydre med salt og pepper.', 'Legg kjøttet oppå grønnsakene og stek i 15–20 minutter, til kjernetemperaturen er 65 °C.', 'La kjøttet hvile i 5 minutter. Skjær det i skiver og server med grønnsakene.'],
  },
  {
    id: 'orret-ovn-brokkoli', name: 'Ovnsbakt ørret med brokkoli og sitronsmør', cat: 'fisk', time: 30, tags: ['barn', 'glutenfri'],
    ing: [['orret', 600, 'g'], ['poteter', 800, 'g'], ['brokkoli', 400, 'g'], ['sitron', 1, 'stk'], ['smor', 50, 'g'], ['krydder', null, '', 'fersk dill'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 200 °C. Kok potetene.', 'Legg fisken i en smurt ildfast form. Krydre med salt og pepper.', 'Legg sitronskiver over fisken og stek i 12–15 minutter.', 'Del brokkolien i buketter og kok den i 4 minutter.', 'Smelt smøret og rør inn revet sitronskall og hakket dill.', 'Server fisken med poteter, brokkoli og sitronsmør.'],
  },
  {
    id: 'andebryst-rosenkal', name: 'Andebryst med rosenkål, poteter og tyttebærsaus', cat: 'kylling', time: 45, tags: ['glutenfri', 'laktosefri'],
    ing: [['andebryst', 600, 'g'], ['poteter', 800, 'g'], ['rosenkal', 400, 'g'], ['tyttebaer', 1, 'dl'], ['buljong', 1, 'terning', 'kyllingbuljong'], ['vann', 2, 'dl'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Tin kjøttet i kjøleskapet over natten. Sett ovnen på 180 °C og kok potetene.', 'Skjær et rutemønster i fettet med en skarp kniv. Krydre med salt og pepper.', 'Legg brystene med fettsiden ned i en kald panne. Stek på middels varme i 8–10 minutter, til fettet er sprøtt.', 'Snu dem og stek i 1 minutt. Legg dem i en ildfast form og stek i ovnen i 6–8 minutter, til kjernetemperaturen er 57 °C.', 'Del rosenkålen i to og stek den i 2 ss av andefettet i 5–6 minutter.', 'Hell av resten av fettet. Kok vann, buljong og tyttebær i panna i 5 minutter. Skjær kjøttet i skiver og server med saus, rosenkål og poteter.'],
  },
  {
    id: 'juleskinke-ovn', name: 'Ovnsbakt juleskinke med sennep og rotgrønnsaker', cat: 'svin', time: 120, tags: ['helg', 'laktosefri'],
    ing: [['juleskinke', 1.2, 'kg', 'røkt eller kokt'], ['poteter', 800, 'g'], ['rotgronnsaker', 800, 'g'], ['sennep', 3, 'ss', 'grov'], ['sukker', 2, 'ss', 'brunt'], ['vann', 2, 'dl'], ['olje', 2, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 175 °C. Skjær av svoren, men la fettlaget være igjen.', 'Legg skinka i en langpanne med vannet og stek i 45 minutter.', 'Bland sennep og sukker, og smør det over skinka.', 'Del poteter og rotgrønnsaker i biter. Vend dem i olje og salt, og legg dem rundt skinka.', 'Stek i 40–45 minutter til, til kjernetemperaturen i skinka er 70 °C.', 'La skinka hvile i 10 minutter. Skjær den i skiver og server med grønnsakene.'],
  },
  {
    id: 'kalruletter', name: 'Kålruletter med medisterdeig', cat: 'svin', time: 60, tags: ['barn'],
    ing: [['medisterdeig', 600, 'g'], ['kal', 1, 'stk', 'hodekål'], ['poteter', 1, 'kg'], ['smor', 2, 'ss'], ['mel', 2, 'ss'], ['buljong', 1, 'terning'], ['vann', 4, 'dl'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Skjær ut stilken og legg kålhodet i kokende saltet vann. Løsne bladene etter hvert som de blir myke.', 'Skjær bort den tykke midtnerven på 12 store blader.', 'Legg en god spiseskje deig på hvert blad. Brett inn sidene og rull sammen.', 'Brun rulettene i smør i en vid kjele, med skjøten ned. Hell over vann og buljong, og la dem trekke under lokk i 25 minutter.', 'Kok potetene.', 'Løft ut rulettene. Jevn kraften med mel rørt ut i litt kaldt vann, og kok sausen i 5 minutter. Server med poteter.'],
  },
  {
    id: 'kalkun-soppsaus', name: 'Kalkunfilet i soppsaus med ris', cat: 'kylling', time: 30, tags: ['barn', 'glutenfri'],
    ing: [['kalkunbryst', 600, 'g', 'kalkunfilet'], ['champignon', 250, 'g'], ['lok', 1, 'stk'], ['flote', 3, 'dl'], ['buljong', 1, 'terning', 'kyllingbuljong'], ['ris', 4, 'dl'], ['olje', 1, 'ss'], ['krydder', 1, 'ts', 'timian'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Kok risen.', 'Skjær kjøttet i skiver på 1 cm. Krydre med salt og pepper.', 'Brun kjøttet i olje og legg det på et fat.', 'Stek skivet sopp og hakket løk i samme panne i 5 minutter.', 'Hell i fløte, buljong og timian. Kok i 3 minutter.', 'Legg kjøttet tilbake og la det trekke i 5 minutter, til det er gjennomstekt. Server med ris.'],
  },
  {
    id: 'brun-lapskaus', name: 'Brun lapskaus med storfekjøtt', cat: 'storfe', time: 105, tags: ['barn', 'glutenfri', 'laktosefri'],
    ing: [['grytekjott', 600, 'g'], ['poteter', 1, 'kg'], ['rotgronnsaker', 600, 'g'], ['lok', 1, 'stk'], ['buljong', 2, 'terninger', 'storfebuljong'], ['vann', 1, 'l'], ['olje', 2, 'ss'], ['krydder', 2, 'stk', 'laurbærblad'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Skjær kjøttet i terninger og hakk løken.', 'Brun kjøttet godt i olje i en stor kjele, litt om gangen.', 'Tilsett løk, vann, buljong og laurbærblad. Småkok under lokk i 1 time.', 'Skrell poteter og rotgrønnsaker og skjær dem i terninger.', 'Ha grønnsakene i kjelen og kok i 30 minutter. Rør godt, slik at noen av potetene moses og gjør lapskausen tykk.', 'Smak til med salt og pepper, og server.'],
  },
  {
    id: 'scampi-pasta', name: 'Spaghetti med scampi, hvitløk og chili', cat: 'fisk', time: 20, tags: ['laktosefri'],
    ing: [['scampi', 400, 'g'], ['pasta', 400, 'g', 'spaghetti'], ['tomater', 250, 'g', 'cherrytomater'], ['hvitlok', 4, 'fedd'], ['chili', 1, 'stk'], ['sitron', 1, 'stk'], ['olivenolje', 4, 'ss'], ['krydder', null, '', 'fersk persille'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Tin scampien i kaldt vann og tørk den godt. Kok pastaen.', 'Hakk hvitløk og chili. Del tomatene i to.', 'Stek scampien i halvparten av oljen i 2 minutter. Legg den til side.', 'Stek hvitløk, chili og tomater i resten av oljen i 2 minutter.', 'Vend inn pasta, scampi, litt pastavann og revet sitronskall. Smak til med sitronsaft, salt og persille.'],
  },
  {
    id: 'kveite-blomkalpure', name: 'Ovnsbakt kveite med blomkålpuré og brunet smør', cat: 'fisk', time: 35, tags: ['glutenfri'],
    ing: [['kveite', 700, 'g', 'i skiver'], ['blomkal', 1, 'stk'], ['poteter', 600, 'g'], ['flote', 1, 'dl'], ['smor', 100, 'g'], ['sitron', 0.5, 'stk'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 200 °C. Kok potetene.', 'Del blomkålen i buketter og kok den i lettsaltet vann i 10 minutter, til den er helt myk.', 'Hell av vannet. Kjør blomkålen jevn med fløte og 2 ss smør, og smak til med salt.', 'Legg fisken i en smurt ildfast form. Krydre med salt og pepper og stek i 12–15 minutter.', 'Smelt resten av smøret i en kjele og kok til det blir nøttebrunt. Press i litt sitron.', 'Server fisken på blomkålpuré med poteter og brunet smør over.'],
  },
  {
    id: 'hamburgerplate', name: 'Hamburgerplate med stekt løk, brun saus og poteter', cat: 'storfe', time: 35, tags: ['barn'],
    ing: [['burgere', 8, 'stk'], ['lok', 3, 'stk'], ['poteter', 1, 'kg'], ['erter', 300, 'g', 'frosne'], ['smor', 2, 'ss'], ['mel', 2, 'ss'], ['buljong', 1, 'terning'], ['vann', 4, 'dl'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Kok potetene.', 'Skjær løken i skiver og stek den myk og gyllen i halvparten av smøret. Legg den til side.', 'Stek burgerne i resten av smøret, 3–4 minutter på hver side.', 'Ta ut burgerne. Strø mel i panna og rør til det blir brunt.', 'Spe med vann og buljong og kok sausen i 5 minutter. Smak til med salt og pepper.', 'Kok ertene i 3 minutter. Server burgerne med løk, saus, poteter og erter.'],
  },
  {
    id: 'helstekt-kalkun', name: 'Helstekt kalkun med rosenkål og fløtesaus', cat: 'kylling', time: 210, tags: ['helg'],
    ing: [['helkalkun', 4, 'kg', 'gir rester'], ['poteter', 1, 'kg'], ['rosenkal', 400, 'g'], ['tyttebaer', 1, 'dl', 'til servering'], ['smor', 50, 'g'], ['flote', 2, 'dl'], ['mel', 3, 'ss'], ['vann', 5, 'dl'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Tin kalkunen i kjøleskapet i 2–3 døgn. Sett ovnen på 160 °C.', 'Gni kalkunen med smør, salt og pepper. Legg den i en langpanne med brystet opp og hell vannet i panna.', 'Stek i cirka 40 minutter per kilo, til kjernetemperaturen i brystet er 70 °C. Øs med kraften underveis.', 'La kalkunen hvile under folie i 20 minutter. Kok potetene og rosenkålen imens.', 'Sil kraften over i en kjele. Rør mel ut i fløten og visp det inn i kraften. Kok sausen i 5 minutter og smak til med salt og pepper.', 'Skjær kalkunen i skiver og server med saus, poteter, rosenkål og tyttebær.'],
  },
  {
    id: 'helstekt-and', name: 'Helstekt and med rødkål og poteter', cat: 'kylling', time: 200, tags: ['helg', 'laktosefri'],
    ing: [['helland', 2.5, 'kg'], ['rodkal', 450, 'g'], ['poteter', 1, 'kg'], ['tyttebaer', 1, 'dl'], ['mel', 2, 'ss'], ['vann', 5, 'dl'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Tin anda i kjøleskapet i 2 døgn. Sett ovnen på 150 °C.', 'Prikk skinnet med en gaffel. Gni salt og pepper inn i anda, både inni og utenpå.', 'Legg anda på en rist over en langpanne med vannet. Stek i 2,5–3 timer, til kjernetemperaturen i låret er 75 °C.', 'Skru ovnen opp til 220 °C de siste 10 minuttene, så skinnet blir sprøtt. Kok potetene og varm rødkålen.', 'Sil kraften og skum av fettet. Kok opp kraften med tyttebær og jevn med mel rørt ut i litt kaldt vann.', 'Del anda i stykker og server med saus, rødkål og poteter.'],
  },
  {
    id: 'blaskjell-flotesaus', name: 'Blåskjell i fløtesaus med hvitløk og brød', cat: 'fisk', time: 25, tags: [],
    ing: [['blaskjell', 2, 'kg'], ['lok', 1, 'stk'], ['hvitlok', 3, 'fedd'], ['flote', 3, 'dl'], ['smor', 2, 'ss'], ['brod', 1, 'stk', 'til servering'], ['krydder', null, '', 'fersk persille'], ['pepper', null, '']],
    steps: ['Skyll skjellene i kaldt vann. Kast skjell som er knust eller ikke lukker seg når du banker på dem.', 'Hakk løk og hvitløk. Stek dem myke i smør i en stor kjele.', 'Hell i fløten og kok opp.', 'Ha i skjellene og legg på lokket. Kok i 5 minutter og rist kjelen et par ganger.', 'Kast skjell som ikke har åpnet seg. Strø over persille og pepper, og server med brød.'],
  },
  {
    id: 'biff-bearnaise', name: 'Biff med bearnaise, potetbåter og brokkoli', cat: 'storfe', time: 50, tags: ['fredag'],
    ing: [['biff', 700, 'g'], ['poteter', 1, 'kg'], ['brokkoli', 400, 'g'], ['bearnaise', 1, 'pk'], ['olivenolje', 2, 'ss'], ['smor', 1, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Ta kjøttet ut av kjøleskapet en time før steking. Sett ovnen på 220 °C.', 'Del potetene i båter. Vend dem i olje og salt, og stek dem i ovnen i 35–40 minutter.', 'Krydre kjøttet med salt og pepper. Stek det i smør på høy varme, 2–3 minutter på hver side, til kjernetemperaturen er 55 °C.', 'La kjøttet hvile under folie i 5 minutter.', 'Lag sausen etter anvisningen på pakken. Kok brokkolien i 4 minutter.', 'Skjær kjøttet i skiver og server med potetbåter, brokkoli og bearnaise.'],
  },
  {
    id: 'hons-i-karri', name: 'Høns i karri med ris', cat: 'kylling', time: 90, tags: ['barn'],
    ing: [['helkylling', 1, 'stk'], ['lok', 1, 'stk'], ['gulrot', 2, 'stk'], ['ris', 4, 'dl'], ['smor', 3, 'ss'], ['mel', 3, 'ss'], ['krydder', 1, 'ss', 'karri'], ['flote', 1, 'dl'], ['vann', 2, 'l'], ['salt', null, '']],
    steps: ['Legg kyllingen i en stor kjele med løk, gulrot og 2 ts salt. Dekk med vann.', 'Småkok under lokk i 1 time, til kjøttet løsner fra beina.', 'Løft ut kyllingen og sil kraften. Kok risen.', 'Smelt smøret og rør inn karri og mel. Spe med 6 dl kraft, litt om gangen. Rør inn fløten og kok sausen i 5 minutter.', 'Plukk kjøttet fra beina og ha det i sausen. Smak til med salt og server med ris.'],
  },
  {
    id: 'tynnribbe-ovn', name: 'Ovnsbakt tynnribbe med kålrot, gulrot og poteter', cat: 'svin', time: 90, tags: ['helg', 'glutenfri', 'laktosefri'],
    ing: [['ribbe', 1.6, 'kg', 'tynnribbe'], ['kalrot', 500, 'g'], ['gulrot', 4, 'stk'], ['poteter', 800, 'g'], ['olje', 1, 'ss'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Sett ovnen på 200 °C.', 'Gni salt og pepper godt inn i ribba. Legg den i en langpanne med svoren opp og stek i 30 minutter.', 'Skjær kålrot, gulrøtter og poteter i biter. Vend dem i olje og salt.', 'Legg grønnsakene rundt ribba og stek i 40 minutter til.', 'Skru ovnen opp til 230 °C de siste 10 minuttene, så svoren blir sprø.', 'La ribba hvile i 10 minutter. Skjær den i stykker og server med grønnsakene.'],
  },
  {
    id: 'viltgryte', name: 'Viltgryte med sopp og tyttebær', cat: 'storfe', time: 100, tags: ['helg', 'glutenfri'],
    ing: [['hjort', 600, 'g', 'reinsdyr- eller hjortestek'], ['champignon', 250, 'g'], ['lok', 1, 'stk'], ['gulrot', 2, 'stk'], ['flote', 3, 'dl'], ['tyttebaer', 2, 'ss'], ['buljong', 1, 'terning', 'viltbuljong'], ['vann', 3, 'dl'], ['poteter', 1, 'kg'], ['smor', 2, 'ss'], ['krydder', 6, 'stk', 'knuste einebær'], ['salt', null, ''], ['pepper', null, '']],
    steps: ['Skjær kjøttet i terninger.', 'Brun kjøttet i smør i en gryte, litt om gangen.', 'Tilsett hakket løk, gulrot i skiver og sopp. Stek i 3 minutter.', 'Hell i vann, buljong og einebær. Småkok under lokk i 1 time, til kjøttet er mørt. Kok potetene imens.', 'Rør inn fløte og tyttebær. Kok uten lokk i 10 minutter, til sausen tykner litt.', 'Smak til med salt og pepper, og server med poteter.'],
  },
];
