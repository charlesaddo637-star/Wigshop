
import { useEffect, useState } from 'react'
import './PaymentSuccess.css'

function PaymentSuccess() {
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    const reference = new URLSearchParams(window.location.search).get('reference')

    if (!reference) {
      setStatus('invalid')
      return
    }

    let attempts = 0
    let timer

    async function verifyPayment() {
      try {
        const response = await fetch(
          `/api/verify-payment?reference=${encodeURIComponent(reference)}`
        )

        const result = await response.json()

        if (result.success && result.payment_status === 'paid') {
          setStatus('paid')
          return
        }

        if (result.success && result.payment_status === 'failed') {
          setStatus('failed')
          return
        }

        attempts += 1

        if (attempts < 6) {
          timer = setTimeout(verifyPayment, 3000)
        } else {
          setStatus('pending')
        }
      } catch {
        setStatus('error')
      }
    }

    verifyPayment()

    return () => clearTimeout(timer)
  }, [])

  const messages = {
    checking: {
      title: 'Verifying your payment',
      description: 'Please wait while we confirm your transaction.',
    },
    paid: {
      title: 'Payment successful!',
      description: 'Thank you for shopping with CHÈRI. Your order has been received.',
    },
    pending: {
      title: 'Payment processing',
      description: 'Your payment has not been confirmed yet. Please check again shortly.',
    },
    failed: {
      title: 'Payment unsuccessful',
      description: 'Your payment was not completed. Please contact us if you need assistance.',
    },
    invalid: {
      title: 'Invalid payment reference',
      description: 'We could not find a payment reference for this transaction.',
    },
    error: {
      title: 'Verification unavailable',
      description: 'We could not verify your payment. Please contact the store before trying again.',
    },
  }

  const current = messages[status]

  return (
    <main className="payment-page">
      <section className="payment-card">
        <div className="payment-brand">CHÈRI</div>

        {status === 'checking' ? (
          <div className="payment-spinner" />
        ) : (
          <div className={`payment-icon ${
            status === 'paid' ? 'success' :
            status === 'pending' ? 'pending' : 'error'
          }`}>
            {status === 'paid' ? '✓' :
             status === 'pending' ? '…' : '×'}
          </div>
        )}

        <h1>{current.title}</h1>
        <p>{current.description}</p>

        <button
          className="payment-button"
          onClick={() => window.location.href = '/'}
        >
          RETURN TO STORE
        </button>
      </section>
    </main>
  )
}

export default PaymentSuccess
