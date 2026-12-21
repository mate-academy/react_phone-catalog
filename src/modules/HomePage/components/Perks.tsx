import { Icon, IconName } from '../../../components/Icon';
import { Reveal } from '../../../components/Reveal';
import styles from './Perks.module.scss';

const perks: Array<{ icon: IconName; title: string; text: string }> = [
  {
    icon: 'truck',
    title: 'Free delivery',
    text: 'On every order over $500, delivered in 1–2 days.',
  },
  {
    icon: 'refresh',
    title: '14-day returns',
    text: 'Changed your mind? Send it back, no questions asked.',
  },
  {
    icon: 'shield',
    title: '2-year warranty',
    text: 'Every device is covered and backed by our support team.',
  },
];

export const Perks = () => (
  <ul className={styles.perks}>
    {perks.map((perk, index) => (
      <li key={perk.title}>
        <Reveal delay={index * 0.08}>
          <span className={styles.icon}>
            <Icon name={perk.icon} size={26} />
          </span>
          <h3>{perk.title}</h3>
          <p>{perk.text}</p>
        </Reveal>
      </li>
    ))}
  </ul>
);
