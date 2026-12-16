import type { ProductDescription } from '@shared/types';
import s from './ProductAbout.module.scss';

interface ProductAboutProps {
  description: ProductDescription[];
}

export const ProductAbout = ({ description }: ProductAboutProps) => {
  return (
    <section className={s.about}>
      <h2 className={s.title}>About</h2>

      <ul className={s.descriptionList}>
        {description.map(desc => (
          <li key={desc.title} className={s.descriptionItem}>
            <h3 className={s.descriptionTitle}>{desc.title}</h3>

            <div className={s.descriptionContent}>
              {desc.text.map((text, index) => (
                <p key={index} className={s.descriptionText}>
                  {text}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
