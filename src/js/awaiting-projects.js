import { awaitingProjectsTranslations } from './site-content.js';
import { renderMenu, initMenu } from './components/menu.js';
import { renderFooter } from './components/footer.js';
import { applyTranslations, initLanguageSwitcher } from './components/language.js';

const menuWrapper = document.getElementById('nav-wrapper');
const menuButton = document.getElementById('menu-btn');
const footer = document.getElementById('site-footer');
const menu = initMenu({ wrapper: menuWrapper, button: menuButton });

renderMenu(menuWrapper, [
    { href: '/', key: 'nav_about' },
    { href: '/project', key: 'nav_projects', active: true },
    { href: '/#contact', key: 'nav_contact' }
]);
renderFooter(footer);

function applyLanguage(language) {
    applyTranslations(awaitingProjectsTranslations, language);
}

initLanguageSwitcher({ onChange: applyLanguage });
applyLanguage('en');
