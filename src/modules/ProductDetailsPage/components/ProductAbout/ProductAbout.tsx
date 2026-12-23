import styles from './ProductAbout.module.scss';

export type ProductDescriptionSection = {
  title: string;
  text: string[];
};

interface ProductAboutProps {
  description: ProductDescriptionSection[];
}

export const ProductAbout = ({ description }: ProductAboutProps) => {
  if (!description.length) {
    return null;
  }

  return (
    <section className={styles.about}>
      <h3 className={styles.about__heading}>About</h3>

      <div className={styles.about__sections}>
        {description.map(section => (
          <article key={section.title} className={styles.about__section}>
            <h4 className={styles.about__title}>{section.title}</h4>

            {section.text.map(paragraph => (
              <p
                key={`${section.title}-${paragraph}`}
                className={styles.about__text}
              >
                {paragraph}
              </p>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
};
