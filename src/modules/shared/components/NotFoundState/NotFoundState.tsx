import { Link } from 'react-router-dom';

import { Container } from '../Container';

import s from './NotFoundState.module.scss';

interface NotFoundStateProps {
  title: string;
  image: string;
  linkTo: string;
  linkLabel: string;
}

export const NotFoundState = ({
  title,
  image,
  linkTo,
  linkLabel,
}: NotFoundStateProps) => {
  return (
    <Container className={s.page}>
      <section className={s.content}>
        <h1 className={s.title}>{title}</h1>

        <img
          src={`${import.meta.env.BASE_URL}${image}`}
          alt=""
          className={s.image}
        />

        <Link to={linkTo} className={s.link}>
          {linkLabel}
        </Link>
      </section>
    </Container>
  );
};
