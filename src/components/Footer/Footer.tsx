import logo from '../Header/imgHeader/logoClikc.png';
import arrowUp from './imgFooter/arrow-up.svg';
import './Footer.scss';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="footer">
      <div className="footer__container">
        {/* LOGO */}

        <div className="footer__logo">
          <span className="header__title">
            <span className="header__top">
              NICE
              <img src={logo} alt="" />
            </span>

            <span className="header__bottom">GADGETS</span>
          </span>
        </div>

        {/* NAVIGATION */}

        <nav className="footer__nav">
          <ul className="footer__list">
            <li className="footer__item">
              <a className="footer__link" href="#">
                Github
              </a>
            </li>

            <li className="footer__item">
              <a className="footer__link" href="#">
                Contacts
              </a>
            </li>

            <li className="footer__item">
              <a className="footer__link" href="#">
                Rights
              </a>
            </li>
          </ul>
        </nav>

        {/* BACK TO TOP */}

        <div className="footer__back-to-top">
          <span className="footer__text">Back to top</span>

          <button
            className="footer__button"
            type="button"
            aria-label="Back to top"
            onClick={scrollToTop}
          >
            <img src={arrowUp} alt="" />
          </button>
        </div>
      </div>
    </footer>
  );
};
