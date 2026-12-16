import classNames from 'classnames';
import { Breadcrumbs } from '../../modules/shared/components/Breadcrumbs';
import styles from './RightsPage.module.scss';

export const RightsPage = () => (
  <div className={styles.container}>
    <Breadcrumbs />

    <h1 className={styles.title}>Rights and Information</h1>

    <section className={styles.section}>
      <h2 className={styles.section_title}>About This Website</h2>

      <p>
        Nice Gadgets is a demo e-commerce website created as part of a frontend
        development project. It allows users to explore a catalog of mobile
        phones, tablets, and accessories.
      </p>
    </section>

    <section className={styles.section}>
      <h2 className={styles.section_title}>Intellectual Property</h2>

      <p className={styles.text}>
        All product names, images, logos, and trademarks belong to their
        respective owners. They are used for demonstration and informational
        purposes only.
      </p>

      <p>
        The design and code of this website were created for educational
        purposes and do not represent a real online store.
      </p>
    </section>

    <section className={styles.section}>
      <h2 className={styles.section_title}>Product Information</h2>

      <p>
        Product descriptions, specifications, images, and prices are provided
        for demonstration purposes. They may not reflect current product
        availability or actual market prices.
      </p>
    </section>

    <section className={classNames(styles.section, styles.section_bottom)}>
      <h2 className={styles.section_title}>External Links</h2>

      <p className={classNames(styles.text, styles.text_bottom)}>
        This website may contain links to external websites, including GitHub
        profiles and other resources. We are not responsible for the content or
        privacy practices of third-party websites.
      </p>

      <p>Thank you for visiting Nice Gadgets!</p>
    </section>
  </div>
);
