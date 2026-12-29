import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronDownIcon } from '../icons';
import './Accordion.scss';

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string | null;
  className?: string;
  ariaLabel?: string;
}

/**
 * при раскрытии нового элемента предыдущий автоматически сворачивается,
 * а повторный клик по активному заголовку закрывает его
 */
export function Accordion({ items, defaultOpenId = null, className, ariaLabel }: AccordionProps) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  return (
    <div className={`accordion${className ? ` ${className}` : ''}`} aria-label={ariaLabel}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div className={`accordion__item${isOpen ? ' accordion__item--open' : ''}`} key={item.id}>
            <h3 className="accordion__heading">
              <button
                type="button"
                className="accordion__trigger"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span className="accordion__title">{item.title}</span>
                <ChevronDownIcon className="accordion__icon" />
              </button>
            </h3>

            <div
              className="accordion__panel"
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
            >
              <div className="accordion__content">{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
