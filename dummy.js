/* Toggle Style Switcher */

const styleSwitcherToggle = document.querySelector('.style-switcher-toggler');
styleSwitcherToggle.addEventListener('click', () => { 
    document.querySelector('.style-switcher').classList.toggle('open'); 
});

window.addEventListener('scroll', () => { 
    if(document.querySelector('.style-switcher').classList.contains('open')) { 
        document.querySelector('.style-switcher').classList.remove('open'); 
    } 
});

const alternateStyles = document.querySelectorAll('.alternate-style');
function setActiveStyle(color) {
    alternateStyles.forEach((style) => {
        if(color === style.getAttribute('title')) { 
            style.removeAttribute('disabled'); 
        } else { 
            style.setAttribute('disabled', 'true'); 
        }
    });
}

/* Dark/Light Mode */

const dayNight = document.querySelector('.day-night');
dayNight.addEventListener('click', () => {
    dayNight.querySelector('i').classList.toggle('fa-sun');
    dayNight.querySelector('i').classList.toggle('fa-moon');
    document.body.classList.toggle('dark');
});

window.addEventListener('load', () => {
    if(document.body.classList.contains('dark')) { 
        dayNight.querySelector('i').classList.add('fa-sun'); 
    } else { 
        dayNight.querySelector('i').classList.add('fa-moon'); 
    }
});

/* Typing Animation */

if (typeof Typed !== 'undefined') {
    var typed = new Typed('.typing', { 
        strings: ["", "Web Designer", "Web Developer", "Frontend designer"], 
        typeSpeed: 100, 
        Backspeed: 60, 
        loop: true 
    });
}

/* Changing Aside Active Link */

const nav = document.querySelector('.nav');
const navList = nav.querySelectorAll('li');
const totalNavList = navList.length;
const allSection = document.querySelectorAll('.section');
const totalSection = allSection.length;

for(let i = 0; i < totalNavList; i++) {
    const a = navList[i].querySelector('a');
    a.addEventListener('click', function(e){
        e.preventDefault();
        navigateToSectionLink(this);

        if(window.innerWidth >= 768 && window.innerWidth < 1200) {
            asideSectionTogglerBtn();
        }
    });
}

function navigateToSectionLink(element) {
    removeBackSection();
    for(let j = 0; j < totalNavList; j++) {
        if(navList[j].querySelector('a').classList.contains('active')) {
            addBackSection(j);
        }
        navList[j].querySelector('a').classList.remove('active');
    }
    updateNav(element);
    showSection(element);
}

function addBackSection(num) { 
    allSection[num].classList.add('back-section'); 
}

function removeBackSection(){
    for( let i = 0; i < totalSection; i++){ 
        allSection[i].classList.remove('back-section'); 
    }
}

function showSection(element){
    for( let i = 0; i < totalSection; i++){ 
        allSection[i].classList.remove('active'); 
    }

    const target = element.getAttribute("href").split("#")[1];
    const targetEl = document.querySelector('#' + target);
    if(targetEl) {
        targetEl.classList.add('active');
        targetEl.scrollTop = 0;
    }
}

function updateNav(element){
    const target = element.getAttribute('href').split('#')[1];
    for(let i = 0; i < totalNavList; i++){
        const desktopLink = navList[i].querySelector('a');
        desktopLink.classList.remove('active');
        if(target === desktopLink.getAttribute('href').split('#')[1]) {
            desktopLink.classList.add('active');
        }
    }

    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach((link) => {
        link.classList.toggle('active', target === link.getAttribute('href').split('#')[1]);
    });
}

document.querySelector('.hire-me').addEventListener('click', function(e){
    e.preventDefault();
    const sectionIndex = this.getAttribute('data-section-index');
    showSection(this);
    updateNav(this);
    removeBackSection();
    addBackSection(sectionIndex);
    const contactSection = document.querySelector('#contact');
    if (contactSection) contactSection.scrollTop = 0;
});

/* Activating Tablet/Desktop Aside Mobile Toggle (768px - 1199px) */

const navTogglerBtn = document.querySelector('.nav-toggler');
const aside = document.querySelector('.aside');

navTogglerBtn.addEventListener('click', () => {
    asideSectionTogglerBtn();
});

function asideSectionTogglerBtn(){
    aside.classList.toggle('open');
    navTogglerBtn.classList.toggle('open');
    for(let i = 0; i < totalSection; i++) {
        allSection[i].classList.toggle('open');
    }
    const socials = document.querySelector('.bottom-left-socials');
    if (socials) socials.classList.toggle('open');
}

function closeAsideMenu() {
    aside.classList.remove('open');
    navTogglerBtn.classList.remove('open');
    for(let i = 0; i < totalSection; i++) {
        allSection[i].classList.remove('open');
    }
    const socials = document.querySelector('.bottom-left-socials');
    if (socials) socials.classList.remove('open');
}

// Close tablet sidebar when clicking outside
document.addEventListener('click', (e) => {
    if (window.innerWidth >= 768 && window.innerWidth < 1200 && aside.classList.contains('open')) {
        if (!aside.contains(e.target) && !navTogglerBtn.contains(e.target)) {
            asideSectionTogglerBtn();
        }
    }
});

/* Modern Mobile Navbar (< 768px) */

(function initMobileNavbar() {
    const hamburgerBtn = document.getElementById('mobileHamburger');
    const drawer = document.getElementById('mobileNavDrawer');
    const backdrop = document.getElementById('mobileNavBackdrop');
    const mobileLogo = document.querySelector('.mobile-logo');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (!hamburgerBtn || !drawer || !backdrop) return;

    let isMenuOpen = false;
    const desktopBreakpoint = window.matchMedia('(min-width: 768px)');

    function setMenuState(open) {
        if (isMenuOpen === open) return;
        isMenuOpen = open;

        hamburgerBtn.classList.toggle('open', open);
        drawer.classList.toggle('open', open);
        backdrop.classList.toggle('open', open);

        document.documentElement.classList.toggle('mobile-menu-open', open);
        document.body.classList.toggle('mobile-menu-open', open);

        hamburgerBtn.setAttribute('aria-expanded', String(open));
        hamburgerBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
        drawer.setAttribute('aria-hidden', String(!open));
        backdrop.setAttribute('aria-hidden', String(!open));

        if (open) {
            const styleSwitcher = document.querySelector('.style-switcher');
            if (styleSwitcher && styleSwitcher.classList.contains('open')) {
                styleSwitcher.classList.remove('open');
            }
        }
    }

    hamburgerBtn.addEventListener('click', () => {
        setMenuState(!isMenuOpen);
    });

    backdrop.addEventListener('click', () => {
        setMenuState(false);
    });

    mobileLinks.forEach((link) => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            navigateToSectionLink(this);
            setMenuState(false);
        });
    });

    if (mobileLogo) {
        mobileLogo.addEventListener('click', function (e) {
            e.preventDefault();
            navigateToSectionLink(this);
            setMenuState(false);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isMenuOpen) {
            setMenuState(false);
            hamburgerBtn.focus();
        }
    });

    function handleBreakpointChange(e) {
        if (e.matches) {
            setMenuState(false);
        } else {
            closeAsideMenu();
        }
    }

    if (desktopBreakpoint.addEventListener) {
        desktopBreakpoint.addEventListener('change', handleBreakpointChange);
    } else if (desktopBreakpoint.addListener) {
        desktopBreakpoint.addListener(handleBreakpointChange);
    }
})();
