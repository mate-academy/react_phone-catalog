import s from './BackButton.module.scss';

interface BackButtonProps {
  onClick: () => void;
}

export const BackButton = ({ onClick }: BackButtonProps) => {
  return (
    <button className={s.button} type="button" onClick={onClick}>
      <svg className={s.icon} aria-hidden="true">
        <use href={`${import.meta.env.BASE_URL}img/sprite.svg#icon-left`} />
      </svg>

      <span>Back</span>
    </button>
  );
};
