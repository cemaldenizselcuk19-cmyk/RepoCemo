/*
 * Shared code for every page:
 *   1. Cookie consent, and after it Google Analytics, Google Ads and Meta Pixel
 *   2. <site-header> and <site-footer>
 *   3. Language switch (Bulgarian is in the HTML, English is in js/en.js)
 *
 * Load it in <head> without "defer", so the header is there on first paint.
 */
(function () {
    'use strict';

    // ---------------------------------------------------------------- Settings

    var GA_ID = 'G-BKE66V4J4L';
    var ADS_CONTAINER_ID = 'GTM-M6NZD93S'; // holds the Google Ads tag AW-18662770425
    var PIXEL_ID = '1738506217801028';
    // Google Ads conversion actions, "account/label"
    var ADS_FORM_SENT = 'AW-18662770425/i4B5CPGyy9gdEPmNjcNF';
    var ADS_SHOP_CLICK = 'AW-18662770425/45sOCPi2y9gdEPmNjcNF';
    var SHOP_URL = 'https://www.emag.bg/vendors/vendor/ignivmod?ref=seller-page-see-all-products';
    var PHONE = '+359 87 713 85 01';
    var EMAIL = 'bulgaria@444.com.tr';
    var LANG_KEY = 'website_lang';

    // ----------------------------------------------------------------- Consent

    /*
     * Nothing from Google or Meta is loaded before the visitor agrees.
     * The answer is kept for a year, then the visitor is asked again.
     * Change the number in the key when a new service is added, because an old
     * answer does not cover it.
     */
    var CONSENT_KEY = 'cookie_consent_2';
    var CONSENT_DAYS = 365;

    function savedConsent() {
        try {
            var consent = JSON.parse(localStorage.getItem(CONSENT_KEY));
            return consent && Date.now() - consent.date < CONSENT_DAYS * 864e5 ? consent : null;
        } catch (e) { return null; }
    }

    function saveConsent(analytics, marketing) {
        var before = activeConsent;
        activeConsent = { analytics: analytics, marketing: marketing, date: Date.now() };
        try { localStorage.setItem(CONSENT_KEY, JSON.stringify(activeConsent)); } catch (e) { /* storage is blocked */ }
        // A script that is already running can only be stopped by a reload.
        if (before && (before.analytics && !analytics || before.marketing && !marketing)) {
            removeRefusedCookies(activeConsent);
            location.reload();
            return;
        }
        startTracking(activeConsent);
    }

    function removeRefusedCookies(consent) {
        document.cookie.split('; ').forEach(function (cookie) {
            var name = cookie.split('=')[0];
            var refused = /^_(ga|gid|gat)/.test(name) && !(consent && consent.analytics) ||
                /^(_fb[pc]$|_gcl_)/.test(name) && !(consent && consent.marketing);
            if (!refused) return;
            var expired = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
            document.cookie = expired;
            document.cookie = expired + '; domain=.' + location.hostname.replace(/^www\./, '');
        });
    }

    // ---------------------------------------------------------------- Tracking

    var analyticsStarted = false;
    var marketingStarted = false;

    function startTracking(consent) {
        if (consent.analytics || consent.marketing) tellGoogleTheConsent(consent);
        if (consent.analytics && !analyticsStarted) { analyticsStarted = true; startAnalytics(); }
        if (consent.marketing && !marketingStarted) { marketingStarted = true; startAds(); startPixel(); }
    }

    // Google's tags read this before they set cookies or use data for ads.
    function tellGoogleTheConsent(consent) {
        var first = !window.gtag;
        var ads = consent.marketing ? 'granted' : 'denied';
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
        window.gtag('consent', first ? 'default' : 'update', {
            analytics_storage: consent.analytics ? 'granted' : 'denied',
            ad_storage: ads,
            ad_user_data: ads,
            ad_personalization: ads
        });
        if (first) window.gtag('js', new Date());
    }

    function startAds() {
        addScript('https://www.googletagmanager.com/gtm.js?id=' + ADS_CONTAINER_ID);
    }

    function startAnalytics() {
        window.gtag('config', GA_ID);
        addScript('https://www.googletagmanager.com/gtag/js?id=' + GA_ID);
    }

    function startPixel() {
        var fbq = window.fbq = function () {
            if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
            else fbq.queue.push(arguments);
        };
        window._fbq = window._fbq || fbq;
        fbq.push = fbq;
        fbq.loaded = true;
        fbq.version = '2.0';
        fbq.queue = [];
        addScript('https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', PIXEL_ID);
        fbq('track', 'PageView');
    }

    // The two results the ads are judged by. Nothing is sent without marketing consent.

    // js/distributor-form.js sends this event once the form has reached us.
    document.addEventListener('distributor-form-sent', function () {
        if (!marketingStarted) return;
        window.gtag('event', 'conversion', { send_to: ADS_FORM_SENT });
        window.fbq('track', 'Lead');
    });

    // Every link to eMAG counts, including the ones in the header and footer.
    document.addEventListener('click', function (event) {
        var link = event.target.closest('a[href*="//www.emag.bg/"]');
        if (!link || !marketingStarted) return;
        window.gtag('event', 'conversion', { send_to: ADS_SHOP_CLICK, transport_type: 'beacon' });
        window.fbq('trackCustom', 'ShopClick');
    });

    var activeConsent = savedConsent();
    removeRefusedCookies(activeConsent);
    if (activeConsent) startTracking(activeConsent);

    function addScript(src, onload, onerror) {
        var script = document.createElement('script');
        script.async = true;
        script.src = src;
        if (onload) script.onload = onload;
        if (onerror) script.onerror = onerror;
        document.head.appendChild(script);
    }

    // ------------------------------------------------------- Header and footer

    // Pages that are not listed here are category or product pages.
    var MENU_ITEM = {
        'index': 'index',
        'markaBio': 'markaBio',
        'contact': 'contact',
        'start_selling': '',
        'media_and_events': '',
        'Event_detail_1': '',
        'cookies': '',
        'privacy': ''
    };

    function activeMenuItem() {
        var page = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
        return page in MENU_ITEM ? MENU_ITEM[page] : 'katalogIndex';
    }

    function menuLink(page, key, text) {
        var active = activeMenuItem() === page;
        return '<li class="nav-item"><a class="nav-link px-3' + (active ? ' active" aria-current="page' : '') +
            '" href="' + page + '.html" data-i18n="' + key + '">' + text + '</a></li>';
    }

    function languageLinks() {
        return '<a href="#" data-lang="bg">BG</a> | <a href="#" data-lang="en">EN</a>';
    }

    var HEADER =
        '<header class="shadow-sm">' +
            '<div class="top-header py-2 d-none d-md-block">' +
                '<div class="container small">' +
                    '<div>' +
                        '<i class="fas fa-phone-alt me-2 text-warning"></i> ' + PHONE +
                        '<span class="mx-3 text-secondary">|</span>' +
                        '<i class="fas fa-envelope me-2 text-warning"></i> ' + EMAIL +
                    '</div>' +
                    '<div class="lang-switcher">' + languageLinks() + '</div>' +
                '</div>' +
            '</div>' +
            '<nav class="navbar navbar-expand-lg navbar-dark py-3">' +
                '<div class="container">' +
                    '<a class="navbar-brand" href="index.html"><img src="IMAGES/444Logo.png" alt="444" height="70"></a>' +
                    '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" ' +
                        'aria-controls="navbarNav" aria-expanded="false" aria-label="Menu"><span class="navbar-toggler-icon"></span></button>' +
                    '<div class="collapse navbar-collapse" id="navbarNav">' +
                        '<ul class="navbar-nav ms-auto align-items-center">' +
                            menuLink('index', 'nav.home', 'НАЧАЛО') +
                            menuLink('markaBio', 'nav.about', 'ЗА НАС') +
                            menuLink('katalogIndex', 'nav.products', 'ПРОДУКТИ') +
                            menuLink('contact', 'nav.contact', 'КОНТАКТИ') +
                            '<li class="nav-item ms-lg-3"><a class="btn btn-warning fw-bold px-4 rounded-pill" href="' + SHOP_URL +
                                '" data-i18n="nav.shop">ПАЗАРУВАЙ</a></li>' +
                            '<li class="nav-item lang-switcher d-md-none my-3">' + languageLinks() + '</li>' +
                        '</ul>' +
                    '</div>' +
                '</div>' +
            '</nav>' +
        '</header>';

    var FOOTER =
        '<footer class="pt-5 pb-3">' +
            '<div class="container">' +
                '<div class="row g-4">' +
                    '<div class="col-md-4">' +
                        '<img src="IMAGES/444Logo.png" alt="444" height="60" class="mb-3">' +
                        '<p class="small mt-2" data-i18n="footer.about">ИГНИВА ЕООД е тясно свързана с производителя на 444 и предлага продуктите на марката в България. ' +
                            'Марка с над 20-годишен опит в автомобилната химия.</p>' +
                        '<div class="social-links">' +
                            '<a href="https://www.facebook.com/profile.php?id=61598172360706" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>' +
                            '<a href="https://www.instagram.com/444bulgaria/" aria-label="Instagram"><i class="fab fa-instagram"></i></a>' +
                        '</div>' +
                    '</div>' +
                    '<div class="col-md-4 ps-md-5">' +
                        '<h5 class="fw-bold mb-4 text-warning" data-i18n="footer.menu">Бързо меню</h5>' +
                        '<ul class="list-unstyled footer-links">' +
                            '<li><a href="index.html" data-i18n="footer.home">Начало</a></li>' +
                            '<li><a href="katalogIndex.html" data-i18n="footer.products">Нашите Продукти</a></li>' +
                            '<li><a href="media_and_events.html" data-i18n="footer.media">Медиите за нас</a></li>' +
                            '<li><a href="start_selling.html" data-i18n="footer.distributor">Стани дистрибутор</a></li>' +
                            '<li><a href="contact.html" data-i18n="footer.contact">Свържете се с нас</a></li>' +
                            '<li><a href="privacy.html" data-i18n="footer.privacy">Политика за поверителност</a></li>' +
                            '<li><a href="cookies.html" data-i18n="footer.cookies">Бисквитки</a></li>' +
                            '<li><a href="#" data-cookie-settings data-i18n="footer.cookie-settings">Настройки за бисквитки</a></li>' +
                        '</ul>' +
                    '</div>' +
                    '<div class="col-md-4">' +
                        '<h5 class="fw-bold mb-4 text-warning" data-i18n="footer.contact">Свържете се с нас</h5>' +
                        '<p class="small"><i class="fas fa-phone-alt text-warning me-3"></i>' + PHONE + '</p>' +
                        '<p class="small"><i class="fas fa-envelope text-warning me-3"></i>' + EMAIL + '</p>' +
                    '</div>' +
                '</div>' +
                '<hr class="my-4">' +
                '<p class="small text-center mb-0" data-i18n="footer.copyright">© 2026 444 МОТОРНИ МАСЛА. Всички права запазени.</p>' +
            '</div>' +
        '</footer>';

    function defineElement(name, html) {
        customElements.define(name, class extends HTMLElement {
            connectedCallback() { if (!this.firstChild) this.innerHTML = html; }
        });
    }
    defineElement('site-header', HEADER);
    defineElement('site-footer', FOOTER);

    // ----------------------------------------------------------- Cookie window

    var COOKIE_WINDOW =
        '<h2 data-i18n="cookies.heading">Бисквитки</h2>' +
        '<p><span data-i18n="cookies.text">С ваше съгласие използваме бисквитки на Google, за да видим как се използва сайтът, както и на Google и Meta, ' +
            'за да измерваме и показваме реклами. Можете да промените избора си по всяко време от връзката най-долу на страницата.</span> ' +
            '<a href="cookies.html" data-i18n="cookies.more">Научете повече</a></p>' +
        '<div class="cookie-options" hidden>' +
            '<label><input type="checkbox" checked disabled> <span data-i18n="cookies.necessary">Необходими: пазят избрания език и този избор</span></label>' +
            '<label><input type="checkbox" name="analytics"> <span data-i18n="cookies.analytics">Статистика: Google Analytics</span></label>' +
            '<label><input type="checkbox" name="marketing"> <span data-i18n="cookies.marketing">Маркетинг: Google Ads и Meta Pixel</span></label>' +
        '</div>' +
        '<div class="cookie-buttons">' +
            '<button type="button" data-cookies="accept" data-i18n="cookies.accept">Приемам всички</button>' +
            '<button type="button" data-cookies="refuse" data-i18n="cookies.refuse">Отказвам</button>' +
            '<button type="button" class="cookie-plain" data-cookies="choose" data-i18n="cookies.choose">Избор</button>' +
            '<button type="button" class="cookie-plain" data-cookies="save" data-i18n="cookies.save" hidden>Запазване на избора</button>' +
        '</div>';

    var cookieWindow;

    function buildCookieWindow() {
        cookieWindow = document.createElement('section');
        cookieWindow.className = 'cookie-window';
        cookieWindow.setAttribute('role', 'region');
        cookieWindow.setAttribute('aria-label', 'Cookies');
        cookieWindow.hidden = !!activeConsent;
        cookieWindow.innerHTML = COOKIE_WINDOW;
        document.body.appendChild(cookieWindow);
    }

    function showCookieOptions() {
        ['analytics', 'marketing'].forEach(function (name) {
            cookieWindow.querySelector('[name=' + name + ']').checked = !!(activeConsent && activeConsent[name]);
        });
        cookieWindow.querySelector('.cookie-options').hidden = false;
        cookieWindow.querySelector('[data-cookies=choose]').hidden = true;
        cookieWindow.querySelector('[data-cookies=save]').hidden = false;
    }

    document.addEventListener('click', function (event) {
        if (event.target.closest('[data-cookie-settings]')) {
            event.preventDefault();
            showCookieOptions();
            cookieWindow.hidden = false;
            cookieWindow.querySelector('[name=analytics]').focus();
            return;
        }
        var button = event.target.closest('[data-cookies]');
        if (!button) return;
        var answer = button.getAttribute('data-cookies');
        if (answer === 'choose') { showCookieOptions(); return; }
        cookieWindow.hidden = true;
        if (answer === 'save') {
            saveConsent(cookieWindow.querySelector('[name=analytics]').checked, cookieWindow.querySelector('[name=marketing]').checked);
        } else {
            saveConsent(answer === 'accept', answer === 'accept');
        }
    });

    // ---------------------------------------------------------------- Language

    /*
     * data-i18n="key"              translates the content of an element
     * data-i18n-placeholder="key"  translates the placeholder of a form field
     */
    var root = document.documentElement;
    var bulgarian = new Map();

    function savedLanguage() {
        try { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'bg'; } catch (e) { return 'bg'; }
    }

    function saveLanguage(lang) {
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* storage is blocked */ }
    }

    function translate(selector, attribute, property, lang) {
        document.querySelectorAll(selector).forEach(function (el) {
            var original = bulgarian.get(el) || {};
            if (!(property in original)) original[property] = el[property];
            bulgarian.set(el, original);
            var english = lang === 'en' && window.SITE_EN[el.getAttribute(attribute)];
            el[property] = english || original[property];
        });
    }

    function showLanguage(lang) {
        root.lang = lang;
        translate('title[data-i18n]', 'data-i18n', 'textContent', lang);
        translate('body [data-i18n]', 'data-i18n', 'innerHTML', lang);
        translate('[data-i18n-placeholder]', 'data-i18n-placeholder', 'placeholder', lang);
        document.querySelectorAll('[data-lang]').forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('data-lang') === lang);
        });
    }

    // The English texts are downloaded only when somebody needs them.
    function setLanguage(lang, done) {
        if (lang === 'bg' || window.SITE_EN) {
            showLanguage(lang);
            done();
            return;
        }
        addScript('js/en.js', function () { showLanguage('en'); done(); }, function () { showLanguage('bg'); done(); });
    }

    function revealPage() { root.classList.remove('lang-loading'); }

    // Don't show Bulgarian for a moment to visitors who chose English.
    if (savedLanguage() === 'en') root.classList.add('lang-loading');

    document.addEventListener('DOMContentLoaded', function () {
        buildCookieWindow();
        setLanguage(savedLanguage(), revealPage);
    });

    document.addEventListener('click', function (event) {
        var link = event.target.closest('[data-lang]');
        if (!link) return;
        event.preventDefault();
        var lang = link.getAttribute('data-lang');
        saveLanguage(lang);
        setLanguage(lang, revealPage);
    });
})();
