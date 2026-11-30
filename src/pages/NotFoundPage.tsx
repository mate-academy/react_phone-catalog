import React from 'react';
import { Link } from 'react-router-dom';
import { PageTitle } from '../components/PageTitle';
import styles from './NotFoundPage.module.scss';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="container">
      <PageTitle>Page not found</PageTitle>
      <Link className={styles.link} to="/">
        Go to Home
      </Link>
    </div>
  );
};
