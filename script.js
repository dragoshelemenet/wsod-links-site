(() => {
  const WSOD_ORIGIN = 'https://wsod.cloud';
  const CATALOG_URL = 'https://wsod.cloud/visual-catalog.json';
  const WSOD_CLOUD_LANGS = new Set(['ro', 'en', 'fr', 'ru']);
  const VALID_CATS = new Set(['video', 'foto', 'grafica', 'website', 'audio', 'meta-ads']);

  // 34 languages (Europe + major developed markets). UI, tooltips, WhatsApp
  // messages, hover folder titles and auto-detection are localized for all.
  const LANGUAGES = {
  "en": {
    "flag": "🇬🇧",
    "name": "English",
    "wa": "Hi! I'd like to discuss a project.",
    "sec": {
      "video": "Video",
      "foto": "Photo",
      "grafica": "Design",
      "website": "Websites",
      "audio": "Audio",
      "meta-ads": "Meta Ads",
      "brand": "Brand"
    },
    "div": {
      "models": "Models",
      "brands": "Brands"
    },
    "tips": {
      "wsod": "Made by WSOD.PROD",
      "brand": "Client",
      "top": "Top Pick",
      "ai": "AI Production",
      "before": "Before / After",
      "wa": "Order on WhatsApp",
      "call": "Call now"
    }
  },
  "ro": {
    "flag": "🇷🇴",
    "name": "Română",
    "wa": "Bună ziua, doresc să fac o comandă!",
    "sec": {
      "video": "Video",
      "foto": "Foto",
      "grafica": "Grafică",
      "website": "Website-uri",
      "audio": "Audio",
      "meta-ads": "Meta Ads",
      "brand": "Brand"
    },
    "div": {
      "models": "Modele",
      "brands": "Branduri"
    },
    "tips": {
      "wsod": "Făcut de WSOD.PROD",
      "brand": "Client",
      "top": "Top Proiect",
      "ai": "Producție AI",
      "before": "Înainte / După",
      "wa": "Comandă pe WhatsApp",
      "call": "Sună acum"
    }
  },
  "ru": {
    "flag": "🇷🇺",
    "name": "Русский",
    "wa": "Здравствуйте! Хочу обсудить проект.",
    "sec": {
      "video": "Видео",
      "foto": "Фото",
      "grafica": "Дизайн",
      "website": "Сайты",
      "audio": "Аудио",
      "meta-ads": "Реклама",
      "brand": "Бренд"
    },
    "div": {
      "models": "Модели",
      "brands": "Бренды"
    },
    "tips": {
      "wsod": "Сделано WSOD.PROD",
      "brand": "Клиент",
      "top": "Топ проект",
      "ai": "AI Продакшн",
      "before": "До / После",
      "wa": "Заказать в WhatsApp",
      "call": "Позвонить"
    }
  },
  "fr": {
    "flag": "🇫🇷",
    "name": "Français",
    "wa": "Bonjour ! Je souhaite discuter d'un projet.",
    "sec": {
      "video": "Vidéo",
      "foto": "Photo",
      "grafica": "Design",
      "website": "Sites Web",
      "audio": "Audio",
      "meta-ads": "Publicité",
      "brand": "Marque"
    },
    "div": {
      "models": "Modèles",
      "brands": "Marques"
    },
    "tips": {
      "wsod": "Créé par WSOD.PROD",
      "brand": "Client",
      "top": "Top Projet",
      "ai": "Production IA",
      "before": "Avant / Après",
      "wa": "Commander (WhatsApp)",
      "call": "Appeler"
    }
  },
  "de": {
    "flag": "🇩🇪",
    "name": "Deutsch",
    "wa": "Hallo! Ich möchte ein Projekt besprechen.",
    "sec": {
      "video": "Video",
      "foto": "Foto",
      "grafica": "Design",
      "website": "Websites",
      "audio": "Audio",
      "meta-ads": "Werbeanzeigen",
      "brand": "Marke"
    },
    "div": {
      "models": "Models",
      "brands": "Marken"
    },
    "tips": {
      "wsod": "Erstellt von WSOD.PROD",
      "brand": "Kunde",
      "top": "Top-Projekt",
      "ai": "KI-Produktion",
      "before": "Vorher / Nachher",
      "wa": "Per WhatsApp bestellen",
      "call": "Jetzt anrufen"
    }
  },
  "es": {
    "flag": "🇪🇸",
    "name": "Español",
    "wa": "¡Hola! Me gustaría hablar de un proyecto.",
    "sec": {
      "video": "Vídeo",
      "foto": "Foto",
      "grafica": "Diseño",
      "website": "Webs",
      "audio": "Audio",
      "meta-ads": "Meta Ads",
      "brand": "Marca"
    },
    "div": {
      "models": "Modelos",
      "brands": "Marcas"
    },
    "tips": {
      "wsod": "Hecho por WSOD.PROD",
      "brand": "Cliente",
      "top": "Proyecto destacado",
      "ai": "Producción IA",
      "before": "Antes / Después",
      "wa": "Pedir por WhatsApp",
      "call": "Llamar ahora"
    }
  },
  "it": {
    "flag": "🇮🇹",
    "name": "Italiano",
    "wa": "Ciao! Vorrei parlare di un progetto.",
    "sec": {
      "video": "Video",
      "foto": "Foto",
      "grafica": "Design",
      "website": "Siti Web",
      "audio": "Audio",
      "meta-ads": "Pubblicità",
      "brand": "Marchio"
    },
    "div": {
      "models": "Modelle",
      "brands": "Marchi"
    },
    "tips": {
      "wsod": "Creato da WSOD.PROD",
      "brand": "Cliente",
      "top": "Progetto top",
      "ai": "Produzione IA",
      "before": "Prima / Dopo",
      "wa": "Ordina su WhatsApp",
      "call": "Chiama ora"
    }
  },
  "pt": {
    "flag": "🇵🇹",
    "name": "Português",
    "wa": "Olá! Gostaria de falar sobre um projeto.",
    "sec": {
      "video": "Vídeo",
      "foto": "Foto",
      "grafica": "Design",
      "website": "Sites",
      "audio": "Áudio",
      "meta-ads": "Anúncios",
      "brand": "Marca"
    },
    "div": {
      "models": "Modelos",
      "brands": "Marcas"
    },
    "tips": {
      "wsod": "Feito por WSOD.PROD",
      "brand": "Cliente",
      "top": "Projeto em destaque",
      "ai": "Produção IA",
      "before": "Antes / Depois",
      "wa": "Pedir no WhatsApp",
      "call": "Ligar agora"
    }
  },
  "nl": {
    "flag": "🇳🇱",
    "name": "Nederlands",
    "wa": "Hallo! Ik wil graag een project bespreken.",
    "sec": {
      "video": "Video",
      "foto": "Foto",
      "grafica": "Design",
      "website": "Websites",
      "audio": "Audio",
      "meta-ads": "Advertenties",
      "brand": "Merk"
    },
    "div": {
      "models": "Modellen",
      "brands": "Merken"
    },
    "tips": {
      "wsod": "Gemaakt door WSOD.PROD",
      "brand": "Klant",
      "top": "Topproject",
      "ai": "AI-productie",
      "before": "Voor / Na",
      "wa": "Bestel via WhatsApp",
      "call": "Bel nu"
    }
  },
  "pl": {
    "flag": "🇵🇱",
    "name": "Polski",
    "wa": "Dzień dobry! Chciałbym porozmawiać o projekcie.",
    "sec": {
      "video": "Wideo",
      "foto": "Zdjęcia",
      "grafica": "Grafika",
      "website": "Strony",
      "audio": "Audio",
      "meta-ads": "Reklamy",
      "brand": "Marka"
    },
    "div": {
      "models": "Modelki",
      "brands": "Marki"
    },
    "tips": {
      "wsod": "Wykonane przez WSOD.PROD",
      "brand": "Klient",
      "top": "Wyróżniony projekt",
      "ai": "Produkcja AI",
      "before": "Przed / Po",
      "wa": "Zamów przez WhatsApp",
      "call": "Zadzwoń teraz"
    }
  },
  "sv": {
    "flag": "🇸🇪",
    "name": "Svenska",
    "wa": "Hej! Jag vill diskutera ett projekt.",
    "sec": {
      "video": "Video",
      "foto": "Foto",
      "grafica": "Design",
      "website": "Webbplatser",
      "audio": "Ljud",
      "meta-ads": "Annonser",
      "brand": "Varumärke"
    },
    "div": {
      "models": "Modeller",
      "brands": "Varumärken"
    },
    "tips": {
      "wsod": "Skapat av WSOD.PROD",
      "brand": "Kund",
      "top": "Toppprojekt",
      "ai": "AI-produktion",
      "before": "Före / Efter",
      "wa": "Beställ via WhatsApp",
      "call": "Ring nu"
    }
  },
  "no": {
    "flag": "🇳🇴",
    "name": "Norsk",
    "wa": "Hei! Jeg vil gjerne diskutere et prosjekt.",
    "sec": {
      "video": "Video",
      "foto": "Foto",
      "grafica": "Design",
      "website": "Nettsteder",
      "audio": "Lyd",
      "meta-ads": "Annonser",
      "brand": "Merkevare"
    },
    "div": {
      "models": "Modeller",
      "brands": "Merkevarer"
    },
    "tips": {
      "wsod": "Laget av WSOD.PROD",
      "brand": "Kunde",
      "top": "Toppprosjekt",
      "ai": "AI-produksjon",
      "before": "Før / Etter",
      "wa": "Bestill på WhatsApp",
      "call": "Ring nå"
    }
  },
  "da": {
    "flag": "🇩🇰",
    "name": "Dansk",
    "wa": "Hej! Jeg vil gerne drøfte et projekt.",
    "sec": {
      "video": "Video",
      "foto": "Foto",
      "grafica": "Design",
      "website": "Hjemmesider",
      "audio": "Lyd",
      "meta-ads": "Annoncer",
      "brand": "Mærke"
    },
    "div": {
      "models": "Modeller",
      "brands": "Mærker"
    },
    "tips": {
      "wsod": "Lavet af WSOD.PROD",
      "brand": "Kunde",
      "top": "Topprojekt",
      "ai": "AI-produktion",
      "before": "Før / Efter",
      "wa": "Bestil via WhatsApp",
      "call": "Ring nu"
    }
  },
  "fi": {
    "flag": "🇫🇮",
    "name": "Suomi",
    "wa": "Hei! Haluaisin keskustella projektista.",
    "sec": {
      "video": "Video",
      "foto": "Kuva",
      "grafica": "Design",
      "website": "Verkkosivut",
      "audio": "Ääni",
      "meta-ads": "Mainokset",
      "brand": "Brändi"
    },
    "div": {
      "models": "Mallit",
      "brands": "Brändit"
    },
    "tips": {
      "wsod": "Tehnyt WSOD.PROD",
      "brand": "Asiakas",
      "top": "Huippuprojekti",
      "ai": "AI-tuotanto",
      "before": "Ennen / Jälkeen",
      "wa": "Tilaa WhatsAppissa",
      "call": "Soita nyt"
    }
  },
  "is": {
    "flag": "🇮🇸",
    "name": "Íslenska",
    "wa": "Halló! Mig langar að ræða verkefni.",
    "sec": {
      "video": "Myndband",
      "foto": "Ljósmynd",
      "grafica": "Hönnun",
      "website": "Vefsíður",
      "audio": "Hljóð",
      "meta-ads": "Auglýsingar",
      "brand": "Vörumerki"
    },
    "div": {
      "models": "Fyrirsætur",
      "brands": "Vörumerki"
    },
    "tips": {
      "wsod": "Gert af WSOD.PROD",
      "brand": "Viðskiptavinur",
      "top": "Toppverkefni",
      "ai": "AI-framleiðsla",
      "before": "Fyrir / Eftir",
      "wa": "Panta á WhatsApp",
      "call": "Hringja núna"
    }
  },
  "et": {
    "flag": "🇪🇪",
    "name": "Eesti",
    "wa": "Tere! Soovin projektist rääkida.",
    "sec": {
      "video": "Video",
      "foto": "Foto",
      "grafica": "Disain",
      "website": "Veebilehed",
      "audio": "Heli",
      "meta-ads": "Reklaamid",
      "brand": "Bränd"
    },
    "div": {
      "models": "Modellid",
      "brands": "Brändid"
    },
    "tips": {
      "wsod": "Loonud WSOD.PROD",
      "brand": "Klient",
      "top": "Tippprojekt",
      "ai": "AI-toodang",
      "before": "Enne / Pärast",
      "wa": "Telli WhatsAppis",
      "call": "Helista kohe"
    }
  },
  "lv": {
    "flag": "🇱🇻",
    "name": "Latviešu",
    "wa": "Sveiki! Es vēlos pārrunāt projektu.",
    "sec": {
      "video": "Video",
      "foto": "Foto",
      "grafica": "Dizains",
      "website": "Tīmekļa vietnes",
      "audio": "Audio",
      "meta-ads": "Reklāmas",
      "brand": "Zīmols"
    },
    "div": {
      "models": "Modeļi",
      "brands": "Zīmoli"
    },
    "tips": {
      "wsod": "Veidojis WSOD.PROD",
      "brand": "Klients",
      "top": "Labākais projekts",
      "ai": "AI ražošana",
      "before": "Pirms / Pēc",
      "wa": "Pasūtīt WhatsApp",
      "call": "Zvanīt tagad"
    }
  },
  "lt": {
    "flag": "🇱🇹",
    "name": "Lietuvių",
    "wa": "Sveiki! Norėčiau aptarti projektą.",
    "sec": {
      "video": "Vaizdo įrašai",
      "foto": "Nuotraukos",
      "grafica": "Dizainas",
      "website": "Svetainės",
      "audio": "Garso įrašai",
      "meta-ads": "Reklamos",
      "brand": "Prekės ženklas"
    },
    "div": {
      "models": "Modeliai",
      "brands": "Prekės ženklai"
    },
    "tips": {
      "wsod": "Sukūrė WSOD.PROD",
      "brand": "Klientas",
      "top": "Geriausias projektas",
      "ai": "AI gamyba",
      "before": "Prieš / Po",
      "wa": "Užsakyti WhatsApp",
      "call": "Skambinti dabar"
    }
  },
  "cs": {
    "flag": "🇨🇿",
    "name": "Čeština",
    "wa": "Dobrý den! Rád bych probral projekt.",
    "sec": {
      "video": "Video",
      "foto": "Fotografie",
      "grafica": "Design",
      "website": "Weby",
      "audio": "Audio",
      "meta-ads": "Reklamy",
      "brand": "Značka"
    },
    "div": {
      "models": "Modely",
      "brands": "Značky"
    },
    "tips": {
      "wsod": "Vytvořil WSOD.PROD",
      "brand": "Klient",
      "top": "Top projekt",
      "ai": "AI produkce",
      "before": "Před / Po",
      "wa": "Objednat přes WhatsApp",
      "call": "Zavolat nyní"
    }
  },
  "sk": {
    "flag": "🇸🇰",
    "name": "Slovenčina",
    "wa": "Dobrý deň! Rád by som prebral projekt.",
    "sec": {
      "video": "Video",
      "foto": "Fotografie",
      "grafica": "Dizajn",
      "website": "Weby",
      "audio": "Audio",
      "meta-ads": "Reklamy",
      "brand": "Značka"
    },
    "div": {
      "models": "Modelky",
      "brands": "Značky"
    },
    "tips": {
      "wsod": "Vytvoril WSOD.PROD",
      "brand": "Klient",
      "top": "Top projekt",
      "ai": "AI produkcia",
      "before": "Pred / Po",
      "wa": "Objednať cez WhatsApp",
      "call": "Zavolať teraz"
    }
  },
  "hu": {
    "flag": "🇭🇺",
    "name": "Magyar",
    "wa": "Szia! Szeretnék egy projektről beszélni.",
    "sec": {
      "video": "Videó",
      "foto": "Fotó",
      "grafica": "Grafika",
      "website": "Weboldalak",
      "audio": "Hang",
      "meta-ads": "Hirdetések",
      "brand": "Márka"
    },
    "div": {
      "models": "Modellek",
      "brands": "Márkák"
    },
    "tips": {
      "wsod": "Készítette: WSOD.PROD",
      "brand": "Ügyfél",
      "top": "Kiemelt projekt",
      "ai": "AI gyártás",
      "before": "Előtte / Utána",
      "wa": "Rendelés WhatsAppon",
      "call": "Hívás most"
    }
  },
  "sl": {
    "flag": "🇸🇮",
    "name": "Slovenščina",
    "wa": "Pozdravljeni! Rad bi se pogovoril o projektu.",
    "sec": {
      "video": "Video",
      "foto": "Fotografija",
      "grafica": "Oblikovanje",
      "website": "Spletna mesta",
      "audio": "Zvok",
      "meta-ads": "Oglasi",
      "brand": "Blagovna znamka"
    },
    "div": {
      "models": "Modeli",
      "brands": "Blagovne znamke"
    },
    "tips": {
      "wsod": "Ustvaril WSOD.PROD",
      "brand": "Stranka",
      "top": "Vrhunski projekt",
      "ai": "AI produkcija",
      "before": "Pred / Po",
      "wa": "Naroči prek WhatsApp",
      "call": "Pokliči zdaj"
    }
  },
  "hr": {
    "flag": "🇭🇷",
    "name": "Hrvatski",
    "wa": "Bok! Želio bih razgovarati o projektu.",
    "sec": {
      "video": "Video",
      "foto": "Fotografija",
      "grafica": "Dizajn",
      "website": "Web stranice",
      "audio": "Audio",
      "meta-ads": "Oglasi",
      "brand": "Brend"
    },
    "div": {
      "models": "Modeli",
      "brands": "Brendovi"
    },
    "tips": {
      "wsod": "Izradio WSOD.PROD",
      "brand": "Klijent",
      "top": "Vrhunski projekt",
      "ai": "AI produkcija",
      "before": "Prije / Poslije",
      "wa": "Naruči preko WhatsAppa",
      "call": "Nazovi sada"
    }
  },
  "sr": {
    "flag": "🇷🇸",
    "name": "Српски",
    "wa": "Здраво! Желео бих да разговарам о пројекту.",
    "sec": {
      "video": "Видео",
      "foto": "Фотографија",
      "grafica": "Дизајн",
      "website": "Сајтови",
      "audio": "Аудио",
      "meta-ads": "Огласи",
      "brand": "Бренд"
    },
    "div": {
      "models": "Модели",
      "brands": "Брендови"
    },
    "tips": {
      "wsod": "Направио WSOD.PROD",
      "brand": "Клијент",
      "top": "Топ пројекат",
      "ai": "AI продукција",
      "before": "Пре / После",
      "wa": "Поручи преко WhatsApp",
      "call": "Позови сада"
    }
  },
  "bg": {
    "flag": "🇧🇬",
    "name": "Български",
    "wa": "Здравейте! Искам да обсъдим проект.",
    "sec": {
      "video": "Видео",
      "foto": "Снимки",
      "grafica": "Дизайн",
      "website": "Уебсайтове",
      "audio": "Аудио",
      "meta-ads": "Реклами",
      "brand": "Марка"
    },
    "div": {
      "models": "Модели",
      "brands": "Марки"
    },
    "tips": {
      "wsod": "Създадено от WSOD.PROD",
      "brand": "Клиент",
      "top": "Топ проект",
      "ai": "AI продукция",
      "before": "Преди / След",
      "wa": "Поръчай в WhatsApp",
      "call": "Обади се сега"
    }
  },
  "el": {
    "flag": "🇬🇷",
    "name": "Ελληνικά",
    "wa": "Γεια σας! Θα ήθελα να συζητήσουμε ένα έργο.",
    "sec": {
      "video": "Βίντεο",
      "foto": "Φωτογραφία",
      "grafica": "Σχεδιασμός",
      "website": "Ιστότοποι",
      "audio": "Ήχος",
      "meta-ads": "Διαφημίσεις",
      "brand": "Μάρκα"
    },
    "div": {
      "models": "Μοντέλα",
      "brands": "Μάρκες"
    },
    "tips": {
      "wsod": "Δημιουργία WSOD.PROD",
      "brand": "Πελάτης",
      "top": "Κορυφαίο έργο",
      "ai": "Παραγωγή AI",
      "before": "Πριν / Μετά",
      "wa": "Παραγγελία στο WhatsApp",
      "call": "Καλέστε τώρα"
    }
  },
  "tr": {
    "flag": "🇹🇷",
    "name": "Türkçe",
    "wa": "Merhaba! Bir proje hakkında görüşmek istiyorum.",
    "sec": {
      "video": "Video",
      "foto": "Fotoğraf",
      "grafica": "Tasarım",
      "website": "Web Siteleri",
      "audio": "Ses",
      "meta-ads": "Reklamlar",
      "brand": "Marka"
    },
    "div": {
      "models": "Modeller",
      "brands": "Markalar"
    },
    "tips": {
      "wsod": "WSOD.PROD tarafından yapıldı",
      "brand": "Müşteri",
      "top": "Öne çıkan proje",
      "ai": "AI prodüksiyon",
      "before": "Önce / Sonra",
      "wa": "WhatsApp ile sipariş ver",
      "call": "Şimdi ara"
    }
  },
  "uk": {
    "flag": "🇺🇦",
    "name": "Українська",
    "wa": "Вітаю! Хочу обговорити проєкт.",
    "sec": {
      "video": "Відео",
      "foto": "Фото",
      "grafica": "Дизайн",
      "website": "Сайти",
      "audio": "Аудіо",
      "meta-ads": "Реклама",
      "brand": "Бренд"
    },
    "div": {
      "models": "Моделі",
      "brands": "Бренди"
    },
    "tips": {
      "wsod": "Створено WSOD.PROD",
      "brand": "Клієнт",
      "top": "Топ проєкт",
      "ai": "AI продакшн",
      "before": "До / Після",
      "wa": "Замовити в WhatsApp",
      "call": "Зателефонувати"
    }
  },
  "he": {
    "flag": "🇮🇱",
    "name": "עברית",
    "wa": "שלום! אני רוצה לדבר על פרויקט.",
    "sec": {
      "video": "וידאו",
      "foto": "תמונה",
      "grafica": "עיצוב",
      "website": "אתרים",
      "audio": "אודיו",
      "meta-ads": "פרסום",
      "brand": "מותג"
    },
    "div": {
      "models": "דוגמנים",
      "brands": "מותגים"
    },
    "tips": {
      "wsod": "נוצר על ידי WSOD.PROD",
      "brand": "לקוח",
      "top": "פרויקט נבחר",
      "ai": "הפקת AI",
      "before": "לפני / אחרי",
      "wa": "הזמנה בוואטסאפ",
      "call": "התקשר עכשיו"
    }
  },
  "ar": {
    "flag": "🇦🇪",
    "name": "العربية",
    "wa": "مرحباً! أريد مناقشة مشروع.",
    "sec": {
      "video": "فيديو",
      "foto": "صور",
      "grafica": "تصميم",
      "website": "مواقع",
      "audio": "صوت",
      "meta-ads": "إعلانات",
      "brand": "علامة"
    },
    "div": {
      "models": "عارضون",
      "brands": "علامات"
    },
    "tips": {
      "wsod": "من إنشاء WSOD.PROD",
      "brand": "العميل",
      "top": "مشروع مميز",
      "ai": "إنتاج بالذكاء الاصطناعي",
      "before": "قبل / بعد",
      "wa": "اطلب عبر واتساب",
      "call": "اتصل الآن"
    }
  },
  "hi": {
    "flag": "🇮🇳",
    "name": "हिन्दी",
    "wa": "नमस्ते! मैं एक प्रोजेक्ट पर चर्चा करना चाहता हूँ।",
    "sec": {
      "video": "वीडियो",
      "foto": "फोटो",
      "grafica": "डिज़ाइन",
      "website": "वेबसाइट्स",
      "audio": "ऑडियो",
      "meta-ads": "विज्ञापन",
      "brand": "ब्रांड"
    },
    "div": {
      "models": "मॉडल",
      "brands": "ब्रांड"
    },
    "tips": {
      "wsod": "WSOD.PROD द्वारा बनाया गया",
      "brand": "ग्राहक",
      "top": "टॉप प्रोजेक्ट",
      "ai": "AI प्रोडक्शन",
      "before": "पहले / बाद में",
      "wa": "WhatsApp पर ऑर्डर करें",
      "call": "अभी कॉल करें"
    }
  },
  "ja": {
    "flag": "🇯🇵",
    "name": "日本語",
    "wa": "こんにちは！プロジェクトについて相談したいです。",
    "sec": {
      "video": "動画",
      "foto": "写真",
      "grafica": "デザイン",
      "website": "ウェブサイト",
      "audio": "オーディオ",
      "meta-ads": "広告",
      "brand": "ブランド"
    },
    "div": {
      "models": "モデル",
      "brands": "ブランド"
    },
    "tips": {
      "wsod": "WSOD.PROD 制作",
      "brand": "クライアント",
      "top": "注目プロジェクト",
      "ai": "AI 制作",
      "before": "ビフォー / アフター",
      "wa": "WhatsApp で注文",
      "call": "今すぐ電話"
    }
  },
  "ko": {
    "flag": "🇰🇷",
    "name": "한국어",
    "wa": "안녕하세요! 프로젝트에 대해 상담하고 싶습니다.",
    "sec": {
      "video": "영상",
      "foto": "사진",
      "grafica": "디자인",
      "website": "웹사이트",
      "audio": "오디오",
      "meta-ads": "광고",
      "brand": "브랜드"
    },
    "div": {
      "models": "모델",
      "brands": "브랜드"
    },
    "tips": {
      "wsod": "WSOD.PROD 제작",
      "brand": "고객",
      "top": "추천 프로젝트",
      "ai": "AI 제작",
      "before": "이전 / 이후",
      "wa": "WhatsApp으로 주문",
      "call": "지금 전화"
    }
  },
  "zh": {
    "flag": "🇨🇳",
    "name": "中文",
    "wa": "你好！我想聊一个项目。",
    "sec": {
      "video": "视频",
      "foto": "照片",
      "grafica": "设计",
      "website": "网站",
      "audio": "音频",
      "meta-ads": "广告",
      "brand": "品牌"
    },
    "div": {
      "models": "模特",
      "brands": "品牌"
    },
    "tips": {
      "wsod": "由 WSOD.PROD 制作",
      "brand": "客户",
      "top": "精选项目",
      "ai": "AI 制作",
      "before": "之前 / 之后",
      "wa": "通过 WhatsApp 下单",
      "call": "立即致电"
    }
  }
};
  const VALID_LANGS = new Set(Object.keys(LANGUAGES));
  const RTL_LANGS = new Set(['ar', 'he']);
  // Order after the auto-detected language: most used / developed-world languages first, least used last.
  // Europe-first order: first 4 visible are EN, FR, RO, ES, then RU, then the rest by global usage.
  const POPULAR_ORDER = ['en', 'fr', 'ro', 'es', 'ru', 'de', 'it', 'pt', 'nl', 'pl', 'zh', 'hi', 'ar', 'ja', 'ko', 'tr', 'uk', 'el', 'cs', 'sv', 'hu', 'he', 'da', 'fi', 'no', 'sk', 'bg', 'hr', 'sr', 'lt', 'sl', 'lv', 'et', 'is'];

  const COUNTRY_LANG = {
    RO: 'ro', MD: 'ro',
    RU: 'ru', BY: 'ru', KZ: 'ru', KG: 'ru', UZ: 'ru', TJ: 'ru', TM: 'ru',
    AM: 'hy', AZ: 'tr', GE: 'en',
    UA: 'uk',
    FR: 'fr', MC: 'fr', LU: 'fr', SN: 'fr', CI: 'fr', CM: 'fr', MA: 'fr', TN: 'fr', DZ: 'fr', RE: 'fr', GP: 'fr', MQ: 'fr', HT: 'fr',
    BE: 'fr', CH: 'de',
    DE: 'de', AT: 'de', LI: 'de',
    ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es', EC: 'es', GT: 'es', CR: 'es', PA: 'es', UY: 'es', PY: 'es', BO: 'es', DO: 'es', PR: 'es', CU: 'es', HN: 'es', SV: 'es', NI: 'es',
    IT: 'it', SM: 'it', VA: 'it',
    PT: 'pt', BR: 'pt', AO: 'pt', MZ: 'pt', CV: 'pt', GW: 'pt', ST: 'pt', TL: 'pt',
    NL: 'nl', SR: 'nl', AW: 'nl', CW: 'nl',
    PL: 'pl',
    SE: 'sv', NO: 'no', SJ: 'no', DK: 'da', GL: 'da', FO: 'da',
    FI: 'fi', AX: 'sv',
    IS: 'is', EE: 'et', LV: 'lv', LT: 'lt',
    CZ: 'cs', SK: 'sk', HU: 'hu', SI: 'sl', HR: 'hr', RS: 'sr', BA: 'sr', ME: 'sr', BG: 'bg',
    GR: 'el', CY: 'el',
    TR: 'tr',
    IL: 'he',
    SA: 'ar', AE: 'ar', EG: 'ar', JO: 'ar', LB: 'ar', KW: 'ar', QA: 'ar', BH: 'ar', OM: 'ar', IQ: 'ar', SY: 'ar', YE: 'ar', LY: 'ar', SD: 'ar', MR: 'ar',
    IN: 'hi', JP: 'ja', KR: 'ko', CN: 'zh', TW: 'zh', HK: 'zh', MO: 'zh', SG: 'en',
    AU: 'en', NZ: 'en', US: 'en', CA: 'en', GB: 'en', IE: 'en', UK: 'en', MT: 'en', ZA: 'en',
  };

  const WA_MESSAGES = {};
  const SECTION_LABELS = {};
  const DIVIDER_LABELS = {};
  const TIP_LABELS = {};
  Object.entries(LANGUAGES).forEach(([code, l]) => {
    WA_MESSAGES[code] = l.wa;
    SECTION_LABELS[code] = l.sec;
    DIVIDER_LABELS[code] = { ...l.div, portrait: '9:16', square: '1:1', landscape: '16:9' };
    TIP_LABELS[code] = l.tips;
  });

  let currentLang = 'en';
  let catalog = null;
  let activeItems = [];
  let renderedCount = 0;
  let activeRouteKey = null;
  let lightboxIndex = -1;
  let activeAudioEl = null;
  let activeAudioBtn = null;

  const homeView = document.getElementById('homeView');
  const explorerView = document.getElementById('explorerView');
  const explorerGrid = document.getElementById('explorerGrid');
  const explorerMiniTitle = document.getElementById('explorerMiniTitle');
  const explorerExtLink = document.getElementById('explorerExtLink');
  const explorerBackBtn = document.getElementById('explorerBackBtn');
  const explorerSentinel = document.getElementById('explorerSentinel');
  const brandsSection = document.getElementById('brandsSection');
  const brandsTrack = document.getElementById('brandsTrack');
  const lightbox = document.getElementById('lightbox');
  const lightboxStage = document.getElementById('lightboxStage');
  const lbExternal = document.getElementById('lbExternal');
  const lbInfoBtn = document.getElementById('lbInfoBtn');
  const lbDescWrap = document.getElementById('lbDescWrap');
  const lbDescHandle = document.getElementById('lbDescHandle');
  const lbDescTray = document.getElementById('lbDescTray');
  const collabTop = document.getElementById('collabTop');
  const collabBrand = document.getElementById('collabBrand');
  const collabPromo = document.getElementById('collabPromo');
  const collabPromoTrack = document.getElementById('collabPromoTrack');
  let brandLogoMap = new Map();
  let modelMap = new Map();
  let descOpen = false;

  function getLangData(code = currentLang) {
    return LANGUAGES[code] || LANGUAGES.en;
  }

  function countryToLang(code) {
    const cc = String(code || '').trim().toUpperCase();
    if (!cc) return null;
    return COUNTRY_LANG[cc] || 'en';
  }

  function browserToLang() {
    const nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    const base = nav.split('-')[0];
    const aliases = { iw: 'he', nb: 'no', nn: 'no', in: 'en', zh: 'zh' };
    const mapped = aliases[base] || base;
    if (VALID_LANGS.has(nav)) return nav;
    if (VALID_LANGS.has(mapped)) return mapped;
    return 'en';
  }

  function buildWsodUrl(lang, route) {
    const cleanRoute = route && route !== '/' ? route : '';
    if (WSOD_CLOUD_LANGS.has(lang)) {
      if (lang === 'ro') return `${WSOD_ORIGIN}${cleanRoute || '/'}`;
      return `${WSOD_ORIGIN}/${lang}${cleanRoute}`;
    }
    // Other languages: open the English wsod.cloud page through Google's fast
    // translate.goog proxy so it arrives already translated in the chosen language.
    const gtLang = lang === 'zh' ? 'zh-CN' : lang;
    const enPath = `/en${cleanRoute}`;
    return `https://wsod-cloud.translate.goog${enPath}?_x_tr_sl=en&_x_tr_tl=${encodeURIComponent(gtLang)}&_x_tr_hl=${encodeURIComponent(gtLang)}`;
  }

  function updateFolderHoverTitles() {
    const map = getLangData().sec;
    document.querySelectorAll('[data-folder-title]').forEach((el) => {
      const key = el.getAttribute('data-folder-title');
      el.textContent = map[key] || '';
    });
  }

  function updateFlagScrollButtons() {
    const group = document.getElementById('flagGroup');
    const leftBtn = document.getElementById('flagScrollLeft');
    const rightBtn = document.getElementById('flagScrollRight');
    if (!group) return;
    const max = Math.max(0, group.scrollWidth - group.clientWidth);
    if (leftBtn) leftBtn.hidden = group.scrollLeft <= 2;
    if (rightBtn) rightBtn.hidden = group.scrollLeft >= max - 2;
  }

  function scrollActiveFlagIntoView() {
    const group = document.getElementById('flagGroup');
    if (!group) return;
    const activeBtn = group.querySelector('.flag-btn.is-active');
    if (!activeBtn) return;
    const gr = group.getBoundingClientRect();
    const ar = activeBtn.getBoundingClientRect();
    const center = (ar.left + ar.width / 2) - gr.left + group.scrollLeft;
    const left = center - 16;
    const right = center + 16;
    if (left < group.scrollLeft + 2) {
      group.scrollLeft = Math.max(0, left - 2);
    } else if (right > group.scrollLeft + group.clientWidth - 2) {
      group.scrollLeft = right - group.clientWidth + 2;
    }
    updateFlagScrollButtons();
  }

  function updateLanguagePickerUI() {
    document.querySelectorAll('.flag-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    updateFlagScrollButtons();
  }

  const LANG_STORAGE_KEY = 'wsod_online_lang';
  const LANG_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

  function readSavedLang() {
    try {
      const cookieMatch = document.cookie.match(/(?:^|;\s*)wsod_online_lang=([a-z]{2})(?:;|$)/i);
      if (cookieMatch && VALID_LANGS.has(cookieMatch[1].toLowerCase())) return cookieMatch[1].toLowerCase();
    } catch (_) {}
    try {
      const local = localStorage.getItem(LANG_STORAGE_KEY);
      if (local && VALID_LANGS.has(local)) return local;
    } catch (_) {}
    try {
      const sess = sessionStorage.getItem(LANG_STORAGE_KEY);
      if (sess && VALID_LANGS.has(sess)) return sess;
    } catch (_) {}
    return null;
  }

  function saveManualLang(lang) {
    try {
      sessionStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_) {}
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_) {}
    try {
      const secure = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = `${LANG_STORAGE_KEY}=${encodeURIComponent(lang)}; Max-Age=${LANG_COOKIE_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
    } catch (_) {}
  }

  function applyLanguage(lang, persistManual = false) {
    currentLang = VALID_LANGS.has(lang) ? lang : 'en';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = RTL_LANGS.has(currentLang) ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-wsod-route]').forEach((el) => {
      const route = el.getAttribute('data-wsod-route') || '';
      el.setAttribute('href', buildWsodUrl(currentLang, route));
    });

    if (activeRouteKey && explorerExtLink) {
      const route = VALID_CATS.has(activeRouteKey) ? `/${activeRouteKey}` : '';
      explorerExtLink.setAttribute('href', buildWsodUrl(currentLang, route));
    }
    updateExplorerMiniTitle();
    updateFolderHoverTitles();
    updateLanguagePickerUI();

    const waHref = `https://api.whatsapp.com/send?phone=40727205689&text=${encodeURIComponent(WA_MESSAGES[currentLang] || WA_MESSAGES.en)}`;
    const dockWa = document.getElementById('dockWhatsapp');
    const fabWa = document.getElementById('fabWhatsapp');
    if (dockWa) dockWa.setAttribute('href', waHref);
    if (fabWa) fabWa.setAttribute('href', waHref);

    if (persistManual) {
      saveManualLang(currentLang);
      requestAnimationFrame(scrollActiveFlagIntoView);
    }
  }

  function initFolderHoverTitles() {
    document.querySelectorAll('.reference-folder-v2[data-category]').forEach((folder) => {
      const art = folder.querySelector('.reference-folder-v2-art');
      if (!art) return;
      let titleEl = art.querySelector('.folder-hover-title');
      if (!titleEl) {
        titleEl = document.createElement('span');
        titleEl.className = 'folder-hover-title';
        titleEl.setAttribute('aria-hidden', 'true');
        titleEl.setAttribute('data-folder-title', folder.getAttribute('data-category') || '');
        art.appendChild(titleEl);
      }
    });
    updateFolderHoverTitles();
  }

  function initFlagScroller() {
    const group = document.getElementById('flagGroup');
    if (!group) return;
    group.innerHTML = '';
    const orderedCodes = POPULAR_ORDER.filter((c) => LANGUAGES[c]);
    Object.keys(LANGUAGES).forEach((c) => {
      if (!orderedCodes.includes(c)) orderedCodes.push(c);
    });
    orderedCodes.forEach((code) => {
      const l = LANGUAGES[code];
      if (!l) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'flag-btn';
      btn.setAttribute('data-lang', code);
      btn.setAttribute('aria-label', l.name);
      btn.setAttribute('aria-pressed', 'false');
      btn.title = l.name;
      const flag = document.createElement('img');
      flag.className = 'flag-img';
      flag.setAttribute('aria-hidden', 'true');
      flag.alt = '';
      flag.width = 32;
      flag.height = 32;
      flag.decoding = 'async';
      flag.src = `assets/flags/${code}.svg`;
      btn.appendChild(flag);
      btn.addEventListener('click', () => {
        applyLanguage(code, true);
        if (!lightbox.hidden) closeLightbox();
        if (catalog && !explorerView.hidden) syncFromHash();
      });
      group.appendChild(btn);
    });

    const leftBtn = document.getElementById('flagScrollLeft');
    const rightBtn = document.getElementById('flagScrollRight');
    const scrollFlags = (dir) => {
      const step = Math.max(80, group.clientWidth * 0.72);
      group.scrollBy({ left: dir * step, behavior: 'smooth' });
    };
    leftBtn?.addEventListener('click', () => scrollFlags(-1));
    rightBtn?.addEventListener('click', () => scrollFlags(1));
    group.addEventListener('scroll', updateFlagScrollButtons, { passive: true });
    group.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        group.scrollLeft += e.deltaY;
      }
    }, { passive: false });
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(updateFlagScrollButtons).observe(group);
    }
    window.addEventListener('resize', updateFlagScrollButtons);
    updateLanguagePickerUI();
    requestAnimationFrame(updateLanguagePickerUI);
  }

  async function detectCountryFromCloudflare() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);
    try {
      const res = await fetch('/cdn-cgi/trace', { cache: 'no-store', signal: controller.signal });
      if (!res.ok) return null;
      const text = await res.text();
      const match = text.match(/^loc=([A-Z]{2})$/m);
      return match ? match[1] : null;
    } catch (_) {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function detectCountryFromFallbackApi() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2200);
    try {
      const res = await fetch('https://api.country.is/', { cache: 'no-store', signal: controller.signal });
      if (!res.ok) return null;
      const data = await res.json();
      return data && data.country ? String(data.country) : null;
    } catch (_) {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function initLanguage() {
    applyLanguage(browserToLang(), false);

    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get('lang') || '').toLowerCase();
    if (VALID_LANGS.has(paramLang)) {
      applyLanguage(paramLang, true);
      return;
    }

    const saved = readSavedLang();
    if (saved) {
      applyLanguage(saved, false);
      requestAnimationFrame(scrollActiveFlagIntoView);
      return;
    }

    let country = await detectCountryFromCloudflare();
    if (!country) country = await detectCountryFromFallbackApi();
    const ipLang = countryToLang(country);
    const autoLang = ipLang || browserToLang();
    applyLanguage(autoLang, false);
  }

  // =========================
  // LIVE WSOD.CLOUD DATABASE CATALOG
  // =========================
  async function loadCatalog() {
    try {
      const res = await fetch(CATALOG_URL, { cache: 'no-cache' });
      if (!res.ok) return;
      catalog = await res.json();
      populateFolderPeeks();
      populateBrandsStrip();
      syncFromHash();
    } catch (_) {}
  }

  // Top collab strip: "HustleHub x WSOD Prod" shows ONLY on Audio.
  // Every page gets its own relevant wsod.cloud promo ticker (tiny text).
  const COLLAB_PROMOS = {
    home: [
      'FREE PREVIEW: see the creative direction before full payment',
      'FREE DEMO: website / landing page layout before full setup',
      'AUDIO: short free preview before full mix & master',
      'VIDEO: free rough preview or initial visual direction',
      'DESIGN: free sample concepts before final delivery',
      'REFERRAL: refer a client and get up to 50% bonus',
      'TELEGRAM: @cherrywsod',
    ],
    audio: [
      'WSOD.PROD × HUSTLEHUB.RO: submit your track at Studio HustleHub Bucharest — free cover artwork + 25% off your first WSOD.PROD music video',
      'AUDIO: short free preview before full mix & master',
      'FREE PREVIEW: see the creative direction before full payment',
      'REFERRAL: refer a client and get up to 50% bonus',
      'TELEGRAM: @cherrywsod',
    ],
    video: [
      'VIDEO: free rough preview or initial visual direction',
      'FIRST VIDEO / PHOTO FREE',
      'FREE PREVIEW: see the creative direction before full payment',
      'REFERRAL: refer a client and get up to 50% bonus',
      'TELEGRAM: @cherrywsod',
    ],
    foto: [
      'FIRST VIDEO / PHOTO FREE',
      'FREE PREVIEW: see the creative direction before full payment',
      'REFERRAL: refer a client and get up to 50% bonus',
      'TELEGRAM: @cherrywsod',
    ],
    grafica: [
      'DESIGN: free sample concepts before final delivery',
      'FREE PREVIEW: see the creative direction before full payment',
      'REFERRAL: refer a client and get up to 50% bonus',
      'TELEGRAM: @cherrywsod',
    ],
    website: [
      'FREE DEMO: website / landing page layout before full setup',
      'FREE PREVIEW: see the creative direction before full payment',
      'REFERRAL: refer a client and get up to 50% bonus',
      'TELEGRAM: @cherrywsod',
    ],
    'meta-ads': [
      'FREE PREVIEW: see the creative direction before full payment',
      'REFERRAL: refer a client and get up to 50% bonus',
      'TELEGRAM: @cherrywsod',
    ],
  };
  let collabStripKey = '';

  function updateCollabStrip() {
    const onExplorer = !explorerView.hidden;
    const cat = onExplorer && activeRouteKey ? activeRouteKey : 'home';
    const isAudio = onExplorer && activeRouteKey === 'audio';
    const promos = COLLAB_PROMOS[cat] || COLLAB_PROMOS.home;
    const key = `${cat}|${isAudio ? 'hh' : 'std'}`;

    if (collabBrand) collabBrand.hidden = !isAudio;
    if (collabTop) collabTop.setAttribute('aria-label', isAudio ? 'HustleHub x WSOD Prod' : 'Offers');
    if (collabPromo) collabPromo.setAttribute('aria-label', isAudio ? 'Studio HustleHub and wsod.cloud offers' : 'wsod.cloud offers');
    if (key === collabStripKey || !collabPromoTrack) return;
    collabStripKey = key;
    collabPromoTrack.innerHTML = '';
    for (let copy = 0; copy < 2; copy++) {
      const group = document.createElement('div');
      group.className = 'collab-promo-group';
      promos.forEach((text) => {
        const item = document.createElement('span');
        item.textContent = text;
        group.appendChild(item);
      });
      collabPromoTrack.appendChild(group);
    }
    collabPromoTrack.style.animation = 'none';
    void collabPromoTrack.offsetWidth;
    collabPromoTrack.style.animation = '';
  }

  function updateExplorerMiniTitle() {
    if (!explorerMiniTitle) return;
    if (!activeRouteKey) {
      explorerMiniTitle.hidden = true;
      explorerMiniTitle.textContent = '';
      return;
    }
    const map = SECTION_LABELS[currentLang] || SECTION_LABELS.en;
    const label = map[activeRouteKey] || '';
    if (label) {
      explorerMiniTitle.textContent = label;
      explorerMiniTitle.hidden = false;
    } else {
      explorerMiniTitle.hidden = true;
    }
  }

  const WEBSITE_HERO_MAP = {
    'hustlehub.webp': 'assets/websites/hustlehub.webp',
    'gym-beer.webp': 'assets/websites/gym-beer.webp',
    'gym-beer-website-preview.png': 'assets/websites/gym-beer.webp',
    'demenagement-vif.webp': 'assets/websites/demenagement-vif.webp',
    'playspotstore.webp': 'assets/websites/playspotstore.webp',
    'kaayla-soliz.webp': 'assets/websites/kaayla-soliz.webp',
    'avocatdorianpicalau.webp': 'assets/websites/avocatdorianpicalau.webp',
    'wsod-cloud.webp': 'assets/websites/wsod-cloud.webp',
    'polyhouse.webp': 'assets/websites/polyhouse.webp',
    'revimed.webp': 'assets/websites/revimed.webp',
    'bhe-demenagement.webp': 'assets/websites/bhe-demenagement.webp',
    'everydentalcare.webp': 'assets/websites/everydentalcare.webp',
    'shop-filtre-md.webp': 'assets/websites/shop-filtre-md.webp',
    'wsod-online.webp': 'assets/websites/wsod-online.webp',
    'wsod-online-v2.webp': 'assets/websites/wsod-online.webp',
  };

  function resolveWebsiteHero(rawUrl) {
    if (!rawUrl) return rawUrl;
    const base = String(rawUrl).split('?')[0].split('/').pop();
    return WEBSITE_HERO_MAP[base] || rawUrl;
  }

  function optimizeThumbUrl(rawUrl, width = 384) {
    if (!rawUrl) return '';
    const mapped = resolveWebsiteHero(rawUrl);
    if (mapped !== rawUrl) return mapped;
    const u = String(rawUrl);
    if (u.startsWith('https://pub-79b9d6994ff54d8cad3f35eefd5f2cf6.r2.dev/')) {
      return `${WSOD_ORIGIN}/_next/image?url=${encodeURIComponent(u)}&w=${width}&q=70`;
    }
    return u;
  }

  function setImgWithFallback(img, rawUrl, width) {
    const opt = optimizeThumbUrl(rawUrl, width);
    img.src = opt;
    if (opt !== rawUrl) {
      img.addEventListener('error', () => {
        if (img.src !== rawUrl) img.src = rawUrl;
      }, { once: true });
    }
  }

  function populateFolderPeeks() {
    if (!catalog || !catalog.previews) return;
    document.querySelectorAll('.folder-peek-deck[data-peek]').forEach((deck) => {
      const cat = deck.getAttribute('data-peek');
      let urls = (catalog.previews[cat] || []).slice(0, 3);
      if (urls.length === 1) {
        urls = [urls[0], urls[0], urls[0]];
      } else if (urls.length === 2) {
        urls = [urls[0], urls[1], urls[0]];
      }
      deck.innerHTML = '';
      urls.forEach((src, i) => {
        const card = document.createElement('div');
        card.className = `folder-peek-card folder-peek-card-${i + 1}`;
        const img = document.createElement('img');
        setImgWithFallback(img, src, 256);
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        card.appendChild(img);
        deck.appendChild(card);
      });
    });
  }

  function populateBrandsStrip() {
    if (!catalog || !Array.isArray(catalog.brands) || !brandsTrack || !brandsSection) return;
    brandLogoMap = new Map();
    catalog.brands.forEach((b) => {
      if (b.id && b.logo) brandLogoMap.set(b.id, b);
    });
    modelMap = new Map();
    if (Array.isArray(catalog.models)) {
      catalog.models.forEach((m) => {
        if (m.id) modelMap.set(m.id, m);
      });
    }
    const withMedia = catalog.brands.filter((b) => b.logo);
    if (withMedia.length === 0) return;

    brandsTrack.innerHTML = '';
    const doubled = [...withMedia, ...withMedia];
    doubled.forEach((brand) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'brand-orb';
      btn.setAttribute('aria-label', brand.slug || 'Brand');
      btn.addEventListener('click', () => {
        window.location.hash = `brand/${encodeURIComponent(brand.id)}`;
      });

      const img = document.createElement('img');
      setImgWithFallback(img, brand.logo, 128);
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      btn.appendChild(img);
      brandsTrack.appendChild(btn);
    });

    brandsSection.hidden = false;
  }

  // =========================
  // ZERO-TEXT VISUAL EXPLORER
  // =========================
  function stopActiveAudio() {
    if (activeAudioEl) {
      activeAudioEl.pause();
      activeAudioEl = null;
    }
    if (activeAudioBtn) {
      activeAudioBtn.innerHTML = ICON_PLAY;
      activeAudioBtn = null;
    }
  }

  const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="8,5 19,12 8,19"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  const ICON_SPARK = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z"/></svg>';

  function getRatioBucket(item) {
    const f = String(item.fmt || '').toLowerCase();
    if (f.includes('16x9') || f.includes('landscape') || item.cat === 'website') return 'landscape';
    if (f.includes('1x1') || f.includes('square') || item.cat === 'audio' || item.cat === 'grafica') return 'square';
    return 'portrait';
  }

  function sortItemsByRatio(items) {
    const order = { portrait: 0, square: 1, landscape: 2 };
    return [...items].sort((a, b) => order[getRatioBucket(a)] - order[getRatioBucket(b)]);
  }

  let currentRatioContainers = {};
  let individualsContainer = null;

  function getOrCreateRatioGrid(bucket) {
    if (currentRatioContainers[bucket]) return currentRatioContainers[bucket];

    const section = document.createElement('div');
    section.className = 'ratio-group';

    const divider = document.createElement('div');
    divider.className = 'ratio-divider';
    divider.setAttribute('aria-hidden', 'true');

    const sign = document.createElement('span');
    sign.className = 'ratio-sign';
    const dLabels = DIVIDER_LABELS[currentLang] || DIVIDER_LABELS.en;
    const sLabels = SECTION_LABELS[currentLang] || SECTION_LABELS.en;
    const ratioLabel = activeRouteKey === 'grafica' ? (sLabels.grafica || 'Grafică') : (dLabels[bucket] || '9:16');
    sign.innerHTML = `${getFormatIcon(bucket === 'landscape' ? '16x9' : bucket === 'square' ? '1x1' : '9x16')}<span>${ratioLabel}</span>`;
    divider.appendChild(sign);
    section.appendChild(divider);

    const grid = document.createElement('div');
    grid.className = `ratio-grid ratio-grid-${bucket}`;
    section.appendChild(grid);

    (individualsContainer || explorerGrid).appendChild(section);
    currentRatioContainers[bucket] = grid;
    return grid;
  }

  function prettyEntityName(obj) {
    if (obj && obj.name) return String(obj.name);
    const slug = String((obj && obj.slug) || '').replace(/[-_]+/g, ' ').trim();
    if (!slug) return '';
    return slug.replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function createCollabPill(brand) {
    const pill = document.createElement('div');
    pill.className = 'tile-collab-pill';
    pill.setAttribute('aria-hidden', 'true');

    const wsodImg = document.createElement('img');
    wsodImg.className = 'collab-wsod';
    wsodImg.src = 'assets/wsod-3d-glass-transparent-320.avif';
    wsodImg.alt = '';
    pill.appendChild(wsodImg);

    if (brand && brand.logo) {
      const xOp = document.createElement('span');
      xOp.className = 'collab-op';
      xOp.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="4" y1="4" x2="12" y2="12"/><line x1="12" y1="4" x2="4" y2="12"/></svg>';
      pill.appendChild(xOp);

      const bImg = document.createElement('img');
      bImg.className = 'collab-brand';
      setImgWithFallback(bImg, brand.logo, 128);
      bImg.alt = '';
      pill.appendChild(bImg);
    }

    const eqOp = document.createElement('span');
    eqOp.className = 'collab-op';
    eqOp.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="3.5" y1="6" x2="12.5" y2="6"/><line x1="3.5" y1="10" x2="12.5" y2="10"/></svg>';
    pill.appendChild(eqOp);

    const fire = document.createElement('span');
    fire.className = 'collab-fire';
    fire.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.8 2.4c.4 2.9-1.5 4.8-2.8 6.2-1.4 1.5-2.5 3-2.5 5.4a5 5 0 0 0 10 0c0-3.1-1.8-5.4-3.2-7.1-.3 1.4-1 2.2-1.9 2.6.9-2.2 1.2-4.7.4-7.1Z"/></svg>';
    pill.appendChild(fire);

    return pill;
  }

  function createBrandFolderCard(cat, brand, items) {
    const card = document.createElement('div');
    card.className = 'brand-folder-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', brand.slug || 'Brand folder');

    const coverItem = items[0];
    const coverImg = document.createElement('img');
    coverImg.className = 'brand-folder-cover';
    setImgWithFallback(coverImg, coverItem.thumb || coverItem.media, 384);
    coverImg.alt = '';
    coverImg.loading = 'lazy';
    coverImg.decoding = 'async';
    card.appendChild(coverImg);

    const stackIcon = document.createElement('span');
    stackIcon.className = 'brand-folder-stack-icon';
    stackIcon.setAttribute('aria-hidden', 'true');
    stackIcon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>';
    card.appendChild(stackIcon);

    if (brand && brand.logo) {
      const logoOrb = document.createElement('span');
      logoOrb.className = 'brand-folder-logo-orb';
      logoOrb.setAttribute('aria-hidden', 'true');
      const lImg = document.createElement('img');
      setImgWithFallback(lImg, brand.logo, 128);
      lImg.alt = '';
      logoOrb.appendChild(lImg);
      card.appendChild(logoOrb);
    }

    // 3-photo peek fan on hover
    const peekDeck = document.createElement('div');
    peekDeck.className = 'folder-peek-deck';
    peekDeck.setAttribute('aria-hidden', 'true');
    const peekUrls = items.slice(0, 3).map((x) => x.thumb || x.media).filter(Boolean);
    while (peekUrls.length > 0 && peekUrls.length < 3) peekUrls.push(peekUrls[0]);
    peekUrls.slice(0, 3).forEach((src, i) => {
      const pCard = document.createElement('div');
      pCard.className = `folder-peek-card folder-peek-card-${i + 1}`;
      const pImg = document.createElement('img');
      setImgWithFallback(pImg, src, 256);
      pImg.alt = '';
      pImg.loading = 'lazy';
      pImg.decoding = 'async';
      pCard.appendChild(pImg);
      peekDeck.appendChild(pCard);
    });
    card.appendChild(peekDeck);

    // Monochrome white WSOD × Brand = 🔥 pill on hover
    card.appendChild(createCollabPill(brand));

    const brandTitle = document.createElement('span');
    brandTitle.className = 'folder-card-title';
    brandTitle.setAttribute('aria-hidden', 'true');
    brandTitle.textContent = prettyEntityName(brand);
    card.appendChild(brandTitle);

    const openFn = () => {
      window.location.hash = `${cat}/brand/${encodeURIComponent(brand.id)}`;
    };
    card.addEventListener('click', openFn);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openFn();
      }
    });

    return card;
  }

  function createModelFolderCard(cat, model, items) {
    const card = document.createElement('div');
    card.className = 'brand-folder-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', model.slug || 'Model folder');

    const coverSrc = model.avatar || (items[0] && (items[0].thumb || items[0].media)) || '';
    const coverImg = document.createElement('img');
    coverImg.className = 'brand-folder-cover';
    setImgWithFallback(coverImg, coverSrc, 384);
    coverImg.alt = '';
    coverImg.loading = 'lazy';
    coverImg.decoding = 'async';
    card.appendChild(coverImg);

    const personIcon = document.createElement('span');
    personIcon.className = 'brand-folder-stack-icon';
    personIcon.setAttribute('aria-hidden', 'true');
    personIcon.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.8 3.6-6.5 8-6.5s8 2.7 8 6.5"/></svg>';
    card.appendChild(personIcon);

    const peekDeck = document.createElement('div');
    peekDeck.className = 'folder-peek-deck';
    peekDeck.setAttribute('aria-hidden', 'true');
    const peekUrls = items.slice(0, 3).map((x) => x.thumb || x.media).filter(Boolean);
    while (peekUrls.length > 0 && peekUrls.length < 3) peekUrls.push(peekUrls[0]);
    peekUrls.slice(0, 3).forEach((src, i) => {
      const pCard = document.createElement('div');
      pCard.className = `folder-peek-card folder-peek-card-${i + 1}`;
      const pImg = document.createElement('img');
      setImgWithFallback(pImg, src, 256);
      pImg.alt = '';
      pImg.loading = 'lazy';
      pImg.decoding = 'async';
      pCard.appendChild(pImg);
      peekDeck.appendChild(pCard);
    });
    card.appendChild(peekDeck);

    card.appendChild(createCollabPill(null));

    const modelTitle = document.createElement('span');
    modelTitle.className = 'folder-card-title';
    modelTitle.setAttribute('aria-hidden', 'true');
    modelTitle.textContent = prettyEntityName(model);
    card.appendChild(modelTitle);

    const openFn = () => {
      window.location.hash = `${cat}/model/${encodeURIComponent(model.id)}`;
    };
    card.addEventListener('click', openFn);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openFn();
      }
    });

    return card;
  }

  // =========================
  // WSOD.CLOUD-STYLE AUDIO CARDS INSIDE WSOD.ONLINE
  // =========================
  let sharedOACtx = null;
  function getOACtx() {
    try {
      if (!sharedOACtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) sharedOACtx = new Ctx();
      }
      if (sharedOACtx && sharedOACtx.state === 'suspended') sharedOACtx.resume().catch(() => {});
      return sharedOACtx;
    } catch (_) {
      return null;
    }
  }

  function makeOARawGritCurve() {
    const n = 256;
    const curve = new Float32Array(new ArrayBuffer(n * 4));
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = Math.tanh(x * 1.45) * 0.92;
    }
    return curve;
  }

  function buildOABars(seed, count = 36) {
    let hash = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const out = [];
    for (let i = 0; i < count; i++) {
      hash ^= i * 31;
      hash = Math.imul(hash, 16777619);
      const norm = ((hash >>> 0) % 100) / 100;
      const env = Math.sin((i / (count - 1)) * Math.PI);
      out.push(Number(Math.max(0.22, Math.min(1, 0.25 + norm * 0.55 + env * 0.25)).toFixed(2)));
    }
    return out;
  }

  function fmtOATime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const t = Math.floor(sec);
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  }

  function createOnlineAudioCard(item, beforeLabel, afterLabel) {
    const card = document.createElement('article');
    card.className = 'oa-card';

    // Same as wsod.cloud: play the master file and build the "Înainte" raw-vocal
    // branch in real time with Web Audio (center-extracted vocal + filters + grit).
    // For non-wsod.cloud hosts (CHER66 on R2) fall back to switching to the raw file.
    const masterSrc = item.preview || item.media;
    const useRawGraph = String(masterSrc || '').startsWith('https://wsod.cloud/');
    const rawSrc = !useRawGraph && item.media && item.preview && item.media !== item.preview ? item.media : null;

    const audio = new Audio();
    audio.preload = 'none';
    if (useRawGraph) {
      audio.crossOrigin = 'anonymous';
    }
    audio.src = masterSrc;

    let mode = 'after';
    let graph = null;
    let rafSeek = 0;

    const ensureRawGraph = () => {
      if (!useRawGraph || graph) return;
      const ctx = getOACtx();
      if (!ctx) return;
      try {
        const src = ctx.createMediaElementSource(audio);
        const cleanGain = ctx.createGain();
        cleanGain.gain.value = mode === 'after' ? 1 : 0;
        src.connect(cleanGain);
        cleanGain.connect(ctx.destination);

        const splitter = ctx.createChannelSplitter(2);
        const midSum = ctx.createGain();
        midSum.gain.value = 0.55;
        midSum.channelCount = 1;
        midSum.channelCountMode = 'explicit';
        src.connect(splitter);
        splitter.connect(midSum, 0);
        splitter.connect(midSum, 1);

        const mkFilter = (type, freq, q, gain) => {
          const f = ctx.createBiquadFilter();
          f.type = type;
          f.frequency.value = freq;
          f.Q.value = q;
          if (gain !== undefined) f.gain.value = gain;
          return f;
        };
        const hp1 = mkFilter('highpass', 290, 0.72);
        const hp2 = mkFilter('highpass', 290, 0.72);
        const mudCut = mkFilter('peaking', 380, 1.25, -5.5);
        const boxy = mkFilter('peaking', 760, 1.8, 4.5);
        const presence = mkFilter('peaking', 1950, 1.25, 7.5);
        const lp1 = mkFilter('lowpass', 3500, 0.72);
        const lp2 = mkFilter('lowpass', 3500, 0.72);
        const grit = ctx.createWaveShaper();
        grit.curve = makeOARawGritCurve();
        grit.oversample = '2x';
        const rawGain = ctx.createGain();
        rawGain.gain.value = mode === 'before' ? 0.62 : 0;

        midSum.connect(hp1); hp1.connect(hp2); hp2.connect(mudCut); mudCut.connect(boxy);
        boxy.connect(presence); presence.connect(lp1); lp1.connect(lp2); lp2.connect(grit);
        grit.connect(rawGain); rawGain.connect(ctx.destination);
        graph = { ctx, cleanGain, rawGain };
      } catch (_) {}
    };

    const applyGains = () => {
      if (!graph) return;
      const t = graph.ctx.currentTime;
      graph.cleanGain.gain.setTargetAtTime(mode === 'after' ? 1 : 0, t, 0.025);
      graph.rawGain.gain.setTargetAtTime(mode === 'before' ? 0.62 : 0, t, 0.025);
    };

    // Header
    const head = document.createElement('div');
    head.className = 'oa-head';
    const cover = document.createElement('img');
    cover.className = 'oa-cover';
    setImgWithFallback(cover, item.thumb || masterSrc, 128);
    cover.alt = '';
    cover.loading = 'lazy';
    head.appendChild(cover);

    const meta = document.createElement('div');
    meta.className = 'oa-meta';
    const title = document.createElement('h3');
    title.className = 'oa-title';
    title.textContent = item.title || prettyEntityName({ slug: item.slug || '' }) || 'Audio';
    const sub = document.createElement('span');
    sub.className = 'oa-sub';
    sub.textContent = `${afterLabel} · Mix & Master`;
    meta.appendChild(title);
    meta.appendChild(sub);
    head.appendChild(meta);

    const sw = document.createElement('div');
    sw.className = 'oa-switch';
    sw.setAttribute('role', 'group');
    sw.setAttribute('aria-label', `${beforeLabel} / ${afterLabel}`);
    const btnBefore = document.createElement('button');
    btnBefore.type = 'button';
    btnBefore.className = 'oa-ab-btn';
    btnBefore.textContent = beforeLabel;
    const btnAfter = document.createElement('button');
    btnAfter.type = 'button';
    btnAfter.className = 'oa-ab-btn is-active';
    btnAfter.textContent = afterLabel;
    sw.appendChild(btnBefore);
    sw.appendChild(btnAfter);
    head.appendChild(sw);
    card.appendChild(head);

    // Deck
    const deck = document.createElement('div');
    deck.className = 'oa-deck';
    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'oa-play-btn';
    playBtn.setAttribute('aria-label', `Play ${title.textContent}`);
    playBtn.innerHTML = ICON_PLAY;
    deck.appendChild(playBtn);

    const wave = document.createElement('div');
    wave.className = 'oa-waveform';
    wave.setAttribute('role', 'slider');
    wave.setAttribute('aria-label', 'Audio progress');
    wave.tabIndex = 0;
    const bars = buildOABars(title.textContent || item.id);
    const barEls = bars.map((h, i) => {
      const bar = document.createElement('span');
      bar.className = `oa-bar ${mode === 'after' ? 'is-after' : 'is-before'}`;
      bar.style.height = `${Math.round(h * 100)}%`;
      bar.style.animationDelay = `${(i % 7) * 90}ms`;
      wave.appendChild(bar);
      return bar;
    });
    deck.appendChild(wave);

    const timeEl = document.createElement('div');
    timeEl.className = 'oa-time';
    timeEl.innerHTML = '<span class="oa-cur">0:00</span><span class="oa-sep">/</span><span class="oa-dur">--:--</span>';
    deck.appendChild(timeEl);
    card.appendChild(deck);

    const curEl = timeEl.querySelector('.oa-cur');
    const durEl = timeEl.querySelector('.oa-dur');

    const updateProgress = () => {
      const dur = audio.duration || 0;
      const ratio = dur > 0 ? Math.min(1, Math.max(0, audio.currentTime / dur)) : 0;
      barEls.forEach((b, i) => {
        b.classList.toggle('is-filled', i / barEls.length <= ratio);
        b.classList.toggle('is-after', mode === 'after');
        b.classList.toggle('is-before', mode === 'before');
      });
      wave.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
      if (curEl) curEl.textContent = fmtOATime(audio.currentTime);
      if (durEl && dur > 0) durEl.textContent = fmtOATime(dur);
    };

    const setPlayingUI = (on) => {
      card.classList.toggle('is-playing', on);
      playBtn.innerHTML = on ? ICON_PAUSE : ICON_PLAY;
    };

    const switchMode = (next) => {
      if (next === mode) return;
      mode = next;
      btnBefore.classList.toggle('is-active', mode === 'before');
      btnBefore.classList.toggle('is-before', mode === 'before');
      btnAfter.classList.toggle('is-active', mode === 'after');
      btnAfter.classList.toggle('is-after', mode === 'after');
      sub.textContent = mode === 'after' ? `${afterLabel} · Mix & Master` : beforeLabel;
      if (useRawGraph) {
        ensureRawGraph();
        applyGains();
      } else {
        const wasPlaying = !audio.paused;
        const saved = audio.currentTime || 0;
        audio.src = mode === 'after' ? masterSrc : rawSrc;
        const onLoaded = () => {
          if (saved > 0 && Number.isFinite(audio.duration) && saved < audio.duration) audio.currentTime = saved;
          if (wasPlaying) audio.play().catch(() => {});
          audio.removeEventListener('loadedmetadata', onLoaded);
        };
        audio.addEventListener('loadedmetadata', onLoaded);
        audio.load();
      }
      updateProgress();
    };

    btnBefore.addEventListener('click', () => switchMode('before'));
    btnAfter.addEventListener('click', () => switchMode('after'));

    playBtn.addEventListener('click', () => {
      if (useRawGraph) {
        ensureRawGraph();
        applyGains();
      }
      if (activeAudioEl && activeAudioEl !== audio) stopActiveAudio();
      if (audio.paused) {
        audio.play().then(() => {
          activeAudioEl = audio;
          activeAudioBtn = playBtn;
          setPlayingUI(true);
        }).catch(() => setPlayingUI(false));
      } else {
        audio.pause();
        if (activeAudioEl === audio) { activeAudioEl = null; activeAudioBtn = null; }
        setPlayingUI(false);
      }
    });

    audio.addEventListener('ended', () => {
      if (activeAudioEl === audio) { activeAudioEl = null; activeAudioBtn = null; }
      setPlayingUI(false);
      audio.currentTime = 0;
      updateProgress();
    });
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', updateProgress);
    audio.addEventListener('play', () => setPlayingUI(true));
    audio.addEventListener('pause', () => setPlayingUI(false));

    wave.addEventListener('click', (e) => {
      const rect = wave.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const dur = audio.duration || 0;
      if (dur > 0) audio.currentTime = ratio * dur;
      updateProgress();
    });

    return card;
  }

  function renderAudioSection(items) {
    const grid = document.createElement('div');
    grid.className = 'online-audio-grid';
    const tips = getLangData().tips || {};
    const parts = String(tips.before || 'Before / After').split('/').map((x) => x.trim());
    const beforeLabel = parts[0] || 'Before';
    const afterLabel = parts[1] || 'After';
    items.forEach((item) => grid.appendChild(createOnlineAudioCard(item, beforeLabel, afterLabel)));
    individualsContainer.appendChild(grid);
    activeItems = items;
    // Audio uses the dedicated audio cards only — never the 1:1 ratio tile grid.
    renderedCount = items.length;
    currentRatioContainers = {};
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openCategory(cat, filterBrandId = null, filterModelId = null) {
    if (!catalog || !catalog.items) return;
    stopActiveAudio();
    activeRouteKey = cat;
    const rawItems = catalog.items[cat] || [];
    renderedCount = 0;
    currentRatioContainers = {};

    homeView.hidden = true;
    explorerView.hidden = false;
    explorerGrid.innerHTML = '';

    document.querySelectorAll('.exp-tab').forEach((tab) => {
      tab.classList.toggle('is-active', tab.getAttribute('data-tab') === cat);
    });

    if (explorerExtLink) {
      explorerExtLink.setAttribute('href', buildWsodUrl(currentLang, `/${cat}`));
    }
    updateExplorerMiniTitle();
    updateCollabStrip();

    if (filterBrandId) {
      individualsContainer = document.createElement('div');
      individualsContainer.className = 'explorer-grid';
      explorerGrid.appendChild(individualsContainer);
      activeItems = sortItemsByRatio(rawItems.filter((it) => it.brandId === filterBrandId));
      if (cat === 'audio') {
        renderAudioSection(activeItems);
        return;
      }
      appendNextBatch();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (filterModelId) {
      individualsContainer = document.createElement('div');
      individualsContainer.className = 'explorer-grid';
      explorerGrid.appendChild(individualsContainer);
      activeItems = sortItemsByRatio(rawItems.filter((it) => it.modelId === filterModelId));
      appendNextBatch();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    // Audio: show every track directly (no brand-folder collapse), so all
    // HustleHub masters + CHER66 are immediately playable in one clean grid.
    if (cat === 'audio') {
      individualsContainer = document.createElement('div');
      individualsContainer.className = 'explorer-grid';
      explorerGrid.appendChild(individualsContainer);
      renderAudioSection(rawItems);
      return;
    }

    // In Photo (#foto): group PersonModel folders FIRST
    const byModel = new Map();
    const afterModels = [];
    if (cat === 'foto') {
      rawItems.forEach((it) => {
        if (it.modelId && modelMap.has(it.modelId)) {
          if (!byModel.has(it.modelId)) byModel.set(it.modelId, []);
          byModel.get(it.modelId).push(it);
        } else {
          afterModels.push(it);
        }
      });
    } else {
      afterModels.push(...rawItems);
    }

    const modelEntries = [];
    byModel.forEach((items, modelId) => {
      if (items.length >= 2) {
        modelEntries.push({ model: modelMap.get(modelId), items });
      } else {
        afterModels.push(...items);
      }
    });
    modelEntries.sort((a, b) => b.items.length - a.items.length);

    if (modelEntries.length > 0) {
      const modelSection = document.createElement('div');
      modelSection.className = 'ratio-group';

      const mDiv = document.createElement('div');
      mDiv.className = 'ratio-divider';
      mDiv.setAttribute('aria-hidden', 'true');
      const mSign = document.createElement('span');
      mSign.className = 'ratio-sign';
      const dLabels = DIVIDER_LABELS[currentLang] || DIVIDER_LABELS.en;
      mSign.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.8 3.6-6.5 8-6.5s8 2.7 8 6.5"/></svg><span>${dLabels.models}</span>`;
      mDiv.appendChild(mSign);
      modelSection.appendChild(mDiv);

      const modelGrid = document.createElement('div');
      modelGrid.className = 'brand-folders-grid';
      modelEntries.forEach(({ model, items }) => {
        modelGrid.appendChild(createModelFolderCard(cat, model, items));
      });
      modelSection.appendChild(modelGrid);
      explorerGrid.appendChild(modelSection);
    }

    // Group remaining items by client brand (2+ items -> Client Brand Folder below individuals)
    const byBrand = new Map();
    const singles = [];
    afterModels.forEach((it) => {
      if (it.brandId && brandLogoMap.has(it.brandId)) {
        if (!byBrand.has(it.brandId)) byBrand.set(it.brandId, []);
        byBrand.get(it.brandId).push(it);
      } else {
        singles.push(it);
      }
    });

    const folderEntries = [];
    byBrand.forEach((items, brandId) => {
      if (items.length >= 2) {
        folderEntries.push({ brand: brandLogoMap.get(brandId), items });
      } else {
        singles.push(...items);
      }
    });

    folderEntries.sort((a, b) => b.items.length - a.items.length);

    // Individual items container (placed AFTER model folders in #foto, FIRST in other categories)
    individualsContainer = document.createElement('div');
    individualsContainer.className = 'explorer-grid';
    explorerGrid.appendChild(individualsContainer);

    activeItems = sortItemsByRatio(singles);
    appendNextBatch();

    // Client Brand Folders BELOW individual items
    if (folderEntries.length > 0) {
      const folderSection = document.createElement('div');
      folderSection.className = 'ratio-group';

      const divider = document.createElement('div');
      divider.className = 'ratio-divider';
      divider.setAttribute('aria-hidden', 'true');
      const sign = document.createElement('span');
      sign.className = 'ratio-sign';
      const bLabels = DIVIDER_LABELS[currentLang] || DIVIDER_LABELS.en;
      const isOnlyWsod = folderEntries.length === 1 && String(folderEntries[0].brand?.slug || '').toLowerCase().includes('wsod');
      const folderLabel = isOnlyWsod ? 'WSOD.PROD' : bLabels.brands;
      sign.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg><span>${folderLabel}</span>`;
      divider.appendChild(sign);
      folderSection.appendChild(divider);

      const folderGrid = document.createElement('div');
      folderGrid.className = 'brand-folders-grid';
      folderEntries.forEach(({ brand, items }) => {
        folderGrid.appendChild(createBrandFolderCard(cat, brand, items));
      });
      folderSection.appendChild(folderGrid);
      explorerGrid.appendChild(folderSection);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openBrand(brandId) {
    if (!catalog || !catalog.items) return;
    stopActiveAudio();
    activeRouteKey = 'brand';

    const all = [];
    const seen = new Set();
    Object.values(catalog.items).forEach((arr) => {
      arr.forEach((it) => {
        if (it.brandId === brandId && !seen.has(it.id)) {
          seen.add(it.id);
          all.push(it);
        }
      });
    });

    activeItems = sortItemsByRatio(all.length > 0 ? all : (catalog.items.foto || []).slice(0, 24));
    renderedCount = 0;
    currentRatioContainers = {};
    individualsContainer = null;

    homeView.hidden = true;
    explorerView.hidden = false;
    explorerGrid.innerHTML = '';

    document.querySelectorAll('.exp-tab').forEach((tab) => tab.classList.remove('is-active'));
    if (explorerExtLink) {
      explorerExtLink.setAttribute('href', buildWsodUrl(currentLang, ''));
    }
    updateExplorerMiniTitle();
    updateCollabStrip();

    appendNextBatch();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function closeExplorer() {
    stopActiveAudio();
    closeLightbox();
    activeRouteKey = null;
    explorerView.hidden = true;
    homeView.hidden = false;
    updateCollabStrip();
  }

  function createMediaTile(item, index) {
    const tile = document.createElement('div');
    tile.className = 'media-tile';
    const bucket = getRatioBucket(item);
    if (bucket === 'landscape') {
      tile.classList.add('is-landscape');
    } else if (bucket === 'square') {
      tile.classList.add('is-square');
    }

    const img = document.createElement('img');
    setImgWithFallback(img, item.thumb || item.media, 384);
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    tile.appendChild(img);

    const isVideo = item.type === 'video' || (item.media && /\.(mp4|mov|webm)(\?|$)/i.test(item.media));
    const isAudio = item.cat === 'audio' || item.type === 'audio';

    if (isAudio) {
      const controls = document.createElement('div');
      controls.className = 'tile-audio-controls';

      let useMaster = Boolean(item.preview);
      const audio = new Audio(useMaster ? item.preview : item.media);
      audio.preload = 'none';

      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'audio-toggle-btn';
      playBtn.setAttribute('aria-label', 'Play audio');
      playBtn.innerHTML = ICON_PLAY;

      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (activeAudioEl && activeAudioEl !== audio) {
          stopActiveAudio();
        }
        if (audio.paused) {
          audio.play().catch(() => {});
          playBtn.innerHTML = ICON_PAUSE;
          activeAudioEl = audio;
          activeAudioBtn = playBtn;
        } else {
          audio.pause();
          playBtn.innerHTML = ICON_PLAY;
          activeAudioEl = null;
          activeAudioBtn = null;
        }
      });

      audio.addEventListener('ended', () => {
        playBtn.innerHTML = ICON_PLAY;
        if (activeAudioEl === audio) {
          activeAudioEl = null;
          activeAudioBtn = null;
        }
      });

      controls.appendChild(playBtn);

      if (item.preview && item.media && item.preview !== item.media) {
        const modeBtn = document.createElement('button');
        modeBtn.type = 'button';
        modeBtn.className = 'audio-mode-btn is-master';
        modeBtn.setAttribute('aria-label', 'Toggle Master / Raw');
        modeBtn.innerHTML = ICON_SPARK;
        modeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const wasPlaying = !audio.paused;
          const t = audio.currentTime || 0;
          useMaster = !useMaster;
          modeBtn.classList.toggle('is-master', useMaster);
          audio.src = useMaster ? item.preview : item.media;
          audio.currentTime = t;
          if (wasPlaying) audio.play().catch(() => {});
        });
        controls.appendChild(modeBtn);
      }

      tile.appendChild(controls);
    } else if (isVideo) {
      const badge = document.createElement('span');
      badge.className = 'tile-play-badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.innerHTML = ICON_PLAY;
      tile.appendChild(badge);
    }

    if (!isAudio) {
      const brand = item.brandId ? brandLogoMap.get(item.brandId) : null;
      tile.appendChild(createCollabPill(brand));
      tile.addEventListener('click', () => openLightbox(index));
    }

    return tile;
  }

  function appendNextBatch() {
    if (activeRouteKey === 'audio') return;
    if (renderedCount >= activeItems.length) return;
    const end = Math.min(renderedCount + 24, activeItems.length);
    for (let i = renderedCount; i < end; i++) {
      const item = activeItems[i];
      const bucket = getRatioBucket(item);
      const grid = getOrCreateRatioGrid(bucket);
      grid.appendChild(createMediaTile(item, i));
    }
    renderedCount = end;
  }

  if (typeof IntersectionObserver !== 'undefined' && explorerSentinel) {
    const sentinelObs = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting) && !explorerView.hidden) {
        appendNextBatch();
      }
    }, { rootMargin: '400px' });
    sentinelObs.observe(explorerSentinel);
  }

  // =========================
  // FULLSCREEN LIGHTBOX + ZERO-TEXT VISUAL DESCRIPTION SIGNS
  // =========================
  const CAT_ICONS = {
    video: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2.5l1.5 3h-3l-1.5-3h-3l1.5 3h-3L9.5 4h-3L8 7H5L3.8 4.6A2 2 0 0 1 4 4Zm6.25 6.8a.75.75 0 0 1 1.13-.65l4.5 2.65a.75.75 0 0 1 0 1.3l-4.5 2.65a.75.75 0 0 1-1.13-.65v-5.3Z"/></svg>',
    foto: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.3 3.5A2 2 0 0 0 7.7 4.3L6.6 6H4.5A2.5 2.5 0 0 0 2 8.5v9A2.5 2.5 0 0 0 4.5 20h15a2.5 2.5 0 0 0 2.5-2.5v-9A2.5 2.5 0 0 0 19.5 6h-2.1l-1.1-1.7a2 2 0 0 0-1.6-.8H9.3ZM12 8.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z"/></svg>',
    grafica: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5C6.75 2.5 2.5 6.53 2.5 11.5c0 4.97 4.25 9 9.5 9 1.24 0 2.25-1.01 2.25-2.25 0-.58-.22-1.11-.58-1.51a1.5 1.5 0 0 1 1.12-2.49h1.71c2.76 0 5-2.13 5-4.75 0-3.87-4.25-7-9.5-7Z"/></svg>',
    website: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3.5A2.5 2.5 0 0 0 1.5 6v9A2.5 2.5 0 0 0 4 17.5h6.5v1.8H7.75a.95.95 0 0 0 0 1.9h8.5a.95.95 0 0 0 0-1.9H13.5v-1.8H20a2.5 2.5 0 0 0 2.5-2.5V6A2.5 2.5 0 0 0 20 3.5H4Z"/></svg>',
    audio: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3a9 9 0 0 0-9 9v5.25A2.75 2.75 0 0 0 5.75 20h1.5A1.75 1.75 0 0 0 9 18.25v-4.5A1.75 1.75 0 0 0 7.25 12H5.06a7 7 0 0 1 13.88 0h-2.19A1.75 1.75 0 0 0 15 13.75v4.5A1.75 1.75 0 0 0 16.75 20h1.5A2.75 2.75 0 0 0 21 17.25V12a9 9 0 0 0-9-9Z"/></svg>',
    'meta-ads': '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.8 3.6a1.1 1.1 0 0 0-1.14-.05L10.5 7.75H5.5A2.5 2.5 0 0 0 3 10.25v2.5a2.5 2.5 0 0 0 2.5 2.5h.45l1.3 4.35a1.25 1.25 0 0 0 1.2.9h1.65a1.1 1.1 0 0 0 1.05-1.42l-1.12-3.83h.47l8.16 4.2a1.1 1.1 0 0 0 1.6-.98V4.53a1.1 1.1 0 0 0-.46-.93Z"/></svg>',
  };

  function getFormatIcon(fmt) {
    const f = String(fmt || '').toLowerCase();
    if (f.includes('16x9') || f.includes('landscape')) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="3"/></svg>';
    }
    if (f.includes('1x1') || f.includes('square')) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4.5" y="4.5" width="15" height="15" rx="3"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="3"/><line x1="10.5" y1="18.5" x2="13.5" y2="18.5" stroke-linecap="round"/></svg>';
  }

  function setDescOpen(open) {
    descOpen = Boolean(open);
    lbDescWrap?.classList.toggle('is-open', descOpen);
    lbInfoBtn?.classList.toggle('is-active', descOpen);
    lbInfoBtn?.setAttribute('aria-expanded', descOpen ? 'true' : 'false');
    lbDescHandle?.setAttribute('aria-expanded', descOpen ? 'true' : 'false');
    lbDescTray?.setAttribute('aria-hidden', descOpen ? 'false' : 'true');
  }

  function getFormatLabel(fmt) {
    const f = String(fmt || '').toLowerCase();
    if (f.includes('16x9') || f.includes('landscape')) return '16:9';
    if (f.includes('1x1') || f.includes('square')) return '1:1';
    return '9:16';
  }

  function populateVisualDescription(item, mediaImgEl) {
    if (!lbDescTray) return;
    lbDescTray.innerHTML = '';
    const tips = TIP_LABELS[currentLang] || TIP_LABELS.en;
    const catLabels = SECTION_LABELS[currentLang] || SECTION_LABELS.en;

    // 0. Made by WSOD.PROD visual signature (clickable -> wsod.cloud)
    const wsodLink = document.createElement('a');
    wsodLink.className = 'sign-chip sign-chip-action sign-chip-wsod';
    wsodLink.href = buildWsodUrl(currentLang, '');
    wsodLink.target = '_blank';
    wsodLink.rel = 'noopener noreferrer';
    wsodLink.setAttribute('data-tip', tips.wsod);
    wsodLink.setAttribute('aria-label', tips.wsod);
    wsodLink.innerHTML = '<img src="assets/wsod-3d-glass-transparent-320.avif" alt="" /><span class="sign-verified-badge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';
    lbDescTray.appendChild(wsodLink);

    // 1. Arrow + Client Brand logo sign (WSOD.PROD -> Brand, clickable -> filter to that brand)
    const brand = item.brandId ? brandLogoMap.get(item.brandId) : null;
    if (brand && brand.logo) {
      const arrowSpan = document.createElement('span');
      arrowSpan.className = 'sign-arrow-mini';
      arrowSpan.setAttribute('aria-hidden', 'true');
      arrowSpan.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>';
      lbDescTray.appendChild(arrowSpan);

      const bBtn = document.createElement('button');
      bBtn.type = 'button';
      bBtn.className = 'sign-chip sign-chip-brand';
      bBtn.setAttribute('data-tip', tips.brand);
      bBtn.setAttribute('aria-label', tips.brand);
      const bImg = document.createElement('img');
      setImgWithFallback(bImg, brand.logo, 128);
      bImg.alt = '';
      bBtn.appendChild(bImg);
      bBtn.addEventListener('click', () => {
        closeLightbox();
        window.location.hash = `brand/${encodeURIComponent(brand.id)}`;
      });
      lbDescTray.appendChild(bBtn);
    }

    // 2. Category icon sign (clickable -> jump to category)
    if (item.cat && CAT_ICONS[item.cat]) {
      const cChip = document.createElement('button');
      cChip.type = 'button';
      cChip.className = 'sign-chip sign-chip-action';
      const cLabel = catLabels[item.cat] || item.cat;
      cChip.setAttribute('data-tip', cLabel);
      cChip.setAttribute('aria-label', cLabel);
      cChip.innerHTML = CAT_ICONS[item.cat];
      cChip.addEventListener('click', () => {
        closeLightbox();
        window.location.hash = item.cat;
      });
      lbDescTray.appendChild(cChip);
    }

    // 3. Aspect ratio / Format sign (9:16 / 16:9 / 1:1)
    const fChip = document.createElement('span');
    fChip.className = 'sign-chip';
    fChip.setAttribute('data-tip', getFormatLabel(item.fmt));
    fChip.setAttribute('aria-hidden', 'true');
    fChip.innerHTML = getFormatIcon(item.fmt);
    lbDescTray.appendChild(fChip);

    // 4. AI Sparkles sign
    if (item.ai) {
      const aiChip = document.createElement('span');
      aiChip.className = 'sign-chip sign-chip-ai';
      aiChip.setAttribute('data-tip', tips.ai);
      aiChip.setAttribute('aria-hidden', 'true');
      aiChip.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4L3.5 10.5l6.4-2.1L12 2Zm7 13 1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z"/></svg>';
      lbDescTray.appendChild(aiChip);
    }

    // 5. Featured Flame sign
    if (item.featured) {
      const hotChip = document.createElement('span');
      hotChip.className = 'sign-chip sign-chip-hot';
      hotChip.setAttribute('data-tip', tips.top);
      hotChip.setAttribute('aria-hidden', 'true');
      hotChip.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.8 2.4c.4 2.9-1.5 4.8-2.8 6.2-1.4 1.5-2.5 3-2.5 5.4a5 5 0 0 0 10 0c0-3.1-1.8-5.4-3.2-7.1-.3 1.4-1 2.2-1.9 2.6.9-2.2 1.2-4.7.4-7.1Z"/></svg>';
      lbDescTray.appendChild(hotChip);
    }

    // 6. Before/After toggle sign (if item has beforeAiUrl)
    if (item.before && mediaImgEl) {
      let showingBefore = false;
      const baBtn = document.createElement('button');
      baBtn.type = 'button';
      baBtn.className = 'sign-chip sign-chip-action sign-chip-before';
      baBtn.setAttribute('data-tip', tips.before);
      baBtn.setAttribute('aria-label', tips.before);
      baBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="3" x2="12" y2="21"/><polyline points="7 8 3 12 7 16"/><polyline points="17 8 21 12 17 16"/></svg>';
      baBtn.addEventListener('click', () => {
        showingBefore = !showingBefore;
        baBtn.classList.toggle('is-showing-before', showingBefore);
        mediaImgEl.src = showingBefore ? item.before : (item.media || item.thumb);
      });
      lbDescTray.appendChild(baBtn);
    }

    // Divider
    const sep = document.createElement('span');
    sep.className = 'sign-sep';
    sep.setAttribute('aria-hidden', 'true');
    lbDescTray.appendChild(sep);

    // 7. Fast Contact WhatsApp sign (pre-filled with project ref)
    const waLink = document.createElement('a');
    waLink.className = 'sign-chip sign-chip-action sign-chip-wa';
    const refUrl = buildWsodUrl(currentLang, item.cat ? `/${item.cat}` : '');
    const msg = `${WA_MESSAGES[currentLang]} (${refUrl})`;
    waLink.href = `https://api.whatsapp.com/send?phone=40727205689&text=${encodeURIComponent(msg)}`;
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.setAttribute('data-tip', tips.wa);
    waLink.setAttribute('aria-label', tips.wa);
    waLink.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.03 2a9.94 9.94 0 0 0-8.6 14.92L2 22l5.23-1.37A9.94 9.94 0 1 0 12.03 2Zm0 18.18a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.1.81.83-3.02-.2-.31a8.24 8.24 0 1 1 7 3.85Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.22-.08-.39-.12-.55.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.13.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z"/></svg>';
    lbDescTray.appendChild(waLink);

    // 8. Fast Call sign
    const callLink = document.createElement('a');
    callLink.className = 'sign-chip sign-chip-action sign-chip-call';
    callLink.href = 'tel:+40727205689';
    callLink.setAttribute('data-tip', tips.call);
    callLink.setAttribute('aria-label', tips.call);
    callLink.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"/></svg>';
    lbDescTray.appendChild(callLink);
  }

  function openLightbox(index) {
    if (index < 0 || index >= activeItems.length) return;
    lightboxIndex = index;
    const item = activeItems[index];

    lightboxStage.innerHTML = '';
    const isVideo = item.type === 'video' || (item.media && /\.(mp4|mov|webm)(\?|$)/i.test(item.media));
    let mediaImgEl = null;

    if (isVideo && item.media) {
      const video = document.createElement('video');
      video.src = item.media;
      if (item.thumb) video.poster = item.thumb;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.loop = true;
      lightboxStage.appendChild(video);
    } else {
      const img = document.createElement('img');
      img.src = resolveWebsiteHero(item.media || item.thumb);
      img.alt = '';
      lightboxStage.appendChild(img);
      mediaImgEl = img;
    }

    if (lbExternal) {
      const route = item.cat ? `/${item.cat}` : '';
      lbExternal.setAttribute('href', buildWsodUrl(currentLang, route));
    }

    populateVisualDescription(item, mediaImgEl);
    setDescOpen(false);

    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    setDescOpen(false);
    lightboxStage.innerHTML = '';
    lightbox.hidden = true;
    lightboxIndex = -1;
    document.body.classList.remove('no-scroll');
  }

  lbInfoBtn?.addEventListener('click', () => setDescOpen(!descOpen));
  lbDescHandle?.addEventListener('click', () => setDescOpen(!descOpen));

  function stepLightbox(delta) {
    if (lightboxIndex < 0 || activeItems.length === 0) return;
    const next = (lightboxIndex + delta + activeItems.length) % activeItems.length;
    openLightbox(next);
  }

  document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxBackdrop')?.addEventListener('click', closeLightbox);
  document.getElementById('lbPrev')?.addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lbNext')?.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (!lightbox.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    } else if (!explorerView.hidden && e.key === 'Escape') {
      window.location.hash = '';
    }
  });

  // =========================
  // HASH ROUTING & FOLDER CLICKS
  // =========================
  function syncFromHash() {
    const raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw) {
      closeExplorer();
      return;
    }
    if (VALID_CATS.has(raw)) {
      openCategory(raw, null);
      return;
    }
    const catBrandMatch = raw.match(/^([a-z-]+)\/brand\/(.+)$/);
    if (catBrandMatch && VALID_CATS.has(catBrandMatch[1])) {
      openCategory(catBrandMatch[1], decodeURIComponent(catBrandMatch[2]), null);
      return;
    }
    const catModelMatch = raw.match(/^([a-z-]+)\/model\/(.+)$/);
    if (catModelMatch && VALID_CATS.has(catModelMatch[1])) {
      openCategory(catModelMatch[1], null, decodeURIComponent(catModelMatch[2]));
      return;
    }
    if (raw.startsWith('brand/')) {
      const id = decodeURIComponent(raw.slice(6));
      if (id) openBrand(id);
    }
  }

  window.addEventListener('hashchange', syncFromHash);

  document.querySelectorAll('.reference-folder-v2[data-category]').forEach((folder) => {
    const cat = folder.getAttribute('data-category');
    folder.addEventListener('click', (e) => {
      if (e.target.closest('.card-arrow')) return;
      window.location.hash = cat;
    });
    folder.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.location.hash = cat;
      }
    });
  });

  document.querySelectorAll('.exp-tab[data-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-tab');
      if (cat) window.location.hash = cat;
    });
  });

  explorerBackBtn?.addEventListener('click', () => {
    const raw = (window.location.hash || '').replace(/^#/, '');
    const subMatch = raw.match(/^([a-z-]+)\/(brand|model)\/.+$/);
    if (subMatch && VALID_CATS.has(subMatch[1])) {
      window.location.hash = subMatch[1];
    } else {
      window.location.hash = '';
    }
  });

  // 3D Liquid Glass Logo Tilt & Elastic Wiggle (Idle-Sleep: 0% CPU/GPU when stationary or in gallery)
  function initLiquidLogo() {
    const el = document.getElementById('liquidLogo');
    if (!el) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const triggerWiggle = () => {
      el.classList.remove('is-wiggling');
      void el.offsetWidth;
      el.classList.add('is-wiggling');
    };

    el.addEventListener('mouseenter', triggerWiggle);
    el.addEventListener('touchstart', triggerWiggle, { passive: true });
    el.addEventListener('animationend', () => el.classList.remove('is-wiggling'));

    let targetX = 0, targetY = 0, curX = 0, curY = 0, velX = 0, velY = 0, rafId = 0, running = false;

    const start = () => {
      if (running || document.hidden || homeView.hidden) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (!running) return;
      running = false;
      cancelAnimationFrame(rafId);
    };

    window.addEventListener('mousemove', (e) => {
      if (homeView.hidden) return;
      targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      start();
    }, { passive: true });

    let baseBeta = null;
    window.addEventListener('deviceorientation', (e) => {
      if (homeView.hidden) return;
      const gamma = e.gamma ?? 0;
      const beta = e.beta ?? 45;
      if (baseBeta === null) baseBeta = beta;
      targetX = Math.max(-1, Math.min(1, gamma / 35));
      targetY = Math.max(-1, Math.min(1, (beta - baseBeta) / 30));
      start();
    }, { passive: true });

    const tick = () => {
      if (!running || document.hidden || homeView.hidden) {
        stop();
        return;
      }
      const dx = targetX * 0.85 - curX;
      const dy = targetY * 0.85 - curY;
      velX = (velX + dx * 0.08) * 0.82;
      velY = (velY + dy * 0.08) * 0.82;
      curX += velX;
      curY += velY;

      el.style.setProperty('--logo-rot-x', `${(-curY * 9).toFixed(2)}deg`);
      el.style.setProperty('--logo-rot-y', `${(curX * 11).toFixed(2)}deg`);
      el.style.setProperty('--logo-prism-x', `${(curX * 5.5).toFixed(2)}px`);
      el.style.setProperty('--logo-prism-y', `${(curY * 4.2).toFixed(2)}px`);

      if (Math.abs(velX) < 0.0008 && Math.abs(velY) < 0.0008 && Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002) {
        stop();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
    });
  }

  // Sticky Fast Contact FAB
  function initFastContactFab() {
    const fab = document.getElementById('fastContactFab');
    const trigger = document.getElementById('fabTrigger');
    const menu = document.getElementById('fabMenu');
    if (!fab || !trigger || !menu) return;

    const setOpen = (open) => {
      fab.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!fab.classList.contains('is-open'));
    });

    document.addEventListener('click', (e) => {
      if (fab.classList.contains('is-open') && !fab.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  initFolderHoverTitles();
  initFlagScroller();
  initLanguage();
  initLiquidLogo();
  initFastContactFab();
  updateCollabStrip();
  loadCatalog();
})();
