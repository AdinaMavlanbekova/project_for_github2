import { Outlet, ScrollRestoration } from 'react-router-dom';
import { Suspense, useState, useEffect, type FC } from 'react';
import type { BreadcrumbItem } from '@/ui/breadcrumbs/types/types';
import { Breadcrumbs, Loader } from '@/ui';
import { Header } from '@/module/header/view/Header';
import { EyePanel } from '@/module/accessibility/AccessibilityPanel';
import { Footer } from '@/module/footer/Footer';
import { BreadcrumbsContext } from '@/ui/breadcrumbs/view/BreadcrumbsContext';
import { Loading } from '@/module/loading/Loading';

export const Layout: FC = () => {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [crumbItems, setCrumbItems] = useState<BreadcrumbItem[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => {
        setIsVisible(false);
      }, 400);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <BreadcrumbsContext.Provider
      value={{ items: crumbItems, setItems: setCrumbItems }}
    >
      <>
        {isVisible && <Loading hidden={!isLoading} />}

        <div className={isPanelOpen ? 'panelOpen' : ''}>
          {isPanelOpen && <EyePanel onClose={() => setIsPanelOpen(false)} />}
          <Header onOpenPanel={() => setIsPanelOpen(true)} />
          <Suspense fallback={<Loader />}>
            <main>
              <Breadcrumbs />
              <Outlet />
              <ScrollRestoration />
            </main>
          </Suspense>

          <Footer />
        </div>
      </>
    </BreadcrumbsContext.Provider>
  );
};
