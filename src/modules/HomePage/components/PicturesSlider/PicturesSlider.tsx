import { useEffect, useState } from 'react';
import styles from './PicturesSlider.module.scss';
import classNames from 'classnames';

type Image = {
  src: string;
  alt: string;
};

type Props = {
  images: Image[];
};

export const PicturesSlider = ({ images }: Props) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrent(prev => (prev + 1) % images.length);
    }, 5000);

    return () => clearTimeout(timer);
  }, [current, images.length]);

  return (
    <div className={styles.picturesSlider}>
      <div className={styles.picturesSlider__row}>
        <button
          className={styles.picturesSlider__button}
          type="button"
          aria-label="Previous picture"
          onClick={() =>
            setCurrent(prev => (prev - 1 + images.length) % images.length)
          }
        >
          <span
            className={classNames(
              styles['picturesSlider__button-icon'],
              styles['picturesSlider__button-icon--prev'],
            )}
          />
        </button>

        <div className={styles.picturesSlider__window}>
          <div
            className={styles.picturesSlider__track}
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {images.map(({ src, alt }) => (
              <img
                key={src}
                className={styles.picturesSlider__image}
                src={src}
                alt={alt}
              />
            ))}
          </div>
        </div>

        <button
          className={styles.picturesSlider__button}
          type="button"
          aria-label="Next picture"
          onClick={() => setCurrent(prev => (prev + 1) % images.length)}
        >
          <span
            className={classNames(
              styles['picturesSlider__button-icon'],
              styles['picturesSlider__button-icon--next'],
            )}
          />
        </button>
      </div>

      <div className={styles.picturesSlider__dots}>
        {images.map((image, index) => (
          <button
            key={image.alt}
            className={classNames(styles['picturesSlider__dots-button'], {
              [styles['picturesSlider__dots-button--active']]:
                index === current,
            })}
            type="button"
            aria-label={`Show picture ${index + 1}`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
};
