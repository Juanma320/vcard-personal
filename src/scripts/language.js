import { translations } from '../data/translations.js';

class LanguageManager {
    constructor() {
        this.currentLanguage = localStorage.getItem('language') || 'es';
        this.init();
    }

    init() {
        this.updateLanguage(this.currentLanguage);
        this.setupLanguageToggle();
    }

    updateLanguage(lang) {
        this.currentLanguage = lang;
        localStorage.setItem('language', lang);

        // Update language button
        const languageToggle = document.getElementById('language-toggle');
        if (languageToggle) {
            languageToggle.textContent = lang.toUpperCase();
        }

        // Update all translatable elements
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const value = translations[lang] && translations[lang][key];

            if (Array.isArray(value)) {
                const listType = element.dataset.list || 'tags';
                element.innerHTML = '';

                if (listType === 'tags') {
                    value.forEach(item => {
                        const span = document.createElement('span');
                        span.className = 'text-gray-300 bg-neutral-700 px-3 py-2 rounded-lg text-sm';
                        span.textContent = item;
                        element.appendChild(span);
                    });
                } else if (listType === 'ul') {
                    const ul = document.createElement('ul');
                    ul.className = 'list-disc list-inside text-gray-400 space-y-1';
                    value.forEach(item => {
                        const li = document.createElement('li');
                        li.textContent = item;
                        ul.appendChild(li);
                    });
                    element.appendChild(ul);
                } else {
                    element.textContent = value.join(', ');
                }
            } else if (typeof value === 'string') {
                element.textContent = value;
            } else {
                element.textContent = '';
            }
        });

        // Update aria-labels
        document.querySelectorAll('[data-i18n-aria]').forEach(element => {
            const key = element.getAttribute('data-i18n-aria');
            if (translations[lang] && translations[lang][key]) {
                element.setAttribute('aria-label', translations[lang][key]);
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                element.setAttribute('placeholder', translations[lang][key]);
            }
        });

        // Update tooltips
        document.querySelectorAll('[data-i18n-aria]').forEach(element => {
            const key = element.getAttribute('data-i18n-aria');
            if (translations[lang] && translations[lang][key]) {
                element.setAttribute('data-tooltip', translations[lang][key]);
            }
        });
    }

    setupLanguageToggle() {
        const languageToggle = document.getElementById('language-toggle');
        if (languageToggle) {
            languageToggle.addEventListener('click', () => {
                const newLang = this.currentLanguage === 'es' ? 'en' : 'es';
                this.updateLanguage(newLang);
            });
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LanguageManager();
});

export default LanguageManager;