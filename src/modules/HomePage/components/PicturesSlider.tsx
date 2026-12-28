import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAssetPath } from '../../../utils/assets';
import { Icon } from '../../../components/Icon';
import styles from './PicturesSlider.module.scss';

interface Slide {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  buyLink: string;
  learnLink: string;
  learnLabel: string;
  theme: 'dark' | 'light';
  background: string;
}

const slides: Slide[] = [
  {
    id: 'iphone-17-pro',
    eyebrow: 'iPhone 17 Pro',
    title: 'Pro. Beyond.',
    text: 'From $1,099 · A19 Pro, aluminium unibody, bold Cosmic Orange.',
    image: 'img/products/apple-iphone-17-pro/cosmicorange.webp',
    buyLink: '/product/apple-iphone-17-pro-256gb-cosmicorange',
    learnLink: '/phones',
    learnLabel: 'Explore iPhone',
    theme: 'dark',
    background: 'linear-gradient(135deg, #000 0%, #14151c 60%, #26202e 100%)',
  },
  {
    id: 'iphone-air',
    eyebrow: 'iPhone Air',
    title: 'Thin. Light. Powerful.',
    text: 'From $1,099 · The thinnest iPhone ever, in Sky Blue and Light Gold.',
    image: 'img/products/apple-iphone-air/skyblue.webp',
    buyLink: '/product/apple-iphone-air-256gb-skyblue',
    learnLink: '/phones',
    learnLabel: 'Explore iPhone',
    theme: 'dark',
    background:
      'linear-gradient(135deg, #0b0e14 0%, #16202e 60%, #243246 100%)',
  },
  {
    id: 'macbook-air',
    eyebrow: 'MacBook Air',
    title: 'Supercharged by M4.',
    text: 'From $999 · Up to 18 hours of battery, now with 512GB.',
    image: 'img/photos/macbook-air-hero.jpg',
    buyLink: '/product/apple-macbook-air-13-m4-512gb-starlight',
    learnLink: '/mac',
    learnLabel: 'Explore Mac',
    theme: 'light',
    background: '#fafafc',
  },
  {
    id: 'ipad-air',
    eyebrow: 'iPad Air',
    title: 'Light. Bright. Full of might.',
    text: 'From $599 · M3 chip, Wi-Fi 6E, Apple Pencil Pro support.',
    image: 'img/products/apple-ipad-air-11-m4/purple.webp',
    buyLink: '/product/apple-ipad-air-11-m3-128gb-purple',
    learnLink: '/tablets',
    learnLabel: 'Explore iPad',
    theme: 'light',
    background: '#fafafc',
  },
  {
    id: 'watch',
    eyebrow: 'Apple Watch Series 11',
    title: 'Your health, at a glance.',
    text: 'From $399 · Aluminium and titanium, 42mm and 46mm.',
    image: 'img/products/apple-watch-series-12/darkbronze.webp',
    buyLink: '/product/apple-watch-series-11-42mm-darkbronze',
    learnLink: '/accessories',
    learnLabel: 'Explore Watch',
    theme: 'light',
    background: '#f5f5f7',
  },
  {
    id: 'airpods-pro-3',
    eyebrow: 'AirPods Pro 3',
    title: 'Hear what matters.',
    text: 'From $249 · Adaptive Audio, heart-rate sensing, a better fit.',
    image: 'img/photos/airpods-pro-3.jpg',
    buyLink: '/product/apple-airpods-pro-3-white',
    learnLink: '/accessories',
    learnLabel: 'Explore audio',
    theme: 'light',
    background: '#fafafa',
  },
];

const AUTOPLAY_MS = 6000;

export const PicturesSlider = () => {
  const [[active, direction], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const total = slides.length;

  const go = useCallback(
    (next: number, dir = next > active ? 1 : -1) =>
      setState([(next + total) % total, dir]),
    [active, total],
  );

  useEffect(() => {
    if (paused || reduceMotion) {
      return undefined;
    }

    const timer = window.setTimeout(
      () => setState(([current]) => [(current + 1) % total, 1]),
      AUTOPLAY_MS,
    );

    return () => window.clearTimeout(timer);
  }, [active, paused, reduceMotion, total]);

  const slide = slides[active];

  return (
    <section
      className={styles.slider}
      aria-roledescription="carousel"
      aria-label="Featured products"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') {
          go(active - 1, -1);
        } else if (event.key === 'ArrowRight') {
          go(active + 1, 1);
        }
      }}
    >
      <div className={styles.viewport}>
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.article
            key={slide.id}
            className={`${styles.slide} ${slide.theme === 'dark' ? styles.dark : ''}`}
            style={{ background: slide.background }}
            custom={direction}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) {
                go(active + 1, 1);
              } else if (info.offset.x > 70) {
                go(active - 1, -1);
              }
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${active + 1} of ${total}`}
          >
            <div className={styles.copy}>
              <p className={styles.eyebrow}>{slide.eyebrow}</p>
              <h2>{slide.title}</h2>
              <p className={styles.text}>{slide.text}</p>
              <div className={styles.cta}>
                <Link
                  to={slide.buyLink}
                  className="btn btn-primary"
                  aria-label={`Buy ${slide.eyebrow}`}
                >
                  Buy
                </Link>
                <Link
                  to={slide.learnLink}
                  className={`link-arrow ${styles.learn}`}
                >
                  {slide.learnLabel} <Icon name="chevron-right" size={14} />
                </Link>
              </div>
            </div>
            <motion.img
              className={styles.image}
              src={getAssetPath(slide.image)}
              alt=""
              width={560}
              height={560}
              draggable={false}
              {...{ fetchpriority: 'high' }}
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.article>
        </AnimatePresence>
      </div>

      <div className={styles.controls}>
        <div className={styles.dots} role="tablist" aria-label="Choose slide">
          {slides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Go to slide ${index + 1}`}
              className={styles.dot}
              onClick={() => go(index)}
            >
              {index === active && (
                <motion.span
                  key={`${active}-${paused}`}
                  className={styles.progress}
                  initial={{ scaleX: reduceMotion ? 1 : 0 }}
                  animate={{ scaleX: paused ? 0 : 1 }}
                  transition={{
                    duration: paused ? 0.2 : AUTOPLAY_MS / 1000,
                    ease: 'linear',
                  }}
                />
              )}
            </button>
          ))}
        </div>
        <div className={styles.arrows}>
          <button
            type="button"
            onClick={() => go(active - 1, -1)}
            aria-label="Previous slide"
          >
            <Icon name="chevron-left" size={18} />
          </button>
          <button
            type="button"
            onClick={() => go(active + 1, 1)}
            aria-label="Next slide"
          >
            <Icon name="chevron-right" size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};
