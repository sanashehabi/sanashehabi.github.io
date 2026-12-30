// ---------- Tabs ----------
// Each tab is a <section class="page"> whose id matches its link (#research, #awards...).
const pages = document.querySelectorAll('.page');
const links = document.querySelectorAll('nav a');
const video = document.getElementById('scene-video');
const toggle = document.getElementById('video-toggle');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

function showPage(isClick) {
    const id = location.hash.slice(1);
    if (id === 'main') return; // "Skip to content" link
    const page = [...pages].find(p => p.id === id) || pages[0];

    pages.forEach(p => p.classList.toggle('active', p === page));
    links.forEach(a => {
        if (a.hash === '#' + page.id) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
    });

    const heading = page.querySelector('.page-head h1');
    document.title = heading ? heading.textContent + ' | Sana Shehabi' : 'Sana Shehabi | UC Santa Barbara';
    if (isClick && heading) heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);

    // The video only runs while the Research tab is open
    if (page.id === 'research' && !calm) video.play().catch(() => {});
    else video.pause();
}

// ---------- Video play/pause ----------
toggle.addEventListener('click', () => video.paused ? video.play().catch(() => {}) : video.pause());
video.addEventListener('play', () => { toggle.textContent = 'Pause'; });
video.addEventListener('pause', () => { toggle.textContent = 'Play'; });

// ---------- Eye movements over the headshot ----------
// Plays once when the page opens, and again when someone hovers over or taps the photo.
const portrait = document.getElementById('portrait');
function playEyeMovements() {
    portrait.classList.remove('play');
    void portrait.offsetWidth;
    portrait.classList.add('play');
}
portrait.addEventListener('pointerenter', playEyeMovements);

window.addEventListener('hashchange', () => showPage(true));
showPage(false);
playEyeMovements();
