import './Steps.scss';

const STEPS = [
  'Fill out an online application - you do not need to visit the bank',
  "Find out the bank's decision immediately after filling out the application",
  'The bank will deliver the card free of charge, wherever convenient, to your city',
];

export function Steps() {
  return (
    <section className="steps" id="how-to-get" aria-labelledby="steps-title">
      <h2 className="steps__title" id="steps-title">
        How to get a card
      </h2>

      <ol className="steps__list">
        {STEPS.map((text, index) => (
          <li className="steps__item" key={text}>
            <div className="steps__head">
              <span className="steps__number">{index + 1}</span>
              {index < STEPS.length - 1 && <span className="steps__line" aria-hidden="true" />}
            </div>
            <p className="steps__text">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
