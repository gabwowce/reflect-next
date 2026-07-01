import type { CardMeaning } from "./tarotDeck";

export interface TarotCardLt {
  name: string;
  keywords: string[];
  meaning_upright: CardMeaning;
  meaning_reversed: CardMeaning;
  reflection_prompts: string[];
}

export const tarotDeckLt: Record<string, TarotCardLt> = {
  "the-fool": {
    name: "Kvailys",
    keywords: ["pradžia", "nekaltumas", "spontaniškumas", "laisva dvasia", "šuolis tikėjimu"],
    meaning_upright: {
      short: "Šuolis į nežinomybę su pasitikėjimu ir atvirumu.",
      detailed: "Kvailys reiškia naujus pradus ir drąsą žengti į nežinomą teritoriją. Šis energijos lygmuo kviečia priimti netikrumą su nuostaba, o ne baime. Čia jaučiamas nekaltumas, kylantis ne iš naivumo, bet iš noro patirti gyvenimą be iš anksto nustatytų išvadų. Kelias priekyje gali būti neaiškus, tačiau tavo atvirumas yra didžiausias tavo turtas."
    },
    meaning_reversed: {
      short: "Dvejonės arba neapgalvotumas, stabdantis naują pradžią.",
      detailed: "Apverstas Kvailys gali rodyti per didelį atsargumą arba, atvirkščiai, neatsakingą rizikavimą. Galbūt baimė prieš nežinomybę tave sustingdo, o galbūt impulsyvumas verčia nepaisyti pagrįstų nuogąstavimų. Tai kvietimas įsivertinti, kas trukdo sveikam rizikavimui, arba, priešingai, sustoti ir apsvarstyti pasekmes prieš aklai šokant į priekį."
    },
    reflection_prompts: [
      "Kokios naujos pradžios aš priešinuosi arba prie kokios skubu?",
      "Kur man pasitarnautų daugiau pasitikėjimo, o kur – daugiau atsargumo?",
      "Ką daryčiau, jei nebijočiau atrodyti kvailai?"
    ]
  },
  "the-magician": {
    name: "Magas",
    keywords: ["įgyvendinimas", "išradingumas", "galia", "įgūdis", "susikaupimas"],
    meaning_upright: {
      short: "Turi visus įrankius, reikalingus tam, ko trokšti, sukurti.",
      detailed: "Magas reiškia, kad pokyčiams reikalingi ištekliai jau yra tavo rankose. Šis kortas kalba apie tavo gebėjimą paversti ketinimą veiksmu, sujungti viziją su realybe. Tai priminimas, kad valios stiprybė, sutelktas dėmesys ir praktiniai įgūdžiai gali veikti kartu, kad sukurtų reikšmingą pokytį. Svajojimo laikas baigėsi – dabar metas veikti."
    },
    meaning_reversed: {
      short: "Neišnaudotas potencialas arba pasklidusi energija, stabdanti įgyvendinimą.",
      detailed: "Apverstas Magas leidžia manyti, kad tavo gebėjimai gali būti blokuojami, neteisingai nukreipti arba neišnaudoti. Galbūt yra atotrūkis tarp to, ko nori, ir to, ką iš tikrųjų darai, kad tai pasiektum. Tai gali rodyti ir manipuliaciją – kitų žmonių arba tavo paties požiūryje į situacijas. Apsvarstyk, ar tavo energija sutelkta, ar pasklidusi."
    },
    reflection_prompts: [
      "Kokius išteklius, kuriuos turiu, šiuo metu nepastebiu?",
      "Kur aš išskaidau savo energiją, vietoj to, kad sutelkčiau?",
      "Kaip galiu pats sau stovėti skersai kelio?"
    ]
  },
  "the-high-priestess": {
    name: "Vyriausioji žynė",
    keywords: ["intuicija", "paslaptis", "vidinis žinojimas", "tyla", "pasąmonė"],
    meaning_upright: {
      short: "Pasitikėk savo vidine išmintimi ir žinojimu, kylančiu iš tylos.",
      detailed: "Vyriausioji žynė kviečia žvelgti giliau nei akivaizdu ir pasitikėti savo intuicija. Kai kurių atsakymų neįmanoma rasti analizuojant ar klausant pašalinių patarimų – juos reikia pajusti ir žinoti iš vidaus. Šis kortas sako, kad paviršiuje slypi daugiau, nei akimirksniu matoma. Kantrybė ir atvirumas atskleis tai, ko prievarta neatskleis."
    },
    meaning_reversed: {
      short: "Atitrūkimas nuo intuicijos arba paslaptys, kurias reikia pripažinti.",
      detailed: "Apversta Vyriausioji žynė gali rodyti, kad nepaisai savo vidinio balso, arba kad svarbi informacija tebėra paslėpta. Galbūt kasdienybės triukšmas užgožia subtilius signalus, arba vengi pažvelgti į tai, ką jauti, bet nenori pamatyti. Tai kvietimas susikurti tylos ir nuoširdaus apmąstymo erdvę."
    },
    reflection_prompts: [
      "Ką giliai širdyje žinau, bet nenoriu pripažinti?",
      "Kada paskutinį kartą sau leidau tylą ir apmąstymą?",
      "Ką galėčiau atrasti, jei nustočiau ieškoti atsakymų išorėje?"
    ]
  },
  "the-empress": {
    name: "Imperatorė",
    keywords: ["gausa", "puoselėjimas", "kūrybiškumas", "gamta", "vaisingumas"],
    meaning_upright: {
      short: "Augimo, kūrybiškumo ir to, kas svarbu, puoselėjimo laikas.",
      detailed: "Imperatorė reiškia derlingą dirvą kūrybai – nesvarbu, ar tai projektas, santykiai, ar asmeninis augimas. Šios energijos pobūdis yra dosnus, kantrus ir gyvybę teigiantis. Ji kalba apie savęs ir kitų puoselėjimo svarbą, leidžiant dalykams augti savu laiku. Grožis, jausminis malonumas ir ryšys su gamtos pasauliu šiuo metu gali būti ypač reikšmingi."
    },
    meaning_reversed: {
      short: "Kūrybos blokai arba savirūpos ir augimo apleidimas.",
      detailed: "Apversta Imperatorė gali rodyti kūrybinį sąstingį, apleistą savirūpą arba sunkumus puoselėjant tai, kam reikia dėmesio. Galbūt duodi pernelyg daug, neatstatydamas savo atsargų, arba sunku rasti įkvėpimą. Šis kortas kviečia įsivertinti, kas blokuoja natūralų augimą ir ar gerbi savo poreikius."
    },
    reflection_prompts: [
      "Ką puoselėju, ir kam reikia daugiau dėmesio?",
      "Kaip rūpinuosi savo fiziniais ir emociniais poreikiais?",
      "Kur galbūt stabdau natūralią kūrybinę išraišką?"
    ]
  },
  "the-emperor": {
    name: "Imperatorius",
    keywords: ["autoritetas", "struktūra", "stabilumas", "lyderystė", "disciplina"],
    meaning_upright: {
      short: "Tvirtų pamatų kūrimas per discipliną ir aiškias ribas.",
      detailed: "Imperatorius reiškia struktūros, tvarkos ir atsakomybės prisiėmimo galią. Šis kortas kalba apie lyderystę – kitų žmonių ar savo gyvenimo – ir stabilumą, kylantį iš aiškių ribų ir nuolatinių pastangų. Tai apie sistemų, kurios paremia, o ne riboja, kūrimą, ir discipliną laikytis pažadų."
    },
    meaning_reversed: {
      short: "Rigidiškumas, kontrolės problemos arba struktūros trūkumas, kuriantis problemas.",
      detailed: "Apverstas Imperatorius gali rodyti pernelyg didelę kontrolę arba, atvirkščiai, reikalingos struktūros trūkumą. Galbūt autoritetu piktnaudžiaujama, ribos pernelyg griežtos, arba, priešingai, trūksta tvarkos, dėl ko kyla chaosas. Tai kvietimas įsivertinti savo santykį su galia, taisyklėmis ir atsakomybe."
    },
    reflection_prompts: [
      "Kur man reikia daugiau struktūros ar disciplinos savo gyvenime?",
      "Ar esu pernelyg kontroliuojantis, ar nepakankamai prisiimu atsakomybės?",
      "Kaip atrodytų sveikas autoritetas mano situacijoje?"
    ]
  },
  "the-hierophant": {
    name: "Hierofantas",
    keywords: ["tradicija", "vedimas", "institucijos", "įsitikinimai", "konformizmas"],
    meaning_upright: {
      short: "Mokymasis iš nusistovėjusios išminties ir prasmės bendruose įsitikinimuose.",
      detailed: "Hierofantas reiškia tradicijos, mentorystės ir nusistovėjusių žinių sistemų vertę. Šis kortas gali rodyti mokymosi iš tų, kurie šį kelią jau nuėjo, svarbą, arba bendruomenės atradimą per bendrus įsitikinimus ir praktikas. Jis kalba apie vertybių ir principų sistemą, kuri padeda priimti etiškus sprendimus."
    },
    meaning_reversed: {
      short: "Tradicijų klausimas arba jausmas, kad varžo konvencijos.",
      detailed: "Apverstas Hierofantas siūlo reikalą abejoti nusistovėjusiomis normomis arba išsivaduoti iš varžančių konvencijų. Galbūt paveldėti įsitikinimai jau nebepasitarnauja, arba institucinės struktūros jaučiasi slegiančios, o ne palaikančios. Tai kvietimas surasti savo dvasinį ar filosofinį kelią, net jei jis skiriasi nuo daugumos."
    },
    reflection_prompts: [
      "Kurios tradicijos man pasitarnauja, o kurios jaučiasi varžančios?",
      "Kokius paveldėtus įsitikinimus turbūt reikėtų peržvelgti?",
      "Kur man galėtų pasitarnauti vedimas ar mentorystė?"
    ]
  },
  "the-lovers": {
    name: "Įsimylėjėliai",
    keywords: ["santykiai", "pasirinkimai", "derėjimas", "vertybės", "harmonija"],
    meaning_upright: {
      short: "Svarbus pasirinkimas dėl santykių ar vertybių – harmonija per autentiškumą.",
      detailed: "Įsimylėjėliai kalba apie svarbius pasirinkimus, ypač susijusius su santykiais ar pagrindinėmis vertybėmis. Tai nėra vien apie romantiką – tai apie derėjimą tarp to, ką vertini, ir kaip gyveni. Autentiškas ryšys, su kitu žmogumi ar su savo tiesa, kuria šios kortos atstovaujamą harmoniją. Galbūt reikia priimti sprendimą, atspindintį tai, kas iš tikrųjų esi."
    },
    meaning_reversed: {
      short: "Disharmonija, neatitinkančios vertybės arba sudėtinga santykių dinamika.",
      detailed: "Apversti Įsimylėjėliai gali rodyti konfliktą, blogą bendravimą arba atotrūkį tarp tavo vertybių ir veiksmų. Santykiai gali būti įtempti, arba susiduri su pasirinkimu, kurio norėtum išvengti. Šis kortas kviečia ištirti, kas kuria disonansą ir ar reikia kompromiso, ar pokyčio."
    },
    reflection_prompts: [
      "Ar mano santykiai atspindi mano autentiškas vertybes?",
      "Kokio pasirinkimo vengiu arba su kuriuo man sunku susitvarkyti?",
      "Kur yra disharmonija, kuriai reikia dėmesio?"
    ]
  },
  "the-chariot": {
    name: "Vežimas",
    keywords: ["ryžtas", "valios stiprybė", "sėkmė", "kryptis", "kontrolė"],
    meaning_upright: {
      short: "Judėjimas pirmyn su ryžtu ir sutelkta valios stiprybe.",
      detailed: "Vežimas reiškia pergalę per savidiscipliną ir nesvyruojantį susikaupimą. Šis kortas kalba apie priešingų jėgų – konkuruojančių norų, išorinių kliūčių, vidinių konfliktų – suvaldymą ir nukreipimą siekiant aiškaus tikslo. Sėkmė kyla ne iš iššūkių pašalinimo, o iš jų įvaldymo. Kelionei reikia ir drąsos, ir kontrolės."
    },
    meaning_reversed: {
      short: "Krypties trūkumas, kontrolės praradimas arba pažangą stabdančios kliūtys.",
      detailed: "Apverstas Vežimas gali rodyti pasklidusią energiją, motyvacijos praradimą arba išorines aplinkybes, blokuojančias tavo kelią. Galbūt konkuruojantys prioritetai traukia tave į skirtingas puses, arba agresija pakeitė ryžtą. Tai kvietimas iš naujo įvertinti savo kryptį ir susigrąžinti pagreitio kontrolę."
    },
    reflection_prompts: [
      "Kokias priešingas jėgas man reikia suvaldyti?",
      "Ar mano ryžtas sutelktas, ar pasklidęs?",
      "Kas stabdo mano judėjimą pirmyn?"
    ]
  },
  "strength": {
    name: "Stiprybė",
    keywords: ["drąsa", "kantrybė", "atjauta", "vidinė stiprybė", "švelni galia"],
    meaning_upright: {
      short: "Tikroji stiprybė per švelnumą, kantrybę ir atjautų savitvardą.",
      detailed: "Stiprybė primena, kad tikroji galia dažnai labiau panėši į kantrybę ir švelnumą, nei į prievartą. Šis kortas kalba apie impulsų valdymą per supratimą, o ne slopinimą, baimių sutikimą su tyliu pasitikėjimu savimi ir iššūkių sprendimą su atjauta – sau ir kitiems. Vidinė stiprybė nerėkia; ji ištveria."
    },
    meaning_reversed: {
      short: "Savęs abejojimas, neslepiamos emocijos arba vidinis konfliktas, žlugdantis tavo galią.",
      detailed: "Apversta Stiprybė gali rodyti, kad savęs abejojimas graužia tavo pasitikėjimą savimi, arba kad emocijos jaučiasi nepakeliamos ir nekontroliuojamos. Galbūt esi pernelyg kritiškas sau, arba sunku rasti kantrybę, kurios reikalauja situacija. Tai kvietimas iš naujo susisiekti su savo vidiniu atsparumu ir praktikuoti atjautą sau."
    },
    reflection_prompts: [
      "Kur švelnumas galėtų būti veiksmingesnis nei jėga?",
      "Su kokiomis baimėmis esu pasiruošęs susitikti su tyliu pasitikėjimu savimi?",
      "Kaip galiu parodyti sau daugiau atjautos šiuo metu?"
    ]
  },
  "the-hermit": {
    name: "Atsiskyrėlis",
    keywords: ["įsižvalga", "vienatvė", "vedimas", "išmintis", "savęs paieška"],
    meaning_upright: {
      short: "Laikas pasitraukti, apmąstyti ir ieškoti vidinės išminties.",
      detailed: "Atsiskyrėlis reiškia pasitraukimo nuo kasdienybės triukšmo vertę, siekiant gilesnio supratimo. Tai nėra iš baimės gimusi izoliacija, o sąmoningai pasirinkta vienatvė, skirta apmąstymui ir augimui. Kartais atsakymus, kurių ieškome, galima rasti tik tuomet, kai sukuriame erdvę išgirsti save. Šviesa, kurią neši, nušviečia tavo paties kelią."
    },
    meaning_reversed: {
      short: "Izoliacija, tampanti nesveika, arba vengimas reikalingo apmąstymo.",
      detailed: "Apverstas Atsiskyrėlis gali rodyti, kad vienatvė pavirto izoliacija, arba, atvirkščiai, kad vengi situacijos reikalaujamos savistabos. Galbūt pasitraukimas pernelyg toli nuėjo, arba gyvenimo šurmulys neleidžia reikalingo apmąstymo. Tai kvietimas rasti sveiką balansą tarp ryšio ir kontempliacijos."
    },
    reflection_prompts: [
      "Ką galėčiau atrasti, jei skirčiau daugiau laiko apmąstymui?",
      "Ar izoliuojuosi iš išminties, ar iš vengimo?",
      "Kokios vidinės išminties nepripažįstu?"
    ]
  },
  "wheel-of-fortune": {
    name: "Likimo ratas",
    keywords: ["pokytis", "ciklai", "lemtis", "lūžio taškai", "sėkmė"],
    meaning_upright: {
      short: "Gyvenimas sukasi ciklais – ateina pokytis, priimk besisukantį ratą.",
      detailed: "Likimo ratas primena, kad pokytis yra nuolatinis, o sėkmė – cikliška. Kas pakyla, tas nusileidžia, o kas krenta, vėl pakils. Šis kortas gali žymėti svarbų lūžio tašką ar aplinkybių pasikeitimą. Vietoj priešinimosi rato judėjimui, tai kvietimas judėti su juo, pasitikint, kad pokytis tarnauja didesniam dėsniui."
    },
    meaning_reversed: {
      short: "Pasipriešinimas pokyčiui, nesėkmė arba jausmas, kad strigai cikluose.",
      detailed: "Apverstas Ratas gali rodyti pasipriešinimą neišvengiamam pokyčiui, arba jausmą, kad esi įstrigęs pasikartojančiuose modeliuose. Galbūt nesėkmė jaučiasi nepaliaujama, arba kovoji su aplinkybėmis, kurių negali kontroliuoti. Tai kvietimas įsivertinti, kam galiu turėti įtaką, o ką tiesiog turiu priimti ir prie ko prisitaikyti."
    },
    reflection_prompts: [
      "Kokie ciklai mano gyvenime pasiruošę pasikeisti?",
      "Ar priešinuosi pokyčiams, kurie galiausiai yra teigiami?",
      "Kaip galiu veikti su pokyčiu, o ne prieš jį?"
    ]
  },
  "justice": {
    name: "Teisingumas",
    keywords: ["sąžiningumas", "tiesa", "priežastis ir pasekmė", "atskaitomybė", "aiškumas"],
    meaning_upright: {
      short: "Tiesa ir sąžiningumas rodo kelią – veiksmai turi pasekmes.",
      detailed: "Teisingumas reiškia priežasties ir pasekmės principą, atskaitomybę ir tiesos svarbą. Šis kortas gali rodyti, kad situacija bus išsprendžiama sąžiningai, arba kad metas priimti sprendimą, paremtą logika ir etika, o ne emocijomis. Teisingumas prašo būti sąžiningiems sau dėl savo veiksmų ir jų pasekmių."
    },
    meaning_reversed: {
      short: "Neteisingumas, nesąžiningumas arba atsakomybės vengimas.",
      detailed: "Apverstas Teisingumas gali rodyti situacijas, kuriose trūksta sąžiningumo, tiesa yra paslėpta, arba kažkas vengia atsakomybės. Galbūt esi neteisingumo pusėje, arba yra kažkas, dėl ko nesi visiškai sąžiningas. Tai kvietimas įsivertinti, kur reikia atskaitomybės – tavo ar kitų."
    },
    reflection_prompts: [
      "Kokios tiesos vengiu arba ją turiu pripažinti?",
      "Kur man reikia prisiimti daugiau atsakomybės?",
      "Ar yra sprendimas, kurį turiu priimti su aiškesniu sprendimu?"
    ]
  },
  "the-hanged-man": {
    name: "Pakartasis",
    keywords: ["pristabdymas", "atsidavimas", "naujas požiūris", "auka", "paleidimas"],
    meaning_upright: {
      short: "Pristabdymas ir atsidavimas – požiūrio pokytis atskleidžia tai, ko veiksmas negali.",
      detailed: "Pakartasis siūlo, kad kartais pažangai reikia sustojimo. Tai nėra pasyvus pralaimėjimas, o sąmoningas atsidavimas – pasirinkimas pažvelgti visiškai iš kito kampo. Tai, kas atrodo kaip sąstingis, gali būti inkubacija. Judėjimo pirmyn pasiaukojimas gali atskleisti įžvalgas, pakeičiančias visą tavo požiūrį į situaciją."
    },
    meaning_reversed: {
      short: "Nebūtina auka, stabdymasis arba pasipriešinimas reikalingam požiūrio pokyčiui.",
      detailed: "Apverstas Pakartasis gali rodyti, kad nereikalingai stabdosi, aukojiesi taip, kad tai tau nepasitarnauja, arba priešinaisi požiūrio pokyčiui, kuris galėtų padėti. Galbūt metas nustoti laukti ir veikti, arba paklausti, ar dabartinė auka tikrai turi prasmę."
    },
    reflection_prompts: [
      "Ką galėčiau pamatyti, jei pažvelgčiau į šią situaciją visiškai kitaip?",
      "Ar pristabdau produktyviai, ar tiesiog stabdausi?",
      "Ko priešinuosi paleisti?"
    ]
  },
  "death": {
    name: "Mirtis",
    keywords: ["pabaiga", "transformacija", "perėjimas", "paleidimas", "pokytis"],
    meaning_upright: {
      short: "Pabaiga, kuri atveria kelią transformacijai – paleisk seną, kad priimtum naują.",
      detailed: "Mirtis retai reiškia tiesioginę mirtį – ji reiškia ciklo pabaigą, skyriaus uždarymą ir transformaciją, kylančią po paleidimo. Kažkas tavo gyvenime gali reikėti pabaigti, kad galėtų prasidėti kažkas naujo. Šis kortas kviečia paleisti tai, kas jau nebepasitarnauja, pasitikint, kad transformacija, nors kartais skausminga, atveda į atsinaujinimą."
    },
    meaning_reversed: {
      short: "Pasipriešinimas reikalingoms pabaigoms arba baimė pokyčio, blokuojanti transformaciją.",
      detailed: "Apversta Mirtis gali rodyti, kad laikaisi kažko, kam reikia pasibaigti, arba kad baimė pokyčio tave laiko įstrigusį. Galbūt perėjimas nepagrįstai vilkinamas, arba vengi sielvarto, kuris lydi paleidimą. Tai kvietimas įsivertinti, kam laikaisi ir kodėl."
    },
    reflection_prompts: [
      "Kas mano gyvenime turi pasibaigti, kad galėtų prasidėti kažkas naujo?",
      "Ko bijau paleisti?",
      "Kaip priešinuosi transformacijai, kuri jau vyksta?"
    ]
  },
  "temperance": {
    name: "Saikingumas",
    keywords: ["balansas", "saikingumas", "kantrybė", "harmonija", "integracija"],
    meaning_upright: {
      short: "Balanso radimas per kantrybę, saikingumą ir priešybių integraciją.",
      detailed: "Saikingumas kalba apie balanso meną – ne kaip statinę pusiausvyrą, o kaip dinamišką priešingų elementų integraciją. Šis kortas kviečia kantrybei ir saikingumui, siūlydamas, kad ekstremalūs sprendimai šiuo metu galbūt nepasitarnaus. Skirtingų savo asmenybės ar gyvenimo aspektų sumaišymas gali sukurti kažką didesnio nei jų atskirų dalių suma."
    },
    meaning_reversed: {
      short: "Disbalansas, perteklius arba harmonijos trūkumas, trikdantis gyvenimą.",
      detailed: "Apverstas Saikingumas gali rodyti, kad kažkas yra nesubalansuotas – galbūt svyruoji tarp ekstremumų, trūksta kantrybės, arba sunku integruoti priešingas savo gyvenimo dalis. Tai kvietimas įsivertinti, kur reikia saikingumo ir kas trukdo harmonijai."
    },
    reflection_prompts: [
      "Kur mano gyvenime trūksta balanso?",
      "Kokias priešingas jėgas reikia integruoti?",
      "Ar esu pakankamai kantrus su šiuo procesu?"
    ]
  },
  "the-devil": {
    name: "Velnias",
    keywords: ["šešėlis", "prisirišimas", "pavergimas", "materializmas", "pagunda"],
    meaning_upright: {
      short: "Įvertink, kas tave riboja – grandinės, kurias nešiojame, dažnai yra mūsų pačių darinys.",
      detailed: "Velnias kviečia nuoširdžiai įvertinti prisirišimus, priklausomybes ir savo šešėlines puses, kurių nelabai norime pripažinti. Šis kortas dažnai rodo savo paties susikurtus apribojimus – modelius, įsitikinimus ar elgesį, kurie jaučiasi varžantys, bet galėtų būti paleisti. Tai apie pripažinimą, kur atsisakei savo galios ir kokios pagundos tau neleidžia būti laisvam."
    },
    meaning_reversed: {
      short: "Išsivadavimas iš prisirišimų arba pradžia susitikti su savo šešėlinėmis pusėmis.",
      detailed: "Apverstas Velnias gali rodyti pradžią išsivaduoti iš nesveikų prisirišimų ar modelių. Galbūt pradedi aiškiai matyti, kas tave laikė atgal, arba randi drąsos susitikti su nepatogiomis tiesomis apie save. Tai dažnai teigiamas ženklas, kad grandinės pradeda trūkti."
    },
    reflection_prompts: [
      "Prie ko esu prisirišęs, kas galbūt man nepasitarnauja?",
      "Kokias savo šešėlines puses reikia pripažinti?",
      "Kur atidaviau savo galią?"
    ]
  },
  "the-tower": {
    name: "Bokštas",
    keywords: ["sukrėtimas", "staigus pokytis", "atskleidimas", "nubudimas", "griūtis"],
    meaning_upright: {
      short: "Staigus sukrėtimas pašalina klaidingas struktūras – tiesa atsiveria per sukrėtimą.",
      detailed: "Bokštas reiškia staigų, kartais šokiruojantį pokytį, griaunantį struktūras, kurios nebeatlieka savo funkcijos. Nors dažnai nepatogus, šis griovimas galiausiai yra išlaisvinantis. Klaidingi įsitikinimai, nestabilios situacijos ar fasadai sugriūva, atskleidžiant tiesą. Tai, kas pastatyta ant nestabilių pamatų, negali stovėti – ir tai galiausiai yra dovana, net jeigu nesijaučia kaip tokia."
    },
    meaning_reversed: {
      short: "Reikalingo pokyčio vengimas, baimė sukrėtimo arba neišvengiamybės vilkinimas.",
      detailed: "Apverstas Bokštas gali rodyti, kad priešintasi ar vilkinamas neišvengiamas griūties momentas, arba kad sunkiausia trikdančio laikotarpio dalis jau slūgsta. Galbūt mėgini palaikyti struktūras, kurioms reikia sugriūti, arba vidinė transformacija vyksta tyliau. Tai kvietimas įsivertinti, ką paremiate, kas turėtų būti paleista."
    },
    reflection_prompts: [
      "Kokios struktūros mano gyvenime pastatytos ant nestabilių pamatų?",
      "Kokios tiesos vengiu, kuri galbūt jaustųsi trikdanti?",
      "Kaip dabartinis sukrėtimas galėtų pasitarnauti mano augimui?"
    ]
  },
  "the-star": {
    name: "Žvaigždė",
    keywords: ["viltis", "tikėjimas", "atsinaujinimas", "ramybė", "įkvėpimas"],
    meaning_upright: {
      short: "Šviesa tamsoje – viltis, gijimas ir atgimęs tikėjimas yra įmanomi.",
      detailed: "Žvaigždė atneša viltį po sunkumų, primindama, kad gijimas ir atsinaujinimas yra įmanomi. Šis kortas kalba apie tikėjimą – ne būtinai religinį, bet pasitikėjimą didesniu gyvenimo procesu. Po Bokšto griūties Žvaigždė siūlo ramybę ir pažadą, kad aiškumas ir įkvėpimas sugrįš. Leisk sau būti pažeidžiamam ir atviram atsigavimui."
    },
    meaning_reversed: {
      short: "Neviltis, tikėjimo praradimas arba atitrūkimas nuo vilties ir įkvėpimo.",
      detailed: "Apversta Žvaigždė gali rodyti nevilties laikotarpį, tikėjimo praradimą arba atitrūkimą nuo to, kas tave įkvepia. Galbūt sunku įžvelgti šviesą tunelio gale, arba cinizmas pakeitė viltį. Tai kvietimas iš naujo susisiekti su tuo, kas tau teikia prasmę, net mažais žingsniais."
    },
    reflection_prompts: [
      "Kas man teikia viltį, net sunkiais laikais?",
      "Kaip galėčiau iš naujo susisiekti su įkvėpimu?",
      "Koks gijimas man šiuo metu prieinamas?"
    ]
  },
  "the-moon": {
    name: "Mėnulis",
    keywords: ["iliuzija", "baimė", "pasąmonė", "intuicija", "netikrumas"],
    meaning_upright: {
      short: "Ne visada yra taip, kaip atrodo – netikrumą įveik pasitikėdamas gilesniais instinktais.",
      detailed: "Mėnulis nušviečia pasąmonės sritį, kur dalykai ne visada yra tokie, kokiais atrodo. Šis kortas kalba apie iliuzijas, baimes ir pasąmonės bei sapnų ribą. Kažkas galbūt yra paslėpta ar neaišku, ir vien racionali analizė to neatskleis. Pasitikėk savo instinktais, kad jie tave nuvestų per netikrumą, net kai kelias nematomas."
    },
    meaning_reversed: {
      short: "Sumišimas išsiskaidria, slopintos baimės iškyla į paviršių, arba iliuzijos pasitraukia.",
      detailed: "Apverstas Mėnulis gali rodyti, kad sumišimas pradeda išsisklaidyti, arba kad baimės ir nerimas, kuriuos slopinai, kyla į paviršių gijimui. Iliuzijos gali pradėti nukristi, atskleidžiant paslėptą tiesą. Tai dažnai teigiamas ženklas, nors susidūrimas su tuo, kas iškyla, gali jaustis nepatogiai."
    },
    reflection_prompts: [
      "Kokių baimių ar nerimo visiškai nepripažįstu?",
      "Kur galbūt apgaudinėju save ar esu apgaudinėjamas?",
      "Ką man sako intuicija, kuriai protas priešinasi?"
    ]
  },
  "the-sun": {
    name: "Saulė",
    keywords: ["džiaugsmas", "sėkmė", "gyvybingumas", "aiškumas", "teigiamumas"],
    meaning_upright: {
      short: "Aiškumas, šiluma ir džiaugsmas – optimizmo ir autentiškos išraiškos laikas.",
      detailed: "Saulė reiškia aiškumą po sumišimo, džiaugsmą po sunkumų ir šilumą, kylančią iš autentiško gyvenimo. Šis kortas atneša optimizmą, sėkmę ir gyvybingumą. Jis kalba apie nekaltą džiaugsmą būti pilnai savimi, aiškumą, kylantį iš tiesos, ir energiją, kuri tekamai sklinda, kai esi suderintas su savo keliu. Pasidžiauk tuo, kas sekasi gerai."
    },
    meaning_reversed: {
      short: "Laikini nesklandumai, prislopintas entuziazmas arba sunkumas pasiekti džiaugsmą.",
      detailed: "Apversta Saulė gali rodyti, kad teigiami rezultatai vilkinami, arba kad kažkas blokuoja tavo prieigą prie džiaugsmo ir aiškumo. Galbūt savęs abejojimas dėngia tavo šviesą, arba išorinės aplinkybės laikinai šešėliuoja tavo optimizmą. Tai priminimas, kad saulė tebėra ten, net už debesų."
    },
    reflection_prompts: [
      "Kas man teikia tikrą džiaugsmą ir gyvybingumą?",
      "Kur prislopinau savo šviesą?",
      "Kaip galiu išreikšti save autentiškiau?"
    ]
  },
  "judgement": {
    name: "Teismas",
    keywords: ["apmąstymas", "atsiskaitymas", "nubudimas", "atsinaujinimas", "pašaukimas"],
    meaning_upright: {
      short: "Kvietimas pakilti į savo aukštesnį tikslą – sąžiningas savęs vertinimas atveda į atsinaujinimą.",
      detailed: "Teismas reiškia atsiskaitymo ir nubudimo momentą – kvietimą sąžiningai įvertinti savo gyvenimą ir pakilti į savo potencialą. Tai nėra apie nubaudimą, o apie aiškumą: aiškiai pamatyti savo ankstesnius veiksmus, susitaikyti su jais ir pasirinkti judėti į priekį su atnaujintu tikslu. Galbūt artinasi svarbus sprendimas ar atskleidimas."
    },
    meaning_reversed: {
      short: "Savęs abejojimas, pašaukimo ignoravimas arba griežtas savęs vertinimas, blokuojantis atsinaujinimą.",
      detailed: "Apverstas Teismas gali rodyti, kad ignoruoji svarbų pašaukimą, vertini save pernelyg griežtai, arba vengi sąžiningos savistabos, kurios reikalauja šis momentas. Galbūt baimė teismo – savo ar kitų – neleidžia atsiliepti į kvietimą į kažką didesnio."
    },
    reflection_prompts: [
      "Kas mane šaukia, ką galbūt ignoruoju?",
      "Su kuo man reikia susitaikyti iš savo praeities?",
      "Ar esu pernelyg griežtas, ar pernelyg atlaidus savo savęs vertinime?"
    ]
  },
  "the-world": {
    name: "Pasaulis",
    keywords: ["užbaigtumas", "integracija", "pasiekimas", "visuma", "išsipildymas"],
    meaning_upright: {
      short: "Užbaigtas ciklas – pasiekimo šventimas ir naujo skyriaus pradžia.",
      detailed: "Pasaulis reiškia sėkmingai užbaigtą ciklą, išmoktų pamokų integraciją ir visumos jausmą, kylantį iš dalyko atvedimo iki galo. Tai pasiekimo ir išsipildymo momentas, tačiau kartu ir slenkstis – kai vienas skyrius užsidaro, prasideda kitas. Pasidžiauk tuo, ką pasiekei, išlikdamas atviras tam, kas toliau."
    },
    meaning_reversed: {
      short: "Neužbaigtumas, sutrumpinti būdai arba uždelsimas pasiekiant išsipildymo jausmą.",
      detailed: "Apverstas Pasaulis gali rodyti, kad kažkas išlieka neužbaigta, arba kad ieškai uždarumo, kuris dar neatėjo. Galbūt sutrumpinti būdai sutrukdė tikrą integraciją, arba vilkinimas trikdo tavo pasiekimo jausmą. Tai kvietimas įsivertinti, kas neleidžia ciklui užsidaryti."
    },
    reflection_prompts: [
      "Koks ciklas mano gyvenime užsidaro arba pasiruošęs užsidaryti?",
      "Ką pasiekiau, ko visiškai nepripažinau?",
      "Kas liko neužbaigta ir reikalauja dėmesio?"
    ]
  },
  "ace-of-wands": {
    name: "Lazdų Asas",
    keywords: ["įkvėpimas", "nauja pradžia", "potencialas", "kūrybiškumas", "kibirkštis"],
    meaning_upright: {
      short: "Gimsta kūrybinė kibirkštis ir kuriamasis potencialas.",
      detailed: "Lazdų Asas reiškia kūrybinės ugnies gimimą – naują idėją, galimybę ar įkvėpimo proveržį, turintį didžiulį potencialą. Tai kažko jaudinančio pradžia, tačiau jam reikia priežiūros, kad jis augtų. Energija yra žalia ir pilna galimybių, kviečianti drąsiai veikti ir kūrybiškai išreikštis."
    },
    meaning_reversed: {
      short: "Kūrybos blokai, vilkinimai arba neteisingai nukreipta energija.",
      detailed: "Apverstas šis Asas siūlo kūrybinius blokus, klaidingas pradžias arba energiją, kuriai sunku rasti savo išraišką. Galbūt galimybė vilkinama, arba įkvėpimas jaučiasi nepasiekiamas, kas erzina. Apsvarstyk, kas galėtų blokuoti tavo kūrybinę ugnį ir kaip ją iš naujo įžiebti."
    },
    reflection_prompts: [
      "Kokia nauja kūrybinė galimybė bando atsirasti?",
      "Kaip galiu šią kibirkštį paversti kažkuo didesniu?"
    ]
  },
  "two-of-wands": {
    name: "Lazdų Dvejetas",
    keywords: ["planavimas", "ateities vizija", "sprendimai", "atradimas", "kryptis"],
    meaning_upright: {
      short: "Tolesnių žingsnių planavimas ir ateities galimybių numatymas.",
      detailed: "Lazdų Dvejetas kalba apie stovėjimą kryžkelėje su visu pasauliu prieš save. Pradinė kibirkštis liko praeityje, dabar reikia susiplanuoti kelią į priekį. Šis kortas skatina drąsią viziją ir strateginį mąstymą apie tai, kur nori nueiti, kartu kruopščiai apsvarstant skirtingas galimybes."
    },
    meaning_reversed: {
      short: "Baimė nežinomybės, blogas planavimas arba užsisėdėjimas komforto zonoje.",
      detailed: "Apverstas šis kortas gali rodyti baimę palikti komforto zoną, planavimo trūkumą arba sunkumus priimti sprendimus dėl savo krypties. Galbūt vengi platesnio vaizdo arba sunku įsipareigoti kelyje į priekį."
    },
    reflection_prompts: [
      "Kokią ateitį sau įsivaizduoju?",
      "Kas neleidžia man žengti kito žingsnio?"
    ]
  },
  "three-of-wands": {
    name: "Lazdų Trejetas",
    keywords: ["plėtra", "įžvalgumas", "pažanga", "tyrinėjimas", "pagreitis"],
    meaning_upright: {
      short: "Tavo planai įgauna formą – plėtra ir pažanga vyksta.",
      detailed: "Lazdų Trejetas rodo, kad tavo planai įsijudino ir pradeda duoti rezultatus. Plečiasi tavo horizontai, ir dabar gali matyti toliau nei anksčiau. Tai augančio pasitikėjimo ir judėjimo pirmyn laikas, kai galimybės atsiranda iš netikėtų pusių."
    },
    meaning_reversed: {
      short: "Planų vilkinimas, nusivylimas pažanga arba kliūtys plėtrai.",
      detailed: "Apverstas šis kortas rodo kliūtis tavo plėtrai, lauktos pažangos vilkinimą arba nusivylimą plėtros tempu. Galbūt tavo laikas buvo netinkamas, arba reikia iš naujo įvertinti savo požiūrį, prieš tęsiant kelią pirmyn."
    },
    reflection_prompts: [
      "Kaip vystosi mano planai, ir kokie pakeitimai galėtų padėti?",
      "Kokius naujus horizontus esu pasiruošęs tyrinėti?"
    ]
  },
  "four-of-wands": {
    name: "Lazdų Ketvertas",
    keywords: ["šventė", "sugrįžimas namo", "harmonija", "bendruomenė", "svarbus įvykis"],
    meaning_upright: {
      short: "Pasiekimo, harmonijos ir bendruomenės šventė.",
      detailed: "Lazdų Ketvertas reiškia džiugią šventę, dažnai žyminčią svarbų įvykį ar sugrįžimą namo. Šis kortas kalba apie bendruomenės šilumą, priklausymo stabilumą ir pasitenkinimą, pasiekus tai, kas verta švęsti. Skirk laiko pripažinti, kiek toli nuėjai."
    },
    meaning_reversed: {
      short: "Harmonijos trūkumas, jausmas, kad esi nelaukiamas, arba nepilnos šventės.",
      detailed: "Apverstas šis kortas gali rodyti įtampą namuose ar bendruomenėje, šventes, kurios jaučiasi tuščios, arba sunkumą jausti, kad priklausi. Galbūt svarbus įvykis nebuvo tinkamai pripažintas, arba yra disharmonija, kur turėtų būti šventė."
    },
    reflection_prompts: [
      "Kokie pasiekimai verti šventimo?",
      "Kur jaučiuosi labiausiai namuose ir laukiamas?"
    ]
  },
  "five-of-wands": {
    name: "Lazdų Penketas",
    keywords: ["konfliktas", "konkurencija", "įtampa", "nesutarimas", "kova"],
    meaning_upright: {
      short: "Sveika konkurencija arba konfliktas, vedantis prie augimo.",
      detailed: "Lazdų Penketas reiškia konkuruojančių energijų ar požiūrių įtampą. Šis konfliktas nebūtinai yra destruktyvus – jis gali būti kūrybinė trintis, vedanti prie geresnių idėjų. Tačiau jis gali ir rodyti pasklidusias pastangas, ego susidūrimus arba kovas, kurias reikia išsprendinti."
    },
    meaning_reversed: {
      short: "Konflikto vengimas, vidinė kova arba konkurencija, pavirstanti destruktyvi.",
      detailed: "Apverstas šis kortas siūlo konflikto vengimą, kuris tampa nesveikas, vidines kovas su savimi, arba konkurenciją, kuri pasidarė toksiška. Galbūt reikia tiesiai spręsti įtampą, o ne leisti jai pūliuoti."
    },
    reflection_prompts: [
      "Kokių konfliktų vengiu, kuriuos reikia spręsti?",
      "Ar šis konkuravimas man padeda, ar trukdo augti?"
    ]
  },
  "six-of-wands": {
    name: "Lazdų Šeštukas",
    keywords: ["pergalė", "pripažinimas", "sėkmė", "pasitikėjimas savimi", "pagarba"],
    meaning_upright: {
      short: "Viešas pripažinimas ir sėkmė – tavo pastangos švenčiamos.",
      detailed: "Lazdų Šeštukas atneša žinią apie pergalę ir viešą pripažinimą. Tavo sunkus darbas atsiperka, ir kiti tai pastebi. Tai akimirka pasijusti pasididžiavusiam savo pasiekimais ir pasitikinčiu savo gebėjimais, išliekant kuklus sėkmėje."
    },
    meaning_reversed: {
      short: "Pripažinimo trūkumas, savęs abejojimas nepaisant sėkmės, arba ego problemos.",
      detailed: "Apverstas šis kortas gali rodyti, kad sėkmė nepripažįstama, arba kad kovoji su apsišvietėlio sindromu nepaisant pasiekimų. Arba ego gali kliudyti tikram pasiekimui ar ryšiui su kitais."
    },
    reflection_prompts: [
      "Kokios sėkmės visiškai nepripažįstu?",
      "Kaip elgiuosi su pripažinimu – su pagarba ar nepatogiai?"
    ]
  },
  "seven-of-wands": {
    name: "Lazdų Septynetas",
    keywords: ["gynyba", "atkaklumas", "stovėjimas savo pozicijoje", "iššūkis", "drąsa"],
    meaning_upright: {
      short: "Stovėjimas savo pozicijoje prieš iššūkius – drąsa ginant savo vietą.",
      detailed: "Lazdų Septynetas kalba apie gynimą to, ką pasiekei ar tikisi, nuo priešininkų. Gali jaustis apsuptas ar spaudžiamas, bet šis kortas skatina tvirtai stovėti. Tavo pozicija yra verta gynimo, ir turi jėgų tai padaryti."
    },
    meaning_reversed: {
      short: "Jausmas, kad esi nugalėtas, pasidavimas arba kova ne ten, kur reikia.",
      detailed: "Apverstas šis kortas siūlo jausmą, kad esi sutriuškintas priešininkų, svarstai pasiduoti, arba kovoji už dalykus, kurie neverti energijos. Apsvarstyk, ar ši pozicija tikrai verta gynimo, ar strateginis atsitraukimas pasitarnautų geriau."
    },
    reflection_prompts: [
      "Ką ginu, ir ar tai verta kovos?",
      "Kur man reikia stovėti tvirčiau?"
    ]
  },
  "eight-of-wands": {
    name: "Lazdų Aštuonetas",
    keywords: ["greitis", "judėjimas", "spartus veiksmas", "pažanga", "pagreitis"],
    meaning_upright: {
      short: "Sparti judėjimas ir greita pažanga – dalykai vyksta greitai.",
      detailed: "Lazdų Aštuonetas reiškia spartų veiksmą ir greitą pažangą. Dalykai dabar juda greitai, atkeliauja žinios, galima kelionė, kaupiasi pagreitis. Tai laikas pasinaudoti energijos banga, o ne mėginti ją sulėtinti."
    },
    meaning_reversed: {
      short: "Vilkinimai, nusivylimas tempu arba pasklidusi energija.",
      detailed: "Apverstas šis kortas rodo vilkinimus, nesusipratimus ar nusivylimą įvykių tempu. Galbūt dalykai vyksta pernelyg chaotiškai, arba laukta pažanga sustojo. Gali reikėti kantrybės, kol kliūtys pasitrauks."
    },
    reflection_prompts: [
      "Kaip geriausiai galiu prisitaikyti prie dabartinio įvykių tempo?",
      "Kokius vilkinimus patiriu, ir kaip galėčiau juos spręsti?"
    ]
  },
  "nine-of-wands": {
    name: "Lazdų Devynetas",
    keywords: ["atsparumas", "atkaklumas", "ribos", "paskutinė kova", "drąsa"],
    meaning_upright: {
      short: "Atsparumas po iššūkių – paskutinis pastūmimas siekti tikslo.",
      detailed: "Lazdų Devynetas reiškia stiprybę, kylančią iš patirties ir išgyvenimo. Praeisai per iššūkius ir nešioji jų žymes, tačiau tebestovi. Šis kortas skatina atkaklumą – esi arčiau tikslo, nei galbūt jauti."
    },
    meaning_reversed: {
      short: "Išsekimas, paranoja arba sunkumas tęsti.",
      detailed: "Apverstas šis kortas siūlo išsekimą, paranoją arba gynybines sienas, kurios kartu su pavojumi atskiria ir pagalbą. Galbūt esi visiškai išsekęs ir reikia atsigauti, o ne stumtis per jėgą, arba tavo ribos pasidarė pernelyg griežtos."
    },
    reflection_prompts: [
      "Kokius stiprybės rezervus galiu pasinaudoti?",
      "Ar man reikia stumtis pirmyn, ar pasilsėti?"
    ]
  },
  "ten-of-wands": {
    name: "Lazdų Dešimtukas",
    keywords: ["našta", "atsakomybė", "sunkus darbas", "perkrova", "pareiga"],
    meaning_upright: {
      short: "Sunkios naštos nešimas – atsakomybės arba per didelio įsipareigojimo svoris.",
      detailed: "Lazdų Dešimtukas rodo susikaupusių atsakomybių svorį. Galbūt prisiėmei pernelyg daug, arba sėkmė atnešė reikalavimų, kurių nesitikėjai. Nors našta yra reali, šis kortas taip pat klausia, ar visa ji tikrai turi būti tavo nešama."
    },
    meaning_reversed: {
      short: "Mokymasis delegavimo, naštų paleidimas arba atsakomybės vengimas.",
      detailed: "Apverstas šis kortas gali rodyti mokymąsi paleisti nereikalingas naštas, atsakomybių delegavimą arba palengvėjimą nuo perkrovos. Arba jis gali siūlyti, kad vengiamas atsakomybes, kurioms iš tikrųjų reikia dėmesio."
    },
    reflection_prompts: [
      "Kokias naštas nešioju, kurios nėra mano?",
      "Kaip galėčiau delegavti ar atleisti dalį atsakomybės?"
    ]
  },
  "page-of-wands": {
    name: "Lazdų Pažas",
    keywords: ["entuziazmas", "tyrinėjimas", "atradimas", "laisva dvasia", "smalsumas"],
    meaning_upright: {
      short: "Jaunatviškas entuziazmas ir naujų kūrybinių sumanymų jaudulys.",
      detailed: "Lazdų Pažas atspindi jaunatvišką entuziazmą, kūrybinį tyrinėjimą ir drąsą mėginti naujus dalykus. Šios energijos pobūdis – smalsus ir nuotykių ieškantis, nebijantis sekti įkvėpimą, kur jis veda. Galbūt artėja žinia apie naują galimybę."
    },
    meaning_reversed: {
      short: "Krypties trūkumas, skuboti sprendimai arba kūrybos blokai.",
      detailed: "Apverstas šis Pažas gali rodyti pasklidusią energiją, kūrybinių projektų nepabaigtumą, arba entuziazmo viršenybę prieš geras sprendimus. Gali būti polinkis į impulsyvumą, nesvarstant pasekmių."
    },
    reflection_prompts: [
      "Koks naujas nuotykis mane šaukia?",
      "Kaip galėčiau veiksmingiau nukreipti savo entuziazmą?"
    ]
  },
  "knight-of-wands": {
    name: "Lazdų Riteris",
    keywords: ["veiksmas", "nuotykis", "aistra", "impulsyvumas", "energija"],
    meaning_upright: {
      short: "Drąsus veiksmas ir aistringas tikslų siekimas.",
      detailed: "Lazdų Riteris šuoliuoja į priekį su aistra ir pasitikėjimu savimi. Šios energijos pobūdis drąsus, į veiksmą orientuotas ir nebijantis rizikuoti. Nors galingas, šis riteris kartais veikia nepagalvojęs. Kvietimas – suvaldyti šią dinamišką energiją su tam tikru sąmoningumu."
    },
    meaning_reversed: {
      short: "Neapgalvotumas, nusivylimas arba energija be krypties.",
      detailed: "Apversto Riterio energija tampa neapgalvota, pasklidusi arba nuvilta kliūtimis. Gali būti polinkis į agresiją, nekantrumą arba dalykų pradėjimą, neturint įsipareigojimo juos baigti."
    },
    reflection_prompts: [
      "Kur man reikia drąsesnio veiksmo?",
      "Ar veikiu su aistra, ar neapgalvotai?"
    ]
  },
  "queen-of-wands": {
    name: "Lazdų Karalienė",
    keywords: ["pasitikėjimas savimi", "savarankiškumas", "šiluma", "ryžtas", "gyvybingumas"],
    meaning_upright: {
      short: "Pasitikinti lyderystė ir magnetinė šiluma, įkvepianti kitus.",
      detailed: "Lazdų Karalienė atspindi pasitikinčią, gyvybingą energiją, kuri natūraliai pritraukia kitus. Ji vadovauja per įkvėpimą, ne prievartą, sujungdama šilumą su ryžtu. Šis kortas kviečia žengti į savo asmeninę galią, išliekant dosniam ir autentiškam."
    },
    meaning_reversed: {
      short: "Savęs abejojimas, pavydas arba reiklus elgesys.",
      detailed: "Apversta šis Karalienė gali rodyti nepasitikėjimą savimi, paslėptą arogancija, pavydą dėl kitų sėkmės, arba virtimą reikliam, vietoj įkvepiančio. Galbūt pasitikėjimas savimi pavirto savimi susirūpinusiu elgesiu, arba siekiama išorinio pripažinimo autentiškos išraiškos sąskaita."
    },
    reflection_prompts: [
      "Kaip galiu vadovauti su pasitikėjimu savimi ir šiluma vienu metu?",
      "Kur nepasitikėjimas savimi galėtų veikti mano elgesį?"
    ]
  },
  "king-of-wands": {
    name: "Lazdų Karalius",
    keywords: ["lyderystė", "vizija", "verslininkas", "garbė", "drąsus veiksmas"],
    meaning_upright: {
      short: "Vizionieriška lyderystė ir drąsa siekti didelių tikslų.",
      detailed: "Lazdų Karalius reiškia kūrybinės ugnies įvaldymą – vizionierišką lyderystę, įkvepiančią kitus veikti. Šis karalius vadovauja charizma ir drąsia vizija, pasiruošęs apgalvotai rizikuoti dėl reikšmingų tikslų. Sėkmė ateina per autentišką savo unikalių talentų išraišką."
    },
    meaning_reversed: {
      short: "Tironiška lyderystė, nerealūs lūkesčiai arba vizijos praradimas.",
      detailed: "Apversto Karaliaus lyderystė gali tapti viešpataujanti, jo lūkesčiai – nerealūs, arba jo vizija aptemdyta ego. Gali būti polinkis reikalauti, ne įkvėpti, arba praleisti didesnį vaizdą siekiant asmeninės šlovės."
    },
    reflection_prompts: [
      "Kokios vizijos esu šaukiamas vesti?",
      "Ar įkvepiu kitus, ar mėginu juos kontroliuoti?"
    ]
  },

  // ── Cups ───────────────────────────────────────────────────────────────────
  "ace-of-cups": {
    name: "Taurių Asas",
    keywords: ["meilė", "nauji jausmai", "emocinis pabudimas", "intuicija", "atjautimas"],
    meaning_upright: {
      short: "Meilės ir emocinių naujų pradžių antplūdis.",
      detailed: "Taurių Asas reiškia gilaus jausmo gimimą – naują meilę, kūrybinį įkvėpimą ar dvasinį pabudimą. Tavo širdis atsiveria pilniau priimti ir duoti. Tai kvietimas priimti emocinį pažeidžiamumą ir pasitikėti savo jausmų išmintimi."
    },
    meaning_reversed: {
      short: "Emociniai blokai, slopinami jausmai arba sulaikyta meilė.",
      detailed: "Apverstas, šis Asas rodo blokuotas emocijas, sunkumus priimant meilę arba kūrybinį įkvėpimą, kuris neranda išraiškos. Galbūt praeities skauduliai trukdo atvirumui, arba sunku susisiekti su savo emocine puse."
    },
    reflection_prompts: [
      "Kokia nauja emocinė patirtis man gimsta?",
      "Kiek esu atviras duoti ir gauti meilę?"
    ]
  },
  "two-of-cups": {
    name: "Taurių Dvejetas",
    keywords: ["partnerystė", "ryšys", "abipusis traukimas", "vienybė", "pagarba"],
    meaning_upright: {
      short: "Gilus ryšys ir partnerystė, pagrįsta abipuse pagarba.",
      detailed: "Taurių Dvejetas reiškia prasmingą ryšį tarp dviejų žmonių – romantišką ar kitokį. Tai lygių susitikimas, pagrįstas abipuse pagarba ir autentišku traukimu. Šis kortas kalba apie santykių grožį, kuriuose abu žmonės yra matomi ir vertinami."
    },
    meaning_reversed: {
      short: "Disbalansas santykiuose, atitrūkimas arba sulaužyti ryšiai.",
      detailed: "Apverstas, šis kortas nurodo santykius, kurie yra disbalanse, nesusipratimus arba ryšius, praradusius harmoniją. Galbūt vienas žmogus duoda daugiau nei gauna, arba komunikacija sutriko."
    },
    reflection_prompts: [
      "Kurie mano santykiai jaučiasi tikrai subalansuoti?",
      "Kaip galiu gilinti ryšius su kitais?"
    ]
  },
  "three-of-cups": {
    name: "Taurių Trejas",
    keywords: ["šventimas", "draugystė", "bendruomenė", "džiaugsmas", "susibūrimas"],
    meaning_upright: {
      short: "Džiaugsmingas šventimas su draugais ir bendruomene.",
      detailed: "Taurių Trejas yra šventimo, draugystės ir bendruomeniškumo džiaugsmo kortas. Tai apie bendrą laimę, kūrybinį bendradarbiavimą ir tų, kuriems rūpi, paramą. Susibūrimas ar šventimas gali būti artimas."
    },
    meaning_reversed: {
      short: "Izoliacija, gandai arba per didelė ištvirkavimas socialinėse situacijose.",
      detailed: "Apverstas, šis kortas gali rodyti izoliaciją nuo bendruomenės, draugystės, kurios pablogėjo, arba socialinius susibūrimus, kurie jaučiasi tušti ar perdėti. Galbūt gandai ar drama veikia jūsų socialinį ratą."
    },
    reflection_prompts: [
      "Kaip švenčiu gyvenimą su kitais?",
      "Kurioms draugystėms reikia daugiau dėmesio?"
    ]
  },
  "four-of-cups": {
    name: "Taurių Ketvertas",
    keywords: ["apmąstymas", "apatija", "pervertinimas", "nepasitenkinimas", "meditacija"],
    meaning_upright: {
      short: "Apmąstymas ir galimas atitrūkimas nuo prieinamų galimybių.",
      detailed: "Taurių Ketvertas rodo introspekcijos laikotarpį, kuris gali ribotis su apatija. Gali būti taip sutelktas į vidų, kad praleidi siūlomas galimybes. Šis kortas kviečia įsivertinti, ar tavo apmąstymai yra produktyvūs, ar tapo vengimo forma."
    },
    meaning_reversed: {
      short: "Atgimimas iš apatijos, atnaujinta motyvacija arba galimybių išnaudojimas.",
      detailed: "Apverstas, šis kortas siūlo atgimimą iš nepasitenkinimo laikotarpio, praleistų galimybių pamatymą arba atnaujintą motyvaciją po pasitraukimo periodo. Kartais reikėjo tos pertraukos, kad įvertintum tai, kas prieinama."
    },
    reflection_prompts: [
      "Kokias galimybes galiu praleisti?",
      "Ar mano introspekcija man pasitarnauja, ar stabdo?"
    ]
  },
  "five-of-cups": {
    name: "Taurių Penketas",
    keywords: ["sielvartas", "praradimas", "gailestis", "nusivylimas", "gedulas"],
    meaning_upright: {
      short: "Sielvartas dėl praradimo, nepamatant to, kas liko.",
      detailed: "Taurių Penketas reiškia sielvartą, nusivylimą ar gailestį. Nors šie jausmai yra pagrįsti ir turi būti pripažinti, šis kortas taip pat primena, kad galbūt tiek sutelkti į prarastą, jog praleidžiame tai, kas dar yra. Gedulas turi savo vietą, tačiau taip pat reikia pripažinti likusias dovanas."
    },
    meaning_reversed: {
      short: "Priėmimas, atsigavimas po sielvarto arba netikėtų paguodos šaltinių radimas.",
      detailed: "Apverstas, šis kortas rodo judėjimą per sielvartą, praradimo priėmimą arba pradžią matyti gėrį, kuris liko. Intensyvaus gedulo laikotarpis gali praeiti, suteikdamas erdvę gijimui."
    },
    reflection_prompts: [
      "Kokį praradimą vis dar apmaudu?",
      "Kokias dovanas galiu praleisti savo sielvarte?"
    ]
  },
  "six-of-cups": {
    name: "Taurių Šešetas",
    keywords: ["nostalgija", "nekaltumas", "vaikystė", "susitikimas iš naujo", "prisiminimai"],
    meaning_upright: {
      short: "Saldi nostalgija ir brangintų prisiminimų paguoda.",
      detailed: "Taurių Šešetas neša nostalgijos saldumą – brangintus prisiminimus, vaikystės nekaltumą ar susitikimus su žmonėmis iš praeities. Šis kortas kviečia semtis paguodos iš teigiamų prisiminimų, kartu klausiant, ar nostalgija yra gydanti, ar pabėgimas."
    },
    meaning_reversed: {
      short: "Gyvenimas praeityje, įstrigimas vaikystės modeliuose arba nesveika nostalgija.",
      detailed: "Apverstas, šis kortas siūlo įstrigimą praeityje, idealizavimą to, kas buvo, arba vaikystės modelius, kurie jau nebepasitarnauja. Galbūt nostalgija tapo pabėgimu nuo dabartinių iššūkių, kuriems reikia dėmesio."
    },
    reflection_prompts: [
      "Iš kokių praeities prisiminimų semiuosi paguodos?",
      "Ar naudoju nostalgiją dabartybei vengti?"
    ]
  },
  "seven-of-cups": {
    name: "Taurių Septynetas",
    keywords: ["pasirinkimai", "fantazija", "iliuzija", "svajonės", "galimybės"],
    meaning_upright: {
      short: "Daugybė pasirinkimų ir galimybių – bet saugokis iliuzijų.",
      detailed: "Taurių Septynetas pateikia stulbinantį galimybių spektrą, bet įspėja, kad ne viskas, kas blizga, yra auksas. Šis kortas kviečia skirti tikras galimybes nuo tuščių svajonių. Svajonės turi vertę, tačiau taip pat ir aiškus tikrovės įvertinimas."
    },
    meaning_reversed: {
      short: "Aiškumas, apsisprendimas arba pervargimas nuo per daug galimybių.",
      detailed: "Apverstas, šis kortas gali rodyti iliuzijų praregėjimą, pagaliau priimtą sprendimą arba, atvirkščiai, paralyžių nuo per daugelio galimybių. Rūkas gali sklaidytis, atskleidžiant, kurios galimybės tikrai vertos dėmesio."
    },
    reflection_prompts: [
      "Kurios mano svajonės yra realistiškos, o kurios – fantazijos?",
      "Kokio sprendimo vengiu?"
    ]
  },
  "eight-of-cups": {
    name: "Taurių Aštuonetas",
    keywords: ["išvykimas", "pasitraukimas", "tiesos ieškojimas", "nusivylimas", "kelionė"],
    meaning_upright: {
      short: "Pasitraukimas nuo to, kas nebepildo, ieškant kažko gilesnio.",
      detailed: "Taurių Aštuonetas reiškia sunkų sprendimą palikti ką nors – net tai, į ką investavai – nes tai nebetenkina. Ši kelionė dažnai yra vieniša ir neaiški, tačiau kažkas gilesnio ragina judėti į priekį. Kartais pasitraukimas yra drąsos veiksmas."
    },
    meaning_reversed: {
      short: "Baimė palikti, betikslis klajojimas arba vengimas būtino pasitraukimo.",
      detailed: "Apverstas, šis kortas siūlo sunkumus paliekant netenkančią situaciją, klajojimą be tikslo arba likimą ten, kur nepriklausai, iš baimės. Galbūt dar nerasta drąsa žengti tolyn."
    },
    reflection_prompts: [
      "Kame likau, nors žinau, kad tai man nebepasitarnauja?",
      "Kokios gilesnės tiesos ieškau?"
    ]
  },
  "nine-of-cups": {
    name: "Taurių Devynetas",
    keywords: ["pasitenkinimas", "džiaugsmas", "norų išsipildymas", "dėkingumas", "malonumas"],
    meaning_upright: {
      short: "Gilus pasitenkinimas ir išsipildę norai – pasitenkinimo laikas.",
      detailed: "Taurių Devynetas tradiciškai yra 'norų kortas' – pasitenkinimo, džiaugsmo ir išsipildančių norų ženklas. Tai laikas vertinti tai, ką turi, jaustis tikru dėkingumu už gyvenimo gerumą. Emocinis pasitenkinimas yra pasiekiamas."
    },
    meaning_reversed: {
      short: "Nepasitenkinimas nepaisant to, ko norėjai, arba vidinis tuštumas.",
      detailed: "Apverstas, šis kortas gali rodyti, kad gavi tai, ko norėjai, bet tai neatneša laukiamo pasitenkinimo, materializmą, slepiančią vidinį tuštumą, arba dovanų nevertinamą. Tikras pasitenkinimas gali reikalauti žvelgti toliau nei paviršutiniški malonumai."
    },
    reflection_prompts: [
      "Už ką šiuo metu esu tikrai dėkingas?",
      "Ar vertinu tai, ką turiu?"
    ]
  },
  "ten-of-cups": {
    name: "Taurių Dešimtukas",
    keywords: ["harmonija", "šeima", "emocinis pasitenkinimas", "laimė", "darna"],
    meaning_upright: {
      short: "Visiškas emocinis pasitenkinimas ir harmoningi santykiai.",
      detailed: "Taurių Dešimtukas reiškia aukščiausią emocinį pasitenkinimą – harmoningus santykius, šeimos laimę ir visišką savo gyvenimo bei širdies troškimų dermę. Tai apie ilgalaikį pasitenkinimą, o ne trumpalaikį malonumą."
    },
    meaning_reversed: {
      short: "Šeimos nesantaika, sulaužytos svajonės arba atitrūkimas nuo artimų žmonių.",
      detailed: "Apverstas, šis kortas rodo disharmoniją artimuose santykiuose, šeimyninis konfliktas arba atotrūkis tarp idealo ir emocinio gyvenimo tikrovės. Galbūt laimės paveikslas, kurio siekei, nesutampa su tuo, kas iš tiesų pildo."
    },
    reflection_prompts: [
      "Kaip iš tikrųjų atrodo emocinis pasitenkinimas man?",
      "Kaip galiu sukurti daugiau harmonijos savo santykiuose?"
    ]
  },
  "page-of-cups": {
    name: "Taurių Pažas",
    keywords: ["kūrybiškumas", "intuicija", "jautrumas", "svajotojas", "žinutės"],
    meaning_upright: {
      short: "Kūrybinis įkvėpimas ir emocinis atvirumas – svajotojo dvasia.",
      detailed: "Taurių Pažas neša kūrybinį įkvėpimą, intuityvias žinutes ir atvirumą emocinei patirčiai. Ši energija yra vaizduotinga ir jautri, dažnai atnešanti netikėtų idėjų ar emocinių įžvalgų. Žinutė apie meilę ar kūrybinę galimybę gali ateiti."
    },
    meaning_reversed: {
      short: "Emocinis nebrandumas, kūrybiniai blokai arba pabėgimas per fantastiką.",
      detailed: "Apverstas, šis Pažas gali rodyti emocinį nebrandumą, kūrybinius blokus arba polinkį bėgti nuo tikrovės per fantastiką. Jautrumas gali virsti hiperjautrumu, arba vaizduotė atsitraukė nuo praktinės tikrovės."
    },
    reflection_prompts: [
      "Kokią kūrybinę ar intuityvią žinutę gaunu?",
      "Kaip galiu suderinti vaizduotę su tikrove?"
    ]
  },
  "knight-of-cups": {
    name: "Taurių Riteris",
    keywords: ["romantika", "žavesys", "vaizduotė", "idealizmas", "grožis"],
    meaning_upright: {
      short: "Širdies balso sekimas ir svajonių siekimas romantišku idealizmu.",
      detailed: "Taurių Riteris seka širdies raginimu romantišku idealizmu ir meniniu jautrumu. Ši energija siekia grožio ir prasmės, dažnai atnešant meilės ar kūrybinės galimybės pasiūlymus. Kvietimas – gerbti savo svajones išliekant žemėje."
    },
    meaning_reversed: {
      short: "Nerealūs lūkesčiai, nuotaikingumas arba nusivylimas meile.",
      detailed: "Apverstas, šio Riterio idealizmas gali tapti nepraktišku, jo žavesys – manipuliaciniu, arba jautrumas virsti nuotaikingumu. Galbūt lūkesčiai per romantiški, kad būtų realistiški, arba grožio siekimas tapo paviršutinišku."
    },
    reflection_prompts: [
      "Kokios svajonės mane ragina siekti?",
      "Ar mano lūkesčiai yra realistiški?"
    ]
  },
  "queen-of-cups": {
    name: "Taurių Karalienė",
    keywords: ["atjautimas", "intuicija", "emocinis gilumas", "puoselėjimas", "ramybė"],
    meaning_upright: {
      short: "Gili emocinė išmintis ir puoselėjantis atjautimas sau ir kitiems.",
      detailed: "Taurių Karalienė įkūnija emocinį intelektą, intuityvią išmintį ir gilų atjautimą. Ji puoselėja neprarasdama savęs, jaučia giliai išlaikydama ribas ir pasitiki savo vidiniu žinojimu. Šis kortas kviečia kreiptis į savo emocinę išmintį."
    },
    meaning_reversed: {
      short: "Emocinis pervargimas, kodependencija arba atitrūkimas nuo jausmų.",
      detailed: "Apversta, šia Karalienė gali rodyti emocinį pervargimą – savo ar kitų – ribų praradimą rūpinantis, arba atitrūkimą nuo jausmų kaip apsaugą. Galbūt puoselėjimas tapo kodependentišku, o ne sveiku."
    },
    reflection_prompts: [
      "Kaip galiu labiau pasitikėti savo emocine išmintimi?",
      "Ar puoselėju kitus savo sąskaita?"
    ]
  },
  "king-of-cups": {
    name: "Taurių Karalius",
    keywords: ["emocinis balansas", "diplomatija", "atjautimas", "ramybė", "meistriškumas"],
    meaning_upright: {
      short: "Emocijų meistriškumas – vadovavimas rami išmintimi ir atjaučiančiu buvimu.",
      detailed: "Taurių Karalius įvaldė savo emocinę karalystę jos neslopindamas. Jis vadovauja rami išmintimi, reaguoja, o ne reaguoja impulsyviai, ir sukuria saugią erdvę kitų jausmams. Tai emocinis intelektas brandžia forma – jaučiant giliai, išliekant subalansuotam."
    },
    meaning_reversed: {
      short: "Emocinis manipuliavimas, nepastovumas arba jausmų slopinimas.",
      detailed: "Apverstas, šis Karalius gali rodyti emocinį manipuliavimą, nepastovias nuotaikas po ramaus paviršiaus arba jausmų slopinimą, kol jie sprogsta. Galbūt emocijos naudojamos kaip įrankiai, o ne gerbiamos kaip tikra patirtis."
    },
    reflection_prompts: [
      "Kaip gerai valdau savo emocines reakcijas?",
      "Ar reiškiu, ar slopinu savo tikrus jausmus?"
    ]
  },

  // ── Swords ─────────────────────────────────────────────────────────────────
  "ace-of-swords": {
    name: "Kardų Asas",
    keywords: ["aiškumas", "proveržis", "tiesa", "protinis aiškumas", "naujos idėjos"],
    meaning_upright: {
      short: "Aiškumo proveržis ir tiesos galia.",
      detailed: "Kardų Asas reiškia protinio aiškumo proveržio akimirką – sumaišties pjaustymą, kad tiesa būtų matoma aiškiai. Tai naujo supratimo, idėjos ar perspektyvos gimimas, turintis galią viską pakeisti. Protas yra aštrus ir pasiruošęs ryžtingiems veiksmams."
    },
    meaning_reversed: {
      short: "Sumaištis, nesusikalbėjimas arba destruktyvus intelekto naudojimas.",
      detailed: "Apverstas, šis Asas siūlo proto sumaištį, nesusikalbėjimą arba destruktyvų aštrių žodžių ir griežtų sprendimų potencialą. Galbūt aiškumas yra sunkiai pasiekiamas, arba intelektas naudojamas kaip ginklas, o ne supratimo įrankis."
    },
    reflection_prompts: [
      "Kokia tiesa tampa man aiški?",
      "Kaip naudoju – arba piktnaudžiauju – savo protiniu pajėgumu?"
    ]
  },
  "two-of-swords": {
    name: "Kardų Dvejetas",
    keywords: ["neryžtingumas", "aklavietė", "neigimas", "blokuotos emocijos", "sunkus pasirinkimas"],
    meaning_upright: {
      short: "Sunkus sprendimas, reikalaujantis pažvelgti į tai, ko nenorėtum matyti.",
      detailed: "Kardų Dvejetas reiškia įstrigimą kryžkelėje, dažnai todėl, kad abi galimybės atrodo vienodai pagrįstos ar sunkios. Gali būti sąmoningas situacijos vengimas žvelgti aiškiai. Sprendimas turi būti priimtas, tačiau pirmiausia reikia nuimti raiščius nuo akių."
    },
    meaning_reversed: {
      short: "Išryškėjanti informacija, sprendimas arba pervargimas nuo per daug informacijos.",
      detailed: "Apverstas, šis kortas siūlo aklavietės sprendimą – per naują informaciją, priverstą sprendimą ar pervargimą nuo per daug matomo vienu metu. Raiščiai nuo akių nukrinta, ar esi tam pasiruošęs, ar ne."
    },
    reflection_prompts: [
      "Kokio sprendimo vengiu?",
      "Ko atsisakau matyti?"
    ]
  },
  "three-of-swords": {
    name: "Kardų Trejas",
    keywords: ["širdgėla", "sielvartas", "skausmas", "skausminga tiesa", "išdavystė"],
    meaning_upright: {
      short: "Širdgėla ir skausmas susiduriant su sunkiomis tiesomis.",
      detailed: "Kardų Trejas reiškia širdgėlą, sielvartą arba skausmo, kurį sukelia sunki tiesa, konfrontavimą. Šis skausmas yra tikras ir pagrįstas – kortas jo nemažina. Tačiau kartais tiesos kardas, nors ir skausmingas, yra būtinas gijimui. Leisk sau gedėti tai, ko reikia gedėti."
    },
    meaning_reversed: {
      short: "Gijimas po širdgėlos, skausmo paleidimas arba slopinamas sielvartas.",
      detailed: "Apverstas, šis kortas gali rodyti gijimo nuo praeities skaudulio pradžią, seno skausmo paleidimą arba sielvartą, kuris buvo slopinamas ir kuriam reikia išraiškos. Kartais reikia visiškai pajusti skausmą, kad galėtume jį paleisti."
    },
    reflection_prompts: [
      "Kokį skausmą nešiojuosi, kuris turi būti pripažintas?",
      "Ar leidžiu sau gedėti, ar slopinu?"
    ]
  },
  "four-of-swords": {
    name: "Kardų Ketvertas",
    keywords: ["poilsis", "atgavimas", "apmąstymas", "pasitraukimas", "atstatymas"],
    meaning_upright: {
      short: "Būtinas poilsio, atsigavimo ir proto atstatymo laikotarpis.",
      detailed: "Kardų Ketvertas ragina pailsėti ir pasitraukti – ne pasiduoti, bet strategiškai atsitraukti jėgoms atgauti. Po protinio ar fizinio išsekimo ši pauzė yra būtina atstatymui. Kartais geriausias veiksmas yra joks veiksmas; protui reikia tylos, kad gytu."
    },
    meaning_reversed: {
      short: "Neramumas, perdegimas arba per ankstyvas grįžimas prie veiklos.",
      detailed: "Apverstas, šis kortas siūlo nenorą ilsėtis, nerimastingumą atsigavimo metu arba grįžimą prie veiklos prieš tikrą atsigavimą. Galbūt pertrauka užtruko per ilgai, arba save stumiama, kai reikėtų atsigauti."
    },
    reflection_prompts: [
      "Kokio poilsio reikia mano protui ar kūnui?",
      "Ar priešinuosi, ar skubinu būtiną atsigavimą?"
    ]
  },
  "five-of-swords": {
    name: "Kardų Penketas",
    keywords: ["konfliktas", "pralaimėjimas", "tuščia pergalė", "išdavystė", "praradimas"],
    meaning_upright: {
      short: "Konfliktas, kuriame pergalė kainuoja per brangiai.",
      detailed: "Kardų Penketas reiškia konfliktą, kuriame pergalė jaučiasi tuščia – galėjai laimėti ginčą, bet praradai kažką svarbesnio. Šis kortas klausia, ar kova verta žalos santykiams ar savigarbai. Kartais išmintingas pasirinkimas yra pasitraukti."
    },
    meaning_reversed: {
      short: "Susitaikymas po konflikto, mokymasis iš pralaimėjimo arba besitęsiantis pasipiktinimas.",
      detailed: "Apverstas, šis kortas gali rodyti susitaikymą po ginčo, vertingų pamokų iš pralaimėjimo mokymąsi arba pasipiktinimą, kuris lieka iš praeities konfliktų. Galbūt laikas susitaikyti arba priimti, kad kai kurių kovų neturėjo vykti."
    },
    reflection_prompts: [
      "Dėl ko kovoju, ar tai verta kainos?",
      "Kuriems konfliktams reikia sprendimo ar paleidimo?"
    ]
  },
  "six-of-swords": {
    name: "Kardų Šešetas",
    keywords: ["perėjimas", "judėjimas į priekį", "palikimas", "kelionė", "gijimas"],
    meaning_upright: {
      short: "Judėjimas link ramesnių vandenų – perėjimas nuo sunkumų.",
      detailed: "Kardų Šešetas reiškia perėjimą nuo audringo vandens prie ramesnių krantų. Nors kartu neši praeities sunkumų bagažą, judi link gijimo. Ši kelionė gali būti sunki, bet būtina – kartais reikia palikti kažką, kad rastum ramybę."
    },
    meaning_reversed: {
      short: "Sunkumas judėti į priekį, pasipriešinimas būtinam pokyčiui arba grįžimas prie senų modelių.",
      detailed: "Apverstas, šis kortas siūlo sunkumus paliekant tai, ką reikia palikti, pasipriešinimą būtiniems perėjimams arba grįžimą į neramias situacijas, iš kurių manei ištrūkęs. Galbūt kelionė į gijimą vis atidedama."
    },
    reflection_prompts: [
      "Kokią sunkią situaciją esu pasiruošęs palikti?",
      "Kas trukdo man judėti link ramesnių vandenų?"
    ]
  },
  "seven-of-swords": {
    name: "Kardų Septynetas",
    keywords: ["apgaulė", "strategija", "slapta veika", "gudrumas", "pabėgimas nuo pasekmių"],
    meaning_upright: {
      short: "Strategija ir gudrumas – bet saugokis apgaulės, savo ar kitų.",
      detailed: "Kardų Septynetas kalba apie strategiją ir kartais būtiną gudrumą – tačiau taip pat įspėja apie apgaulę. Galbūt kažkas nežaidžia sąžiningai, arba esi pagundytas imtis trumpinamų kelių, kurie kompromituoja sąžiningumą. Ne visos kovos laimimos tiesiogine konfrontacija, bet apsvarstyk savo požiūrio etiką."
    },
    meaning_reversed: {
      short: "Apgaulė atskleista, atvirumas arba nepavykę planai.",
      detailed: "Apverstas, šis kortas dažnai rodo, kad paslėpti veiksmai išaiškėja – planai žlunga, paslaptys atskleidžiamos arba atsiranda galimybė prisipažinti prieš sugaunant. Galbūt sąžiningumas, nors ir sunkesnis, yra geresnis kelias."
    },
    reflection_prompts: [
      "Kur galiu apgaudinėti save ar kitus?",
      "Ar mano strategija etiška, ar imu trumpinamuosius kelius?"
    ]
  },
  "eight-of-swords": {
    name: "Kardų Aštuonetas",
    keywords: ["suvaržymas", "aukos mentalitetas", "saviįspausti apribojimai", "įstrigimas", "baimė"],
    meaning_upright: {
      short: "Jautimasis įstrigusiu aplinkybėmis – dažnai labiau nei iš tikrųjų.",
      detailed: "Kardų Aštuonetas rodo jautimąsi įstrigusiu, suvaržytu ar bejėgiu – tačiau dažnai ryšiai labiau psichologiniai nei fiziniai. Baimė, neigiamas mąstymas ar aukos mentalitetas gali laikyti tave įstrigusį, kai judėjimas iš tikrųjų yra įmanomas. Raiščiai gali būti nuimti; išėjimas egzistuoja."
    },
    meaning_reversed: {
      short: "Išsilaisvinimas nuo apribojimų, galimybių matymas arba laikinas palengvėjimas.",
      detailed: "Apverstas, šis kortas rodo pradedant matyti per saviįspaustas ribas, randant kelius iš atrodančiai įstrigusių situacijų arba laikiną palengvėjimą nuo apribojimų jausmo. Kalėjimas dažniausiai buvo daugiausia mentalinis."
    },
    reflection_prompts: [
      "Kokius apribojimus galbūt pats sau sprendžiu?",
      "Kokių galimybių nematau dėl baimės?"
    ]
  },
  "nine-of-swords": {
    name: "Kardų Devynetas",
    keywords: ["nerimas", "rūpestis", "košmarai", "neviltis", "baimė"],
    meaning_upright: {
      short: "Nerimas ir rūpestis, sunkiai slegiантis, dažnai tamsios valandos.",
      detailed: "Kardų Devynetas reiškia rūpesčio, nerimo ar kaltės svorį, kuris neleidžia miegoti. Protinis skausmas yra tikras, tačiau dažnai tai, ko bijome, yra blogiau nei tikrovė. Šis kortas pripažįsta tavo kančią, tačiau švelniai siūlo, kad kardai virš tavo galvos gali ir nenukrist, kaip bijai."
    },
    meaning_reversed: {
      short: "Nerimas pradeda silpnėti, kreipimasis pagalbos arba mokymasis valdyti rūpestį.",
      detailed: "Apverstas, šis kortas gali rodyti nerimo silpnėjimą, rūpesčio valdymo būdų radimą ar kreipimąsi pagalbos, kurios reikia. Galbūt supranti, kad tavo baisiausios baimės neišsipildė."
    },
    reflection_prompts: [
      "Kokie rūpesčiai neleidžia man miegoti?",
      "Kiek mano baimė pagrįsta tikrove, o kiek – vaizduote?"
    ]
  },
  "ten-of-swords": {
    name: "Kardų Dešimtukas",
    keywords: ["pabaiga", "dugnas", "išdavystė", "praradimas", "skausmingos pabaigos"],
    meaning_upright: {
      short: "Skausminga pabaiga – tačiau ir pažadas, kad blogiausia praėjo.",
      detailed: "Kardų Dešimtukas rodo skausmingą pabaigą, visišką pralaimėjimą ar dugną. Nors šis vaizdas yra grubus, yra paslėpta žinutė: kai esi dugne, vienintelė kryptis – aukštyn. Ši pabaiga, kad ir kokia skausminga, atveria kelią naujoms pradžioms. Aušra matoma horizonte."
    },
    meaning_reversed: {
      short: "Atsigavimas prasideda, išgyvenimas blogiausio arba atsisakymas paleisti skausmą.",
      detailed: "Apverstas, šis kortas gali rodyti pradedant atsigauti nuo sutrikusio smūgio, išgyvenimą to, kas, manei, tave sunaikins, arba skausmo pratęsimą, atsisakant priimti, kad kažkas baigėsi."
    },
    reflection_prompts: [
      "Kokiai skausmingai pabaigai susiduriu ar nuo kurios atsigaunu?",
      "Ar galiu pamatyti, kad ši pabaiga gali atverti erdvę naujoms pradžioms?"
    ]
  },
  "page-of-swords": {
    name: "Kardų Pažas",
    keywords: ["smalsumas", "neramumas", "protinė energija", "budrumas", "naujos idėjos"],
    meaning_upright: {
      short: "Protinis smalsumas ir greitas naujų idėjų entuziazmas.",
      detailed: "Kardų Pažas neša aštrią protinę energiją – smalsumą, greitą mąstymą ir užsidegimą žiniomis. Ši energija yra budri ir klausianti, galbūt atnešanti naujienas ar naują perspektyvą. Čia taip pat yra neramumo – proto, kuris visada aktyvus ir pasiruošęs įsitraukti."
    },
    meaning_reversed: {
      short: "Pasklidęs mąstymas, gandai arba žodžių naudojimas neapgalvotai.",
      detailed: "Apverstas, šis Pažas gali rodyti pasklidusią protinę energiją, gandus ar žodžių naudojimą kaip ginklo, neapgalvojant jų poveikio. Galbūt yra polinkis į cinizmą ar intelektualinę aroganciją, kuri kenkia tikram supratimui."
    },
    reflection_prompts: [
      "Ko esu smalsus, noriu mokytis ar suprasti?",
      "Ar naudoju savo žodžius ir idėjas konstruktyviai?"
    ]
  },
  "knight-of-swords": {
    name: "Kardų Riteris",
    keywords: ["veiksmas", "ambicija", "ryžtas", "ryžtingumas", "greitis"],
    meaning_upright: {
      short: "Greiti veiksmai ir ryžtingas tiesos ar tikslų siekimas.",
      detailed: "Kardų Riteris veržiasi į priekį su aršiu ryžtu ir protiniu aštrumu. Ši energija yra greita, ambicinga ir nebijanti kalbėti tiesą ar ryžtingai siekti tikslų. Nors galinga, šis riteris kartais gali pamiršti apsvarstyti savo poveikį, skubant į priekį."
    },
    meaning_reversed: {
      short: "Neapgalvotas elgesys, nekantrumas arba pasklidusi kryptis.",
      detailed: "Apverstas, šio Riterio greitis tampa neapgalvotas, jo ryžtas virsta atkaklumu arba kryptis tampa padriku. Galbūt žodžiai tariami neapgalvojant jų poveikio, arba ambicija viršijo išmintį."
    },
    reflection_prompts: [
      "Kur man reikia būti ryžtingesniam?",
      "Ar judėju į priekį apgalvotai ar neapgalvotai?"
    ]
  },
  "queen-of-swords": {
    name: "Kardų Karalienė",
    keywords: ["suvokimas", "aiškios ribos", "nepriklausomybė", "sąžininga komunikacija", "atskyrimas"],
    meaning_upright: {
      short: "Aiškus suvokimas ir sveikų ribų išmintis.",
      detailed: "Kardų Karalienė mato aiškiai ir komunikuoja sąžiningai, net kai tiesa yra sunki. Ji palaiko nepriklausomybę ir sveikas ribas, vertindama aiškumą labiau nei patogumą. Jos išmintis kyla iš patirties, įskaitant skausmą, kuris ją paaštrino, bet ne sukietino."
    },
    meaning_reversed: {
      short: "Šaltumas, kartėlis arba per griežtas vertinimas.",
      detailed: "Apversta, šios Karalienės aiškumas gali tapti šaltumu, jos ribos – per griežtos, arba sąžiningumas – grubus, o ne naudingas. Galbūt praeities skausmas sukėlė kartėlį, arba savęs apsauga virto izoliacija nuo tikro ryšio."
    },
    reflection_prompts: [
      "Kur man reikia aiškesnių ribų?",
      "Ar esu sąžiningas, ar grubus savo komunikacijoje?"
    ]
  },
  "king-of-swords": {
    name: "Kardų Karalius",
    keywords: ["intelektinė galia", "autoritetas", "tiesa", "teisingumas", "aiškumas"],
    meaning_upright: {
      short: "Proto meistriškumas – aiškus mąstymas ir etiškas autoritetas.",
      detailed: "Kardų Karalius reiškia intelektinį meistriškumą ir autoritetą, kylantį iš aiškaus mąstymo ir etinių standartų. Jis priima sprendimus remdamasis tiesa ir principais, o ne emocijomis ar populiarumu. Tai teisingo sprendimo ir strateginės išminties energija."
    },
    meaning_reversed: {
      short: "Valdžios piktnaudžiavimas, šaltas manipuliavimas arba tironiškas mąstymas.",
      detailed: "Apverstas, šis Karalius gali naudoti savo intelektinę galią manipuliacijai, tapti tironišku vertinimuose arba supainioti standų mąstymą su aiškumu. Galbūt autoritetas tapo autoritariniu, arba logika naudojama pateisinti tai, ką širdis žino esant neteisingą."
    },
    reflection_prompts: [
      "Kur man reikia mąstyti aiškiau ar etiškiau?",
      "Ar naudoju savo protinę galią išmintingai ar manipuliatyviai?"
    ]
  },

  // ── Pentacles ──────────────────────────────────────────────────────────────
  "ace-of-pentacles": {
    name: "Monetų Asas",
    keywords: ["galimybė", "klestėjimas", "nauja veikla", "įgyvendinimas", "gausa"],
    meaning_upright: {
      short: "Nauja galimybė materialiniam klestėjimui ar praktiniam pasiekimui.",
      detailed: "Monetų Asas reiškia materialinės galimybės sėklą – naują darbą, finansinę galimybę ar praktinę veiklą su tikru potencialu. Tai kažko, kas gali išaugti į apčiuopiamą gausą, jei kruopščiai puoselėjama, pradžia. Pasiūlymas yra tikras; kūrimo darbas laukia."
    },
    meaning_reversed: {
      short: "Praleistos galimybės, blogas planavimas arba finansiniai sunkumai.",
      detailed: "Apverstas, šis Asas gali rodyti praleistą galimybę, blogą planavimą, kenkiantį potencialiai sėkmei, ar finansinius sunkumus. Galbūt galimybė nėra tokia tvirta, kaip atrodo, arba nesi pasiruošęs dirbti, kad ją įgyvendintum."
    },
    reflection_prompts: [
      "Kokia nauja galimybė man atsiveria?",
      "Ar esu pasiruošęs dirbti, kad ją paverčiau tikrove?"
    ]
  },
  "two-of-pentacles": {
    name: "Monetų Dvejetas",
    keywords: ["balansas", "prisitaikymas", "žongliravimas", "lankstumas", "prioritetai"],
    meaning_upright: {
      short: "Keleto prioritetų žongliravimas prisitaikant ir maloniai.",
      detailed: "Monetų Dvejetas reiškia balanso meną – keleto atsakomybių valdymą, prisitaikymą prie besikeičiančių aplinkybių ir dalykų judėjimą, kai gyvenimas jaučiasi kaip žongliravimas. Lankstumas ir prioritetų nustatymas yra svarbūs; gali susitvarkyti, jei liekate judrūs."
    },
    meaning_reversed: {
      short: "Pervargimas, blogas laiko valdymas arba atsakomybių apleidimas.",
      detailed: "Apverstas, šis kortas siūlo, kad žongliravimas tampa pervargusiems, prioritetai supainioti arba kai kurie kamuoliai numestas. Galbūt laikas supaprastinti, o ne toliau bandyti valdyti per daug vienu metu."
    },
    reflection_prompts: [
      "Kaip valdau savo konkuruojančius prioritetus?",
      "Ko galbūt reikia paleisti, kad sukurtum daugiau balanso?"
    ]
  },
  "three-of-pentacles": {
    name: "Monetų Trejas",
    keywords: ["komandinis darbas", "bendradarbiavimas", "įgūdis", "įgyvendinimas", "meistriškumas"],
    meaning_upright: {
      short: "Sėkmingas bendradarbiavimas ir įgudusio darbo atpildas.",
      detailed: "Monetų Trejas švenčia komandinį darbą ir įgudusį meistriškumą. Skirtingi talentai, susijungę kartu, sukuria kažką didesnio, nei bet kuris individas galėtų pasiekti. Šis kortas kalba apie ankstyvuosius kažko reikšmingo kūrimo etapus – įgyvendinamus planus, pripažįstamus įgūdžius, vaisingą bendradarbiavimą."
    },
    meaning_reversed: {
      short: "Komandinio darbo trūkumas, prastas darbo kokybė arba nepripažinti įgūdžiai.",
      detailed: "Apverstas, šis kortas rodo bendradarbiavimo problemas – komandos konfliktą, nevertinamus įgūdžius arba darbo kokybės prastėjimą. Galbūt visi dirba skirtingais tikslais arba geras darbas nepripažįstamas."
    },
    reflection_prompts: [
      "Kaip prisidedu savo įgūdžiais prie bendradarbiavimo pastangų?",
      "Ar mano darbas yra tinkamai pripažįstamas?"
    ]
  },
  "four-of-pentacles": {
    name: "Monetų Ketvertas",
    keywords: ["saugumas", "kontrolė", "konservavimas", "savininkiškumas", "stabilumas"],
    meaning_upright: {
      short: "Atsispirimasis saugumui, galbūt per stipriai.",
      detailed: "Monetų Ketvertas reiškia saugumo ir kontrolės savo išteklių troškimą. Nors apdairus konservavimas turi savo vietą, šis kortas klausia, ar tavo rankena nėra per stipri. Praradimo baimė gali tapti savotiška kalėjimu, trukdančiu tiek dosnumui, tiek augimui."
    },
    meaning_reversed: {
      short: "Kontrolės atsisakymas, dosnumas arba finansinis nestabilumas.",
      detailed: "Apverstas, šis kortas gali rodyti griežtos kontrolės atsisakymą, laisvės radimą per dosnumą arba finansinį nestabilumą dėl blogo planavimo. Galbūt laikas atlaisvinti tvirtą rankeną ir pasitikėti, kad saugumui nereikia spausti."
    },
    reflection_prompts: [
      "Ko laikausi per stipriai?",
      "Ar mano saugumo troškimas riboja mano augimą?"
    ]
  },
  "five-of-pentacles": {
    name: "Monetų Penketas",
    keywords: ["sunkumai", "izoliacija", "rūpestis", "nesaugumas", "kova"],
    meaning_upright: {
      short: "Materialiniai ar dvasiniai sunkumai – tačiau pagalba gali būti arčiau, nei manai.",
      detailed: "Monetų Penketas reiškia sunkius laikus – finansinius sunkumus, jautimąsi paliktu šaltume ar dvasinį skurdą. Kančia yra tikra, tačiau šis kortas taip pat užsimena, kad pagalba gali būti prieinama, jei esi pasiruošęs jos ieškoti. Kartais pasididžiavimas ar gėda neleidžia priimti netoliese esančios paramos."
    },
    meaning_reversed: {
      short: "Atsigavimas po sunkumų, pagalbos radimas arba izoliacijos pabaiga.",
      detailed: "Apverstas, šis kortas rodo atsigavimą po sunkių laikų, pagaliau priimant buvusią pagalbą arba izoliacijos ir rūpesčio laikotarpio pabaigą. Blogiausia gali praeiti; šiluma yra pasiekiama."
    },
    reflection_prompts: [
      "Kokia pagalba gali būti prieinama, kurios neieškojau?",
      "Ko reikia, kad paprašyčiau paramos?"
    ]
  },
  "six-of-pentacles": {
    name: "Monetų Šešetas",
    keywords: ["dosnumas", "labdara", "dalinimasis", "sąžiningumas", "abipusiškumas"],
    meaning_upright: {
      short: "Davimo ir gavimo srautas – dosnumas ir teisingas mainai.",
      detailed: "Monetų Šešetas reiškia sveiką išteklių srautą – davimą ir gavimą pusiausvyroje. Tai gali būti dosnumo (tavo ar kieno nors kito), teisingo atlygio už darbą ar labdaringų mainų laikas. Kortas primena, kad turtas turi cirkuliuoti, o ne stagnuoti."
    },
    meaning_reversed: {
      short: "Dosnumas su sąlygomis, nesąžiningi mainai arba nesubalansuotas davimas.",
      detailed: "Apverstas, šis kortas siūlo dosnumą su sąlygomis, nesąžiningus mainus arba davimą ir gavimą disbalanse. Galbūt tai, kas atrodo labdara, iš tikrųjų yra kontrolė, arba duodi daugiau nei gauni (arba atvirkščiai)."
    },
    reflection_prompts: [
      "Koks davimo ir gavimo srautas mano gyvenime?",
      "Ar esu dosnus be jokių sąlygų?"
    ]
  },
  "seven-of-pentacles": {
    name: "Monetų Septynetas",
    keywords: ["įvertinimas", "kantrybė", "investicija", "laukimas", "vertinimas"],
    meaning_upright: {
      short: "Pauzė pažangai įvertinti ir svarstymas, ar investicija apsimoka.",
      detailed: "Monetų Septynetas reiškia įvertinimo akimirką – pažvelgimą į tai, ką užauginai, ir vertinimą, ar rezultatai pateisinа pastangas. Tai kantrybės ir apmąstymų, o ne daugiau sodinimo, laikas. Kartais reikia sustoti ir pažiūrėti, kas iš tikrůjų auga, prieš nusprendžiant tolesnius žingsnius."
    },
    meaning_reversed: {
      short: "Nekantrumas su rezultatais, mengas grąžas arba planavimo trūkumas.",
      detailed: "Apverstas, šis kortas siūlo nekantrumą dėl augimo tempo, investicijas, kurios neapsimoka, arba ilgalaikio planavimo trūkumą. Galbūt tikėjaisi greitesnių rezultatų, arba tampa aišku, kad tai nėra tinkamas laukas kultivuoti."
    },
    reflection_prompts: [
      "Kokias investicijas darau, ir ar jos apsimoka?",
      "Ar reikia toliau kultivuoti, ar laikas keisti kryptį?"
    ]
  },
  "eight-of-pentacles": {
    name: "Monetų Aštuonetas",
    keywords: ["įgūdžių ugdymas", "darbštumas", "meistriškumas", "detalė", "amatininkystė"],
    meaning_upright: {
      short: "Atkaklios pastangos ugdyti įgūdžius ir įvaldyti amatą.",
      detailed: "Monetų Aštuonetas reiškia atkaklų įgūdžių ugdymo darbą – mokinį, pasiryžusį įvaldyti savo amatą po vieną kruopščią detalę vienu metu. Tai apie kasdienį atėjimą ir darbo atlikimą, žinant, kad meistriškumas ateina per nuolatines pastangas, o ne trumpinamuosius kelius."
    },
    meaning_reversed: {
      short: "Trumpinamieji keliai, koncentracijos trūkumas arba iššvaistytų pastangų.",
      detailed: "Apverstas, šis kortas siūlo trumpinamuosius kelius vietoj tikro darbo, pasklidusias pastangas, kurios neugdo tikrų įgūdžių, arba perfekcionizmą, kuris paralyžiuoja, o ne tobulina. Galbūt dirbi daug, bet ne protingai, arba vengi drausmės, kurios reikalauja tikras meistriškumas."
    },
    reflection_prompts: [
      "Kokį įgūdį ugdau atsidavusia praktika?",
      "Ar imu trumpinamuosius kelius, ar atlieku tikrą darbą?"
    ]
  },
  "nine-of-pentacles": {
    name: "Monetų Devynetas",
    keywords: ["gausa", "savarankiškumas", "prabanga", "pasiekimas", "nepriklausomybė"],
    meaning_upright: {
      short: "Savo darbo vaisių mėgavimasis – savarankiška gausa.",
      detailed: "Monetų Devynetas reiškia disciplinos ir sunkaus darbo atpildus – patogią gausą, kurią sukūrei savo pastangomis. Tai savarankiškas klestėjimas, to, ką pats pasistatei, pasitenkinimas. Skirkite laiko įvertinti savo pasiekimus ir jų sukurtą saugumą."
    },
    meaning_reversed: {
      short: "Perdėta investicija į darbą, paviršutinė sėkmė arba finansiniai sunkumai.",
      detailed: "Apverstas, šis kortas gali rodyti, kad materialinė sėkmė kainavo per daug asmeniškai, sėkmę, kuri jaučiasi tuščia, arba finansinius sunkumus, keliančius grėsmę sunkiai pelnyto saugumo. Galbūt per daug aukota klestėjimui, arba gausos regimybė slepia tikrus sunkumus."
    },
    reflection_prompts: [
      "Kokią gausą sukūriau savo pastangomis?",
      "Ar mėgaujuosi savo sėkme, ar darbas vartoja mano gyvenimą?"
    ]
  },
  "ten-of-pentacles": {
    name: "Monetų Dešimtukas",
    keywords: ["palikimas", "paveldas", "šeimos turtas", "ilgalaikė sėkmė", "tradicija"],
    meaning_upright: {
      short: "Ilgalaikis turtas ir šeimos ar palikimo saugumas.",
      detailed: "Monetų Dešimtukas reiškia ilgalaikį klestėjimą – kartų turtą, šeimos paramos saugumą ar ilgalaikio planavimo kulminaciją. Šis kortas kalba apie palikimą, tradiciją ir pamatą, kurį statai ne tik sau, bet ir tiems, kurie ateis po tavęs."
    },
    meaning_reversed: {
      short: "Šeimos finansinės problemos, iššvaistytas paveldas arba per didelis dėmesys materialiniam palikimui.",
      detailed: "Apverstas, šis kortas gali rodyti šeimos ginčus dėl pinigų, paveldėtą turtą, kuris iššvaistomas, arba per didelį dėmesį materialiniam palikimui kitų vertybių sąskaita. Galbūt šeimos verslas nėra toks tvirtas, kaip atrodo, arba tradicija tapo našta, o ne palaiminimu."
    },
    reflection_prompts: [
      "Kokį palikimą kuriu ar gaunu?",
      "Ar mano dėmesys materialiniam saugumui subalansuotas su kitomis vertybėmis?"
    ]
  },
  "page-of-pentacles": {
    name: "Monetų Pažas",
    keywords: ["ambicija", "noras mokytis", "galimybė", "planavimas", "studijuotumas"],
    meaning_upright: {
      short: "Praktinės veiklos ar naujo įgūdžio mokymosi pradžia.",
      detailed: "Monetų Pažas atveria praktinio augimo galimybę – naują studijų kursą, žadančią naują darbą ar ankstyvuosius galimos reikšmingos veiklos etapus. Ši energija yra studijuota ir ambicinga, pasirengusi mokytis nuo pat pradžių ir rūpestingai planuoti ateities sėkmę."
    },
    meaning_reversed: {
      short: "Koncentracijos stoka, atidėliojimas arba praleistos galimybės.",
      detailed: "Apverstas, šis Pažas gali rodyti koncentracijos trūkumą, kenkiantį praktiniams tikslams, atidėliojimą svarbių projektų arba praleistas galimybes dėl prasto tolesnio veikimo. Galbūt dideli planai nėra derinami su praktiniu veiksmu."
    },
    reflection_prompts: [
      "Kokio praktinio įgūdžio ar galimybės imu?",
      "Ar žengiu konkrečius žingsnius link savo materialinių tikslų?"
    ]
  },
  "knight-of-pentacles": {
    name: "Monetų Riteris",
    keywords: ["atsakomybė", "rutina", "sunkus darbas", "patikimumas", "atkaklumas"],
    meaning_upright: {
      short: "Tolygus, patikimas pažangos per atsidavusį darbą.",
      detailed: "Monetų Riteris juda į priekį tolygiai, patikimai. Skirtingai nuo impulsyvių kitų tarnybų riterių, šis riteris vertina atkaklumą labiau nei greitį, rutiną labiau nei jaudulį. Jis atlieka darbus nuosekliai ateidamas ir dirbdamas, net kai tai nėra glamūringa."
    },
    meaning_reversed: {
      short: "Užsispyrimas, nuobodulys arba stagnacija dėl per daug rutinos.",
      detailed: "Apverstas, šio Riterio tolygumas tampa užsispyrimu, jo patikimumas – rigidiškumu arba rutina tapo vaga. Galbūt pažanga sustojo, nes požiūris neveikia, arba gyvenimas tapo vien darbu ir jokio džiaugsmo."
    },
    reflection_prompts: [
      "Kur man reikia daugiau tolygumas ir atsidavimo?",
      "Ar mano rutina palaiko augimą, ar kuria stagnaciją?"
    ]
  },
  "queen-of-pentacles": {
    name: "Monetų Karalienė",
    keywords: ["puoselėjimas", "gausa", "praktinė išmintis", "saugumas", "dosnumas"],
    meaning_upright: {
      short: "Gausos kūrimas per praktinę išmintį ir dosnų puoselėjimą.",
      detailed: "Monetų Karalienė įkūnija gausą ir įžemintą puoselėjimą. Ji sukuria saugumą ir komfortą sau ir tiems, kuriais rūpinasi, derindama praktinę išmintį su dosniu šiluma. Jos klestėjimas kyla iš supratimo, kad tikras turtas apima gerai puoselėjamo gyvenimo turtingumą."
    },
    meaning_reversed: {
      short: "Savęs ar kitų apleidimas, finansinis nesaugumas arba materialinis apsėdimas.",
      detailed: "Apversta, ši Karalienė gali rodyti save apleisti rūpinantis kitais, finansinius rūpesčius, kenkiančius tavo ramybei, arba apsėdimą materialine komfortu kitų vertybių sąskaita. Galbūt puoselėjimas tapo smaugiančiu, arba nesaugumas skatina nesveikuos elgesį."
    },
    reflection_prompts: [
      "Kaip puoselėju save ir kitus?",
      "Ar mano santykis su materialiu saugumu yra sveikas?"
    ]
  },
  "king-of-pentacles": {
    name: "Monetų Karalius",
    keywords: ["gausa", "saugumas", "lyderystė", "disciplina", "sėkmė"],
    meaning_upright: {
      short: "Materialinio pasaulio įvaldymas – sėkminga, saugi ir dosni lyderystė.",
      detailed: "Monetų Karalius pasiekė materialinį meistriškumą per discipliną, išmintį ir sunkų darbą. Jis vadovauja įrodyta sėkme paremtu saugumu, dosnus todėl, kad turi pakankamai dalintis. Tai sėkmingo verslo, išmintingų investicijų ir pasitenkinimo tikslais, pasiektais per atkaklias pastangas, energija."
    },
    meaning_reversed: {
      short: "Godumas, materializmas arba turtų naudojimas galiai.",
      detailed: "Apverstas, šio Karaliaus sėkmė gali virsti godumu, jo saugumas – kaupiantis, arba jo autoritetas – finansiniu manipuliavimu. Galbūt turtas tapo tikslu, o ne priemone, arba verslo sėkmė buvo pasiekta etikos sąskaita."
    },
    reflection_prompts: [
      "Kaip naudoju savo materialinius išteklius ir sėkmę?",
      "Ar mano saugumo siekis subalansuotas su dosnumu?"
    ]
  }
};
