import { PRODUCT_TABS } from './tabs';
import type { TabKey } from './tabs';
import { Features } from '../Features/Features';
import { Steps } from '../Steps/Steps';
import { Accordion } from '../Accordion/Accordion';
import type { AccordionItem } from '../Accordion/Accordion';
import { CheckCircleIcon } from '../icons';
import { Tabs } from '../Tabs/Tabs';
import './ProductTabs.scss';

interface ProductTabsProps {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
}

const RATES = [
  { title: '0%', text: 'During the interest-free period — up to 160 days on purchases' },
  { title: 'from 15%', text: 'Interest rate after the interest-free period, per annum' },
  { title: '0 ₽', text: 'Card service and online banking' },
  { title: 'Up to 600 000 ₽', text: 'Credit limit with a fast online decision' },
];

const CASHBACK = [
  { value: '10%', title: 'Online shopping', text: 'Cashback from partner stores and marketplaces' },
  { value: '5%', title: 'Supermarkets', text: 'For every purchase in partner grocery chains' },
  { value: '5%', title: 'Cafés and restaurants', text: 'When you pay for your bill with the card' },
  {
    value: '1%',
    title: 'All other purchases',
    text: 'On every payment where special rates do not apply',
  },
];

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: 'how-to-get',
    title: 'How do I get a credit card?',
    content:
      'Fill out the online application on this page and find out the bank’s decision right away. Then choose a suitable offer and the bank will deliver the card free of charge to a place and time that is convenient for you.',
  },
  {
    id: 'interest-free-period',
    title: 'What is the interest-free period?',
    content:
      'The interest-free period lasts up to 160 days. During this time you can use the credit limit without paying interest — you only need to make the minimum monthly payments on time.',
  },
  {
    id: 'service-cost',
    title: 'How much does card service cost?',
    content:
      'Card service is free. You also get free cash withdrawals and transfers within the limit of up to 50 000 ₽ per month.',
  },
  {
    id: 'documents',
    title: 'What documents are required?',
    content:
      'Only a passport and the contact details you enter in the application form. No certificates or visits to the bank branch are needed.',
  },
  {
    id: 'repayment',
    title: 'How do I repay the debt?',
    content:
      'You can top up your card for free via online banking, at any ATM or by transferring money from another card. The minimum monthly payment is 5% of the outstanding debt.',
  },
];

const TAB_ITEMS = PRODUCT_TABS.map((tab) => ({ id: tab.key, label: tab.label }));

function aboutPanel() {
  return (
    <>
      <Features />
      <Steps />
    </>
  );
}

function ratesPanel() {
  return (
    <div className="tabs-content">
      <h2 className="tabs-content__title">Rates and conditions</h2>
      <p className="tabs-content__lead">
        Transparent terms without hidden fees. The exact rate for your offer is calculated after you
        fill out the application.
      </p>
      <ul className="tabs-content__grid">
        {RATES.map((item) => (
          <li className="tabs-content__card" key={item.title}>
            <span className="tabs-content__value">{item.title}</span>
            <p className="tabs-content__text">{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function cashbackPanel() {
  return (
    <div className="tabs-content">
      <h2 className="tabs-content__title">Cashback</h2>
      <p className="tabs-content__lead">
        Get real money back with every purchase. Cashback is credited to your account at the end of
        each billing period.
      </p>
      <ul className="tabs-content__grid">
        {CASHBACK.map((item) => (
          <li className="tabs-content__card tabs-content__card--accent" key={item.title}>
            <span className="tabs-content__value">{item.value}</span>
            <h3 className="tabs-content__card-title">{item.title}</h3>
            <p className="tabs-content__text">{item.text}</p>
          </li>
        ))}
      </ul>
      <p className="tabs-content__note">
        <CheckCircleIcon width={18} height={18} />
        <span>
          The maximum cashback amount is not limited. Partner categories and rates are updated
          monthly in the NeoBank mobile application.
        </span>
      </p>
    </div>
  );
}

function faqPanel() {
  return (
    <div className="tabs-content tabs-content--faq">
      <h2 className="tabs-content__title">FAQ</h2>
      <p className="tabs-content__lead">Answers to the most frequent questions about the card.</p>
      <Accordion items={FAQ_ITEMS} className="faq" ariaLabel="Frequently asked questions" />
    </div>
  );
}

const PANEL_CONTENT: Record<TabKey, () => JSX.Element> = {
  about: aboutPanel,
  rates: ratesPanel,
  cashback: cashbackPanel,
  faq: faqPanel,
};

export function ProductTabs({ activeTab, onChange }: ProductTabsProps) {
  return (
    <div className="product-tabs" id="products">
      <Tabs
        items={TAB_ITEMS}
        value={activeTab}
        onChange={onChange}
        ariaLabel="Credit card information"
        idPrefix="product"
        renderPanel={(tab) => PANEL_CONTENT[tab]()}
      />
    </div>
  );
}
