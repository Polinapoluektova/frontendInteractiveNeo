import { FOOTER_LINKS } from '../../constants/loan';
import { Divider } from '../Divider/Divider';
import { NeoflexLogo } from '../icons';
import './Footer.scss';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container container">
        <div className="footer__top">
          <a className="footer__logo" href="#top" aria-label="Neoflex — back to top">
            <NeoflexLogo />
          </a>
          <div className="footer__contacts">
            <a className="footer__phone" href="tel:+74959842513">
              +7 (495) 984 25 13
            </a>
            <a className="footer__email" href="mailto:info@neoflex.ru">
              info@neoflex.ru
            </a>
          </div>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <ul className="footer__links">
            {FOOTER_LINKS.map((label) => (
              <li className="footer__item" key={label}>
                <a className="footer__link" href="#products">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Divider className="footer__divider" />

        <p className="footer__cookies">
          We use cookies to personalize our services and improve the user experience of our website.
          Cookies are small files containing information about previous visits to a website. If you
          do not want to use cookies, please change your browser settings
        </p>
      </div>
    </footer>
  );
}
