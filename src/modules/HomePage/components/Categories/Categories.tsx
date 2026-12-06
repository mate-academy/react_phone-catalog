import React from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import { Category } from '../../../shared/types';
import { CATEGORIES, CATEGORY_TITLES } from '../../../shared/utils/categories';
import styles from './Categories.module.scss';

type Props = {
  counts: Record<Category, number>;
};

export const Categories: React.FC<Props> = ({ counts }) => (
  <section>
    <h2 className={styles.title}>Shop by category</h2>

    <ul className={styles.list}>
      {CATEGORIES.map(category => (
        <li key={category}>
          <Link to={`/${category}`} className={styles.link}>
            <span className={classNames(styles.imageBox, styles[category])}>
              <img
                src={`img/category-${category}.webp`}
                alt={CATEGORY_TITLES[category]}
                className={styles.image}
              />
            </span>
            <span className={styles.name}>{CATEGORY_TITLES[category]}</span>
            <span className={styles.count}>{counts[category]} models</span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);
