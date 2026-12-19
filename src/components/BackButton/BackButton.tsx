import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from '../Icons';
import styles from './BackButton.module.scss';

export const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button type="button" className={styles.back} onClick={() => navigate(-1)}>
      <ChevronLeft />
      <span>Back</span>
    </button>
  );
};
