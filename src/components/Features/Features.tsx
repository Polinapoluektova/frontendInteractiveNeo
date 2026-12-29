import { FEATURES } from './featuresData';
import './Features.scss';

export function Features() {
  return (
    <section className="features" id="features" aria-label="Card features">
      <ul className="features__grid">
        {FEATURES.map(({ title, text, tone, icon: Icon }) => (
          <li className={`feature-card feature-card--${tone}`} key={title}>
            <span className="feature-card__icon" aria-hidden="true">
              <Icon />
            </span>
            <h3 className="feature-card__title">{title}</h3>
            <p className="feature-card__text">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
