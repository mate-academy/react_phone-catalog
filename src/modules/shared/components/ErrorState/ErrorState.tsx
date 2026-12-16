import s from './ErrorState.module.scss';

interface ErrorStateProps {
  onRetry: () => void;
  message?: string;
}

export const ErrorState = ({
  onRetry,
  message = "We couldn't load the products. Please try again.",
}: ErrorStateProps) => {
  return (
    <section className={s.content}>
      <svg className={s.icon} viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="21" />
        <path d="M24 13V26" />
        <circle cx="24" cy="34" r="2" />
      </svg>

      <div className={s.description} role="alert">
        <h2 className={s.title}>Something went wrong</h2>

        <p className={s.message}>{message}</p>
      </div>

      <button type="button" className={s.button} onClick={onRetry}>
        Reload
      </button>
    </section>
  );
};
