import React, { useEffect } from 'react';
import styles from './Modal.module.scss';

type Props = {
  text: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export const Modal: React.FC<Props> = ({
  text,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onCancel]);

  return (
    <div className={styles.overlay} onClick={onCancel} role="presentation">
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        onClick={event => event.stopPropagation()}
      >
        <p className={styles.text}>{text}</p>

        <div className={styles.buttons}>
          <button
            type="button"
            className={styles.cancel}
            onClick={onCancel}
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus
          >
            {cancelText}
          </button>
          <button type="button" className={styles.confirm} onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};
