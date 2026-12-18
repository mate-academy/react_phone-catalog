import React from 'react';
import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.scss';

export const NotFoundPage: React.FC = () => (
  <section className={styles.page}>
    <h1 className={styles.title}>Page not found</h1>

    <img
      className={styles.image}
      src={`${import.meta.env.BASE_URL}img/page-not-found.png`}
      alt="Page not found"
    />

    <Link to="/" className={styles.homeLink}>
      Go to Home
    </Link>
  </section>
);
