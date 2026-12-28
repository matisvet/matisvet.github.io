import {notes} from './notes.js?v=85'
const guides={"Čísla a početní postupy":[[6,"Přirozená čísla"],[6,"Desetinná čísla"],[7,"Celá čísla"],[6,"Zaokrouhlování a odhady"],[6,"Písemné počítání"]],"Dělitelnost":[[6,"Dělitelnost"]],"Zlomky":[[6,"Základy zlomků"],[7,"Zlomky"],[7,"Racionální čísla"]],"Procenta":[[7,"Procenta"]],"Mocniny a odmocniny":[[8,"Mocniny"],[8,"Odmocniny"]],"Finanční matematika":[[9,"Finanční matematika"]],"Výrazy":[[8,"Výrazy"]],"Rovnice":[[8,"Rovnice"]],"Soustavy rovnic":[[9,"Soustavy rovnic"]],"Poměry a měřítko":[[7,"Poměry"],[7,"Měřítko mapy a plánu"]],"Úměrnosti a trojčlenka":[[7,"Úměry"]],"Tabulky a diagramy":[[6,"Tabulky a grafy"],[6,"Práce s daty"],[7,"Diagramy a četnosti"]],"Práce s údaji":[[8,"Statistické charakteristiky"],[7,"Diagramy a četnosti"]],"Převody jednotek":[[6,"Převody jednotek"]],"Úhly":[[6,"Úhly"],[7,"Úhly u rovnoběžek"],[6,"Trojúhelníky"]],"Rovinné útvary":[[6,"Trojúhelníky"],[7,"Čtyřúhelníky"],[6,"Obvod a obsah"],[7,"Obsah trojúhelníků a čtyřúhelníků"]],"Konstrukční úlohy":[[6,"Bod, přímka a úsečka"],[8,"Konstrukční úlohy"]],"Shodnost a souměrnost":[[7,"Shodnost"],[6,"Osová souměrnost"],[7,"Středová souměrnost"]],"Tělesa a jejich sítě":[[6,"Krychle a kvádr"],[6,"Povrch a objem krychle a kvádru"],[7,"Hranoly"],[7,"Povrch a objem hranolu"]],"Pythagorova věta":[[8,"Pythagorova věta"]],"Kruh a kružnice":[[8,"Kruh a kružnice"],[8,"Délka kružnice a obsah kruhu"],[8,"Vzájemná poloha kružnic"]],"Podobnost trojúhelníků":[[9,"Podobnost"]],"Válec a jehlan":[[8,"Válec"],[8,"Povrch a objem válce"],[9,"Jehlan, kužel a koule"],[9,"Výpočty s tělesy"]],"Slovní úlohy":[[6,"Slovní úlohy"],[8,"Slovní úlohy o pohybu"],[8,"Slovní úlohy o společné práci"],[9,"Slovní úlohy o směsích"]],"Číselné a obrázkové řady":[[6,"Číselné řady"]],"Logika a kombinatorika":[[9,"Kombinatorika"]],"Prostorová představivost":[[6,"Poloha v rovině a prostoru"],[6,"Krychle a kvádr"]]}
import {unitLesson} from './conversions.js?v=81'
import {massLesson} from './mass.js?v=81'
import {lengthLesson} from './length.js?v=81'
// Pořadí je orientační. ZŠ: https://prohlednout.rvp.cz/zakladni-vzdelavani/vzdelavaci-oblasti/mat/mat
// SŠ: https://edu.gov.cz/wp-content/uploads/2021/09/001_RVP_GYM_uplne_zneni.pdf
// Každá položka je společná pro přehled podle ročníku i podle tématu.
const basic=[
 ['cisla','Číslo a početní operace','±',[
  [6,"Přirozená čísla","Číselná osa|Desítková soustava|Porovnávání čísel|Pořadí početních operací"],
  [6,"Desetinná čísla","Porovnávání|Sčítání a odčítání|Násobení a dělení"],
  [6,"Dělitelnost","Dělitelé a násobky|Znaky dělitelnosti|Prvočísla|Společný dělitel a násobek"],
  [6,"Základy zlomků","Část celku|Čitatel a jmenovatel|Zlomky na číselné ose"],
  [6,"Římské číslice","Znaky a jejich hodnoty|Sčítací a odčítací zápis|Letopočty a převod do desítkové soustavy",true],
  [6,"Zaokrouhlování a odhady","Řády číslic|Zaokrouhlování přirozených a desetinných čísel|Odhad před výpočtem|Kontrola řádu výsledku"],
  [6,"Písemné počítání","Sčítání a odčítání pod sebou|Násobení|Dělení se zbytkem|Zkouška opačnou operací"],
  [7,"Celá čísla","Záporná čísla|Opačná čísla|Počítání se znaménky"],
  [7,"Zlomky","Rozšiřování a krácení|Porovnávání|Smíšená čísla|Počítání se zlomky"],
  [7,"Racionální čísla","Zlomky a desetinný zápis|Porovnávání|Početní operace"],
  [7,"Absolutní hodnota","Vzdálenost od nuly|Opačná čísla|Vzdálenost dvou čísel na ose"],
  [8,"Mocniny","Druhá a třetí mocnina|Pravidla pro počítání s mocninami|Mocniny deseti"],
  [8,"Odmocniny","Druhá odmocnina|Odhad výsledku|Odmocniny na kalkulačce"],
  [8,"Velká a malá čísla","Zápis pomocí mocnin deseti|Vědecký zápis|Porovnání řádů"],
  [9,"Reálná čísla","Iracionální čísla|Číselné obory|Přibližné hodnoty"]
 ]],
 ['mereni','Měření a výpočty','cm',[
  [6,"Převody jednotek","Délka|Hmotnost|Čas|Obsah|Objem|Litry|Rychlost"],
  [6,"Obvod a obsah","Čtverec|Obdélník|Složené obrazce"],
  [6,"Povrch a objem krychle a kvádru","Jednotky povrchu a objemu|Výpočet povrchu|Výpočet objemu"],
  [6,"Odhad a přesnost měření","Volba měřidla a jednotky|Čtení stupnice|Odhad délky, obsahu a objemu|Odchylka měření"],
  [7,"Obsah trojúhelníků a čtyřúhelníků","Základna a výška|Trojúhelník|Rovnoběžník|Lichoběžník"],
  [7,"Povrch a objem hranolu","Podstava|Plášť|Povrch|Objem"],
  [7,"Měřítko mapy a plánu","Význam zápisu 1 : n|Vzdálenost na mapě|Skutečná vzdálenost|Plány místností"],
  [8,"Pythagorova věta","Odvěsny a přepona|Výpočet délky strany|Úhlopříčky"],
  [8,"Délka kružnice a obsah kruhu","Číslo π|Délka kružnice|Obsah kruhu"],
  [8,"Povrch a objem válce","Obsah podstavy|Plášť válce|Objem válce"],
  [8,"Části kruhu","Délka oblouku|Obsah výseče|Mezikruží",true],
  [9,"Výpočty s tělesy","Jehlan|Kužel|Koule|Složená tělesa"]
 ]],
 ['geometrie','Geometrie v rovině a v prostoru','△',[
  [6,"Bod, přímka a úsečka","Vzájemná poloha přímek|Kolmice a rovnoběžky|Osa úsečky"],
  [6,"Úhly","Druhy úhlů|Měření a rýsování|Stupně a minuty|Osa úhlu|Vedlejší a vrcholové úhly"],
  [6,"Trojúhelníky","Druhy trojúhelníků|Vnitřní a vnější úhly|Výšky a těžnice|Konstrukce"],
  [6,"Osová souměrnost","Osa souměrnosti|Obraz bodu|Souměrné útvary"],
  [6,"Krychle a kvádr","Vrcholy, hrany a stěny|Sítě|Pohledy na tělesa"],
  [6,"Poloha v rovině a prostoru","Popis polohy pomocí orientačních bodů|Rovnoběžnost a kolmost|Poloha bodu vůči přímce a rovině|Prostorová představivost"],
  [7,"Shodnost","Shodné útvary|Věty o shodnosti trojúhelníků|Konstrukce"],
  [7,"Středová souměrnost","Střed souměrnosti|Obraz bodu a útvaru"],
  [7,"Čtyřúhelníky","Rovnoběžníky|Lichoběžníky|Vlastnosti a konstrukce"],
  [7,"Hranoly","Druhy hranolů|Sítě hranolů|Rozkládání těles"],
  [7,"Soustava souřadnic","Počátek a souřadnicové osy|Uspořádaná dvojice|Kvadranty|Čtení a zakreslování bodů"],
  [7,"Úhly u rovnoběžek","Příčka|Souhlasné a střídavé úhly|Vnitřní úhly na téže straně příčky"],
  [7,"Mnohoúhelníky","Pravidelné mnohoúhelníky|Úhlopříčky|Rozklad na trojúhelníky|Součet vnitřních úhlů"],
  [8,"Kruh a kružnice","Poloměr a průměr|Tečna a sečna|Thaletova kružnice"],
  [8,"Konstrukční úlohy","Množiny bodů daných vlastností|Rozbor a postup konstrukce|Počet řešení"],
  [8,"Válec","Podstavy a plášť|Síť válce"],
  [8,"Vzájemná poloha kružnic","Vzdálenost středů|Vnější a vnitřní dotyk|Průsečíky|Soustředné kružnice"],
  [9,"Podobnost","Poměr podobnosti|Podobnost trojúhelníků|Zvětšování a zmenšování"],
  [9,"Jehlan, kužel a koule","Vlastnosti těles|Řezy těles|Sítě jehlanu a kužele"],
  [9,"Goniometrie v pravoúhlém trojúhelníku","Sinus, kosinus a tangens|Výpočet strany|Výpočet úhlu|Měření výšek",true]
 ]],
 ['statistika','Statistika a pravděpodobnost','%',[
  [6,"Tabulky a grafy","Sběr údajů|Čtení tabulek|Sloupcový diagram"],
  [6,"Práce s daty","Získávání a třídění údajů|Jednotky a popisky os|Čtení hodnot ze spojnicového grafu"],
  [7,"Diagramy a četnosti","Četnost a relativní četnost|Kruhový diagram|Porovnávání dat"],
  [8,"Statistické charakteristiky","Aritmetický průměr|Medián|Modus"],
  [8,"Interpretace dat","Srovnání datových souborů|Volba grafu|Zavádějící měřítko os"],
  [9,"Kombinatorika","Výpis možností|Stromový diagram|Pravidlo součinu"],
  [9,"Pravděpodobnost","Náhodný pokus|Možné a příznivé výsledky|Výpočet pravděpodobnosti"],
  [9,"Náhodné pokusy","Jistý a nemožný jev|Odhad šance|Opakování pokusu|Porovnání odhadu s výsledkem"]
 ]],
 ['algebra','Algebra','x',[
  [6,"Číselné řady","Pravidelnosti|Doplňování řad|Hledání pravidla"],
  [6,"Slovní úlohy","Výběr údajů|Zápis a náčrt|Volba početní operace|Kontrola odpovědi"],
  [7,"Poměry","Zápis a krácení poměru|Rozdělení celku|Změna v daném poměru|Postupný poměr"],
  [7,"Úměry","Přímá úměrnost|Nepřímá úměrnost|Trojčlenka"],
  [7,"Procenta","Jedno procento|Základ|Procentová část|Počet procent|Slevy a zdražení"],
  [7,"Promile","Promile a tisíciny|Převody procent a promile|Koncentrace a sklon",true],
  [8,"Výrazy","Proměnná|Dosazování|Mnohočleny|Vytýkání|Vzorce pro úpravy výrazů"],
  [8,"Rovnice","Ekvivalentní úpravy|Lineární rovnice|Zkouška|Slovní úlohy"],
  [8,"Vyjádření neznámé ze vzorce","Výběr neznámé|Úprava obou stran vzorce|Dosazení a kontrola jednotek"],
  [8,"Slovní úlohy o pohybu","Pohyb proti sobě|Dohánění|Různé časy odjezdu"],
  [8,"Slovní úlohy o společné práci","Výkon za jednotku času|Sčítání výkonů|Napouštění a vypouštění nádrže"],
  [9,"Nerovnice","Znaky nerovnosti|Lineární nerovnice|Řešení na číselné ose"],
  [9,"Soustavy rovnic","Dosazovací metoda|Sčítací metoda|Slovní úlohy"],
  [9,"Funkce","Závislosti a grafy|Lineární funkce|Přímá a nepřímá úměrnost"],
  [9,"Finanční matematika","Úroky|Spoření|Porovnání nabídek"],
  [9,"Slovní úlohy o směsích","Množství čisté látky|Koncentrace|Směsi různých cen|Sestavení rovnice"],
  [9,"Lomené výrazy","Podmínky smyslu|Krácení a rozšiřování|Společný jmenovatel",true],
  [9,"Grafické řešení rovnic","Průsečík přímek|Řešení soustavy z grafu|Kontrola dosazením"]
 ]]
]
const secondary=[
 ['cisla','Číselné obory a výrazy','√',[
  [1,"Číselné obory","Vztahy mezi číselnými obory|Iracionální čísla|Porovnávání reálných čísel|Odhady a zaokrouhlování"],
  [1,"Množiny a intervaly","Zápis množin|Průnik a sjednocení|Intervaly"],
  [1,"Mocniny a odmocniny","Celočíselný exponent|Racionální exponent|Úpravy odmocnin"],
  [1,"Algebraické výrazy","Proměnné a konstanty|Definiční obor výrazu|Dosazování|Vyjádření neznámé ze vzorce"],
  [1,"Přirozená a celá čísla","Dělitelnost a prvočísla|Největší společný dělitel a nejmenší společný násobek|Opačná čísla|Počítání se znaménky"],
  [1,"Racionální čísla a procenta","Zlomky a desetinné zápisy|Periodická čísla|Poměr a úměra|Trojčlenka|Procentové změny"],
  [1,"Absolutní hodnota","Číselná osa|Vzdálenost dvou bodů|Geometrický význam absolutní hodnoty"],
  [1,"Mnohočleny","Operace s mnohočleny|Rozklady a vytýkání|Druhá a třetí mocnina dvojčlenu"],
  [1,"Lomené výrazy","Definiční obor|Krácení a rozšiřování|Početní operace|Složené zlomky"],
  [1,"Výrazy s odmocninami","Podmínky|Částečné odmocnění|Usměrnění jmenovatele"],
  [4,"Komplexní čísla","Imaginární jednotka|Algebraický tvar|Gaussova rovina",true]
 ]],
 ['algebra','Rovnice a nerovnice','x',[
  [1,"Lineární rovnice","Úpravy rovnic|Rovnice se zlomky|Slovní úlohy"],
  [1,"Lineární nerovnice","Změna směru nerovnosti|Intervaly řešení|Soustavy nerovnic"],
  [1,"Soustavy rovnic","Dosazovací metoda|Sčítací metoda|Grafické řešení"],
  [1,"Rovnice s neznámou ve jmenovateli","Podmínky|Odstranění jmenovatelů|Kontrola přípustnosti řešení"],
  [1,"Rovnice s absolutní hodnotou","Vzdálenost na ose|Rozdělení na intervaly|Grafické řešení"],
  [2,"Kvadratické rovnice","Diskriminant|Rozklad na součin|Vztahy mezi kořeny"],
  [2,"Kvadratické nerovnice","Nulové body|Znaménka na intervalech|Grafické řešení"],
  [2,"Rovnice s odmocninami","Podmínky|Umocnění|Zkouška"],
  [2,"Rovnice s parametrem","Neznámá a parametr|Rozbor zvláštních případů|Počet řešení",true],
  [2,"Nerovnice v součinovém a podílovém tvaru","Nulové body a póly|Tabulka znamének|Zápis řešení"],
  [2,"Soustavy s kvadratickou rovnicí","Dosazovací metoda|Počet průsečíků|Geometrická interpretace"],
  [2,"Ekvivalentní a důsledkové úpravy","Zachování množiny řešení|Umocňování rovnic|Nutnost zkoušky"]
 ]],
 ['funkce','Funkce a jejich grafy','ƒ',[
  [1,"Lineární funkce","Předpis a graf|Směrnice|Průsečíky s osami"],
  [2,"Vlastnosti funkcí","Předpis, tabulka a graf|Definiční obor|Obor hodnot|Monotonie a extrémy|Sudost a lichost|Omezenost a periodicita"],
  [2,"Kvadratická funkce","Parabola|Vrchol|Nulové body"],
  [2,"Mocninné a lomené funkce","Mocninné funkce|Nepřímá úměrnost|Lineární lomená funkce"],
  [2,"Exponenciály a logaritmy","Exponenciální funkce|Logaritmy|Exponenciální a logaritmické rovnice"],
  [2,"Goniometrie","Sinus a kosinus|Tangens a kotangens|Jednotková kružnice|Grafy a perioda|Vztahy mezi funkcemi"],
  [2,"Inverzní funkce","Prostá funkce|Záměna proměnných|Souměrnost grafů|Definiční obor inverzní funkce"],
  [2,"Transformace grafů","Posunutí|Zrcadlení|Změny měřítka|Graf absolutní hodnoty"],
  [2,"Exponenciální rovnice","Převod na stejný základ|Logaritmování|Exponenciální růst a pokles"],
  [2,"Logaritmické rovnice","Podmínky|Pravidla pro logaritmy|Řešení a zkouška"],
  [2,"Stupně a radiány","Orientovaný úhel|Oblouková míra|Převod mezi stupni a radiány"],
  [2,"Goniometrické rovnice","Základní vztahy|Řešení na zadaném intervalu|Periodická řešení"]
 ]],
 ['geometrie','Planimetrie a stereometrie','△',[
  [1,"Planimetrie","Trojúhelníky|Mnohoúhelníky|Kružnice a kruh|Obvody a obsahy"],
  [1,"Trojúhelníky","Shodnost a podobnost|Výšky a těžnice|Kružnice vepsaná a opsaná|Pythagorova věta|Euklidovy věty"],
  [1,"Mnohoúhelníky","Čtyřúhelníky|Pravidelné mnohoúhelníky|Součet úhlů|Obvod a obsah složených útvarů"],
  [1,"Kružnice a kruh","Tečna, sečna a tětiva|Středový a obvodový úhel|Thaletova věta|Oblouk, výseč a úseč"],
  [2,"Shodnost a podobnost","Osová a středová souměrnost|Posunutí a otočení|Stejnolehlost|Konstrukční úlohy"],
  [2,"Trigonometrie","Pravoúhlý trojúhelník|Sinová věta|Kosinová věta"],
  [2,"Konstrukční úlohy","Množiny bodů daných vlastností|Polohové a nepolohové úlohy|Rozbor, konstrukce, důkaz a diskuse"],
  [3,"Stereometrie","Přímky a roviny|Vzdálenosti a odchylky|Řezy těles"],
  [3,"Povrchy a objemy","Hranol a válec|Jehlan a kužel|Koule"],
  [3,"Zobrazení těles","Volné rovnoběžné promítání|Viditelnost hran|Sítě těles"],
  [3,"Komolá tělesa","Komolý jehlan|Komolý kužel|Podobnost při výpočtu rozměrů"]
 ]],
 ['analytika','Analytická geometrie','↗',[
  [3,"Vektory","Souřadnice|Součet a násobení vektoru číslem|Velikost vektoru|Skalární součin"],
  [3,"Přímka v rovině","Parametrické vyjádření|Obecná rovnice|Směrnicový tvar|Vzájemná poloha přímek"],
  [3,"Kuželosečky","Kružnice|Elipsa|Parabola|Hyperbola"],
  [3,"Souřadnice bodů","Kartézská soustava|Vzdálenost bodů|Střed úsečky"],
  [3,"Polohové a metrické úlohy","Průsečík přímek|Rovnoběžnost a kolmost|Odchylka přímek|Vzdálenost bodu od přímky"],
  [3,"Přímka a kuželosečka","Dosazení přímky do rovnice kuželosečky|Počet průsečíků|Tečna"],
  [4,"Analytická geometrie v prostoru","Body a vektory v prostoru|Přímka a rovina|Vzdálenosti a úhly",true]
 ]],
 ['posloupnosti','Posloupnosti a finance','Σ',[
  [3,"Posloupnosti","Obecný člen|Rekurentní zadání|Vlastnosti posloupností"],
  [3,"Aritmetická posloupnost","Diference|Výpočet členu|Součet členů"],
  [3,"Geometrická posloupnost","Kvocient|Výpočet členu|Součet členů"],
  [4,"Finanční matematika","Procenta|Jednoduché a složené úročení|Spoření a úvěry"],
  [4,"Nekonečné řady","Částečné součty|Konvergence a divergence|Součet nekonečné geometrické řady",true]
 ]],
 ['statistika','Kombinatorika, pravděpodobnost a statistika','%',[
  [4,"Kombinatorika","Pravidla součtu a součinu|Permutace|Variace|Kombinace"],
  [4,"Pravděpodobnost","Náhodné jevy|Klasická pravděpodobnost|Sjednocení a průnik jevů|Opačný jev|Nezávislé jevy"],
  [4,"Statistika","Četnosti|Grafy a tabulky|Aritmetický a vážený průměr|Medián a modus|Percentil|Rozptyl a směrodatná odchylka"],
  [4,"Binomická věta","Kombinační čísla|Rozvoj mocniny dvojčlenu|Určení vybraného členu"],
  [4,"Pascalův trojúhelník","Sestavení řádků|Vlastnosti koeficientů|Vztah k binomické větě"],
  [4,"Percentily a kvartily","Uspořádání dat|Význam percentilu|Dolní a horní kvartil|Mezikvartilová odchylka|Krabicový graf"]
 ]]
]

secondary.push(
 ['logika','Logika a důkazy','⇒',[
  [1,'Výroky a jejich negace','Pravdivost výroku|Negace jednoduchého výroku|Kvantifikátory|Negace výroků s kvantifikátory'],
  [1,'Výroková logika','Konjunkce a disjunkce|Implikace a ekvivalence|Pravdivostní tabulky|Nutná a postačující podmínka'],
  [1,'Matematické důkazy','Definice, předpoklad a tvrzení|Přímý důkaz|Nepřímý důkaz|Důkaz sporem|Protipříklad'],
  [3,'Matematická indukce','První krok|Indukční předpoklad|Indukční krok',true]
 ]],
 ['analyza','Matematická analýza','∫',[
  [4,'Limity posloupností','Konvergence|Nevlastní limity|Pravidla pro počítání limit',true],
  [4,'Limity funkcí a spojitost','Limita v bodě|Jednostranné limity|Limita v nekonečnu|Spojitost a asymptoty',true],
  [4,'Derivace','Směrnice tečny|Definice derivace|Pravidla derivování|Derivace složené funkce',true],
  [4,'Průběh funkce','Monotonie|Lokální extrémy|Inflexní body|Optimalizační úlohy',true],
  [4,'Integrály','Primitivní funkce|Neurčitý integrál|Substituce a integrace per partes|Určitý integrál|Obsah plochy',true]
 ]]
)
// Přehled pro základní didaktický test má užší rozsah než školní učivo.
// https://maturita.cermat.gov.cz/files/files/katalog-pozadavku/MA_Katalog_pozadavku_MZ_1718.pdf
const exam=[
 ['Číselné obory','Přirozená a celá čísla|Racionální čísla a procenta|Číselné obory|Absolutní hodnota|Množiny a intervaly|Mocniny a odmocniny'],
 ['Algebraické výrazy','Algebraické výrazy|Mnohočleny|Lomené výrazy|Výrazy s odmocninami'],
 ['Rovnice a nerovnice','Lineární rovnice|Soustavy rovnic|Rovnice s neznámou ve jmenovateli|Kvadratické rovnice|Lineární nerovnice'],
 ['Funkce','Vlastnosti funkcí|Lineární funkce|Mocninné a lomené funkce|Kvadratická funkce|Exponenciály a logaritmy|Exponenciální rovnice|Logaritmické rovnice|Stupně a radiány|Goniometrie'],
 ['Posloupnosti a finanční matematika','Posloupnosti|Aritmetická posloupnost|Geometrická posloupnost|Finanční matematika'],
 ['Planimetrie','Planimetrie|Trojúhelníky|Mnohoúhelníky|Kružnice a kruh|Shodnost a podobnost|Trigonometrie'],
 ['Stereometrie','Stereometrie|Povrchy a objemy'],
 ['Analytická geometrie','Souřadnice bodů|Vektory|Přímka v rovině|Polohové a metrické úlohy'],
 ['Kombinatorika, pravděpodobnost a statistika','Kombinatorika|Pravděpodobnost|Statistika']
].map(([title,names])=>['',title,'',names.split('|').map(name=>secondary.flatMap(g=>g[3]).find(e=>e[1]===name))])
// Výběr pro JPZ podle částí B1 a C1 specifikace pro školní rok 2026/2027.
function entranceGroups(ninth){
 const sections=[
  ['Čísla a početní operace',[
   ['Čísla a početní postupy','Celá a desetinná čísla|Porovnávání na číselné ose|Závorky a pořadí operací|Písemné výpočty a odhady'],
   ['Dělitelnost','Dělitelé a násobky|Znaky dělitelnosti|Společný dělitel a násobek'],
   ['Zlomky','Krácení a rozšiřování|Společný jmenovatel|Počítání se zlomky|Převod mezi zlomkem a desetinným číslem'],
   ['Procenta','Vztah části a celku|Výpočet základu, části a počtu procent|Zdražení a slevy'],
   ...(ninth?[
    ['Mocniny a odmocniny','Druhé mocniny a odmocniny|Umocnění součinu a zlomku|Výrazy s mocninami a odmocninami'],
    ['Finanční matematika','Úroková míra a jistina|Roční úrok a daň z úroku|Inflace a úvěry'],
    ['Výrazy','Přepis slovního zadání|Dosazování|Úpravy mnohočlenů|Vytýkání a vzorce pro rozklad'],
    ['Rovnice','Lineární rovnice|Úpravy obou stran|Počet řešení|Sestavení rovnice ze zadání|Zkouška výsledku'],
    ['Soustavy rovnic','Dvě rovnice se dvěma neznámými|Dosazovací a sčítací metoda|Slovní úlohy|Zkouška v obou rovnicích']
   ]:[])
  ]],
  ['Závislosti, vztahy a práce s daty',[
   ['Poměry a měřítko','Krácení a rozšiřování poměru|Rozdělení celku|Postupný a převrácený poměr|Mapa a plán'],
   ['Úměrnosti a trojčlenka','Přímá a nepřímá úměrnost|Výpočet neznámé hodnoty|Tabulka a graf|Trojčlenka'],
   ['Tabulky a diagramy','Čtení a doplňování tabulek|Sloupcové a kruhové diagramy|Porovnání údajů'],
   ['Práce s údaji','Aritmetický průměr|Dopočítání chybějící hodnoty'+(ninth?'|Četnost a statistický soubor':'')]
  ]],
  ['Geometrie v rovině a v prostoru',[
   ['Převody jednotek','Délka a čas|Hmotnost|Obsah|Objem a litry'],
   ['Úhly','Měření a rýsování|Stupně a minuty|Vedlejší a vrcholové úhly|Střídavé a souhlasné úhly|Úhly v trojúhelníku'],
   ['Rovinné útvary','Trojúhelníky|Čtyřúhelníky|Obvody a obsahy|Rozdělení složených obrazců'],
   ['Konstrukční úlohy','Náčrt a rozbor|Rovnoběžky a kolmice|Rýsování podle zadání|Kontrola všech podmínek'],
   ['Shodnost a souměrnost','Věty o shodnosti trojúhelníků|Osová souměrnost|Středová souměrnost'],
   ['Tělesa a jejich sítě','Krychle, kvádr a hranol|Povrch a objem|Sítě těles|Pohled shora, zepředu a z boku'],
   ...(ninth?[
    ['Pythagorova věta','Odvěsny a přepona|Dopočet strany trojúhelníku|Úhlopříčky v rovině a v tělesech'],
    ['Kruh a kružnice','Poloměr a průměr|Délka kružnice a obsah kruhu|Tečny, sečny a průsečíky'],
    ['Podobnost trojúhelníků','Podobné trojúhelníky|Poměr podobnosti|Dopočet délek'],
    ['Válec a jehlan','Síť válce|Povrch a objem válce|Pohledy na jehlan']
   ]:[])
  ]],
  ['Slovní a netradiční úlohy',[
   ['Slovní úlohy','Výběr důležitých údajů|Schéma nebo tabulka|Postup po jednotlivých krocích|Kontrola odpovědi'],
   ['Číselné a obrázkové řady','Hledání pravidla|Doplnění řady|Počet prvků v dalším obrazci'],
   ['Logika a kombinatorika','Systematický výpis možností|Vylučování podle podmínek|Zdůvodnění řešení'],
   ['Prostorová představivost','Stavby z kostek|Skryté části těles|Skládání a rozkládání obrazců']
  ]]
 ]
 return sections.map(([title,items])=>['',title,'',items.map(([name,parts])=>[null,name,parts])])
}
const admission='vypisky-zs-prijimacky'
const pages=new Map()
const redirects=new Map()
const hues=[164,216,265,24,342,192,246,141,310]
const slug=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-')
for(const [code,groups] of [['zs',basic],['ss',secondary]]){
 const root='vypisky-'+code
 const school=code==='zs'?'Základní škola':'Střední škola'
 const gradeName=g=>g+(code==='zs'?'. třída':'. ročník')
 const grades=Array.from({length:4},(_,i)=>(code==='zs'?6:1)+i)
 const page=(id,title,back,extra={})=>pages.set(id,{root,school,groups,title,back,grades,gradeName,...extra})
 page(root,school,'vypisky')
 redirects.set(root+'-temata',root)
 for(const g of grades)page(root+'-'+g,gradeName(g),root,{grade:g})
 if(code==='ss')page(root+'-maturita','Příprava k maturitě',root,{review:true,groups:exam})
 if(code==='zs')for(const ninth of [true,false]){
  const key=ninth?admission:admission+'-7'
  const groups=entranceGroups(ninth)
  page(key,'Příprava na přijímačky',root,{groups,admissions:true,ninth})
  for(const section of groups)for(const entry of section[3]){
   page(key+'-'+slug(entry[1]),entry[1],key,{entry,parents:[],examGrade:ninth?9:7})
  }
 }
 for(const group of groups){
  const [key,title,,items]=group
  const topic=root+'-'+key
  redirects.set(topic,root)
  for(const entry of items){
   const [g,name]=entry
   const parents=[root+'-'+g]
   const old=topic+'-'+slug(name),target=parents[0]+'-'+slug(name)
   redirects.set(old,target)
   if(name==='Převody jednotek')for(const part of entry[2].split('|'))redirects.set(old+'-'+slug(part),target+'-'+slug(part))
   if(code==='ss'&&exam.some(section=>section[3].includes(entry)))parents.push(root+'-maturita')
   for(const parent of parents){
    const chapter=parent+'-'+slug(name)
    page(chapter,name,parent,{entry,group,parents})
    if(code==='zs'&&name==='Převody jednotek'){
     for(const label of ['Čas','Obsah','Objem','Litry','Rychlost']){
      const key=slug(label)
      page(chapter+'-'+key,label,chapter,{lesson:main=>unitLesson(main,key),year:key==='rychlost'?7:6})
     }
     page(chapter+'-delka','Délka',chapter,{lesson:lengthLesson})
     page(chapter+'-hmotnost','Hmotnost',chapter,{lesson:massLesson})
    }
   }
  }
 }
}
const aliases={zlomky:'cisla-zlomky',procenta:'algebra-procenta',prevody:'mereni-prevody-jednotek',rovnice:'algebra-rovnice',funkce:'algebra-funkce'}
for(const [key,path] of Object.entries(aliases))redirects.set('vypisky-zs-'+key,redirects.get('vypisky-zs-'+path))
function node(parent,tag,text='',cls=''){
 const e=document.createElement(tag)
 e.className=cls;e.textContent=text;parent.append(e)
 return e
}
function tile(parent,target,symbol,name,hue,examples){
 const a=node(parent,'a')
 a.href='#'+target
 a.style.setProperty('--h',hue)
 node(a,'span',symbol).setAttribute('aria-hidden','true')
 const copy=node(a,'div')
 node(copy,'b',name)
 if(examples)node(copy,'small',examples)
 return a
}
const formerLessons={
 'vypisky-zs-6-cas':'vypisky-zs-6-prevody-jednotek-cas',
 'vypisky-zs-7-rychlost-draha-a-cas':'vypisky-zs-6-prevody-jednotek-rychlost',
 'vypisky-zs-mereni-cas':'vypisky-zs-mereni-prevody-jednotek-cas',
 'vypisky-zs-mereni-rychlost-draha-a-cas':'vypisky-zs-mereni-prevody-jednotek-rychlost'
}
export function schoolRoute(id){
 const oldId=id
 if(Object.hasOwn(formerLessons,id))id=formerLessons[id]
 id=redirects.get(id)||id
 if(id!==oldId)history.replaceState(null,'','#'+id)
 const data=pages.get(id)
 if(!data)return
 const {root,school,groups,title,back,grades,gradeName,grade,group,entry,review,parents,admissions,ninth,examGrade}=data
 const box=document.getElementById(root)
 const main=box.querySelector('.schoolContent')
 main.replaceChildren()
 box.querySelector('h1').textContent=title
 box.querySelector('.sectionPath').textContent=['Výpisky',back!=='vypisky'&&school,entry&&(examGrade?'Přijímačky po '+examGrade+'. třídě':pages.get(back).title)].filter(Boolean).join(' · ')
 box.querySelector('.back').href='#'+back
 if(data.lesson){
  box.querySelector('.sectionPath').textContent='Výpisky · '+(data.year||6)+'. třída · Převody jednotek'
  data.lesson(main)
  return root
 }
 if(root==='vypisky-zs' && entry && !examGrade && notes(main,entry,id))return root
 if(back==='vypisky'){
  node(main,'p','V souladu s RVP','rvpLabel')
  const list=node(main,'div','','schoolList gradeList')
   grades.forEach((g,i)=>tile(list,root+'-'+g,g+'.',root.endsWith('zs')?'třída':'ročník',hues[i]).setAttribute('aria-label',gradeName(g)))
   if(root.endsWith('ss'))tile(list,root+'-maturita','✓','Příprava k maturitě',hues[4]).className='reviewLink'
   else tile(list,admission,'✓','Příprava na přijímačky',hues[4]).className='reviewLink'
   node(main,'p','Rozdělení do ročníků je orientační. Každá škola může učivo probírat v jiném pořadí.','schoolNote')
 }else if(entry){
  if(entry[3])node(main,'p','Rozšiřující učivo','extensionLabel')
  const list=node(main,'ul','','chapterOutline')
  for(const part of entry[2].split('|')){
   if(pages.get(id+'-'+slug(part))?.lesson){
    const link=node(node(list,'li','','readyLength'),'a',part)
    link.href='#'+id+'-'+slug(part)
    node(link,'small','Otevřít →')
   }else node(list,'li',part)
  }
  if(!examGrade&&!pages.has(id+'-delka'))node(main,'p','Podrobné výpisky k těmto částem připravujeme.','schoolNote')
  if(examGrade){
   node(main,'h2','Vysvětlení a procvičování')
   const related=node(main,'ul','','chapterOutline')
   for(const [year,name] of guides[title]||[]){
    const link=node(node(related,'li','','readyLength'),'a',name)
    link.href='#vypisky-zs-'+year+'-'+slug(name)
    node(link,'small','Otevřít →')
   }
   node(node(main,'div','','relatedChapters'),'a','← Všechny okruhy přijímaček').href='#'+back
   return root
  }
  if(parents[0]!==back)node(node(main,'div','','relatedChapters'),'a',pages.get(parents[0]).title+' →').href='#'+parents[0]
 }else{
  if(admissions){
   const nav=node(main,'nav','','browseSwitch')
   nav.setAttribute('aria-label','Typ přijímací zkoušky')
   for(const [suffix,label] of [['','Po 9. třídě'],['-7','Po 7. třídě']]){
    const link=node(nav,'a',label)
    link.href='#'+admission+suffix
    if(admission+suffix===id)link.setAttribute('aria-current','page')
   }
   const note=node(main,'p','','schoolNote')
   node(note,'b',ninth?'Čtyřleté maturitní obory':'Šestiletá gymnázia').style.color='inherit'
   note.append(document.createElement('br'),'Přehled učiva podle ')
   node(note,'a','specifikace CERMATu pro rok 2026/2027').href='https://prijimacky.cermat.gov.cz/menu/specifikace-pozadavku-k-jpz.html'
   note.append('.')
  }
  if(review){
   const note=node(main,'p','Devět okruhů pro didaktický test z matematiky. Některé kapitoly probírají látku i více do hloubky. Přesný rozsah uvádí ','schoolNote')
   node(note,'a','katalog CERMATu').href='https://maturita.cermat.gov.cz/menu/katalogy-pozadavku.html'
   note.append('.')
  }
  groups.forEach((current,i)=>{
   if(group&&current!==group)return
   const items=current[3].filter(([g])=>!grade||grade===g)
   if(!items.length)return
   const area=node(main,'section','','chapterGroup')
   area.style.setProperty('--h',hues[i])
   if(!group)node(area,'h2',current[1])
   const list=node(area,'div','','chapterGrid')
   for(const [g,name,,extra] of items){
    const link=node(list,'a')
    link.href='#'+id+'-'+slug(name)
    const copy=node(link,'div')
    node(copy,'b',name)
    if(!grade&&!review&&!admissions)node(copy,'small',gradeName(g))
    if(extra)node(copy,'small','Rozšiřující učivo','extensionLabel')
    node(link,'span','→').setAttribute('aria-hidden','true')
   }
  })
 }
 return root
}

