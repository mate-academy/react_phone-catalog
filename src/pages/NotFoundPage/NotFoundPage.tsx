import { BackButton } from '../../components/BackButton';
import style from './NotFoundPage.module.scss';

export const NotFoundPage = () => (
  <div className={style.notFound}>
    <BackButton />
    <h2 className={style.notFound__title}>Page not found</h2>
    <img
      src="./img/page-not-found.png"
      alt="Page Not Found"
      aria-label="Page Not Found"
    />
  </div>
);
