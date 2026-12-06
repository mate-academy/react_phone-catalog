import React, { useState } from 'react';
import classNames from 'classnames';
import styles from './ImageGallery.module.scss';

type Props = {
  images: string[];
  name: string;
};

export const ImageGallery: React.FC<Props> = ({ images, name }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = images[selectedIndex] || images[0];

  return (
    <div className={styles.gallery}>
      <div className={styles.main}>
        <img src={selectedImage} alt={name} className={styles.mainImage} />
      </div>

      <ul className={styles.thumbs}>
        {images.map((image, index) => (
          <li key={image}>
            <button
              type="button"
              className={classNames(styles.thumb, {
                [styles.thumbActive]: index === selectedIndex,
              })}
              onClick={() => setSelectedIndex(index)}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={index === selectedIndex}
            >
              <img src={image} alt="" className={styles.thumbImage} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
