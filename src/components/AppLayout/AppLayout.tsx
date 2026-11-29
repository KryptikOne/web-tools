'use client';

import { ReactNode } from 'react';
import Sidebar from '@/components/Sidebar/Sidebar';
import TopBar from '@/components/TopBar/TopBar';
import ErrorBoundary from '@/components/ErrorBoundary/ErrorBoundary';
import ToolStructuredData from '@/components/JsonLd/ToolStructuredData';
import { SITE } from '@/config/seo';
import styles from './AppLayout.module.scss';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className={styles.appLayout}>
      <ToolStructuredData />
      <Sidebar />
      <div className={styles.mainWrapper}>
        <TopBar />
        <main className={styles.mainContent}>
          <ErrorBoundary>
            {children}
          </ErrorBoundary>
        </main>
        <footer className={`px-8 py-6 max-md:px-4 ${styles.footer}`}>
          A <a href={SITE.url} className={styles.footerLink}>bittbott.dev</a> project
        </footer>
      </div>
    </div>
  );
}
