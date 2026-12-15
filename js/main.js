const navItems = [
  ['Home', 'index.html'], ['About ALM', 'about.html'], ['Leadership', 'leadership.html'], ['News & Events', 'news-events.html'], ['Membership', 'membership.html']
];
const pageLinks = [['Resources', 'resources.html'], ['Opportunities', 'opportunities.html'], ['Community Support', 'community-support.html'], ['Gallery', 'gallery.html']];
const currentPage = location.pathname.split('/').pop() || 'index.html';
const header = `
<div class="topbar">
<div class="container"><span>☎ <a href="tel:+231880423591">+231 880 423 591</a> / <a href="tel:+250794116751">+250 794 116 751</a></span><span>✉ <a href="mailto:almofficial45@gmail.com">almofficial45@gmail.com</a></span><span>⌖ Musanze, Northern Province, Rwanda</span></div></div>
<header class="site-header"><div class="container nav-wrap"><a class="brand" href="index.html"><img src="assets/images/logo.png" alt="Association of Liberians in Musanze" class="brand-logo"></a><button class="menu-toggle" aria-label="Open navigation" aria-expanded="false">☰</button><nav class="nav-links" aria-label="Main navigation">${navItems.map(([n, u]) => `<a class="${currentPage === u ? 'active' : ''}" href="${u}">${n}</a>`).join('')}<div class="dropdown"><a class="drop-btn" href="resources.html">Pages ▾</a><div class="dropdown-menu">${pageLinks.map(([n, u]) => `<a href="${u}" class="${currentPage === u ? 'active' : ''}">${n}</a>`).join('')}</div></div><a class="${currentPage === 'contact.html' ? 'active' : ''}" href="contact.html">Contact Us</a></nav></div></header>`;
const footer = `<footer class="site-footer"><div class="container"><div class="footer-grid"><div><h3>ASSOCIATION OF LIBERIANS IN MUSANZE</h3><p>Together We Rise. Building Unity, Strengthening Institutions, and Advancing Community Development.</p></div><div><h3>Explore</h3><ul class="footer-links"><li><a href="about.html">About ALM</a></li><li><a href="leadership.html">Leadership</a></li><li><a href="news-events.html">News & Events</a></li><li><a href="membership.html">Membership</a></li></ul></div><div><h3>Useful Pages</h3><ul class="footer-links"><li><a href="resources.html">Resources</a></li><li><a href="opportunities.html">Opportunities</a></li><li><a href="community-support.html">Community Support</a></li><li><a href="gallery.html">Gallery</a></li></ul></div><div><h3>Contact</h3><p><a href="tel:+231880423591">+231 880 423 591</a><br><a href="tel:+250794116751">+250 794 116 751</a><br><a href="mailto:almofficial45@gmail.com">almofficial45@gmail.com</a><br>Musanze, Rwanda</p></div></div><div class="copyright"><span>© <span id="year"></span> Association of Liberians in Musanze. All rights reserved.</span><span>Strong communities are built through strong institutions.</span></div></div></footer>`;
document.getElementById('site-header')?.insertAdjacentHTML('afterbegin', header);
document.getElementById('site-footer')?.insertAdjacentHTML('afterbegin', footer);
document.getElementById('year')?.append(document.createTextNode(new Date().getFullYear()));
const toggle = document.querySelector('.menu-toggle'); const nav = document.querySelector('.nav-links'); toggle?.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = open ? '✕' : '☰' });
// These forms open the visitor's email app. Connect a secure backend to store submissions online.
document.querySelectorAll('[data-email-form]').forEach(form => form.addEventListener('submit', e => { e.preventDefault(); const data = new FormData(form); const subject = encodeURIComponent(data.get('subject') || 'ALM Website Inquiry'); const body = encodeURIComponent([...data.entries()].map(([k, v]) => `${k}: ${v}`).join('\n')); location.href = `mailto:almofficial45@gmail.com?subject=${subject}&body=${body}` }));

// ALM MEMBERSHIP STATISTICS COUNTERS
document.addEventListener("DOMContentLoaded", function () {
    const counters = document.querySelectorAll(".counter");
    counters.forEach(counter => {
        const target = Number(counter.dataset.target);
        const duration = 2000;
        const startTime = performance.now();
        function updateCounter(currentTime) {
            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );
            const currentNumber = Math.floor(target * progress);
            counter.textContent = currentNumber.toLocaleString();
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        }
        requestAnimationFrame(updateCounter);
    });
});