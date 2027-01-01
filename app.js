'use strict';

// Rows: place, map x, map y, church, GeneAtlas page
const parishes = [
    ['Klovainiai', 140.8, 166.7, 'Klovainių Švč. Trejybės bažnyčia', 'klovainiu-svc-trejybes-baznycia'],
    ['Krekenava', 177.2, 344.8, 'Krekenavos Švč. M. Marijos Ėmimo į dangų bazilika', 'krekenavos-svc-m-marijos-emimo-i-dangu-bazilika'],
    ['Kupiškis', 404.5, 209.0, 'Kupiškio Kristaus Žengimo į dangų bažnyčia', 'kupiskio-kristaus-zengimo-i-dangu-baznycia'],
    ['Linkuva', 146.2, 97.2, 'Linkuvos Švč. M. Marijos Škaplierinės bažnyčia', 'linkuvos-svc-m-marijos-skaplierines-baznycia'],
    ['Paįstrys', 239.6, 208.1, 'Paįstrio Švč. M. Marijos Globos bažnyčia', 'paistrio-svc-m-marijos-globos-baznycia'],
    ['Pakruojis', 116.5, 145.8, 'Pakruojo šv. Jono Krikštytojo bažnyčia', 'pakruojo-sv-jono-krikstytojo-baznycia'],
    ['Panemunis', 480.8, 108.6, 'Panemunio Švč. Trejybės bažnyčia', 'panemunio-svc-trejybes-baznycia'],
    ['Panevėžys', 245.8, 258.0, 'Panevėžio (šv. Stanislovo) Kristaus Karaliaus katedra', 'panevezio-stanislovo-kristaus-karaliaus-katedra'],
    ['Panevėžys', 245.8, 258.0, 'Panevėžio šv. apaštalų Petro ir Pauliaus bažnyčia', 'panevezio-sv-apastalu-petro-ir-povilo-baznycia'],
    ['Raguvėlė', 323.6, 292.6, 'Raguvėlės šv. diakono Stepono bažnyčia', 'raguveles-sv-diakono-stepono-baznycia'],
    ['Raguva', 312.8, 334.4, 'Raguvos Švč. M. Marijos Ėmimo į dangų bažnyčia', 'raguvos-svc-m-marijos-emimo-i-dangu-baznycia'],
    ['Ramygala', 230.4, 357.1, 'Ramygalos šv. Jono Krikštytojo bažnyčia', 'ramygalos-sv-jono-krikstytojo-baznycia'],
    ['Rokiškis', 561.9, 154.9, 'Rokiškio šv. apaštalo evangelisto Mato bažnyčia', 'rokiskio-sv-apastalo-evangelisto-mato-baznycia'],
    ['Rozalimas', 123.6, 185.3, 'Rozalimo Švč. M. Marijos Vardo bažnyčia', 'rozalimo-svc-m-marijos-vardo-baznycia'],
    ['Subačius', 345.6, 242.1, 'Subačiaus Švč. Trejybės bažnyčia', 'subaciaus-svc-trejybes-baznycia'],
    ['Surdegis', 360.4, 286.7, 'Surdegio Švč. M. Marijos Ėmimo į dangų bažnyčia', 'surdegio-svc-m-marijos-emimo-i-dangu-baznycia'],
    ['Šeduva', 91.1, 250.3, 'Šeduvos Šv. Kryžiaus Atradimo bažnyčia', 'seduvos-sv-kryziaus-atradimo-baznycia'],
    ['Troškūnai', 376.1, 324.4, 'Troškūnų Švč. Trejybės bažnyčia', 'troskunu-svc-trejybes-baznycia'],
    ['Vadokliai', 273.7, 366.2, 'Vadoklių Švč. Jėzaus Širdies bažnyčia', 'vadokliu-svc-jezaus-sirdies-baznycia'],
    ['Žemaitkiemis', 404.0, 451.6, 'Žemaitkiemio šv. Kazimiero bažnyčia', 'zemaitkiemio-sv-kazimiero-baznycia'],
];
const SVG = 'http://www.w3.org/2000/svg';
const labelLeft = [
    'Krekenava',
    'Paįstrys',
    'Pakruojis',
    'Panemunis',
    'Raguva',
    'Raguvėlė',
    'Ramygala',
    'Rokiškis',
    'Rozalimas',
];

function initNavigation() {
    const buttons = [...document.querySelectorAll('.control')];
    let activeButton = document.querySelector('.active-btn');
    let activeSection = document.querySelector('.active');
    const open = (button) => {
        activeButton.classList.remove('active-btn');
        activeButton.removeAttribute('aria-current');
        activeSection.classList.remove('active');
        activeButton = button;
        activeSection = document.getElementById(button.dataset.id);
        activeButton.classList.add('active-btn');
        activeButton.setAttribute('aria-current', 'true');
        activeSection.classList.add('active');
        window.scrollTo(0, 0);
    };
    buttons.forEach((button) => {
        button.addEventListener('click', () => open(button));
    });
}

function initTheme() {
    document.querySelector('.theme-btn').addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
    });
}

function initCvMenus() {
    const closeMenus = (except) => {
        document.querySelectorAll('.cv-menu[open]').forEach((menu) => {
            if (menu !== except) menu.open = false;
        });
    };
    document.addEventListener('click', (e) => {
        closeMenus(e.target.closest('.cv-menu'));
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenus();
    });
}

function initParishExplorer() {
    const markers = document.getElementById('parish-markers');
    const list = document.getElementById('parish-list');
    const count = document.getElementById('parish-count');
    const search = document.getElementById('parish-search');
    // Lets "kupiskis" find "Kupiškis"
    const plain = (text) =>
        text
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();
    const markerFor = {};
    const highlight = (place) => {
        Object.keys(markerFor).forEach((name) => {
            markerFor[name].classList.toggle('is-picked', name === place);
        });
        [...list.children].forEach((item) => {
            item.classList.toggle('is-picked', item.dataset.place === place);
        });
    };
    parishes.forEach(([place, x, y, church, page]) => {
        const item = document.createElement('li');
        item.dataset.place = place;
        item.dataset.search = plain(place + ' ' + church);
        const link = document.createElement('a');
        link.href = 'https://www.geneatlas.lt/object/lt/' + page;
        link.target = '_blank';
        link.rel = 'noopener';
        const name = document.createElement('strong');
        name.textContent = place;
        const detail = document.createElement('span');
        detail.lang = 'lt';
        detail.textContent = church;
        link.append(name, detail);
        item.append(link);
        item.addEventListener('mouseenter', () => highlight(place));
        link.addEventListener('focus', () => highlight(place));
        list.append(item);

        if (markerFor[place]) return;
        const marker = document.createElementNS(SVG, 'g');
        marker.setAttribute('class', 'parish-marker');
        marker.setAttribute('transform', `translate(${x} ${y})`);
        marker.setAttribute('tabindex', '0');
        marker.setAttribute('role', 'button');
        marker.setAttribute('aria-label', place);
        const hit = document.createElementNS(SVG, 'circle');
        hit.setAttribute('class', 'parish-hit');
        hit.setAttribute('r', 16);
        const dot = document.createElementNS(SVG, 'circle');
        dot.setAttribute('r', 7);
        const label = document.createElementNS(SVG, 'text');
        const left = labelLeft.includes(place);
        label.setAttribute('x', left ? -12 : 12);
        label.setAttribute('y', place === 'Ramygala' ? 19 : 5);
        if (left) label.setAttribute('text-anchor', 'end');
        label.textContent = place;
        marker.append(hit, dot, label);
        const pick = () => {
            search.value = '';
            filterParishes();
            highlight(place);
            const first = list.querySelector('.is-picked');
            // Scroll the list only, not the page
            list.scrollTop = first.offsetTop - list.offsetTop;
        };
        marker.addEventListener('click', pick);
        marker.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            pick();
        });
        markerFor[place] = marker;
        markers.append(marker);
    });
    function filterParishes() {
        const query = plain(search.value.trim());
        const found = new Set();
        let shown = 0;
        [...list.children].forEach((item) => {
            item.hidden = !item.dataset.search.includes(query);
            if (item.hidden) return;
            shown += 1;
            found.add(item.dataset.place);
        });
        Object.keys(markerFor).forEach((name) => {
            markerFor[name].classList.toggle('is-dimmed', !found.has(name));
        });
        count.textContent = `${shown} of ${parishes.length} parishes`;
    }
    search.addEventListener('input', () => {
        highlight(null);
        filterParishes();
    });
    filterParishes();
}

function initPhotoViewer() {
    const dialog = document.getElementById('photo-dialog');
    const photos = [...document.querySelectorAll('[data-photo]')];
    let current = 0;
    const showPhoto = (index) => {
        current = (index + photos.length) % photos.length;
        const image = dialog.querySelector('img');
        image.src = photos[current].dataset.photo;
        image.alt = photos[current].querySelector('img').alt;
        dialog.querySelector('p').textContent =
            photos[current].querySelector('.photo-caption').textContent;
    };
    photos.forEach((button, index) => {
        button.addEventListener('click', () => {
            showPhoto(index);
            dialog.showModal();
        });
    });
    dialog.addEventListener('click', (e) => {
        const step = e.target.closest('[data-step]');
        if (step) showPhoto(current + Number(step.dataset.step));
        else if (e.target === dialog || e.target.closest('[data-close]'))
            dialog.close();
    });
    dialog.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') showPhoto(current - 1);
        if (e.key === 'ArrowRight') showPhoto(current + 1);
    });
}

// The site has no server, so the form hands the message to the visitor's email app
function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const value = (name) => data.get(name).trim();
        const body = `${value('message')}\n\n${value('name')}\n${value('email')}`;
        window.location.href =
            'mailto:mkrivickas@gmail.com?subject=' +
            encodeURIComponent(value('subject')) +
            '&body=' +
            encodeURIComponent(body.replace(/\r?\n/g, '\r\n'));
        status.textContent =
            'Your email app should open with the message ready. Press Send there. If nothing opens, please write to mkrivickas@gmail.com.';
    });
}

initNavigation();
initTheme();
initCvMenus();
initParishExplorer();
initPhotoViewer();
initContactForm();
