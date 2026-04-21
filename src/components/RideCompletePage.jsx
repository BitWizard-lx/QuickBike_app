import { useState } from 'react'
import { CheckCircle2, CreditCard, Star, Wallet, X, User } from 'lucide-react'

function RideCompletePage({ onPayComplete }) {
  const [paymentMethod, setPaymentMethod] = useState('wallet')
  const [isPaying, setIsPaying] = useState(false)
  const [driverRating, setDriverRating] = useState(0)

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method)
  }

  const handlePayment = () => {
    setIsPaying(true)
    setTimeout(() => {
      console.log(`Payment initiated with ${paymentMethod}`)
      setIsPaying(false)
      if (onPayComplete) {
        onPayComplete()
      }
    }, 900)
  }

  const handleRatingSelect = (rating) => {
    setDriverRating(rating)
  }

  return (
    <div className="flex min-h-[640px] flex-col p-5 md:min-h-[620px]">
      <header className="mb-6 flex items-center justify-between">
        <button className="rounded-full border border-gray-200 p-3 text-gray-700">
          <X size={20} />
        </button>
        <p className="text-base font-semibold text-gray-900">QuickBike</p>
        <button className="rounded-full bg-gray-100 p-3 text-gray-700">
          <User size={20} />
        </button>
      </header>

      <div className="mb-6 text-center">
        <CheckCircle2 className="mx-auto mb-3 text-[#16A34A]" size={58} />
        <h2 className="text-3xl font-bold">Ride Completed</h2>
        <p className="text-sm text-gray-500">Thank you for riding with QuickBike</p>
      </div>

      <section className="mb-5 rounded-3xl border border-[#E5E7EB] p-5 text-center shadow-md">
        <p className="text-sm text-gray-500">Total Fare</p>
        <p className="mt-2 text-4xl font-extrabold">₹24.50 INR</p>
        <div className="mt-4 space-y-1 rounded-2xl bg-[#F9FAFB] px-4 py-3 text-left text-xs text-[#4B5563]">
          <div className="flex items-center justify-between">
            <span>Base fare</span>
            <span className="font-semibold">₹5.00</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Distance (12.4 km)</span>
            <span className="font-semibold">₹16.20</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Taxes &amp; fees</span>
            <span className="font-semibold">₹3.30</span>
          </div>
        </div>
      </section>

      <section className="mb-5 grid grid-cols-2 gap-3">
        <div className="rounded-3xl border border-[#E5E7EB] p-4 text-center shadow-sm">
          <p className="text-xs text-gray-500">Duration</p>
          <p className="mt-1 text-xl font-bold">28 mins</p>
        </div>
        <div className="rounded-3xl border border-[#E5E7EB] p-4 text-center shadow-sm">
          <p className="text-xs text-gray-500">Distance</p>
          <p className="mt-1 text-xl font-bold">12.4 km</p>
        </div>
      </section>

      <section className="space-y-3 rounded-3xl border border-[#E5E7EB] p-4 shadow-sm">
        <h3 className="text-lg font-bold">Payment Method</h3>
        <label className="flex items-center justify-between rounded-2xl bg-[#FFF7ED] px-4 py-3">
          <span className="flex items-center gap-2 font-medium">
            <Wallet size={18} />
            QuickBike Wallet
          </span>
          <input
            type="radio"
            checked={paymentMethod === 'wallet'}
            onChange={() => handlePaymentMethodChange('wallet')}
            className="h-4 w-4 accent-[#FF8C00]"
          />
        </label>
        <label className="flex items-center justify-between rounded-2xl border border-[#E5E7EB] px-4 py-3">
          <span className="flex items-center gap-2 font-medium">
            <CreditCard size={18} />
            Visa •••• 4721
          </span>
          <input
            type="radio"
            checked={paymentMethod === 'visa'}
            onChange={() => handlePaymentMethodChange('visa')}
            className="h-4 w-4 accent-[#FF8C00]"
          />
        </label>
      </section>

      <div className="mt-4 rounded-2xl bg-[#F9FAFB] p-4 text-xs text-gray-500">
        <div className="mb-1 flex items-center justify-between">
          <span>Ride ID</span>
          <span className="font-semibold text-[#374151]">QB-48192</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Status</span>
          <span className="font-semibold text-[#16A34A]">Ready for payment</span>
        </div>
      </div>

      <section className="mt-4 rounded-3xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
        <h3 className="text-base font-bold text-[#111827]">Rate your driver</h3>
        <p className="mt-1 text-xs text-gray-500">Your feedback helps us improve ride quality.</p>
        <div className="mt-3 flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              key={rating}
              onClick={() => handleRatingSelect(rating)}
              className="rounded-full p-1"
              aria-label={`Rate ${rating} star${rating > 1 ? 's' : ''}`}
            >
              <Star
                size={22}
                className={rating <= driverRating ? 'fill-[#FF8C00] text-[#FF8C00]' : 'text-[#D1D5DB]'}
              />
            </button>
          ))}
          <span className="ml-1 text-sm font-semibold text-[#374151]">
            {driverRating > 0 ? `${driverRating}.0 / 5` : 'Tap to rate'}
          </span>
        </div>
      </section>

      <button
        onClick={handlePayment}
        disabled={isPaying}
        className="mt-auto w-full rounded-3xl bg-[#FF8C00] py-4 text-lg font-bold text-black shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isPaying ? 'Processing Payment...' : 'Pay ₹24.50 Now'}
      </button>
    </div>
  )
}

export default RideCompletePage
