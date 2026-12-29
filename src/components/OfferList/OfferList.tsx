import type { LoanOffer } from '../../types/loan';
import { Alert } from '../Alert/Alert';
import { getOfferKey } from '../../hooks/useLoanApplication';
import { OfferCard } from '../OfferCard/OfferCard';
import './OfferList.scss';

interface OfferListProps {
  offers: LoanOffer[];
  pendingOfferKey: string | null;
  error?: string | null;
  onDismissError?: () => void;
  onSelect: (offer: LoanOffer) => void;
}

export function OfferList({
  offers,
  pendingOfferKey,
  error,
  onDismissError,
  onSelect,
}: OfferListProps) {
  return (
    <section className="offers" aria-label="Loan offers">
      <h3 className="visually-hidden">Choose a loan offer</h3>

      {error && <Alert className="offers__alert" message={error} onDismiss={onDismissError} />}

      <ul className="offers__grid">
        {offers.map((offer, index) => {
          const offerKey = getOfferKey(offer);
          return (
            <li className="offers__item" key={`${offer.statementId}-${offerKey}-${index}`}>
              <OfferCard
                offer={offer}
                isPending={pendingOfferKey === offerKey}
                isBusy={pendingOfferKey !== null}
                onSelect={onSelect}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
