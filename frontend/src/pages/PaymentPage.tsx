import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCardSummary } from '../api/cards'
import { useCreatePaymentIntent } from '../api/payments'

/* ─── Inline Nav (shared pattern) ─── */
function InlineNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fbf9f5]/80 backdrop-blur-md shadow-[0_20px_40px_rgba(113,88,91,0.06)]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center gap-6">
        <span className="font-headline text-primary text-xl font-semibold select-none">HeartSend</span>
        <div className="flex items-center gap-1 ml-4">
          <a href="#" className="px-4 py-1.5 text-sm font-semibold text-primary border-b-2 border-primary">
            My Cards
          </a>
          <a href="#" className="px-4 py-1.5 text-sm font-medium text-outline/60 hover:text-primary transition-colors">
            Create New
          </a>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors border-none cursor-pointer bg-transparent">
            <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: '20px' }}>notifications</span>
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors border-none cursor-pointer bg-transparent">
            <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: '20px' }}>account_circle</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/10 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-on-surface-variant">
        <span className="font-headline text-primary text-base">HeartSend</span>
        <div className="flex gap-6">
          {['Privacy', 'Terms', 'Help', 'Contact'].map((l) => (
            <a key={l} href="#" className="hover:text-primary transition-colors">{l}</a>
          ))}
        </div>
        <p className="text-xs text-outline/60">&copy; {new Date().getFullYear()} HeartSend</p>
      </div>
    </footer>
  )
}

/* ─── Payment methods ─── */
type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'wallet'

interface MethodOption {
  id: PaymentMethod
  icon: string
  name: string
  subtitle: string
}

const METHODS: MethodOption[] = [
  { id: 'upi', icon: 'account_balance_wallet', name: 'UPI', subtitle: 'Pay via any UPI app' },
  { id: 'card', icon: 'credit_card', name: 'Credit / Debit Card', subtitle: 'Visa, Mastercard, Amex' },
  { id: 'netbanking', icon: 'account_balance', name: 'Net Banking', subtitle: 'All major banks supported' },
  { id: 'wallet', icon: 'wallet', name: 'Wallets', subtitle: 'Paytm, PhonePe, Amazon Pay' },
]

export default function PaymentPage() {
  const { cardId } = useParams<{ cardId: string }>()
  const navigate = useNavigate()
  const { data, isLoading } = useCardSummary(cardId!)
  const createIntent = useCreatePaymentIntent()

  const [selectedPlan] = useState('basic')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi')
  const [paying, setPaying] = useState(false)
  const [paid, setPaid] = useState(false)

  // Card fields (shown when card method is selected)
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')

  const handlePay = async () => {
    setPaying(true)
    try {
      await createIntent.mutateAsync({ card_id: cardId!, plan_type: selectedPlan })
      setPaid(true)
      setTimeout(() => navigate(`/dashboard/${cardId}`), 1500)
    } catch {
      setPaying(false)
    }
  }

  if (isLoading) return (
    <div className="bg-surface min-h-screen">
      <InlineNav />
      <div className="pt-24 flex items-center justify-center">
        <div className="flex items-center gap-2 text-tertiary">
          <span className="material-symbols-outlined animate-spin">progress_activity</span>
          <span className="text-sm">Loading…</span>
        </div>
      </div>
    </div>
  )

  const planData = data?.plans?.find((p) => p.id === selectedPlan)
  const priceFormatted = planData
    ? `$${(planData.price_cents / 100).toFixed(2)}`
    : '$9.99'

  return (
    <div className="bg-surface min-h-screen font-body">
      <InlineNav />

      {paid && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-tertiary-container px-6 py-3 flex items-center justify-center gap-3">
          <span className="material-symbols-outlined text-on-tertiary-container" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          <p className="text-sm font-semibold text-on-tertiary-container">Payment successful! Taking you to the dashboard…</p>
        </div>
      )}

      <div className="pt-24 pb-16 max-w-7xl mx-auto px-6">
        {/* Page header */}
        <div className="mb-10">
          <h1 className="text-4xl font-headline text-primary font-semibold">Finalize Your Keepsake</h1>
          <p className="text-sm text-on-surface-variant mt-2">Your card is ready. Just a few steps to send the joy.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* ── Left column ── */}
          <div className="lg:col-span-5 space-y-6">

            {/* Order Summary card */}
            <div className="bg-surface-container-low rounded-[2rem] p-8 shadow-[0_20px_40px_rgba(113,88,91,0.06)]">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-primary mb-6">Order Summary</h2>

              {/* Line items */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-on-surface-variant">Digital Card Fee</span>
                  <span className="text-sm font-semibold text-primary">{priceFormatted}</span>
                </div>
                {planData?.features?.map((f) => (
                  <div key={f} className="flex justify-between items-center">
                    <span className="text-xs text-outline flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-tertiary" style={{ fontSize: '14px', fontVariationSettings: "'FILL' 1" }}>check</span>
                      {f}
                    </span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="border-t border-outline-variant/20 my-5" />

              {/* Total */}
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs uppercase tracking-widest text-outline">Total Payable</p>
                  <p className="text-3xl font-bold text-primary mt-1">{priceFormatted}</p>
                </div>
                <span className="material-symbols-outlined text-primary opacity-40 text-4xl">redeem</span>
              </div>
            </div>

            {/* Trust badges */}
            <div className="flex gap-3">
              {[
                { icon: 'verified_user', label: 'Secure Payment' },
                { icon: 'bolt', label: 'Instant Confirmation' },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="flex-1 flex items-center gap-3 bg-surface-container-highest rounded-full p-4"
                >
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>{badge.icon}</span>
                  <span className="text-xs font-medium text-on-surface-variant">{badge.label}</span>
                </div>
              ))}
            </div>

            {/* Visual image */}
            <div className="relative h-64 rounded-[2rem] overflow-hidden cursor-pointer group shadow-[0_20px_40px_rgba(113,88,91,0.08)]">
              <div
                className="absolute inset-0 bg-gradient-to-br from-primary-container to-tertiary-container transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}
              />
              {/* gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
              <p className="absolute bottom-6 left-6 right-6 text-white text-sm italic font-headline leading-relaxed">
                &ldquo;A moment of gratitude, captured forever.&rdquo;
              </p>
            </div>
          </div>

          {/* ── Right column ── */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-xl font-semibold text-primary">Select Payment Method</h2>

            {/* Payment method options */}
            <div className="space-y-3">
              {METHODS.map((method) => {
                const isSelected = paymentMethod === method.id
                return (
                  <div key={method.id}>
                    <div
                      onClick={() => setPaymentMethod(method.id)}
                      className={[
                        'flex items-center gap-4 p-5 rounded-[1.5rem] cursor-pointer transition-all duration-200',
                        isSelected
                          ? 'bg-primary-container/30 border border-primary/20'
                          : 'bg-surface-container-low hover:bg-surface-container border border-transparent',
                      ].join(' ')}
                    >
                      {/* Icon */}
                      <div className={[
                        'w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200',
                        isSelected ? 'bg-primary text-on-primary' : 'bg-surface text-on-surface-variant',
                      ].join(' ')}>
                        <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>{method.icon}</span>
                      </div>

                      {/* Text */}
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-primary">{method.name}</p>
                        <p className="text-xs text-on-surface-variant mt-0.5">{method.subtitle}</p>
                      </div>

                      {/* Radio indicator */}
                      <div className={[
                        'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors duration-200',
                        isSelected ? 'border-primary' : 'border-outline-variant',
                      ].join(' ')}>
                        {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                      </div>
                    </div>

                    {/* Expandable card fields */}
                    {method.id === 'card' && isSelected && (
                      <div className="mt-3 mx-2 p-6 bg-surface-container-lowest rounded-[1.5rem] space-y-4 shadow-[0_8px_24px_rgba(113,88,91,0.06)]">
                        <div>
                          <label className="text-[10px] uppercase tracking-widest text-outline block mb-1.5">Card Number</label>
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="1234 5678 9012 3456"
                            maxLength={19}
                            className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm text-primary outline-none border-none focus:ring-1 focus:ring-primary/20 transition-all"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-[10px] uppercase tracking-widest text-outline block mb-1.5">MM / YY</label>
                            <input
                              type="text"
                              value={expiry}
                              onChange={(e) => setExpiry(e.target.value)}
                              placeholder="MM / YY"
                              maxLength={7}
                              className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm text-primary outline-none border-none focus:ring-1 focus:ring-primary/20 transition-all"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] uppercase tracking-widest text-outline block mb-1.5">CVV</label>
                            <input
                              type="password"
                              value={cvv}
                              onChange={(e) => setCvv(e.target.value)}
                              placeholder="•••"
                              maxLength={4}
                              className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm text-primary outline-none border-none focus:ring-1 focus:ring-primary/20 transition-all"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* CTA */}
            <button
              onClick={handlePay}
              disabled={paying || paid}
              className="w-full py-5 rounded-full text-sm font-bold text-on-primary flex items-center justify-center gap-2
                bg-gradient-to-r from-primary to-primary/80 shadow-[0_8px_32px_rgba(113,88,91,0.3)]
                hover:shadow-[0_12px_40px_rgba(113,88,91,0.4)] hover:scale-[1.01] active:scale-[0.99]
                transition-all duration-200 border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>lock</span>
              {paying ? 'Processing…' : paid ? 'Payment Successful!' : `Pay & Lock In the Card`}
            </button>

            {/* Terms */}
            <p className="text-xs text-outline/70 text-center leading-relaxed">
              By completing this purchase you agree to our{' '}
              <a href="#" className="underline hover:text-primary transition-colors">Terms of Service</a>
              {' '}and{' '}
              <a href="#" className="underline hover:text-primary transition-colors">Privacy Policy</a>.
              All transactions are secured and encrypted.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
