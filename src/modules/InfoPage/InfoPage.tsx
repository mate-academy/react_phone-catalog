import classNames from 'classnames';
import { usePageTitle } from '../../utils/usePageTitle';
import styles from './InfoPage.module.scss';

interface Section {
  heading: string;
  text: string;
}

interface Props {
  title: string;
  sections: Section[];
}

export const InfoPage = ({ title, sections }: Props) => {
  usePageTitle(title);

  return (
    <div className={styles.info}>
      <h1 className="text-h1">{title}</h1>

      {sections.map(({ heading, text }) => (
        <section key={heading} className={styles.section}>
          <h2 className="text-h3">{heading}</h2>
          <p className={classNames(styles.text, 'text-body')}>{text}</p>
        </section>
      ))}
    </div>
  );
};
