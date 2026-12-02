import { NotFoundState } from '../shared/NotFoundState';
import { usePageTitle } from '../../utils/usePageTitle';

export const NotFound = () => {
  usePageTitle('Page not found');

  return <NotFoundState title="Page not found" />;
};
