const QUESTIONS = [
  {
    id: 1,
    page: 1,
    multi: false,
    question: "V knize objednávek je na prodej 50 akcií za 100 Kč a dalších 100 akcií za 101 Kč. Zadáte tržní pokyn k nákupu 120 akcií. Nabídka se během provedení nemění. Kolik celkem zaplatíte bez poplatků?",
    options: ["12 000 Kč", "12 070 Kč", "12 120 Kč", "12 050 Kč"],
    correct: [1],
    note: "50 × 100 Kč + 70 × 101 Kč = 5 000 + 7 070 = 12 070 Kč."
  },
  {
    id: 2,
    page: 1,
    multi: true,
    question: "Nejlepší prodejní cena akcie je 100 Kč. Zadáte běžný limitní pokyn k nákupu za nejvýše 98 Kč. Která tvrzení jsou správná?",
    options: [
      "Pokyn stanovuje nejvyšší přijatelnou nákupní cenu 98 Kč za akcii, bez poplatků.",
      "Pokyn se musí ihned celý provést, protože jste stanovili přesnou cenu.",
      "Pokyn může zůstat neprovedený, pokud se neobjeví odpovídající nabídka.",
      "Broker může běžně provést nákup za 100 Kč i přes limit 98 Kč jen proto, že se trh pohybuje.",
      "Při nedostatečném dostupném objemu se může provést jen část pokynu, pokud to jeho podmínky umožňují."
    ],
    correct: [0, 2, 4]
  },
  {
    id: 3,
    page: 2,
    multi: false,
    question: "Dealer kotuje bid 99 Kč a ask 101 Kč. Nakoupíte od něj 100 akcií a okamžitě mu je prodáte zpět; kotace ani objemy se nezmění. Jaký je výsledek bez dalších poplatků?",
    options: ["Zisk 200 Kč", "Nulový výsledek", "Ztráta 200 Kč", "Ztráta 100 Kč"],
    correct: [2],
    note: "Nákup za ask (100 × 101 = 10 100 Kč), prodej za bid (100 × 99 = 9 900 Kč) → −200 Kč."
  },
  {
    id: 4,
    page: 2,
    multi: true,
    question: "Která přiřazení institucí a jejich rolí jsou správná?",
    options: [
      "Broker typicky zprostředkovává nebo provádí pokyny klienta.",
      "Burza zaručuje, že cena každého obchodovaného cenného papíru poroste.",
      "Dealer může obchodovat na vlastní účet a vystupovat vůči klientovi jako protistrana.",
      "Centrální protistrana určuje budoucí ziskovost emitenta akcie.",
      "Depozitář či správce cenných papírů zajišťuje evidenci, úschovu nebo související správu podle své role."
    ],
    correct: [0, 2, 4]
  },
  {
    id: 5,
    page: 3,
    multi: false,
    question: "V modelovém trhu platí vypořádání T+2, tedy druhý vypořádací pracovní den po obchodu. Nakoupíte v pondělí, úterý je nevypořádací svátek a středa i čtvrtek jsou běžné vypořádací dny. Kdy má obchod standardně být vypořádán?",
    options: [
      "V úterý",
      "Ve čtvrtek",
      "Ve středu",
      "Již v pondělí okamžikem provedení pokynu"
    ],
    correct: [1],
    note: "Pondělí = T, úterý = svátek (nepočítá se), středa = T+1, čtvrtek = T+2."
  },
  {
    id: 6,
    page: 3,
    multi: false,
    question: "Firma potřebuje měnové zajištění s nestandardní částkou a přesným datem splatnosti. Porovnává standardizovaný burzovní kontrakt a individuálně sjednaný OTC forward. Který závěr je nejpřesnější?",
    options: [
      "OTC kontrakt musí být vždy levnější, protože se neobchoduje na burze.",
      "U OTC kontraktu neexistuje riziko nesplnění závazku protistranou.",
      "Burzovní kontrakt vždy dokonale odpovídá jakékoli částce a datu firmy.",
      "OTC forward lze lépe přizpůsobit expozici, ale je třeba posoudit cenu, likviditu a způsob řízení rizika protistrany."
    ],
    correct: [3]
  },
  {
    id: 7,
    page: 4,
    multi: true,
    question: "Obchod je vypořádáván přes centrální protistranu (CCP). Která tvrzení jsou správná?",
    options: [
      "CCP může vstoupit mezi původní strany a stát se kupujícím vůči prodávajícímu a prodávajícím vůči kupujícímu.",
      "Marže a další zajišťovací mechanismy pomáhají řídit riziko nesplnění závazků.",
      "Přítomnost CCP odstraňuje tržní riziko držené investice.",
      "Požadavek na dodatečnou marži může vytvořit potřebu rychle získat likviditu.",
      "Po vstupu CCP se již žádný účastník nemůže dostat do finančních potíží."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 8,
    page: 4,
    multi: false,
    question: "Chcete nakoupit 1 000 akcií. Broker A nabízí cenu 100 Kč za akcii bez provize. Broker B nabízí cenu 99,90 Kč za akcii a celkovou provizi 40 Kč. Za předpokladu okamžitého úplného provedení za uvedené ceny je výhodnější:",
    options: [
      "Broker A, protože nulová provize vždy znamená nejnižší celkové náklady.",
      "Obě nabídky jsou stejně drahé.",
      "Broker B, protože celkem zaplatíte o 60 Kč méně.",
      "Broker B, protože celkem zaplatíte o 100 Kč méně."
    ],
    correct: [2],
    note: "Broker A: 1 000 × 100 = 100 000 Kč; Broker B: 1 000 × 99,90 + 40 = 99 940 Kč (úspora 60 Kč)."
  },
  {
    id: 9,
    page: 5,
    multi: false,
    question: "Máte prodejní stop pokyn s aktivační cenou 95 Kč, který se po aktivaci mění na tržní pokyn. Při prudkém poklesu je první dostupná nákupní nabídka po aktivaci až 90 Kč. Co platí?",
    options: [
      "Prodej se může provést za 90 Kč nebo jinou dostupnou cenu; aktivační cena 95 Kč není zaručená prodejní cena.",
      "Broker musí vždy prodat přesně za 95 Kč.",
      "Stop pokyn automaticky zaručuje, že ztráta nepřesáhne rozdíl do 95 Kč.",
      "Pokyn se po aktivaci automaticky mění na limitní prodej za 95 Kč."
    ],
    correct: [0]
  },
  {
    id: 10,
    page: 5,
    multi: true,
    question: "Které situace jsou správně přiřazeny k druhu rizika?",
    options: [
      "Cena akcie po nákupu klesne: tržní riziko.",
      "Obchod byl proveden, takže protistrana již za žádných okolností nemůže nesplnit svůj závazek.",
      "Velkou pozici lze rychle prodat jen s výraznou cenovou slevou: riziko likvidity.",
      "Chyba systému odešle duplicitní pokyn: operační riziko.",
      "Přerušení obchodování vždy znamená, že emitent akcie zkrachoval."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 11,
    page: 5,
    multi: false,
    question: "Co se stane, pokud investor drží široké tržní portfolio a jedna z desítek zastoupených firem trvale ztratí hodnotu?",
    options: [
      "Ostatní firmy v portfoliu musí tuto ztrátu povinně kompenzovat zvýšením dividend.",
      "Investor přijde o všechny své investované peníze.",
      "Portfolio se automaticky uzavře a peníze budou vráceny investorovi.",
      "Pokles této jedné firmy bude mít na celkové portfolio jen malý dopad."
    ],
    correct: [3]
  },
  {
    id: 12,
    page: 6,
    multi: false,
    question: "Digitální aktivum je snadno převoditelné a dělitelné, ale jeho cena se během týdne může změnit o desítky procent. Kterou funkci peněz tato vlastnost oslabuje nejpříměji?",
    options: ["Uchovatel hodnoty.", "Přenositelnost.", "Dělitelnost.", "Ověřitelnost."],
    correct: [0]
  },
  {
    id: 13,
    page: 6,
    multi: true,
    question: "Které vlastnosti zvyšují vhodnost aktiva jako prostředku směny?",
    options: [
      "Dělitelnost.",
      "Přenositelnost.",
      "Ověřitelnost.",
      "Zaměnitelnost jednotek.",
      "Vysoká a nepředvídatelná cenová volatilita."
    ],
    correct: [0, 1, 2, 3]
  },
  {
    id: 14,
    page: 7,
    multi: false,
    question: "Které zařazení Bitcoinu v matici kontrolních struktur je správné?",
    options: [
      "Virtuální reprezentace, decentralizované zpracování transakcí a konkurenční tvorba jednotek.",
      "Fyzická reprezentace, centralizované zpracování a monopolní tvorba jednotek.",
      "Virtuální reprezentace, centralizované zpracování a monopolní tvorba jednotek.",
      "Fyzická reprezentace, decentralizované zpracování a monopolní tvorba jednotek."
    ],
    correct: [0]
  },
  {
    id: 15,
    page: 7,
    multi: true,
    question: "Které problémy tradičních přeshraničních plateb mohou motivovat využití alternativního platebního systému?",
    options: [
      "Více prostředníků.",
      "Poplatky.",
      "Zpoždění vypořádání.",
      "Nutnost, aby byla každá platba anonymní.",
      "Zaručená nulová volatilita převáděného aktiva."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 16,
    page: 8,
    multi: true,
    question: "Které složky patří do širšího pojetí systému Bitcoin?",
    options: [
      "Měnová jednotka bitcoin.",
      "Bitcoinová síť.",
      "Bitcoinový protokol.",
      "Blockchain jako veřejná účetní kniha a konsensuální mechanismus.",
      "Centrální banka garantující kurz."
    ],
    correct: [0, 1, 2, 3]
  },
  {
    id: 17,
    page: 8,
    multi: false,
    question: "Samostatný těžař má velmi kolísavé a nepravidelné příjmy. Vstoupí do mining poolu. Jaký je nejpřesnější ekonomický důvod tohoto rozhodnutí?",
    options: [
      "Sdílením výkonu a výnosů snižuje variabilitu individuálního příjmu.",
      "Mining pool odstraní energetické náklady.",
      "Mining pool zaručí pevnou cenu bitcoinu.",
      "Mining pool nahradí blockchain centrální databází."
    ],
    correct: [0]
  },
  {
    id: 18,
    page: 9,
    multi: false,
    question: "Cena elektřiny výrazně vzroste, zatímco cena bitcoinu a výkon hardwaru zůstanou krátkodobě stejné. Který dopad je nejpravděpodobnější?",
    options: [
      "Ziskovost těžby klesne a méně efektivní těžaři mohou odejít.",
      "Ziskovost těžby automaticky vzroste.",
      "Volatilita bitcoinu musí klesnout na nulu.",
      "Nabídka bitcoinu se stane neomezenou."
    ],
    correct: [0]
  },
  {
    id: 19,
    page: 9,
    multi: true,
    question: "Které faktory mohou podle přednášky ovlivňovat cenu bitcoinu?",
    options: [
      "Náklady na těžbu.",
      "Nabídka a poptávka.",
      "Sentiment a zájem veřejnosti.",
      "Vnímaná využitelnost jako prostředku směny.",
      "Pevný kurz udržovaný centrální měnovou institucí."
    ],
    correct: [0, 1, 2, 3]
  },
  {
    id: 20,
    page: 10,
    multi: false,
    question: "Proč je problematické oceňovat bitcoin stejným způsobem jako dluhopis s pevnými kupony?",
    options: [
      "Bitcoin nemá předem dané peněžní toky ani instituci stabilizující jeho hodnotu.",
      "Bitcoin má vždy vyšší kupon než dluhopis.",
      "Bitcoin je fyzická komodita s jistým výnosem.",
      "Jeho cenu nelze ovlivnit nabídkou ani poptávkou."
    ],
    correct: [0]
  },
  {
    id: 21,
    page: 10,
    multi: false,
    question: "Investor kupuje NFT pouze proto, že očekává, že jej později prodá za vyšší cenu, přestože aktivum negeneruje peněžní tok a jeho užitná hodnota je nejistá. Které riziko je v tomto rozhodnutí nejvýraznější?",
    options: [
      "Cena je silně závislá na sentimentu a ochotě dalšího kupujícího zaplatit více.",
      "Výnos je garantován centrální bankou.",
      "Aktivum má předem známý pevný kupon.",
      "Cena je určena pouze výrobními náklady."
    ],
    correct: [0]
  },
  {
    id: 22,
    page: 10,
    multi: false,
    question: "Jak funguje vztah mezi finančními institucemi a domácnostmi podle schématu ekonomického systému?",
    options: [
      "Finanční instituce přijímají úspory od domácností a směrují je k firmám jako investice.",
      "Mezi těmito dvěma subjekty neprobíhá žádná přímá ani nepřímá interakce.",
      "Domácnosti přímo řídí finanční instituce a určují jejich úrokové sazby.",
      "Finanční instituce jsou jediným zdrojem daní pro vládu, nikoliv domácnosti."
    ],
    correct: [0]
  },
  {
    id: 23,
    page: 11,
    multi: false,
    question: "Dvě portfolia mají stejný očekávaný výnos i volatilitu. Investor zvolí portfolio s nižší uhlíkovou stopou, přestože tím nezíská žádnou finanční výhodu. Který závěr je nejpřesnější?",
    options: [
      "Volba odporuje behaviorálním financím, protože investor nemaximalizuje pouze finanční výnos.",
      "Volba je slučitelná s behaviorální teorií portfolia, protože užitek investora může zahrnovat i nefinanční cíle.",
      "Volba dokazuje, že investor nerozumí riziku.",
      "Volba potvrzuje, že obě portfolia musí mít odlišnou fundamentální hodnotu."
    ],
    correct: [1]
  },
  {
    id: 24,
    page: 11,
    multi: false,
    question: "Zaměstnanec si nastaví optimální plán spoření, ale každý měsíc jej poruší kvůli okamžité spotřebě. Které tvrzení nejlépe odlišuje behaviorální teorii životního cyklu od standardní?",
    options: [
      "Behaviorální přístup předpokládá, že člověk neumí sestavit žádný plán.",
      "Behaviorální přístup odděluje schopnost plán vytvořit od schopnosti jej kvůli sebekontrole dodržet.",
      "Standardní přístup předpokládá, že lidé nikdy nespoří.",
      "Standardní přístup vysvětluje porušování plánu výhradně změnou úrokových sazeb."
    ],
    correct: [1]
  },
  {
    id: 25,
    page: 12,
    multi: true,
    question: "Která tvrzení jsou současně slučitelná s behaviorálním pohledem na efektivitu trhů?",
    options: [
      "Tržní cena se může od fundamentální hodnoty odchýlit.",
      "Odchylku ceny od hodnoty musí být vždy snadné a bezrizikové využít.",
      "Trh může být obtížné dlouhodobě porážet i tehdy, když ceny nejsou vždy rovny hodnotám.",
      "Arbitráž může být nákladná nebo riziková.",
      "Jakákoli cenová anomálie automaticky zaručuje zisk."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 26,
    page: 12,
    multi: false,
    question: "Investor koupil akcii za 800 Kč. Cena vzrostla na 1 300 Kč a poté klesla na 1 000 Kč. Přestože je stále v zisku, pokles označí za „ztrátu 300 Kč“. Který mechanismus je pro toto vyjádření nezbytný?",
    options: [
      "Použití 800 Kč jako jediného referenčního bodu.",
      "Posun referenčního bodu k dříve dosažené ceně 1 300 Kč.",
      "Lineární vnímání hodnoty bez referenčního bodu.",
      "Ignorování jakékoli předchozí ceny."
    ],
    correct: [1]
  },
  {
    id: 27,
    page: 12,
    multi: false,
    question: "Proč může být i akcie kvalitní společnosti z hlediska fundamentálního ocenění příliš drahá?",
    options: [
      "Společnost vyplácí nízkou dividendu.",
      "Tržní cena akcie je příliš vysoká vzhledem k její vnitřní hodnotě.",
      "Společnost má vysoký podíl na trhu."
    ],
    correct: [1]
  },
  {
    id: 28,
    page: 12,
    multi: false,
    question: "Co může společnosti Apple poskytovat dlouhodobou konkurenční výhodu (economic moat)?",
    options: [
      "Vysoká cena jejích akcií.",
      "Vysoké výdaje na vývoj samy o sobě.",
      "Propojený ekosystém produktů, který zákazníkům ztěžuje přechod ke konkurenci."
    ],
    correct: [2]
  },
  {
    id: 29,
    page: 13,
    multi: false,
    question: "Jak se změní odhad vnitřní hodnoty akcie, pokud vzroste požadovaná výnosnost a očekávané kladné budoucí peněžní toky se nezmění?",
    options: ["Klesne.", "Vzroste.", "Nezmění se."],
    correct: [0]
  },
  {
    id: 30,
    page: 13,
    multi: false,
    question: "Akcie stojí 100 Kč a roční zisk na akcii (EPS) činí 5 Kč. Jaké je P/E?",
    options: ["5", "20", "25"],
    correct: [1],
    note: "P/E = 100 Kč / 5 Kč = 20."
  },
  {
    id: 31,
    page: 13,
    multi: false,
    question: "Firma má nižší P/E než její konkurenti. Znamená to automaticky, že je její akcie podhodnocená?",
    options: [
      "Ano, pokud má firma kladný zisk.",
      "Ano, pokud je P/E nižší než průměr odvětví.",
      "Ne, nižší P/E může odrážet například horší vyhlídky nebo vyšší riziko."
    ],
    correct: [2]
  },
  {
    id: 32,
    page: 13,
    multi: false,
    question: "Dvě firmy mají stejný kladný čistý zisk. Firma A má nižší kladný průměrný vlastní kapitál než firma B. Která má vyšší ROE?",
    options: ["Firma A.", "Firma B.", "Obě mají stejné ROE."],
    correct: [0],
    note: "ROE = Čistý zisk / Vlastní kapitál; při stejném zisku dává nižší vlastní kapitál vyšší ROE."
  },
  {
    id: 33,
    page: 14,
    multi: false,
    question: "Investor chce výnos primárně z nájemného plynoucího z vlastněných nemovitostí. Který typ realitního fondu tomuto cíli odpovídá nejlépe?",
    options: [
      "Akciový realitní fond.",
      "Hypoteční realitní fond.",
      "Komoditní fond.",
      "Fond peněžního trhu."
    ],
    correct: [0]
  },
  {
    id: 34,
    page: 14,
    multi: false,
    question: "Investor s krátkým horizontem, nízkou tolerancí k nelikviditě a potřebou transparentního denního ocenění zvažuje přímou koupi alternativního aktiva. Který závěr je nejpřesnější?",
    options: [
      "Přímá alternativní investice může být nevhodná kvůli nelikviditě, obtížnému ocenění a vysokým nákladům.",
      "Alternativní aktivum je automaticky vhodné, protože není tradiční.",
      "Krátký horizont zvyšuje výhody nelikvidity.",
      "Transparentnost je u alternativních aktiv vždy vyšší než u tradičních."
    ],
    correct: [0]
  },
  {
    id: 35,
    page: 14,
    multi: false,
    question: "Jaká je role burzy jako „organizovaného místa“?",
    options: [
      "Burza určuje, jaká musí být přesná cena každé akcie na začátku dne.",
      "Burza bezplatně rozdává akcie nově registrovaným investorům.",
      "Burza garantuje, že každá firma v jejím seznamu bude vždy zisková.",
      "Zajišťuje, aby obchodování probíhalo podle předem stanovených a férových pravidel."
    ],
    correct: [3]
  },
  {
    id: 36,
    page: 15,
    multi: false,
    question: "Pro kterou společnost je nejvhodnější jednoduchý Gordonův dividendový model?",
    options: [
      "Zralá společnost se stabilním dlouhodobým růstem dividend nižším než požadovaná výnosnost.",
      "Mladá společnost, která nevyplácí dividendy a jejíž budoucí dividendy nelze spolehlivě odhadnout.",
      "Společnost s výrazně a nepředvídatelně kolísajícími dividendami."
    ],
    correct: [0]
  },
  {
    id: 37,
    page: 15,
    multi: false,
    question: "Odhadovaná vnitřní hodnota akcie je 200 Kč. Investor požaduje bezpečnostní marži 20 % z této hodnoty. Jaká je jeho maximální nákupní cena?",
    options: ["180 Kč", "160 Kč", "240 Kč"],
    correct: [1],
    note: "200 Kč × (1 − 0,20) = 160 Kč."
  },
  {
    id: 38,
    page: 15,
    multi: false,
    question: "Investor chce získat expozici vůči ceně ropy, ale nechce řešit fyzické skladování ani přepravu. Který nástroj nejpříměji řeší tento požadavek?",
    options: [
      "Futures na ropu.",
      "Nákup administrativní budovy.",
      "Běžný účet.",
      "Akcie firmy bez vazby na energetiku."
    ],
    correct: [0]
  },
  {
    id: 39,
    page: 15,
    multi: true,
    question: "Která tvrzení o investici do zlata odpovídají přednášce?",
    options: [
      "Zlato je historicky vnímáno jako uchovatel hodnoty.",
      "Zlato zaručeně překonává inflaci v každém dlouhém období.",
      "Jeho schopnost chránit před inflací není v každém období spolehlivá.",
      "Jeho investiční roli nelze hodnotit bez zohlednění volatility a časového horizontu.",
      "Cena zlata se nemůže odchýlit od inflace."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 40,
    page: 16,
    multi: false,
    question: "V čem spočívá specifické riziko jednotlivé akcie?",
    options: [
      "Riziko, že se celosvětově zhroutí bankovní systém.",
      "Pravděpodobnost, že burza bude uzavřena z důvodu státního svátku.",
      "Výsledek investice závisí na konkrétním vedení firmy a jejím postavení na trhu.",
      "Riziko, že investor zapomene heslo ke svému obchodnímu účtu."
    ],
    correct: [2]
  },
  {
    id: 41,
    page: 16,
    multi: false,
    question: "Který z následujících pojmů nejlépe definuje „kapitálový zisk“?",
    options: [
      "Kladný rozdíl mezi cenou, za kterou investor akcii prodal, a cenou, za kterou ji koupil.",
      "Vrácení investované částky v případě, že se investor rozhodne akcii reklamovat.",
      "Pravidelná roční platba, kterou firma posílá akcionářům na účet.",
      "Celkový objem peněz, který firma získala při vstupu na burzu."
    ],
    correct: [0]
  },
  {
    id: 42,
    page: 16,
    multi: false,
    question: "Co se rozumí volatilitou akcií v kontextu rizika?",
    options: [
      "Rychlost, s jakou firma dokáže vyplácet dividendy na účty.",
      "Schopnost akcie udržet si stejnou cenu po dobu deseti let.",
      "Pravděpodobnost, že firma v příštím roce zkrachuje.",
      "Míra a četnost kolísání tržní ceny akcie v čase."
    ],
    correct: [3]
  },
  {
    id: 43,
    page: 16,
    multi: false,
    question: "Proč musí firma splnit určité podmínky, aby mohly být její akcie obchodovány na burze?",
    options: [
      "Aby byla zajištěna určitá úroveň transparentnosti a stability pro investory.",
      "Podmínky slouží k tomu, aby na burze mohly být pouze firmy z IT sektoru.",
      "Je to pouze formální proces bez reálného dopadu na bezpečnost trhu.",
      "Aby burza získala podíl na zisku těchto firem pro své vlastní potřeby."
    ],
    correct: [0]
  },
  {
    id: 44,
    page: 17,
    multi: false,
    question: "Společnost prodala zboží na fakturu a vykázala zisk, ale zákazníci zatím nezaplatili. Co to ukazuje?",
    options: [
      "Účetní zisk vždy odpovídá přírůstku hotovosti.",
      "Účetní zisk může vzniknout dříve, než firma obdrží hotovost.",
      "Dokud zákazníci nezaplatí, firma nemůže vykázat zisk z prodeje."
    ],
    correct: [1]
  },
  {
    id: 45,
    page: 17,
    multi: false,
    question: "Provozní peněžní tok (CFO) činí 100 mil. Kč a kapitálové výdaje (CapEx) 40 mil. Kč. Jaký je zjednodušený volný peněžní tok (FCF)?",
    options: ["140 mil. Kč", "40 mil. Kč", "60 mil. Kč"],
    correct: [2],
    note: "FCF = CFO − CapEx = 100 − 40 = 60 mil. Kč."
  },
  {
    id: 46,
    page: 17,
    multi: false,
    question: "Akcie a alternativní aktivum mají stejný očekávaný výnos i volatilitu. Korelace alternativního aktiva s akciemi je −0,20, zatímco korelace druhé akcie s první akcií je +0,85. Které aktivum má vyšší diverzifikační potenciál?",
    options: [
      "Druhá akcie, protože má vyšší korelaci.",
      "Alternativní aktivum, protože jeho výnosy se s akciemi pohybují méně společně.",
      "Obě aktiva mají stejný diverzifikační potenciál.",
      "Diverzifikační potenciál nelze posuzovat pomocí korelace."
    ],
    correct: [1]
  },
  {
    id: 47,
    page: 17,
    multi: true,
    question: "Které vlastnosti typicky vysvětlují, proč jsou alternativní aktiva vhodnější pro delší investiční horizont?",
    options: [
      "Nízká likvidita.",
      "Vysoké transakční náklady.",
      "Obtížné oceňování.",
      "Denní likvidita za zanedbatelné náklady.",
      "Snadná existence zcela identického substitutu."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 48,
    page: 18,
    multi: false,
    question: "Investor porovnává hedgeový fond s akciovým indexem a hodnotí jej pouze podle toho, zda index překonal. Proč může být toto hodnocení nevhodné?",
    options: [
      "Alternativní investice se často hodnotí podle absolutní výnosnosti a nemusí mít jednoznačný benchmark.",
      "Alternativní investice mají vždy nulový výnos.",
      "Akciový index je vždy méně rizikový než hotovost.",
      "Hedgeové fondy nemohou investovat do žádných aktiv."
    ],
    correct: [0]
  },
  {
    id: 49,
    page: 18,
    multi: true,
    question: "Které závěry lze správně vyvodit z tvrzení, že komodity mají vyšší volatilitu než akcie, ale zároveň mohou mít nízkou korelaci s akciemi?",
    options: [
      "Samostatně mohou mít horší výnos na jednotku rizika než akcie.",
      "Přesto mohou zlepšit rizikový profil celého portfolia.",
      "Nízká korelace automaticky znamená nulové riziko komodit.",
      "O jejich přínosu nelze rozhodovat pouze podle samostatné volatility.",
      "Vyšší volatilita vždy vylučuje jakýkoli diverzifikační přínos."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 50,
    page: 19,
    multi: false,
    question: "Investor koupí nemovitost v zemi se slabou ochranou vlastnických práv, protože srovnatelná budova je levnější než v jiné zemi. Který faktor nejvíce zpochybňuje závěr, že jde automaticky o výhodnější investici?",
    options: [
      "Institucionální prostředí může zvýšit právní riziko a snížit dosažitelné výnosy.",
      "Nemovitosti lze bez nákladů přemístit.",
      "Každá nemovitost má zcela identický substitut.",
      "Na cenu nemovitosti nepůsobí legislativa."
    ],
    correct: [0]
  },
  {
    id: 51,
    page: 19,
    multi: true,
    question: "Které náklady a omezení musí investor při přímém vlastnictví nemovitosti zahrnout do celkového hodnocení?",
    options: [
      "Údržbu a pojištění.",
      "Vysoké transakční náklady.",
      "Nízkou likviditu.",
      "Možnost vždy okamžitě prodat za známou cenu.",
      "Informační asymetrii."
    ],
    correct: [0, 1, 2, 4]
  },
  {
    id: 52,
    page: 20,
    multi: false,
    question: "Které srovnání nejlépe ilustruje klesající citlivost hodnotové funkce?",
    options: [
      "Rozdíl mezi ziskem 100 a 200 Kč je subjektivně větší než rozdíl mezi ziskem 1 100 a 1 200 Kč.",
      "Rozdíl mezi ziskem 100 a 200 Kč je subjektivně menší než rozdíl mezi ziskem 1 100 a 1 200 Kč.",
      "Oba rozdíly musí být vždy subjektivně stejné.",
      "Klesající citlivost se týká pouze pravděpodobností, nikoli hodnot."
    ],
    correct: [0]
  },
  {
    id: 53,
    page: 20,
    multi: false,
    question: "Člověk odmítne 50% šanci vyhrát 1 000 Kč a raději přijme jistých 500 Kč. Současně ale dá přednost 50% šanci ztratit 1 000 Kč před jistou ztrátou 500 Kč. Který závěr je nejpřesnější?",
    options: [
      "Je averzní k riziku v obou doménách.",
      "Vyhledává riziko v obou doménách.",
      "Je averzní k riziku při ziscích a vyhledává riziko při ztrátách.",
      "Jeho volby nelze spojit s tvarem hodnotové funkce."
    ],
    correct: [2]
  },
  {
    id: 54,
    page: 21,
    multi: true,
    question: "Které zásahy nejlépe zvyšují pravděpodobnost, že Systém 2 opraví intuitivní odpověď Systému 1?",
    options: [
      "Požadovat zdůvodnění odpovědi krok za krokem.",
      "Zkrátit čas na rozhodnutí na minimum.",
      "Před rozhodnutím zobrazit relevantní základní četnosti.",
      "Požadovat kontrolní výpočet nebo alternativní vysvětlení.",
      "Podpořit první intuitivní odpověď bez další kontroly."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 55,
    page: 21,
    multi: false,
    question: "Firma má výborný produkt a známou značku. Investor proto bez analýzy ceny usoudí, že její akcie musí být výhodnou investicí. Která chyba je nejpřesnější?",
    options: [
      "Heuristika dostupnosti, protože investor si vybavuje mediální zprávy.",
      "Heuristika reprezentativnosti, protože zaměňuje dobrou firmu za dobrou investici.",
      "Ukotvení, protože používá starý cílový kurz.",
      "Heuristika 1/n, protože rozděluje prostředky rovnoměrně."
    ],
    correct: [1]
  },
  {
    id: 56,
    page: 22,
    multi: true,
    question: "Která přiřazení situace a heuristiky jsou správná?",
    options: [
      "Po výrazné mediální zprávě investor přeceňuje pravděpodobnost podobné události – dostupnost.",
      "Nový odhad zůstává blízko náhodně zobrazeného čísla – ukotvení.",
      "Krátký růstový trend je považován za spolehlivý obraz dlouhodobé budoucnosti – reprezentativnost.",
      "Investor ignoruje starý cílový kurz a vytvoří nezávislý odhad – ukotvení.",
      "Investor používá základní četnosti místo nápadného příběhu – dostupnost."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 57,
    page: 22,
    multi: false,
    question: "Investor při vysoké nejistotě rozdělí prostředky rovnoměrně mezi dostupné fondy. Které hodnocení nejlépe odpovídá rychlým a úsporným heuristikám?",
    options: [
      "Pravidlo je nutně chybné, protože nevyužívá všechny dostupné informace.",
      "Pravidlo může být rozumné při nespolehlivých odhadech, ale jeho výsledek závisí na skladbě nabízených fondů.",
      "Pravidlo je vždy optimální bez ohledu na nabídku.",
      "Pravidlo funguje pouze tehdy, když všechny fondy mají stejnou volatilitu."
    ],
    correct: [1]
  },
  {
    id: 58,
    page: 22,
    multi: false,
    question: "Pokud má akcie v modelu CAPM Beta (β) menší než 1 (např. 0,6), co to znamená pro její požadovaný výnos?",
    options: [
      "Bude vyšší než očekávaný výnos trhu, protože nese dodatečné specifické riziko.",
      "Bude nižší než očekávaný výnos trhu, protože její citlivost na systematické tržní riziko je podprůměrná.",
      "Bude přesně roven bezrizikové sazbě, protože β < 1 značí bezrizikové aktivum.",
      "Bude záporný, protože akcie klesá, když trh roste."
    ],
    correct: [1]
  },
  {
    id: 59,
    page: 23,
    multi: false,
    question: "Co vyjadřuje koeficient Beta (β) v modelu CAPM?",
    options: [
      "Udává celkovou historickou volatilitu (směrodatnou odchylku) dané akcie.",
      "Měří, jakou dividendu akcie průměrně vyplácí ve vztahu k trhu.",
      "Popisuje citlivost výnosu konkrétního aktiva výhradně na specifické riziko podniku.",
      "Měří citlivost výnosu aktiva na systematické riziko (pohyby celkového trhu), přičemž β = 1 odpovídá pohybu s trhem."
    ],
    correct: [3]
  },
  {
    id: 60,
    page: 23,
    multi: false,
    question: "Jaký je hlavní rozdíl mezi kumulativním a anualizovaným výnosem?",
    options: [
      "Kumulativní výnos zohledňuje inflaci, zatímco anualizovaný výnos nikoliv.",
      "Anualizovaný výnos představuje hypotetické konstantní roční tempo růstu, zatímco kumulativní výnos měří celkovou změnu za celé období.",
      "Kumulativní výnos lze použít pouze pro období kratší než jeden rok, anualizovaný pro delší.",
      "Anualizovaný výnos je vždy nižší než kumulativní výnos, nezávisle na délce období."
    ],
    correct: [1]
  },
  {
    id: 61,
    page: 23,
    multi: false,
    question: "Může přidání vysoce volatilního aktiva do konzervativního portfolia snížit celkovou volatilitu tohoto portfolia?",
    options: [
      "Ne, přidáním rizikovějšího aktiva celkové riziko portfolia vždy roste.",
      "Ano, ale pouze tehdy, pokud má toto nové aktivum vyšší očekávaný výnos než zbytek portfolia.",
      "Ano, pokud je výnos tohoto aktiva dostatečně nízce (nebo negativně) korelován s výnosy stávajícího portfolia.",
      "Ne, snížit volatilitu portfolia lze pouze přidáním bezrizikového aktiva."
    ],
    correct: [2]
  },
  {
    id: 62,
    page: 23,
    multi: false,
    question: "Který z následujících faktorů představuje „specifické riziko“, které lze odstranit diverzifikací?",
    options: [
      "Nečekané zvýšení úrokových sazeb centrální bankou.",
      "Globální ekonomická recese.",
      "Prohraný soudní spor jedné konkrétní farmaceutické firmy z portfolia.",
      "Tržní panika a skokový nárůst globální inflace."
    ],
    correct: [2]
  },
  {
    id: 63,
    page: 24,
    multi: false,
    question: "Co zachycuje směrodatná odchylka (volatilita) na rozdíl od maximálního drawdownu?",
    options: [
      "Směrodatná odchylka zachází symetricky s odchylkami nad i pod očekávaný výnos a nezávisí na historickém pořadí výnosů.",
      "Směrodatná odchylka měří pouze riziko ztráty (poklesu), zatímco drawdown měří celkové kolísání.",
      "Směrodatná odchylka vždy ukazuje maximální možnou ztrátu investice za dané období.",
      "Směrodatná odchylka je závislá na přesném datu začátku a konce investice, zatímco drawdown nikoliv."
    ],
    correct: [0]
  },
  {
    id: 64,
    page: 24,
    multi: false,
    question: "Modifikovaná durace (MD) se od standardní Macaulayovy durace (D) liší tím, že:",
    options: [
      "Je vždy vyšší než standardní durace.",
      "Měří riziko selhání emitenta, nikoliv úrokové riziko.",
      "D/(1+r), což přímo spojuje procentní změnu ceny se změnou výnosu.",
      "Bere v úvahu pouze nominální hodnotu bez kupónů.",
      "Zahrnuje faktor diskontování 1 + r pro přímé vyjádření citlivosti ceny."
    ],
    correct: [2],
    note: "Pozn.: Věcně odpovídá i možnost e (Zahrnuje faktor diskontování 1 + r pro přímé vyjádření citlivosti ceny), protože platí MD = D / (1 + r)."
  },
  {
    id: 65,
    page: 24,
    multi: false,
    question: "Proč stát emituje pokladniční poukázky (T-Bills)?",
    options: [
      "Aby nahradil tvorbu peněz centrální bankou.",
      "K řízení krátkodobé likvidity státní pokladny.",
      "Aby financoval především dlouhodobé infrastrukturní projekty.",
      "Aby dosahoval obchodního zisku spekulací na finančních trzích."
    ],
    correct: [1]
  },
  {
    id: 66,
    page: 24,
    multi: false,
    question: "Který typ dluhopisu nevyplácí pravidelné úroky a jeho výnos je dán rozdílem mezi nákupní cenou a nominální hodnotou?",
    options: [
      "Junk bond.",
      "Diskontovaný (zero-coupon) dluhopis.",
      "Dluhopis s variabilní úrokovou sazbou (FRN).",
      "Věčná obligace (perpetuita)."
    ],
    correct: [1]
  },
  {
    id: 67,
    page: 25,
    multi: false,
    question: "V normální výnosové křivce platí, že:",
    options: [
      "Krátkodobé výnosy jsou vyšší než dlouhodobé.",
      "Výnosy jsou přibližně stejné bez ohledu na splatnost.",
      "Výnosy s rostoucí splatností klesají.",
      "Výnosy zpravidla rostou s dobou do splatnosti."
    ],
    correct: [3]
  },
  {
    id: 68,
    page: 25,
    multi: false,
    question: "Dluhopisy s variabilní úrokovou sazbou (FRN) jsou vázány na tzv. referenční sazbu. Příkladem takové sazby je:",
    options: ["S&P 500.", "EURIBOR.", "NASDAQ.", "P/E ratio."],
    correct: [1]
  },
  {
    id: 69,
    page: 25,
    multi: false,
    question: "Který z následujících tvarů výnosové křivky je v ekonomii obvykle považován za indikátor blížící se recese?",
    options: [
      "Převrácená (inverzní) výnosová křivka.",
      "Nepravidelná vlnovitá křivka.",
      "Rostoucí (normální) výnosová křivka.",
      "Plochá výnosová křivka."
    ],
    correct: [0]
  },
  {
    id: 70,
    page: 25,
    multi: false,
    question: "Jaký je zásadní rozdíl v postavení investora, který drží akcie, oproti investorovi, který drží dluhopisy?",
    options: [
      "Držitel dluhopisu má právo hlasovat o vedení firmy, zatímco akcionář nikoliv.",
      "Mezi těmito dvěma typy cenných papírů není z hlediska vlastnictví žádný rozdíl.",
      "Akcionář je spoluvlastníkem společnosti, zatímco držitel dluhopisu je jejím věřitelem.",
      "Akcionář má garantovaný pevný výnos, zatímco výnos z dluhopisu závisí na zisku firmy."
    ],
    correct: [2]
  },
  {
    id: 71,
    page: 25,
    multi: false,
    question: "Pokud se společnost dostane do úplné likvidace, v jakém pořadí je uspokojen nárok akcionáře na zbývající majetek?",
    options: [
      "Majetek se dělí rovným dílem mezi akcionáře a držitele dluhopisů.",
      "Akcionář je uspokojen až jako poslední, po všech věřitelích a držitelích dluhopisů.",
      "Akcionáři jsou vyplaceni okamžitě po vyhlášení likvidace z rezervních fondů.",
      "Akcionář má přednostní právo na vyplacení před bankami a dodavateli."
    ],
    correct: [1]
  },
  {
    id: 72,
    page: 26,
    multi: false,
    question: "Z jakých dvou základních složek se skládá celkový výnos investora do akcií?",
    options: [
      "Pouze z nárůstu tržní hodnoty, dividendy jsou považovány za vedlejší příjem.",
      "Z úrokových plateb a fixních bonusů od brokera.",
      "Z dividendového výnosu a kapitálového zisku z růstu ceny akcie.",
      "Z hlasovacích práv a možnosti ovlivňovat management."
    ],
    correct: [2]
  },
  {
    id: 73,
    page: 26,
    multi: false,
    question: "Kdo získává finanční prostředky, když investor nakoupí akcie na burze od jiného investora (sekundární trh)?",
    options: [
      "Burza jako instituce, která obchodování zprostředkovala.",
      "Společnost, jejíž akcie se obchodují, aby mohla financovat svůj rozvoj.",
      "Prodávající investor, který akcie dříve vlastnil.",
      "Státní fond pro podporu finanční stability."
    ],
    correct: [2]
  },
  {
    id: 74,
    page: 26,
    multi: false,
    question: "Jaký je hlavní přínos diverzifikace v rámci akciového portfolia?",
    options: [
      "Zajištění, že portfolio bude vždy dosahovat vyššího výnosu než jednotlivé akcie.",
      "Úplné odstranění rizika celého trhu.",
      "Omezení specifického rizika spojeného s konkrétní firmou.",
      "Zvýšení šance na trefení jedné extrémně rostoucí akcie."
    ],
    correct: [2]
  },
  {
    id: 75,
    page: 26,
    multi: false,
    question: "Inflace je právě nad cílem, ale prognóza ukazuje její rychlý návrat k cíli bez dalšího zpřísnění měnové politiky. Proč ČNB nemusí automaticky reagovat pouze na současnou inflaci?",
    options: [
      "Protože měnová politika působí se zpožděním a rozhodnutí se zaměřují na budoucí vývoj v horizontu několika čtvrtletí.",
      "Protože ČNB sleduje pouze současný kurz koruny.",
      "Protože cenová stabilita není součástí mandátu ČNB.",
      "Protože úrokové sazby nemají žádný vliv na inflaci."
    ],
    correct: [0]
  },
  {
    id: 76,
    page: 26,
    multi: true,
    question: "ČNB zvýší krátkodobé měnověpolitické sazby. Které následné kanály mohou přispět ke snížení inflačních tlaků?",
    options: [
      "Vyšší sazby úvěrů mohou omezit spotřebu a investice.",
      "Vyšší sazby na vkladech mohou zvýšit motivaci spořit.",
      "Silnější měnový kurz může zlevnit dovoz.",
      "Vyšší sazby automaticky zvýší poptávku po úvěrech.",
      "Vyšší sazby musí okamžitě snížit všechny ceny ve stejný den."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 77,
    page: 27,
    multi: false,
    question: "Firmy očekávají dlouhodobě vyšší inflaci, a proto začnou preventivně zvyšovat ceny a mzdy. Proč je tento vývoj pro centrální banku problematický?",
    options: [
      "Vyšší očekávání se mohou sama promítat do skutečné inflace a oslabit ukotvení cenového vývoje.",
      "Inflační očekávání nemají žádný vliv na ekonomické chování.",
      "Vyšší mzdy vždy automaticky zvyšují produktivitu ve stejném rozsahu.",
      "Centrální banka sleduje pouze minulou inflaci."
    ],
    correct: [0]
  },
  {
    id: 78,
    page: 27,
    multi: true,
    question: "Která přiřazení prognostických metod a jejich použití jsou správná?",
    options: [
      "Krátkodobá predikce může využívat měsíční, týdenní nebo denní data.",
      "Střednědobá prognóza může využívat strukturální DSGE model.",
      "Webscraping a big data mohou být užitečné pro krátkodobý odhad.",
      "Střednědobá prognóza musí pracovat pouze s intradenními daty.",
      "Krátkodobá predikce nemůže využívat modely časových řad."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 79,
    page: 27,
    multi: false,
    question: "Mzdy rostou rychle, ale produktivita práce roste stejným tempem. Který závěr je nejpřesnější?",
    options: [
      "Mzdový růst nemusí být výrazně proinflační, pokud je podpořen odpovídajícím růstem produktivity.",
      "Jakýkoli růst mezd je vždy stejně proinflační bez ohledu na produktivitu.",
      "Produktivita práce nemá vztah k nákladům firem.",
      "Růst mezd automaticky znamená pokles poptávky."
    ],
    correct: [0]
  },
  {
    id: 80,
    page: 28,
    multi: true,
    question: "Porovnáváte jednoduché a složené úročení stejného počátečního vkladu při kladné roční sazbě. Která tvrzení jsou správná?",
    options: [
      "Po jednom roce dávají obě metody stejnou částku, pokud je úrok připisován ročně.",
      "Při jednoduchém úročení se každý rok úročí i úroky z minulých let.",
      "Při složeném úročení mohou dříve připsané úroky vytvářet další úrok.",
      "Rozdíl mezi oběma metodami nezávisí na délce uložení peněz.",
      "Po třech letech je při jinak stejných podmínkách konečná částka vyšší u složeného úročení."
    ],
    correct: [0, 2, 4]
  },
  {
    id: 81,
    page: 28,
    multi: false,
    question: "Jaký je základní vztah mezi tržní cenou dluhopisu a tržní úrokovou sazbou (výnosem)?",
    options: [
      "Cena a výnos se pohybují přímo úměrně.",
      "Cena dluhopisu roste, když tržní výnos roste.",
      "Cena dluhopisu klesá, když tržní výnos roste.",
      "Tržní cena dluhopisu se změnou tržních sazeb nemění."
    ],
    correct: [2]
  },
  {
    id: 82,
    page: 28,
    multi: false,
    question: "Jak se v praxi obvykle uvádějí ceny dluhopisů na trhu?",
    options: [
      "Pouze jako absolutní peněžní částka.",
      "Podle změny hodnoty akciového indexu.",
      "Jako poměr tržní ceny ke kupónové sazbě.",
      "V procentech nominální hodnoty."
    ],
    correct: [3]
  },
  {
    id: 83,
    page: 28,
    multi: false,
    question: "Vzorec pro teoretickou cenu diskontované obligace je vyjádřen jako:",
    options: [
      "P = FV / (1 + r × n).",
      "P = FV × (1 + r)^n.",
      "P = FV / (1 + r)^n.",
      "P = C / r."
    ],
    correct: [2]
  },
  {
    id: 84,
    page: 29,
    multi: false,
    question: "Jaký dopad má inflační riziko na investora do dluhopisů s fixním kupónem?",
    options: [
      "Vyšší inflace automaticky zvyšuje tržní cenu dluhopisu.",
      "Snižuje smluvně stanovenou nominální hodnotu dluhopisu.",
      "Automaticky snižuje kreditní riziko emitenta.",
      "Snižuje reálnou kupní sílu budoucích fixních plateb."
    ],
    correct: [3]
  },
  {
    id: 85,
    page: 29,
    multi: false,
    question: "Kdo v ekonomickém systému vystupuje jako emitent akcií s cílem získat prostředky pro investice?",
    options: ["Domácnosti.", "Firmy (společnosti).", "Vláda.", "Centrální banky."],
    correct: [1]
  },
  {
    id: 86,
    page: 29,
    multi: false,
    question: "Jaká podmínka musí být splněna, aby mohl investor standardně obchodovat s akciemi na burze?",
    options: [
      "Musí využít služeb prostředníka, jako je banka nebo broker.",
      "Musí vlastnit alespoň 1 % akcií dané společnosti.",
      "Musí být osobně přítomen v budově burzy v době obchodování.",
      "Musí mít schválení od managementu firmy, jejíž akcie chce koupit."
    ],
    correct: [0]
  },
  {
    id: 87,
    page: 29,
    multi: true,
    question: "Které situace představují zdroj systémového rizika ve finanční síti?",
    options: [
      "Silné vzájemné expozice mezi finančními institucemi.",
      "Vysoká koncentrace úvěrů do jednoho sektoru.",
      "Ztráta důvěry po pádu významné instituce.",
      "Úplná nezávislost všech institucí bez společných expozic.",
      "Rovnoměrné a malé rozložení rizik bez koncentrace."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 88,
    page: 29,
    multi: false,
    question: "V konjunktuře ČNB zvýší proticyklickou kapitálovou rezervu. Jaký je hlavní smysl tohoto opatření?",
    options: [
      "Vytvořit v dobrých časech kapitálový polštář, který lze využít při budoucích ztrátách a omezit propad úvěrování.",
      "Zvýšit okamžitě inflaci na dvojnásobek cíle.",
      "Nahradit všechny úrokové sazby jednou administrativní cenou.",
      "Zaručit, že žádný úvěr nikdy neselže."
    ],
    correct: [0]
  },
  {
    id: 89,
    page: 30,
    multi: true,
    question: "Posuzujete jediný kladný peněžní příjem v budoucnu. Které změny nebo postupy jsou správné?",
    options: [
      "Vyšší diskontní sazba při stejném termínu sníží současnou hodnotu.",
      "Pozdější přijetí stejné částky při kladné diskontní sazbě sníží současnou hodnotu.",
      "Částky splatné v různých letech lze pro investiční rozhodnutí vždy přímo sečíst bez přepočtu.",
      "Pro porovnání platebních variant je vhodné převést jejich peněžní toky ke stejnému datu.",
      "Vyšší požadovaný výnos automaticky zvyšuje současnou hodnotu nezměněného budoucího příjmu."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 90,
    page: 30,
    multi: false,
    question: "Eliška zvažuje doplňkový kurz za 100 000 Kč dnes, který jí přinese dodatečných 40 000 Kč na konci každého z příštích tří let. Při diskontní sazbě 10 % ročně je NPV přibližně:",
    options: ["20 000,00 Kč", "99 474,08 Kč", "-525,92 Kč", "-10 000,00 Kč"],
    correct: [2],
    note: "NPV = −100 000 + 40 000/1,1 + 40 000/1,1² + 40 000/1,1³ = −100 000 + 99 474,08 = −525,92 Kč."
  },
  {
    id: 91,
    page: 30,
    multi: true,
    question: "Vklad má nominální roční sazbu 12 % s měsíčním připisováním úroků, tedy 1 % měsíčně. Která tvrzení jsou správná?",
    options: [
      "Pro jeden měsíc se použije sazba 1 %.",
      "Efektivní roční sazba je přesně 12 %, protože rok má 12 měsíců.",
      "Efektivní roční sazba je přibližně 12,68 %.",
      "Při výpočtu za 12 měsíců lze použít výraz (1 + 0,12)^12.",
      "Při práci s měsíčními platbami musí sazba a počet období odpovídat měsíčním intervalům."
    ],
    correct: [0, 2, 4],
    note: "EAR = (1 + 0,01)¹² − 1 ≈ 12,68 %."
  },
  {
    id: 92,
    page: 31,
    multi: false,
    question: "Eliška může přijmout 10 000 Kč dnes nebo 11 000 Kč za rok. Obě varianty mají stejné riziko a odpovídající diskontní sazba je 8 % ročně. Která varianta má vyšší současnou hodnotu?",
    options: [
      "Dnešních 10 000 Kč má vždy vyšší hodnotu.",
      "Obě varianty mají stejnou současnou hodnotu.",
      "Budoucích 11 000 Kč má vyšší současnou hodnotu o 1 000 Kč.",
      "Budoucích 11 000 Kč má vyšší současnou hodnotu přibližně o 185 Kč."
    ],
    correct: [3],
    note: "PV = 11 000 / 1,08 ≈ 10 185,19 Kč (rozdíl +185,19 Kč)."
  },
  {
    id: 93,
    page: 31,
    multi: true,
    question: "Projekt vyžaduje výdaj dnes a přináší pouze kladné budoucí příjmy. Která tvrzení o jeho NPV jsou správná?",
    options: [
      "Kladné NPV závisí na použitých odhadech peněžních toků a diskontní sazbě.",
      "Kladné NPV zaručuje, že skutečné příjmy budou odpovídat plánu.",
      "Vyšší diskontní sazba při nezměněných příjmech a počátečním výdaji snižuje NPV.",
      "Součet budoucích příjmů může převýšit počáteční výdaj, a přesto může být NPV záporné.",
      "Do NPV lze zahrnout stejné příjmy zároveň v dnešní hodnotě i v budoucí hodnotě."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 94,
    page: 31,
    multi: false,
    question: "Proč musí být procentuální růst nutný k zotavení z drawdownu vždy vyšší než samotný předchozí procentuální pokles?",
    options: [
      "Protože trhy mají přirozenou tendenci růst pomaleji, než klesají.",
      "Protože se zotavení počítá z nižší kapitálové základny (z nižší absolutní částky), která zbyla po poklesu.",
      "Protože do výpočtu zotavení vstupuje požadavek na překonání inflace.",
      "Protože volatilita po poklesu trhu vždy klesá, což zpomaluje růst."
    ],
    correct: [1]
  },
  {
    id: 95,
    page: 32,
    multi: false,
    question: "Co přesně znamená, když je korelace (ρ) mezi dvěma akciemi přesně 0?",
    options: [
      "Znamená to, že se výnosy obou akcií pohybují vždy opačným směrem.",
      "Znamená to, že mezi výnosy obou akcií neexistuje žádný lineární vztah a kovarianční člen ve vzorci pro riziko portfolia zmizí.",
      "Znamená to, že riziko (volatilita) portfolia složeného z těchto dvou akcií bude nulové.",
      "Znamená to, že diverzifikace mezi těmito dvěma akciemi nepřinese žádné snížení rizika."
    ],
    correct: [1]
  },
  {
    id: 96,
    page: 32,
    multi: false,
    question: "Jak se nazývá riziko, že investor nebude schopen prodat dluhopis rychle a za férovou cenu?",
    options: [
      "Měnové riziko.",
      "Kreditní riziko.",
      "Úrokové riziko.",
      "Likviditní riziko."
    ],
    correct: [3]
  },
  {
    id: 97,
    page: 32,
    multi: false,
    question: "Jaký je vztah mezi dobou splatnosti dluhopisu a jeho citlivostí na změnu úrokových sazeb?",
    options: [
      "Čím delší splatnost, tím je dluhopis obvykle citlivější na změnu úrokových sazeb.",
      "Krátkodobé dluhopisy mají větší cenovou citlivost než dlouhodobé.",
      "Čím kratší splatnost, tím vyšší citlivost, protože investor dříve reinvestuje.",
      "Doba splatnosti nemá na úrokové riziko vliv."
    ],
    correct: [0]
  },
  {
    id: 98,
    page: 32,
    multi: false,
    question: "Která z následujících agentur patří mezi tzv. „velkou trojku“ ratingových agentur?",
    options: ["Eurostat.", "Bloomberg.", "Standard & Poor's (S&P).", "J.P. Morgan."],
    correct: [2]
  },
  {
    id: 99,
    page: 32,
    multi: false,
    question: "Pokud má dluhopis duraci D = 6, o kolik se přibližně změní jeho cena, pokud tržní výnos vzroste o 1 procentní bod?",
    options: [
      "Cena vzroste o 6 %.",
      "Cena klesne o 0,6 %.",
      "Cena klesne o 6 %.",
      "Cena klesne o 1 %."
    ],
    correct: [2],
    note: "ΔP/P ≈ −D × Δy = −6 × (+1 p. b.) = −6 %."
  },
  {
    id: 100,
    page: 33,
    multi: false,
    question: "Jakým způsobem může akcionář uplatnit své právo rozhodovat o chodu společnosti?",
    options: [
      "Hlasováním na valných hromadách o klíčových otázkách firmy.",
      "Právo rozhodovat mají pouze institucionální investoři, nikoliv retailoví akcionáři.",
      "Podáváním návrhů na změnu cen produktů přímo v prodejnách.",
      "Každodenním udílením pokynů zaměstnancům společnosti."
    ],
    correct: [0]
  },
  {
    id: 101,
    page: 33,
    multi: false,
    question: "Který z následujících subjektů patří mezi typické institucionální investory na finančních trzích?",
    options: [
      "Jednotlivci nakupující akcie přes mobilní aplikaci.",
      "Důchodové fondy a pojišťovny.",
      "Firmy vyrábějící spotřební zboží.",
      "Ministerstvo financí při správě státního rozpočtu."
    ],
    correct: [1]
  },
  {
    id: 102,
    page: 33,
    multi: false,
    question: "V období silného růstu ekonomiky banky rychle rozšiřují úvěry a snižují rizikové standardy. Proč může právě v této „dobré době“ vznikat systémové riziko?",
    options: [
      "Rizikové úvěry se mohou projevit až při pozdějším zhoršení ekonomiky a zvýšit podíl nesplácených úvěrů.",
      "V konjunktuře nemůže vznikat žádné finanční riziko.",
      "Rychlý růst úvěrů vždy zvyšuje kvalitu úvěrových portfolií.",
      "Systémové riziko vzniká pouze kvůli fyzickému nedostatku hotovosti."
    ],
    correct: [0]
  },
  {
    id: 103,
    page: 33,
    multi: false,
    question: "ČNB provede zátěžový test s velmi nepříznivým scénářem poklesu HDP a růstu nezaměstnanosti. Co je hlavním cílem takového testu?",
    options: [
      "Zjistit, zda banky a další sektory zvládnou výrazné šoky a zda mají dostatečný kapitál či likviditu.",
      "Přesně předpovědět, že nepříznivý scénář určitě nastane.",
      "Nahradit běžný dohled nad finančními institucemi.",
      "Stanovit jedinou správnou cenu akcií bank."
    ],
    correct: [0]
  },
  {
    id: 104,
    page: 34,
    multi: true,
    question: "Která přiřazení hypotečních ukazatelů a jejich významu jsou správná?",
    options: [
      "LTV porovnává výši úvěru s hodnotou zastavené nemovitosti.",
      "DTI porovnává celkový dluh žadatele s jeho čistým ročním příjmem.",
      "DSTI porovnává měsíční splátky dluhu s čistým měsíčním příjmem.",
      "LTV porovnává měsíční splátku s měsíčním příjmem.",
      "DTI měří pouze hodnotu zastavené nemovitosti."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 105,
    page: 34,
    multi: false,
    question: "Uložíte 10 000 Kč na tři roky při sazbě 5 % ročně. Úroky se připisují jednou ročně a zůstávají na účtu. Jaká bude konečná částka?",
    options: ["11 500,00 Kč", "11 576,25 Kč", "11 025,00 Kč", "15 000,00 Kč"],
    correct: [1],
    note: "FV = 10 000 × 1,05³ = 11 576,25 Kč."
  },
  {
    id: 106,
    page: 34,
    multi: false,
    question: "Za dva roky obdržíte 12 100 Kč. Odpovídající diskontní sazba je 10 % ročně. Jaká je současná hodnota této částky?",
    options: ["9 680 Kč", "11 000 Kč", "10 000 Kč", "14 641 Kč"],
    correct: [2],
    note: "PV = 12 100 / 1,10² = 12 100 / 1,21 = 10 000 Kč."
  },
  {
    id: 107,
    page: 34,
    multi: false,
    question: "Eliška získá příspěvek na bydlení 1 000 Kč na konci každého měsíce po dobu jednoho roku. Při měsíční diskontní sazbě 1 % je dnešní hodnota všech 12 plateb přibližně:",
    options: ["12 000,00 Kč", "11 255,08 Kč", "11 367,63 Kč", "12 682,50 Kč"],
    correct: [1],
    note: "PV = 1 000 × (1 − 1,01⁻¹²) / 0,01 = 11 255,08 Kč."
  },
  {
    id: 108,
    page: 35,
    multi: false,
    question: "Dva lidé uloží během roku shodně dvanáct měsíčních vkladů po 1 000 Kč při sazbě 1 % měsíčně. První vkládá na začátku každého měsíce, druhý na konci. Porovnáte zůstatky na konci dvanáctého měsíce. Které tvrzení platí?",
    options: [
      "První má o 1 % vyšší zůstatek, protože každý jeho vklad je úročen o jeden měsíc déle.",
      "Zůstatky jsou stejné, protože oba vložili celkem 12 000 Kč.",
      "První má o 12 % vyšší zůstatek, protože provedl 12 vkladů.",
      "Druhý má vyšší zůstatek, protože peníze vkládá později."
    ],
    correct: [0]
  },
  {
    id: 109,
    page: 35,
    multi: false,
    question: "Jaký je rozdíl mezi „očekávaným výnosem“ a „požadovaným výnosem“?",
    options: [
      "Žádný rozdíl neexistuje, jde o synonyma označující stejnou hodnotu.",
      "Očekávaný výnos je to, co investor žádá za podstoupené riziko, požadovaný výnos je historický průměr.",
      "Očekávaný výnos je ex ante odhad (pravděpodobnostně vážený průměr možných budoucích výsledků), zatímco požadovaný výnos je kompenzace, kterou investor teoreticky ex ante žádá za čas a relevantní riziko.",
      "Očekávaný výnos je vždy garantován státem, požadovaný trhem."
    ],
    correct: [2]
  },
  {
    id: 110,
    page: 35,
    multi: false,
    question: "Investor drží 40 různých akcií, přesto jeho portfolio během krize prudce kleslo spolu s trhem. Co tento propad nejlépe vysvětluje?",
    options: [
      "Investor nedržel dostatečný počet akcií, plná diverzifikace nastává až u 100 a více titulů.",
      "Diverzifikace odstraňuje pouze specifické riziko firem, ale nedokáže eliminovat systematické (tržní) riziko, které v krizi převládlo.",
      "Akcie měly negativní korelaci, což v krizi vede k hlubším propadům.",
      "Investor špatně spočítal požadovaný výnos svého portfolia."
    ],
    correct: [1]
  },
  {
    id: 111,
    page: 35,
    multi: false,
    question: "Pokud tržní úrokové sazby klesnou, co se stane se „starými“ dluhopisy, které mají fixní kupón vyšší než nové sazby?",
    options: [
      "Dluhopis automaticky zanikne nebo je splacen.",
      "Jejich cena klesne.",
      "Jejich kupónová sazba se automaticky sníží.",
      "Jejich tržní cena vzroste."
    ],
    correct: [3]
  },
  {
    id: 112,
    page: 36,
    multi: false,
    question: "Co představuje tzv. konvexita při měření úrokového rizika?",
    options: [
      "Nelineární zakřivení vztahu mezi cenou dluhopisu a jeho výnosem.",
      "Schopnost emitenta dostát svým závazkům.",
      "Rozdíl mezi nominální hodnotou a tržní cenou dluhopisu.",
      "Lineární citlivost ceny dluhopisu na změnu výnosu."
    ],
    correct: [0]
  },
  {
    id: 113,
    page: 36,
    multi: false,
    question: "Proč je při měření citlivosti ceny dluhopisu důležité používat duraci i konvexitu současně?",
    options: [
      "Protože vztah ceny a výnosu je nelineární; durace poskytuje lineární odhad a konvexita ho zpřesňuje.",
      "Durace měří kreditní riziko a konvexita úrokové riziko.",
      "Protože kupónová platba se mění podle vypočtené konvexity.",
      "Konvexita je důležitá pouze u dluhopisů s variabilním kupónem."
    ],
    correct: [0]
  },
  {
    id: 114,
    page: 36,
    multi: false,
    question: "Co popisují akciové indexy a k čemu investorům slouží?",
    options: [
      "Indikátor, který přesně předpovídá budoucí cenu konkrétní akcie.",
      "Popisují složení a celkový vývoj určitého trhu nebo jeho segmentu.",
      "Databázi pravidel a hodin, kdy je možné na burze obchodovat.",
      "Seznam všech firem, které v daném roce vyplatily dividendu."
    ],
    correct: [1]
  },
  {
    id: 115,
    page: 37,
    multi: false,
    question: "Svíčková formace, kdy open level je stejná jako close se nazývá:",
    options: [
      "Doji",
      "Triangle",
      "Winning eagle"
    ],
    correct: [0]
  },
  {
    id: 116,
    page: 37,
    multi: false,
    question: "Technická analýza je",
    options: [
      "analýza založená na zprávách a dění v ekonomice",
      "analýza snažící se predikovat budoucí vývoj na základě vývoje minulého",
      "analýza sledující chování subjektů v ekonomice"
    ],
    correct: [1]
  },
  {
    id: 117,
    page: 37,
    multi: false,
    question: "Mezi nástroje technické analýzy patří",
    options: [
      "indikátory - MACD, moving average, RSI",
      "výsledky firem - rozvaha a výkaz zisků a ztrát",
      "dotazníková šetření"
    ],
    correct: [0]
  },
  {
    id: 118,
    page: 38,
    multi: true,
    question: "Které faktory se typicky zjišťují v investičním dotazníku při určování rizikového profilu investora?",
    options: [
      "Investiční horizont (za jak dlouho bude peníze potřeba použít).",
      "Psychologická tolerance k dočasnému poklesu hodnoty investice.",
      "Výše finanční rezervy pro nečekané výdaje mimo investované peníze.",
      "Investiční cíl a postoj k poměru rizika a výnosu.",
      "Aktuální intradenní cena jedné konkrétní akcie na burze."
    ],
    correct: [0, 1, 2, 3]
  },
  {
    id: 119,
    page: 38,
    multi: false,
    question: "Investor bude velkou část peněz potřebovat do 2 let na konkrétní výdaj a téměř nemá finanční rezervu. Který přístup obvykle nejlépe odpovídá jeho profilu?",
    options: [
      "Konzervativní přístup s důrazem na likviditu a nízké kolísání hodnoty.",
      "Plně dynamické portfolio zaměřené na vysoce volatilní aktiva.",
      "Ignorování krátkodobých ztrát, protože horizont do 2 let je považován za dlouhodobý.",
      "Investování na páku pro co nejrychlejší zhodnocení."
    ],
    correct: [0]
  },
  {
    id: 120,
    page: 38,
    multi: false,
    question: "Investor má horizont přes 15 let, dostatečnou rezervu na několik měsíců života a při 20% poklesu hodnoty neprodává v panice, případně dokupuje. Kterému investičnímu profilu se nejvíce blíží?",
    options: [
      "Velmi konzervativnímu profilu.",
      "Dynamickému (růstovému) profilu s vysokou tolerancí i kapacitou k riziku.",
      "Krátkodobému spořicímu profilu bez ochoty nést výkyvy.",
      "Profilu nevhodnému pro jakoukoli dlouhodobou investici."
    ],
    correct: [1]
  },
  {
    id: 118,
    page: 38,
    multi: false,
    question: "Česká společnost má za tři měsíce zaplatit německému dodavateli 100 000 EUR. Své příjmy má v českých korunách. Jakým obchodem může zafixovat korunovou hodnotu budoucí platby?",
    options: [
      "A) Prodejem 100 000 EUR prostřednictvím tříměsíčního forwardu.",
      "B) Nákupem 100 000 EUR prostřednictvím tříměsíčního forwardu.",
      "C) Prodejem 100 000 EUR prostřednictvím spotového obchodu.",
      "D) Nákupem 100 000 EUR prostřednictvím šestiměsíčního forwardu."
    ],
    correct: [1],
    note: "Společnost má příjmy v CZK a za 3 měsíce potřebuje zaplatit v EUR, proto si předem fixuje nákupní kurz tříměsíčním forwardem."
  },
  {
    id: 119,
    page: 38,
    multi: false,
    question: "Měnový kurz EUR/CZK se změnil z 25,00 na 24,00. Pro koho je tato změna výhodná z hlediska korunové hodnoty uvedené transakce nebo majetku?",
    options: [
      "A) Pro českého importéra, který bude platit fakturu v eurech.",
      "B) Pro českého exportéra, který bude převádět eurové tržby na koruny.",
      "C) Pro českého investora, který drží úspory v eurech.",
      "D) Pro českého zaměstnance, který dostává mzdu v eurech a směňuje ji na koruny."
    ],
    correct: [0],
    note: "Euro oslabilo (koruna posílila) z 25 na 24 Kč/EUR, takže importér zaplatí za stejnou eurovou fakturu méně korun."
  },
  {
    id: 120,
    page: 38,
    multi: false,
    question: "Spotový kurz EUR/USD je 1,1200. Tříměsíční forwardové body činí +60 pipů. Jeden pip odpovídá hodnotě 0,0001. Jaký je tříměsíční forwardový kurz?",
    options: [
      "A) 1,1260",
      "B) 1,1140",
      "C) 1,1206",
      "D) 1,1800"
    ],
    correct: [0],
    note: "1,1200 + 60 × 0,0001 = 1,1200 + 0,0060 = 1,1260."
  },
  {
    id: 121,
    page: 38,
    multi: false,
    question: "Český investor nakoupil americké akcie. Jejich hodnota v USD za rok vzrostla o 20 %, ale americký dolar vůči české koruně oslabil o 10 %. Investor měnové riziko nezajistil. Akcie nevyplatily dividendy. Jakého výnosu dosáhl v českých korunách?",
    options: [
      "A) 8 %",
      "B) 10 %",
      "C) 20 %",
      "D) 30 %"
    ],
    correct: [0],
    note: "(1 + 0,20) × (1 − 0,10) − 1 = 1,20 × 0,90 − 1 = 0,08 = 8 %."
  },
  {
    id: 122,
    page: 38,
    multi: false,
    question: "Banka nabízí kotaci EUR/CZK: bid 24,60; ask 25,00. Chcete nakoupit 1 000 EUR. Kolik korun zaplatíte?",
    options: [
      "A) 24 600 Kč",
      "B) 24 800 Kč",
      "C) 25 000 Kč",
      "D) 25 400 Kč"
    ],
    correct: [2],
    note: "Klient nakupuje od banky za její prodejní kurz (ask = 25,00): 1 000 × 25,00 = 25 000 Kč."
  },
  {
    id: 123,
    page: 38,
    multi: false,
    question: "Spotový kurz EUR/CZK je 25,00 a dostupný roční forwardový kurz EUR/CZK je 25,50. Co lze z těchto údajů vyvodit?",
    options: [
      "A) Euro během následujícího roku určitě posílí.",
      "B) Náklad na uzavření forwardu činí 0,50 Kč za euro.",
      "C) Dnes lze sjednat směnu za rok při kurzu 25,50 Kč za euro."
    ],
    correct: [2]
  },
  {
    id: 124,
    page: 38,
    multi: false,
    question: "Česká společnost uzavřela měnový forward na nákup eur za kurz EUR/CZK = 25,00. V den vypořádání je spotový kurz EUR/CZK = 24,00. Za jaký kurz nakoupí eura při vypořádání sjednaného forwardu?",
    options: [
      "A) 24,00",
      "B) 24,50",
      "C) 25,00",
      "D) Za kurz, který si vybere podle aktuální situace na trhu."
    ],
    correct: [2],
    note: "Forward je závazný kontrakt za předem sjednaný kurz 25,00 bez ohledu na aktuální spotový kurz v den vypořádání."
  },
  {
    id: 125,
    page: 38,
    multi: false,
    question: "Česká společnost za tři měsíce obdrží 150 000 EUR od odběratelů a ve stejný den zaplatí 100 000 EUR dodavatelům. Obě platby jsou jisté. Jakým tříměsíčním forwardovým obchodem může plně zajistit čistou měnovou expozici těchto plateb?",
    options: [
      "A) Nákupem 50 000 EUR.",
      "B) Prodejem 150 000 EUR.",
      "C) Nákupem 100 000 EUR.",
      "D) Prodejem 50 000 EUR."
    ],
    correct: [3],
    note: "Čistý přebytek po vzájemném započtení plateb je 150 000 − 100 000 = 50 000 EUR, které společnost zajistí prodejem."
  },
  {
    id: 126,
    page: 38,
    multi: false,
    question: "Český investor má dlouhodobé portfolio složené ze zahraničních akcií a kvalitních zahraničních dluhopisů. Dluhopisy drží především za účelem stabilizace hodnoty portfolia v českých korunách. Proč má v tomto případě smysl zvážit měnové zajištění zejména u dluhopisové složky?",
    options: [
      "A) Měnové zajištění zvyšuje úrokový výnos dluhopisů.",
      "B) Měnové zajištění chrání před růstem tržních úrokových sazeb.",
      "C) Měnové zajištění odstraňuje riziko nesplacení dluhopisů.",
      "D) Kolísání měnových kurzů může narušit stabilizační funkci dluhopisů v portfoliu."
    ],
    correct: [3]
  }
];