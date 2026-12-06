import React from 'react';
import { DescriptionSection } from '../../../shared/types';
import styles from './AboutSection.module.scss';

type Props = {
  description: DescriptionSection[];
};

export const AboutSection: React.FC<Props> = ({ description }) => (
  <section className={styles.about}>
    <h2 className={styles.title}>About</h2>

    {description.map(section => (
      <article key={section.title} className={styles.section}>
        <h3 className={styles.subtitle}>{section.title}</h3>
        {section.text.map(paragraph => (
          <p key={paragraph} className={styles.text}>
            {paragraph}
          </p>
        ))}
      </article>
    ))}
  </section>
);
