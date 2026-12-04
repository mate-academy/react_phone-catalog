import { BackButton } from '../../components/BackButton';
import style from './NotFoundPage.module.scss';

export const NotFoundPage = () => (
  <div className={style.notFound}>
    <BackButton />
    <img
      src="/img/page-not-found.png"
      alt="Page Not Found"
      aria-label="Page Not Found"
    />
  </div>
);
