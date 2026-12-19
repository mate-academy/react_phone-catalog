import { Link } from 'react-router-dom';
import { assetUrl } from '../../utils/api';
import styles from './PicturesSlider.module.scss';

export const PicturesSlider = () => (
  <section className={styles.slider} aria-label="Banner principal">
    <div className={styles.main}>
      <div className={styles.viewport}>
        <Link to="/tablets" className={styles.slide}>
          <img src={assetUrl('img/Banner.jpg')} alt="Banner principal" />
        </Link>
      </div>
    </div>
  </section>
);
