/*
 * Language switch (BG / EN) for the whole site.
 * Product pages carry both languages in .lang-bg / .lang-en elements.
 * All other pages are written in Bulgarian and translated from the list below:
 * when you change a Bulgarian text on those pages, change its key here too.
 */
(function () {
    'use strict';

    var EN = {
        // Menu, header, footer
        'НАЧАЛО': 'HOME',
        'ЗА НАС': 'ABOUT US',
        'ПРОДУКТИ': 'PRODUCTS',
        'КОНТАКТИ': 'CONTACT',
        'ПАЗАРУВАЙ': 'SHOP NOW',
        'ПАЗАРУВАЙ СЕГА': 'SHOP NOW',
        'Бързо меню': 'Quick Menu',
        'Бързи връзки': 'Quick Links',
        'Меню': 'Menu',
        'Начало': 'Home',
        'Начална страница': 'Home',
        'Нашите Продукти': 'Our Products',
        'Продукти': 'Products',
        'Продуктов каталог': 'Product Catalogue',
        'Медиите за нас': 'Media',
        'Стани дистрибутор': 'Become a Distributor',
        'Станете дистрибутор': 'Become a Distributor',
        'Свържете се с нас': 'Contact Us',
        'Контакти': 'Contact',
        'За Марката': 'About the Brand',
        'За марката 444': 'About 444',
        'Партньорство': 'Partnership',
        'Техническа база': 'Technical Resources',
        'Сертификати': 'Certificates',
        'Социални мрежи': 'Social Media',
        'Нашата компания е собственик на марката и производител на продуктите 444. С над 20-годишен опит в сектора, ние произвеждаме най-доброто за вашия двигател.': 'Our company owns the 444 brand and manufactures its products. With over 20 years of experience in the sector, we produce the best for your engine.',
        'Нашата компания е собственик на марката и производител на продуктите 444. С над 20-годишен опит в сектора.': 'Our company owns the 444 brand and manufactures its products. Over 20 years of experience in the sector.',
        'Над 20 години опит в сектора, ние произвеждаме най-доброто за вашия двигател. Качество без компромис.': 'With over 20 years of experience in the sector, we produce the best for your engine. Quality without compromise.',
        'Собственик на марката и производител на висококачествени автомобилни продукти с над 20 години присъствие на международния пазар.': 'Brand owner and manufacturer of high-quality automotive products, with over 20 years on the international market.',
        'Лидер в производството на висококачествени автомобилни масла и химикали. Инвестираме в иновации, за да защитим вашия двигател.': 'A leader in the production of high-quality automotive oils and chemicals. We invest in innovation to protect your engine.',
        '© 2026 444 МОТОРНИ МАСЛА.': '© 2026 444 MOTOR OILS.',
        '© 2026 444 МОТОРНИ МАСЛА. Всички права запазени.': '© 2026 444 MOTOR OILS. All rights reserved.',
        '© 2026 444 МОТОРНИ МАСЛА. Всички права запазени. Разработено с мощ.': '© 2026 444 MOTOR OILS. All rights reserved. Built with power.',
        '© 2026 444 МОТОРНИ МАСЛА & АВТОХИМИЯ. Всички права запазени.': '© 2026 444 MOTOR OILS & CAR CHEMICALS. All rights reserved.',
        '© 2026 444 МОТОРНИ МАСЛА & АВТОХИМИЯ. ВСИЧКИ ПРАВА ЗАПАЗЕНИ.': '© 2026 444 MOTOR OILS & CAR CHEMICALS. ALL RIGHTS RESERVED.',

        // Page titles
        '444 Моторни масла': '444 Motor Oils',
        'Продукти 444 | Добавки за масло и гориво': '444 Products | Oil and Fuel Additives',
        'Добавки за масло 444 | Професионална защита за двигателя': '444 Oil Additives | Professional Engine Protection',
        'Добавки за гориво 444 | Бензин, дизел и LPG': '444 Fuel Additives | Petrol, Diesel and LPG',
        'Автокозметика 444 | Грижа за автомобила': '444 Car Care Products',
        'Сервизни продукти 444 | Спрейове и ремонт': '444 Service Products | Sprays and Repair',
        'Контакти | 444 Моторни масла и добавки': 'Contact | 444 Motor Oils and Additives',
        'За Нас | Историята на 444 и 20 години опит': 'About Us | The 444 Story and 20 Years of Experience',
        'Станете дистрибутор на 444 | Партньорство': 'Become a 444 Distributor | Partnership',
        'Медии и Събития 444 | Автомеханика и Глобални присъствия': '444 Media and Events | Automechanika and Worldwide Presence',
        'Галерия | 444 Bulgaria': 'Gallery | 444 Bulgaria',

        // Home page
        'ЗАЩИТЕТЕ ДВИГАТЕЛЯ СИ': 'PROTECT YOUR ENGINE',
        'Нанотехнологична добавка за масло': 'Nanotechnology Oil Additive',
        'Усъвършенствана формула за максимална производителност.': 'An advanced formula for maximum performance.',
        'открий': 'discover',
        'ОТКРИЙ': 'DISCOVER',
        'ВЪРХОВО ИЗПЪЛНЕНИЕ': 'TOP PERFORMANCE',
        'Премиум добавки за гориво': 'Premium Fuel Additives',
        'Тайната на мощността на вашия двигател: Подобрител на производителността и почистване на системата!': 'The secret of your engine\'s power: a performance booster and system cleaner!',
        'ВАШИЯТ АВТОМОБИЛ ГОРИ ЛИ МАСЛО?': 'IS YOUR CAR BURNING OIL?',
        'Добавка за масло против пушене': 'Anti-Smoke Oil Additive',
        'Намалява пушека и удължава живота на маслото.': 'Reduces smoke and extends the life of the oil.',
        'Нови Продукти': 'New Products',
        'Открийте продуктите на 444, произведени с най-новите технологии..': 'Discover 444 products, made with the latest technology.',
        '444 LPG добавка за гориво': '444 LPG Fuel Additive',
        'Спрей под налягане за самостоятелно приложение AFX-4 175 мл.': 'AFX-4 pressurized spray for self-application, 175 ml.',
        '444 Премиум LPG добавка за гориво': '444 Premium LPG Fuel Additive',
        'Професионално приложение в бензиностанции AFX-4 20 мл.': 'AFX-4 for professional application at gas stations, 20 ml.',
        '444 Спрей за размразяване': '444 De-Icer Spray',
        'Нанася се върху замръзнала повърхност, не изисква стъргане.': 'Spray onto the frozen surface, no scraping needed.',
        '444 Добавка за ремонт на пукнатини в цилиндровия блок.': '444 Cylinder Block Crack Repair',
        'Активирана от топлина добавка за спиране на течове от радиатора и двигателя 240 мл.': 'Heat-activated additive that stops radiator and engine leaks, 240 ml.',
        '444 Alfa Force RTV Течна гарнитура.': '444 Alfa Force RTV Liquid Gasket',
        'Устойчива на високи температури (+300°C) 225 гр.': 'Resistant to high temperatures (+300°C), 225 g.',
        'СТАНЕТЕ НАШ ПАРТНЬОР': 'BECOME OUR PARTNER',
        'Разширете бизнеса си с иновациите на 444': 'Grow your business with 444 innovations',
        'Медиите за нас и Събития': 'Media and Events',
        'Нашите следи в индустрията и срещите ни.': 'Our presence in the industry and our meetings.',
        'Automechanika Истанбул 2023': 'Automechanika Istanbul 2023',
        'Automechanika Истанбул 2024': 'Automechanika Istanbul 2024',
        'Automechanika Истанбул 2025': 'Automechanika Istanbul 2025',
        'София 2023': 'Sofia 2023',
        'Посещения при клиенти': 'Customer Visits',
        'Състезания': 'Racing',

        // Catalogue and categories
        'ПРОДУКТОВ КАТАЛОГ': 'PRODUCT CATALOGUE',
        'Изберете категория, за да разгледате нашите решения за вашия автомобил': 'Choose a category to see our solutions for your car',
        'Добавки за масло': 'Oil Additives',
        '/ Добавки за масло': '/ Oil Additives',
        'ДОБАВКИ ЗА МАСЛО': 'OIL ADDITIVES',
        'Нано технология за намаляване на триенето и защита на двигателя.': 'Nanotechnology that reduces friction and protects the engine.',
        'Добавки за гориво': 'Fuel Additives',
        '/ Добавки за гориво': '/ Fuel Additives',
        'ДОБАВКИ ЗА ГОРИВО': 'FUEL ADDITIVES',
        'Почистване на системата и увеличаване на мощността.': 'System cleaning and more power.',
        'Сервизни продукти': 'Service Products',
        'Сервизни Продукти': 'Service Products',
        'СЕРВИЗНИ ПРОДУКТИ': 'SERVICE PRODUCTS',
        'Професионални спрейове и решения за поддръжка.': 'Professional sprays and maintenance solutions.',
        'Грижа за автомобила': 'Car Care',
        '/ За Грижа на Кола': '/ Car Care',
        'ЗА ГРИЖА НА КОЛА': 'CAR CARE',
        'Премиум почистване и козметика за вашия автомобил.': 'Premium cleaning and care for your car.',
        'Детайли': 'Details',

        // Oil additives
        'Нано технология за масло': 'Nanotechnology for Oil',
        'Намалява триенето и износването. Увеличава мощността на двигателя чрез наночастици.': 'Reduces friction and wear. Increases engine power with nanoparticles.',
        '444 Класик Протектор': '444 Classic Protector',
        '444 Добавка за Спиране на Пушек и Разход на Масло': '444 Oil & Smoke Stop',
        '444 Добавка за Спиране на Пушек и Разход на Масло 800 мл': '444 Oil & Smoke Stop 800 ml',
        '444 Automotive Products Oil & Smoke Stop е високотехнологична добавка, създадена за двигатели с повишен разход на масло и видими изгорели газове.': '444 Automotive Products Oil & Smoke Stop is a high-tech additive for engines with high oil consumption and visible exhaust smoke.',
        '444 Bor Nano Технология - Синтетична Добавка за Двигател': '444 Boron Nano Technology - Synthetic Engine Protector',
        '444 Boron Nano Technology е революционна синтетична добавка, базирана на нанодиамантени частици и борово съединение.': '444 Boron Nano Technology is a revolutionary synthetic additive based on nano-diamond particles and boron compounds.',
        '444 Защита за Двигатели на Газ (LPG)': '444 LPG Engine Protector',
        '444 Automotive Products LPG Protector е специално разработена добавка за двигатели, работещи с пропан-бутан (LPG) или метан (CNG).': '444 Automotive Products LPG Protector is an additive developed specially for engines running on LPG or CNG.',

        // Fuel additives
        'Премиум добавка за дизел гориво': 'Premium Diesel Fuel Additive',
        'Почиства дюзите, повишава цетановото число и подобрява горенето.': 'Cleans the injectors, raises the cetane number and improves combustion.',
        '444 премиум бензин': '444 Premium Petrol Additive',
        'Почиства инжекторите и горивната система и подобрява горенето.': 'Cleans the injectors and fuel system and improves combustion.',
        '444 добавка за гориво-LPG': '444 LPG Fuel Additive',
        'Спрей под налягане, който почиства и смазва газовата система.': 'Pressurized spray that cleans and lubricates the LPG system.',
        'Концентрат AFX-4 за професионално приложение на бензиностанция.': 'AFX-4 concentrate for professional application at gas stations.',
        '444 Добавка за гориво-бензин': '444 Petrol Fuel Additive',
        'Почистване бензинови инжектори': 'Petrol injector cleaning',
        '444 добавка за гориво - дизел': '444 Diesel Fuel Additive',
        'Почиства дизеловите дюзи и помпата.': 'Cleans the diesel injectors and pump.',
        '444 добавка за дизел - DPF почистващ': '444 Diesel Additive - DPF Cleaner',
        'Помага за почистване на DPF филтъра и предотвратява запушването му.': 'Helps clean the DPF filter and prevents clogging.',
        '444 Октан увеличаващ': '444 Octane Booster',
        'Повишава октановото число и намалява детонациите.': 'Raises the octane number and reduces knocking.',

        // Car care
        '444 Спрей за блясък на гуми 600 мл': '444 Tire Shine Spray 600 ml',
        'Придава на гумите дълбок черен блясък и ги предпазва от вредните UV лъчи.': 'Gives tires a deep black shine and protects them from harmful UV rays.',
        '444 Мляко за почистване на табло 600 мл': '444 Dashboard Milk 600 ml',
        'Почиства, освежава и предпазва пластмасовите и кожените повърхности в интериора, придавайки им естествен блясък.': 'Cleans, refreshes and protects interior plastic and leather, giving them a natural shine.',
        '444 Бърза течна вакса за полиране 600 мл': '444 Quick Wax 600 ml',
        'Осигурява мигновен блясък и дълготрайна защита на боята на автомобила след измиване.': 'Instant shine and lasting paint protection after washing.',
        '444 Многофункционален почистващ препарат 600 мл': '444 Multi-Purpose Cleaner 600 ml',
        'Подходящ за почистване на текстил, пластмаса и различни вътрешни повърхности от упорити петна и мръсотия.': 'Removes stubborn stains and dirt from fabric, plastic and other interior surfaces.',

        // Service products
        'Спрей за почистване на спирачки 444': '444 Brake Cleaner Spray',
        'Ефективно премахва масло, мазнини и спирачен прах, осигурявайки максимална безопасност.': 'Effectively removes oil, grease and brake dust for maximum safety.',
        'Течна грес 444': '444 Liquid Grease',
        'Силно леплива и устойчива на налягане смазка, идеална за вериги, панти и зъбни предавки.': 'A highly adhesive, pressure-resistant lubricant, ideal for chains, hinges and gears.',
        'Спрей за почистване на двигатели 444': '444 Engine Cleaner',
        'Мощна формула, която разтваря упоритите мазнини без да уврежда пластмасовите части.': 'A powerful formula that dissolves stubborn grease without damaging plastic parts.',
        'Спрей за ремонт на гуми 400 мл.': 'Tire Repair Spray 400 ml',
        'Бързо и практично решение за запечатване и напомпване на спукани гуми на пътя.': 'A quick, practical way to seal and inflate flat tires on the road.',
        'Добавка за шума в хидравликата 330 мл.': 'Power Steering Noise Stop 330 ml',
        'Намалява шума и подобрява работата на хидравличната система на волана.': 'Reduces noise and improves the power steering system.',
        'Добавка против теч на масло 330 мл.': 'Engine Oil Leak Stop 330 ml',
        'Възстановява еластичността на уплътненията и предотвратява загубата на масло.': 'Restores the elasticity of the seals and prevents oil loss.',
        'Препарат за почистване на радиатори 330 мл.': 'Radiator Cleaner 330 ml',
        'Премахва котлен камък и ръжда, оптимизирайки охлаждането на двигателя.': 'Removes limescale and rust and improves engine cooling.',
        'Спрей за почистване на DPF 500 мл.': 'DPF Cleaning Spray 500 ml',
        'Почиства саждите във филтъра и възстановява работата на изпускателната система.': 'Cleans soot from the filter and restores the exhaust system.',
        'Ремонт на пукнатини в блока 240 мл.': 'Engine Block Crack Repair 240 ml',
        'Запечатва микропукнатини и течове в охладителната система без разглобяване.': 'Seals micro-cracks and cooling system leaks without disassembly.',
        'Alfa Force RTV Черен силикон 225 гр.': 'Alfa Force RTV Black Silicone 225 g',
        'Високотемпературен уплътнител за надеждна изолация на части по двигателя.': 'High-temperature sealant for reliable sealing of engine parts.',

        // Contact
        'СВЪРЖЕТЕ СЕ С НАС': 'CONTACT US',
        'Ние сме тук, за да отговорим на вашите технически въпроси': 'We are here to answer your technical questions',
        'Телефон': 'Phone',
        'Нашият екип е на разположение': 'Our team is available',
        'Имейл': 'Email',
        'Пишете ни за запитвания': 'Write to us with your questions',
        'Адрес': 'Address',
        'Локация': 'Location',

        // About us
        'НАШАТА ИСТОРИЯ': 'OUR STORY',
        'Повече от 20 години иновации и мощ за вашия двигател': 'More than 20 years of innovation and power for your engine',
        'Добре дошли в 444': 'Welcome to 444',
        'Ние сме': 'We are',
        'ПРОИЗВОДИТЕЛЯТ': 'THE MANUFACTURER',
        'Нашата компания е гордият собственик на марката и производител на всички продукти с логото на 444.': 'Our company is the proud brand owner and manufacturer of all products carrying the 444 logo.',
        'С над 20-годишен опит в сектора на автомобилната химия, ние съчетаваме традиция и модерна технология. Нашата мисия е да удължим живота на вашия автомобил чрез нанотехнологични решения.': 'With over 20 years of experience in car chemicals, we combine tradition and modern technology. Our mission is to extend the life of your car with nanotechnology solutions.',
        '20+ Години': '20+ Years',
        'Опит в световната индустрия': 'Experience in the global industry',
        '100% Собствено производство': '100% Own Production',
        'Контрол на качеството във всяка капка': 'Quality control in every drop',
        'НАШИТЕ ЦЕННОСТИ': 'OUR VALUES',
        'Иновации': 'Innovation',
        'Непрекъснато инвестираме в R&D, за да предложим най-новите нано технологии на пазара.': 'We continuously invest in R&D to bring the latest nanotechnology to the market.',
        'Качество': 'Quality',
        'Всяка партида преминава през строги лабораторни тестове преди да достигне до вас.': 'Every batch passes strict laboratory tests before it reaches you.',
        'Доверие': 'Trust',
        'Хиляди професионалисти и милиони шофьори по света се доверяват на 444 всеки ден.': 'Thousands of professionals and millions of drivers around the world trust 444 every day.',
        'Ние не просто продаваме добавки, ние създаваме технологии за защита. С над 20-годишно присъствие на пазара, 444 е синоним на мощност и дълголетие.': 'We don\'t just sell additives, we create protection technology. With over 20 years on the market, 444 stands for power and long life.',
        'Централен офис и производство': 'Head office and production',

        // Distributor page
        'СТАНЕТЕ НАШ': 'BECOME OUR',
        'ДИСТРИБУТОР': 'DISTRIBUTOR',
        'Лидер в автомобилните иновации търси своите партньори в България.': 'A leader in automotive innovation is looking for partners in Bulgaria.',
        'ЗАЩО ПАРТНЬОРСТВО С 444?': 'WHY PARTNER WITH 444?',
        'Директен Производител': 'Direct Manufacturer',
        'Ние контролираме целия процес — от R&D до крайната опаковка. Получавате гарантирано качество без посредници.': 'We control the whole process, from R&D to the final packaging. You get guaranteed quality with no middlemen.',
        'Максимална Печалба': 'Maximum Profit',
        'Атрактивни дистрибуторски цени и гъвкави схеми за отстъпки, проектирани за дългосрочен растеж на вашия бизнес.': 'Attractive distributor prices and flexible discounts, designed for the long-term growth of your business.',
        'Складова Наличност': 'In Stock',
        'Бърза доставка и 99% наличност на всички продукти в каталога ни през цялата година.': 'Fast delivery and 99% availability of all products in our catalogue all year round.',
        'ФОРМА ЗА ЗАПИТВАНЕ': 'INQUIRY FORM',
        'Попълнете формата и наш представител ще се свърже с вас до 24 часа.': 'Fill in the form and our representative will contact you within 24 hours.',
        'Име и Фамилия': 'Full Name',
        'Въведете име': 'Enter your name',
        'Име на фирма': 'Company Name',
        'Фирма': 'Company',
        'Електронна поща': 'Email',
        'Телефон за връзка': 'Phone Number',
        'Вашето съобщение': 'Your Message',
        'Напишете ни за вашия регион и дейност...': 'Tell us about your region and business...',
        'ИЗПРАТИ': 'SEND',

        // Media and events
        'Медии и Събития': 'Media and Events',
        'Нашите следи в глобалната индустрия и моменти от нашите срещи': 'Our presence in the global industry and moments from our meetings',
        'Всички': 'All',
        'Изложения': 'Exhibitions',
        'Изложение': 'Exhibition',
        'Медии': 'Media',
        'Срещи': 'Meetings',
        'Среща': 'Meeting',
        'Глобално': 'Global',
        'Посещение': 'Visit',
        'Състезание': 'Racing',
        'Юни 2025': 'June 2025',
        'Септември 2024': 'September 2024',
        'Ноември 2023': 'November 2023',
        'Май 2024': 'May 2024',
        '2024 Сезон': '2024 Season',
        'Очакваме ви на най-голямото автомобилно изложение в региона, за да ви представим нашите нови технологии.': 'Visit us at the largest automotive exhibition in the region to see our new technologies.',
        'Представихме 444 продуктите на световната сцена във Франкфурт, Германия.': 'We presented 444 products on the world stage in Frankfurt, Germany.',
        'Нашите срещи с дистрибутори и партньори в сърцето на България.': 'Our meetings with distributors and partners in the heart of Bulgaria.',
        'Винаги на терен с нашите клиенти, за да предложим най-добрите технически решения.': 'Always in the field with our customers to offer the best technical solutions.',
        'Нашият успех в състезанията': 'Our Racing Success',
        'Продуктите на 444 доказаха своята мощ и при екстремни състезателни условия.': '444 products have proven their power even in extreme racing conditions.',
        'Виж галерията →': 'View gallery →',
        'Детайли от събитието →': 'Event details →',
        'Виж повече →': 'See more →',
        'Галерия →': 'Gallery →',
        'Резултати →': 'Results →',
        'ГАЛЕРИЯ СЪБИТИЯ': 'EVENT GALLERY',
        'Разгледайте нашите моменти от последните събития': 'See moments from our latest events',
        'НАЗАД': 'BACK'
    };

    var KEY = 'website_lang';
    var texts = [];
    var placeholders = [];
    var bgTitle = document.title;
    var productTitle = document.querySelector('.product-title .lang-en');

    function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

    function collect() {
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        var node;
        while ((node = walker.nextNode())) {
            var key = norm(node.nodeValue);
            if (Object.prototype.hasOwnProperty.call(EN, key) && !node.parentElement.closest('.lang-bg, .lang-en, script, style')) {
                texts.push({ node: node, bg: node.nodeValue, en: node.nodeValue.replace(/\S[\s\S]*\S|\S/, function () { return EN[key]; }) });
            }
        }
        document.querySelectorAll('[placeholder]').forEach(function (el) {
            var key = norm(el.placeholder);
            if (Object.prototype.hasOwnProperty.call(EN, key)) placeholders.push({ el: el, bg: el.placeholder, en: EN[key] });
        });
    }

    // The top bar is hidden on phones, so the menu gets its own switch there.
    function addMenuSwitch() {
        var menu = document.querySelector('.navbar-nav');
        if (!menu) return;
        var li = document.createElement('li');
        li.className = 'nav-item lang-switcher ms-lg-3 my-2 text-white' + (document.querySelector('.lang-switcher') ? ' d-md-none' : '');
        li.innerHTML = '<a href="#" data-lang="bg" class="text-white text-decoration-none p-2">BG</a> | <a href="#" data-lang="en" class="text-white text-decoration-none p-2">EN</a>';
        menu.appendChild(li);
    }

    function read() {
        try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'bg'; } catch (e) { return 'bg'; }
    }

    function setLanguage(lang) {
        lang = lang === 'en' ? 'en' : 'bg';
        document.documentElement.lang = lang;
        texts.forEach(function (t) { t.node.nodeValue = t[lang]; });
        placeholders.forEach(function (p) { p.el.placeholder = p[lang]; });
        document.title = lang === 'bg' ? bgTitle : (productTitle ? norm(productTitle.textContent) : EN[norm(bgTitle)] || bgTitle);
        document.querySelectorAll('[data-lang]').forEach(function (a) {
            var on = a.getAttribute('data-lang') === lang;
            a.style.setProperty('color', '#fff', 'important');
            a.style.setProperty('opacity', on ? '1' : '0.65', 'important');
            a.style.fontWeight = on ? '700' : '400';
        });
        try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode: applies to this page only */ }
    }

    collect();
    addMenuSwitch();
    document.addEventListener('click', function (e) {
        var link = e.target.closest('[data-lang]');
        if (!link) return;
        e.preventDefault();
        setLanguage(link.getAttribute('data-lang'));
    });
    setLanguage(read());
})();
