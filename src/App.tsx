import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, Lenis, SplitType } from './vendor/motion.js';

import heroCafe from './assets/hero-cafe.jpg';
import cafeHall from './assets/cafe-hall.jpg';
import cafePack from './assets/cafe-pack.jpg';
import khatibApp from './assets/khatib-app.jpg';
import hallsCover from './assets/halls-cover.jpg';
import keyvana from './assets/keyvana.jpg';
import habat from './assets/habat.jpg';
import hammer from './assets/hammer.jpg';
import eskandarany from './assets/eskandarany.jpg';
import casual from './assets/casual.jpg';
import walid from './assets/walid.jpg';
import shawkyFacade from './assets/shawky-facade.jpg';
import shawkyBooth from './assets/shawky-booth.jpg';
import uniqueBoard from './assets/unique-board.jpg';
import dreamMarble from './assets/dream-marble.jpg';
import charStand from './assets/char-stand.webp';
import charPresent from './assets/char-present.webp';
import charPhone from './assets/char-phone.webp';
import charThink from './assets/char-think.webp';
import logoMark from './assets/logo-mark.png';
import logoWord from './assets/logo-word.png';
import logoFull from './assets/logo-full.png';
import favicon from './assets/favicon.png';
import portrait from './assets/portrait.jpg';

/* ------------------------------------------------------------------ */
/* data                                                               */
/* ------------------------------------------------------------------ */

type ArtKind = 'brand' | 'three' | 'build';

const services: Array<{
    n: string;
    tag: string;
    title: string;
    body: string;
    tags: string[];
    art: ArtKind;
    bg: string;
    alt: string;
}> = [
    {
        n: '01',
        tag: 'BRANDING',
        title: 'الهوية البصرية',
        body: 'اللوجو لوحده مش هوية. الهوية إن كل حاجة تطلع من نفس الفكرة: العلامة، الألوان، الخطوط، وتطبيقاتها على المحل والورق والموبايل.',
        tags: ['لوجو', 'نظام ألوان', 'خطوط', 'دليل هوية', 'تطبيقات'],
        art: 'brand',
        bg: uniqueBoard,
        alt: 'لوحة هوية Unique Design — لوجو وألوان وخطوط وتطبيقات',
    },
    {
        n: '02',
        tag: '3D VISUAL',
        title: 'التصوّر 3D',
        body: 'أبني المساحة في 3ds Max وأطلّع منها رندر يوريك المشروع قبل ما يتنفّذ: زوايا، إضاءة، وخامات حقيقية.',
        tags: ['3ds Max', 'موديل', 'رندر', 'إضاءة', 'كاميرا'],
        art: 'three',
        bg: cafeHall,
        alt: 'رندر 3D لصالة قهوة زمان — طاولات وإضاءة وخامات',
    },
    {
        n: '03',
        tag: 'EXECUTION',
        title: 'التنفيذ على الأرض',
        body: 'اللوحات اللي بتتبني منها: مقاسات وخامات وتفاصيل كل قطعة، وإشراف على الورشة لحد ما المشروع يفتح.',
        tags: ['واجهات', 'تشطيبات', 'وركشوب شيت', 'خامات', 'إشراف'],
        art: 'build',
        bg: shawkyFacade,
        alt: 'واجهة شوقي جروب منفّذة بالليل — كلادينج وحروف مضيئة',
    },
];

const projects = [
    { n: '01', cat: 'كافيه', title: 'قهوة زمان', year: '2026', note: 'هوية كاملة، تغليف، وتشطيبات وديكور للمكان', img: cafePack, pos: 'center 42%', alt: 'تغليف قهوة زمان — شنطة وعلبة وكوب بلوجو المشروع' },
    { n: '02', cat: 'محلات', title: 'محلات الخطيب', year: '2026', note: 'ديور، بيانكو، الخطيب ستور — هوية ونظام تشغيل للمحلات', img: khatibApp, pos: 'center 38%', alt: 'شاشة تقارير مبيعات محلات الخطيب على الموبايل' },
    { n: '03', cat: 'قاعات أفراح', title: 'القصر الذهبي والميراج', year: '2026', note: 'تصوّر بصري وعرض إدارة القاعات والحجوزات', img: hallsCover, pos: 'center 26%', alt: 'غلاف عرض قاعات القصر الذهبي والميراج VIP' },
    { n: '04', cat: 'هوية شركة', title: 'كيڤانا', year: '2026', note: 'هوية شركة استضافة شقق — لوجو ونظام وتطبيقات', img: keyvana, pos: 'center', alt: 'لوحة هوية كيڤانا — لوجو وألوان ومطبوعات' },
    { n: '05', cat: 'واجهات', title: 'هامر', year: '2025', note: 'هوية بورتفوليو واجهات كلادينج وحروف بارزة', img: hammer, pos: 'center 46%', alt: 'لوجو هامر برودكشن هاوس بالذهبي على أسود' },
    { n: '06', cat: 'قهوة', title: 'حبات البن', year: '2025', note: 'هوية محمصة قهوة — تغليف وأكواب ومطبوعات', img: habat, pos: 'center', alt: 'لوحة هوية حبات البن — تغليف وأكواب' },
    { n: '07', cat: 'محلات', title: 'الأسكندراني', year: '2025', note: 'واجهة محل وعلامة مضيئة وتنفيذ على الأرض', img: eskandarany, pos: 'center', alt: 'واجهة محل الأسكندراني الخضراء المنفّذة' },
    { n: '08', cat: 'محلات', title: 'Casual', year: '2025', note: 'واجهة محل ملابس ولوحة إعلانية وحروف بارزة', img: casual, pos: 'center', alt: 'واجهة محل Casual الأزرق مع اللوجو' },
    { n: '09', cat: 'محلات', title: 'Al-Walid Optics', year: '2025', note: 'هوية محل نظارات وواجهة داخلية', img: walid, pos: 'center', alt: 'لوجو الوليد للبصريات وواجهة المحل' },
];

const deliver = [
    { k: 'هوية بصرية كاملة', v: 'لوجو، ألوان، خطوط، دليل استخدام' },
    { k: 'تصوّر 3D', v: 'موديل ورندر بزوايا الحركة' },
    { k: 'لوحات تنفيذ', v: 'مقاسات وخامات وتفاصيل للورشة' },
    { k: 'إشراف لحد التسليم', v: 'من العقد لحد ما المشروع يفتح' },
];

const path = [
    { y: 'البداية', t: 'جرافيك من أيام الكلية', d: 'شغل فريلانس على طول، من البوستر للبراند.' },
    { y: '2021 — 2025', t: 'شوقي جروب', d: 'تصميم وإدارة شغل براندات ومشاريع.' },
    { y: '2024 — الآن', t: 'جينيس', d: 'البراند بتاعي: هوية، 3D، وتنفيذ.' },
    { y: '2025 — الآن', t: 'من الرندر للورشة', d: 'بسلّم لوحات تنفيذ وأقف على الأرض.' },
];

const clients = [
    { n: 'قهوة زمان', c: 'كافيه — القاهرة' },
    { n: 'الخطيب ستور', c: 'تجزئة' },
    { n: 'ديور', c: 'تجزئة' },
    { n: 'بيانكو', c: 'تجزئة' },
    { n: 'كيڤانا', c: 'ضيافة' },
    { n: 'هامر', c: 'واجهات' },
    { n: 'القصر الذهبي', c: 'قاعات' },
    { n: 'الميراج VIP', c: 'قاعات' },
];

/* ------------------------------------------------------------------ */
/* cube faces                                                         */
/* ------------------------------------------------------------------ */

const faceCaps: Record<ArtKind, string[]> = {
    brand: ['LOGO', 'COLOR', 'TYPE', 'GRID', 'SIGN', 'APP'],
    three: ['MODEL', 'WIRE', 'LIGHT', 'MATERIAL', 'CAMERA', 'RENDER'],
    build: ['FACADE', 'MDF', 'PROFILE', 'LIGHT', 'SITE', 'DETAIL'],
};

function FaceArt({ kind, i }: { kind: ArtKind; i: number }) {
    if (kind === 'brand') {
        if (i === 0) return <span className="art art-logo"><i /><b>جينيس</b></span>;
        if (i === 1) return <span className="art art-color"><i /><i /><i /><i /></span>;
        if (i === 2) return <span className="art art-type"><b>أب</b><em>Aa</em></span>;
        if (i === 3) return <span className="art art-grid"><i /><i /><i /><i /><u /></span>;
        if (i === 4) return <span className="art art-sign"><i /><b>قهوة زمان</b></span>;
        return <span className="art art-app"><i><u /><u /><u /></i></span>;
    }
    if (kind === 'three') {
        if (i === 0) return <span className="art art-cube"><i /><i /><i /></span>;
        if (i === 1) return <span className="art art-wire" />;
        if (i === 2) return <span className="art art-light"><i /></span>;
        if (i === 3) return <span className="art art-mat"><i /><i /><i /></span>;
        if (i === 4) return <span className="art art-cam"><i /><i /><i /><i /><b>50mm</b></span>;
        return <span className="art art-render"><i /><b>100%</b></span>;
    }
    if (i === 0) return <span className="art art-facade"><i /><b /><u /></span>;
    if (i === 1) return <span className="art art-mdf"><i /><i /><i /></span>;
    if (i === 2) return <span className="art art-profile" />;
    if (i === 3) return <span className="art art-lamp"><i /></span>;
    if (i === 4) return <span className="art art-site" />;
    return <span className="art art-dim"><i /><b>18mm</b></span>;
}

function Cube({ art }: { art: ArtKind }) {
    return (
        <div className="cube-stage" aria-hidden="true">
            <div className="cube">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className={`face f${i}`}>
                        <FaceArt kind={art} i={i} />
                        <span className="cap">{faceCaps[art][i]}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* app                                                                */
/* ------------------------------------------------------------------ */

export function App() {
    const scroller = useRef<HTMLDivElement>(null);
    const strip = useRef<HTMLDivElement>(null);
    const shell = useRef<HTMLDivElement>(null);
    const clockRef = useRef<HTMLSpanElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const navRef = useRef<HTMLElement>(null);
    const heroRef = useRef<HTMLElement>(null);
    const bigRef = useRef<HTMLParagraphElement>(null);
    const lenisRef = useRef<any>(null);

    /* the hosted frame sizes itself to content, so the page owns a fixed
       viewport box and scrolls inside it; nothing here re-renders React */
    useEffect(() => {
        document.documentElement.lang = 'ar';
        document.documentElement.dir = 'rtl';

        /* brand favicon */
        let icon = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
        if (!icon) {
            icon = document.createElement('link');
            icon.rel = 'icon';
            document.head.appendChild(icon);
        }
        icon.type = 'image/png';
        icon.href = favicon;

        const fit = () => {
            const h = Math.max(420, window.innerHeight);
            if (shell.current) {
                shell.current.style.height = `${h}px`;
                shell.current.style.setProperty('--vh', `${h}px`);
            }
        };
        fit();
        const t1 = setTimeout(fit, 250);
        const t2 = setTimeout(fit, 1200);
        window.addEventListener('resize', fit);

        /* clock */
        const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
        const tick = () => { if (clockRef.current) clockRef.current.textContent = fmt.format(new Date()); };
        tick();
        const clockId = setInterval(tick, 1000);

        return () => { clearTimeout(t1); clearTimeout(t2); window.removeEventListener('resize', fit); clearInterval(clockId); };
    }, []);

    /* gsap + scrolltrigger + lenis + splittype */
    useEffect(() => {
        const root = scroller.current;
        if (!root) return;

        gsap.registerPlugin(ScrollTrigger);

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const splits: any[] = [];
        let lenis: any = null;
        let tick: any = null;
        let alive = true;
        const cleanups: Array<() => void> = [];

        const build = () => {
            try { runBuild(); } catch (err: any) { (window as any).__err = String((err && err.stack) || err); }
        };

        const runBuild = () => {
            (window as any).__m = { gsap, ScrollTrigger, Lenis, SplitType };
            if (!alive) return;
            const bar = progressRef.current;
            const navLinks = navRef.current ? Array.from(navRef.current.querySelectorAll('a')) : [];

            heroRef.current?.classList.add('in');

            /* lenis: wheel is smoothed, touch keeps native momentum */
            if (!reduce) {
                lenis = new Lenis({
                    wrapper: root,
                    content: root,
                    smoothWheel: true,
                    syncTouch: false,
                    duration: 1.05,
                    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                    autoRaf: false,
                });
                lenisRef.current = lenis;
                lenis.on('scroll', ({ progress }: any) => {
                    if (bar) gsap.set(bar, { scaleX: Math.max(0, Math.min(1, progress || 0)) });
                });
                tick = (time: number) => lenis.raf(time * 1000);
                gsap.ticker.add(tick);
                gsap.ticker.lagSmoothing(0);
            }

            ScrollTrigger.defaults({ scroller: root });

            /* hero: splittype per word, masked rise */
            const heroWords: HTMLElement[] = [];
            root.querySelectorAll('.hero-title .line-in').forEach((el) => {
                const sp = new SplitType(el as HTMLElement, { types: 'words' });
                splits.push(sp);
                ((sp as any).words || []).forEach((w: HTMLElement) => {
                    if (/^3D$/i.test((w.textContent || '').trim())) w.classList.add('latin');
                    heroWords.push(w);
                });
            });
            if (!reduce && heroWords.length) {
                gsap.set(heroWords, { yPercent: 115, opacity: 0 });
                gsap.to(heroWords, {
                    yPercent: 0,
                    opacity: 1,
                    duration: 1.15,
                    ease: 'expo.out',
                    stagger: 0.07,
                    delay: 0.12,
                    force3D: true,
                });
            }

            /* hero photo: slow parallax as the first screen leaves */
            const heroImg = root.querySelector<HTMLElement>('.hero-img');
            if (heroImg && !reduce) {
                gsap.fromTo(heroImg, { yPercent: -3 }, {
                    yPercent: 4,
                    ease: 'none',
                    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
                });
                gsap.from('.hero-shot', { opacity: 0, scale: 1.06, duration: 1.6, ease: 'expo.out' });
            }

            /* the character leans with the scroll, a few pixels */
            if (!reduce) {
                gsap.utils.toArray<HTMLElement>('.char').forEach((el) => {
                    const host = el.closest('section') || el.parentElement;
                    gsap.fromTo(el, { y: 26 }, {
                        y: -26,
                        ease: 'none',
                        scrollTrigger: { trigger: host as Element, start: 'top bottom', end: 'bottom top', scrub: true },
                    });
                });
            }

            /* statement: word colour scrubbed to scroll */
            const big = bigRef.current;
            if (big) {
                const sp = new SplitType(big, { types: 'words' });
                splits.push(sp);
                const ws = (((sp as any).words || []) as HTMLElement[]).filter(Boolean);
                if (ws.length) {
                    if (reduce) {
                        gsap.set(ws, { color: '#f3efe7' });
                    } else {
                        gsap.set(ws, { color: '#3b3833' });
                        gsap.to(ws, {
                            color: '#f3efe7',
                            ease: 'none',
                            stagger: 0.06,
                            scrollTrigger: { trigger: big, start: 'top 85%', end: 'bottom 35%', scrub: 0.5 },
                        });
                    }
                }
            }

            /* section reveals */
            if (!reduce) {
                gsap.utils.toArray<HTMLElement>('.rv').forEach((el) => {
                    const raw = (getComputedStyle(el).getPropertyValue('--d') || '').trim();
                    const d = raw ? (parseFloat(raw) || 0) / (raw.includes('ms') ? 1000 : 1) : 0;
                    gsap.from(el, {
                        opacity: 0,
                        y: 26,
                        duration: 0.9,
                        delay: d,
                        ease: 'power3.out',
                        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
                    });
                });
            }

            /* nav active state */
            root.querySelectorAll<HTMLElement>('section[id]').forEach((sec) => {
                ScrollTrigger.create({
                    trigger: sec,
                    start: 'top 55%',
                    end: 'bottom 45%',
                    onToggle: (self: any) => {
                        if (!self.isActive) return;
                        navLinks.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === `#${sec.id}`));
                    },
                });
            });

            /* project carousel: scroll-linked via gsap */
            const stripEl = strip.current;
            if (stripEl && !reduce) {
                const cards = Array.from(stripEl.querySelectorAll<HTMLElement>('.pcard'));
                const settle = () => {
                    const r = stripEl.getBoundingClientRect();
                    const cx = r.left + r.width / 2;
                    cards.forEach((c) => {
                        const cr = c.getBoundingClientRect();
                        const d = Math.max(-1, Math.min(1, (cr.left + cr.width / 2 - cx) / (r.width * 0.9)));
                        gsap.to(c, {
                            scale: 1 - 0.1 * Math.abs(d),
                            rotationY: d * -14,
                            opacity: 1 - 0.3 * Math.abs(d),
                            duration: 0.4,
                            ease: 'power2.out',
                            overwrite: 'auto',
                        });
                    });
                };
                stripEl.addEventListener('scroll', settle, { passive: true });
                cleanups.push(() => stripEl.removeEventListener('scroll', settle));
                settle();
            }

            const onResize = () => ScrollTrigger.refresh();
            window.addEventListener('resize', onResize);
            cleanups.push(() => window.removeEventListener('resize', onResize));
            ScrollTrigger.refresh();
        };

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(build).catch(build);
        } else {
            build();
        }

        return () => {
            alive = false;
            cleanups.forEach((f) => f());
            ScrollTrigger.getAll().forEach((t) => t.kill());
            if (tick) gsap.ticker.remove(tick);
            if (lenis) lenis.destroy();
            lenisRef.current = null;
            splits.forEach((sp) => { try { sp.revert(); } catch (e) { /* noop */ } });
        };
    }, []);

    const go = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        const el = document.getElementById(id);
        if (!el) return;
        const lenis = lenisRef.current;
        if (lenis) {
            lenis.scrollTo(el, { offset: -58, duration: 1.1 });
        } else {
            const root = scroller.current;
            if (root) root.scrollTo({ top: Math.max(0, el.offsetTop - 58), behavior: 'smooth' });
        }
    };

    return (
        <div className="shell" ref={shell} style={{ height: '100%' }}>
            <div className="progress" ref={progressRef} />

            <div className="scroller" ref={scroller}>
                {/* ---------------- nav ---------------- */}
                <header className="nav" ref={navRef}>
                    <a className="brand" href="#hero" onClick={go('hero')} aria-label="GeNiuS Creative Designs">
                        <img className="brand-bulb" src={logoMark} alt="" aria-hidden="true" />
                        <img className="brand-word" src={logoWord} alt="GeNiuS — Creative Designs" />
                    </a>
                    <nav className="links">
                        {[['work', 'الشغل'], ['services', 'الخدمات'], ['about', 'عني'], ['contact', 'تواصل']].map(([id, label]) => (
                            <a key={id} href={`#${id}`} onClick={go(id)} >{label}</a>
                        ))}
                    </nav>
                    <div className="nav-end">
                        <span className="clock" ref={clockRef}>--:--:--</span>
                        <span className="avail"><i />متاح للشغل</span>
                    </div>
                </header>

                {/* ---------------- hero ---------------- */}
                <section className="sec hero" id="hero" ref={heroRef}>
                    <div className="hero-shot" aria-hidden="false">
                        <img className="hero-img" src={heroCafe} alt="واجهة قهوة زمان المنفّذة في القاهرة وقت المغرب" />
                        <span className="hero-veil" aria-hidden="true" />
                        <span className="hero-grain" aria-hidden="true" />
                        <span className="shot-tag mono">CAFÉ ZAMAN — CAIRO / 2026</span>
                        <img className="char char-hero" src={charStand} alt="" aria-hidden="true" />
                    </div>
                    <div className="hero-grid" aria-hidden="true" />
                    <div className="wrap hero-wrap">
                        <p className="eyebrow mono">GRAPHIC &amp; 3D DESIGNER — CAIRO</p>
                        <h1 className="hero-title">
                            <span className="line"><span className="line-in">هوية بصرية</span><span className="mark" /></span>
                            <span className="line"><span className="line-in">تصوّر 3D</span></span>
                            <span className="line"><span className="line-in">وتنفيذ على الأرض</span></span>
                        </h1>
                        <p className="hero-sub">أصمّم الهوية، وأبني المساحة، وأقف على التنفيذ لحد آخر مسمار.</p>
                        <div className="hero-foot">
                            <span className="mono small">CAIRO, EG — 2026</span>
                            <a className="cue" href="#about" onClick={go('about')}><span>انزل</span><i>↓</i></a>
                        </div>
                    </div>
                    <span className="side-tab mono">OPEN TO WORK</span>
                </section>

                {/* ---------------- about ---------------- */}
                <section className="sec about" id="about">
                    <div className="wrap">
                        <div className="frame">
                            <div className="frame-head">
                                <span className="label mono">WHAT I DO</span>
                                <span className="label mono dim">DESIGN / 3D / BUILD</span>
                            </div>
                            <div className="about-body">
                                <figure className="about-portrait">
                                    <img src={portrait} alt="محمد جندي — مصمم جرافيك و3D في القاهرة" loading="lazy" />
                                    <figcaption className="mono">CAIRO — 2026</figcaption>
                                </figure>
                                <div className="about-text">
                                    <h2 className="quote">
                                        <span className="qmark">”</span>
                                        من أول <em>الفكرة</em> على الورق،
                                        <br />
                                        لحد آخر <em className="glitch" data-t="مسمار">مسمار</em> في الحيطة<span className="qmark">”</span>
                                    </h2>
                                    <div className="rule" />
                                    <div className="about-cols">
                                        <p className="lead rv">
                                            أنا محمد جنيدى، مصمم جرافيك و3D. بشتغل مع أصحاب المشاريع اللي عايزين حاجة
                                            تتبني مش بس تتعرض: هوية بصرية كاملة، تصوّر 3D للمساحة، ولوحات تنفيذ وإشراف على الأرض.
                                        </p>
                                        <div className="col rv">
                                            <span className="label mono">RECENT WORK</span>
                                            <p>قهوة زمان، محلات الخطيب، قاعات أفراح، وكيڤانا — كل مشروع بدأ من الصفر ووصل للتنفيذ.</p>
                                        </div>
                                        <div className="col rv">
                                            <span className="label mono">HOW I WORK</span>
                                            <p>بسمع منك، أرسم الفكرة، أوريك التصور قبل التنفيذ، وأفضل معاك لحد التسليم.</p>
                                        </div>
                                    </div>
                                    <div className="sign">محمد جنيدى</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ---------------- deliverables ---------------- */}
                <section className="sec strip-sec" id="deliver">
                    <div className="wrap">
                        <h2 className="strip-title rv">اللي بتسلّمه في كل مشروع</h2>
                        <div className="deliver-wrap">
                            <div className="deliver">
                                {deliver.map((d, i) => (
                                    <div className="ditem rv" key={d.k} style={{ ['--d' as string]: `${i * 90}ms` }}>
                                        <span className="dnum mono">0{i + 1}</span>
                                        <h3>{d.k}</h3>
                                        <p>{d.v}</p>
                                    </div>
                                ))}
                            </div>
                            <figure className="deliver-shot rv">
                                <img src={dreamMarble} alt="لوحة هوية دريم ماربل — لوجو وألوان وتطبيقات على واجهة المحل" loading="lazy" />
                                <figcaption className="mono">DREAM MARBLE — IDENTITY SYSTEM</figcaption>
                            </figure>
                        </div>
                    </div>
                </section>

                {/* ---------------- marquee ---------------- */}
                <div className="band" aria-hidden="true">
                    <div className="band-row">
                        {[0, 1].map((k) => (
                            <div className="band-track" key={k}>
                                <span>جينيس</span><b>◆</b><span className="latin">GENIUS</span><b>◆</b>
                                <span>هوية</span><b>◆</b><span className="latin">3D</span><b>◆</b>
                                <span>تنفيذ</span><b>◆</b><span className="latin">BUILD</span><b>◆</b>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ---------------- services ---------------- */}
                <section className="sec services" id="services">
                    <div className="wrap">
                        <div className="sec-head">
                            <span className="label mono">SERVICES — 03</span>
                            <h2 className="sec-title rv">تلات حاجات، وبعضها مكمّل لبعض</h2>
                        </div>
                        {services.map((s, i) => (
                            <article className={`svc rv ${i % 2 ? 'flip' : ''}`} key={s.n}>
                                <div className="svc-copy">
                                    <span className="label mono dim">FEATURE — {s.n} / {s.tag}</span>
                                    <h3>{s.title}</h3>
                                    <p>{s.body}</p>
                                    <ul className="tags">
                                        {s.tags.map((t) => <li key={t}>{t}</li>)}
                                    </ul>
                                </div>
                                <div className="svc-visual">
                                    <img className="svc-bg" src={s.bg} alt={s.alt} loading="lazy" />
                                    <span className="svc-veil" aria-hidden="true" />
                                    <Cube art={s.art} />
                                </div>
                            </article>
                        ))}
                    </div>
                    <img className="char char-present" src={charPresent} alt="" aria-hidden="true" />
                </section>

                {/* ---------------- statement ---------------- */}
                <section className="sec statement" id="statement">
                    <div className="wrap">
                        <p className="bigline hl" ref={bigRef}>الشغل اللي بيفرّق مش اللوجو الحلو. اللي وراه: فكرة واضحة، مساحة مظبوطة، وتنفيذ محدش يقدر يغلط فيه.</p>
                    </div>
                    <img className="char char-think" src={charThink} alt="" aria-hidden="true" />
                </section>

                {/* ---------------- work ---------------- */}
                <section className="sec work" id="work">
                    <div className="wrap">
                        <div className="sec-head">
                            <span className="label mono">SELECTED WORK</span>
                            <h2 className="sec-title rv">شغل اتنفّذ، مش شغل اتعرّض</h2>
                            <p className="sec-sub rv">اسحب بالجنب تشوف المشاريع.</p>
                        </div>
                    </div>
                    <div className="strip" ref={strip}>
                        {projects.map((p) => (
                            <article className="pcard" key={p.n}>
                                <div className="pcard-top">
                                    <span className="label mono dim">{p.n}</span>
                                    <span className="label mono">{p.cat}</span>
                                    <span className="label mono dim">{p.year}</span>
                                </div>
                                <div className="pcard-shot">
                                    <img src={p.img} alt={p.alt} style={{ objectPosition: p.pos }} loading="lazy" />
                                </div>
                                <h3>{p.title}</h3>
                                <p>{p.note}</p>
                            </article>
                        ))}
                        <article className="pcard pcard-end">
                            <h3>عايز حاجة زي دي؟</h3>
                            <p>ابعتلي المشروع وأنا أقولك إيه اللي ينفع يتعمل وإيه اللي لأ.</p>
                            <a className="cue" href="#contact" onClick={go('contact')}><span>نتكلم</span><i>↗</i></a>
                        </article>
                    </div>
                </section>

                {/* ---------------- path ---------------- */}
                <section className="sec path" id="path">
                    <div className="wrap">
                        <div className="sec-head">
                            <span className="label mono">THE PATH</span>
                            <h2 className="sec-title rv">من الجرافيك للـ3D للتنفيذ</h2>
                        </div>
                        <figure className="path-band rv">
                            <img src={shawkyBooth} alt="جناح شوقي جروب في معرض دولي — واجهات ولوحات مضيئة" loading="lazy" />
                            <figcaption className="mono">SHAWKY GROUP — EXHIBITION BOOTH</figcaption>
                        </figure>
                        <div className="path-line">
                            {path.map((p, i) => (
                                <div className="pitem rv" key={p.t} style={{ ['--d' as string]: `${i * 110}ms` }}>
                                    <span className="dot" />
                                    <span className="label mono dim">{p.y}</span>
                                    <h3>{p.t}</h3>
                                    <p>{p.d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ---------------- clients ---------------- */}
                <section className="sec clients" id="clients">
                    <div className="wrap">
                        <div className="sec-head">
                            <span className="label mono">CLIENTS</span>
                            <h2 className="sec-title rv">ناس اشتغلت معاهم</h2>
                        </div>
                        <div className="clogos">
                            {clients.map((c, i) => (
                                <div className="clogo rv" key={c.n} style={{ ['--d' as string]: `${i * 60}ms` }}>
                                    <span>{c.n}</span>
                                    <em className="mono">{c.c}</em>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ---------------- contact ---------------- */}
                <section className="sec contact" id="contact">
                    <img className="char char-phone" src={charPhone} alt="" aria-hidden="true" />
                    <div className="wrap">
                        <span className="label mono">CONTACT</span>
                        <h2 className="cta rv">عندك مشروع؟<br /><em>نتكلم.</em></h2>
                        <div className="cgrid">
                            <a className="cbox rv" href="https://wa.me/201069949646" target="_blank" rel="noreferrer">
                                <span className="label mono dim">WHATSAPP</span>
                                <strong dir="ltr">010 6994 9646</strong>
                                <i>↗</i>
                            </a>
                            <a className="cbox rv" href="mailto:genius4designs@gmail.com">
                                <span className="label mono dim">EMAIL</span>
                                <strong dir="ltr">genius4designs@gmail.com</strong>
                                <i>↗</i>
                            </a>
                            <a className="cbox rv" href="https://linktr.ee/geniusdesigns" target="_blank" rel="noreferrer">
                                <span className="label mono dim">EVERYTHING</span>
                                <strong dir="ltr">linktr.ee/geniusdesigns</strong>
                                <i>↗</i>
                            </a>
                        </div>
                        <footer className="foot">
                            <img className="foot-logo" src={logoFull} alt="GeNiuS Creative Designs — أفكار تشوف النور" loading="lazy" />
                            <div className="foot-meta">
                                <span className="mono small">2026 — GENIUS / CAIRO</span>
                                <span className="mono small">محمد جنيدى</span>
                            </div>
                        </footer>
                    </div>
                </section>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* small pieces                                                       */
/* ------------------------------------------------------------------ */

function Slot({ label, ratio, tone = 'dark', note }: { label: string; ratio: string; tone?: 'dark' | 'paper'; note?: string }) {
    return (
        <div className={`slot slot-${tone}`} style={{ aspectRatio: ratio }}>
            <span className="slot-plus" aria-hidden="true">+</span>
            <span className="slot-label">{label}</span>
            {note ? <span className="slot-note mono">{note}</span> : null}
        </div>
    );
}
