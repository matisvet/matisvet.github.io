// Každá položka odkazuje na původní zadání a obtížnost v katalogu.
export const lessons = {
'U-003': {
 goal:'Známe velikost jedné části pravého úhlu. Měří 66°. Hledáme velikost druhé části, kterou v zadání označuje řecké písmeno α (alfa).',
 idea:'Představ si roh papíru. Když z jeho vrcholu nakreslíš čáru dovnitř rohu, rozdělíš ho na dvě části. Čára nic nepřidá ani neubere. Obě části proto musí dohromady vyplnit celý roh.',
 caption:'Od vodorovného ramene k šikmému je 66°. Zeleně je vyznačen zbytek až ke svislému rameni.',
 steps:[
 ['Urči velikost celého rohu','Pravý úhel je čtvrtina celé otočky. Celá otočka má 360°, takže ji rozdělíme na čtyři stejné části.','360° : 4 = 90°'],
 ['Odečti známou část','Dohromady mají oba úhly 90°. Když z celku odebereš modrých 66°, zbude právě hledaný úhel.','66° + α = 90°','α = 90° − 66° = 24°'],
 ['Slož roh zase dohromady','Přičti vypočtený úhel k tomu ze zadání. Vyšel celý pravý úhel, takže žádná část nechybí.','66° + 24° = 90°']
 ],
 result:'α = 24°', answer:'Druhá část pravého úhlu měří 24°.',
 rule:'Když znáš celek a jednu ze dvou částí, druhou získáš odečtením. U pravého úhlu je celkem vždy 90°.'
},
'U-023': {
 goal:'Sečteme dvě velikosti úhlů. Značka ° znamená stupeň, jedna čárka ′ úhlovou minutu a dvě čárky ″ úhlovou vteřinu.',
 idea:'Je to podobné jako u hodin. Drobnější jednotky můžeš seskupovat do větších. Tady měříme úhel a platí, že 60 vteřin tvoří jednu minutu a 60 minut jeden stupeň. Začneme u nejmenších jednotek, abychom mohli celé skupiny přidat k větším.',
 caption:'Ze součtu 62 minut můžeme směnit 60 minut za jeden stupeň. Poslední dvě minuty zůstanou.',
 steps:[
 ['Sečti vteřiny','V obou úhlech najdi čísla se dvěma čárkami. Součet je menší než 60, takže z něj ještě nevznikne celá minuta.','12″ + 35″ = 47″'],
 ['Sečti minuty','Teď patří k sobě čísla s jednou čárkou. Součet přesáhne 60 minut, takže z něj oddělíme jeden celý stupeň.','14′ + 48′ = 62′','62′ = 60′ + 2′ = 1° 2′'],
 ['Přidej získaný stupeň','V zadání je 32 stupňů a 7 stupňů. K jejich součtu připočti ještě jeden stupeň z minut.','32° + 7° = 39°','39° + 1° = 40°'],
 ['Zapiš všechny části','Za stupně napiš už jen zbývající dvě minuty a všech 47 vteřin. Minut i vteřin je méně než 60.','40° + 2′ + 47″ = 40° 2′ 47″']
 ],
 result:'40° 2′ 47″',answer:'',rule:'Sčítej stejné jednotky spolu. Každých 60″ převeď na 1′ a každých 60′ na 1°. Přenesenou část započítej jen jednou.'
},
'U-002': {
 goal:'Hledáme vnitřní úhel γ (gama). Úhel α (alfa) známe přesně. Zápis β = 2γ říká, že úhel β (beta) je stejně velký jako dva úhly γ dohromady.',
 idea:'Představ si, že odstřihneš všechny tři rohy papírového trojúhelníku a přiložíš je vedle sebe vrcholy do jednoho bodu. Vytvoří přímý úhel, tedy 180°. Když dáš stranou známý roh α, zbude prostor pro dva díly patřící úhlu β a jeden díl pro γ.',
 caption:'Pruh představuje všech 180°. Po odebrání α zbývají tři stejně velké díly. Hledáme jediný zelený díl.',
 steps:[
 ['Spočítej stejné díly','Písmena označují velikosti úhlů. Místo β napíšeme dva díly γ. Spolu s posledním úhlem γ jsou to tři díly.','α + β + γ = 180°','α + 2γ + γ = 180°','3γ = 180° − α'],
 ['Připrav si minuty a vteřiny','Od 180° chceme odečíst také 49 úhlových minut (′) a 36 úhlových vteřin (″). Jeden stupeň proto rozměníme na 60 minut a jednu z nich na 60 vteřin. Pořád máme stejný úhel.','180° = 179° 60′ 0″','179° 60′ 0″ = 179° 59′ 60″'],
 ['Odečti známý úhel α','Od každé jednotky odečti odpovídající část ze zadání. Získáš velikost všech tří dílů dohromady.','60″ − 36″ = 24″','59′ − 49′ = 10′','179° − 8° = 171°','3γ = 171° 10′ 24″'],
 ['Rozděl stupně a minuty','Dělíme třemi, protože hledáme jeden ze tří stejných dílů. Každý dostane 57 stupňů a 3 minuty. Z deseti minut tak rozdáme devět. Jednu zbývající ještě potřebujeme rozdělit.','171° : 3 = 57°','3 × 3′ = 9′','10′ − 9′ = 1′'],
 ['Rozděl i poslední minutu','Zbylou minutu převeď na 60 vteřin. Přidej k nim 24 vteřin z odčítání a teprve potom rozděl všechny vteřiny mezi tři díly.','1′ = 60″','60″ + 24″ = 84″','84″ : 3 = 28″','γ = 57° 3′ 28″'],
 ['Ověř všechny tři úhly','Úhel β má být dvojnásobek γ. Přičti k němu γ a nakonec α. Z 84 vteřin při prvním sčítání udělej 1 minutu a 24 vteřin. Při posledním součtu vznikne 60 vteřin, tedy minuta navíc. S ostatními 59 minutami dá celý stupeň.','β = 2 × 57° 3′ 28″','β = 114° 6′ 56″','β + γ = 171° 9′ 84″','171° 9′ 84″ = 171° 10′ 24″','β + γ + α = 179° 59′ 60″','179° 59′ 60″ = 180°']
 ],
 result:'γ = 57° 3′ 28″',answer:'Hledaný úhel měří 57 stupňů, 3 minuty a 28 vteřin.',
 rule:'Nejdřív odečti známý úhel. Zbytek rozděl podle počtu stejných dílů. Když dělení nevychází přesně, převeď zbytek na menší jednotky.'
},
'P-005': {
 goal:'Balení rýže váží 0,75 kilogramu. Chceme zjistit, kolik gramů by ukázala váha, kdybychom na ní přepnuli jednotky.',
 idea:'Jeden kilogram obsahuje 1 000 gramů. Gram je menší jednotka, takže na popsání stejné hmotnosti potřebujeme větší číslo. Zkusíme si celé kilo rozdělit na čtvrtiny.',
 caption:'Čtyři stejné díly tvoří kilogram. Rýže v balení váží tolik jako tři vybarvené díly.',
 steps:[
 ['Zjisti, kolik váží čtvrtina','Celé kilo má 1 000 g. Když ho rozdělíš rovnoměrně do čtyř misek, v každé bude čtvrt kilogramu.','1 kg = 1 000 g','1 kg : 4 = 0,25 kg','1 000 g : 4 = 250 g'],
 ['Spočítej, kolik dílů potřebuješ','Tři čtvrtiny kilogramu dají přesně hmotnost ze zadání. Každá miska obsahuje 250 g rýže. Vynásobíme tedy 250 třemi.','0,25 kg × 3 = 0,75 kg','250 g × 3 = 750 g'],
 ['Vyzkoušej přímý převod','Každý kilogram odpovídá tisíci gramům. Stačí tedy vzít počet kilogramů a vynásobit ho tisícem. Vyjde stejný počet gramů jako při počítání s miskami.','0,75 × 1 000 = 750','0,75 kg = 750 g']
 ],
 result:'750 g',answer:'Balení rýže váží 750 gramů.',rule:'Z kilogramů na gramy násob číslo tisícem. Z gramů na kilogramy ho tisícem vyděl. Hmotnost se při převodu nemění.'
},
'P-009': {
 goal:'Máme dvě plochy. První má 9 arů (a), druhá 60 metrů čtverečních (m²). Chceme vědět, kolik metrů čtverečních mají dohromady.',
 idea:'Představ si, že obě plochy pokryješ čtvercovými dlaždicemi o straně jeden metr. Každá zakryje právě 1 m². Jeden ar je mnohem větší než jedna dlaždice, proto se nejdřív podíváme, kolik dlaždic se do něj vejde.',
 caption:'Čtverec o straně 10 m má obsah jeden ar. V každé z deseti řad je deset čtverečků o obsahu 1 m².',
 steps:[
 ['Představ si jeden ar','Jeden ar je podle definice obsah čtverce o straně 10 m. Obsah S udává, kolik místa plocha zabírá. Počet čtverečků v řadě vynásobíme počtem řad.','S = délka × šířka','S = 10 m × 10 m = 100 m²','1 a = 100 m²'],
 ['Převeď všech devět arů','Každý z devíti arů obsahuje 100 metrů čtverečních. Máme tedy devět stejných skupin po stovce.','9 a = 9 × 100 m² = 900 m²'],
 ['Přidej druhou plochu','Druhá plocha už je v metrech čtverečních. Teď počítáme stejně velké dlaždice, takže oba počty můžeme sečíst.','900 m² + 60 m² = 960 m²'],
 ['Porovnej součet s deseti ary','Přidali jsme méně než jeden ar. Výsledek proto musí ležet mezi devíti a deseti ary.','10 a = 1 000 m²','900 m² < 960 m² < 1 000 m²']
 ],
 result:'960 m²',answer:'Obě plochy mají dohromady 960 metrů čtverečních.',rule:'Před sčítáním ploch je převeď na stejnou jednotku. Při výpočtu obsahu obdélníku počítáš čtverečky ve dvou směrech.'
},
'P-001': {
 goal:'Celý objem je 28 dm³. Z něj chceme jen 15 %. Výsledek máme vyjádřit v centimetrech krychlových (cm³).',
 idea:'Představ si vodu v nádobě. Nejdřív zjistíme, kolik malých krychliček o hraně 1 cm by zaplnilo stejný prostor. Pak tento objem rozdělíme na sto stejných částí. Procento znamená jednu setinu celku.',
 caption:'Celá mřížka představuje 28 dm³. První řada má 10 políček, v druhé je vybarvených dalších 5. Dohromady vybíráme 15 ze 100.',
 steps:[
 ['Zjisti, kolik cm³ je v jednom dm³','Jeden decimetr měří 10 cm. Do řady podél hrany krychle se tedy vejde 10 malých krychliček. Deset takových řad vytvoří jednu vrstvu a deset vrstev vyplní celou krychli.','1 dm = 10 cm','10 × 10 = 100','100 × 10 = 1 000','1 dm³ = 1 000 cm³'],
 ['Převeď celý objem','Máme 28 takových velkých krychlí. Každá obsahuje tisíc malých, proto počet velkých krychlí vynásobíme tisícem.','28 dm³ = 28 × 1 000 cm³','28 dm³ = 28 000 cm³'],
 ['Najdi hodnotu jednoho políčka','Celá mřížka má 100 stejně velkých políček. Abychom zjistili, kolik připadá na jedno z nich, vydělíme celý objem stem.','100 % … 28 000 cm³','28 000 cm³ : 100 = 280 cm³'],
 ['Vezmi patnáct políček','Každé vybarvené políčko představuje 280 cm³. Nejdřív spočítáme celou řadu deseti, pak dalších pět. Obě části sečteme.','10 × 280 cm³ = 2 800 cm³','5 × 280 cm³ = 1 400 cm³','2 800 + 1 400 = 4 200','15 % … 4 200 cm³'],
 ['Zkontroluj výsledek v dm³','Při převodu zpět dělíme tisícem. Deset procent je desetina z 28 dm³ a pět procent je polovina této desetiny. Získáme stejný objem jako z mřížky.','4 200 : 1 000 = 4,2','4 200 cm³ = 4,2 dm³','28 dm³ : 10 = 2,8 dm³','2,8 dm³ : 2 = 1,4 dm³','2,8 dm³ + 1,4 dm³ = 4,2 dm³']
 ],
 result:'4 200 cm³',answer:'Patnáct procent z 28 dm³ je 4 200 centimetrů krychlových.',rule:'U objemu počítej délku, šířku i výšku. Proto při převodu z dm³ na cm³ násobíš třikrát deseti. Jedno procento z celku získáš dělením stem.'
}
}
