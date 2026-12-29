import type { LoanOffer } from '../../types/loan';
import { formatMoney, formatRate, formatTermForOffer } from '../../utils/format';
import { CheckCircleIcon, CrossCircleIcon, GiftIllustration } from '../icons';
import { Loader } from '../Loader/Loader';
import './OfferCard.scss';

interface OfferCardProps {
  offer: LoanOffer;
  isPending: boolean;
  isBusy: boolean;
  onSelect: (offer: LoanOffer) => void;
}

interface OfferRow {
  id: string;
  text: string;
  flag?: boolean;
}

export function OfferCard({ offer, isPending, isBusy, onSelect }: OfferCardProps) {
  const rows: OfferRow[] = [
    { id: 'requested', text: `Requested amount: ${formatMoney(offer.requestedAmount)}` },
    { id: 'total', text: `Total amount: ${formatMoney(offer.totalAmount)}` },
    { id: 'term', text: formatTermForOffer(offer.term) },
    { id: 'monthly', text: `Monthly payment: ${formatMoney(offer.monthlyPayment)}` },
    { id: 'rate', text: `Your rate: ${formatRate(offer.rate)}` },
    { id: 'insurance', text: 'Insurance included', flag: Boolean(offer.isInsuranceEnabled) },
    { id: 'salary', text: 'Salary client', flag: Boolean(offer.isSalaryClient) },
  ];

  return (
    <article
      className={`offer-card${isPending ? ' offer-card--pending' : ''}`}
      aria-busy={isPending || undefined}
    >
      <GiftIllustration className="offer-card__illustration" />

      <ul className="offer-card__details">
        {rows.map((row) => (
          <li
            className={`offer-card__row${row.flag !== undefined ? ' offer-card__row--flag' : ''}`}
            key={row.id}
          >
            <span className="offer-card__row-text">{row.text}</span>
            {row.flag !== undefined && (
              <>
                <span className={`offer-card__flag offer-card__flag--${row.flag ? 'yes' : 'no'}`}>
                  {row.flag ? <CheckCircleIcon /> : <CrossCircleIcon />}
                </span>
                <span className="visually-hidden">{row.flag ? ': yes' : ': no'}</span>
              </>
            )}
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="button button--primary offer-card__button"
        disabled={isBusy}
        aria-label={`Select offer with rate ${formatRate(offer.rate)}`}
        onClick={() => onSelect(offer)}
      >
        {isPending && <Loader size="sm" />}
        <span>Select</span>
      </button>
    </article>
  );
}
