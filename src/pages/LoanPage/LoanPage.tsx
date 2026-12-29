import { useCallback, useState } from 'react';
import type { ApplicationStep } from '../../types/loan';
import type { HeaderNavItem } from '../../components/Header/Header';
import type { TabKey } from '../../components/ProductTabs/tabs';
import { Header } from '../../components/Header/Header';
import { Hero } from '../../components/Hero/Hero';
import { ProductTabs } from '../../components/ProductTabs/ProductTabs';
import { ApplicationSection } from '../../components/ApplicationSection/ApplicationSection';
import { Footer } from '../../components/Footer/Footer';
import './LoanPage.scss';

function scrollToSection(hash: string) {
  if (hash === '#top' || hash === '#') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const target = document.getElementById(hash.replace('#', ''));
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function LoanPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('about');
  const [applicationStep, setApplicationStep] = useState<ApplicationStep>('form');
  const handleStepChange = useCallback((step: ApplicationStep) => {
    setApplicationStep(step);
  }, []);

  const handleNavigate = useCallback((item: HeaderNavItem) => {
    if (item.tab) {
      setActiveTab(item.tab);
    }
    // задержка перед переходом к новой секции, чтобы React трисовал новую вкладку
    window.setTimeout(() => scrollToSection(item.href), 30);
  }, []);

  const handleApply = useCallback(() => {
    setActiveTab('about');
    window.setTimeout(() => scrollToSection('#application'), 30);
  }, []);

  return (
    <div className="loan-page">
      <div className="loan-page__shell">
        <Header onNavigate={handleNavigate} />

        <main className="loan-page__main">
          <div className="loan-page__container container">
            <Hero
              onApply={handleApply}
              actionLabel={applicationStep === 'offers' ? 'Choose an offer' : 'Apply for card'}
            />
            <ProductTabs activeTab={activeTab} onChange={setActiveTab} />
            <ApplicationSection onStepChange={handleStepChange} />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
