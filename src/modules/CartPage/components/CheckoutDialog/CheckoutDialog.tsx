import { useEffect, useRef } from 'react';
import styles from './CheckoutDialog.module.scss';

type Props = {
  onConfirm: () => void;
  onCancel: () => void;
};

export function CheckoutDialog({ onConfirm, onCancel }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog?.showModal();

    return () => dialog?.close();
  }, []);

  return (
    <dialog
      className={styles['checkout-dialog']}
      ref={dialogRef}
      aria-labelledby="checkout-dialog-text"
      onCancel={event => {
        event.preventDefault();
        onCancel();
      }}
    >
      <p className={styles['checkout-dialog__text']} id="checkout-dialog-text">
        Checkout is not implemented yet. Do you want to clear the Cart?
      </p>
      <div className={styles['checkout-dialog__buttons']}>
        <button
          type="button"
          className={styles['checkout-dialog__confirm']}
          onClick={onConfirm}
        >
          Clear
        </button>
        <button
          type="button"
          className={styles['checkout-dialog__cancel']}
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </dialog>
  );
}
