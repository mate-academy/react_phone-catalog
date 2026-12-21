export interface CheckoutForm {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  zip: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutForm, string>>;

export const emptyCheckoutForm: CheckoutForm = {
  email: '',
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  zip: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
};

export const formatCardNumber = (value: string) =>
  value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim();

export const formatExpiry = (value: string) => {
  const digits = value.replace(/\D/g, '').slice(0, 4);

  return digits.length > 2
    ? `${digits.slice(0, 2)}/${digits.slice(2)}`
    : digits;
};

const isExpiryValid = (value: string, now = new Date()) => {
  const match = /^(\d{2})\/(\d{2})$/.exec(value);

  if (!match) {
    return false;
  }

  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);

  if (month < 1 || month > 12) {
    return false;
  }

  return (
    year > now.getFullYear() ||
    (year === now.getFullYear() && month >= now.getMonth() + 1)
  );
};

export function validateCheckout(
  form: CheckoutForm,
  now = new Date(),
): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address';
  }

  (
    [
      ['firstName', 'First name'],
      ['lastName', 'Last name'],
      ['address', 'Address'],
      ['city', 'City'],
    ] as const
  ).forEach(([key, label]) => {
    if (form[key].trim().length < 2) {
      errors[key] = `${label} is required`;
    }
  });

  if (!/^[A-Za-z0-9 -]{3,10}$/.test(form.zip.trim())) {
    errors.zip = 'Enter a valid postal code';
  }

  if (form.cardNumber.replace(/\D/g, '').length !== 16) {
    errors.cardNumber = 'Card number must have 16 digits';
  }

  if (!isExpiryValid(form.expiry, now)) {
    errors.expiry = 'Use a future date, MM/YY';
  }

  if (!/^\d{3,4}$/.test(form.cvc)) {
    errors.cvc = '3 or 4 digits';
  }

  return errors;
}
