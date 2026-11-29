import { useNavigate } from 'react-router-dom';

import styles from './BackButton.module.scss';

export const BackButton = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <button type="button" className={styles.backButton} onClick={handleBack}>
      <img src="/img/icons/arrow-left.svg" alt="" />

      <span>Back</span>
    </button>
  );
};
