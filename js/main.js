const defaultLang = 'he';

document.addEventListener('DOMContentLoaded', () => {
    console.log('Caravan Store Loaded');

    // Initialize Language
    const currentLang = localStorage.getItem('site_lang') || defaultLang;
    setLanguage(currentLang);

    // Language Toggle Listener
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const activeLang = localStorage.getItem('site_lang') || defaultLang;
            const targetLang = activeLang === 'he' ? 'ar' : 'he';
            setLanguage(targetLang);
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});

function setLanguage(lang) {
    localStorage.setItem('site_lang', lang);
    document.documentElement.setAttribute('lang', lang);
    // RTL is constant for HE/AR, but good practice to set it
    document.documentElement.setAttribute('dir', 'rtl');

    // Update Text
    const data = translations[lang];
    if (!data) return;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (data[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = data[key];
            } else {
                el.textContent = data[key];
            }
        }
    });



    // Update Toggle Button Text explicitly if needed, though data-i18n handles it
    // But we might want it to say "Switch to Arabic" when in Hebrew, etc.
    // The data-i18n="nav_lang_toggle" should handle this if the dictionary is correct.
}
document.addEventListener('DOMContentLoaded', function () {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
