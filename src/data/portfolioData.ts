import type { Language, PortfolioCopy } from '../types/portfolio'

export const SOCIAL_LINKS = {
  github: 'https://github.com/IncridableAcuman',
  linkedin: 'https://www.linkedin.com/in/izzatbek-abdusharipov/',
  email: 'izzatbek.abdusharipov@gmail.com',
  telegram: 'https://t.me/IncridableAcuman',
} as const

export const PORTFOLIO_COPY: Record<Language, PortfolioCopy> = {
  uz: {
    nav: {
      home: 'Bosh sahifa',
      services: 'Xizmatlar',
      projects: 'Loyihalar',
      mentoring: 'IT Mentoring',
      about: 'Tajriba',
      cta: "Bog'lanish",
    },
    hero: {
      eyebrow: 'SALOM, MENING ISMIM',
      firstName: 'Izzatbek',
      lastName: 'Abdusharipov',
      role: 'FULL-STACK DASTURCHI & IT MENTOR',
      tagline:
        'Java, Spring Boot, React va TypeScript yordamida ishonchli tizimlar quraman hamda yangi avlod dasturchilarini real loyihalar orqali yetishtiraman.',
      primaryCta: 'Loyihalarni ko‘rish',
      secondaryCta: 'Mentorlikka yozilish',
      scrollHint: 'Pastga aylantiring',
    },
    services: {
      number: '01.',
      title: 'Xizmatlar',
      watermark: 'Xizmatlar',
      viewAll: 'BARCHA YO‘NALISHLAR',
      items: [
        {
          id: 'backend-arch',
          icon: 'server',
          title: 'Backend & API Arxitektura',
          description:
            'Java va Spring Boot ekotizimida yuqori yuklamaga chidamli REST API, JWT xavfsizlik, Redis kesh va mikroservis tizimlarini loyihalayman.',
          highlights: ['Spring Boot & Security', 'PostgreSQL & Redis', 'RabbitMQ & Docker'],
          featured: true,
        },
        {
          id: 'fullstack-web',
          icon: 'layers',
          title: 'Full-Stack Web Ilovalar',
          description:
            'React, TypeScript va Tailwind CSS bilan tezkor, zamonaviy interfeyslar hamda to‘liq backend integratsiyasiga ega web mahsulotlar yarataman.',
          highlights: ['React & TypeScript', 'Tailwind & UI Design', 'End-to-End Integration'],
        },
        {
          id: 'it-mentoring',
          icon: 'graduation',
          title: 'IT Mentoring & Code Review',
          description:
            'Boshlang‘ich va Junior dasturchilar uchun tizimli yo‘l xaritasi, real kod tahlili, Clean Code tamoyillari va texnik suhbatlarga tayyorlov.',
          highlights: ['1-on-1 Yo‘l xaritasi', 'Jonli Code Review', 'Texnik intervyu'],
        },
      ],
      stats: [
        { id: 'repos', icon: 'code', value: '20+', label: 'GitHub Loyihalar' },
        { id: 'mentees', icon: 'users', value: '120+', label: 'Mentorlik Shogirdlari' },
        { id: 'stack', icon: 'terminal', value: '12+', label: 'Asosiy Texnologiyalar' },
        { id: 'reviews', icon: 'briefcase', value: '300+', label: 'Code Review & Sessiya' },
      ],
    },
    projects: {
      number: '02.',
      title: 'Loyihalar',
      watermark: 'Loyihalar',
      viewGithub: 'GITHUB PROFIL',
      filters: [
        { key: 'all', label: 'Barchasi' },
        { key: 'backend', label: 'Backend' },
        { key: 'fullstack', label: 'Full-Stack' },
        { key: 'frontend', label: 'Frontend' },
      ],
      inspectLabel: 'Batafsil ko‘rish',
      repoButton: 'GitHub’da ochish',
      architectureHeading: 'Arxitektura va asosiy imkoniyatlar',
      stackHeading: 'Ishlatilgan texnologiyalar',
      items: [
        {
          id: 'jwt-authentication',
          repoName: 'jwt-authentication',
          title: 'JWT Authentication & Security Core',
          category: 'backend',
          categoryLabel: 'Backend Security',
          image: '/images/project-security.jpg',
          summary:
            'Spring Boot va Spring Security asosida qurilgan token-ga asoslangan xavfsiz autentifikatsiya hamda rollarga ajratilgan kirish nazorati tizimi.',
          architecture: [
            'Stateless JWT Access va Refresh tokenlar aylanish mexanizmi',
            'Role-Based Access Control (RBAC) va maxsus Security Filter zanjiri',
            'PostgreSQL bilan integratsiyalangan foydalanuvchi va sessiya boshqaruvi',
          ],
          stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL'],
          githubUrl: 'https://github.com/IncridableAcuman/jwt-authentication',
          starsLabel: 'Security Core',
        },
        {
          id: 'e-store',
          repoName: 'e-store',
          title: 'E-Store Full-Stack Commerce',
          category: 'fullstack',
          categoryLabel: 'Full-Stack E-Commerce',
          image: '/images/project-commerce.jpg',
          summary:
            'Mahsulot katalogi, savatcha, buyurtmalarni qayta ishlash va xavfsiz REST API’larga ega to‘liq elektron tijorat platformasi.',
          architecture: [
            'Katalog, filtratsiya va buyurtma holatini kuzatish uchun toza REST API',
            'Tranzaksion savatcha va ombor qoldig‘ini sinxronlash mantiqi',
            'Admin boshqaruv paneli uchun statistik ko‘rsatkichlar va CRUD oqimi',
          ],
          stack: ['Spring Boot', 'PostgreSQL', 'React', 'REST API', 'Docker'],
          githubUrl: 'https://github.com/IncridableAcuman/e-store',
          starsLabel: 'E-Commerce',
        },
        {
          id: 'codeblog',
          repoName: 'codeblog',
          title: 'CodeBlog Publishing Platform',
          category: 'fullstack',
          categoryLabel: 'Full-Stack Platform',
          image: '/images/project-mentoring.jpg',
          summary:
            'Dasturchilar uchun maqola chop etish, izohlar yozish, kategoriyalar bo‘yicha saralash va mualliflik boshqaruviga ega zamonaviy blog platformasi.',
          architecture: [
            'Markdown va texnik maqolalar uchun qulay kontent boshqaruv API',
            'Foydalanuvchi autentifikatsiyasi, izohlar daraxti va teglar tizimi',
            'Tezkor qidiruv va moslashuvchan dark/light o‘qish tajribasi',
          ],
          stack: ['Java', 'Spring Boot', 'React', 'Tailwind CSS', 'PostgreSQL'],
          githubUrl: 'https://github.com/IncridableAcuman/codeblog',
          starsLabel: 'Community App',
        },
        {
          id: 'user-management',
          repoName: 'user-management',
          title: 'User Management & Admin Portal',
          category: 'fullstack',
          categoryLabel: 'Enterprise Portal',
          image: '/images/project-security.jpg',
          summary:
            'Java Spring Boot va React + shadcn/ui yordamida yaratilgan zamonaviy foydalanuvchilar, rollar va ruxsatlarni boshqarish tizimi.',
          architecture: [
            'JWT orqali himoyalangan ko‘p darajali foydalanuvchi profillari',
            'React va Tailwind CSS + shadcn/ui asosidagi modulli jadval va formalar',
            'Toza DTO mapping va validatsiya qatlamlari bilan xavfsiz backend',
          ],
          stack: ['Spring Boot', 'React', 'TypeScript', 'Tailwind CSS', 'JWT'],
          githubUrl: 'https://github.com/IncridableAcuman/user-management',
          starsLabel: 'Admin UI',
        },
        {
          id: 'triptour',
          repoName: 'TripTour',
          title: 'TripTour Travel Booking UI',
          category: 'frontend',
          categoryLabel: 'Frontend Experience',
          image: '/images/project-commerce.jpg',
          summary:
            'Sayohat yo‘nalishlarini qidirish, turlarni solishtirish va bron qilish uchun React hamda TypeScript’da yozilgan zamonaviy web ilova.',
          architecture: [
            'Komponentga yo‘naltirilgan TypeScript arxitekturasi va qat’iy tiplash',
            'Qulay filtratsiya, interaktiv marshrut kartalari va mobil moslashuv',
            'Yuqori samaradorlik uchun optimallashtirilgan UI holat boshqaruvi',
          ],
          stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
          githubUrl: 'https://github.com/IncridableAcuman',
          starsLabel: 'Travel UI',
        },
        {
          id: 'event-driven-cache',
          repoName: 'IncridableAcuman',
          title: 'High-Speed API & Redis Pipeline',
          category: 'backend',
          categoryLabel: 'Backend Performance',
          image: '/images/project-mentoring.jpg',
          summary:
            'Redis keshlash, RabbitMQ xabar navbatlari va Docker konteynerizatsiyasi yordamida yuqori tezlikdagi asinxron backend arxitekturasi.',
          architecture: [
            'Tez-tez so‘raladigan ma’lumotlar uchun Redis cache-aside strategiyasi',
            'Og‘ir vazifalarni RabbitMQ orqali asinxron workerlarga uzatish',
            'Docker Compose bilan bir buyruqda ishga tushuvchi ishlab chiqish muhiti',
          ],
          stack: ['Java', 'Redis', 'RabbitMQ', 'Docker', 'MongoDB'],
          githubUrl: 'https://github.com/IncridableAcuman',
          starsLabel: 'Architecture',
        },
      ],
    },
    mentoring: {
      number: '03.',
      title: 'IT Mentoring',
      watermark: 'Mentoring',
      subtitle:
        'Nazariyadan amaliy production loyihalargacha: shogirdlarim bilan toza kod yozish, arxitektura fikrlash va bozor talabiga mos portfel yaratish ustida ishlaymiz.',
      applyCta: 'Mentoring uchun bog‘lanish',
      topicsHeading: 'O‘quv dasturi modullari',
      outcomeHeading: 'Kutiladigan natija',
      tracks: [
        {
          id: 'java-backend',
          badge: 'Eng mashhur yo‘nalish',
          title: 'Java & Spring Boot Backend Mastery',
          duration: '12 hafta • Amaliy',
          level: 'Beginner → Junior+',
          description:
            'Java Core va OOP asoslaridan boshlab, Spring Boot, PostgreSQL, Spring Security (JWT) va Docker’da production darajadagi API yaratishgacha.',
          topics: [
            'Java Core, Collections, Stream API & Clean OOP tamoyillari',
            'Spring Boot, Spring Data JPA, Hibernate va PostgreSQL optimizatsiya',
            'Spring Security, JWT Auth, Validation va Global Exception Handling',
            'Redis kesh, RabbitMQ, Docker asoslari va GitHub’da jamoaviy ish',
          ],
          outcome:
            'GitHub’da 3 ta real backend loyiha, texnik suhbatga tayyor bilim va toza kod yozish ko‘nikmasi.',
        },
        {
          id: 'fullstack-react',
          badge: 'Zamonaviy Web',
          title: 'React, TypeScript & Full-Stack Integratsiya',
          duration: '10 hafta • Loyihaviy',
          level: 'Frontend / Full-Stack',
          description:
            'TypeScript bilan xavfsiz frontend arxitektura, Tailwind CSS dizayn tizimlari va Spring Boot / REST API backendlar bilan professional integratsiya.',
          topics: [
            'React Hooks, Custom Hooks, State boshqaruvi va Performance',
            'TypeScript qat’iy tiplash va kengaytiriladigan komponent arxitekturasi',
            'Tailwind CSS bilan zamonaviy Dark/Light UI va responsive dizayn',
            'Backend API bilan ishlash, Auth flow, Error handling va Deploy',
          ],
          outcome:
            'Production-ready Full-Stack portfolio loyiha va Senior reviewer talabiga javob beruvchi UI kod bazasi.',
        },
        {
          id: 'interview-review',
          badge: 'Karyera tezlatkich',
          title: 'Code Review & Texnik Suhbatga Tayyorlov',
          duration: '4 hafta • Intensiv',
          level: 'Junior → Middle',
          description:
            'Ishga kirish arafasidagi dasturchilar uchun CV/LinkedIn/GitHub tahlili, mock intervyular va real tizim dizayni bo‘yicha shaxsiy sessiyalar.',
          topics: [
            'GitHub profili va real loyihalar README/arxitekturasini professional darajaga chiqarish',
            'SQL so‘rovlar, ma’lumotlar bazasi indekslari va tizim dizayni savol-javobi',
            'Live Coding & Java/React bo‘yicha real texnik intervyu simulyatsiyasi',
            'LinkedIn tarmog‘ini kuchaytirish va texnik rezyume tuzish',
          ],
          outcome:
            'O‘ziga ishonchli texnik nutq, optimallashtirilgan rezyume va ish beruvchilar e’tiborini tortadigan profil.',
        },
      ],
    },
    about: {
      number: '04.',
      title: 'Tajriba & Stack',
      watermark: 'Tajriba',
      introTitle: 'Muhandislik intizomi va mentorlik ishtiyoqi bir nuqtada.',
      introBody:
        'Men Toshkent shahrida faoliyat yurituvchi Full-Stack dasturchi va IT Mentorman. Asosiy e’tiborimni Java va Spring Boot ekotizimida ishonchli backend xizmatlar yaratishga hamda React va TypeScript orqali estetik, tezkor foydalanuvchi interfeyslari qurishga qarataman. Shuningdek, TATU (TUIT) da Telekommunikatsiya muhandisligi yo‘nalishida tahsil olib, UZINFOCOM kabi yirik tashkilotda real amaliyot tajribasini to‘plaganman.',
      mottoLabel: 'MUHANDISLIK SHIORIM',
      motto: '“Toza kod yoz. Real muammolarni yech. Tez va sifatli topshir.”',
      timelineHeading: 'Karyera va Ta’lim Yo‘li',
      stackHeading: 'Texnologik Arsenal',
      timeline: [
        {
          id: 'mentor-role',
          period: '2024 — Hozir',
          role: 'IT Mentor & Full-Stack Dasturchi',
          organization: 'Mustaqil Mentorlik & Open-Source',
          location: 'Toshkent, O‘zbekiston',
          description:
            'Java Backend va Full-Stack React/TypeScript yo‘nalishlarida yuzlab code review va amaliy sessiyalar o‘tkazish, shogirdlarni real loyihalar va texnik intervyularga tayyorlash.',
          tags: ['Mentoring', 'Java & Spring', 'React & TS', 'Clean Code'],
          type: 'mentor',
        },
        {
          id: 'uzinfocom',
          period: 'Amaliyot',
          role: 'Java Backend Engineer Intern',
          organization: 'MChJ "Single integrator - UZINFOCOM"',
          location: 'Toshkent, O‘zbekiston',
          description:
            'Korporativ backend modullarini ishlab chiqish, REST API integratsiyalari, ma’lumotlar bazasi bilan xavfsiz ishlash oqimlarini joriy etish.',
          tags: ['Java', 'Spring Boot', 'REST API', 'PostgreSQL'],
          type: 'work',
        },
        {
          id: 'tuit',
          period: '2022 — 2026',
          role: 'Bakalavr — Telekommunikatsiya muhandisligi',
          organization: 'Toshkent Axborot Texnologiyalari Universiteti (TATU)',
          location: 'O‘zbekiston',
          description:
            'Kompyuter tarmoqlari, algoritmlar, ma’lumotlar bazasi tizimlari va dasturiy injiniring bo‘yicha fundamental texnik bilimlar.',
          tags: ['TATU / TUIT', 'Tarmoqlar', 'Algoritmlar', 'Software Engineering'],
          type: 'education',
        },
      ],
      techGroups: [
        {
          category: 'Backend & Security',
          items: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'REST API', 'Hibernate / JPA'],
        },
        {
          category: 'Frontend & UI',
          items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'shadcn/ui', 'HTML5 / CSS3'],
        },
        {
          category: 'Data, Cache & DevOps',
          items: ['PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ', 'Docker', 'Git / GitHub'],
        },
      ],
    },
    contact: {
      number: '05.',
      title: 'Aloqa',
      watermark: 'Aloqa',
      heading: 'Keling, keyingi kuchli loyihangizni birga quramiz.',
      description:
        'Full-Stack / Backend dasturlash, tizim arxitekturasi yoki IT Mentorlik bo‘yicha hamkorlik uchun menga yozing. Odatda 24 soat ichida javob beraman.',
      directChannels: 'To‘g‘ridan-to‘g‘ri kanallar',
      locationLabel: 'Manzil',
      locationValue: 'Toshkent, O‘zbekiston',
      form: {
        nameLabel: 'Ismingiz',
        namePlaceholder: 'Masalan, Sardorbek',
        contactLabel: 'Email yoki Telegram',
        contactPlaceholder: '@username yoki email@domain.com',
        topicLabel: 'Murojaat yo‘nalishi',
        topics: ['Backend / Full-Stack Loyiha', 'IT Mentoring', 'Code Review / Konsultatsiya', 'Ish taklifi'],
        messageLabel: 'Xabaringiz',
        messagePlaceholder: 'Loyiha g‘oyangiz yoki mentoring maqsadingiz haqida qisqacha yozing...',
        submitLabel: 'Xabarni yuborish',
        successTitle: 'Xabaringiz tayyorlandi!',
        successBody:
          'Rahmat! Murojaatingiz qabul qilindi. Tezroq bog‘lanish uchun LinkedIn yoki GitHub orqali ham yozishingiz mumkin.',
        resetLabel: 'Yana xabar yuborish',
      },
    },
    footer: {
      rights: 'Izzatbek Abdusharipov. Barcha huquqlar himoyalangan.',
      builtWith: 'React, TypeScript va Tailwind CSS bilan yaratildi.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      projects: 'Projects',
      mentoring: 'Mentoring',
      about: 'Experience',
      cta: "Let's Talk",
    },
    hero: {
      eyebrow: 'HELLO, MY NAME IS',
      firstName: 'Izzatbek',
      lastName: 'Abdusharipov',
      role: 'FULL-STACK ENGINEER & IT MENTOR',
      tagline:
        'I architect resilient backend systems with Java & Spring Boot, craft crisp interfaces in React & TypeScript, and mentor aspiring engineers through real-world projects.',
      primaryCta: 'Explore Projects',
      secondaryCta: 'Join Mentorship',
      scrollHint: 'Scroll down',
    },
    services: {
      number: '01.',
      title: 'Services',
      watermark: 'Services',
      viewAll: 'ALL CAPABILITIES',
      items: [
        {
          id: 'backend-arch',
          icon: 'server',
          title: 'Backend & API Architecture',
          description:
            'Designing high-throughput REST APIs, JWT security layers, Redis caching, and event-driven services in Java & Spring Boot.',
          highlights: ['Spring Boot & Security', 'PostgreSQL & Redis', 'RabbitMQ & Docker'],
          featured: true,
        },
        {
          id: 'fullstack-web',
          icon: 'layers',
          title: 'Full-Stack Web Products',
          description:
            'Building fast, responsive React & TypeScript applications paired with Tailwind CSS and rock-solid backend integrations.',
          highlights: ['React & TypeScript', 'Tailwind & UI Systems', 'End-to-End Delivery'],
        },
        {
          id: 'it-mentoring',
          icon: 'graduation',
          title: 'IT Mentoring & Code Review',
          description:
            'Structured roadmaps for aspiring developers covering Clean Code, production Git workflows, real project reviews, and interview prep.',
          highlights: ['1-on-1 Roadmaps', 'Live Code Reviews', 'Tech Interview Prep'],
        },
      ],
      stats: [
        { id: 'repos', icon: 'code', value: '20+', label: 'GitHub Projects' },
        { id: 'mentees', icon: 'users', value: '120+', label: 'Students Mentored' },
        { id: 'stack', icon: 'terminal', value: '12+', label: 'Core Technologies' },
        { id: 'reviews', icon: 'briefcase', value: '300+', label: 'Code Reviews' },
      ],
    },
    projects: {
      number: '02.',
      title: 'Projects',
      watermark: 'Projects',
      viewGithub: 'GITHUB PROFILE',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'backend', label: 'Backend' },
        { key: 'fullstack', label: 'Full-Stack' },
        { key: 'frontend', label: 'Frontend' },
      ],
      inspectLabel: 'View Case Study',
      repoButton: 'Open on GitHub',
      architectureHeading: 'Architecture & Key Highlights',
      stackHeading: 'Tech Stack',
      items: [
        {
          id: 'jwt-authentication',
          repoName: 'jwt-authentication',
          title: 'JWT Authentication & Security Core',
          category: 'backend',
          categoryLabel: 'Backend Security',
          image: '/images/project-security.jpg',
          summary:
            'Production-grade stateless authentication and role-based access control platform built with Spring Boot, Spring Security, and PostgreSQL.',
          architecture: [
            'Stateless JWT access and refresh token lifecycle management',
            'Role-Based Access Control (RBAC) with custom security filter chains',
            'PostgreSQL persistence for user credentials, roles, and audit trails',
          ],
          stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL'],
          githubUrl: 'https://github.com/IncridableAcuman/jwt-authentication',
          starsLabel: 'Security Core',
        },
        {
          id: 'e-store',
          repoName: 'e-store',
          title: 'E-Store Full-Stack Commerce',
          category: 'fullstack',
          categoryLabel: 'Full-Stack E-Commerce',
          image: '/images/project-commerce.jpg',
          summary:
            'Complete e-commerce platform featuring product catalog management, shopping cart workflows, order processing, and secure REST APIs.',
          architecture: [
            'Clean RESTful endpoints for catalog filtering, cart state, and checkout',
            'Transactional order processing and inventory consistency checks',
            'Structured admin management and sales metric endpoints',
          ],
          stack: ['Spring Boot', 'PostgreSQL', 'React', 'REST API', 'Docker'],
          githubUrl: 'https://github.com/IncridableAcuman/e-store',
          starsLabel: 'E-Commerce',
        },
        {
          id: 'codeblog',
          repoName: 'codeblog',
          title: 'CodeBlog Publishing Platform',
          category: 'fullstack',
          categoryLabel: 'Full-Stack Platform',
          image: '/images/project-mentoring.jpg',
          summary:
            'Modern developer blogging platform with article publishing, nested commenting, category management, and user authentication.',
          architecture: [
            'Rich article CRUD workflow with category and tag organization',
            'Authenticated commenting system and author profile management',
            'Clean React reading interface with fast search and responsive layout',
          ],
          stack: ['Java', 'Spring Boot', 'React', 'Tailwind CSS', 'PostgreSQL'],
          githubUrl: 'https://github.com/IncridableAcuman/codeblog',
          starsLabel: 'Community App',
        },
        {
          id: 'user-management',
          repoName: 'user-management',
          title: 'User Management & Admin Portal',
          category: 'fullstack',
          categoryLabel: 'Enterprise Portal',
          image: '/images/project-security.jpg',
          summary:
            'Modern identity and access administration portal developed using Java Spring Boot, React, Tailwind CSS, shadcn/ui, and JWT.',
          architecture: [
            'Protected multi-role administration flows backed by JWT',
            'Modular React + shadcn/ui data tables, filters, and form validation',
            'Layered Spring Boot service architecture with clean DTO mapping',
          ],
          stack: ['Spring Boot', 'React', 'TypeScript', 'Tailwind CSS', 'JWT'],
          githubUrl: 'https://github.com/IncridableAcuman/user-management',
          starsLabel: 'Admin UI',
        },
        {
          id: 'triptour',
          repoName: 'TripTour',
          title: 'TripTour Travel Booking UI',
          category: 'frontend',
          categoryLabel: 'Frontend Experience',
          image: '/images/project-commerce.jpg',
          summary:
            'Modern travel and tour discovery web application built with React and TypeScript for seamless destination browsing and booking.',
          architecture: [
            'Strongly typed React component architecture in TypeScript',
            'Interactive destination filtering and responsive itinerary cards',
            'Smooth user flow optimized for desktop and mobile viewports',
          ],
          stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
          githubUrl: 'https://github.com/IncridableAcuman',
          starsLabel: 'Travel UI',
        },
        {
          id: 'event-driven-cache',
          repoName: 'IncridableAcuman',
          title: 'High-Speed API & Redis Pipeline',
          category: 'backend',
          categoryLabel: 'Backend Performance',
          image: '/images/project-mentoring.jpg',
          summary:
            'High-performance asynchronous backend architecture leveraging Redis caching, RabbitMQ message queues, and Docker containers.',
          architecture: [
            'Cache-aside Redis strategy slashing database read latency',
            'Asynchronous task decoupling through RabbitMQ message brokers',
            'Containerized local & cloud deployment via Docker Compose',
          ],
          stack: ['Java', 'Redis', 'RabbitMQ', 'Docker', 'MongoDB'],
          githubUrl: 'https://github.com/IncridableAcuman',
          starsLabel: 'Architecture',
        },
      ],
    },
    mentoring: {
      number: '03.',
      title: 'IT Mentoring',
      watermark: 'Mentoring',
      subtitle:
        'From fundamentals to production-ready engineering: I help students write clean code, think in systems, and build portfolios that stand out.',
      applyCta: 'Apply for Mentoring',
      topicsHeading: 'Curriculum Modules',
      outcomeHeading: 'Expected Outcome',
      tracks: [
        {
          id: 'java-backend',
          badge: 'Most Popular',
          title: 'Java & Spring Boot Backend Mastery',
          duration: '12 Weeks • Hands-on',
          level: 'Beginner → Junior+',
          description:
            'Master Java Core and OOP, then advance to Spring Boot, PostgreSQL, Spring Security (JWT), Redis caching, and Dockerized APIs.',
          topics: [
            'Java Core, Collections, Stream API & Clean OOP architecture',
            'Spring Boot, Spring Data JPA, Hibernate & PostgreSQL tuning',
            'Spring Security, JWT authentication, validation & error handling',
            'Redis caching, RabbitMQ messaging, Docker & Git workflows',
          ],
          outcome:
            '3 production-grade backend repositories on GitHub, clean code habits, and technical interview readiness.',
        },
        {
          id: 'fullstack-react',
          badge: 'Modern Web',
          title: 'React, TypeScript & Full-Stack Integration',
          duration: '10 Weeks • Project-based',
          level: 'Frontend / Full-Stack',
          description:
            'Build type-safe React & TypeScript interfaces with Tailwind CSS and integrate them cleanly with Spring Boot REST APIs.',
          topics: [
            'React Hooks, custom hooks, state management & render optimization',
            'Strict TypeScript modeling and scalable component design',
            'Modern Dark/Light UI craftsmanship with Tailwind CSS',
            'REST API integration, auth flows, error boundaries & deployment',
          ],
          outcome:
            'A polished Full-Stack flagship project built to senior frontend and backend engineering standards.',
        },
        {
          id: 'interview-review',
          badge: 'Career Accelerator',
          title: 'Code Review & Tech Interview Prep',
          duration: '4 Weeks • Intensive',
          level: 'Junior → Middle',
          description:
            'Targeted mentorship for job-ready developers: GitHub & LinkedIn audits, mock interviews, SQL optimization, and system design coaching.',
          topics: [
            'Polishing GitHub repositories, READMEs, and architectural diagrams',
            'SQL query optimization, indexing, and practical system design',
            'Live coding drills and realistic Java / React mock interviews',
            'Technical resume structuring and LinkedIn positioning',
          ],
          outcome:
            'Confident technical communication, a sharper resume, and an engineering profile built for hiring managers.',
        },
      ],
    },
    about: {
      number: '04.',
      title: 'Experience & Stack',
      watermark: 'Experience',
      introTitle: 'Engineering discipline meets a passion for teaching.',
      introBody:
        'I am a Full-Stack Software Engineer and IT Mentor based in Tashkent, Uzbekistan. I focus on building scalable backend services in Java & Spring Boot alongside crisp React & TypeScript frontends. Studying Telecommunications Engineering at TUIT and interning as a Java Backend Engineer at Single Integrator UZINFOCOM shaped my practical approach to real-world systems.',
      mottoLabel: 'ENGINEERING MOTTO',
      motto: '“Write clean code. Build real things. Ship fast.”',
      timelineHeading: 'Career & Education',
      stackHeading: 'Technical Arsenal',
      timeline: [
        {
          id: 'mentor-role',
          period: '2024 — Present',
          role: 'IT Mentor & Full-Stack Engineer',
          organization: 'Independent Mentorship & Open-Source',
          location: 'Toshkent, Uzbekistan',
          description:
            'Conducting hands-on Java Backend and React/TypeScript mentoring, code reviews, and technical interview preparation for aspiring developers.',
          tags: ['Mentoring', 'Java & Spring', 'React & TS', 'Clean Code'],
          type: 'mentor',
        },
        {
          id: 'uzinfocom',
          period: 'Internship',
          role: 'Java Backend Engineer Intern',
          organization: 'LLC "Single integrator - UZINFOCOM"',
          location: 'Tashkent, Uzbekistan',
          description:
            'Developed backend features, integrated REST APIs, and implemented secure database workflows in an enterprise engineering environment.',
          tags: ['Java', 'Spring Boot', 'REST API', 'PostgreSQL'],
          type: 'work',
        },
        {
          id: 'tuit',
          period: '2022 — 2026',
          role: "Bachelor's in Telecommunications Engineering",
          organization: 'Tashkent University of Information Technologies (TUIT)',
          location: 'Uzbekistan',
          description:
            'Building strong foundations in networks, algorithms, database architecture, and software engineering principles.',
          tags: ['TUIT', 'Networks', 'Algorithms', 'Software Engineering'],
          type: 'education',
        },
      ],
      techGroups: [
        {
          category: 'Backend & Security',
          items: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'REST API', 'Hibernate / JPA'],
        },
        {
          category: 'Frontend & UI',
          items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'shadcn/ui', 'HTML5 / CSS3'],
        },
        {
          category: 'Data, Cache & DevOps',
          items: ['PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ', 'Docker', 'Git / GitHub'],
        },
      ],
    },
    contact: {
      number: '05.',
      title: 'Contact',
      watermark: 'Contact',
      heading: "Let's build your next impactful system together.",
      description:
        'Available for Full-Stack / Backend engineering projects, system architecture consulting, and 1-on-1 IT mentorship. I typically reply within 24 hours.',
      directChannels: 'Direct Channels',
      locationLabel: 'Location',
      locationValue: 'Tashkent, Uzbekistan',
      form: {
        nameLabel: 'Your Name',
        namePlaceholder: 'e.g. Alex Morgan',
        contactLabel: 'Email or Telegram',
        contactPlaceholder: '@username or email@domain.com',
        topicLabel: 'Inquiry Topic',
        topics: ['Backend / Full-Stack Project', 'IT Mentorship', 'Code Review / Consulting', 'Job Opportunity'],
        messageLabel: 'Message',
        messagePlaceholder: 'Tell me briefly about your project or mentorship goals...',
        submitLabel: 'Send Message',
        successTitle: 'Message ready!',
        successBody:
          'Thank you for reaching out. Feel free to also connect directly on LinkedIn or GitHub for an even faster reply.',
        resetLabel: 'Send another message',
      },
    },
    footer: {
      rights: 'Izzatbek Abdusharipov. All rights reserved.',
      builtWith: 'Crafted with React, TypeScript & Tailwind CSS.',
    },
  },
}
