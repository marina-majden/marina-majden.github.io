// Define types for better type safety
interface NavItem {
    [key: string]: string;
    home: string;
    mission: string;
    webshop: string;
    services: string;
    projects: string;
    lab: string;
    litart: string;
    contact: string;
}

interface HeroSection {
    line1: string;
    line2: string;
    line3: string;
    subtitle: string;
    cta: string;
}

interface SoftSkill {
    title: string;
    desc: string;
}

interface ServiceItem {
    title: string;
    desc: string;
    imgUrl: string;
    imgClass: string;
}

interface ProjectItem {
    title: string;
    desc: string;
    stack: string[];
    full: string;
    url: string;
    urlShowcase: string;
}

export interface TemplateItem {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    highlights: {
        purpose: string;
        style: string;
        features: string;
        special?: string;
    };
    videoUrl?: string;
    screenshotHome?: string;
    screenshotDesktop?: string;
    screenshotMobile?: string;
    tags?: string[];
}
interface ServiceModalItem {
    id: string;
    title: string;
    desc: string;
    img: string;
}

interface ContentSection {
    nav: NavItem;
    hero: HeroSection;
    about: { title: string; p1: string; p2: string; p3: string };
    skills: {
        title: string;
        hard: string;
        soft: string;
        softList: SoftSkill[];
    };
    templates: {
        title: string;
        subtitle: string;
        standard: string;
        items: TemplateItem[];
    };
    services: {
        title: string;
        subtitle: string;
        list: ServiceItem[];
        modal: {
            items: ServiceModalItem[];
            btn: string;
            total: string;
        };
    };
    projects: { title: string; viewProject: string; items: ProjectItem[] };
    contact: {
        title: string;
        instruction: string;
        text: string;
        cta: string;
        sender: string;
        email: string;
        message: string;
        agree: string;
    };
    footer: { copyright: string };
    litart: {
        title: string;
        subtitle: string;
        desc: string;
        back: string;
        contextTitle: string;
        contextDesc: string;
        visualTitle: string;
        visualDesc: string;
        nextBtn: string;
        nextVisualBtn: string;
    };
}
interface ContentData {
    hr: ContentSection;
    en: ContentSection;
}

interface ContextVariation {
    word: string;
    before: string;
    after: string;
    source: string;
    colorClass: string;
    btnClass: string;
    tone: string;
}

interface VisualVariation {
    motif: string;
    style: string;
    desc: string;
    img: string;
    colorClass: string;
    btnClass: string;
    tone: string;
}

const content: ContentData = {
    hr: {
        nav: {
            home: "\u{1F6F8}",
            mission: "Misija",
            webshop: "Shop",
            services: "Usluge",
            projects: "Projekti",
            lab: "Lab",
            litart: "LitArt",
            contact: "Kontakt",
        },
        hero: {
            line1: "web mashina",
            line2: "",
            line3: "sve pripada vama, a mi ćemo vam pomoći s izvedbom",
            subtitle:
                "Tko je bio budan, sjeća se početaka interneta i kako je mreža bila puna čuda... Stranice, ne samo blogovi, prštale su od kreativnosti i jedinstvenih osobnosti. Nikada niste znali što možete očekivati kada ukucate adresu i pritisnete ENTER, kao da gledate intergalaktičku televiziju, ništa od današnjeg minimalizma i uniformnosti. Ne možemo se vratiti u prošlost, ali možemo graditi na njenim temeljima. Zato gradimo web prema vama, kao vaš unikatni izraz, vaš jedinstveni digitalni identitet koji govori vašim vizualnim jezikom i od prvog dojma privlači nove osobe i odnose, dovodi vam klijente, partnere i prijatelje i prospekte!",
            cta: "Stvorimo nešto posebno!",
        },
        about: {
            title: "Misija",
            p1: "1. raskid s uniformnim, korporativnim i dosadnim dizajnom stranica (surfanje je nekada bilo puno iznenađenja i zabavno!)",
            p2: "2. razvoj unikatnog i originalnog, autentičnog digitalnog prostora (gdje će ljudi htjeti doći, umjesto da se vrte između tri iste aplikacije!)  ",
            p3: "3. izgradnja humanijeg, zanimljivijeg, korisnijeg i kvalitetnijeg weba (piksel po piksel!)",
        },
        skills: {
            title: "Vještine",
            hard: "Tehnologije",
            soft: "Ostale vještine",
            softList: [
                {
                    title: "Stvaranje sadržaja",
                    desc: "Profesorica sam hrvatskog jezika i književnosti te umjetnosti i rado ću pomoći s izradom tekstualnog i vizualnog sadržaja za Vašu stranicu.",
                },
                {
                    title: "Marketinška strategija",
                    desc: "Iskustvo u digitalnom marketingu i SEO optimizaciji za tražilice važno je kako bi Vaša stranica bila vidljivija i privlačnija ciljanoj publici.",
                },
                {
                    title: "Personalizirani pristup",
                    desc: "Posebno me raduju projekti koji se odmiču od šablonskih rješenja; možemo potpuno osloboditi kreativnost i stvoriti jedinstven dizajn skrojen samo po Vašoj mjeri!",
                },
            ],
        },
        templates: {
            title: "Web-Shop",
            subtitle:
                "Originalni, jedinstveni i gotovi predlošci koje ne možete pronaći nigdje drugdje; čim se jedan kupi, više nije dostupan. Međutim, ako ne želite kupiti predložak, već želite custom web-stranicu inspiriranu nekim od ovih dizajna, slobodno se javite.",
            standard:
                "Može biti web stranica s jednom ili više podstranica, ovisno o potrebama klijenta. Potpuno prilagodljiva za sve uređaje i pristupačna prema WCAG standardima.",
            items: [
                {
                    id: "zen",
                    title: "Zen Dental",
                    subtitle:
                        "Holistička stranica za wellnes dentalnu polikliniku",
                    description:
                        "Duboko umirujući, sofisticirani predložak savršen za stomatološke ordinacije, wellness centre, toplice ili bilo koju premium medicinsku praksu čiji je cilj smanjiti anksioznost klijenata. Dizajn se oslanja na nordijsku wellness estetiku, zamjenjujući kliničku bijelu i plavu toplim tonovima lana, meke kadulje i duboke maslinasto zelene. Odmah uspostavlja povjerenje i spokoj. Vrhunac ovog predloška je interaktivni 3D WebGL element koji suptilno rotira i 'diše' dok korisnik skrola, okupan virtualnim svjetlom. U kombinaciji s taktilnim slojevima šuma i matiranim efektima kartica, stranica djeluje fizički i umirujuće.",
                    highlights: {
                        purpose:
                            "Stomatološke ordinacije, Wellness centri, Toplice, Medicinske prakse",
                        style: "Nordijski Wellness, Taktilni UI, Zemljana paleta",
                        features:
                            "Kartice s mat finišem, Taktilni slojevi šuma, Nježni organski hover efekti",
                        special:
                            "Interaktivni 3D WebGL element koji 'diše' i rotira pri skrolanju",
                    },
                    videoUrl: "Oasis.webm",
                    screenshotHome: "oasis.png",
                    screenshotDesktop: "oasis-trebaodrezat.png",
                    screenshotMobile: "oasis.png",
                    tags: ["3D", "Minimalizam", "Zen", "Organički"],
                },
                {
                    id: "oasis",
                    title: "Podsjeća na proljeće",
                    subtitle:
                        "Naročito prikladno za sve poslove okrenute zdravom životnom stilu",
                    description:
                        "Dojam prozračnosti i visoke energije ostvaren je zahvaljujući nekoliko faktora. Prvo, to je paleta boja inspirirana prirodom, stoga ovom stranicom dominiraju meka zelena, žuta i nijanse narančaste boje. Nadalje, koristimo omiljene glassmorphic panele za efekt matiranog stakla koji lebde preko animiranih akvarelnih pozadina. Ta poletna atmosfera izuzetno dobro pristoji modernim dnevnim kavanama, juice-barovima, dućanima i restoranima organske hrane, te onima koji se bave zdravim i aktivnim životnim stilom. Klijenti kažu da ih ovaj dizajn podsjeća na proljeće, a odličan je izbor za svaki biznis koji primarno želi ostaviti dojam mladenačkog, svježeg i ekološkog pristupa orijentiranog prema prirodi i zdravom životnom stilu.",
                    highlights: {
                        purpose:
                            "dnevne kavane, juice-barovi, dućani zdrave hrane, zdravi restorani, aktivni životni stil, ekologija, priroda",
                        style: "glassmorphism, akvarel, prozračno, moderno, prirodno, pastel",
                        features:
                            "paneli matiranog stakla, animirane lebdeće pozadine, interacija pomicanjem miša",
                    },
                    videoUrl: "Oasis.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "screenshots/oasis-trebaodrezat.png",
                    screenshotMobile: "screenshots/oasis.png",
                    tags: ["Glassmorphism", "Svijetlo", "Zen", "Organički"],
                },
                {
                    id: "rhythm",
                    title: "U ritmu srca",
                    subtitle:
                        "Spokojna landing stranica za događaje, retreate ili life coacheve",
                    description:
                        "Krojen po mjeri za wellness seminare, yoga retreate, life coacheve ili stručnjake za mentalno zdravlje, ovaj je predložak digitalni ekvivalent dubokog udaha. Utjelovljuje holističke principe koji se prilagođavaju ljudskoj biologiji umjesto algoritamskoj hitnosti. Stranica se odlikuje visoko elegantnom, uredničkom serifnom tipografijom pomiješanom s fluidnim tranzicijama i organskim pozadinskim elementima. Putovanje niz stranicu djeluje kao vođena meditacija, upotpunjena interaktivnim vremenskim okvirom i nježnim biometrijskim vizualnim signalima.",
                    highlights: {
                        purpose:
                            "Wellness seminari, Yoga retreati, Life coachevi, Stručnjaci za mentalno zdravlje",
                        style: "Urednički, Prirodni papir, Fluidni gradijenti",
                        features:
                            "Organske animacije koje 'dišu', Viskozna otkrivanja pri skrolanju, Interaktivna 'bento box' mreža",
                    },
                    videoUrl: "TheRhythm.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "sillage.webp",
                    screenshotMobile: "sillage2.webp",
                    tags: ["Svijetlo", "Zen", "Organički"],
                },
                {
                    id: "sillage",
                    title: "Elegancija u Bočici",
                    subtitle:
                        "Vrhunski urednički predložak za luksuzne brendove, kozmetiku i agencije",
                    description:
                        "Ovaj predložak odiše čistim luksuzom. Izgrađen je tako da oponaša fizički osjećaj listanja vrhunskog modnog časopisa ili muzejskog kataloga. Savršen za boutique parfumerije, modne brendove, dizajnere nakita ili ekskluzivne kreativne agencije. Estetika se oslanja na prekrasan prazan prostor, monumentalnu serifnu tipografiju i asimetrične galerijske mreže. Pozadina ima suptilnu teksturu papira, dajući digitalnom prostoru taktilnu, fizičku težinu. Svaki element se pojavljuje s teškim 'uredničkim otkrivanjem', osiguravajući da vaš proizvod bude uokviren kao premium ponuda.",
                    highlights: {
                        purpose:
                            "E-commerce, Parfumerije, Modni brendovi, Dizajneri nakita, Agencije",
                        style: "Magazinski layout, Asimetrično, Inicijali (Drop Caps)",
                        features:
                            "Avangardni urednički layout, Otkrivanja u stilu okretanja stranice, Geometrijsko maskiranje slika",
                    },
                    videoUrl: "Sillage.webm",
                    screenshotHome: "/templates/screenshots/sillage.webp",
                    screenshotDesktop: "/templates/screenshots/sillage.webp",
                    screenshotMobile: "/templates/screenshots/sillage2.webp",
                    tags: [
                        "E-commerce",
                        "Web-shop",
                        "Svijetlo",
                        "Zen",
                        "Geometrijski",
                    ],
                },
                {
                    id: "skysalon",
                    title: "Betonska Poezija",
                    subtitle:
                        "Atmosferični brutalistički portfolio za arhitektonske i dizajnerske studije",
                    description:
                        "Hrabar, atmosferičan i visoko strukturiran predložak idealan za arhitektonske tvrtke, dizajnere interijera ili vrhunske kreativne studije. Ovaj dizajn spaja 'atmosferični brutalizam' s modernom elegancijom, koristeći sirove boje škriljevca, akcente terakote i prepoznatljivi sloj šuma u stilu filmskog zrna. Izaziva tradicionalne layoute masivnom galerijom za vodoravno skrolanje, predimenzioniranom serifnom tipografijom i brutalističkim hover stanjima kartica. Izgrađen da prekrasno prikaže vizualni rad na jednoj landing stranici, ali dovoljno robustan da se proširi u masivan portfolio.",
                    highlights: {
                        purpose:
                            "Arhitektonske tvrtke, Dizajneri interijera, Kreativni studiji, Portfelji",
                        style: "Atmosferični brutalizam, Filmsko zrno, Prigušeni tonovi",
                        features:
                            "Galerija s vodoravnim skrolanjem, Nativni CSS sloj filmskog zrna, Brutalistički drop-shadow hoveri",
                    },
                    videoUrl: "SkyArchitecture.webm",
                    screenshotHome: "/templates/screenshots/sky-desk.png",
                    screenshotDesktop:
                        "/public/templates/screenshots/sky-desktop.png",
                    screenshotMobile:
                        "/public/templates/screenshots/sky-mob.webp",
                    tags: [
                        "Portfolio",
                        "Zen",
                        "Minimalizam",
                        "Brutalizam",
                        "Geometrijski",
                    ],
                },
                {
                    id: "polar",
                    title: "Nalet dopamina",
                    subtitle:
                        "Visokoenergetska promo stranica za proizvode i e-commerce",
                    description:
                        "Glasan, beskompromisan, vrlo energičan - ovaj dizajn će sigurno privući pažnju. Moćan alat dizajniran za disruptivne brendove hrane i pića, streetwear izdanja ili visokoenergetske e-commerce proizvode. Sadrži tamnu, brutalističku temu sa šokantnim neonskim akcentima. Dizajn je prepun mikro-interakcija koje zadržavaju pažnju, uključujući vodoravni prikaz proizvoda, kontinuirani pomični tekst, tekstualne glitch efekte i interaktivnu 3D holografsku 'srećku' za promocije.",
                    highlights: {
                        purpose:
                            "Web-shopovi, Disruptivni brendovi, Streetwear izdanja, E-commerce",
                        style: "Šareni brutalizam, Neonski akcenti, 3D teksture",
                        features:
                            "CSS tekstualni glitch efekti, Galerije s drag-to-scroll funkcijom, Kontinuirani marqueei",
                        special:
                            "Interaktivna 3D holografska 'srećka' preslikana na pokrete miša",
                    },
                    videoUrl: "Polar.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "polar-desktop.png",
                    screenshotMobile: "polar.png",
                    tags: [
                        "E-commerce",
                        "Web-shop",
                        "Brutalizam",
                        "3D",
                        "Inovativno",
                        "Geometrijski",
                    ],
                },
                {
                    id: "book",
                    title: "Knjige su uvijek u modi",
                    subtitle:
                        "Avangardna promotivna stranica za autore, knjige ili izložbe",
                    description:
                        "Nevjerojatno jedinstven, konceptualan predložak dizajniran za autora koji predstavlja knjigu, a koji također može biti od velike koristi umjetnicima koji promoviraju izložbu ili thought-leaderima koji nude ekskluzivni sadržaj. Dizajn premošćuje jaz između klasičnog književnog izdavaštva i tamnih, digitalnih sučelja koja podsjećaju na terminale. Sadrži angažirajuće elemente vođene narativom poput interaktivnog kviza 'dijagnostičkog dijagrama toka' za korisnike, visoko stiliziranog autorskog dosjea s ASCII umjetnošću i očaravajuće SVG animacije rukom pisanog potpisa.",
                    highlights: {
                        purpose:
                            "Umjetnici, Autori, Predstavljanje knjiga, Umjetničke izložbe",
                        style: "Hibridni urednički & Terminal UI",
                        features:
                            "Brza mehanička opružna otkrivanja, Kontinuirano iscrtavanje SVG putanja, Stilizirani ASCII dosje",
                        special:
                            "Interaktivni višestepeni dijagnostički kviz u obliku dijagrama toka",
                    },
                    videoUrl: "VerySpecialConvo.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "convo-desktop.webp",
                    screenshotMobile: "convo.webp",
                    tags: [
                        "Portfolio",
                        "Elegantno",
                        "Web-shop",
                        "Geometrijski",
                    ],
                },
                {
                    id: "neonvinyl",
                    title: "Cyberpunk Nostalgija",
                    subtitle:
                        "Retro-futuristička landing stranica za tech proizvode, digitalne platforme ili glazbena izdanja",
                    description:
                        "Zakoračite u neonom okupanu budućnost. Ovaj je predložak vizualna gozba za vrhunske tech proizvode, digitalne platforme, indie studije za igre ili glazbenike koji izdaju nove albume. Estetika je uvelike inspirirana cyberpunkom i retro-futurizmom 80-ih, sa svemirsko-crnom pozadinom, svijetlećim magenta i cijan akcentima te stalnim preklapanjima CRT monitora (scanlines). Predložak se može pohvaliti bogatim narativnim klizačem koji podržava i slike i automatski reproducirane videozapise, uz očaravajuće, rotirajuće 'neonske vinilne' CSS animacije koje se ubrzavaju pri interakciji.",
                    highlights: {
                        purpose:
                            "Tech proizvodi, Digitalne platforme, Indie studiji za igre, Glazbena izdanja",
                        style: "Cyberpunk, Retro-futurizam, CRT scanlines",
                        features:
                            "Bogati narativni multimedijski klizač, Stalni CRT scanlines, Animirani laserski skenovi",
                        special:
                            "Interaktivne rotirajuće 'neonske vinilne' CSS animacije koje reagiraju na korisnikovu interakciju",
                    },
                    videoUrl: "Vinyl.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "vinyl-desktop.png",
                    screenshotMobile: "chronos-mobile.webp",
                    tags: [
                        "3D",
                        "Retro-futurizam",
                        "Inovativno",
                        "Geometrijski",
                    ],
                },
                {
                    id: "tektonika",
                    title: "Interaktivni 3D nacrt za studio",
                    subtitle:
                        "3D interaktivna izložbena stranica za galerije, arhitekte ili tech demoe",
                    description:
                        "Radikalni hommage ranom konstruktivizmu 20. stoljeća i Bauhaus pokretu, uzdignut vrhunskom web tehnologijom. Ovaj predložak savršen je za umjetničke galerije, arhitektonske portfelje ili tech startupove koji žele pokazati visoko sofisticiran intelektualni imidž brenda. Pozadina je potpuno interaktivna 3D WebGL scena s besprijekornim geometrijskim oblicima u klasičnim primarnim bojama. Ovi 3D elementi matematički su povezani s korisnikovim skrolanjem, rotirajući se i pomičući s mehaničkom gracioznošću dok se krećete po stranici.",
                    highlights: {
                        purpose:
                            "Umjetničke galerije, Arhitektonski portfelji, Tech startupovi, Digitalne izložbe",
                        style: "Bauhaus, Konstruktivizam, Minimalizam",
                        features:
                            "Hardverski ubrzano renderiranje, Strogi konstruktivistički raspored, Mehaničke tranzicije",
                        special:
                            "Potpuno interaktivna 3D WebGL geometrijska scena sinkronizirana sa skrolanjem",
                    },
                    videoUrl: "Tektonika.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "convo-desktop.webp",
                    screenshotMobile: "convo.webp",
                    tags: [
                        "Portfolio",
                        "3D",
                        "Minimalizam",
                        "Inovativno",
                        "Umjetnost",
                        "Geometrijski",
                    ],
                },
                {
                    id: "mondrianesque",
                    title: "Mondrianov Dnevnik",
                    subtitle:
                        "Živopisna geometrijska landing stranica za kreativne agencije i tech startupove",
                    description:
                        "Oštar, geometrijski i besprijekorno strukturiran. Inspiriran umjetničkim pokretom De Stijl i djelima Pieta Mondriana, ovaj predložak dizajniran je za kreativne agencije, avangardne dizajnerske studije i inovativne B2B tech tvrtke. Koristi odvažni dizajn temeljen na mreži: apsolutno crni i čisto bijeli temelji snažno su naglašeni visokonaponskim primarnim bojama. U potpunosti odbacuje 'mekani' moderni web dizajn u korist čvrstih linija mreže, brutalističkih okvira i brzih, krutih animacija. Dinamična upotreba živopisnih primarnih boja daje cjelokupnom dizajnu energičnu vibru.",
                    highlights: {
                        purpose:
                            "Kreativne agencije, Avangardni tech startupovi, Dizajnerski studiji",
                        style: "Inspirirano Mondrianom, Primarne boje, Debele mreže, Visoki kontrast",
                        features:
                            "De Stijl blokovi boja, Strukturne mreže, Geometrijske animacije",
                    },
                    videoUrl: "Mondrian.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "convo-desktop.webp",
                    screenshotMobile: "convo.webp",
                    tags: [
                        "Portfolio",
                        "Inovativno",
                        "Umjetnost",
                        "Geometrijski",
                    ],
                },
                {
                    id: "bauhausic",
                    title: "Forma slijedi funkciju",
                    subtitle:
                        "Hrabar geometrijski predložak za kreativne agencije i umjetničke portfelje",
                    description:
                        "Beskompromisno slavlje radikalnog utilitarizma i etosa Bauhausa. Ovaj je predložak krojen po mjeri za avangardne dizajnerske agencije, umjetnike i digitalne izložbe koje će obožavati ljubitelji umjetnosti i arhitekture. Naglašava upotrebu osnovnih geometrijskih oblika i primarnih boja za stvaranje osjećaja kinetičke umjetnosti, prenoseći kako se čuda mogu izgraditi iz jednostavnih sredstava. Raspored je podijeljen debelim strukturnim linijama i koristi predimenzioniranu, tešku tipografiju za usmjeravanje korisnikovog oka.",
                    highlights: {
                        purpose:
                            "Avangardne dizajnerske agencije, Portfelji umjetnika, Digitalne izložbe",
                        style: "Digitalni Bauhaus, Geometrijski, Primarne boje",
                        features:
                            "Predimenzionirana kinetička tipografija, CSS geometrijski oblici, Otkrivanja pokrenuta skrolanjem",
                    },
                    videoUrl: "Kinetika.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "kinetika-desktop.webp",
                    screenshotMobile: "kinetika.png",
                    tags: [
                        "Portfolio",
                        "Inovativno",
                        "Umjetnost",
                        "Zen",
                        "Geometrijski",
                    ],
                },
            ],
        },
        services: {
            title: "Usluge",
            subtitle: "Interdisciplinarni studio",
            list: [
                {
                    title: "Razvoj web-stranice",
                    desc: "Ako već imate dizajn i potrebno je pretvoriti ga u funkcionalan kod, ovo je usluga koja vam treba. Uz razvoj, optimizirat ću vašu stranicu kako bi bila brza, responzivna i prilagođena tražilicama.",
                    imgUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop",
                    imgClass:
                        "w-full h-full object-cover transition-transform duration-500 group-hover:scale-110",
                },
                {
                    title: "Dizajn i razvoj web-stranice",
                    desc: "Krećemo od praznog platna? Odlično, ovo je usluga koju trebate. Cijeli paket, od praznog platna do 'live' statusa. Dizajn, arhitektura, kodiranje i postavljanje na server. Ako ste novi u poslu ili želite promijeniti imidž, možemo se upustiti u najkreativniji dio posla; kreiranje unikatnog vizualnog identiteta Vašeg brenda.",
                    imgUrl: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop",
                    imgClass:
                        "w-full h-full object-cover transition-transform duration-500 group-hover:scale-110",
                },

                {
                    title: "Postavljanje stranice na mrežu i održavanje",
                    desc: "Kako bi izrađena stranica 'oživjela' i bila dostupna svima online, potrebno je postaviti ju na odgovarajući hosting servis. Nakon toga potrebno je održavati stranicu kako bi ostala ispravna i sigurna.",
                    imgUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
                    imgClass:
                        "w-full h-full object-cover opacity-50 transition-transform duration-500 group-hover:scale-110",
                },
            ],
            modal: {
                items: [
                    {
                        id: "branding",
                        title: "Vizualni identitet i brending",
                        desc: "Dizajn logotipa, palete boja i tipografije koji pričaju vašu priču.",
                        img: "https://cdn-icons-png.flaticon.com/512/1256/1256650.png",
                    },
                    {
                        id: "design",
                        title: "Web dizajn",
                        desc: "Moderno i intuitivno sučelje prilagođeno vašim korisnicima.",
                        img: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
                    },
                    {
                        id: "dev",
                        title: "Web razvoj",
                        desc: "Brz, siguran i skalabilan kod za besprijekorno iskustvo.",
                        img: "https://cdn-icons-png.flaticon.com/512/1005/1005141.png",
                    },
                    {
                        id: "deploy",
                        title: "Postavljanje na server",
                        desc: "Konfiguracija servera, domene i SSL certifikata.",
                        img: "https://cdn-icons-png.flaticon.com/512/8099/8099466.png",
                    },
                    {
                        id: "maint",
                        title: "Održavanje",
                        desc: "Redovita ažuriranja, sigurnosne kopije i tehnička podrška.",
                        img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop",
                    },
                ],
                btn: "Rezerviraj usluge",
                total: "Odabrano:",
            },
        },
        projects: {
            title: "Projekti",
            viewProject: "Pogledaj projekt",
            items: [
                {
                    title: "Lit Art",
                    desc: "Interaktivna digitalna platforma koja približava gradivo književnosti i umjetnosti učenicima, studentima i drugim znatiželjnicima.",
                    stack: [
                        "React",
                        "React Router v7",
                        "Adobe Photoshop",
                        "Wiki Art API",
                    ],
                    full: "Eksperimentalni projekt koji istražuje nove metode online učenja književnosti, umjetnosti i drugih područja. Umjesto pasivnog primanja znanja i linearnog pristupa, interaktivne lekcije potiču korisnika na aktivno sudjelovanje i zahtijevaju kognitivan napor kako bi se naučeno zadržalo, a interdisciplinaran pristup osigurava spontano usvajanje šireg konteksta od same lekcije i razvoj kritičkog mišljenja.",
                    url: "https://lit-art.netlify.app",
                    urlShowcase: "/showcase/lit-art",
                },
                {
                    title: "Need Advice",
                    desc: "Digitalno rješenje fokusirano na osnaživanje zajednice i izravno društveno angažirano djelovanje",
                    stack: [
                        "React",
                        "Router v7",
                        "TailwindCSS",
                        "Netlify",
                        "Firebase",
                    ],
                    full: "Razvoj platforme koja potiče ljudsku interakciju i omogućuje posjetiteljima da anonimno postave pitanje, zatraže savjet i podijele problem bez straha od osuđivanja, a dobronamjerna online zajednica osigurat će promišljeni, empatičan i koristan odgovor na upit.",
                    url: "https://need-advice.netlify.app",
                    urlShowcase: "/showcase/need-advice",
                },

                {
                    title: "Kako su Anđa i Roko spasili Božić",
                    desc: "Personalizirana i unikatna digitalna slikovnica za djecu izrađena prema dva prava djeteta",
                    stack: [
                        "React",
                        "Adobe Firefly",
                        "Vite",
                        "Gemini AI",
                        "TailwindCSS",
                        "Web Speech API",
                    ],
                    full: "Interaktivna digitalna slikovnica s generativnom umjetnošću i glasovnim pripovijedanjem. Glavni likovi i lokacije izrađeni su prema stvarnim osobama i mjestima, a radnja je temeljena na osobitostima likova i njihovih života kako bi bila personalizirana i unikatna baš kao i oni.",
                    url: "https://christmas-storybook.netlify.app",
                    urlShowcase: "/showcase/storybook",
                },

                {
                    title: "Unplugged App",
                    desc: "Društvena anti-mreža za one koji žele živjeti u stvarnom životu.",
                    stack: ["React", "React Router v7", "TailwindCSS"],
                    full: "Konceptualni projekt koji nastoji postati mjesto za uspsotavu i osnaživanje malih zajednica koje će potom djelovati u stvarnom svijetu i pomoći nam povezati se uživo i smanjiti štetno suvišno izlaganje društvenim mrežama.",
                    url: "https://unplugged.netlify.app",
                    urlShowcase: "/showcase/unplugged",
                },
                {
                    title: "SongFinder App",
                    desc: "Pretraživanje i otkrivanje pjesama tražilicom uz mogućnost preslušavanja glazbe.",
                    stack: ["HTML5", "CSS3", "Vanilla JavaScript", "iTunesAPI"],
                    full: "Jedan od mojih prvih projekata koji sam izradila kako bih uvježbala asinkrono dohvaćanje podataka iz vanjskog API-ja u JSON formatu i manipulaciju DOM-om bez korištenja frameworka. Aplikacija ima implementiranu logiku za reprodukciju glazbe (onoliko koliko dopušta copyright) te prikazuje i naslovnicu albuma, ime izvođača i naziv pjesme.",
                    url: "https://marina-majden.github.io/song-finder/",
                    urlShowcase: "/showcase/songfinder",
                },
            ],
        },
        contact: {
            title: "Kontakt",
            instruction: "Imate ideju? Prenesimo Vašu priču u stvarnost.",
            text: "Bilo da tražite pojačanje Vašeg tima ili trebate nekoga tko će vašu viziju pretvoriti u pomno osmišljeno web rješenje - tu sam. Radit ćemo dok ne pretvorimo sav kofein u kod.",
            cta: "Pošalji poruku",
            sender: "Ime i prezime",
            email: "E-mail adresa",
            message: "Tekst poruke",
            agree: "Pristajem da se moji podaci koriste u svrhe kontaktiranja.",
        },
        footer: {
            copyright: "Sva prava zadržana.",
        },
        litart: {
            title: "umjetnost riječi!",
            subtitle: "Tamo gdje se riječi susreću s kodom...",
            desc: "Ovo je eksperimentalni prostor gdje istražujem granice digitalne poezije i generativne umjetnosti.",
            back: "Povratak na portfolio",
            contextTitle: "Kontekst je sve!",
            contextDesc:
                "Istražite kako se značenje mijenja promjenom okruženja.",
            visualTitle: "Percepcija je stvarnost (slika)",
            visualDesc:
                "Isti motiv, različite vizije. Kako stil definira emociju.",
            nextBtn: "Promijeni kontekst",
            nextVisualBtn: "Promijeni stil",
        },
    },
    en: {
        nav: {
            home: "\u{1F6F8}",
            mission: "Mission",
            webshop: "Shop",
            services: "Services",
            projects: "Projects",
            lab: "Lab",
            litart: "LitArt",
            contact: "Contact",
        },
        hero: {
            line1: "Web Machine",
            line2: "We don't follow digital trends. We build them.",
            line3: "Bespoke websites with artistic soul and engineered precision",
            subtitle:
                "Your website is almost always the first place future clients meet you—and first impressions decide everything. Remember when the early web felt like intergalactic television, bursting with raw imagination instead of sterile, copy-paste templates? We bring that sense of wonder into the modern era. Combining immersive 3D visuals, interactive motion, and rock-solid architecture, we craft 1-of-1 digital worlds tailored to your exact identity—so visitors don't just scroll past you, they remember you.",

            cta: "Start Your Project",
        },
        about: {
            title: "Mission & Studio",
            lead: "Founded by Marina Majdenić—an art historian, literary scholar, and frontend engineer—Web Machine operates as an agile digital studio that brings together specialized creative and technical talent tailored to every project. We treat every client as the one-of-a-kind business they are, approaching each collaboration with genuine curiosity, passion, and uncompromising craft.",
            p1: "01 // Breaking the Template Mold: We replace forgettable, uniform layouts with custom-built digital spaces that reflect your authentic voice and winning strengths.",
            p2: "02 // Bohemian Soul, Logical Core: We pair expressive visual art direction and interactive 3D environments with clean code, speed, and intuitive user flow—so beauty always serves function.",
            p3: "03 // Built on Loyalty & Trust: Quality is how trust is earned. We work openly, reliably, and with full dedication so your digital presence projects the exact confidence your own clients are looking for.",
        },
        skills: {
            title: "Capabilities",
            hard: "Hard Core // Engineering & 3D",
            soft: "Human Core // Strategy & Art Direction",
            softList: [
                {
                    title: "Narrative & Visual Art Direction",
                    desc: "Grounded in art history, color theory, and literary craft, we shape both the visual language and the story of your brand so every word and pixel resonates with your audience.",
                },
                {
                    title: "Search Visibility & Digital Strategy",
                    desc: "A standout website deserves to be found. We structure content, performance, and technical SEO from the ground up to attract the right clients organically.",
                },
                {
                    title: "1-on-1 Bespoke Collaboration",
                    desc: "No assembly-line packages. We dive deep into your business vibe, goals, and audience to build a tailor-made digital space that works for you around the clock.",
                },
            ],
        },
        templates: {
            title: "Web Shop",
            subtitle:
                "One-of-a-kind, ready-to-launch web designs you won't find anywhere else. Each edition is sold only once—the moment it is claimed, it leaves the shop forever. Prefer a fully custom build inspired by one of these worlds? We can tailor any direction to your brand.",
            standard:
                "Available as a high-impact single-page experience or a multi-page architecture, engineered for seamless responsiveness across all devices and WCAG accessibility compliance.",
            items: [
                {
                    id: "zen",
                    title: "Zen Dental",
                    subtitle:
                        "Holistic Medical, Dental & Wellness Clinic Landing Page",
                    description:
                        "A deeply calming, sophisticated template crafted for dental clinics, wellness centers, spas, and modern medical practices aiming to ease client anxiety from the first click. Leaning into a Nordic wellness aesthetic, it trades sterile clinical whites for warm linens, soft sage, and deep olive tones. The centerpiece is a custom interactive 3D WebGL element that gently breathes and rotates as visitors scroll, bathed in dappled virtual light—paired with tactile grain overlays and matte cards that feel reassuringly physical.",
                    highlights: {
                        purpose:
                            "Dental Clinics, Wellness Centers, Spas, Premium Medical Practices",
                        style: "Nordic Wellness, Tactile UI, Earthy Palette",
                        features:
                            "Matte-finish content cards, Tactile noise overlays, Gentle organic hovers",
                        special:
                            "Interactive 3D WebGL element that breathes and rotates on scroll",
                    },
                    tags: ["3D", "Minimalism", "Zen", "Organic"],
                },
                {
                    id: "oasis",
                    title: "Feels Like Spring",
                    subtitle:
                        "Fresh, High-Energy Design for Healthy Lifestyle & Eco Brands",
                    description:
                        "An airy, uplifting digital space driven by a botanical palette of soft greens, warm yellows, and sun-washed citrus tones. Sleek frosted glassmorphic panels float effortlessly over animated watercolor washes and subtle cursor-reactive motion. Ideal for modern daytime cafes, juice bars, organic grocers, and active lifestyle brands looking to project freshness, vitality, and an eco-conscious spirit.",
                    highlights: {
                        purpose:
                            "Daytime cafes, juice bars, health food stores, healthy restaurants, active lifestyle, eco-friendly, nature",
                        style: "Glassmorphism, watercolor, airy, modern, natural, pastel",
                        features:
                            "Frosted glass panels, animated floating backgrounds, mouse-move interactions",
                    },
                    videoUrl: "Oasis.webm",
                    screenshotHome: "Oasis.png",
                    screenshotDesktop: "screenshots/oasis-trebaodrezat.png",
                    screenshotMobile: "screenshots/oasis.png",
                    tags: ["Glassmorphism", "Light", "Zen", "Organic"],
                },
                {
                    id: "rhythm",
                    title: "In the Rhythm of the Heart",
                    subtitle:
                        "Serene Landing Page for Retreats, Events & Life Coaches",
                    description:
                        "Tailor-made for wellness seminars, yoga retreats, coaches, and mental health practitioners, this design is the digital equivalent of a deep breath. Rather than relying on aggressive sales urgency, it pairs editorial serif typography with fluid transitions, organic 'breathing' visual cues, and an interactive timeline that guides visitors down the page like a calm conversation.",
                    highlights: {
                        purpose:
                            "Wellness Seminars, Yoga Retreats, Life Coaches, Mental Health Professionals",
                        style: "Editorial, Natural Paper, Fluid Gradients",
                        features:
                            "Organic 'breathing' node animations, Viscous scroll reveals, Interactive 'bento box' grid",
                    },
                    videoUrl: "TheRhythm.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "sillage.webp",
                    screenshotMobile: "sillage2.webp",
                    tags: ["Light", "Zen", "Organic"],
                },
                {
                    id: "sillage",
                    title: "Elegance in a Bottle",
                    subtitle:
                        "High-End Editorial Template for Luxury Brands, Cosmetics & Agencies",
                    description:
                        "Built to evoke the tactile poise of flipping through an art monograph or luxury lookbook. Ideal for niche perfumeries, fashion labels, jewelry designers, and boutique creative houses, this design pairs 'White Cube' gallery breathing room with monumental serif typography, asymmetrical grids, and subtle fine-paper textures. Sequential page-turn reveals frame every product as an exclusive collector's piece.",
                    highlights: {
                        purpose:
                            "E-commerce, Boutique Perfumeries, High-Fashion Brands, Jewelry Designers, Agencies",
                        style: "Magazine Layout, Asymmetrical, Drop Caps",
                        features:
                            "Avant-garde editorial layout, Heavy 'turn-the-page' scroll reveals, Geometric image masking",
                    },
                    videoUrl: "Sillage.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "sillage.webp",
                    screenshotMobile: "sillage2.webp",
                    tags: [
                        "E-commerce",
                        "Web-shop",
                        "Light",
                        "Zen",
                        "Geometric",
                    ],
                },
                {
                    id: "skysalon",
                    title: "Concrete Poetry",
                    subtitle:
                        "Atmospheric Brutalist Portfolio for Architectural & Design Studios",
                    description:
                        "Bold, architectural, and unapologetically structured for architecture practices, interior designers, and visual studios. Blending 'Atmospheric Brutalism' with refined typography, raw slate tones, terracotta accents, and subtle 35mm film grain, it breaks away from predictable vertical feeds with a sweeping horizontal project gallery and tactile brutalist hover states.",
                    highlights: {
                        purpose:
                            "Architectural Firms, Interior Designers, High-end Creative Studios, Portfolios",
                        style: "Atmospheric Brutalism, Film Grain, Muted Tones",
                        features:
                            "Sweeping horizontal scroll gallery, Native CSS film grain overlay, Brutalist drop-shadow hovers",
                    },
                    videoUrl: "SkyArchitecture.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "sky-desk.png",
                    screenshotMobile: "sky-mob.webp",
                    tags: [
                        "Portfolio",
                        "Zen",
                        "Minimalism",
                        "Brutalism",
                        "Geometric",
                    ],
                },
                {
                    id: "polar",
                    title: "Dopamine Rush",
                    subtitle: "High-Energy Product & E-Commerce Promo Page",
                    description:
                        "Loud, kinetic, and impossible to ignore. Built for disruptive food and beverage brands, streetwear drops, and bold e-commerce launches, this dark brutalist showcase pairs high-voltage neon accents (berry red, mango orange, electric blue) with draggable product rails, continuous kinetic marquees, glitch typography, and a cursor-reactive 3D holographic 'scratch ticket' for interactive promotions.",
                    highlights: {
                        purpose:
                            "Web-shops, Disruptive Food/Beverage Brands, Streetwear Drops, High-Energy E-commerce",
                        style: "Colorful Brutalism, Neon Accents, 3D Textures",
                        features:
                            "CSS text glitch effects, Drag-to-scroll galleries, Continuous marquees",
                        special:
                            "Interactive 3D holographic 'scratch ticket' mapped to mouse movement",
                    },
                    videoUrl: "Polar.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "polar-desktop.png",
                    screenshotMobile: "polar.png",
                    tags: [
                        "E-commerce",
                        "Web-shop",
                        "Brutalism",
                        "3D",
                        "Innovative",
                        "Geometric",
                    ],
                },
                {
                    id: "book",
                    title: "Books Are Always in Style",
                    subtitle:
                        "Avant-Garde Promotional Page for Authors, Books & Exhibitions",
                    description:
                        "A conceptual storytelling experience crafted for authors launching a book, curators promoting an exhibition, or thinkers sharing signature work. It bridges classic literary publishing—warm unbleached paper tones and literary serifs—with dark terminal UI accents, featuring an interactive diagnostic flowchart quiz, an ASCII-art author dossier, and a live SVG handwritten signature animation.",
                    highlights: {
                        purpose:
                            "Artists, Authors, Book Launches, Art Exhibitions, Thought-Leader Portfolios",
                        style: "Hybrid Editorial & Terminal UI",
                        features:
                            "Snappy mechanical spring reveals, Continuous SVG path-drawing, Stylized ASCII art dossier",
                        special:
                            "Interactive multi-step diagnostic flowchart quiz",
                    },
                    videoUrl: "VerySpecialConvo.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "convo-desktop.webp",
                    screenshotMobile: "convo.webp",
                    tags: ["Portfolio", "Elegant", "Web-shop", "Geometric"],
                },
                {
                    id: "neonvinyl",
                    title: "Cyberpunk Nostalgia",
                    subtitle:
                        "Retro-Futuristic Landing Page for Tech Products, Platforms & Music",
                    description:
                        "Step into a neon-lit future built for digital products, indie game studios, creative platforms, and music releases. Inspired by 80s retro-futurism and cyberpunk cinema, it combines deep space-black surfaces with glowing cyan and magenta accents, subtle CRT scanlines, a multimedia story slider, and an interactive spinning 'Neon Vinyl' record that accelerates as visitors engage.",
                    highlights: {
                        purpose:
                            "Tech Products, Digital Platforms, Indie Game Studios, Music Releases",
                        style: "Cyberpunk, Retro-Futurism, CRT Scanlines",
                        features:
                            "Rich narrative multimedia slider, Persistent CRT monitor scanlines, Animated laser scans",
                        special:
                            "Interactive rotating 'Neon Vinyl' CSS animations responding to user interaction",
                    },
                    videoUrl: "Vinyl.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "vinyl-desktop.png",
                    screenshotMobile: "chronos-mobile.webp",
                    tags: ["3D", "Retro-futurism", "Innovative", "Geometric"],
                },
                {
                    id: "tektonika",
                    title: "Interactive 3D Blueprint for Studio",
                    subtitle:
                        "3D Interactive Exhibition Page for Galleries, Architects & Tech Demos",
                    description:
                        "A contemporary homage to early 20th-century Constructivism and the Bauhaus movement, powered by real-time WebGL. Designed for art galleries, architectural practices, and forward-thinking startups, the backdrop features crisp geometric primitives in primary colors mathematically synced to user scroll—rotating and shifting with mechanical precision.",
                    highlights: {
                        purpose:
                            "Art Galleries, Architectural Portfolios, Tech Startups, Digital Exhibitions",
                        style: "Bauhaus, Constructivism, Minimalism",
                        features:
                            "Hardware-accelerated rendering, Strict constructivist layout, Mechanical scroll transitions",
                        special:
                            "Fully interactive, scroll-synced 3D WebGL geometric scene",
                    },
                    videoUrl: "Tektonika.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "convo-desktop.webp",
                    screenshotMobile: "convo.webp",
                    tags: [
                        "Portfolio",
                        "3D",
                        "Minimalism",
                        "Innovative",
                        "Art",
                        "Geometric",
                    ],
                },
                {
                    id: "mondrianesque",
                    title: "Mondrian's Diary",
                    subtitle:
                        "Vibrant Geometric Landing Page for Creative Agencies & Startups",
                    description:
                        "Sharp, architectural, and unmistakably bold. Inspired by De Stijl and Piet Mondrian, this design rejects soft corporate clichés in favor of crisp structural grid lines, stark black-and-white contrast, high-voltage primary color blocks, and snappy spring physics that lock into place like a precision instrument.",
                    highlights: {
                        purpose:
                            "Creative Agencies, Avant-Garde Tech Startups, Design Studios, Innovative B2B Firms",
                        style: "Mondrian-Inspired, Primary Colors, Bold Grids, High Contrast",
                        features:
                            "De Stijl color blocking, Rigid structural grids, High-stiffness snappy spring animations",
                    },
                    videoUrl: "Mondrian.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "convo-desktop.webp",
                    screenshotMobile: "convo.webp",
                    tags: ["Portfolio", "Innovative", "Art", "Geometric"],
                },
                {
                    id: "bauhausic",
                    title: "Form Follows Function",
                    subtitle:
                        "Bold Geometric Template for Creative Agencies and Art Portfolios",
                    description:
                        "A kinetic celebration of the Bauhaus ethos where pure geometry and primary colors command attention without visual clutter. Thick structural rules, oversized heavy typography, and staggered scroll-triggered reveals guide the eye effortlessly—proving how unforgettable digital experiences emerge from disciplined, purposeful form.",
                    highlights: {
                        purpose:
                            "Avant-garde Design Agencies, Artist Portfolios, Digital Exhibitions, Creative Studios",
                        style: "Digital Bauhaus, Geometric, Primary Colors",
                        features:
                            "Oversized kinetic typography, CSS-drawn geometric shapes, Staggered scroll-triggered fade-ins",
                    },
                    videoUrl: "Kinetika.webm",
                    screenshotHome: "VerySpecialConvo-home.png",
                    screenshotDesktop: "kinetika-desktop.webp",
                    screenshotMobile: "kinetika.png",
                    tags: [
                        "Portfolio",
                        "Innovative",
                        "Art",
                        "Zen",
                        "Geometric",
                    ],
                },
            ],
        },
        services: {
            title: "Services",
            subtitle: "End-to-End Digital Craft",
            list: [
                {
                    title: "Custom Web Engineering",
                    desc: "Already have a visual concept or design system? We translate your vision into fast, responsive, interactive code—complete with smooth animations, clean architecture, and search-engine optimization built in from line one.",
                    imgUrl: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop",
                    imgClass:
                        "w-full h-full object-cover transition-transform duration-500 group-hover:scale-110",
                },
                {
                    title: "Brand Identity, Design & Full Build",
                    desc: "Starting from a blank canvas or ready for a bold transformation? We handle the complete journey—from uncovering your brand's core personality and visual identity to interactive 3D design, copy refinement, development, and launch.",
                    imgUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop",
                    imgClass:
                        "w-full h-full object-cover transition-transform duration-500 group-hover:scale-110",
                },
                {
                    title: "Deployment, Hosting & Ongoing Care",
                    desc: "A great site needs rock-solid infrastructure behind it. We manage domain setup, SSL security, high-speed deployment, and continuous updates so your digital home stays fast, secure, and effortless to run.",
                    imgUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
                    imgClass:
                        "w-full h-full object-cover opacity-50 transition-transform duration-500 group-hover:scale-110",
                },
            ],
            modal: {
                items: [
                    {
                        id: "branding",
                        title: "Visual Identity & Branding",
                        desc: "Distinctive logos, color systems, and typography that capture your true persona.",
                        img: "https://cdn-icons-png.flaticon.com/512/1256/1256650.png",
                    },
                    {
                        id: "design",
                        title: "Bespoke Web & 3D Design",
                        desc: "Immersive, interactive interfaces crafted to turn first-time visitors into loyal clients.",
                        img: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
                    },
                    {
                        id: "dev",
                        title: "Frontend & Full-Stack Development",
                        desc: "Fast, accessible, future-ready code engineered for smooth performance on every screen.",
                        img: "https://cdn-icons-png.flaticon.com/512/1005/1005141.png",
                    },
                    {
                        id: "deploy",
                        title: "Launch & Infrastructure Setup",
                        desc: "Domain configuration, high-speed hosting, SSL encryption, and technical SEO.",
                        img: "https://cdn-icons-png.flaticon.com/512/8099/8099466.png",
                    },
                    {
                        id: "maint",
                        title: "Ongoing Support & Evolution",
                        desc: "Proactive updates, backups, and feature iterations as your business grows.",
                        img: "https://cdn-icons-png.flaticon.com/512/1006/1006517.png",
                    },
                ],
                btn: "Request Selected Services",
                total: "Selected:",
            },
        },
        projects: {
            title: "Selected Works",
            viewProject: "Explore Case",
            items: [
                {
                    title: "Lit Art",
                    desc: "Boosted user engagement by 40% through an expressive, intuitive literary interface.",
                    stack: ["React", "Node.js", "MongoDB"],
                    full: "An interactive language and literature learning platform built to prove that educational tools can feel atmospheric, tactile, and deeply engaging.",
                    url: "https://marina-majden.github.io/litart",
                    urlShowcase: "https://marina-majden.github.io/litart",
                },
                {
                    title: "Need Help",
                    desc: "A human-centered platform connecting anonymous questions with thoughtful, empathetic expert guidance.",
                    stack: ["Next.js", "Stripe", "Tailwind"],
                    full: "In an era flooded with generic automated replies, real human insight matters more than ever. We built Need Help as a calm, trustworthy digital space where users can ask sensitive questions anonymously and receive nuanced, empathetic answers from verified human experts.",
                    url: "https://need-help.netlify.app",
                    urlShowcase: "https://marina-majden.github.io/need-help",
                },
                {
                    title: "Anđa and Roko Save Christmas",
                    desc: "A bespoke, print-ready interactive digital storybook tailored around real people and places.",
                    stack: [
                        "React",
                        "Adobe Firefly",
                        "Vite",
                        "Gemini",
                        "TailwindCSS",
                        "Web Speech API",
                    ],
                    full: "An interactive digital storybook blending custom narrative writing, generative illustration, and synchronized voice narration. Every character, setting, and plot detail is crafted around real lives—delivering an emotional keepsake available both as a responsive web experience and a print-ready edition.",
                    url: "https://christmas-storybook.netlify.app",
                    urlShowcase: "https://marina-majden.github.io/storybook",
                },
                {
                    title: "Unplugged App",
                    desc: "A conscious 'anti-network' designed to inspire real-world presence over endless scrolling.",
                    stack: ["React", "React Router v7", "TailwindCSS"],
                    full: "More than an interface, Unplugged is a digital manifesto encouraging intentional disconnection from algorithmic feeds and meaningful reconnection with offline life.",
                    url: "https://unplugged.netlify.app",
                    urlShowcase: "https://marina-majden.github.io/unplugged",
                },
                {
                    title: "SongFinder App",
                    desc: "Instant music discovery engine powered by lyric fragments and live audio previews.",
                    stack: ["HTML5", "CSS3", "Vanilla JavaScript", "iTunesAPI"],
                    full: "A lightweight, zero-framework web application built for rapid asynchronous API querying and responsive DOM interaction—delivering instant song matches, cover art, and 30-second audio previews from a single remembered lyric.",
                    url: "https://marina-majden.github.io/song-finder/",
                    urlShowcase: "https://marina-majden.github.io/songfinder",
                },
            ],
        },
        contact: {
            title: "Contact",
            instruction: "Ready to build a website people actually remember?",
            text: "Tell us about your business, your vision, or the atmosphere you want your clients to feel the moment they land on your page. Let's craft a digital space that truly represents you.",
            sender: "Your Name",
            email: "E-mail Address",
            message: "Tell us about your project",
            cta: "Send Message",
            agree: "I agree to have my details used solely to respond to my inquiry.",
        },
        footer: {
            copyright: "Web Machine. All rights reserved.",
        },
        litart: {
            title: "Lit Art Lab",
            subtitle: "Where words meet interactive pixels.",
            desc: "Our experimental playground exploring the intersection of digital poetry, visual art history, and generative web aesthetics.",
            back: "Back to Studio",
            contextTitle: "Context is King (Word)",
            contextDesc:
                "Experience how meaning transforms when you shift the surrounding environment.",
            visualTitle: "Perception is Reality (Image)",
            visualDesc:
                "One motif, multiple visual worlds—discover how style shapes emotion.",
            nextBtn: "Shift Context",
            nextVisualBtn: "Shift Style",
        },
    },
};

const contextVariations: Record<string, ContextVariation[]> = {
    hr: [
        {
            word: "Ruka",
            before: "Boli me desna",
            after: "cijeli dan!",
            source: "Doslovno značenje",
            colorClass: "bg-gray-900/30 border-gray-800 text-gray-200",
            btnClass: "hover:bg-gray-500/50 border-gray-500 text-gray-900",
            tone: "Neutralno",
        },
        {
            word: "Ruka",
            before: "Njegova je",
            after: "bila topla i sigurna, utočište u oluji.",
            source: "Ljubavna lirika",
            colorClass: "bg-pink-900/30 border-pink-500 text-pink-200",
            btnClass: "hover:bg-pink-500 border-pink-500 text-pink-400",
            tone: "Nježnost",
        },
        {
            word: "Ruka",
            before: "Hladna",
            after: "pravde stići će svakoga tko se ogriješio.",
            source: "Epska poezija",
            colorClass: "bg-blue-900/30 border-blue-500 text-blue-200",
            btnClass: "hover:bg-blue-500 border-blue-500 text-blue-400",
            tone: "Pravda",
        },
        {
            word: "Ruka",
            before: "Drhtava",
            after: "starca posegnula je za korom suhog kruha.",
            source: "Socijalni realizam",
            colorClass: "bg-amber-900/30 border-amber-500 text-amber-200",
            btnClass: "hover:bg-amber-500 border-amber-500 text-amber-400",
            tone: "Patnja",
        },
        {
            word: "Ruka",
            before: "Blijeda",
            after: "je beživotno pala niz rub kreveta.",
            source: "Naturalizam",
            colorClass: "bg-slate-800 border-slate-500 text-slate-300",
            btnClass: "hover:bg-slate-500 border-slate-500 text-slate-400",
            tone: "Kraj",
        },
    ],
    en: [
        {
            word: "Hlad",
            before: "My right",
            after: "hurts all day!",
            source: "Literal meaning",
            colorClass: "bg-gray-900/30 border-gray-800 text-gray-200",
            btnClass: "hover:bg-gray-500/50 border-gray-500 text-gray-900",
            tone: "Neutral",
        },
        {
            word: "Hand",
            before: "His",
            after: "was warm and safe, a shelter in the storm.",
            source: "Romantic Lyric",
            colorClass: "bg-pink-900/30 border-pink-500 text-pink-200",
            btnClass: "hover:bg-pink-500 border-pink-500 text-pink-400",
            tone: "Tenderness",
        },
        {
            word: "Hand",
            before: "The cold",
            after: "of justice will reach anyone who has sinned.",
            source: "Epic Poetry",
            colorClass: "bg-blue-900/30 border-blue-500 text-blue-200",
            btnClass: "hover:bg-blue-500 border-blue-500 text-blue-400",
            tone: "Justice",
        },
        {
            word: "Hand",
            before: "The trembling",
            after: "of the old man reached for the dry crust of bread.",
            source: "Social Realism",
            colorClass: "bg-amber-900/30 border-amber-500 text-amber-200",
            btnClass: "hover:bg-amber-500 border-amber-500 text-amber-400",
            tone: "Suffering",
        },
        {
            word: "Hand",
            before: "The pale",
            after: "dropped lifelessly down the side of the bed.",
            source: "Naturalism",
            colorClass: "bg-slate-800 border-slate-500 text-slate-300",
            btnClass: "hover:bg-slate-500 border-slate-500 text-slate-400",
            tone: "The End",
        },
    ],
};

const visualContextVariations: Record<string, VisualVariation[]> = {
    hr: [
        {
            motif: "Motiv",
            style: "Klasični Realizam",
            desc: "Vjerna reprezentacija stvarnosti. Svjetlo i sjena (chiaroscuro) grade volumen. Emocija je suzdržana, fokus je na vještini i promatranju.",
            img: "/api/placeholder/500/500",
            colorClass: "bg-stone-900/40 border-amber-600/50 text-amber-100",
            btnClass: "hover:bg-amber-700 border-amber-600 text-amber-500",
            tone: "Objektivnost",
        },
        {
            motif: "Motiv",
            style: "Ekspresionizam",
            desc: "Stvarnost je iskrivljena kako bi se izrazila unutarnja emocija. Boje su jarke, potezi kista agresivni. Nije bitno što vidimo, već što osjećamo.",
            img: "/api/placeholder/500/500",
            colorClass: "bg-orange-900/30 border-orange-500 text-orange-200",
            btnClass: "hover:bg-orange-600 border-orange-500 text-orange-500",
            tone: "Krik",
        },
        {
            motif: "Motiv",
            style: "Cyber / Glitch Art",
            desc: "Digitalna dekonstrukcija. Pikseli, šum i neonske boje. Tradicionalni motiv postaje podatak izgubljen u prijenosu. Ljepota je u grešci.",
            img: "/api/placeholder/500/500",
            colorClass: "bg-cyan-900/30 border-cyan-400 text-cyan-200",
            btnClass: "hover:bg-cyan-500 border-cyan-400 text-cyan-400",
            tone: "Sintetičko",
        },
    ],
    en: [
        {
            motif: "Motif",
            style: "Classical Realism",
            desc: "Faithful representation of reality. Light and shadow (chiaroscuro) build volume. Emotion is restrained, focus is on skill and observation.",
            img: "/api/placeholder/500/500",
            colorClass: "bg-stone-900/40 border-amber-600/50 text-amber-100",
            btnClass: "hover:bg-amber-700 border-amber-600 text-amber-500",
            tone: "Objectivity",
        },
        {
            motif: "Motif",
            style: "Expressionism",
            desc: "Reality distorted to express inner emotion. Colors are vivid, brushstrokes aggressive. It matters not what we see, but what we feel.",
            img: "/api/placeholder/500/500",
            colorClass: "bg-orange-900/30 border-orange-500 text-orange-200",
            btnClass: "hover:bg-orange-600 border-orange-500 text-orange-500",
            tone: "The Scream",
        },
        {
            motif: "Motif",
            style: "Cyber / Glitch Art",
            desc: "Digital deconstruction. Pixels, noise, and neon colors. The traditional motif becomes data lost in transmission. Beauty is found in the error.",
            img: "/api/placeholder/500/500",
            colorClass: "bg-cyan-900/30 border-cyan-400 text-cyan-200",
            btnClass: "hover:bg-cyan-500 border-cyan-400 text-cyan-400",
            tone: "Synthetic",
        },
    ],
};

export { content, contextVariations, visualContextVariations };
export type { ContentData, ContentSection, ContextVariation, VisualVariation };
