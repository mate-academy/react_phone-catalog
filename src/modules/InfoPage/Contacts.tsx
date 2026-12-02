import { InfoPage } from './InfoPage';

const SECTIONS = [
  {
    heading: 'Customer support',
    text:
      'Email us at support@example.com. We usually reply within one ' +
      'business day.',
  },
  {
    heading: 'Phone',
    text: 'Call +1 (555) 010-0000, Monday to Friday, 9:00 to 18:00.',
  },
  {
    heading: 'Store address',
    text: '123 Example Street, Sample City.',
  },
];

export const Contacts = () => <InfoPage title="Contacts" sections={SECTIONS} />;
