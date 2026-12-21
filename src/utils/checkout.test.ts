import { describe, expect, it } from 'vitest';
import {
  CheckoutForm,
  emptyCheckoutForm,
  formatCardNumber,
  formatExpiry,
  validateCheckout,
} from './checkout';

const valid: CheckoutForm = {
  email: 'anna@example.com',
  firstName: 'Anna',
  lastName: 'Lee',
  address: '1 Main Street',
  city: 'Kyiv',
  zip: '01001',
  cardNumber: '4242 4242 4242 4242',
  expiry: '12/30',
  cvc: '123',
};
const now = new Date('2026-06-15');

describe('validateCheckout', () => {
  it('accepts a valid form', () => {
    expect(validateCheckout(valid, now)).toEqual({});
  });

  it('flags every empty field', () => {
    expect(
      Object.keys(validateCheckout(emptyCheckoutForm, now)).sort(),
    ).toEqual(Object.keys(emptyCheckoutForm).sort());
  });

  it('rejects bad email, short card and expired dates', () => {
    const errors = validateCheckout(
      {
        ...valid,
        email: 'nope',
        cardNumber: '4242',
        expiry: '01/20',
        cvc: '1',
      },
      now,
    );

    expect(Object.keys(errors).sort()).toEqual([
      'cardNumber',
      'cvc',
      'email',
      'expiry',
    ]);
  });

  it('accepts the current month and rejects invalid months', () => {
    expect(
      validateCheckout({ ...valid, expiry: '06/26' }, now).expiry,
    ).toBeUndefined();
    expect(
      validateCheckout({ ...valid, expiry: '05/26' }, now).expiry,
    ).toBeDefined();
    expect(
      validateCheckout({ ...valid, expiry: '13/30' }, now).expiry,
    ).toBeDefined();
  });
});

describe('formatters', () => {
  it('groups card digits and strips letters', () => {
    expect(formatCardNumber('4242a4242 42424242 99999')).toBe(
      '4242 4242 4242 4242',
    );
  });

  it('formats expiry as MM/YY', () => {
    expect(formatExpiry('1')).toBe('1');
    expect(formatExpiry('1230')).toBe('12/30');
    expect(formatExpiry('12/3099')).toBe('12/30');
  });
});
