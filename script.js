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
  let talentMap = new Map();
  let folderMap = new Map();
  let lightboxItems = [];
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
    updateCollabStrip();
    if (typeof window.wsodUpdateConsentLang === 'function') {
      window.wsodUpdateConsentLang(currentLang);
    }
    try {
      document.dispatchEvent(new CustomEvent('wsod:langchange', { detail: { lang: currentLang } }));
    } catch (_) {}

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
  const COLLAB_PROMOS_BY_LANG = {
    en: {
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
    },
    ro: {
      home: [
        'PREVIEW GRATUIT: vezi direcția creativă înainte de plata integrală',
        'DEMO GRATUIT: structură website / landing page înainte de implementare',
        'AUDIO: mostră scurtă gratuită înainte de mix & master complet',
        'VIDEO: preview brut gratuit sau direcție vizuală inițială',
        'GRAFICĂ: concepte de probă gratuite înainte de livrarea finală',
        'RECOMANDARE: aduci un client și primești până la 50% bonus',
        'TELEGRAM: @cherrywsod',
      ],
      audio: [
        'WSOD.PROD × HUSTLEHUB.RO: înscrie piesa la Studio HustleHub București — copertă gratuită + −25% la primul videoclip WSOD.PROD',
        'AUDIO: mostră scurtă gratuită înainte de mix & master complet',
        'PREVIEW GRATUIT: vezi direcția creativă înainte de plata integrală',
        'RECOMANDARE: aduci un client și primești până la 50% bonus',
        'TELEGRAM: @cherrywsod',
      ],
      video: [
        'VIDEO: preview brut gratuit sau direcție vizuală inițială',
        'PRIMUL VIDEO / FOTO GRATUIT',
        'PREVIEW GRATUIT: vezi direcția creativă înainte de plata integrală',
        'RECOMANDARE: aduci un client și primești până la 50% bonus',
        'TELEGRAM: @cherrywsod',
      ],
      foto: [
        'PRIMUL VIDEO / FOTO GRATUIT',
        'PREVIEW GRATUIT: vezi direcția creativă înainte de plata integrală',
        'RECOMANDARE: aduci un client și primești până la 50% bonus',
        'TELEGRAM: @cherrywsod',
      ],
      grafica: [
        'GRAFICĂ: concepte de probă gratuite înainte de livrarea finală',
        'PREVIEW GRATUIT: vezi direcția creativă înainte de plata integrală',
        'RECOMANDARE: aduci un client și primești până la 50% bonus',
        'TELEGRAM: @cherrywsod',
      ],
      website: [
        'DEMO GRATUIT: structură website / landing page înainte de implementare',
        'PREVIEW GRATUIT: vezi direcția creativă înainte de plata integrală',
        'RECOMANDARE: aduci un client și primești până la 50% bonus',
        'TELEGRAM: @cherrywsod',
      ],
      'meta-ads': [
        'PREVIEW GRATUIT: vezi direcția creativă înainte de plata integrală',
        'RECOMANDARE: aduci un client și primești până la 50% bonus',
        'TELEGRAM: @cherrywsod',
      ],
    },
    fr: {
      home: [
        'APERÇU GRATUIT : voyez la direction créative avant le paiement complet',
        'DÉMO GRATUITE : maquette site web / landing page avant la mise en place',
        'AUDIO : court extrait gratuit avant le mix & master complet',
        'VIDÉO : premier montage gratuit ou direction visuelle initiale',
        'DESIGN : propositions de concepts gratuites avant la livraison finale',
        'PARRAINAGE : recommandez un client et recevez jusqu’à 50% de bonus',
        'TELEGRAM : @cherrywsod',
      ],
      audio: [
        'WSOD.PROD × HUSTLEHUB.RO : inscris ton morceau chez Studio HustleHub Bucarest — pochette gratuite + −25% sur ton premier clip WSOD.PROD',
        'AUDIO : court extrait gratuit avant le mix & master complet',
        'APERÇU GRATUIT : voyez la direction créative avant le paiement complet',
        'PARRAINAGE : recommandez un client et recevez jusqu’à 50% de bonus',
        'TELEGRAM : @cherrywsod',
      ],
      video: [
        'VIDÉO : premier montage gratuit ou direction visuelle initiale',
        'PREMIÈRE VIDÉO / PHOTO GRATUITE',
        'APERÇU GRATUIT : voyez la direction créative avant le paiement complet',
        'PARRAINAGE : recommandez un client et recevez jusqu’à 50% de bonus',
        'TELEGRAM : @cherrywsod',
      ],
      foto: [
        'PREMIÈRE VIDÉO / PHOTO GRATUITE',
        'APERÇU GRATUIT : voyez la direction créative avant le paiement complet',
        'PARRAINAGE : recommandez un client et recevez jusqu’à 50% de bonus',
        'TELEGRAM : @cherrywsod',
      ],
      grafica: [
        'DESIGN : propositions de concepts gratuites avant la livraison finale',
        'APERÇU GRATUIT : voyez la direction créative avant le paiement complet',
        'PARRAINAGE : recommandez un client et recevez jusqu’à 50% de bonus',
        'TELEGRAM : @cherrywsod',
      ],
      website: [
        'DÉMO GRATUITE : maquette site web / landing page avant la mise en place',
        'APERÇU GRATUIT : voyez la direction créative avant le paiement complet',
        'PARRAINAGE : recommandez un client et recevez jusqu’à 50% de bonus',
        'TELEGRAM : @cherrywsod',
      ],
      'meta-ads': [
        'APERÇU GRATUIT : voyez la direction créative avant le paiement complet',
        'PARRAINAGE : recommandez un client et recevez jusqu’à 50% de bonus',
        'TELEGRAM : @cherrywsod',
      ],
    },
    ru: {
      home: [
        'БЕСПЛАТНОЕ ПРЕВЬЮ: оцените креативное направление до полной оплаты',
        'БЕСПЛАТНОЕ ДЕМО: макет сайта / лендинга до полной разработки',
        'АУДИО: короткое бесплатное превью до полного сведения и мастеринга',
        'ВИДЕО: бесплатный черновой вариант или визуальная концепция',
        'ДИЗАЙН: бесплатные концепты перед финальной сдачей',
        'РЕФЕРАЛ: приведите клиента и получите бонус до 50%',
        'TELEGRAM: @cherrywsod',
      ],
      audio: [
        'WSOD.PROD × HUSTLEHUB.RO: запиши трек в Studio HustleHub Бухарест — бесплатная обложка + −25% на первый клип WSOD.PROD',
        'АУДИО: короткое бесплатное превью до полного сведения и мастеринга',
        'БЕСПЛАТНОЕ ПРЕВЬЮ: оцените креативное направление до полной оплаты',
        'РЕФЕРАЛ: приведите клиента и получите бонус до 50%',
        'TELEGRAM: @cherrywsod',
      ],
      video: [
        'ВИДЕО: бесплатный черновой вариант или визуальная концепция',
        'ПЕРВОЕ ВИДЕО / ФОТО БЕСПЛАТНО',
        'БЕСПЛАТНОЕ ПРЕВЬЮ: оцените креативное направление до полной оплаты',
        'РЕФЕРАЛ: приведите клиента и получите бонус до 50%',
        'TELEGRAM: @cherrywsod',
      ],
      foto: [
        'ПЕРВОЕ ВИДЕО / ФОТО БЕСПЛАТНО',
        'БЕСПЛАТНОЕ ПРЕВЬЮ: оцените креативное направление до полной оплаты',
        'РЕФЕРАЛ: приведите клиента и получите бонус до 50%',
        'TELEGRAM: @cherrywsod',
      ],
      grafica: [
        'ДИЗАЙН: бесплатные концепты перед финальной сдачей',
        'БЕСПЛАТНОЕ ПРЕВЬЮ: оцените креативное направление до полной оплаты',
        'РЕФЕРАЛ: приведите клиента и получите бонус до 50%',
        'TELEGRAM: @cherrywsod',
      ],
      website: [
        'БЕСПЛАТНОЕ ДЕМО: макет сайта / лендинга до полной разработки',
        'БЕСПЛАТНОЕ ПРЕВЬЮ: оцените креативное направление до полной оплаты',
        'РЕФЕРАЛ: приведите клиента и получите бонус до 50%',
        'TELEGRAM: @cherrywsod',
      ],
      'meta-ads': [
        'БЕСПЛАТНОЕ ПРЕВЬЮ: оцените креативное направление до полной оплаты',
        'РЕФЕРАЛ: приведите клиента и получите бонус до 50%',
        'TELEGRAM: @cherrywsod',
      ],
    },
  };
  let collabStripKey = '';

  function updateCollabStrip() {
    const onExplorer = !explorerView.hidden;
    const cat = onExplorer && activeRouteKey ? activeRouteKey : 'home';
    const isAudio = onExplorer && activeRouteKey === 'audio';
    const langPromos = COLLAB_PROMOS_BY_LANG[currentLang] || COLLAB_PROMOS_BY_LANG.en;
    const promos = langPromos[cat] || langPromos.home;
    const key = `${currentLang}|${cat}|${isAudio ? 'hh' : 'std'}`;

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

  // Exact localized section labels, folder headings, and Meta Ads folders matching wsod.cloud
  const VIDEO_SECTION_LABELS = {
    ro: {
      'video-9x16': 'Videoclipuri 9:16',
      'video-16x9': 'Videoclipuri 16:9',
      'video-1x1': 'Videoclipuri 1:1',
      'lyrics-9x16': 'Videoclipuri cu versuri 9:16',
      'lyrics-16x9': 'Videoclipuri cu versuri 16:9',
      'lyrics-1x1': 'Videoclipuri cu versuri 1:1',
      short: {
        'video-9x16': 'Video 9:16',
        'video-16x9': 'Video 16:9',
        'video-1x1': 'Video 1:1',
        'lyrics-9x16': 'Versuri 9:16',
        'lyrics-16x9': 'Versuri 16:9',
        'lyrics-1x1': 'Versuri 1:1',
      },
    },
    en: {
      'video-9x16': 'Vertical Videos 9:16',
      'video-16x9': 'Widescreen Videos 16:9',
      'video-1x1': 'Square Videos 1:1',
      'lyrics-9x16': 'Lyric Videos 9:16',
      'lyrics-16x9': 'Lyric Videos 16:9',
      'lyrics-1x1': 'Lyric Videos 1:1',
      short: {
        'video-9x16': 'Video 9:16',
        'video-16x9': 'Video 16:9',
        'video-1x1': 'Video 1:1',
        'lyrics-9x16': 'Lyrics 9:16',
        'lyrics-16x9': 'Lyrics 16:9',
        'lyrics-1x1': 'Lyrics 1:1',
      },
    },
    fr: {
      'video-9x16': 'Vidéos Verticales 9:16',
      'video-16x9': 'Vidéos 16:9',
      'video-1x1': 'Vidéos Carrées 1:1',
      'lyrics-9x16': 'Lyric Vidéos 9:16',
      'lyrics-16x9': 'Lyric Vidéos 16:9',
      'lyrics-1x1': 'Lyric Vidéos 1:1',
      short: {
        'video-9x16': 'Vidéo 9:16',
        'video-16x9': 'Vidéo 16:9',
        'video-1x1': 'Vidéo 1:1',
        'lyrics-9x16': 'Lyrics 9:16',
        'lyrics-16x9': 'Lyrics 16:9',
        'lyrics-1x1': 'Lyrics 1:1',
      },
    },
    ru: {
      'video-9x16': 'Вертикальные видео 9:16',
      'video-16x9': 'Широкоформатные видео 16:9',
      'video-1x1': 'Квадратные видео 1:1',
      'lyrics-9x16': 'Лирик-видео 9:16',
      'lyrics-16x9': 'Лирик-видео 16:9',
      'lyrics-1x1': 'Лирик-видео 1:1',
      short: {
        'video-9x16': 'Видео 9:16',
        'video-16x9': 'Видео 16:9',
        'video-1x1': 'Видео 1:1',
        'lyrics-9x16': 'Лирик 9:16',
        'lyrics-16x9': 'Лирик 16:9',
        'lyrics-1x1': 'Лирик 1:1',
      },
    },
  };

  const GRAPHIC_SECTION_LABELS = {
    ro: {
      flyer: 'Flyere', macheta: 'Machete', 'carte-vizita': 'Cărți de vizită', certificat: 'Certificate',
      poster: 'Postere', banner: 'Bannere', meniu: 'Meniuri', ambalaj: 'Ambalaje', eticheta: 'Etichete',
      'social-media': 'Grafică social media', logo: 'Logo-uri', 'coperta-single': 'Coperți single',
      'coperta-album': 'Copertă album', 'coperta-ep': 'Coperți EP', 'banner-concert': 'Bannere concert',
      'poster-eveniment': 'Postere eveniment', 'flyer-eveniment': 'Flyere eveniment',
      'promo-artist': 'Material promo artist', 'visual-streaming': 'Vizual streaming',
      'thumbnail-youtube': 'Thumbnail YouTube', altul: 'Altele', allLogos: 'Toate Logo-urile',
    },
    en: {
      flyer: 'Flyers', macheta: 'Print Layouts', 'carte-vizita': 'Business Cards', certificat: 'Certificates',
      poster: 'Posters', banner: 'Banners', meniu: 'Menus', ambalaj: 'Packaging', eticheta: 'Labels',
      'social-media': 'Social Media Graphics', logo: 'Logos', 'coperta-single': 'Single Covers',
      'coperta-album': 'Album Covers', 'coperta-ep': 'EP Covers', 'banner-concert': 'Concert Banners',
      'poster-eveniment': 'Event Posters', 'flyer-eveniment': 'Event Flyers',
      'promo-artist': 'Artist Promo Kits', 'visual-streaming': 'Streaming Visuals',
      'thumbnail-youtube': 'YouTube Thumbnails', altul: 'Other', allLogos: 'All Logos',
    },
    fr: {
      flyer: 'Flyers', macheta: 'Maquettes', 'carte-vizita': 'Cartes de visite', certificat: 'Certificats',
      poster: 'Affiches', banner: 'Bannières', meniu: 'Menus', ambalaj: 'Emballages', eticheta: 'Étiquettes',
      'social-media': 'Visuels réseaux sociaux', logo: 'Logos', 'coperta-single': 'Pochettes single',
      'coperta-album': 'Pochettes album', 'coperta-ep': 'Pochettes EP', 'banner-concert': 'Bannières concert',
      'poster-eveniment': 'Affiches événement', 'flyer-eveniment': 'Flyers événement',
      'promo-artist': 'Visuels promo artiste', 'visual-streaming': 'Visuels streaming',
      'thumbnail-youtube': 'Miniatures YouTube', altul: 'Autres', allLogos: 'Tous les Logos',
    },
    ru: {
      flyer: 'Флаеры', macheta: 'Макеты', 'carte-vizita': 'Визитки', certificat: 'Сертификаты',
      poster: 'Постеры', banner: 'Баннеры', meniu: 'Меню', ambalaj: 'Упаковка', eticheta: 'Этикетки',
      'social-media': 'Графика для соцсетей', logo: 'Логотипы', 'coperta-single': 'Обложки синглов',
      'coperta-album': 'Обложки альбомов', 'coperta-ep': 'Обложки EP', 'banner-concert': 'Концертные баннеры',
      'poster-eveniment': 'Афиши мероприятий', 'flyer-eveniment': 'Флаеры событий',
      'promo-artist': 'Промо для артистов', 'visual-streaming': 'Визуалы стриминга',
      'thumbnail-youtube': 'Обложки YouTube', altul: 'Другое', allLogos: 'Все логотипы',
    },
  };

  const EXTRA_UI = {
    ro: {
      artists: 'Artiști', influencers: 'Influenceri', photos: 'Poze', websites: 'Website-uri',
      games: 'Jocuri Web & 3D', openSite: 'Deschide site-ul', playLive: 'Joacă live',
      openOnWsod: 'Vezi pe wsod.cloud →', allItems: 'Toate', samplesLabel: (n) => `Exemple publice disponibile (${n})`,
      itemsCount: (n) => (n === 1 ? '1 element' : `${n} elemente`),
      ndaTitle: 'Portofoliul Meta Ads - regim confidențial (NDA / White-Label)',
      ndaText: 'Studiile de caz și capturile live din Ads Manager sunt protejate de acorduri NDA și white-label. În privat putem arăta exemple aprobate.',
      ctaWa: 'Cere ofertă pe WhatsApp →',
      metaFoldersTitle: 'Ce facem în Meta Ads (Facebook & Instagram)',
      metaFolders: [
        { tag: '01 · STRUCTURĂ', title: 'Strategie & Setup Ads Manager', summary: 'Audit cont, Meta Pixel, Conversions API și arhitectură curată pe obiective reale.', bullets: ['Audit complet al contului actual.', 'Configurare corectă Meta Pixel, evenimente de conversie și Conversions API.', 'Structură clară pe obiective: mesaje WhatsApp / DM, lead-uri sau vânzări.', 'Segmentare inteligentă pe orașe și interese fără suprapunere de buget.'] },
        { tag: '02 · CREATIVE IN-HOUSE', title: 'Reclame Video 9:16, UGC & Foto pentru CTR', summary: 'Producem intern clipurile și vizualurile reclamelor.', bullets: ['Reclame video 9:16 cu hook-uri puternice în primele 2 secunde.', 'Multiple variante de unghiuri de vânzare pentru testare A/B.', 'Bannere statice și carusele făcute special pentru telefon.', 'Montaj rapid și adaptare săptămânală pe baza rezultatelor.'] },
        { tag: '03 · SCALARE', title: 'Optimizare Zilnică, Remarketing & Scalare', summary: 'Tăiem rapid ce nu performează și mutăm bugetul pe reclamele câștigătoare.', bullets: ['Monitorizare cost per mesaj, CTR, frecvență și calitate lead-uri.', 'Remarketing pentru vizitatorii site-ului și audiența Instagram.', 'Start sigur cu buget mic de test și scalare controlată.', 'Reîmprospătare periodică de creative ca să evităm oboseala audienței.'] },
        { tag: '04 · TRANSPARENȚĂ', title: 'Contul Rămâne al Tău & Raportare Clară', summary: 'Vezi direct bugetul, rezultatele și ce facem în fiecare săptămână.', bullets: ['Campaniile rulează direct pe contul tău de Ads Manager.', 'Raportare simplă pe WhatsApp / Telegram.', 'Colaborare flexibilă: doar administrare sau pachet complet Creative + Ads.'] },
      ],
    },
    en: {
      artists: 'Artists', influencers: 'Influencers', photos: 'Photos', websites: 'Websites',
      games: 'Web & 3D Games', openSite: 'Open live site', playLive: 'Play live',
      openOnWsod: 'View on wsod.cloud →', allItems: 'All', samplesLabel: (n) => `Available public samples (${n})`,
      itemsCount: (n) => (n === 1 ? '1 item' : `${n} items`),
      ndaTitle: 'Meta Ads Portfolio - Confidential (NDA / White-Label)',
      ndaText: 'Live Ads Manager screenshots and client ad accounts are kept private under NDA and white-label agreements. Approved case metrics are available privately.',
      ctaWa: 'Ask on WhatsApp →',
      metaFoldersTitle: 'How we run Meta Ads (Facebook & Instagram)',
      metaFolders: [
        { tag: '01 · STRUCTURE', title: 'Strategy & Ads Manager Setup', summary: 'Account audit, Meta Pixel, Conversions API and clean objective-driven structure.', bullets: ['Full audit of your current account to cut wasted spend.', 'Proper Meta Pixel, conversion events and Conversions API setup.', 'Campaigns focused on WhatsApp/IG messages, leads or sales.', 'Smart geo-targeting without audience overlap.'] },
        { tag: '02 · IN-HOUSE CREATIVES', title: '9:16 Video Ads, UGC & High-CTR Visuals', summary: 'We produce the ad videos and banners in-house.', bullets: ['Vertical 9:16 video ads with scroll-stopping hooks in the first 2 seconds.', 'Multiple sales angles & hook variations for rapid A/B testing.', 'Mobile-first static banners, carousels and clear offers.', 'Weekly creative iteration based on cost per lead or ROAS.'] },
        { tag: '03 · SCALING', title: 'Daily Optimization, Retargeting & Scaling', summary: 'Pause underperformers early and shift spend to winners.', bullets: ['Continuous monitoring of CPL, CTR, frequency and lead quality.', 'Warm retargeting for website visitors and Instagram engagers.', 'Safe test budget (€15-€30/day) before controlled scaling.', 'Regular creative refreshes to prevent ad fatigue.'] },
        { tag: '04 · OWNERSHIP', title: 'Your Own Account & Transparent Reporting', summary: 'Zero black boxes: see every euro spent and every result.', bullets: ['Campaigns run inside your own Ads Manager — you keep 100% of Pixel data.', 'Clear weekly WhatsApp/Telegram summaries with spend and leads.', 'Flexible options: media buying only, or full Creative + Meta Ads.'] },
      ],
    },
    fr: {
      artists: 'Artistes', influencers: 'Influenceurs', photos: 'Photos', websites: 'Sites Web',
      games: 'Jeux Web & 3D', openSite: 'Ouvrir le site', playLive: 'Jouer en ligne',
      openOnWsod: 'Voir sur wsod.cloud →', allItems: 'Tout', samplesLabel: (n) => `Exemples publics disponibles (${n})`,
      itemsCount: (n) => (n === 1 ? '1 élément' : `${n} éléments`),
      ndaTitle: 'Portfolio Meta Ads - Confidentiel (NDA / Marque Blanche)',
      ndaText: 'Les captures Ads Manager et comptes clients sont protégés par des accords NDA. Des exemples approuvés peuvent être montrés en privé.',
      ctaWa: 'Demander sur WhatsApp →',
      metaFoldersTitle: 'Notre méthode Meta Ads (Facebook & Instagram)',
      metaFolders: [
        { tag: '01 · STRUCTURE', title: 'Stratégie & Setup Ads Manager', summary: 'Audit complet, Meta Pixel, Conversions API et structure orientée objectifs réels.', bullets: ['Audit de votre compte existant.', 'Installation propre du Meta Pixel et de l’API Conversions.', 'Campagnes dédiées aux messages WhatsApp/DM, leads ou ventes.', 'Ciblage géographique précis sans chevauchement.'] },
        { tag: '02 · CRÉATIVES INTERNES', title: 'Publicités Vidéo 9:16, UGC & Visuels CTR', summary: 'Nous produisons vos vidéos et bannières en interne.', bullets: ['Vidéos verticales 9:16 avec accroche dès les 2 premières secondes.', 'Tests A/B sur plusieurs angles marketing et hooks.', 'Bannières et carrousels conçus pour mobile.', 'Adaptation hebdomadaire selon le coût par message ou vente.'] },
        { tag: '03 · SCALAGE', title: 'Optimisation, Retargeting & Croissance', summary: 'Couper ce qui sous-performe et renforcer les annonces gagnantes.', bullets: ['Suivi régulier du CPL, CTR, répétition et qualité des leads.', 'Remarketing pour visiteurs du site et interactions Instagram.', 'Démarrage maîtrisé avant augmentation contrôlée.', 'Renouvellement créatif contre l’usure publicitaire.'] },
        { tag: '04 · TRANSPARENCE', title: 'Votre Compte & Reporting Clair', summary: 'Gardez vos données Pixel et voyez chaque euro investi.', bullets: ['Tout tourne sur votre propre Business / Ads Manager.', 'Compte-rendu clair sur WhatsApp/Telegram.', 'Gestion média seule ou pack complet Production + Meta Ads.'] },
      ],
    },
    ru: {
      artists: 'Артисты', influencers: 'Блогеры', photos: 'Фото', websites: 'Веб-сайты',
      games: 'Веб-игры и 3D', openSite: 'Открыть сайт', playLive: 'Играть онлайн',
      openOnWsod: 'Открыть на wsod.cloud →', allItems: 'Все', samplesLabel: (n) => `Доступные публичные примеры (${n})`,
      itemsCount: (n) => (n === 1 ? '1 элемент' : `${n} элементов`),
      ndaTitle: 'Портфолио Meta Ads - Конфиденциально (NDA / White-Label)',
      ndaText: 'Скриншоты рекламных кабинетов и кампании клиентов защищены NDA и white-label. Разрешённые примеры можно запросить лично.',
      ctaWa: 'Написать в WhatsApp →',
      metaFoldersTitle: 'Как мы настраиваем Meta Ads (Facebook & Instagram)',
      metaFolders: [
        { tag: '01 · СТРУКТУРА', title: 'Стратегия и настройка Ads Manager', summary: 'Аудит кабинета, Meta Pixel, Conversions API и логика кампаний под реальные заявки.', bullets: ['Аудит текущих кампаний.', 'Точная настройка Meta Pixel, событий и Conversions API.', 'Структура на сообщения WhatsApp / DM, лид-формы или продажи.', 'Сегментация по городам без пересечения бюджетов.'] },
        { tag: '02 · СВОИ КРЕАТИВЫ', title: 'Видеореклама 9:16, UGC и баннеры для CTR', summary: 'Сами снимаем и монтируем рекламные ролики.', bullets: ['Вертикальные 9:16 ролики с сильным хуком в первые 2 секунды.', 'Несколько рекламных углов для A/B-тестирования.', 'Контрастные баннеры и карусели под мобильные экраны.', 'Еженедельная доработка креативов по цене заявки.'] },
        { tag: '03 · МАСШТАБ', title: 'Оптимизация, ретаргетинг и масштабирование', summary: 'Отключаем слабые связки и усиливаем рабочие объявления.', bullets: ['Контроль CPL, CTR, частоты и качества лидов.', 'Ретаргетинг по посетителям сайта и аудитории Instagram.', 'Безопасный старт с тестового бюджета и плавный рост.', 'Регулярное обновление креативов против выгорания.'] },
        { tag: '04 · ПРОЗРАЧНОСТЬ', title: 'Ваш кабинет и понятная отчётность', summary: 'Вы видите все расходы и сохраняете всю статистику.', bullets: ['Кампании идут прямо в вашем Ads Manager.', 'Понятный отчёт в WhatsApp или Telegram.', 'Только таргетинг или полный пакет Видео/Фото + Meta Ads.'] },
      ],
    },
  };

  function getExtraUi() {
    return EXTRA_UI[currentLang] || EXTRA_UI.en;
  }

  function getVideoSecUi() {
    return VIDEO_SECTION_LABELS[currentLang] || VIDEO_SECTION_LABELS.en;
  }

  function getGraphicSecUi() {
    return GRAPHIC_SECTION_LABELS[currentLang] || GRAPHIC_SECTION_LABELS.en;
  }

  function getSectionIdForVideo(item) {
    const isLyrics = String(item.vkind || '').toLowerCase() === 'lyrics';
    const f = String(item.fmt || '').toLowerCase();
    const ratio = (f.includes('16x9') || f.includes('landscape')) ? '16x9' : (f.includes('1x1') || f.includes('square')) ? '1x1' : '9x16';
    return `${isLyrics ? 'lyrics' : 'video'}-${ratio}`;
  }

  function getDisplayDomain(url) {
    if (!url) return '';
    try {
      return new URL(url).hostname.replace(/^www\./i, '');
    } catch (_) {
      return String(url);
    }
  }

  function resolveWebsiteHero(rawUrl) {
    return rawUrl || '';
  }

  function optimizeThumbUrl(rawUrl) {
    return rawUrl ? String(rawUrl) : '';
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
    // folderBrands includes Padbol.ro (hidden from home marquee strip, shown as a folder in #video just like wsod.cloud)
    brandLogoMap = new Map();
    const allBrands = Array.isArray(catalog.folderBrands) && catalog.folderBrands.length > 0
      ? [...catalog.folderBrands, ...catalog.brands]
      : catalog.brands;
    allBrands.forEach((b) => {
      if (b && b.id && !brandLogoMap.has(b.id)) brandLogoMap.set(b.id, b);
    });
    modelMap = new Map();
    if (Array.isArray(catalog.models)) {
      catalog.models.forEach((m) => {
        if (m && m.id) modelMap.set(m.id, m);
      });
    }
    talentMap = new Map();
    if (Array.isArray(catalog.talents)) {
      catalog.talents.forEach((t) => {
        if (t && t.id) talentMap.set(t.id, t);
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
      btn.setAttribute('aria-label', prettyEntityName(brand) || 'Brand');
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
  const ICON_FOLDER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>';
  const ICON_PERSON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.8 3.6-6.5 8-6.5s8 2.7 8 6.5"/></svg>';
  const ICON_GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';

  function getRatioBucket(item) {
    const f = String(item.fmt || '').toLowerCase();
    if (f.includes('16x9') || f.includes('landscape') || item.cat === 'website') return 'landscape';
    if (f.includes('1x1') || f.includes('square') || item.cat === 'audio') return 'square';
    if (item.cat === 'grafica') return 'landscape';
    return 'portrait';
  }

  function sortItemsByRatio(items) {
    const order = { portrait: 0, square: 1, landscape: 2 };
    return [...items].sort((a, b) => order[getRatioBucket(a)] - order[getRatioBucket(b)]);
  }

  let currentRatioContainers = {};
  let individualsContainer = null;

  function makeSectionDivider(label, iconSvg, count) {
    const divider = document.createElement('div');
    divider.className = 'ratio-divider';

    const sign = document.createElement('span');
    sign.className = 'ratio-sign';
    const countHtml = Number.isFinite(count) ? `<span class="ratio-sign-count">${count}</span>` : '';
    sign.innerHTML = `${iconSvg || ''}<span>${label}</span>${countHtml}`;
    divider.appendChild(sign);
    return divider;
  }

  function makeQuickJumpBar(links) {
    if (!links || links.length === 0) return null;
    const bar = document.createElement('nav');
    bar.className = 'exp-quick-links';
    bar.setAttribute('aria-label', 'Sections');
    links.forEach(({ label, targetId, count }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'exp-quick-chip';
      btn.textContent = Number.isFinite(count) ? `${label} (${count})` : label;
      btn.addEventListener('click', () => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      bar.appendChild(btn);
    });
    return bar;
  }

  function getOrCreateRatioGrid(bucket) {
    if (currentRatioContainers[bucket]) return currentRatioContainers[bucket];

    const section = document.createElement('div');
    section.className = 'ratio-group';

    const dLabels = DIVIDER_LABELS[currentLang] || DIVIDER_LABELS.en;
    const sLabels = SECTION_LABELS[currentLang] || SECTION_LABELS.en;
    const ratioLabel = activeRouteKey === 'grafica' ? (sLabels.grafica || 'Grafică') : (dLabels[bucket] || '9:16');
    section.appendChild(makeSectionDivider(ratioLabel, getFormatIcon(bucket === 'landscape' ? '16x9' : bucket === 'square' ? '1x1' : '9x16')));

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

  function getShortFolderMark(name) {
    const raw = String(name || '').trim();
    const low = raw.toLowerCase();
    if (low.includes('ribz')) return 'RIBZ';
    if (low.includes('lost')) return 'LOST';
    if (low.includes('karaoke') || low.includes('colind')) return 'KARAOKE';
    if (low.includes('logo')) return 'LOGOS';
    if (low.includes('white')) return 'WHITE';
    if (low.includes('hustlehub')) return 'HUSTLEHUB';
    if (low.includes('alți artiști') || low.includes('alti artisti')) return 'ARTIȘTI';
    const clean = raw.split(/[·(—-]/)[0].trim();
    return clean.length <= 12 ? clean.toUpperCase() : clean.slice(0, 10).trim().toUpperCase();
  }

  function createFolderCard({ name, logo, items, hash, ratio = 'portrait', isPerson = false, isContain = false, wsodHref = null, showPlay = false, eager = false }) {
    const card = document.createElement('div');
    card.className = `brand-folder-card is-${ratio}${isContain ? ' is-contain' : ''}${isPerson ? ' is-person-folder' : ''}`;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${name} (${items.length})`);

    const coverItem = items[0] || {};
    const coverSrc = (isPerson && logo) ? logo : (coverItem.thumb || coverItem.media || logo || '');

    const thumbWrap = document.createElement('div');
    thumbWrap.className = 'folder-card-media';
    if (coverSrc) {
      const coverImg = document.createElement('img');
      coverImg.className = 'brand-folder-cover';
      setImgWithFallback(coverImg, coverSrc, 384);
      coverImg.alt = '';
      coverImg.loading = eager ? 'eager' : 'lazy';
      coverImg.decoding = 'async';
      thumbWrap.appendChild(coverImg);
    }
    card.appendChild(thumbWrap);

    if (showPlay) {
      const miniPlay = document.createElement('span');
      miniPlay.className = 'folder-mini-play';
      miniPlay.setAttribute('aria-hidden', 'true');
      miniPlay.innerHTML = ICON_PLAY;
      card.appendChild(miniPlay);
    }

    const stackIcon = document.createElement('span');
    stackIcon.className = 'brand-folder-stack-icon';
    stackIcon.setAttribute('aria-hidden', 'true');
    stackIcon.innerHTML = isPerson ? ICON_PERSON : ICON_FOLDER;
    card.appendChild(stackIcon);

    // Pure white logo / emblem nicely placed on every folder
    if (logo && !isPerson) {
      const logoStage = document.createElement('div');
      logoStage.className = isContain ? 'folder-white-logo-wrap is-corner' : 'folder-white-logo-wrap';
      logoStage.setAttribute('aria-hidden', 'true');
      const wImg = document.createElement('img');
      wImg.className = 'folder-white-logo';
      setImgWithFallback(wImg, logo, 256);
      wImg.alt = '';
      wImg.loading = eager ? 'eager' : 'lazy';
      wImg.decoding = 'async';
      logoStage.appendChild(wImg);
      card.appendChild(logoStage);
    } else if (!isPerson) {
      const markWrap = document.createElement('div');
      markWrap.className = isContain ? 'folder-white-mark-wrap is-corner' : 'folder-white-mark-wrap';
      markWrap.setAttribute('aria-hidden', 'true');
      const mark = document.createElement('span');
      mark.className = 'folder-white-mark';
      mark.textContent = getShortFolderMark(name);
      markWrap.appendChild(mark);
      card.appendChild(markWrap);
    } else {
      // Model / Artist portrait: compact white emblem pill tucked cleanly above footer so faces stay unobstructed
      const pBadge = document.createElement('span');
      pBadge.className = 'folder-white-person-pill';
      pBadge.setAttribute('aria-hidden', 'true');
      pBadge.textContent = getShortFolderMark(name);
      card.appendChild(pBadge);
    }

    // 3-photo peek fan on hover (desktop)
    const peekUrls = items.slice(0, 3).map((x) => x.thumb || x.media).filter(Boolean);
    if (peekUrls.length > 0) {
      const peekDeck = document.createElement('div');
      peekDeck.className = 'folder-peek-deck';
      peekDeck.setAttribute('aria-hidden', 'true');
      while (peekUrls.length < 3) peekUrls.push(peekUrls[0]);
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
    }

    // Always-visible glass footer (white mini logo when available + name + count pill)
    const footer = document.createElement('div');
    footer.className = 'folder-card-footer';
    const fLeft = document.createElement('span');
    fLeft.className = 'folder-card-footer-left';
    if (logo && !isPerson) {
      const mini = document.createElement('img');
      mini.className = 'folder-card-footer-logo';
      setImgWithFallback(mini, logo, 64);
      mini.alt = '';
      fLeft.appendChild(mini);
    }
    const fName = document.createElement('span');
    fName.className = 'folder-card-footer-name';
    fName.textContent = name;
    fLeft.appendChild(fName);
    const fCount = document.createElement('span');
    fCount.className = 'folder-card-footer-count';
    fCount.textContent = String(items.length);
    footer.appendChild(fLeft);
    footer.appendChild(fCount);
    card.appendChild(footer);

    const openFn = () => {
      window.location.hash = hash;
    };
    card.addEventListener('click', openFn);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openFn();
      }
    });

    if (wsodHref) {
      card.dataset.wsodHref = wsodHref;
    }

    return card;
  }

  function createOwnerRow(title, owners, hashPrefix, catScope, isPerson = false) {
    if (!owners || owners.length === 0) return null;
    const section = document.createElement('section');
    section.className = 'ratio-group owner-row-section';
    section.appendChild(makeSectionDivider(title, isPerson ? ICON_PERSON : ICON_FOLDER, owners.length));

    const grid = document.createElement('div');
    grid.className = 'owner-chip-grid';
    owners.forEach(({ entity, items, cover }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'owner-chip-card';
      const imgSrc = entity.logo || entity.avatar || cover || '';
      if (imgSrc) {
        const img = document.createElement('img');
        img.className = isPerson ? 'owner-chip-avatar is-person' : 'owner-chip-avatar';
        setImgWithFallback(img, imgSrc, 128);
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        btn.appendChild(img);
      } else {
        const fallback = document.createElement('span');
        fallback.className = 'owner-chip-fallback';
        fallback.innerHTML = isPerson ? ICON_PERSON : ICON_FOLDER;
        btn.appendChild(fallback);
      }
      const label = document.createElement('span');
      label.className = 'owner-chip-name';
      label.textContent = prettyEntityName(entity);
      const count = document.createElement('span');
      count.className = 'owner-chip-count';
      count.textContent = String(items.length);
      btn.appendChild(label);
      btn.appendChild(count);
      btn.addEventListener('click', () => {
        window.location.hash = catScope
          ? `${catScope}/${hashPrefix}/${encodeURIComponent(entity.id)}`
          : `${hashPrefix}/${encodeURIComponent(entity.id)}`;
      });
      grid.appendChild(btn);
    });
    section.appendChild(grid);
    return section;
  }

  function resolveItemGroupOwner(item, preferBrand = true) {
    if (item.unfold) return null;
    if (item.folder && item.folder.id) {
      return {
        kind: 'folder',
        id: item.folder.id,
        name: item.folder.name,
        logo: item.folder.logo || null,
        href: item.folder.href || null,
        isPerson: false,
      };
    }
    if (preferBrand && item.brandId && brandLogoMap.has(item.brandId)) {
      const b = brandLogoMap.get(item.brandId);
      return {
        kind: 'brand',
        id: b.id,
        name: prettyEntityName(b),
        logo: b.logo || null,
        href: `/brand/${b.slug}`,
        isPerson: false,
      };
    }
    if (item.talentId && talentMap.has(item.talentId)) {
      const t = talentMap.get(item.talentId);
      return {
        kind: 'talent',
        id: t.id,
        name: prettyEntityName(t),
        logo: t.avatar || null,
        href: `/${t.kind === 'influencer' ? 'influencer' : 'artist'}/${t.slug}`,
        isPerson: true,
      };
    }
    if (item.modelId && modelMap.has(item.modelId)) {
      const m = modelMap.get(item.modelId);
      return {
        kind: 'model',
        id: m.id,
        name: prettyEntityName(m),
        logo: m.avatar || null,
        href: `/model/${m.slug}`,
        isPerson: true,
      };
    }
    return null;
  }

  function renderGroupedSectionGrid(container, cat, items, { ratio = 'portrait', isContain = false, scopeKey = '', singleFolderTitle = null, showPlay = false }) {
    const grid = document.createElement('div');
    grid.className = `wsod-grouped-grid is-${ratio}`;

    if (singleFolderTitle && items.length >= 2) {
      const fId = `single-${cat}-${scopeKey}`;
      folderMap.set(fId, {
        name: singleFolderTitle,
        logo: null,
        href: `/${cat}`,
        items,
        cat,
        ratio,
        isContain,
      });
      grid.appendChild(createFolderCard({
        name: singleFolderTitle,
        logo: null,
        items,
        hash: `${cat}/folder/${encodeURIComponent(fId)}`,
        ratio,
        isContain,
        showPlay,
      }));
      container.appendChild(grid);
      return;
    }

    const byKey = new Map();
    items.forEach((it) => {
      const owner = resolveItemGroupOwner(it);
      if (!owner) return;
      const key = `${owner.kind}:${owner.id}`;
      if (!byKey.has(key)) byKey.set(key, { owner, items: [] });
      byKey.get(key).items.push(it);
    });

    const emitted = new Set();
    const singles = [];
    let cardCount = 0;

    items.forEach((it) => {
      const owner = resolveItemGroupOwner(it);
      if (owner) {
        const key = `${owner.kind}:${owner.id}`;
        const group = byKey.get(key);
        if (group && group.items.length >= 2) {
          if (!emitted.has(key)) {
            emitted.add(key);
            const scopeSuffix = scopeKey ? `/${encodeURIComponent(scopeKey)}` : '';
            const eager = cardCount < 8;
            cardCount += 1;
            if (owner.kind === 'folder') {
              const mapId = scopeKey ? `${owner.id}__${scopeKey}` : owner.id;
              folderMap.set(mapId, {
                name: owner.name,
                logo: owner.logo,
                href: owner.href,
                items: group.items,
                cat,
                ratio,
                isContain,
              });
              grid.appendChild(createFolderCard({
                name: owner.name,
                logo: owner.logo,
                items: group.items,
                hash: `${cat}/folder/${encodeURIComponent(mapId)}`,
                ratio,
                isPerson: owner.isPerson,
                isContain,
                wsodHref: owner.href,
                showPlay,
                eager,
              }));
            } else {
              grid.appendChild(createFolderCard({
                name: owner.name,
                logo: owner.logo,
                items: group.items,
                hash: `${cat}/${owner.kind}/${encodeURIComponent(owner.id)}${scopeSuffix}`,
                ratio,
                isPerson: owner.isPerson,
                isContain,
                wsodHref: owner.href,
                showPlay,
                eager,
              }));
            }
          }
          return;
        }
      }
      singles.push(it);
      const eager = cardCount < 8;
      cardCount += 1;
      grid.appendChild(createMediaTile(it, singles.length - 1, singles, { forceRatio: ratio, isContain, eager }));
    });

    container.appendChild(grid);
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

  function prepareExplorerView(routeKey, extRoute = null) {
    stopActiveAudio();
    activeRouteKey = routeKey;
    activeItems = [];
    renderedCount = 0;
    currentRatioContainers = {};
    individualsContainer = null;

    homeView.hidden = true;
    explorerView.hidden = false;
    explorerGrid.innerHTML = '';

    document.querySelectorAll('.exp-tab').forEach((tab) => {
      tab.classList.toggle('is-active', tab.getAttribute('data-tab') === routeKey);
    });

    if (explorerExtLink) {
      const target = extRoute !== null ? extRoute : (VALID_CATS.has(routeKey) ? `/${routeKey}` : '');
      explorerExtLink.setAttribute('href', buildWsodUrl(currentLang, target));
    }
    updateExplorerMiniTitle();
    updateCollabStrip();
  }

  function buildSubHeader({ name, logo, count, wsodHref, isPerson = false }) {
    const ui = getExtraUi();
    const head = document.createElement('div');
    head.className = 'subview-header';

    const left = document.createElement('div');
    left.className = 'subview-header-left';
    if (logo) {
      const img = document.createElement('img');
      img.className = isPerson ? 'subview-logo is-person' : 'subview-logo';
      setImgWithFallback(img, logo, 128);
      img.alt = '';
      left.appendChild(img);
    } else {
      const ico = document.createElement('span');
      ico.className = 'subview-logo-fallback';
      ico.innerHTML = isPerson ? ICON_PERSON : ICON_FOLDER;
      left.appendChild(ico);
    }
    const meta = document.createElement('div');
    meta.className = 'subview-meta';
    const title = document.createElement('h2');
    title.className = 'subview-title';
    title.textContent = name;
    const sub = document.createElement('span');
    sub.className = 'subview-sub';
    sub.textContent = ui.itemsCount(count);
    meta.appendChild(title);
    meta.appendChild(sub);
    left.appendChild(meta);
    head.appendChild(left);

    if (wsodHref) {
      const link = document.createElement('a');
      link.className = 'subview-wsod-link';
      link.href = buildWsodUrl(currentLang, wsodHref);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = ui.openOnWsod;
      head.appendChild(link);
    }
    return head;
  }

  function collectOwnersByKind(items, kind) {
    const map = new Map();
    items.forEach((it) => {
      if (kind === 'brand' && it.brandId && brandLogoMap.has(it.brandId)) {
        const b = brandLogoMap.get(it.brandId);
        if (!b.visible && b.visible !== undefined) return;
        if (!map.has(b.id)) map.set(b.id, { entity: b, items: [], cover: it.thumb || it.media });
        map.get(b.id).items.push(it);
      } else if ((kind === 'artist' || kind === 'influencer') && it.talentId && talentMap.has(it.talentId)) {
        const t = talentMap.get(it.talentId);
        if ((t.kind || 'artist') !== kind) return;
        if (!map.has(t.id)) map.set(t.id, { entity: t, items: [], cover: t.avatar || it.thumb || it.media });
        map.get(t.id).items.push(it);
      } else if (kind === 'model' && it.modelId && modelMap.has(it.modelId)) {
        const m = modelMap.get(it.modelId);
        if (!map.has(m.id)) map.set(m.id, { entity: m, items: [], cover: m.avatar || it.thumb || it.media });
        map.get(m.id).items.push(it);
      }
    });
    return [...map.values()].sort((a, b) => prettyEntityName(a.entity).localeCompare(prettyEntityName(b.entity)));
  }

  function renderVideoCategory() {
    prepareExplorerView('video', '/video');
    const rawItems = (catalog.items && catalog.items.video) || [];
    const sectionOrder = Array.isArray(catalog.videoSections) && catalog.videoSections.length > 0
      ? catalog.videoSections
      : ['video-9x16', 'video-16x9', 'video-1x1', 'lyrics-9x16', 'lyrics-16x9', 'lyrics-1x1'];
    const vUi = getVideoSecUi();
    const eUi = getExtraUi();
    const dLabels = DIVIDER_LABELS[currentLang] || DIVIDER_LABELS.en;

    const buckets = new Map();
    sectionOrder.forEach((id) => buckets.set(id, []));
    rawItems.forEach((it) => {
      const sid = getSectionIdForVideo(it);
      if (!buckets.has(sid)) buckets.set(sid, []);
      buckets.get(sid).push(it);
    });

    const quickLinks = [];
    sectionOrder.forEach((id) => {
      const arr = buckets.get(id) || [];
      if (arr.length > 0) {
        quickLinks.push({ label: (vUi.short && vUi.short[id]) || id, targetId: `sec-${id}`, count: arr.length });
      }
    });
    const quickBar = makeQuickJumpBar(quickLinks);
    if (quickBar) explorerGrid.appendChild(quickBar);

    sectionOrder.forEach((sid) => {
      const arr = buckets.get(sid) || [];
      if (arr.length === 0) return;
      const ratio = sid.endsWith('16x9') ? 'wide' : sid.endsWith('1x1') ? 'square' : 'portrait';
      const section = document.createElement('section');
      section.className = 'ratio-group';
      section.id = `sec-${sid}`;
      section.appendChild(makeSectionDivider(vUi[sid] || sid, getFormatIcon(ratio === 'wide' ? '16x9' : ratio === 'square' ? '1x1' : '9x16'), arr.length));
      renderGroupedSectionGrid(section, 'video', arr, { ratio, scopeKey: sid, showPlay: true });
      explorerGrid.appendChild(section);
    });

    const brandOwners = collectOwnersByKind(rawItems, 'brand');
    const artistOwners = collectOwnersByKind(rawItems, 'artist');
    const influencerOwners = collectOwnersByKind(rawItems, 'influencer');
    const bRow = createOwnerRow(dLabels.brands || 'Brands', brandOwners, 'brand', 'video', false);
    const aRow = createOwnerRow(eUi.artists || 'Artists', artistOwners, 'talent', 'video', true);
    const iRow = createOwnerRow(eUi.influencers || 'Influencers', influencerOwners, 'talent', 'video', true);
    if (bRow) explorerGrid.appendChild(bRow);
    if (aRow) explorerGrid.appendChild(aRow);
    if (iRow) explorerGrid.appendChild(iRow);

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderFotoCategory() {
    prepareExplorerView('foto', '/foto');
    const rawItems = (catalog.items && catalog.items.foto) || [];
    const dLabels = DIVIDER_LABELS[currentLang] || DIVIDER_LABELS.en;
    const eUi = getExtraUi();

    const modelOwners = collectOwnersByKind(rawItems, 'model');
    const brandOwners = collectOwnersByKind(rawItems, 'brand');
    const artistOwners = collectOwnersByKind(rawItems, 'artist');

    const quickLinks = [];
    if (modelOwners.length > 0) quickLinks.push({ label: dLabels.models || 'Models', targetId: 'sec-foto-models', count: modelOwners.length });
    if (brandOwners.length > 0) quickLinks.push({ label: dLabels.brands || 'Brands', targetId: 'sec-foto-brands', count: brandOwners.length });
    if (artistOwners.length > 0) quickLinks.push({ label: eUi.artists || 'Artists', targetId: 'sec-foto-artists', count: artistOwners.length });
    quickLinks.push({ label: eUi.photos || 'Photos', targetId: 'sec-foto-all', count: rawItems.length });
    const quickBar = makeQuickJumpBar(quickLinks);
    if (quickBar) explorerGrid.appendChild(quickBar);

    if (modelOwners.length > 0) {
      const mSec = document.createElement('section');
      mSec.className = 'ratio-group';
      mSec.id = 'sec-foto-models';
      mSec.appendChild(makeSectionDivider(dLabels.models || 'Models', ICON_PERSON, modelOwners.length));
      const mGrid = document.createElement('div');
      mGrid.className = 'brand-folders-grid';
      modelOwners.forEach(({ entity, items }, idx) => {
        mGrid.appendChild(createFolderCard({
          name: prettyEntityName(entity),
          logo: entity.avatar || null,
          items,
          hash: `foto/model/${encodeURIComponent(entity.id)}`,
          ratio: 'portrait',
          isPerson: true,
          wsodHref: `/model/${entity.slug}`,
          eager: idx < 8,
        }));
      });
      mSec.appendChild(mGrid);
      explorerGrid.appendChild(mSec);
    }

    if (brandOwners.length > 0) {
      const bSec = document.createElement('section');
      bSec.className = 'ratio-group';
      bSec.id = 'sec-foto-brands';
      bSec.appendChild(makeSectionDivider(dLabels.brands || 'Brands', ICON_FOLDER, brandOwners.length));
      const bGrid = document.createElement('div');
      bGrid.className = 'brand-folders-grid';
      brandOwners.forEach(({ entity, items }) => {
        bGrid.appendChild(createFolderCard({
          name: prettyEntityName(entity),
          logo: entity.logo || null,
          items,
          hash: `foto/brand/${encodeURIComponent(entity.id)}`,
          ratio: 'portrait',
          wsodHref: `/brand/${entity.slug}`,
        }));
      });
      bSec.appendChild(bGrid);
      explorerGrid.appendChild(bSec);
    }

    if (artistOwners.length > 0) {
      const aSec = document.createElement('section');
      aSec.className = 'ratio-group';
      aSec.id = 'sec-foto-artists';
      aSec.appendChild(makeSectionDivider(eUi.artists || 'Artists', ICON_PERSON, artistOwners.length));
      const aGrid = document.createElement('div');
      aGrid.className = 'brand-folders-grid';
      artistOwners.forEach(({ entity, items }) => {
        aGrid.appendChild(createFolderCard({
          name: prettyEntityName(entity),
          logo: entity.avatar || null,
          items,
          hash: `foto/talent/${encodeURIComponent(entity.id)}`,
          ratio: 'portrait',
          isPerson: true,
          wsodHref: `/artist/${entity.slug}`,
        }));
      });
      aSec.appendChild(aGrid);
      explorerGrid.appendChild(aSec);
    }

    individualsContainer = document.createElement('section');
    individualsContainer.className = 'explorer-grid';
    individualsContainer.id = 'sec-foto-all';
    explorerGrid.appendChild(individualsContainer);

    activeItems = sortItemsByRatio(rawItems);
    appendNextBatch();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderGraficaCategory() {
    prepareExplorerView('grafica', '/grafica');
    const rawItems = (catalog.items && catalog.items.grafica) || [];
    const sectionOrder = Array.isArray(catalog.graphicSections) && catalog.graphicSections.length > 0
      ? catalog.graphicSections
      : ['flyer', 'macheta', 'carte-vizita', 'certificat', 'poster', 'banner', 'meniu', 'ambalaj', 'eticheta', 'social-media', 'logo', 'coperta-single', 'coperta-album', 'coperta-ep', 'banner-concert', 'poster-eveniment', 'flyer-eveniment', 'promo-artist', 'visual-streaming', 'thumbnail-youtube', 'altul'];
    const gUi = getGraphicSecUi();
    const dLabels = DIVIDER_LABELS[currentLang] || DIVIDER_LABELS.en;

    const buckets = new Map();
    sectionOrder.forEach((k) => buckets.set(k, []));
    rawItems.forEach((it) => {
      const k = (it.gkind && buckets.has(it.gkind)) ? it.gkind : 'altul';
      buckets.get(k).push(it);
    });

    const quickLinks = [];
    sectionOrder.forEach((k) => {
      const arr = buckets.get(k) || [];
      if (arr.length > 0) {
        quickLinks.push({ label: gUi[k] || k, targetId: `sec-g-${k}`, count: arr.length });
      }
    });
    const quickBar = makeQuickJumpBar(quickLinks);
    if (quickBar) explorerGrid.appendChild(quickBar);

    sectionOrder.forEach((k) => {
      const arr = buckets.get(k) || [];
      if (arr.length === 0) return;
      const section = document.createElement('section');
      section.className = 'ratio-group';
      section.id = `sec-g-${k}`;
      section.appendChild(makeSectionDivider(gUi[k] || k, CAT_ICONS.grafica, arr.length));
      renderGroupedSectionGrid(section, 'grafica', arr, {
        ratio: 'wide',
        isContain: true,
        scopeKey: k,
        singleFolderTitle: k === 'logo' ? (gUi.allLogos || 'All Logos') : null,
      });
      explorerGrid.appendChild(section);
    });

    const brandOwners = collectOwnersByKind(rawItems, 'brand');
    const bRow = createOwnerRow(dLabels.brands || 'Brands', brandOwners, 'brand', 'grafica', false);
    if (bRow) explorerGrid.appendChild(bRow);

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderWebsiteCategory() {
    prepareExplorerView('website', '/website');
    const rawItems = (catalog.items && catalog.items.website) || [];
    const games = Array.isArray(catalog.games) ? catalog.games : [];
    const dLabels = DIVIDER_LABELS[currentLang] || DIVIDER_LABELS.en;
    const eUi = getExtraUi();

    const wSec = document.createElement('section');
    wSec.className = 'ratio-group';
    wSec.appendChild(makeSectionDivider(eUi.websites || 'Websites', CAT_ICONS.website, rawItems.length));
    const wGrid = document.createElement('div');
    wGrid.className = 'ratio-grid ratio-grid-landscape';
    rawItems.forEach((it, idx) => {
      wGrid.appendChild(createMediaTile(it, idx, rawItems, { forceRatio: 'wide', showWebsiteFooter: true, eager: idx < 9 }));
    });
    wSec.appendChild(wGrid);
    explorerGrid.appendChild(wSec);

    if (games.length > 0) {
      const gSec = document.createElement('section');
      gSec.className = 'ratio-group';
      gSec.appendChild(makeSectionDivider(eUi.games || 'Web & 3D Games', ICON_SPARK, games.length));
      const gGrid = document.createElement('div');
      gGrid.className = 'games-showcase-grid';
      games.forEach((game, idx) => {
        const card = document.createElement('article');
        card.className = 'game-card';
        const mediaWrap = document.createElement('div');
        mediaWrap.className = 'game-card-media';
        const img = document.createElement('img');
        setImgWithFallback(img, game.thumb || game.media, 640);
        img.alt = game.title;
        img.loading = 'lazy';
        img.decoding = 'async';
        mediaWrap.appendChild(img);
        mediaWrap.addEventListener('click', () => openLightbox(games, idx));
        card.appendChild(mediaWrap);

        const body = document.createElement('div');
        body.className = 'game-card-body';
        const left = document.createElement('div');
        left.className = 'game-card-head';
        if (game.logo) {
          const logo = document.createElement('img');
          logo.className = 'game-card-logo';
          setImgWithFallback(logo, game.logo, 128);
          logo.alt = '';
          left.appendChild(logo);
        }
        const text = document.createElement('div');
        text.className = 'game-card-text';
        const t = document.createElement('h3');
        t.className = 'game-card-title';
        t.textContent = game.title;
        const sub = document.createElement('p');
        sub.className = 'game-card-sub';
        const subMap = game.subtitle || {};
        sub.textContent = subMap[currentLang] || subMap.en || '';
        text.appendChild(t);
        text.appendChild(sub);
        left.appendChild(text);
        body.appendChild(left);

        if (game.liveUrl) {
          const play = document.createElement('a');
          play.className = 'game-play-btn';
          play.href = game.liveUrl;
          play.target = '_blank';
          play.rel = 'noopener noreferrer';
          play.innerHTML = `${ICON_GLOBE}<span>${eUi.playLive}</span>`;
          body.appendChild(play);
        }
        card.appendChild(body);
        gGrid.appendChild(card);
      });
      gSec.appendChild(gGrid);
      explorerGrid.appendChild(gSec);
    }

    const brandOwners = collectOwnersByKind(rawItems, 'brand');
    const bRow = createOwnerRow(dLabels.brands || 'Brands', brandOwners, 'brand', 'website', false);
    if (bRow) explorerGrid.appendChild(bRow);

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  const HH_COLLAB_UI = {
    ro: {
      kicker: 'WSOD.PROD × hustlehub.ro',
      title: 'Înscrie piesa la Studio HustleHub București',
      body: 'Înregistrezi sau finalizezi piesa la Studio HustleHub și câștigi o copertă gratuită + −25% reducere la primul videoclip WSOD.PROD.',
      ctaStudio: 'Intră pe hustlehub.ro ↗',
      ctaCase: 'Vezi studiul de caz website',
    },
    en: {
      kicker: 'WSOD.PROD × hustlehub.ro',
      title: 'Submit your track at Studio HustleHub Bucharest',
      body: 'Record or finish your song at Studio HustleHub to get a free cover artwork + 25% off your first WSOD.PROD music video.',
      ctaStudio: 'Open hustlehub.ro ↗',
      ctaCase: 'View website case study',
    },
    fr: {
      kicker: 'WSOD.PROD × hustlehub.ro',
      title: 'Inscris ton morceau chez Studio HustleHub Bucarest',
      body: 'Enregistre ou finalise ton titre chez Studio HustleHub et gagne une pochette gratuite + −25% sur ton premier clip WSOD.PROD.',
      ctaStudio: 'Ouvrir hustlehub.ro ↗',
      ctaCase: "Voir l'étude de cas site web",
    },
    ru: {
      kicker: 'WSOD.PROD × hustlehub.ro',
      title: 'Запиши трек в Studio HustleHub Бухарест',
      body: 'Запиши или доработай песню в Studio HustleHub — получи бесплатную обложку и скидку −25% на первый клип от WSOD.PROD.',
      ctaStudio: 'Открыть hustlehub.ro ↗',
      ctaCase: 'Кейс разработки сайта',
    },
  };

  function createHustleHubCollabBanner() {
    const ui = HH_COLLAB_UI[currentLang] || HH_COLLAB_UI.en;
    const section = document.createElement('section');
    section.className = 'hh-collab-banner';
    section.setAttribute('aria-label', ui.kicker);

    const logo = document.createElement('img');
    logo.className = 'hh-collab-logo';
    logo.src = 'https://pub-79b9d6994ff54d8cad3f35eefd5f2cf6.r2.dev/media/hustlehub/logo-hustlehub.png';
    logo.alt = 'Logo Studio HustleHub București';
    logo.width = 86;
    logo.height = 86;
    logo.loading = 'lazy';
    section.appendChild(logo);

    const kicker = document.createElement('p');
    kicker.className = 'hh-collab-kicker';
    kicker.textContent = ui.kicker;
    section.appendChild(kicker);

    const h3 = document.createElement('h3');
    h3.className = 'hh-collab-title';
    h3.textContent = ui.title;
    section.appendChild(h3);

    const p = document.createElement('p');
    p.className = 'hh-collab-body';
    p.textContent = ui.body;
    section.appendChild(p);

    const actions = document.createElement('div');
    actions.className = 'hh-collab-actions';

    const studioBtn = document.createElement('a');
    studioBtn.className = 'hh-collab-btn-primary';
    studioBtn.href = 'https://hustlehub.ro/';
    studioBtn.target = '_blank';
    studioBtn.rel = 'noopener noreferrer';
    studioBtn.textContent = ui.ctaStudio;

    const caseBtn = document.createElement('a');
    caseBtn.className = 'hh-collab-btn-secondary';
    caseBtn.href = buildWsodUrl(currentLang, '/website/hustlehub-ro');
    caseBtn.target = '_blank';
    caseBtn.rel = 'noopener noreferrer';
    caseBtn.textContent = ui.ctaCase;

    actions.appendChild(studioBtn);
    actions.appendChild(caseBtn);
    section.appendChild(actions);

    return section;
  }

  function renderAudioCategory() {
    prepareExplorerView('audio', '/audio');
    const rawItems = (catalog.items && catalog.items.audio) || [];
    individualsContainer = document.createElement('div');
    individualsContainer.className = 'explorer-grid';
    explorerGrid.appendChild(individualsContainer);
    renderAudioSection(rawItems);
    explorerGrid.appendChild(createHustleHubCollabBanner());
  }

  function renderMetaAdsCategory() {
    prepareExplorerView('meta-ads', '/meta-ads');
    const rawItems = (catalog.items && catalog.items['meta-ads']) || [];
    const eUi = getExtraUi();

    // Compact NDA banner matching wsod.cloud/meta-ads
    const nda = document.createElement('section');
    nda.className = 'meta-nda-card';
    const ndaTop = document.createElement('div');
    ndaTop.className = 'meta-nda-top';
    const ndaBadge = document.createElement('span');
    ndaBadge.className = 'meta-nda-badge';
    ndaBadge.textContent = '©';
    const ndaCopy = document.createElement('div');
    const ndaH = document.createElement('h2');
    ndaH.className = 'meta-nda-title';
    ndaH.textContent = eUi.ndaTitle;
    const ndaP = document.createElement('p');
    ndaP.className = 'meta-nda-text';
    ndaP.textContent = eUi.ndaText;
    ndaCopy.appendChild(ndaH);
    ndaCopy.appendChild(ndaP);
    ndaTop.appendChild(ndaBadge);
    ndaTop.appendChild(ndaCopy);
    nda.appendChild(ndaTop);

    const ndaActions = document.createElement('div');
    ndaActions.className = 'meta-nda-actions';
    const waBtn = document.createElement('a');
    waBtn.className = 'meta-cta-primary';
    waBtn.href = `https://api.whatsapp.com/send?phone=40727205689&text=${encodeURIComponent(WA_MESSAGES[currentLang] || WA_MESSAGES.en)}`;
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
    waBtn.textContent = eUi.ctaWa;
    const siteBtn = document.createElement('a');
    siteBtn.className = 'meta-cta-secondary';
    siteBtn.href = buildWsodUrl(currentLang, '/meta-ads');
    siteBtn.target = '_blank';
    siteBtn.rel = 'noopener noreferrer';
    siteBtn.textContent = eUi.openOnWsod;
    ndaActions.appendChild(waBtn);
    ndaActions.appendChild(siteBtn);
    nda.appendChild(ndaActions);
    explorerGrid.appendChild(nda);

    // 4 expandable service/method folders matching wsod.cloud/meta-ads
    const fSec = document.createElement('section');
    fSec.className = 'ratio-group';
    fSec.appendChild(makeSectionDivider(eUi.metaFoldersTitle, CAT_ICONS['meta-ads'], eUi.metaFolders.length));
    const fGrid = document.createElement('div');
    fGrid.className = 'meta-folders-grid';
    eUi.metaFolders.forEach((f) => {
      const det = document.createElement('details');
      det.className = 'meta-folder-card';
      const sum = document.createElement('summary');
      sum.className = 'meta-folder-summary';
      const top = document.createElement('div');
      top.className = 'meta-folder-top';
      const tag = document.createElement('span');
      tag.className = 'meta-folder-tag';
      tag.textContent = f.tag;
      const chev = document.createElement('span');
      chev.className = 'meta-folder-chev';
      chev.textContent = '▾';
      top.appendChild(tag);
      top.appendChild(chev);
      const h3 = document.createElement('h3');
      h3.textContent = f.title;
      const p = document.createElement('p');
      p.textContent = f.summary;
      sum.appendChild(top);
      sum.appendChild(h3);
      sum.appendChild(p);
      det.appendChild(sum);
      const body = document.createElement('div');
      body.className = 'meta-folder-body';
      const ul = document.createElement('ul');
      f.bullets.forEach((b) => {
        const li = document.createElement('li');
        li.textContent = b;
        ul.appendChild(li);
      });
      body.appendChild(ul);
      det.appendChild(body);
      fGrid.appendChild(det);
    });
    fSec.appendChild(fGrid);
    explorerGrid.appendChild(fSec);

    // Collapsible public visual creative samples (commercial/brand only)
    if (rawItems.length > 0) {
      const sDet = document.createElement('details');
      sDet.className = 'meta-samples-dropdown';
      sDet.open = true;
      const sSum = document.createElement('summary');
      sSum.className = 'meta-samples-summary';
      sSum.innerHTML = `<span>+ ${eUi.samplesLabel(rawItems.length)}</span><span>▾</span>`;
      sDet.appendChild(sSum);
      const sBody = document.createElement('div');
      sBody.className = 'meta-samples-body';
      const sorted = sortItemsByRatio(rawItems);
      const byRatio = { portrait: [], square: [], landscape: [] };
      sorted.forEach((it) => byRatio[getRatioBucket(it)].push(it));
      const dLabels = DIVIDER_LABELS[currentLang] || DIVIDER_LABELS.en;
      ['portrait', 'square', 'landscape'].forEach((b) => {
        if (byRatio[b].length === 0) return;
        const wrap = document.createElement('div');
        wrap.className = 'ratio-group';
        wrap.appendChild(makeSectionDivider(dLabels[b] || b, getFormatIcon(b === 'landscape' ? '16x9' : b === 'square' ? '1x1' : '9x16'), byRatio[b].length));
        const g = document.createElement('div');
        g.className = `ratio-grid ratio-grid-${b}`;
        byRatio[b].forEach((it, idx) => g.appendChild(createMediaTile(it, idx, byRatio[b], { showPlay: it.type === 'video' })));
        wrap.appendChild(g);
        sBody.appendChild(wrap);
      });
      sDet.appendChild(sBody);
      explorerGrid.appendChild(sDet);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openCategory(cat) {
    if (!catalog || !catalog.items) return;
    if (cat === 'video') return renderVideoCategory();
    if (cat === 'foto') return renderFotoCategory();
    if (cat === 'grafica') return renderGraficaCategory();
    if (cat === 'website') return renderWebsiteCategory();
    if (cat === 'audio') return renderAudioCategory();
    if (cat === 'meta-ads') return renderMetaAdsCategory();
  }

  function openSubCollection({ cat = null, kind, id, scope = null }) {
    if (!catalog || !catalog.items) return;
    let items = [];
    let meta = { name: '', logo: null, href: cat ? `/${cat}` : '', isPerson: false, isContain: cat === 'grafica', ratio: null };

    if (kind === 'folder') {
      const f = folderMap.get(id);
      if (f) {
        items = f.items;
        meta = { name: f.name, logo: f.logo, href: f.href || (cat ? `/${cat}` : ''), isPerson: false, isContain: f.isContain, ratio: f.ratio };
      } else {
        // Fallback after direct reload on a #cat/folder/<id> deep link
        const baseId = id.split('__')[0];
        const baseScope = id.includes('__') ? id.split('__')[1] : scope;
        const pool = cat ? (catalog.items[cat] || []) : Object.values(catalog.items).flat();
        items = pool.filter((it) => it.folder && it.folder.id === baseId && (!baseScope || getSectionIdForVideo(it) === baseScope || it.gkind === baseScope));
        if (items[0] && items[0].folder) {
          meta = { name: items[0].folder.name, logo: items[0].folder.logo || null, href: items[0].folder.href, isPerson: false, isContain: cat === 'grafica', ratio: null };
        }
      }
    } else {
      const pool = cat ? (catalog.items[cat] || []) : (() => {
        const seen = new Set();
        const all = [];
        Object.values(catalog.items).forEach((arr) => arr.forEach((it) => {
          if (!seen.has(it.id)) { seen.add(it.id); all.push(it); }
        }));
        return all;
      })();

      if (kind === 'brand') {
        items = pool.filter((it) => it.brandId === id);
        const b = brandLogoMap.get(id);
        if (b) meta = { name: prettyEntityName(b), logo: b.logo || null, href: b.visible === false ? (cat ? `/${cat}` : '') : `/brand/${b.slug}`, isPerson: false, isContain: cat === 'grafica' };
      } else if (kind === 'talent') {
        items = pool.filter((it) => it.talentId === id);
        const t = talentMap.get(id);
        if (t) meta = { name: prettyEntityName(t), logo: t.avatar || null, href: `/${t.kind === 'influencer' ? 'influencer' : 'artist'}/${t.slug}`, isPerson: true, isContain: cat === 'grafica' };
      } else if (kind === 'model') {
        items = pool.filter((it) => it.modelId === id);
        const m = modelMap.get(id);
        if (m) meta = { name: prettyEntityName(m), logo: m.avatar || null, href: `/model/${m.slug}`, isPerson: true, isContain: false };
      }

      if (scope) {
        if (cat === 'video') {
          items = items.filter((it) => getSectionIdForVideo(it) === scope);
        } else if (cat === 'grafica') {
          items = items.filter((it) => (it.gkind || 'altul') === scope);
        }
      }
    }

    prepareExplorerView(cat || 'brand', meta.href || (cat ? `/${cat}` : ''));
    if (cat === 'audio') {
      explorerGrid.appendChild(buildSubHeader({ ...meta, wsodHref: meta.href, count: items.length }));
      individualsContainer = document.createElement('div');
      individualsContainer.className = 'explorer-grid';
      explorerGrid.appendChild(individualsContainer);
      renderAudioSection(items);
      return;
    }

    explorerGrid.appendChild(buildSubHeader({ ...meta, wsodHref: meta.href, count: items.length }));

    if (items.length === 0) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const sorted = cat === 'website' ? items : sortItemsByRatio(items);
    const byRatio = { portrait: [], square: [], landscape: [] };
    sorted.forEach((it) => {
      if (meta.isContain) byRatio.landscape.push(it);
      else byRatio[getRatioBucket(it)].push(it);
    });

    const dLabels = DIVIDER_LABELS[currentLang] || DIVIDER_LABELS.en;
    ['portrait', 'square', 'landscape'].forEach((b) => {
      if (byRatio[b].length === 0) return;
      const sec = document.createElement('section');
      sec.className = 'ratio-group';
      if (!meta.isContain) {
        sec.appendChild(makeSectionDivider(dLabels[b] || b, getFormatIcon(b === 'landscape' ? '16x9' : b === 'square' ? '1x1' : '9x16'), byRatio[b].length));
      }
      const grid = document.createElement('div');
      grid.className = `ratio-grid ratio-grid-${b}`;
      byRatio[b].forEach((it, idx) => {
        grid.appendChild(createMediaTile(it, idx, byRatio[b], {
          forceRatio: meta.isContain ? 'wide' : null,
          isContain: meta.isContain,
          showWebsiteFooter: it.cat === 'website',
          eager: idx < 8,
        }));
      });
      sec.appendChild(grid);
      explorerGrid.appendChild(sec);
    });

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

  function createMediaTile(item, index, listRef = null, opts = {}) {
    const tile = document.createElement('div');
    tile.className = 'media-tile';
    const bucket = opts.forceRatio === 'wide' ? 'landscape' : opts.forceRatio === 'square' ? 'square' : opts.forceRatio === 'portrait' ? 'portrait' : getRatioBucket(item);
    if (bucket === 'landscape') {
      tile.classList.add('is-landscape');
    } else if (bucket === 'square') {
      tile.classList.add('is-square');
    }
    if (opts.isContain) {
      tile.classList.add('is-contain');
    }

    const img = document.createElement('img');
    setImgWithFallback(img, item.thumb || item.media, bucket === 'landscape' ? 640 : 384);
    img.alt = item.title || '';
    img.loading = opts.eager ? 'eager' : 'lazy';
    img.decoding = 'async';
    tile.appendChild(img);

    const isVideo = item.type === 'video' || (item.media && /\.(mp4|mov|webm)(\?|$)/i.test(item.media));
    const isAudio = item.cat === 'audio' || item.type === 'audio';

    if (item.badge) {
      const bEl = document.createElement('span');
      bEl.className = 'tile-badge';
      bEl.textContent = item.badge;
      tile.appendChild(bEl);
    }

    if (item.dur && isVideo) {
      const dEl = document.createElement('span');
      dEl.className = 'tile-duration';
      dEl.textContent = item.dur;
      tile.appendChild(dEl);
    }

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
        if (activeAudioEl && activeAudioEl !== audio) stopActiveAudio();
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
        if (activeAudioEl === audio) { activeAudioEl = null; activeAudioBtn = null; }
      });
      controls.appendChild(playBtn);
      tile.appendChild(controls);
    } else if (isVideo) {
      const badge = document.createElement('span');
      badge.className = 'tile-play-badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.innerHTML = ICON_PLAY;
      tile.appendChild(badge);
    }

    if (opts.showWebsiteFooter && item.liveUrl) {
      const eUi = getExtraUi();
      const globe = document.createElement('a');
      globe.className = 'tile-live-btn';
      globe.href = item.liveUrl;
      globe.target = '_blank';
      globe.rel = 'noopener noreferrer';
      globe.title = `${eUi.openSite}: ${getDisplayDomain(item.liveUrl)}`;
      globe.setAttribute('aria-label', globe.title);
      globe.innerHTML = ICON_GLOBE;
      globe.addEventListener('click', (e) => e.stopPropagation());
      tile.appendChild(globe);

      const domPill = document.createElement('span');
      domPill.className = 'tile-domain-pill';
      domPill.textContent = getDisplayDomain(item.liveUrl);
      tile.appendChild(domPill);
    }

    if (!isAudio) {
      if (!opts.showWebsiteFooter) {
        const brand = item.brandId ? brandLogoMap.get(item.brandId) : null;
        tile.appendChild(createCollabPill(brand));
      }
      tile.addEventListener('click', () => openLightbox(listRef || activeItems, index));
    }

    return tile;
  }

  function appendNextBatch() {
    if (activeRouteKey !== 'foto') return;
    if (renderedCount >= activeItems.length) return;
    const end = Math.min(renderedCount + 24, activeItems.length);
    for (let i = renderedCount; i < end; i++) {
      const item = activeItems[i];
      const bucket = getRatioBucket(item);
      const grid = getOrCreateRatioGrid(bucket);
      grid.appendChild(createMediaTile(item, i, activeItems));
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

    // 6.5 Live website / game link
    if (item.liveUrl) {
      const liveLink = document.createElement('a');
      liveLink.className = 'sign-chip sign-chip-action sign-chip-ai';
      liveLink.href = item.liveUrl;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.setAttribute('data-tip', getDisplayDomain(item.liveUrl));
      liveLink.setAttribute('aria-label', getDisplayDomain(item.liveUrl));
      liveLink.innerHTML = ICON_GLOBE;
      lbDescTray.appendChild(liveLink);
    }

    // Divider
    const sep = document.createElement('span');
    sep.className = 'sign-sep';
    sep.setAttribute('aria-hidden', 'true');
    lbDescTray.appendChild(sep);

    // 7. Fast Contact WhatsApp sign (pre-filled with project ref)
    const waLink = document.createElement('a');
    waLink.className = 'sign-chip sign-chip-action sign-chip-wa';
    const refUrl = buildWsodUrl(currentLang, item.href || (item.cat ? `/${item.cat}` : ''));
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

  function openLightbox(itemsOrIndex, maybeIndex = null) {
    const list = Array.isArray(itemsOrIndex) ? itemsOrIndex : lightboxItems;
    const index = Array.isArray(itemsOrIndex) ? maybeIndex : itemsOrIndex;
    if (!Array.isArray(list) || index < 0 || index >= list.length) return;
    lightboxItems = list;
    lightboxIndex = index;
    const item = list[index];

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
      img.alt = item.title || '';
      lightboxStage.appendChild(img);
      mediaImgEl = img;
    }

    if (lbExternal) {
      const route = item.href || (item.cat ? `/${item.cat}` : '');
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
    if (lightboxIndex < 0 || lightboxItems.length === 0) return;
    const next = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    openLightbox(lightboxItems, next);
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
      openCategory(raw);
      return;
    }
    const catSubMatch = raw.match(/^([a-z-]+)\/(folder|brand|talent|model)\/([^/]+)(?:\/([^/]+))?$/);
    if (catSubMatch && VALID_CATS.has(catSubMatch[1])) {
      openSubCollection({
        cat: catSubMatch[1],
        kind: catSubMatch[2],
        id: decodeURIComponent(catSubMatch[3]),
        scope: catSubMatch[4] ? decodeURIComponent(catSubMatch[4]) : null,
      });
      return;
    }
    const rootSubMatch = raw.match(/^(brand|talent|model)\/(.+)$/);
    if (rootSubMatch) {
      openSubCollection({
        cat: null,
        kind: rootSubMatch[1],
        id: decodeURIComponent(rootSubMatch[2]),
      });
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
    const subMatch = raw.match(/^([a-z-]+)\/(folder|brand|talent|model)\/.+$/);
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
