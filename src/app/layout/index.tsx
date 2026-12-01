import { lazy, type ReactNode } from 'react';
import { ScrollRestoration, useLocation } from 'react-router-dom';

import { Header } from '@/widgets/header';

import { Breadcrumb } from '@/features/breadcrumb';

import { TooltipProvider } from '@/shared/ui';

const FooterLazy = lazy(() => import('@/widgets/footer'));

const tooltipDelay = 1000; // ms

const productsListPageRegExp = new RegExp(/^\/catalog\/\d+\/\d+$/);

export const Layout = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();

  return (
    <TooltipProvider delay={tooltipDelay}>
      <Header />
      <Breadcrumb />
      <main className="flex flex-col flex-1 gap-5 px-2 pt-4 pb-6 max-w-screen-xl w-full">
        {children}
      </main>
      <FooterLazy />
      <ScrollRestoration
        getKey={(location) => {
          // Для списка — уникальный ключ на каждый визит, чтобы ScrollRestoration никогда не сохранял/восстанавливал для него (там свои якоря)
          if (productsListPageRegExp.test(pathname))
            return `products-${Math.random()}`;
          // Для всех остальных — дефолтное поведение (скролл наверх на новом маршруте)
          return location.key;
        }}
      />
    </TooltipProvider>
  );
};
