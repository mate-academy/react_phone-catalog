import { useEffect, useState } from 'react';
import styles from './ProductGallery.module.scss';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export const ProductGallery = ({
  images,
  productName,
}: ProductGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  const currentImage = images[activeIndex] ?? images[0];

  return (
    <div className={styles.gallery}>
      <div className={styles.gallery__main}>
        {currentImage && <img src={`/${currentImage}`} alt={productName} />}
      </div>

      <ul className={styles.gallery__thumbs}>
        {images.map((image, index) => (
          <li key={image} className={styles.gallery__thumbItem}>
            <button
              type="button"
              className={`${styles.gallery__thumb} ${
                index === activeIndex ? styles['gallery__thumb--active'] : ''
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={index === activeIndex}
            >
              <img src={`/${image}`} alt="" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
