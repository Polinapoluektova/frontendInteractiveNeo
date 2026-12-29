export type TabKey = 'about' | 'rates' | 'cashback' | 'faq';

export interface ProductTab {
  key: TabKey;
  label: string;
}

export const PRODUCT_TABS: ProductTab[] = [
  { key: 'about', label: 'About card' },
  { key: 'rates', label: 'Rates and conditions' },
  { key: 'cashback', label: 'Cashback' },
  { key: 'faq', label: 'FAQ' },
];
