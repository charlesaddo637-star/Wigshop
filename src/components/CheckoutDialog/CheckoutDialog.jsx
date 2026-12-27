
import { useEffect, useRef, useState } from 'react'
import Image from '../Image/Image.jsx'
import Icon from '../Icon/Icon.jsx'
import formatPrice from '../../utils/formatPrice.js'
import './CheckoutDialog.css'

function CheckoutDialog({
  open,
  cartItems,
  itemCount,
  total,
  onClose,
  onUpdateQuantity
}) {
  const dialogRef = useRef(null)

  const [paymentMethod, setPaymentMethod] = useState('mobile-money')
  const [checkoutNotice, setCheckoutNotice] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: ''
  })

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  function handleClose() {
    setCheckoutNotice('')
    onClose()
  }

  function updateCustomer(event) {
    const { name, value } = event.target

    setCustomer(previous => ({
      ...previous,
      [name]: value
    }))
  }

  async function continueToPayment(event) {
    event.preventDefault()

    if (isSubmitting) return

    if (cartItems.some(({ product }) => !product.supabaseId)) {
      setCheckoutNotice(
        'One or more products are not available for online purchase yet.'
      )
      return
    }

    setIsSubmitting(true)
    setCheckoutNotice('Connecting to secure payment...')

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          customer_name: customer.name.trim(),
          customer_email: customer.email.trim(),
          customer_phone: customer.phone.trim(),
          payment_method: paymentMethod,
          items: cartItems.map(({ product, quantity }) => ({
            product_id: product.supabaseId,
            quantity
          }))
        })
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Could not start payment.'
        )
      }

      window.location.href = result.authorization_url

    } catch (error) {
      setCheckoutNotice(
        error.message || 'Something went wrong. Please try again.'
      )
      setIsSubmitting(false)
    }
  }

  return (
    <dialog
      className="cart-dialog"
      ref={dialogRef}
      aria-labelledby="checkout-title"
      onCancel={handleClose}
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          dialogRef.current.close()
        }
      }}
    >
      <div className="cart-dialog-header">
        <div>
          <p className="cart-dialog-eyebrow">CHÈRI CHECKOUT</p>
          <h2 id="checkout-title">Your Shopping Bag</h2>
          <p>{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
        </div>

        <button
          className="checkout-close"
          type="button"
          aria-label="Close checkout"
          onClick={() => dialogRef.current.close()}
        >
          <Icon name="close" size={20} />
        </button>
      </div>

      <form className="cart-dialog-body" onSubmit={continueToPayment}>
        <section
          className="checkout-customer"
          aria-labelledby="checkout-customer-title"
        >
          <h3 id="checkout-customer-title">Your contact details</h3>

          <div className="checkout-customer-fields">
            <label className="checkout-customer-field">
              <span>Full name</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                value={customer.name}
                onChange={updateCustomer}
                required
              />
            </label>

            <label className="checkout-customer-field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={customer.email}
                onChange={updateCustomer}
                required
              />
            </label>

            <label className="checkout-customer-field checkout-customer-phone">
              <span>Phone number</span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                value={customer.phone}
                onChange={updateCustomer}
              />
            </label>
          </div>
        </section>

        {cartItems.length > 0 ? (
          <div className="cart-items">
            {cartItems.map(({ product, quantity }) => (
              <article className="cart-item" key={product.id}>
                <Image
                  id={product.image}
                  alt=""
                  className="cart-item-image"
                />

                <div className="cart-item-info">
                  <h3>{product.name}</h3>
                  <span>{formatPrice(product.price)} each</span>

                  <div className="cart-quantity">
                    <button
                      type="button"
                      aria-label={`Decrease ${product.name} quantity`}
                      onClick={() =>
                        onUpdateQuantity(product.id, quantity - 1)
                      }
                    >
                      −
                    </button>

                    <span aria-live="polite">{quantity}</span>

                    <button
                      type="button"
                      aria-label={`Increase ${product.name} quantity`}
                      onClick={() =>
                        onUpdateQuantity(product.id, quantity + 1)
                      }
                    >
                      +
                    </button>

                    <button
                      className="cart-item-remove"
                      type="button"
                      onClick={() => onUpdateQuantity(product.id, 0)}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <strong className="cart-item-total">
                  {formatPrice(product.price * quantity)}
                </strong>
              </article>
            ))}
          </div>
        ) : (
          <p className="cart-empty">
            Your shopping bag is empty. Add a style you love to get started.
          </p>
        )}

        <section
          className="payment-section"
          aria-labelledby="payment-title"
        >
          <h3 id="payment-title">Choose a payment method</h3>

          <div className="payment-options" role="radiogroup">
            <label className={`payment-option${paymentMethod === 'mobile-money' ? ' is-selected' : ''}`}>
              <input
                type="radio"
                name="payment-method"
                value="mobile-money"
                checked={paymentMethod === 'mobile-money'}
                onChange={() => setPaymentMethod('mobile-money')}
              />

              <span>
                <strong>Mobile Money</strong>
                <small>MTN MoMo, Telecel Cash, AT Money</small>
              </span>
            </label>

            <label className={`payment-option${paymentMethod === 'card' ? ' is-selected' : ''}`}>
              <input
                type="radio"
                name="payment-method"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={() => setPaymentMethod('card')}
              />

              <span>
                <strong>Bank Card</strong>
                <small>Visa or Mastercard</small>
              </span>
            </label>
          </div>
        </section>

        <div className="cart-total">
          <span>Subtotal</span>
          <strong>{formatPrice(total)}</strong>

          <span className="cart-total-label">Total</span>
          <strong className="cart-total-amount">
            {formatPrice(total)}
          </strong>
        </div>

        <p className="checkout-demo-note">
          You will be redirected to Paystack to complete your payment securely.
        </p>

        {checkoutNotice && (
          <p className="checkout-notice" role="status">
            {checkoutNotice}
          </p>
        )}

        <button
          className="checkout-submit"
          type="submit"
          disabled={cartItems.length === 0 || isSubmitting}
        >
          {isSubmitting ? 'Connecting to Paystack...' : 'Continue to payment'}
        </button>
      </form>
    </dialog>
  )
}

export default CheckoutDialog
