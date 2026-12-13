import { useCallback, useEffect, useRef, useState } from 'react';
import { UI_COPY, type Locale, type ThemeMode } from './data/content';
import { useLatestRelease } from './hooks/useLatestRelease';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SourcesStrip } from './components/SourcesStrip';
import { CvStudioDesk } from './components/CvStudioDesk';
import { FeatureGrid } from './components/FeatureGrid';
import { PrivacyManifesto } from './components/PrivacyManifesto';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { EarlyAccessModal } from './components/EarlyAccessModal';
import { LegalPage } from './components/LegalPages';
import { Toast } from './components/Toast';
import { normalizeAppRoute, type AppRoute } from './utils/rovakLogic';
import { smoothScrollToSection } from './utils/smoothScroll';

const STORAGE_THEME = 'rovak-theme';
const STORAGE_LOCALE = 'rovak-locale';
const SECTION_IDS = ['radar', 'studio', 'voice-pdf', 'privacy'] as const;

function readStored<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const val = window.localStorage.getItem(key);
    if (val && (allowed as readonly string[]).includes(val)) {
      return val as T;
    }
  } catch {
    // Ignore storage access errors in private contexts
  }
  return fallback;
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizeAppRoute(window.location.pathname),
  );
  const [locale, setLocale] = useState<Locale>(() =>
    readStored(STORAGE_LOCALE, ['en', 'ar'] as const, 'en'),
  );
  const [theme, setTheme] = useState<ThemeMode>(() =>
    readStored(STORAGE_THEME, ['light', 'dark'] as const, 'light'),
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('radar');
  const toastTimerRef = useRef<number | null>(null);

  const { release } = useLatestRelease();

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 4200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeAppRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === 'ar' ? 'rtl' : 'ltr';
    const baseTitle =
      locale === 'ar' ? 'روفاك — الذكاء المهني' : 'Rovak — Career Intelligence';
    if (route === '/privacy') {
      document.title = `${UI_COPY[locale].legal.privacy.title} · ${baseTitle}`;
    } else if (route === '/delete-account') {
      document.title = `${UI_COPY[locale].legal.deleteAccount.title} · ${baseTitle}`;
    } else {
      document.title = baseTitle;
    }
    try {
      window.localStorage.setItem(STORAGE_LOCALE, locale);
    } catch {
      // Ignore storage write errors
    }
  }, [locale, route]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  const handleToggleLocale = () => {
    setToastMessage(null);
    setLocale((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleNavigateRoute = useCallback((nextRoute: AppRoute) => {
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    setRoute(nextRoute);
    if (nextRoute === '/privacy') {
      setActiveSection('privacy');
    } else if (nextRoute === '/') {
      setActiveSection('radar');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    if (route !== '/') return;
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestId: string | null = null;
        let bestRatio = 0;
        for (const id of SECTION_IDS) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [route]);

  const handleJumpToSection = useCallback(
    (sectionId: string) => {
      if (route !== '/') {
        handleNavigateRoute('/');
        window.setTimeout(() => {
          setActiveSection(sectionId);
          smoothScrollToSection(sectionId);
        }, 80);
        return;
      }
      setActiveSection(sectionId);
      smoothScrollToSection(sectionId);
    },
    [route, handleNavigateRoute],
  );

  return (
    <div className="min-h-screen bg-[#F5F2EB] dark:bg-[#11100F] text-[#11100F] dark:text-[#F5F2EB] transition-colors duration-200">
      <Header
        locale={locale}
        theme={theme}
        activeSection={activeSection}
        currentRoute={route}
        onJumpToSection={handleJumpToSection}
        onNavigateRoute={handleNavigateRoute}
        onToggleLocale={handleToggleLocale}
        onToggleTheme={handleToggleTheme}
        onOpenEarlyAccess={() => setModalOpen(true)}
      />

      <main>
        {route === '/' ? (
          <>
            <HeroSection
              locale={locale}
              release={release}
              onOpenEarlyAccess={() => setModalOpen(true)}
              onJumpToSection={handleJumpToSection}
            />

            <SourcesStrip locale={locale} />

            <CvStudioDesk
              locale={locale}
              onExportSample={() => showToast(UI_COPY[locale].toasts.pdfExported)}
            />

            <FeatureGrid
              locale={locale}
              onJumpToStudio={() => handleJumpToSection('studio')}
              onPreviewExport={showToast}
            />

            <PrivacyManifesto locale={locale} />
          </>
        ) : (
          <LegalPage
            route={route}
            locale={locale}
            onNavigate={handleNavigateRoute}
          />
        )}

        <FinalCtaFooter
          locale={locale}
          release={release}
          showCtaSection={route === '/'}
          onOpenEarlyAccess={() => setModalOpen(true)}
          onToggleLocale={handleToggleLocale}
          onFooterToast={showToast}
          onJumpToSection={handleJumpToSection}
          onNavigateRoute={handleNavigateRoute}
        />
      </main>

      <EarlyAccessModal
        open={modalOpen}
        locale={locale}
        release={release}
        onClose={() => setModalOpen(false)}
        onActionToast={showToast}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
