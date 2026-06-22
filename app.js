/* =============================================
   HEATIX app.js — v2.13
   新增：① SPA Hash路由  ② Mega-menu  ③ 8行业水平滚动
   ④ 产品/服务子页面  ⑤ About文案更新  ⑥ Footer SVG图标
   ============================================= */

// ── 全局状态（必须在所有引用之前声明） ────────
let currentRoute = 'home';
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

// ── 开屏动画 ──────────────────────────────────
const splash = document.getElementById('splash');
window.addEventListener('load', () => {
  setTimeout(() => splash && splash.classList.add('hide'), 2100);
});

// ── 导航栏滚动效果 ─────────────────────────────
// 子页面强制深色导航，首页由滚动决定
const header = document.getElementById('siteHeader');
const onScroll = () => {
  if (!header) return;
  if (currentRoute !== 'home') {
    header.classList.add('scrolled');
  } else {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ── Reveal 动画 ────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

// ── 汉堡菜单（移动端） ─────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('nav-open');
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  }, { capture: true });  // capture 确保在文档级 handler 之前触发
  // 移动端 touch 兼容：某些浏览器 click 有 300ms 延迟
  hamburger.addEventListener('touchstart', function (e) {
    // 只拦截 hamburger 上的 touch，不 preventDefault（保留 click）
    // 但提前标记，防止首次 click 被吞
    hamburger.dataset.touched = '1';
  }, { passive: true });
  // 点击导航链接后关闭菜单
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('nav-open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// ── 历史时间轴 ─────────────────────────────────
const historyItems   = [...document.querySelectorAll('.history-item')];
const historyImage   = document.getElementById('historyImage');
const historyPreview = document.querySelector('.history-preview');
historyItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    historyItems.forEach(el => el.classList.remove('active'));
    item.classList.add('active');
    const nextSrc = item.dataset.img;
    if (historyImage && nextSrc && !historyImage.src.includes(nextSrc)) {
      historyImage.classList.add('switching');
      setTimeout(() => {
        historyImage.src = nextSrc;
        historyImage.classList.remove('switching');
      }, 160);
    }
    if (historyPreview) historyPreview.classList.add('is-visible');
  });
  item.addEventListener('mouseleave', () => {
    item.classList.remove('active');
    if (historyPreview) historyPreview.classList.remove('is-visible');
  });
});

const historySection = document.querySelector('.history-section');
const historyArrows  = [...document.querySelectorAll('.history-arrows span')];
if (historySection && historyArrows.length) {
  const updateHistoryProgress = () => {
    const rect  = historySection.getBoundingClientRect();
    const vh    = window.innerHeight || 1;
    const start = vh * 0.88;
    const end   = vh * 0.18;
    const progress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);
    const activeCount = progress <= 0 ? 0 : Math.min(historyArrows.length, Math.floor(progress * historyArrows.length) + 1);
    historyArrows.forEach((arrow, index) => {
      arrow.classList.toggle('progress-active', index < activeCount);
    });
  };
  window.addEventListener('scroll', updateHistoryProgress, { passive: true });
  window.addEventListener('resize', updateHistoryProgress);
  updateHistoryProgress();
}

// ── 首页 FloatingLines 背景初始化 ────────────────
let floatingLinesInstance = null;
function initFloatingLines() {
  const container = document.getElementById('heroFloatingLines');
  if (!container || typeof FloatingLines === 'undefined') return;
  // 防止重复初始化
  if (floatingLinesInstance) { floatingLinesInstance.destroy(); }
  floatingLinesInstance = new FloatingLines(container, {
    enabledWaves: ['top', 'middle', 'bottom'],
    lineCount: [8],          // 每层 8 条线
    lineDistance: [8],       // 线间距
    topWavePosition:    { x: 10.0, y: 0.5,  rotate: -0.4 },
    middleWavePosition: { x: 5.0,  y: 0.0,  rotate: 0.2 },
    bottomWavePosition: { x: 2.0,  y: -0.7, rotate: 0.4 },
    animationSpeed: 1,
    interactive: true,
    bendRadius: 8,
    bendStrength: -2,
    mouseDamping: 0.05,
    parallax: true,
    parallaxStrength: 0.2,
    mixBlendMode: 'normal',
    linesGradient: ['#94a3b8', '#3e3e3e', '#6d6d6d']
  });
}
// 页面加载后初始化
initFloatingLines();

// ═══════════════════════════════════════════════
//  SPA Hash 路由系统
// ═══════════════════════════════════════════════

// 路由配置
const ROUTE_CONFIG = {
  home:                 { container: 'mainContent',         navId: null },
  products:             { container: 'v21PageShell', navId: 'navProducts' },
  'products/infrared':  { container: 'subProductInfrared', navId: 'navProducts' },
  'products/seamless':  { container: 'subProductSeamless', navId: 'navProducts' },
  'products/manifold':  { container: 'subProductManifold', navId: 'navProducts' },
  'products/custom':    { container: 'subProductCustom', navId: 'navProducts' },
  solutions:            { container: 'v21PageShell', navId: 'navSolutions' },
  'solutions/semiconductor': { container: 'subSolSemi', navId: 'navSolutions' },
  'solutions/biopharma':     { container: 'subSolBio', navId: 'navSolutions' },
  'solutions/datacenter':    { container: 'subSolData', navId: 'navSolutions' },
  'solutions/newenergy':     { container: 'subSolEnergy', navId: 'navSolutions' },
  'solutions/food':          { container: 'subSolFood', navId: 'navSolutions' },
  'solutions/chemical':      { container: 'subSolChem', navId: 'navSolutions' },
  'solutions/medical':       { container: 'subSolMedical', navId: 'navSolutions' },
  'solutions/aerospace':     { container: 'subSolAero', navId: 'navSolutions' },
  services:             { container: 'v21PageShell', navId: 'navServices' },
  'services/presale':   { container: 'subServicePresale', navId: 'navServices' },
  'services/insale':    { container: 'subServiceInsale', navId: 'navServices' },
  'services/aftersale': { container: 'subServiceAftersale', navId: 'navServices' },
  contact:              { container: 'v21PageShell', navId: 'navContact' },
  'services/network':   { container: 'v21PageShell', navId: 'navContact' },
  about:                { container: 'v21PageShell', navId: 'navAbout' },
  search:               { container: 'v21PageShell', navId: null }
};

// 所有子页面容器 ID 列表
const ALL_SUB_PAGES = Object.values(ROUTE_CONFIG)
  .map(r => r.container)
  .filter(id => id !== 'mainContent');

const mainContent = document.getElementById('mainContent');
const subPageWrap = document.getElementById('subPageWrap');

/** 导航到指定路由 */
function navigateTo(route) {
  if (currentRoute === route) {
    if (route === 'search' && typeof window.renderV21Page === 'function') {
      const target = document.getElementById('v21PageShell');
      if (target) window.renderV21Page(route, target);
    }
    // 同路由，只滚回顶部
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    return;
  }
  currentRoute = route;

  // 更新 hash（不触发 hashchange 重复处理）
  const hasSearchQuery = route === 'search' && window.location.hash.startsWith('#/search?');
  const newHash = route === 'home' ? '' : hasSearchQuery ? window.location.hash : '#/' + route;
  if (window.location.hash !== newHash) {
    history.pushState(null, '', newHash);
  }

  // 切换页面显示
  if (route === 'home') {
    // 显示首页
    mainContent && (mainContent.style.display = '');
    subPageWrap && (subPageWrap.style.display = 'none');
    // 隐藏所有子页
    ALL_SUB_PAGES.forEach(id => {
      const el = document.getElementById(id);
      el && (el.style.display = 'none');
    });
  } else {
    // 隐藏首页
    mainContent && (mainContent.style.display = 'none');
    subPageWrap && (subPageWrap.style.display = '');
    // 隐藏所有子页
    ALL_SUB_PAGES.forEach(id => {
      const el = document.getElementById(id);
      el && (el.style.display = 'none');
    });
    // 显示目标子页
    const cfg = ROUTE_CONFIG[route];
    if (cfg) {
      const target = document.getElementById(cfg.container);
      if (target) {
        if (cfg.container === 'v21PageShell' && typeof window.renderV21Page === 'function') {
          window.renderV21Page(route, target);
        }
        target.style.display = '';
        // 入场动画：添加 sub-page-enter，动画自带 forwards 保留终态
        target.classList.add('sub-page-enter');
        // 修复：SPA 切换后 reveal 元素不会自动显示，手动触发
        target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => el.classList.add('visible'));
      }
    }
  }

  // 更新导航高亮
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('nav-active'));
  if (route !== 'home') {
    const cfg = ROUTE_CONFIG[route];
    if (cfg && cfg.navId) {
      const navLink = document.getElementById(cfg.navId);
      navLink && navLink.classList.add('nav-active');
    }
  }

  // 更新导航栏状态：子页面强制毛玻璃 + 暗色文字，首页由滚动决定
  if (header) {
    header.classList.toggle('scrolled', route !== 'home' || window.scrollY > 60);
  }

  // V2.61: 首页按钮始终显示，不再需要切换可见性

  // V2.61: 恢复默认滚动，重置 heroJump 状态
  if (window.__heroJump && window.__heroJump.reset) {
    window.__heroJump.reset();
  }
  requestAnimationFrame(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  });

  // 关闭 mega-menu
  closeMegaMenu();
}

/** 解析当前 hash */
function getRouteFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash || hash === 'home') return 'home';
  const route = hash.split('?')[0];
  return ROUTE_CONFIG[route] ? route : 'home';
}

// hash 变化监听
window.addEventListener('hashchange', () => {
  navigateTo(getRouteFromHash());
});

// 浏览器前进/后退
window.addEventListener('popstate', () => {
  navigateTo(getRouteFromHash());
});

// 首页导航链接点击 → 滚动到对应 section
document.querySelectorAll('.nav-links a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#contact' && currentRoute !== 'home') {
      const cfg = ROUTE_CONFIG[currentRoute];
      const currentContainer = cfg ? cfg.container : 'v21PageShell';
      const subPageCta = document.querySelector(`#${currentContainer} .v21-footer-cta, #${currentContainer} .sub-page-footer`)
                      || document.querySelector('#v21PageShell .v21-footer-cta, #v21PageShell .sub-page-footer');
      if (subPageCta) {
        e.preventDefault();
        subPageCta.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    const targetId = href.replace('#', '');
    // 如果当前在子页面，先回到首页
    const wasOnSubPage = currentRoute !== 'home';
    if (wasOnSubPage) {
      navigateTo('home');
    }
    // 滚动到目标 section
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth' });
      }, wasOnSubPage ? 300 : 0);
    }
  });
});

// 子页面"返回首页"链接
document.querySelectorAll('[data-nav="home"]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('home');
  });
});

// 产品/服务卡片点击 → 导航到子页
document.querySelectorAll('[data-nav]').forEach(el => {
  const route = el.dataset.nav;
  if (route && route !== 'home' && ROUTE_CONFIG[route]) {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(route);
    });
  }
});

document.addEventListener('click', (event) => {
  if (event.defaultPrevented) return;

  const mapCallout = event.target.closest('.v22-map-callout');
  if (mapCallout) {
    document.querySelectorAll('.v22-map-callout.is-open').forEach(item => {
      if (item !== mapCallout) item.classList.remove('is-open');
    });
    mapCallout.classList.toggle('is-open');
    return;
  }
  document.querySelectorAll('.v22-map-callout.is-open').forEach(item => item.classList.remove('is-open'));

  const contactLink = event.target.closest('a[href="#contact"]');
  if (contactLink) {
    event.preventDefault();
    const wasOnSubPage = currentRoute !== 'home';
    const cfg = ROUTE_CONFIG[currentRoute];
    const currentContainer = cfg ? cfg.container : 'v21PageShell';
    const subPageCta = document.querySelector(`#${currentContainer} .v21-footer-cta, #${currentContainer} .sub-page-footer`)
                    || document.querySelector('#v21PageShell .v21-footer-cta, #v21PageShell .sub-page-footer');
    if (wasOnSubPage && subPageCta) {
      subPageCta.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (wasOnSubPage) navigateTo('home');
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, wasOnSubPage ? 320 : 0);
    return;
  }

  const navTarget = event.target.closest('[data-nav]');
  if (!navTarget) return;
  const route = navTarget.dataset.nav;
  if (route === 'home') {
    event.preventDefault();
    navigateTo('home');
    return;
  }
  if (route && ROUTE_CONFIG[route]) {
    event.preventDefault();
    navigateTo(route);
  }
});

document.addEventListener('mouseover', (event) => {
  const mapCallout = event.target.closest('.v22-map-callout');
  if (!mapCallout) return;
  document.querySelectorAll('.v22-map-callout.is-open').forEach(item => {
    if (item !== mapCallout) item.classList.remove('is-open');
  });
  mapCallout.classList.add('is-open');
});

document.addEventListener('mouseout', (event) => {
  const mapCallout = event.target.closest('.v22-map-callout');
  if (!mapCallout || mapCallout.contains(event.relatedTarget)) return;
  mapCallout.classList.remove('is-open');
});

// 初始化路由
(function initRoute() {
  const route = getRouteFromHash();
  if (route !== 'home') {
    navigateTo(route);
  }
})();

// ═══════════════════════════════════════════════
//  Mega-Menu 下拉菜单
// ═══════════════════════════════════════════════

var megaMenus = Array.from(document.querySelectorAll('.mega-menu'));
var megaTriggers = Array.from(document.querySelectorAll('[data-mega-target]'));
var activeMegaMenu = null;
var megaCloseTimer = null;

function shouldKeepNavActive(navId) {
  if (!navId) return false;
  if (navId === 'navProducts') return currentRoute.startsWith('products');
  if (navId === 'navSolutions') return currentRoute.startsWith('solutions');
  if (navId === 'navServices') return currentRoute.startsWith('services');
  return false;
}

function getMegaTriggerByMenu(menu) {
  return megaTriggers.find(trigger => trigger.dataset.megaTarget === menu?.id);
}

function openMegaMenu(menuId) {
  const menu = document.getElementById(menuId);
  if (!menu) return;
  clearTimeout(megaCloseTimer);
  megaMenus.forEach(item => item.classList.toggle('mega-open', item === menu));
  megaTriggers.forEach(trigger => {
    const link = trigger.querySelector('a');
    if (link) link.classList.toggle('nav-active', trigger.dataset.megaTarget === menuId);
  });
  activeMegaMenu = menu;
}

function closeMegaMenu() {
  if (!Array.isArray(megaMenus)) return;
  clearTimeout(megaCloseTimer);
  megaCloseTimer = setTimeout(() => {
    megaMenus.forEach(item => item.classList.remove('mega-open'));
    syncMegaActiveClass(); // V2.27: 在移除 mega-open 后同步，确保 is-mega-active 正确清除
    megaTriggers.forEach(trigger => {
      const link = trigger.querySelector('a');
      if (link && !shouldKeepNavActive(link.id)) link.classList.remove('nav-active');
    });
    activeMegaMenu = null;
  }, 200);
}

megaTriggers.forEach(trigger => {
  trigger.addEventListener('mouseenter', () => openMegaMenu(trigger.dataset.megaTarget));
  trigger.addEventListener('mouseleave', closeMegaMenu);
});

// V2.27 修复：mega-menu mouseenter 锁定在 .mega-menu-inner 内容区
// 避免全宽空的 padding 区域干扰其他导航按钮的交互
megaMenus.forEach(menu => {
  const menuInner = menu.querySelector('.mega-menu-inner');
  if (menuInner) {
    menuInner.addEventListener('mouseenter', () => {
      clearTimeout(megaCloseTimer);
      const trigger = getMegaTriggerByMenu(menu);
      if (trigger) {
        trigger.classList.add('is-mega-active');
        const link = trigger.querySelector('a');
        link && link.classList.add('nav-active');
      }
    });
    menuInner.addEventListener('mouseleave', closeMegaMenu);
  }
  // 保留 mega-menu 级别的 mouseleave 作为保底关闭
  menu.addEventListener('mouseleave', closeMegaMenu);
});

// ═══════════════════════════════════════════════
//  中英文切换
// ═══════════════════════════════════════════════

(function () {
  const STORAGE_KEY = 'heatix_lang';
  let currentLang = localStorage.getItem(STORAGE_KEY) || 'zh';

  const langToggle = document.getElementById('langToggle');
  const langZh = document.getElementById('lang-zh');
  const langEn = document.getElementById('lang-en');

  function applyLang(lang) {
    // V2.61: 移动端（≤820px）使用 data-zh-m/data-en-m 属性
    const isMobile = window.innerWidth <= 820;
    const suffix = isMobile ? '-m' : '';

    // 普通文字节点（innerHTML）
    document.querySelectorAll('[data-zh][data-en]').forEach(el => {
      // 优先用移动端属性
      const val = el.getAttribute('data-' + lang + suffix) || el.getAttribute('data-' + lang);
      if (val !== null) {
        const allowHtml = /^(P|H[1-6]|SPAN|EM|STRONG|A|BUTTON|LI|DIV|LABEL|SMALL)$/i.test(el.tagName);
        if (allowHtml) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    // placeholder
    document.querySelectorAll('[data-ph-zh][data-ph-en]').forEach(el => {
      el.placeholder = el.getAttribute('data-ph-' + lang) || '';
    });

    // <title>
    const titleEl = document.querySelector('title');
    if (titleEl) titleEl.textContent = titleEl.getAttribute('data-' + lang) || titleEl.textContent;

    // meta description
    const metaDesc = document.getElementById('metaDesc');
    if (metaDesc) metaDesc.setAttribute('content', metaDesc.getAttribute('data-' + lang) || '');

    // html lang
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    if (langZh) langZh.checked = lang === 'zh';
    if (langEn) langEn.checked = lang === 'en';

    // 英文模式下隐藏首屏中文翻译
    const heroEm = document.querySelector('.hero-philosophy em');
    if (heroEm) {
      heroEm.classList.toggle('lang-hidden', lang === 'en');
    }

    // 更新 mega-menu 中的文字
    document.querySelectorAll('.mega-item-title, .mega-sub-item, .mega-sub-links a').forEach(el => {
      const val = el.getAttribute('data-' + lang);
      if (val !== null) {
        el.textContent = val;
      }
    });

    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
  }

  [langZh, langEn].forEach(input => {
    if (input) {
      input.addEventListener('change', () => {
        applyLang(input.value === 'en' ? 'en' : 'zh');
      });
    }
  });

  applyLang(currentLang);

  // V2.61: 窗口宽度跨过移动端断点（820px）时重新切换语言
  let wasMobile = window.innerWidth <= 820;
  window.addEventListener('resize', () => {
    const isMobile = window.innerWidth <= 820;
    if (isMobile !== wasMobile) {
      wasMobile = isMobile;
      applyLang(currentLang);
    }
  });
})();

const navSearchForm = document.getElementById('navSearchForm');
const navSearchInput = document.getElementById('navSearchInput');

if (navSearchForm && navSearchInput) {
  const submitNavSearch = () => {
    const query = navSearchInput.value.trim();
    if (!query) return;
    history.pushState(null, '', '#/search?q=' + encodeURIComponent(query));
    navigateTo('search');
    navSearchInput.blur();
  };

  navSearchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    submitNavSearch();
  });

  navSearchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      submitNavSearch();
    }
  });
}

document.addEventListener('submit', (event) => {
  const form = event.target.closest('#searchPageForm');
  if (!form) return;
  event.preventDefault();
  const input = form.querySelector('input[name="q"]');
  const query = input?.value.trim() || '';
  if (!query) return;
  history.pushState(null, '', '#/search?q=' + encodeURIComponent(query));
  navigateTo('search');
});

// ── 联系表单提交 ───────────────────────────────
const contactForm   = document.getElementById('contactForm');
const formStatus    = document.getElementById('formStatus');
const contactSubmit = document.getElementById('contactSubmit');

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const endpoint = contactForm.dataset.endpoint || '/api/contact';
    const payload = {
      name:    document.getElementById('contactName')?.value.trim(),
      company: document.getElementById('contactCompany')?.value.trim(),
      phone:   document.getElementById('contactPhone')?.value.trim(),
      message: document.getElementById('contactMessage')?.value.trim()
    };

    if (!payload.name || !payload.phone || !payload.message) {
      if (formStatus) {
        formStatus.textContent = document.documentElement.lang === 'en'
          ? 'Please fill in at least your name, contact, and project details.'
          : '\u8bf7\u81f3\u5c11\u586b\u5199\u59d3\u540d\u3001\u8054\u7cfb\u65b9\u5f0f\u548c\u9879\u76ee\u9700\u6c42\u3002';
        formStatus.className = 'form-status is-error';
      }
      return;
    }

    if (contactSubmit) {
      contactSubmit.disabled = true;
      contactSubmit.textContent = document.documentElement.lang === 'en' ? 'Submitting...' : '\u63d0\u4ea4\u4e2d...';
    }
    if (formStatus) {
      formStatus.textContent = document.documentElement.lang === 'en' ? 'Submitting, please wait.' : '\u6b63\u5728\u63d0\u4ea4\uff0c\u8bf7\u7a0d\u5019\u3002';
      formStatus.className = 'form-status';
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) {
        throw new Error(result.message || (document.documentElement.lang === 'en' ? 'Submission failed, please try again.' : '\u63d0\u4ea4\u5931\u8d25\uff0c\u8bf7\u7a0d\u540e\u518d\u8bd5\u3002'));
      }

      if (formStatus) {
        formStatus.textContent = document.documentElement.lang === 'en'
          ? 'Submitted successfully. We will contact you shortly.'
          : '\u63d0\u4ea4\u6210\u529f\uff0c\u6211\u4eec\u4f1a\u5c3d\u5feb\u4e0e\u60a8\u8054\u7cfb\u3002';
        formStatus.className = 'form-status is-success';
      }
      contactForm.reset();
    } catch (error) {
      if (formStatus) {
        formStatus.textContent = error.message || (document.documentElement.lang === 'en'
          ? 'Submission failed. Please check if the server API is deployed.'
          : '\u63d0\u4ea4\u5931\u8d25\uff0c\u8bf7\u68c0\u67e5\u670d\u52a1\u5668\u63a5\u53e3\u662f\u5426\u5df2\u90e8\u7f72\u3002');
        formStatus.className = 'form-status is-error';
      }
    } finally {
      if (contactSubmit) {
        contactSubmit.disabled = false;
        contactSubmit.textContent = document.documentElement.lang === 'en' ? 'Submit Request' : '\u63d0\u4ea4\u9700\u6c42';
      }
    }
  });
}

/* ════════════════════════════════════════════════
   V2.26 改动 1：导航 Mega 箭头 — 悬停时激活 is-mega-active
   同步 mega-open 状态到触发按钮，供 CSS 箭头样式使用
   ════════════════════════════════════════════════ */
function syncMegaActiveClass() {
  megaTriggers.forEach(trigger => {
    const targetMenu = document.getElementById(trigger.dataset.megaTarget);
    trigger.classList.toggle('is-mega-active', !!(targetMenu && targetMenu.classList.contains('mega-open')));
  });
}
// V2.28 修复：mouseleave 只处理当前 trigger，避免意外影响其他导航按钮状态
// 之前的逻辑遍历所有 triggers，在产品下拉菜单内移动鼠标时会误移除服务等按钮的状态
megaTriggers.forEach(trigger => {
  trigger.addEventListener('mouseenter', syncMegaActiveClass);
  trigger.addEventListener('mouseleave', () => {
    // 只从当前 trigger 移除状态，不触碰其他 triggers
    trigger.classList.remove('is-mega-active');
    const link = trigger.querySelector('a');
    if (link && !shouldKeepNavActive(link.id)) {
      link.classList.remove('nav-active');
    }
  });
});
megaMenus.forEach(menu => {
  const menuInner = menu.querySelector('.mega-menu-inner');
  if (menuInner) {
    menuInner.addEventListener('mouseenter', syncMegaActiveClass);
  }
  // V2.27: mouseleave 的 syncMegaActiveClass 移至 closeMegaMenu timeout 内执行
});

/* ════════════════════════════════════════════════
   V2.61 导航栏首页按钮 — 始终显示
   ════════════════════════════════════════════════ */
(function initHomeNavBtn() {
  const homeBtn = document.getElementById('navHomeBtn');
  if (!homeBtn) return;

  // 点击跳回首页
  homeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('home');
  });
})();

/* ════════════════════════════════════════════════
   V2.61 — 恢复默认浏览器滚动（移除惯性滚动）
   仅保留 Hero 跳转功能（首页顶部下滚→平滑到产品屏）
   eco-scroll 横向卡片滑动效果不受影响
   ════════════════════════════════════════════════ */
(function initHeroJump() {
  // Hero 跳转：首页顶部向下滚 → 平滑滑到产品屏
  var heroJumped = false;
  window.addEventListener('wheel', function (e) {
    if (currentRoute !== 'home') return;
    if (heroJumped) return;
    if (window.scrollY > window.innerHeight * 0.2) return;
    if (e.deltaY <= 0) return;

    var ps = document.getElementById('products');
    if (ps) {
      heroJumped = true;
      ps.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, { passive: true });

  // 触摸设备 Hero 跳转
  var touchStartY = 0;
  window.addEventListener('touchstart', function (e) {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  window.addEventListener('touchend', function (e) {
    if (currentRoute !== 'home') return;
    if (heroJumped) return;
    if (window.scrollY > window.innerHeight * 0.2) return;
    var deltaY = touchStartY - e.changedTouches[0].clientY;
    if (deltaY > 40) {
      var ps = document.getElementById('products');
      if (ps) {
        heroJumped = true;
        ps.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, { passive: true });

  // 锚点链接平滑滚动
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(1) === '/') return;
    var el = document.querySelector(href);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // 路由切换时重置 heroJumped
  window.__heroJump = {
    reset: function () {
      heroJumped = false;
    }
  };

  console.log('[V2.61] Default browser scroll restored. Hero jump retained.');
})();

/* ════════════════════════════════════════════════
   V2.29 — Eco-scroll: 阻尼刹车 + 进度条
   ════════════════════════════════════════════════ */
(function initEcoScroll() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  var section = document.querySelector('.eco-products');
  var layout  = document.getElementById('ecoLayout');
  var fill    = document.getElementById('ecoProgressFill');

  if (!section || !layout) return;

  var mq = window.matchMedia('(min-width: 1025px)');
  if (!mq.matches) return;

  var maxDist  = 0;
  var targetX  = 0;
  var currentX = 0;
  var rafId    = null;
  var st       = null;

  // 阻尼刹车系数：越小刹车越长越柔和
  // 0.08 → 快速滚动时明显滑行，缓慢滚动时快速停住
  var LERP = 0.08;

  function calcDist() {
    maxDist = layout.scrollWidth - section.clientWidth;
    return maxDist;
  }

  function applyX(x) {
    if (maxDist <= 0) return;
    x = Math.max(-maxDist, Math.min(0, x));
    currentX = x;
    gsap.set(layout, { x: x });
    if (fill) fill.style.width = (Math.abs(x) / maxDist * 100) + '%';
  }

  // 阻尼刹车循环：lerp 向目标靠近，永不 overshoot
  // 数学特性：快速滚动时 diff 大→每帧位移大→看起来像"惯性滑行"
  //           停止滚动时 diff 小→每帧位移小→看起来像"缓缓刹车"
  function tick() {
    var diff = targetX - currentX;
    currentX += diff * LERP;
    applyX(currentX);

    if (Math.abs(diff) < 0.3) {
      applyX(targetX);
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(tick);
  }

  function wake() {
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  function createScrollTrigger() {
    if (st) st.kill();
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }

    if (calcDist() <= 0) return;

    targetX = 0; currentX = 0;

    // Brain.space 阻尼刹车策略：
    // scrub: true → ScrollTrigger 即时设 targetX
    // rAF lerp → 每帧向 targetX 靠近 8%，永不弹回
    // 快速滚动：targetX 变化快，diff 大→滑行距离长（刹车感）
    // 慢速滚动：diff 小→快速到位（即时感）
    st = ScrollTrigger.create({
      trigger: section,
      pin: true,
      start: 'top top',
      end: '+=' + Math.round(maxDist * 3.5),
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: function (self) {
        targetX = -maxDist * self.progress;
        wake();
      }
    });

    if (fill) fill.style.width = '0%';
  }

  createScrollTrigger();

  // resize 防抖重建
  var timer;
  window.addEventListener('resize', function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (mq.matches) createScrollTrigger();
    }, 250);
  });

  // 媒体查询切换
  mq.addEventListener('change', function (e) {
    if (e.matches) {
      createScrollTrigger();
    } else if (st) {
      st.kill(); st = null;
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      gsap.set(layout, { x: 0 });
      if (fill) fill.style.width = '0%';
    }
  });
})();

/* ════════════════════════════════════════════════
   V2.26 改动 5：焊接解决方案屏 — 三图轮播
   ════════════════════════════════════════════════ */
(function initSolutionsCarousel() {
  const track = document.getElementById('solTrack');
  const prevBtn = document.getElementById('solPrev');
  const nextBtn = document.getElementById('solNext');
  const dotsContainer = document.getElementById('solDots');
  if (!track || !prevBtn || !nextBtn) return;

  const cards = Array.from(track.children);
  const totalCards = cards.length; // 8
  let cardsPerPage = 3;
  let totalPages = 0;
  let currentPage = 0;
  let touchStartX = 0;
  let touchEndX = 0;
  let isDragging = false;

  function getCardsPerPage() {
    const w = window.innerWidth;
    if (w <= 600) return 1;
    if (w <= 900) return 2;
    return 3;
  }

  function getCardWidth() {
    if (cards.length === 0) return 0;
    const card = cards[0];
    return card.getBoundingClientRect().width + 18; // 18 = gap
  }

  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement('button');
      dot.className = 'sol-dot' + (i === 0 ? ' is-active' : '');
      dot.setAttribute('aria-label', '第 ' + (i + 1) + ' 组');
      dot.addEventListener('click', () => goToPage(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll('.sol-dot');
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === currentPage));
  }

  function updateArrows() {
    if (prevBtn) prevBtn.classList.remove('is-disabled');
    if (nextBtn) nextBtn.classList.remove('is-disabled');
  }

  function goToPage(page) {
    currentPage = ((page % totalPages) + totalPages) % totalPages;
    const offset = currentPage * cardsPerPage * getCardWidth();
    track.style.transform = 'translateX(-' + offset + 'px)';
    updateDots();
    updateArrows();
  }

  function recalc() {
    const newPerPage = getCardsPerPage();
    if (newPerPage !== cardsPerPage) {
      cardsPerPage = newPerPage;
      totalPages = Math.ceil(totalCards / cardsPerPage);
      buildDots();
    }
    // 确保当前页在有效范围内
    if (currentPage >= totalPages) currentPage = totalPages - 1;
    goToPage(currentPage);
  }

  // 初始化
  cardsPerPage = getCardsPerPage();
  totalPages = Math.ceil(totalCards / cardsPerPage);
  buildDots();
  goToPage(0);

  prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
  nextBtn.addEventListener('click', () => goToPage(currentPage + 1));

  // 支持键盘左右键
  const carousel = document.getElementById('solutionsCarousel');
  if (carousel) {
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') goToPage(currentPage - 1);
      if (e.key === 'ArrowRight') goToPage(currentPage + 1);
    });
  }

  // 触摸滑动支持（手机端）
  if (track) {
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      isDragging = true;
    }, { passive: true });

    track.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      touchEndX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', () => {
      if (!isDragging) return;
      isDragging = false;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          goToPage(currentPage + 1); // 向左滑 → 下一张
        } else {
          goToPage(currentPage - 1); // 向右滑 → 上一张
        }
      }
    }, { passive: true });
  }

  // 窗口 resize 时重新计算
  window.addEventListener('resize', () => recalc());
})();
