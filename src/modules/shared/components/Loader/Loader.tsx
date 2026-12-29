import './Loader.scss';

type Props = {
  label?: string;
};

export function Loader({ label = 'Loading' }: Props) {
  return (
    <div className="loader" role="status" aria-label={label}>
      <span className="loader__spinner" aria-hidden="true" />
    </div>
  );
}
