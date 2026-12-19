import { Container } from '../../components/Container';
import { StatusMessage } from '../../components/StatusMessage';
import { assetUrl } from '../../utils/api';

export const NotFoundPage = () => (
  <Container>
    <StatusMessage
      title="Page not found"
      image={assetUrl('img/page-not-found.png')}
      actionLabel="Go to Home"
      actionTo="/"
    />
  </Container>
);
