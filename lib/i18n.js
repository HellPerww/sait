import { cookies } from "next/headers";

export const LANG_COOKIE = "site_lang";
export const DEFAULT_LANGUAGE = "ru";
export const SUPPORTED_LANGUAGES = ["ru", "uk", "en"];

const dictionaries = {
  ru: {
    metaTitle: "BaduyClient",
    metaDescription: "Минималистичный storefront с авторизацией, личным кабинетом и on-site support.",
    languageLabel: "Язык",
    nav: {
      features: "Преимущества",
      pricing: "Тарифы",
      support: "Поддержка",
      faq: "FAQ",
      login: "Войти"
    },
    common: {
      siteEyebrow: "Private access",
      dashboardEyebrow: "Личный кабинет",
      logout: "Выйти",
      loggingOut: "Выход...",
      live: "online",
      supportLive: "live support",
      backHome: "На главную",
      openPricing: "Смотреть тарифы",
      supportCenter: "Центр поддержки",
      demoCredentials: "Демо-доступ для проверки",
      noLinkYet: "ссылка будет добавлена позже",
      contactAdmin: "Связаться с администратором",
      adminTitle: "Operator access"
    },
    home: {
      heroTitle: "BaduyClient",
      heroText:
        "Закрытый клиент с чистой минималистичной подачей, плавными glass-анимациями и аккуратной визуальной системой без лишнего шума.",
      heroPrimary: "Открыть тарифы",
      heroSecondary: "Уже купил? Войти",
      heroNote: "Лендинг, личный кабинет и встроенная поддержка уже собраны в одном проекте.",
      heroPanelTitle: "Secure delivery",
      heroPanelText: "приватная витрина",
      signals: [
        {
          label: "Визуал",
          value: "clean",
          text: "Минималистичный интерфейс с глубиной, а не пустой шаблон."
        },
        {
          label: "Ощущение",
          value: "premium",
          text: "Продукт выглядит как сервис, которому можно доверять."
        },
        {
          label: "Поддержка",
          value: "live",
          text: "Встроенный on-site support между клиентом и админом."
        },
        {
          label: "Деплой",
          value: "vercel",
          text: "Готово к Vercel и дальнейшему росту без смены стиля."
        }
      ],
      featuresTitle: "Минимализм, который продает, а не просто занимает экран.",
      featuresText:
        "Сайт выглядит как дорогой закрытый сервис: абстрактные SVG, мягкие стеклянные слои, ясная типографика и ничего лишнего.",
      features: [
        {
          title: "Visual clarity",
          text: "Чистая подача делает продукт серьезнее и убирает ощущение случайного шаблона."
        },
        {
          title: "Fast access",
          text: "У пользователя короткий путь от первого экрана до логина, покупки и поддержки."
        },
        {
          title: "Private cabinet",
          text: "После входа клиент сразу попадает в закрытую зону с доступом, версией и сообщениями."
        }
      ],
      showcaseTitle: "Иллюстрации и иконки встроены в подачу, а не для галочки.",
      showcaseText:
        "Визуальная система добавляет плотность, не ломая минимализм. Сайт ощущается цельным и собранным.",
      showcaseItems: [
        {
          title: "Hero-иллюстрация",
          text: "Сразу задает уровень продукта и визуально удерживает первый экран."
        },
        {
          title: "Иконки преимуществ",
          text: "Помогают быстро считывать смысл блоков и ускоряют восприятие."
        },
        {
          title: "Preview кабинета",
          text: "Показывает, что после покупки клиент получает закрытую рабочую зону."
        }
      ],
      pricingTitle: "Три тарифа с понятным выбором.",
      pricingText:
        "30 дней для быстрого входа, год как основной тариф по выгоде и lifetime для тех, кто хочет закрыть вопрос одним платежом.",
      pricingBadges: {
        "30-days": "Quick access",
        "1-year": "Best value",
        lifetime: "Full access"
      },
      pricingFeatured: "лучший выбор",
      planNames: {
        "30-days": "30 дней",
        "1-year": "1 год",
        lifetime: "Навсегда"
      },
      pricingDescriptions: {
        "30-days": "Для быстрого старта и короткого входа в продукт.",
        "1-year": "Самый сильный оффер по соотношению цены и срока доступа.",
        lifetime: "Для тех, кто хочет купить доступ один раз и надолго."
      },
      pricingFeatures: {
        "30-days": ["Быстрый старт", "Личный кабинет", "Базовая поддержка"],
        "1-year": ["Оптимальная цена", "Закрытый доступ", "Приоритетная поддержка"],
        lifetime: ["Постоянный доступ", "Один платеж", "Премиальный формат"]
      },
      pricingButton: "Купить",
      pricingMissingTitle: "Ссылки на покупку пока не добавлены",
      pricingMissingText: "Когда ты дашь ссылки, они автоматически появятся в карточках тарифов.",
      previewTitle: "После входа пользователь попадает в аккуратный закрытый кабинет.",
      previewText:
        "Там уже есть доступ, текущая версия, статус аккаунта и встроенная поддержка прямо на сайте.",
      previewCards: [
        {
          title: "Доступ и статус",
          text: "Карточка с тарифом, активностью аккаунта и текущей сборкой клиента."
        },
        {
          title: "Скачивание и апдейты",
          text: "Зона загрузки и короткие обновления без визуального перегруза."
        }
      ],
      previewRows: {
        plan: "Тариф",
        build: "Сборка",
        status: "Статус"
      },
      supportTitle: "Поддержка встроена прямо в сайт.",
      supportText:
        "Пользователь пишет админу в личном кабинете, а админ отвечает из скрытой консоли. Интерфейс уже готов под реальный realtime.",
      supportItems: [
        "чат между клиентом и админом",
        "скрытая админ-консоль без публичных ссылок",
        "подготовка под Supabase для прод-режима"
      ],
      faqTitle: "Частые вопросы перед запуском.",
      faqs: [
        {
          title: "Как выдавать доступ новым покупателям?",
          text: "Сейчас покупателей можно добавлять через AUTH_USERS_JSON. Позже можно подключить полноценную базу."
        },
        {
          title: "Работает ли поддержка на Vercel?",
          text: "Да. Интерфейс уже готов, а для стабильного realtime в проде я подготовил подключение через Supabase."
        },
        {
          title: "Можно ли потом добавить платежку?",
          text: "Да. Структура уже готова к интеграции платежей, авто-выдачи и нормальной админки."
        }
      ],
      ctaTitle: "Основа готова: бренд, логин, кабинет и support внутри сайта.",
      ctaText:
        "Остается только подставить реальные ссылки на покупку, загрузку клиента и при желании подключить Supabase.",
      ctaPrimary: "Перейти к тарифам",
      ctaSecondary: "Открыть логин",
      footer: "минималистичный storefront с авторизацией и встроенной поддержкой"
    },
    login: {
      title: "Вход в аккаунт",
      text: "Покупатель входит сюда после получения доступа и попадает в личный кабинет.",
      sideTitle: "Что внутри",
      sideRows: [
        { label: "Кабинет", value: "статус, версия, загрузка" },
        { label: "Поддержка", value: "чат с администратором" },
        { label: "Доступ", value: "по созданным логинам и паролям" }
      ],
      email: "Email",
      password: "Пароль",
      emailPlaceholder: "buyer@example.com",
      passwordPlaceholder: "Ваш пароль",
      submit: "Войти в кабинет",
      submitting: "Входим...",
      invalid: "Неверный логин или пароль.",
      unavailable: "Сервер временно недоступен. Попробуй еще раз.",
      malformed: "Некорректный запрос.",
      noAccess: "Нет доступа?",
      noAccessLink: "Открыть поддержку"
    },
    dashboard: {
      title: "Доступ активен",
      text: "Здесь пользователь видит свой план, версию клиента, статус аккаунта и on-site support.",
      rows: {
        user: "Пользователь",
        email: "Email",
        plan: "Тариф",
        expiresAt: "Срок"
      },
      downloadTitle: "Скачивание",
      downloadText: "Когда появится реальная ссылка на клиент, она будет доступна здесь.",
      downloadReady: "Скачать клиент",
      downloadMissing: "Ссылка скоро появится",
      supportButton: "Открыть поддержку",
      updatesTitle: "Последние обновления",
      updatesItems: [
        "Интерфейс клиента выведен в закрытую зону доступа.",
        "Личный кабинет уже подключен к защищенной cookie-сессии."
      ],
      nextTitle: "Следующий шаг",
      nextText:
        "Позже сюда можно добавить автоматическую выдачу ключей, платежи, историю покупок и полноценную админку пользователей.",
      navTitle: "Навигация",
      backToLanding: "Вернуться на лендинг",
      openSupport: "Открыть поддержку"
    },
    support: {
      title: "On-site support",
      text: "Клиент может писать прямо здесь, не уходя в сторонние мессенджеры.",
      emptyTitle: "Диалог еще не начат",
      emptyText: "Напиши первое сообщение, и оно появится у администратора в скрытой консоли.",
      composerPlaceholder: "Напиши сообщение администратору...",
      send: "Отправить",
      sending: "Отправка...",
      refresh: "Обновляется...",
      you: "Вы",
      admin: "Администратор",
      threadStatus: "Личный диалог",
      responseHint: "Если realtime не подключен, страница все равно будет подтягивать ответы через короткий авто-рефреш."
    },
    admin: {
      loginTitle: "Скрытый вход оператора",
      loginText: "Эта страница не связана с публичной навигацией. Для входа нужны логин, пароль и секретный ключ.",
      username: "Логин",
      password: "Пароль",
      secretKey: "Секретный ключ",
      submit: "Войти в консоль",
      submitting: "Входим...",
      invalid: "Неверные admin credentials.",
      consoleTitle: "Support console",
      consoleText: "Здесь видны все диалоги клиентов и ответы от оператора.",
      threads: "Диалоги",
      noThreads: "Пока нет диалогов от пользователей.",
      openThread: "Открыть диалог",
      replyPlaceholder: "Ответить пользователю...",
      replyButton: "Отправить ответ",
      selected: "Текущий диалог",
      statusOpen: "Открыт",
      secureNote: "Для максимальной защиты используй длинные ADMIN_PASSWORD и ADMIN_SECRET_KEY в Vercel."
    }
  },
  uk: {
    metaTitle: "BaduyClient",
    metaDescription: "Мінімалістичний storefront з авторизацією, кабінетом і on-site support.",
    languageLabel: "Мова",
    nav: {
      features: "Переваги",
      pricing: "Тарифи",
      support: "Підтримка",
      faq: "FAQ",
      login: "Увійти"
    },
    common: {
      siteEyebrow: "Private access",
      dashboardEyebrow: "Особистий кабінет",
      logout: "Вийти",
      loggingOut: "Вихід...",
      live: "online",
      supportLive: "live support",
      backHome: "На головну",
      openPricing: "Дивитися тарифи",
      supportCenter: "Центр підтримки",
      demoCredentials: "Демо-доступ для перевірки",
      noLinkYet: "посилання буде додано пізніше",
      contactAdmin: "Зв'язатися з адміністратором",
      adminTitle: "Operator access"
    },
    home: {
      heroTitle: "BaduyClient",
      heroText:
        "Закритий клієнт із чистою мінімалістичною подачею, плавними glass-анімаціями та акуратною візуальною системою без зайвого шуму.",
      heroPrimary: "Відкрити тарифи",
      heroSecondary: "Вже купив? Увійти",
      heroNote: "Лендінг, особистий кабінет і вбудована підтримка вже зібрані в одному проєкті.",
      heroPanelTitle: "Secure delivery",
      heroPanelText: "приватна вітрина",
      signals: [
        {
          label: "Візуал",
          value: "clean",
          text: "Мінімалістичний інтерфейс із глибиною, а не порожній шаблон."
        },
        {
          label: "Враження",
          value: "premium",
          text: "Продукт виглядає як сервіс, якому можна довіряти."
        },
        {
          label: "Підтримка",
          value: "live",
          text: "Вбудований on-site support між клієнтом і адміністратором."
        },
        {
          label: "Деплой",
          value: "vercel",
          text: "Готово до Vercel і подальшого росту без зміни стилю."
        }
      ],
      featuresTitle: "Мінімалізм, який продає, а не просто займає екран.",
      featuresText:
        "Сайт виглядає як дорогий закритий сервіс: абстрактні SVG, м'які скляні шари, ясна типографіка і нічого зайвого.",
      features: [
        {
          title: "Visual clarity",
          text: "Чиста подача робить продукт серйознішим і прибирає відчуття випадкового шаблону."
        },
        {
          title: "Fast access",
          text: "У користувача короткий шлях від першого екрана до логіна, покупки та підтримки."
        },
        {
          title: "Private cabinet",
          text: "Після входу клієнт одразу потрапляє в закриту зону з доступом, версією і повідомленнями."
        }
      ],
      showcaseTitle: "Ілюстрації та іконки вбудовані в подачу, а не для галочки.",
      showcaseText:
        "Візуальна система додає щільності, не ламаючи мінімалізм. Сайт виглядає цілісно і зібрано.",
      showcaseItems: [
        {
          title: "Hero-ілюстрація",
          text: "Одразу задає рівень продукту і візуально тримає перший екран."
        },
        {
          title: "Іконки переваг",
          text: "Допомагають швидко зчитувати сенс блоків і прискорюють сприйняття."
        },
        {
          title: "Preview кабінету",
          text: "Показує, що після покупки клієнт отримує закриту робочу зону."
        }
      ],
      pricingTitle: "Три тарифи з зрозумілим вибором.",
      pricingText:
        "30 днів для швидкого входу, рік як основний тариф за вигодою і lifetime для тих, хто хоче закрити питання одним платежем.",
      pricingBadges: {
        "30-days": "Quick access",
        "1-year": "Best value",
        lifetime: "Full access"
      },
      pricingFeatured: "кращий вибір",
      planNames: {
        "30-days": "30 днів",
        "1-year": "1 рік",
        lifetime: "Назавжди"
      },
      pricingDescriptions: {
        "30-days": "Для швидкого старту і короткого входу в продукт.",
        "1-year": "Найсильніша пропозиція за співвідношенням ціни і терміну доступу.",
        lifetime: "Для тих, хто хоче купити доступ один раз і надовго."
      },
      pricingFeatures: {
        "30-days": ["Швидкий старт", "Особистий кабінет", "Базова підтримка"],
        "1-year": ["Оптимальна ціна", "Закритий доступ", "Пріоритетна підтримка"],
        lifetime: ["Постійний доступ", "Один платіж", "Преміальний формат"]
      },
      pricingButton: "Купити",
      pricingMissingTitle: "Посилання на покупку поки не додані",
      pricingMissingText: "Коли ти даси посилання, вони автоматично з'являться в картках тарифів.",
      previewTitle: "Після входу користувач потрапляє в акуратний закритий кабінет.",
      previewText:
        "Там уже є доступ, поточна версія, статус акаунта і вбудована підтримка прямо на сайті.",
      previewCards: [
        {
          title: "Доступ і статус",
          text: "Картка з тарифом, активністю акаунта та поточною збіркою клієнта."
        },
        {
          title: "Завантаження і апдейти",
          text: "Зона завантаження і короткі оновлення без візуального перевантаження."
        }
      ],
      previewRows: {
        plan: "Тариф",
        build: "Збірка",
        status: "Статус"
      },
      supportTitle: "Підтримка вбудована прямо в сайт.",
      supportText:
        "Користувач пише адміну в особистому кабінеті, а адміністратор відповідає зі прихованої консолі. Інтерфейс уже готовий під реальний realtime.",
      supportItems: [
        "чат між клієнтом та адміністратором",
        "прихована адмін-консоль без публічних посилань",
        "підготовка під Supabase для прод-режиму"
      ],
      faqTitle: "Часті питання перед запуском.",
      faqs: [
        {
          title: "Як видавати доступ новим покупцям?",
          text: "Зараз покупців можна додавати через AUTH_USERS_JSON. Пізніше можна підключити повноцінну базу."
        },
        {
          title: "Чи працює підтримка на Vercel?",
          text: "Так. Інтерфейс уже готовий, а для стабільного realtime у проді я підготував підключення через Supabase."
        },
        {
          title: "Чи можна потім додати платіжку?",
          text: "Так. Структура вже готова до інтеграції платежів, авто-видачі та нормальною адмінки."
        }
      ],
      ctaTitle: "Основа готова: бренд, логін, кабінет і support всередині сайту.",
      ctaText:
        "Залишається тільки підставити реальні посилання на покупку, завантаження клієнта і за бажанням підключити Supabase.",
      ctaPrimary: "Перейти до тарифів",
      ctaSecondary: "Відкрити логін",
      footer: "мінімалістичний storefront з авторизацією і вбудованою підтримкою"
    },
    login: {
      title: "Вхід в акаунт",
      text: "Покупець входить сюди після отримання доступу і потрапляє в особистий кабінет.",
      sideTitle: "Що всередині",
      sideRows: [
        { label: "Кабінет", value: "статус, версія, завантаження" },
        { label: "Підтримка", value: "чат з адміністратором" },
        { label: "Доступ", value: "за створеними логінами і паролями" }
      ],
      email: "Email",
      password: "Пароль",
      emailPlaceholder: "buyer@example.com",
      passwordPlaceholder: "Ваш пароль",
      submit: "Увійти в кабінет",
      submitting: "Входимо...",
      invalid: "Невірний логін або пароль.",
      unavailable: "Сервер тимчасово недоступний. Спробуй ще раз.",
      malformed: "Некоректний запит.",
      noAccess: "Немає доступу?",
      noAccessLink: "Відкрити підтримку"
    },
    dashboard: {
      title: "Доступ активний",
      text: "Тут користувач бачить свій план, версію клієнта, статус акаунта і on-site support.",
      rows: {
        user: "Користувач",
        email: "Email",
        plan: "Тариф",
        expiresAt: "Термін"
      },
      downloadTitle: "Завантаження",
      downloadText: "Коли з'явиться реальне посилання на клієнт, воно буде доступне тут.",
      downloadReady: "Завантажити клієнт",
      downloadMissing: "Посилання скоро з'явиться",
      supportButton: "Відкрити підтримку",
      updatesTitle: "Останні оновлення",
      updatesItems: [
        "Інтерфейс клієнта винесений у закриту зону доступу.",
        "Особистий кабінет уже підключений до захищеної cookie-сесії."
      ],
      nextTitle: "Наступний крок",
      nextText:
        "Пізніше сюди можна додати автоматичну видачу ключів, платежі, історію покупок і повноцінну адмінку користувачів.",
      navTitle: "Навігація",
      backToLanding: "Повернутися на лендінг",
      openSupport: "Відкрити підтримку"
    },
    support: {
      title: "On-site support",
      text: "Клієнт може писати прямо тут, не йдучи в сторонні месенджери.",
      emptyTitle: "Діалог ще не почато",
      emptyText: "Напиши перше повідомлення, і воно з'явиться у адміністратора в прихованій консолі.",
      composerPlaceholder: "Напиши повідомлення адміністратору...",
      send: "Надіслати",
      sending: "Надсилання...",
      refresh: "Оновлюється...",
      you: "Ви",
      admin: "Адміністратор",
      threadStatus: "Особистий діалог",
      responseHint: "Якщо realtime ще не підключений, сторінка все одно буде підтягувати відповіді через короткий авто-рефреш."
    },
    admin: {
      loginTitle: "Прихований вхід оператора",
      loginText: "Ця сторінка не пов'язана з публічною навігацією. Для входу потрібні логін, пароль і секретний ключ.",
      username: "Логін",
      password: "Пароль",
      secretKey: "Секретний ключ",
      submit: "Увійти в консоль",
      submitting: "Входимо...",
      invalid: "Невірні admin credentials.",
      consoleTitle: "Support console",
      consoleText: "Тут видно всі діалоги клієнтів і відповіді від оператора.",
      threads: "Діалоги",
      noThreads: "Поки немає діалогів від користувачів.",
      openThread: "Відкрити діалог",
      replyPlaceholder: "Відповісти користувачу...",
      replyButton: "Надіслати відповідь",
      selected: "Поточний діалог",
      statusOpen: "Відкрито",
      secureNote: "Для максимальної безпеки використовуй довгі ADMIN_PASSWORD і ADMIN_SECRET_KEY у Vercel."
    }
  },
  en: {
    metaTitle: "BaduyClient",
    metaDescription: "Minimal storefront with auth, a private cabinet, and on-site support.",
    languageLabel: "Language",
    nav: {
      features: "Features",
      pricing: "Pricing",
      support: "Support",
      faq: "FAQ",
      login: "Login"
    },
    common: {
      siteEyebrow: "Private access",
      dashboardEyebrow: "Private cabinet",
      logout: "Log out",
      loggingOut: "Logging out...",
      live: "online",
      supportLive: "live support",
      backHome: "Home",
      openPricing: "View pricing",
      supportCenter: "Support center",
      demoCredentials: "Demo access for testing",
      noLinkYet: "link will be added later",
      contactAdmin: "Contact admin",
      adminTitle: "Operator access"
    },
    home: {
      heroTitle: "BaduyClient",
      heroText:
        "A private client experience with minimalist presentation, smooth glass motion, and a focused visual system without noisy decoration.",
      heroPrimary: "Open pricing",
      heroSecondary: "Already bought? Sign in",
      heroNote: "Landing page, private cabinet, and built-in support are already assembled in one project.",
      heroPanelTitle: "Secure delivery",
      heroPanelText: "private storefront",
      signals: [
        {
          label: "Visuals",
          value: "clean",
          text: "A minimal interface with depth instead of an empty template."
        },
        {
          label: "Feel",
          value: "premium",
          text: "The product looks like a service people can trust."
        },
        {
          label: "Support",
          value: "live",
          text: "Built-in on-site support between client and admin."
        },
        {
          label: "Deploy",
          value: "vercel",
          text: "Ready for Vercel and future growth without changing the style."
        }
      ],
      featuresTitle: "Minimalism that sells instead of just filling space.",
      featuresText:
        "The site feels like a premium private service: abstract SVG artwork, soft glass layers, clean typography, and no visual clutter.",
      features: [
        {
          title: "Visual clarity",
          text: "Clean presentation makes the product feel more serious and less like a random template."
        },
        {
          title: "Fast access",
          text: "The path from first screen to login, purchase, and support stays short and clear."
        },
        {
          title: "Private cabinet",
          text: "After sign-in, the client enters a private space with access, version details, and messages."
        }
      ],
      showcaseTitle: "Artwork and icons are part of the product story, not filler.",
      showcaseText:
        "The visual system adds density without breaking minimalism. The storefront feels cohesive and intentionally designed.",
      showcaseItems: [
        {
          title: "Hero artwork",
          text: "Sets the product tone immediately and gives the first screen visual weight."
        },
        {
          title: "Feature icons",
          text: "Help visitors scan meaning faster and understand the blocks at a glance."
        },
        {
          title: "Cabinet preview",
          text: "Shows that buyers get a private working area after purchase."
        }
      ],
      pricingTitle: "Three plans with a clear choice.",
      pricingText:
        "30 days for quick entry, one year as the strongest value plan, and lifetime for buyers who want to settle it in one payment.",
      pricingBadges: {
        "30-days": "Quick access",
        "1-year": "Best value",
        lifetime: "Full access"
      },
      pricingFeatured: "best choice",
      planNames: {
        "30-days": "30 days",
        "1-year": "1 year",
        lifetime: "Lifetime"
      },
      pricingDescriptions: {
        "30-days": "For a quick start and a shorter entry into the product.",
        "1-year": "The strongest offer by price-to-access ratio.",
        lifetime: "For buyers who want to pay once and keep access long term."
      },
      pricingFeatures: {
        "30-days": ["Quick start", "Private cabinet", "Basic support"],
        "1-year": ["Best value", "Private access", "Priority support"],
        lifetime: ["Permanent access", "One payment", "Premium format"]
      },
      pricingButton: "Buy",
      pricingMissingTitle: "Purchase links are not added yet",
      pricingMissingText: "Once you add them, they will appear in the pricing cards automatically.",
      previewTitle: "After login, users enter a clean private cabinet.",
      previewText:
        "It already includes access status, current version details, and built-in support directly on the site.",
      previewCards: [
        {
          title: "Access and status",
          text: "A focused card with plan, account activity, and current client build."
        },
        {
          title: "Downloads and updates",
          text: "A dedicated zone for downloads and short updates without visual overload."
        }
      ],
      previewRows: {
        plan: "Plan",
        build: "Build",
        status: "Status"
      },
      supportTitle: "Support is built directly into the site.",
      supportText:
        "Users message the admin inside the cabinet, and the admin replies from a hidden console. The interface is already prepared for real production realtime.",
      supportItems: [
        "chat between buyer and admin",
        "hidden admin console with no public links",
        "Supabase-ready production support mode"
      ],
      faqTitle: "Common questions before launch.",
      faqs: [
        {
          title: "How do I give access to new buyers?",
          text: "For now, buyers can be added through AUTH_USERS_JSON. A full database can be connected later."
        },
        {
          title: "Will support work on Vercel?",
          text: "Yes. The interface is ready, and I prepared Supabase integration for stable production realtime."
        },
        {
          title: "Can I add payments later?",
          text: "Yes. The structure is already ready for payments, auto-delivery, and a more complete admin system."
        }
      ],
      ctaTitle: "The core is ready: brand, login, cabinet, and built-in support.",
      ctaText:
        "You only need to add real purchase links, the client download link, and optionally connect Supabase.",
      ctaPrimary: "Go to pricing",
      ctaSecondary: "Open login",
      footer: "minimal storefront with auth and built-in support"
    },
    login: {
      title: "Account login",
      text: "Buyers sign in here after receiving access and land inside their private cabinet.",
      sideTitle: "What is inside",
      sideRows: [
        { label: "Cabinet", value: "status, version, download" },
        { label: "Support", value: "chat with the admin" },
        { label: "Access", value: "managed with created logins and passwords" }
      ],
      email: "Email",
      password: "Password",
      emailPlaceholder: "buyer@example.com",
      passwordPlaceholder: "Your password",
      submit: "Enter cabinet",
      submitting: "Signing in...",
      invalid: "Incorrect login or password.",
      unavailable: "Server is temporarily unavailable. Please try again.",
      malformed: "Invalid request.",
      noAccess: "No access?",
      noAccessLink: "Open support"
    },
    dashboard: {
      title: "Access is active",
      text: "Here users see their plan, client version, account status, and on-site support.",
      rows: {
        user: "User",
        email: "Email",
        plan: "Plan",
        expiresAt: "Term"
      },
      downloadTitle: "Download",
      downloadText: "Once the real client link is added, it will appear here.",
      downloadReady: "Download client",
      downloadMissing: "Link coming soon",
      supportButton: "Open support",
      updatesTitle: "Latest updates",
      updatesItems: [
        "The client interface is now delivered through a private access area.",
        "The cabinet is already protected by a signed cookie session."
      ],
      nextTitle: "Next step",
      nextText:
        "Later you can add automatic key delivery, payments, purchase history, and a full user admin area here.",
      navTitle: "Navigation",
      backToLanding: "Back to landing",
      openSupport: "Open support"
    },
    support: {
      title: "On-site support",
      text: "Clients can message right here without leaving for external messengers.",
      emptyTitle: "No conversation yet",
      emptyText: "Send the first message and it will appear for the admin inside the hidden console.",
      composerPlaceholder: "Write a message to the admin...",
      send: "Send",
      sending: "Sending...",
      refresh: "Refreshing...",
      you: "You",
      admin: "Admin",
      threadStatus: "Private conversation",
      responseHint: "If realtime is not connected yet, the page will still pull replies using short auto-refresh polling."
    },
    admin: {
      loginTitle: "Hidden operator access",
      loginText: "This page is not linked from the public navigation. Username, password, and a secret key are required.",
      username: "Username",
      password: "Password",
      secretKey: "Secret key",
      submit: "Enter console",
      submitting: "Entering...",
      invalid: "Invalid admin credentials.",
      consoleTitle: "Support console",
      consoleText: "This is where all client conversations and operator replies appear.",
      threads: "Threads",
      noThreads: "There are no user conversations yet.",
      openThread: "Open thread",
      replyPlaceholder: "Reply to the user...",
      replyButton: "Send reply",
      selected: "Current thread",
      statusOpen: "Open",
      secureNote: "For maximum safety, use long ADMIN_PASSWORD and ADMIN_SECRET_KEY values in Vercel."
    }
  }
};

export function resolveLanguage(value) {
  if (SUPPORTED_LANGUAGES.includes(value)) {
    return value;
  }

  return DEFAULT_LANGUAGE;
}

export async function getCurrentLanguage() {
  const cookieStore = await cookies();
  return resolveLanguage(cookieStore.get(LANG_COOKIE)?.value);
}

export function getDictionary(language) {
  return dictionaries[resolveLanguage(language)];
}

export async function getLocalizedData() {
  const language = await getCurrentLanguage();
  return {
    language,
    dictionary: getDictionary(language)
  };
}
