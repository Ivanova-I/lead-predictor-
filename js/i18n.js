// ===== LeadPredictor — language and currency switching =====

(function () {
    const TRANSLATIONS = {
        en: {
            language: 'Language',
            currency: 'Currency',
            campaignStart: 'Campaign Start',
            campaignEnd: 'Campaign End',
            totalRevenue: 'Total Revenue',
            avgOrderValue: 'Avg. Order Value',
            prospects: 'Prospects',
            leads: 'Leads',
            customers: 'Customers',
            leadRate: 'Lead Response Rate',
            prospectRate: 'Prospect Response Rate',
            month: 'Month',
            months: 'Months',
            people: 'people',
            errorDates: 'Campaign End must be after Campaign Start.',
            errorNumbers: 'Revenue and order value must be greater than 0.',
        },
        bg: {
            language: 'Език',
            currency: 'Валута',
            campaignStart: 'Начало на кампанията',
            campaignEnd: 'Край на кампанията',
            totalRevenue: 'Общ оборот',
            avgOrderValue: 'Средна стойност на поръчка',
            prospects: 'Контакти',
            leads: 'Потенциални клиенти',
            customers: 'Клиенти',
            leadRate: 'Процент отговори от потенциални клиенти',
            prospectRate: 'Процент отговори от контакти',
            month: 'Месец',
            months: 'Месеци',
            people: 'души',
            errorDates: 'Краят на кампанията трябва да е след началото.',
            errorNumbers: 'Оборотът и стойността на поръчката трябва да са над 0.',
        },
    };

    const CURRENCY_SYMBOLS = {
        USD: '$',
        EUR: '€',
        GBP: '£',
        BGN: 'лв.',
    };

    const languageSelect = document.getElementById('language');
    const currencySelect = document.getElementById('currency');

    let currentLanguage = 'en';

    // Returns the text for a key in the current language.
    function translate(key) {
        return TRANSLATIONS[currentLanguage][key] ?? TRANSLATIONS.en[key] ?? key;
    }

    function applyLanguage(language) {
        currentLanguage = TRANSLATIONS[language] ? language : 'en';
        document.documentElement.lang = currentLanguage;

        document.querySelectorAll('[data-i18n]').forEach((element) => {
            element.textContent = translate(element.dataset.i18n);
        });

        document.dispatchEvent(new CustomEvent('language-changed', {
            detail: { language: currentLanguage },
        }));
    }

    function applyCurrency(code) {
        const symbol = CURRENCY_SYMBOLS[code] ?? '$';
        document.querySelectorAll('.currency-symbol').forEach((element) => {
            element.textContent = symbol;
        });
    }

    languageSelect.addEventListener('change', () => applyLanguage(languageSelect.value));
    currencySelect.addEventListener('change', () => applyCurrency(currencySelect.value));

    window.LP_T = translate;

    applyLanguage(languageSelect.value);
    applyCurrency(currencySelect.value);
})();
