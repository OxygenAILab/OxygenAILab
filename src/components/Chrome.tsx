import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  CodeXml,
  FlaskConical,
  Mail,
  PanelRight,
  Search,
} from "lucide-react";
import { siteConfig } from "../config";
import { useI18n } from "../i18n";
import type { Localized } from "../data/content";

export type PageKey =
  | "home"
  | "about"
  | "model"
  | "careers"
  | "career-search"
  | "career-detail"
  | "research"
  | "research-index"
  | "tanatos"
  | "thanatos-article"
  | "mnemosyne-article"
  | "ariadne-article"
  | "prima-beta-8"
  | "odysseus-training-path"
  | "nothing-platform-astra"
  | "nothing-platform-deepseek-1214"
  | "oxygenveriflow-age-range"
  | "prima-public-beta"
  | "prima-beta-test"
  | "prima-beta-research"
  | "sparkplan-primaplan-pricing"
  | "progress"
  | "news"
  | "product-releases"
  | "release-notes"
  | "company-announcements"
  | "developers"
  | "contact"
  | "privacy"
  | "terms";

type NavItem = {
  page?: PageKey;
  href?: string;
  label: Localized;
  external?: boolean;
  disabled?: boolean;
};

type NavSection = {
  label: Localized;
  links: NavItem[];
};

type NavEntry = {
  id: string;
  label: Localized;
  sections: NavSection[];
};

const link = (label: Localized, href: string, external = false): NavItem => ({
  label,
  href,
  external,
});

const pageLink = (label: Localized, page: PageKey): NavItem => ({
  label,
  page,
});

const disabledLink = (label: Localized): NavItem => ({
  label,
  disabled: true,
});

const itemLabel = (zh: string, en = zh): Localized => ({ zh, en });

// OpenAI-style information architecture, adapted to the products we actually have.
const NAV: NavEntry[] = [
  {
    id: "research",
    label: itemLabel("研究", "Research"),
    sections: [
      {
        label: itemLabel("探索 研究", "Explore research"),
        links: [
          pageLink(itemLabel("研究索引", "Research index"), "research-index"),
          pageLink(itemLabel("研究概览", "Research overview"), "research"),
        ],
      },
      {
        label: itemLabel("最新进展", "Latest progress"),
        links: [
          link(itemLabel("Ariadne"), "/index/introducing-ariadne/"),
          link(itemLabel("Mnemosyne"), "/index/introducing-mnemosyne/"),
          link(itemLabel("Odysseus"), "/progress/#odysseus"),
          link(itemLabel("Hypnos"), "/progress/#hypnos"),
          link(itemLabel("DynamicCognition"), "/progress/#dynamic-cognition"),
        ],
      },
    ],
  },
  {
    id: "products",
    label: itemLabel("产品", "Products"),
    sections: [
      {
        label: itemLabel("探索 产品", "Explore products"),
        links: [
          link(itemLabel("Prima"), siteConfig.productUrl, true),
          pageLink(itemLabel("Thanatos"), "tanatos"),
          link(itemLabel("OxygenVeriflow"), siteConfig.veriflowUrl, true),
          link(itemLabel("OxygenDrop"), siteConfig.dropUrl, true),
          link(itemLabel("OxygenCloud"), siteConfig.cloudUrl, true),
        ],
      },
      {
        label: itemLabel("进一步", "Further"),
        links: [
          link(itemLabel("Prima Beta 8", "Prima Beta 8"), "/news/prima-beta-8/"),
          pageLink(itemLabel("最新资讯", "Latest news"), "product-releases"),
          pageLink(itemLabel("发布说明", "Release notes"), "release-notes"),
          disabledLink(itemLabel("安全", "Safety")),
          pageLink(itemLabel("政策", "Policies"), "terms"),
        ],
      },
    ],
  },
  {
    id: "enterprise",
    label: itemLabel("企业", "Enterprise"),
    sections: [
      {
        label: itemLabel("探索 企业", "Explore enterprise"),
        links: [
          disabledLink(itemLabel("概览", "Overview")),
          disabledLink(itemLabel("解决方案", "Solutions")),
          disabledLink(itemLabel("定价", "Pricing")),
          disabledLink(itemLabel("联系我们", "Contact us")),
        ],
      },
      {
        label: itemLabel("产品", "Products"),
        links: [
          link(itemLabel("OxygenVeriflow"), siteConfig.veriflowUrl, true),
          link(itemLabel("Nothing Platform"), siteConfig.nothingPlatformUrl, true),
        ],
      },
      {
        label: itemLabel("解决方案", "Solutions"),
        links: [
          link(itemLabel("年龄估算算法", "Age estimation"), "/news/oxygenveriflow-age-range/"),
          link(itemLabel("智能体对抗验证流", "Agent verification"), siteConfig.veriflowUrl, true),
          link(itemLabel("企业级 LLM API 调用", "Enterprise LLM API"), siteConfig.nothingPlatformUrl, true),
        ],
      },
    ],
  },
  {
    id: "developers",
    label: itemLabel("开发人员", "Developers"),
    sections: [
      {
        label: itemLabel("探索 开发人员", "Explore developers"),
        links: [
          link(itemLabel("Prima"), siteConfig.productUrl, true),
          link(itemLabel("Nothing Platform"), siteConfig.nothingPlatformUrl, true),
          link(itemLabel("回响 Hub"), siteConfig.hubUrl, true),
          disabledLink(itemLabel("开放模型", "Open models")),
        ],
      },
      {
        label: itemLabel("资源", "Resources"),
        links: [
          link(itemLabel("文档", "Docs"), `${siteConfig.productUrl}docs/`, true),
          link(itemLabel("博客", "Blog"), `${siteConfig.productUrl}news/`, true),
          link(itemLabel("Prima 更新日志", "Prima changelog"), `${siteConfig.productUrl}news/`, true),
        ],
      },
    ],
  },
  {
    id: "company",
    label: itemLabel("公司", "Company"),
    sections: [
      {
        label: itemLabel("探索 公司", "Explore company"),
        links: [
          pageLink(itemLabel("公司动态", "Company news"), "company-announcements"),
          pageLink(itemLabel("关于我们", "About us"), "about"),
          pageLink(itemLabel("工作机会", "Careers"), "careers"),
          disabledLink(itemLabel("投资与支持", "Investment and support")),
        ],
      },
      {
        label: itemLabel("进一步", "Further"),
        links: [
          pageLink(itemLabel("政策", "Policies"), "privacy"),
          disabledLink(itemLabel("价值观", "Values")),
        ],
      },
    ],
  },
];

function navHref(page: PageKey | undefined, active: PageKey) {
  if (!page) return active === "home" ? "#top" : "/";
  if (page === "research-index") {
    return active === page ? "#top" : "/research/index/";
  }
  if (page === "tanatos") {
    return active === page ? "#top" : "/index/introducing-clio-tanatos/";
  }
  if (page === "thanatos-article") {
    return active === page ? "#top" : "/index/thanatos-prometheus/";
  }
  if (page === "mnemosyne-article") {
    return active === page ? "#top" : "/index/introducing-mnemosyne/";
  }
  if (page === "ariadne-article") {
    return active === page ? "#top" : "/index/introducing-ariadne/";
  }
  if (page === "prima-beta-8") {
    return active === page ? "#top" : "/news/prima-beta-8/";
  }
  if (page === "odysseus-training-path") {
    return active === page ? "#top" : "/index/building-odysseus-training-path/";
  }
  if (page === "nothing-platform-astra") {
    return active === page ? "#top" : "/news/nothing-platform-gpt-6-3-astra/";
  }
  if (page === "nothing-platform-deepseek-1214") {
    return active === page ? "#top" : "/news/nothing-platform-deepseek-flash-1214/";
  }
  if (page === "oxygenveriflow-age-range") {
    return active === page ? "#top" : "/news/oxygenveriflow-age-range/";
  }
  if (page === "prima-public-beta") {
    return active === page ? "#top" : "/news/prima-public-beta/";
  }
  if (page === "prima-beta-test") {
    return active === page ? "#top" : "/news/prima-beta-test/";
  }
  if (page === "prima-beta-research") {
    return active === page ? "#top" : "/news/prima-beta-research/";
  }
  if (page === "sparkplan-primaplan-pricing") {
    return active === page ? "#top" : "/news/sparkplan-primaplan-pricing/";
  }
  if (page === "product-releases") {
    return active === page ? "#top" : "/news/product-releases/";
  }
  if (page === "release-notes") {
    return active === page ? "#top" : "/products/release-notes/";
  }
  if (page === "career-search") {
    return active === page ? "#top" : "/careers/search/";
  }
  if (page === "company-announcements") {
    return active === page ? "#top" : "/news/company-announcements/";
  }
  return page === active ? "#top" : `/${page}/`;
}

function itemHref(item: NavItem, active: PageKey) {
  return item.page ? navHref(item.page, active) : item.href ?? navHref(undefined, active);
}

function itemIsCurrent(item: NavItem, active: PageKey) {
  if (item.disabled) return false;
  if (item.page) {
    if (item.page === "careers" && (active === "career-search" || active === "career-detail")) {
      return true;
    }
    return item.page === active;
  }
  if (!item.href || item.external) return false;
  const path = active === "home"
    ? "/"
    : active === "product-releases"
      ? "/news/product-releases/"
      : active === "release-notes"
        ? "/products/release-notes/"
        : active === "company-announcements"
          ? "/news/company-announcements/"
          : active === "mnemosyne-article"
            ? "/index/introducing-mnemosyne/"
          : active === "ariadne-article"
            ? "/index/introducing-ariadne/"
          : active === "prima-beta-8"
            ? "/news/prima-beta-8/"
          : active === "oxygenveriflow-age-range"
            ? "/news/oxygenveriflow-age-range/"
          : active === "prima-public-beta"
            ? "/news/prima-public-beta/"
          : active === "prima-beta-test"
            ? "/news/prima-beta-test/"
          : active === "prima-beta-research"
            ? "/news/prima-beta-research/"
          : active === "sparkplan-primaplan-pricing"
            ? "/news/sparkplan-primaplan-pricing/"
        : `/${active}/`;
  return item.href === path || item.href.startsWith(path);
}

export function Header({ active = "home" }: { active?: PageKey }) {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const mobileBackRef = useRef<HTMLButtonElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const searchButtonRef = useRef<HTMLButtonElement | null>(null);
  const searchPanelRef = useRef<HTMLDivElement | null>(null);
  const menuDwellTimerRef = useRef<number | null>(null);
  const menuCloseTimerRef = useRef<number | null>(null);
  const pointerSampleRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const { locale } = useI18n();

  useEffect(() => {
    if (!open) return;
    drawerRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (mobileSubmenu) {
          setMobileSubmenu(null);
        } else {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileSubmenu, open]);

  useEffect(() => {
    if (!openGroup) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const wasSearch = openGroup === "search";
        setOpenGroup(null);
        if (wasSearch) {
          searchButtonRef.current?.focus({ preventScroll: true });
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openGroup]);

  useEffect(() => {
    if (openGroup !== "search") return;
    const frame = window.requestAnimationFrame(() => searchInputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [openGroup]);

  useEffect(() => {
    if (openGroup !== "search") return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [openGroup]);

  useEffect(
    () => () => {
      if (menuDwellTimerRef.current) window.clearTimeout(menuDwellTimerRef.current);
      if (menuCloseTimerRef.current) window.clearTimeout(menuCloseTimerRef.current);
    },
    [],
  );

  const closeAll = () => {
    setOpen(false);
    setOpenGroup(null);
    setMobileSubmenu(null);
    setSearchQuery("");
  };

  const clearMenuDwell = () => {
    if (menuDwellTimerRef.current) {
      window.clearTimeout(menuDwellTimerRef.current);
      menuDwellTimerRef.current = null;
    }
  };

  const clearMenuClose = () => {
    if (menuCloseTimerRef.current) {
      window.clearTimeout(menuCloseTimerRef.current);
      menuCloseTimerRef.current = null;
    }
  };

  const scheduleMenuOpen = (id: string, event: ReactPointerEvent<HTMLDivElement>) => {
    const now = performance.now();
    const previous = pointerSampleRef.current;
    const speed = previous
      ? Math.hypot(event.clientX - previous.x, event.clientY - previous.y) /
        Math.max(now - previous.time, 1) *
        1000
      : 0;
    pointerSampleRef.current = { x: event.clientX, y: event.clientY, time: now };
    clearMenuDwell();

    if (speed > 800) return;
    clearMenuClose();
    menuDwellTimerRef.current = window.setTimeout(() => {
      menuDwellTimerRef.current = null;
      setOpenGroup(id);
    }, 140);
  };

  const scheduleMenuClose = (id: string) => {
    clearMenuDwell();
    clearMenuClose();
    pointerSampleRef.current = null;
    menuCloseTimerRef.current = window.setTimeout(() => {
      menuCloseTimerRef.current = null;
      setOpenGroup((current) => (current === id ? null : current));
    }, 300);
  };

  const searchableLinks = Array.from(
    new Map(
      NAV.flatMap((entry) =>
        entry.sections.flatMap((section) =>
          section.links.filter((item) => !item.disabled).map((item) => ({
            ...item,
            section: section.label,
          })),
        ),
      ).map((item): [string, typeof item] => [
        `${item.label.en}:${item.page ?? item.href ?? ""}`,
        item,
      ]),
    ).values(),
  );
  const searchNeedle = searchQuery.trim().toLowerCase();
  const searchMatches = searchNeedle
    ? searchableLinks
        .filter((item) =>
          `${item.label.zh} ${item.label.en} ${item.section.zh} ${item.section.en}`
            .toLowerCase()
            .includes(searchNeedle),
        )
        .slice(0, 8)
    : searchableLinks.slice(0, 6);

  // 抽屉是全屏浮层：Tab 在抽屉内循环，不落到被遮住的主内容上
  const onDrawerKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const focusables = drawerRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    if (!focusables?.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const current = document.activeElement;
    if (event.shiftKey) {
      if (current === first || current === drawerRef.current) {
        event.preventDefault();
        last.focus();
      }
    } else if (current === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const onSearchKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const focusables = searchPanelRef.current?.querySelectorAll<HTMLElement>("input, a[href]");
    if (!focusables?.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const current = document.activeElement;
    if (event.shiftKey && current === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && current === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <header className="site-header" id="top">
        <div className="container header-inner">
          <a className="brand" href="/" aria-label={locale === "zh" ? "OxygenAI 首页" : "OxygenAI home"}>
            <span>{siteConfig.brand}</span>
          </a>
          <nav className="site-nav" aria-label={locale === "zh" ? "主导航" : "Main navigation"}>
            {NAV.map((entry) => {
              const opened = openGroup === entry.id;
              const current = entry.sections.some((section) =>
                section.links.some((item) => itemIsCurrent(item, active)),
              );

              return (
                <div
                  key={entry.id}
                  className={`nav-group${current ? " is-current" : ""}${opened ? " is-open" : ""}`}
                  onPointerEnter={(event) => scheduleMenuOpen(entry.id, event)}
                  onPointerMove={(event) => scheduleMenuOpen(entry.id, event)}
                  onPointerLeave={() => scheduleMenuClose(entry.id)}
                  onFocus={() => {
                    clearMenuDwell();
                    clearMenuClose();
                    setOpenGroup(entry.id);
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                      setOpenGroup(null);
                    }
                  }}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={opened}
                    aria-controls={`nav-panel-${entry.id}`}
                    onClick={() => {
                      clearMenuDwell();
                      clearMenuClose();
                      setOpenGroup(entry.id);
                    }}
                  >
                    {entry.label[locale]}
                  </button>
                  <div className="nav-panel nav-panel-mega" id={`nav-panel-${entry.id}`}>
                    <div className="mega-card">
                      {entry.sections.map((section) => (
                        <section className="mega-section" key={section.label.en}>
                          <p className="mega-section-label">{section.label[locale]}</p>
                          {section.links.map((item) => item.disabled ? (
                            <span
                              key={`${entry.id}-${section.label.en}-${item.label.en}`}
                              className="mega-link is-disabled"
                              aria-disabled="true"
                            >
                              {item.label[locale]}
                            </span>
                          ) : (
                            <a
                              key={`${entry.id}-${section.label.en}-${item.label.en}`}
                              className="mega-link"
                              href={itemHref(item, active)}
                              target={item.external ? "_blank" : undefined}
                              rel={item.external ? "noopener noreferrer" : undefined}
                              aria-current={itemIsCurrent(item, active) ? "page" : undefined}
                              onClick={() => setOpenGroup(null)}
                            >
                              {item.label[locale]}
                              {item.external ? <span aria-hidden="true">↗</span> : null}
                            </a>
                          ))}
                        </section>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>
          <div className="header-actions">
            <div
              className={`nav-group search-group${openGroup === "search" ? " is-open" : ""}`}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setOpenGroup(null);
                }
              }}
            >
              <button
                type="button"
                className="nav-search"
                ref={searchButtonRef}
                aria-label={locale === "zh" ? "搜索导航" : "Search navigation"}
                aria-expanded={openGroup === "search"}
                aria-controls="nav-panel-search"
                onClick={() => setOpenGroup("search")}
              >
                <Search className="nav-search-icon" aria-hidden="true" strokeWidth={1.6} />
              </button>
              <div
                className="nav-panel nav-panel-search"
                id="nav-panel-search"
                ref={searchPanelRef}
                role="dialog"
                aria-label={locale === "zh" ? "搜索 OxygenAI" : "Search OxygenAI"}
                aria-hidden={openGroup !== "search"}
                onKeyDown={onSearchKeyDown}
              >
                <div className="search-card">
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder={locale === "zh" ? "搜索 OxygenAI" : "Search OxygenAI"}
                    aria-label={locale === "zh" ? "搜索 OxygenAI" : "Search OxygenAI"}
                  />
                  <div className="search-results">
                    {searchMatches.map((item) => (
                      <a
                        key={`${item.section.en}-${item.label.en}`}
                        href={itemHref(item, active)}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        onClick={() => {
                          setOpenGroup(null);
                          setSearchQuery("");
                        }}
                      >
                        <span>{item.label[locale]}</span>
                        <small>{item.section[locale]}</small>
                      </a>
                    ))}
                    {searchMatches.length === 0 ? (
                      <p>{locale === "zh" ? "没有找到匹配内容。" : "No matching results."}</p>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
            <span className="header-action-divider" aria-hidden="true" />
            <div
              className={`nav-group account-group${openGroup === "account" ? " is-open" : ""}`}
              onMouseEnter={() => setOpenGroup("account")}
              onMouseLeave={() => setOpenGroup(null)}
              onFocus={() => setOpenGroup("account")}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setOpenGroup(null);
                }
              }}
            >
              <button
                type="button"
                className="header-login"
                aria-haspopup="true"
                aria-expanded={openGroup === "account"}
                aria-controls="account-menu"
                onClick={() => setOpenGroup("account")}
              >
                {locale === "zh" ? "登录" : "Sign in"}
                <ChevronDown className="nav-login-icon" aria-hidden="true" strokeWidth={1.6} />
              </button>
              <div className="nav-panel nav-panel-account" id="account-menu">
                <div className="nav-card account-menu-card">
                  <a href={siteConfig.productUrl} target="_blank" rel="noopener noreferrer">
                    Prima
                  </a>
                  <a href={siteConfig.nothingPlatformUrl} target="_blank" rel="noopener noreferrer">
                    API 平台
                  </a>
                </div>
              </div>
            </div>
            <a className="button ghost header-contact" href="/contact/">
              {locale === "zh" ? "联系我们" : "Contact us"}
            </a>
            <a
              className="button primary header-trial"
              href={siteConfig.productUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {locale === "zh" ? "试用 Prima" : "Try Prima"}
            </a>
          </div>
          <button
            type="button"
            className="nav-toggle"
            ref={toggleRef}
            aria-label={open ? (locale === "zh" ? "关闭菜单" : "Close menu") : (locale === "zh" ? "打开菜单" : "Open menu")}
            aria-expanded={open}
            aria-controls="site-drawer"
            onClick={() => {
              setOpenGroup(null);
              setMobileSubmenu(null);
              setSearchQuery("");
              setOpen((value) => !value);
            }}
          >
            <PanelRight className="nav-toggle-icon" aria-hidden="true" strokeWidth={1.75} />
          </button>
        </div>
      </header>
      {openGroup && !open ? (
        <div
          className="nav-scrim"
          aria-hidden="true"
          onClick={() => setOpenGroup(null)}
        />
      ) : null}
      <div
        id="site-drawer"
        className={open ? "nav-drawer open" : "nav-drawer"}
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        inert={!open}
        aria-label={locale === "zh" ? "站点导航" : "Site navigation"}
        tabIndex={-1}
        onKeyDown={onDrawerKeyDown}
      >
        <div className="container nav-drawer-inner">
          <nav aria-label={locale === "zh" ? "移动导航" : "Mobile navigation"}>
            {mobileSubmenu ? (
              <div className="nav-drawer-submenu">
                <button
                  ref={mobileBackRef}
                  type="button"
                  className="nav-drawer-back"
                  onClick={() => {
                    setMobileSubmenu(null);
                    window.requestAnimationFrame(() => {
                      drawerRef.current?.querySelector<HTMLButtonElement>(".nav-drawer-category")?.focus();
                    });
                  }}
                >
                  <ArrowLeft aria-hidden="true" />
                  {locale === "zh" ? "返回" : "Back"}
                </button>
                {NAV.filter((entry) => entry.id === mobileSubmenu).map((entry) => (
                  <section className="nav-drawer-group" id={`nav-drawer-${entry.id}`} key={entry.id}>
                    <h2 className="nav-drawer-group-title">{entry.label[locale]}</h2>
                    {entry.sections.map((section) => (
                      <div className="nav-drawer-section" key={section.label.en}>
                        <p className="nav-drawer-subheading">{section.label[locale]}</p>
                        {section.links.map((item) => item.disabled ? (
                          <span
                            key={`${entry.id}-${section.label.en}-${item.label.en}`}
                            className="nav-link is-disabled"
                            aria-disabled="true"
                          >
                            {item.label[locale]}
                          </span>
                        ) : (
                          <a
                            key={`${entry.id}-${section.label.en}-${item.label.en}`}
                            className="nav-link"
                            href={itemHref(item, active)}
                            target={item.external ? "_blank" : undefined}
                            rel={item.external ? "noopener noreferrer" : undefined}
                            aria-current={itemIsCurrent(item, active) ? "page" : undefined}
                            onClick={closeAll}
                          >
                            {item.label[locale]}
                          </a>
                        ))}
                      </div>
                    ))}
                  </section>
                ))}
              </div>
            ) : (
              <div className="nav-drawer-root">
                {NAV.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    className="nav-drawer-category"
                    aria-haspopup="true"
                    aria-controls={`nav-drawer-${entry.id}`}
                    onClick={() => {
                      setMobileSubmenu(entry.id);
                      window.requestAnimationFrame(() => mobileBackRef.current?.focus());
                    }}
                  >
                    <span>{entry.label[locale]}</span>
                    <ChevronRight aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </nav>
          <div className="nav-drawer-actions">
            <a
              className="button ghost"
              href={siteConfig.accountUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeAll}
            >
              {locale === "zh" ? "登录 OxygenAccount" : "Sign in"}
            </a>
            <a
              className="button primary"
              href={siteConfig.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeAll}
            >
              {locale === "zh" ? "试用 Prima" : "Try Prima"}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export function Footer({ active = "home" }: { active?: PageKey }) {
  const { locale } = useI18n();
  const columns = NAV.map((entry) => ({
    heading: entry.label[locale],
    links: Array.from(
      new Map(
        entry.sections
          .flatMap((section) => section.links)
          .map((item): [string, NavItem] => [
            `${item.label.en}:${item.page ?? item.href ?? ""}`,
            item,
          ]),
      ).values(),
    ),
  }));

  return (
    <footer className="site-footer">
      <div className="container footer-grid footer-grid-wide">
        {columns.map((column) => (
          <div className="footer-col" key={column.heading}>
            <p className="footer-heading">{column.heading}</p>
            <nav aria-label={column.heading}>
              {column.links.map((item) => item.disabled ? (
                <span
                  key={`${column.heading}-${item.label.en}`}
                  className="footer-disabled-link"
                  aria-disabled="true"
                >
                  {item.label[locale]}
                </span>
              ) : (
                <a
                  key={`${column.heading}-${item.label.en}`}
                  href={itemHref(item, active)}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-current={itemIsCurrent(item, active) ? "page" : undefined}
                >
                  {item.label[locale]}
                  {item.external ? " ↗" : ""}
                </a>
              ))}
            </nav>
          </div>
        ))}
      </div>
      <div className="container footer-bottom">
        <div className="footer-social" aria-label={locale === "zh" ? "社交与联系" : "Social and contact"}>
          <a
            href="https://github.com/OxygenAILab"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <CodeXml aria-hidden="true" strokeWidth={1.8} />
          </a>
          <a
            href={siteConfig.labUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="OxygenAI Lab"
            title="OxygenAI Lab"
          >
            <FlaskConical aria-hidden="true" strokeWidth={1.8} />
          </a>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            aria-label={locale === "zh" ? "电子邮件" : "Email"}
            title={locale === "zh" ? "电子邮件" : "Email"}
          >
            <Mail aria-hidden="true" strokeWidth={1.8} />
          </a>
        </div>
        <p>&copy; 2026 OxygenAI</p>
        <p>{locale === "zh" ? "保留所有权利" : "All rights reserved"}</p>
      </div>
    </footer>
  );
}
