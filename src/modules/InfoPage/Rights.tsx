import { InfoPage } from './InfoPage';

const SECTIONS = [
  {
    heading: 'General',
    text:
      'Nice Gadgets is a demo store. By using this website you agree to ' +
      'these terms.',
  },
  {
    heading: 'Products and prices',
    text:
      'Product descriptions, images and prices are for demonstration ' +
      'only and may change without notice. No real orders are processed.',
  },
  {
    heading: 'Your data',
    text:
      'Your cart, favourites and theme choice are saved in your browser. ' +
      'You can remove them by clearing the site data.',
  },
  {
    heading: 'Intellectual property',
    text: 'All trademarks and product names belong to their respective owners.',
  },
];

export const Rights = () => (
  <InfoPage title="Terms & Conditions" sections={SECTIONS} />
);
