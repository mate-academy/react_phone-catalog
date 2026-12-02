import { useEffect, useRef } from 'react';
import classNames from 'classnames';
import { Button } from '../../../shared/Button';
import styles from './CheckoutDialog.module.scss';

interface Props {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const CheckoutDialog = ({ isOpen, onConfirm, onCancel }: Props) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Native modal: focus trap, backdrop and the Escape key come with it
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return undefined;
    }

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }

    if (!isOpen) {
      return undefined;
    }

    // The page behind the dialog should not scroll
    const { overflow } = document.body.style;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = overflow;
    };
  }, [isOpen]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    // A click on the ::backdrop is reported as a click on the dialog itself
    if (event.target === event.currentTarget) {
      onCancel();
    }
  };

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="checkout-dialog-title"
      onCancel={event => {
        event.preventDefault();
        onCancel();
      }}
      onClick={handleBackdropClick}
    >
      <div className={styles.content}>
        <h2
          id="checkout-dialog-title"
          className={classNames(styles.title, 'text-h4')}
        >
          Checkout is not implemented yet. Do you want to clear the Cart?
        </h2>

        <div className={styles.actions}>
          <Button palette="tertiary" size="lg" onClick={onCancel}>
            Cancel
          </Button>

          <Button size="lg" onClick={onConfirm}>
            Clear cart
          </Button>
        </div>
      </div>
    </dialog>
  );
};
