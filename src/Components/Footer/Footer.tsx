import './Footer.scss';
import { Link } from 'react-router-dom';
import { IoIosArrowUp } from 'react-icons/io';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__logo">
          <img src="/img/logo.png" alt="" />
        </div>

        <div className="footer__nav">
          <Link
            to={'https://github.com/ilyhaha'}
            className="footer__nav__link"
            target="_blank"
          >
            github
          </Link>
          <Link to={'/'} className="footer__nav__link">
            contacts
          </Link>
          <Link to={'/'} className="footer__nav__link">
            rights
          </Link>
        </div>

        <button
          className="footer__back-to-top"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            });
          }}
        >
          <p>Back to top</p>
          <div className="footer__back-to-top--arrow">
            <IoIosArrowUp />
          </div>
        </button>
      </div>
    </footer>
  );
}
