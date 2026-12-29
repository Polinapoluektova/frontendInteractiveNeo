import type { ComponentType, SVGProps } from 'react';
import { CalendarIcon, CardIcon, ClockIcon, LockIcon } from '../icons';

export interface Feature {
  title: string;
  text: string;
  tone: 'light' | 'blue';
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export const FEATURES: Feature[] = [
  {
    title: 'Up to 50 000 ₽',
    text: 'Cash and transfers without commission and percent',
    tone: 'light',
    icon: CardIcon,
  },
  {
    title: 'Up to 160 days',
    text: 'Without percent on the loan',
    tone: 'blue',
    icon: CalendarIcon,
  },
  {
    title: 'Free delivery',
    text: 'We will deliver your card by courier at a convenient place and time for you',
    tone: 'light',
    icon: ClockIcon,
  },
  {
    title: 'Up to 12 months',
    text: 'No percent. For equipment, clothes and other purchases in installments',
    tone: 'blue',
    icon: LockIcon,
  },
  {
    title: 'Convenient deposit and withdrawal',
    text: 'At any ATM. Top up your credit card for free with cash or transfer from other cards',
    tone: 'light',
    icon: CardIcon,
  },
];
