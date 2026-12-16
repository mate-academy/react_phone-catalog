import { NotFoundState } from '@shared/components';

export const NotFoundPage = () => {
  return (
    <NotFoundState
      title="Page not found"
      image="img/page-not-found.png"
      linkTo="/"
      linkLabel="Back to Home"
    />
  );
};
