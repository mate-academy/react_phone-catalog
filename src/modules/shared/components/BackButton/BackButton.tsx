import { useNavigate } from 'react-router-dom';
import styles from './BackButton.module.scss';

export const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      className={styles.backButton}
      type="button"
      onClick={() => {
        if (window.history.state?.idx > 0) {
          navigate(-1);
        } else {
          navigate('/');
        }
      }}
    >
      <span className={styles.backButton__icon} />
      Back
    </button>
  );
};
