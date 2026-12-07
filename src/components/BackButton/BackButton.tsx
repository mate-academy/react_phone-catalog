import { useNavigate } from 'react-router-dom';
import style from './BackButton.module.scss';

export const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button type="button" className={style.back} onClick={() => navigate(-1)}>
      <img src="./img/ArrowUp.png" alt="Back" className={style.back__img} />
      <span className={style.back__text}>Back</span>
    </button>
  );
};
