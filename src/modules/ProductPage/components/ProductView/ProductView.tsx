import classNames from 'classnames';
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { Mousewheel } from 'swiper/modules';
// @ts-expect-error Swiper's CSS subpath isn't resolved by the current TypeScript moduleResolution.
import 'swiper/css';
import type { ProductDetails } from '../../../../types/types';
import { getAssetUrl } from '../../../../utils/getAssetUrl';
import styles from './ProductView.module.scss';

type Props = {
  product: ProductDetails;
};

export function ProductView({ product }: Props) {
  const [currentImg, setCurrentImg] = useState(product.images[0]);
  const [, setSwiper] = useState<SwiperType | null>(null);

  return (
    <div className={styles['product-view']}>
      <Swiper
        className={styles['product-view__sidebar']}
        modules={[Mousewheel]}
        direction="horizontal"
        slidesPerView={5}
        spaceBetween={8}
        breakpoints={{
          641: { direction: 'vertical', spaceBetween: 16 },
        }}
        mousewheel={{ releaseOnEdges: true }}
        onSwiper={setSwiper}
      >
        {product.images.map(img => (
          <SwiperSlide key={img}>
            <button
              className={classNames(styles['product-view__sidebar__card'], {
                [styles['is-active']]: currentImg === img,
              })}
              type="button"
              onClick={() => {
                setCurrentImg(img);
              }}
            >
              <img src={getAssetUrl(img)} alt="" />
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={styles['product-view__main-img']}>
        <img src={getAssetUrl(currentImg)} alt={product.name} />
      </div>
    </div>
  );
}
