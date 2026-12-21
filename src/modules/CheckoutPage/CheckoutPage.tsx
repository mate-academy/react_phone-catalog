import { motion } from 'motion/react';
import { ChangeEvent, FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { useCart } from '../../contexts/CartContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  CheckoutErrors,
  CheckoutForm,
  emptyCheckoutForm,
  formatCardNumber,
  formatExpiry,
  validateCheckout,
} from '../../utils/checkout';
import { formatCurrency } from '../../utils/format';
import styles from './CheckoutPage.module.scss';

interface Order {
  number: string;
  email: string;
  total: number;
  quantity: number;
}

interface FieldProps {
  name: keyof CheckoutForm;
  label: string;
  form: CheckoutForm;
  errors: CheckoutErrors;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  autoComplete?: string;
  inputMode?: 'numeric' | 'email' | 'text';
  placeholder?: string;
  wide?: boolean;
}

const Field = ({
  name,
  label,
  form,
  errors,
  onChange,
  autoComplete,
  inputMode,
  placeholder,
  wide,
}: FieldProps) => (
  <div className={`${styles.field} ${wide ? styles.wide : ''}`}>
    <label htmlFor={name}>{label}</label>
    <input
      id={name}
      name={name}
      value={form[name]}
      onChange={onChange}
      autoComplete={autoComplete}
      inputMode={inputMode}
      placeholder={placeholder}
      aria-invalid={Boolean(errors[name])}
      aria-describedby={errors[name] ? `${name}-error` : undefined}
    />
    {errors[name] && (
      <p id={`${name}-error`} className={styles.error} role="alert">
        {errors[name]}
      </p>
    )}
  </div>
);

export const CheckoutPage = () => {
  const {
    items,
    subtotal,
    discount,
    shipping,
    total,
    totalQuantity,
    clearCart,
  } = useCart();
  const [form, setForm] = useState<CheckoutForm>(emptyCheckoutForm);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);

  useDocumentTitle(order ? 'Order confirmed' : 'Checkout');

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const next =
      name === 'cardNumber'
        ? formatCardNumber(value)
        : name === 'expiry'
          ? formatExpiry(value)
          : name === 'cvc'
            ? value.replace(/\D/g, '').slice(0, 4)
            : value;

    setForm(current => ({ ...current, [name]: next }));
    setErrors(current => ({ ...current, [name]: undefined }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();

    const found = validateCheckout(form);

    setErrors(found);

    if (Object.keys(found).length > 0) {
      document.getElementById(Object.keys(found)[0])?.focus();

      return;
    }

    setSubmitting(true);
    // Demo only: nothing leaves the browser. A short delay shows the loading state.
    window.setTimeout(() => {
      setOrder({
        number: `NG-${Math.floor(100000 + Math.random() * 900000)}`,
        email: form.email.trim(),
        total,
        quantity: totalQuantity,
      });
      clearCart();
      setSubmitting(false);
    }, 900);
  };

  if (order) {
    const id = order.number;

    return (
      <div className="container page">
        <motion.div
          className={styles.done}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span
            className={styles.tick}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 16,
              delay: 0.15,
            }}
          >
            <Icon name="check" size={36} />
          </motion.span>
          <h1>Thank you for your order</h1>
          <p>
            Order <strong data-testid="order-number">{id}</strong> ·{' '}
            {order.quantity} {order.quantity === 1 ? 'item' : 'items'} ·{' '}
            {formatCurrency(order.total)}
          </p>
          <p className={styles.muted}>
            This is a demo store, so no email was sent to {order.email} and no
            payment was taken.
          </p>
          <Link to="/" className="btn btn-primary">
            Back to home
          </Link>
        </motion.div>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="container page">
        <div className="empty-state">
          <Icon name="bag" size={56} />
          <h2>Your bag is empty</h2>
          <p>Add something to your bag before checking out.</p>
          <Link to="/phones" className="btn btn-primary">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  const fieldProps = { form, errors, onChange };

  return (
    <div className={`container page ${styles.page}`}>
      <h1 className="page-title">Check out</h1>
      <p className="page-subtitle">
        Demo checkout. Nothing is sent or charged.
      </p>

      <div className={styles.layout}>
        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <fieldset>
            <legend>Contact</legend>
            <div className={styles.grid}>
              <Field
                {...fieldProps}
                name="email"
                label="Email"
                autoComplete="email"
                inputMode="email"
                wide
              />
            </div>
          </fieldset>

          <fieldset>
            <legend>Delivery address</legend>
            <div className={styles.grid}>
              <Field
                {...fieldProps}
                name="firstName"
                label="First name"
                autoComplete="given-name"
              />
              <Field
                {...fieldProps}
                name="lastName"
                label="Last name"
                autoComplete="family-name"
              />
              <Field
                {...fieldProps}
                name="address"
                label="Address"
                autoComplete="street-address"
                wide
              />
              <Field
                {...fieldProps}
                name="city"
                label="City"
                autoComplete="address-level2"
              />
              <Field
                {...fieldProps}
                name="zip"
                label="Postal code"
                autoComplete="postal-code"
              />
            </div>
          </fieldset>

          <fieldset>
            <legend>
              Payment <Icon name="lock" size={16} />
            </legend>
            <p className={styles.notice}>
              Demo only. Please don&apos;t enter a real card, any 16 digits and
              a future expiry date will do.
            </p>
            <div className={styles.grid}>
              <Field
                {...fieldProps}
                name="cardNumber"
                label="Card number"
                autoComplete="off"
                inputMode="numeric"
                placeholder="0000 0000 0000 0000"
                wide
              />
              <Field
                {...fieldProps}
                name="expiry"
                label="Expiry"
                autoComplete="off"
                inputMode="numeric"
                placeholder="MM/YY"
              />
              <Field
                {...fieldProps}
                name="cvc"
                label="CVC"
                autoComplete="off"
                inputMode="numeric"
                placeholder="123"
              />
            </div>
          </fieldset>

          <button
            type="submit"
            className={`btn btn-primary ${styles.submit}`}
            disabled={submitting}
          >
            {submitting
              ? 'Placing order…'
              : `Place order · ${formatCurrency(total)}`}
          </button>
        </form>

        <aside className={styles.summary} aria-label="Order summary">
          <h2>Your order</h2>
          <ul>
            {items.map(item => (
              <li key={item.id}>
                <img src={item.product.image} alt="" width={56} height={56} />
                <span>
                  {item.product.name}
                  <small>Qty {item.quantity}</small>
                </span>
                <strong>
                  {formatCurrency(item.product.price * item.quantity)}
                </strong>
              </li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd>{formatCurrency(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div>
                <dt>Promo</dt>
                <dd>−{formatCurrency(discount)}</dd>
              </div>
            )}
            <div>
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</dd>
            </div>
            <div className={styles.total}>
              <dt>Total</dt>
              <dd>{formatCurrency(total)}</dd>
            </div>
          </dl>
          <Link to="/cart" className="link-arrow">
            Edit bag
          </Link>
        </aside>
      </div>
    </div>
  );
};
