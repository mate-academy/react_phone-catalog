import { Link } from 'react-router-dom';
import styles from './RightsPage.module.scss';

export const RightsPage = () => {
  return (
    <section className={styles.rightspage}>
      <div className={styles.rightspage__header}>
        <h1 className={styles.rightspage__title}>Rights</h1>
        <p className={styles.rightspage__subtitle}>
          Legal notice, trademark attribution, and demo catalog terms.
        </p>
      </div>

      <div className={styles.rightspage__grid}>
        <article className={styles.rightspage__card}>
          <h2 className={styles.rightspage__cardTitle}>
            Trademarks &amp; Brands
          </h2>
          <p className={styles.rightspage__text}>
            All product names, logos, and trademarks belong to their respective
            owners. This catalog is a portfolio demo application.
          </p>
        </article>

        <article className={styles.rightspage__card}>
          <h2 className={styles.rightspage__cardTitle}>
            Demo Data &amp; Media
          </h2>
          <p className={styles.rightspage__text}>
            Prices, stock counts, specifications, and product images are used
            solely for UI demonstrations and do not constitute a public
            commercial offer.
          </p>
        </article>

        <article className={styles.rightspage__card}>
          <h2 className={styles.rightspage__cardTitle}>Local Storage</h2>
          <p className={styles.rightspage__text}>
            Cart items and favourites are stored locally in your browser via
            localStorage with no server-side tracking.
          </p>
        </article>

        <article className={styles.rightspage__card}>
          <h2 className={styles.rightspage__cardTitle}>
            Open Source &amp; Code
          </h2>
          <p className={styles.rightspage__text}>
            Frontend code and layout implementation are provided for educational
            and portfolio review purposes.
          </p>
        </article>
      </div>

      <div className={styles.rightspage__footer}>
        <Link to="/" className={styles.rightspage__link}>
          Back to catalog
        </Link>
        <Link to="/contacts" className={styles.rightspage__secondaryLink}>
          Contact support
        </Link>
      </div>
    </section>
  );
};
