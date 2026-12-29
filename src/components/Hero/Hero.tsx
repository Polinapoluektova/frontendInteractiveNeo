import { CreditCardArt } from '../icons';
import './Hero.scss';

interface HeroProps {
  onApply: () => void;
  actionLabel?: string;
}

export function Hero({ onApply, actionLabel = 'Apply for card' }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        <h1 className="hero__title" id="hero-title">
          Platinum digital credit card
        </h1>

        <p className="hero__text">
          Our best credit card. Suitable for everyday spending and shopping. Cash withdrawals and
          transfers without commission and interest.
        </p>

        <dl className="hero__stats">
          <div className="hero__stat">
            <dt className="hero__stat-title">Up to 160 days</dt>
            <dd className="hero__stat-caption">No percent</dd>
          </div>
          <div className="hero__stat">
            <dt className="hero__stat-title">Up to 600 000 ₽</dt>
            <dd className="hero__stat-caption">Credit limit</dd>
          </div>
          <div className="hero__stat">
            <dt className="hero__stat-title">0 ₽</dt>
            <dd className="hero__stat-caption">Card service is free</dd>
          </div>
        </dl>

        <button type="button" className="button button--primary hero__button" onClick={onApply}>
          {actionLabel}
        </button>
      </div>

      <div className="hero__visual" aria-hidden="true">
        <div className="hero-card">
          <CreditCardArt />
          <span className="hero-card__number">
            <span>5430 4900 3232 9755</span>
          </span>
          <span className="hero-card__holder">
            <span>Jhon Doe</span>
          </span>
          <span className="hero-card__valid-label">
            <span>Valid thru</span>
          </span>
          <span className="hero-card__valid-value">
            <span>11/11/24</span>
          </span>
          <span className="hero-card__knob" />
        </div>
      </div>
    </section>
  );
}
