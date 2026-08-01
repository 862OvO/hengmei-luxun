import { loadPublicMessages } from './message-service.js';

(() => {
    const root = document.documentElement;
    const body = document.body;
    const header = document.querySelector('[data-concept-header]');
    const menu = document.querySelector('[data-menu]');
    const menuOpen = document.querySelector('[data-menu-open]');
    const menuClose = document.querySelector('[data-menu-close]');
    const sceneLabel = document.querySelector('[data-scene-label]');
    const sceneIndex = document.querySelector('.concept-location span');
    const progress = document.querySelector('[data-scroll-progress]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let menuTrigger = null;

    root.classList.add('concept-js');

    const setMenu = (isOpen) => {
        if (!menu || !menuOpen) return;
        menuTrigger = isOpen ? document.activeElement : menuTrigger;
        body.classList.toggle('has-concept-menu', isOpen);
        menu.classList.toggle('is-open', isOpen);
        menu.inert = !isOpen;
        menu.setAttribute('aria-hidden', String(!isOpen));
        menuOpen.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) {
            menuClose?.focus();
        } else if (menuTrigger instanceof HTMLElement) {
            menuTrigger.focus();
        }
    };

    menuOpen?.addEventListener('click', () => setMenu(true));
    menuClose?.addEventListener('click', () => setMenu(false));
    menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && body.classList.contains('has-concept-menu')) setMenu(false);
    });

    const updateProgress = () => {
        if (!progress) return;
        const distance = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${distance > 0 ? Math.min(1, window.scrollY / distance) : 0})`;
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    const revealItems = document.querySelectorAll('[data-concept-reveal]');
    if (!('IntersectionObserver' in window) || reduceMotion.matches) {
        revealItems.forEach((item) => item.classList.add('is-visible'));
    } else {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
        revealItems.forEach((item) => revealObserver.observe(item));
    }

    const lightScenes = new Set(['思想入口', '数字阅览桌', '今日回响']);
    const scenes = document.querySelectorAll('[data-scene]');
    if ('IntersectionObserver' in window) {
        const sceneObserver = new IntersectionObserver((entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (!visible) return;
            const name = visible.target.dataset.scene || '';
            if (sceneLabel) sceneLabel.textContent = name;
            if (sceneIndex) sceneIndex.textContent = visible.target.dataset.sceneIndex || '';
            header?.classList.toggle('is-light', lightScenes.has(name));
        }, { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.3] });
        scenes.forEach((scene) => sceneObserver.observe(scene));
    }

    const portrait = document.querySelector('[data-portrait]');
    const finePointer = window.matchMedia('(pointer: fine)');
    if (portrait && finePointer.matches && !reduceMotion.matches) {
        const hero = portrait.closest('.concept-hero');
        hero?.addEventListener('pointermove', (event) => {
            const bounds = hero.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            portrait.style.setProperty('--portrait-x', `${x * 16}px`);
            portrait.style.setProperty('--portrait-y', `${y * 10}px`);
        });
        hero?.addEventListener('pointerleave', () => {
            portrait.style.setProperty('--portrait-x', '0px');
            portrait.style.setProperty('--portrait-y', '0px');
        });
    }

    const route = document.querySelector('[data-route]');
    const routeNodes = route?.querySelectorAll('[data-route-node]') || [];
    const routeProgress = route?.querySelector('[data-route-progress]');
    if (route && routeNodes.length && 'IntersectionObserver' in window) {
        const activateRoute = (node) => {
            routeNodes.forEach((item) => item.classList.toggle('is-active', item === node));
            if (!routeProgress) return;
            const index = Array.from(routeNodes).indexOf(node);
            routeProgress.style.height = `${((index + 0.5) / routeNodes.length) * 100}%`;
        };
        const routeObserver = new IntersectionObserver((entries) => {
            const active = entries.find((entry) => entry.isIntersecting);
            if (active) activateRoute(active.target);
        }, { rootMargin: '-38% 0px -42% 0px', threshold: 0 });
        routeNodes.forEach((node) => routeObserver.observe(node));
    }

    const network = document.querySelector('[data-network]');
    const networkStatus = document.querySelector('[data-network-status]');
    const groupLabels = {
        family: '家人与亲缘：家庭经验构成写作最早的现实底色。',
        mentor: '师长与教育：知识、制度与选择在求学路上交汇。',
        peer: '同人与青年：协作、论争与扶植共同塑造文坛现场。'
    };
    if (network) {
        const buttons = network.querySelectorAll('[data-network-group]');
        const edges = network.querySelectorAll('[data-edge]');
        const resetNetwork = () => {
            network.classList.remove('is-filtered', 'is-family', 'is-mentor', 'is-peer');
            buttons.forEach((button) => button.classList.remove('is-active'));
            edges.forEach((edge) => edge.removeAttribute('data-active'));
            if (networkStatus) networkStatus.textContent = '移动或聚焦人物，观察关系层。';
        };
        const activateNetwork = (group) => {
            if (group === 'all') {
                resetNetwork();
                return;
            }
            network.classList.remove('is-family', 'is-mentor', 'is-peer');
            network.classList.add('is-filtered', `is-${group}`);
            buttons.forEach((button) => button.classList.toggle('is-active', button.dataset.networkGroup === group));
            edges.forEach((edge) => {
                if (edge.dataset.edge === group) edge.setAttribute('data-active', 'true');
                else edge.removeAttribute('data-active');
            });
            if (networkStatus) networkStatus.textContent = groupLabels[group] || '';
        };
        buttons.forEach((button) => {
            button.addEventListener('pointerenter', () => activateNetwork(button.dataset.networkGroup));
            button.addEventListener('focus', () => activateNetwork(button.dataset.networkGroup));
            button.addEventListener('click', () => activateNetwork(button.dataset.networkGroup));
        });
        network.addEventListener('pointerleave', resetNetwork);
    }

    const initializeMessages = async () => {
        const container = document.querySelector('[data-concept-messages]');
        const source = document.querySelector('[data-concept-message-source]');
        if (!container) return;
        try {
            const result = await loadPublicMessages(1, 3);
            const messages = result.data.filter((message) => String(message.content ?? '').trim());
            if (!messages.length) {
                if (source) source.textContent = '暂无审核留言 · 展馆导语';
                return;
            }
            const cards = messages.map((message) => {
                const article = document.createElement('article');
                const content = document.createElement('p');
                const footer = document.createElement('footer');
                const author = document.createElement('span');
                const time = document.createElement('time');
                const date = new Date(message.created_at);
                content.textContent = `“${String(message.content).trim()}”`;
                author.textContent = String(message.nickname ?? '访客').trim() || '访客';
                if (Number.isNaN(date.getTime())) {
                    time.textContent = '近期';
                } else {
                    time.dateTime = date.toISOString();
                    time.textContent = new Intl.DateTimeFormat('zh-CN', { month: 'short', day: 'numeric' }).format(date);
                }
                footer.append(author, time);
                article.append(content, footer);
                return article;
            });
            container.replaceChildren(...cards);
            if (source) source.textContent = `来自 ${result.count} 条审核留言`;
        } catch (error) {
            if (source) source.textContent = '留言暂不可用 · 展馆导语';
        }
    };
    initializeMessages();
})();
