import { useMemo, useState } from 'react'
import { Bike, Car, LocateFixed, Menu, User, CreditCard } from 'lucide-react'

const rideOptions = [
  { id: 'bike', icon: Bike, name: 'Bike Taxi', time: '3 min away', price: 12.5 },
  { id: 'auto', icon: LocateFixed, name: 'Quick Auto', time: '5 min away', price: 18.2 },
  { id: 'cab', icon: Car, name: 'Mini Cab', time: '7 min away', price: 24.0 },
]

function RideSelectionPage({ onConfirmRide }) {
  const [selectedRide, setSelectedRide] = useState('bike')
  const [isConfirming, setIsConfirming] = useState(false)

  const handleRideSelect = (rideId) => {
    setSelectedRide(rideId)
  }

  const handleConfirmRide = () => {
    setIsConfirming(true)
    setTimeout(() => {
      setIsConfirming(false)
      onConfirmRide()
    }, 700)
  }

  const estimatedDuration = useMemo(() => {
    if (selectedRide === 'bike') return '24 mins'
    if (selectedRide === 'auto') return '21 mins'
    return '18 mins'
  }, [selectedRide])

  const estimatedArrival = useMemo(() => {
    if (selectedRide === 'bike') return 'Arrives in 3 mins'
    if (selectedRide === 'auto') return 'Arrives in 5 mins'
    return 'Arrives in 7 mins'
  }, [selectedRide])

  return (
    <div className="min-h-[640px] p-5 md:min-h-[620px]">
      <header className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="rounded-full border border-gray-200 p-3 text-gray-700">
            <Menu size={20} />
          </button>
          <p className="text-base font-semibold text-gray-900">QuickBike</p>
        </div>
        <button className="rounded-full bg-gray-100 p-3 text-gray-700">
          <User size={20} />
        </button>
      </header>

      <h2 className="mb-4 text-2xl font-bold">Choose your ride</h2>

      <section className="mb-5 rounded-3xl border border-[#E5E7EB] p-4 shadow-md">
        <div className="flex gap-3">
          <div className="flex flex-col items-center pt-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#111827]" />
            <span className="h-10 w-px bg-[#D1D5DB]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF8C00]" />
          </div>
          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold">Pick-up</p>
              <p className="text-gray-500">145 Grand Avenue</p>
            </div>
            <div>
              <p className="font-semibold">Drop-off</p>
              <p className="text-gray-500">Hillcrest Towers</p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        {rideOptions.map(({ id, icon: Icon, name, time, price }) => (
          <button
            key={id}
            onClick={() => handleRideSelect(id)}
            className={`grid w-full grid-cols-[auto,1fr,auto] items-center gap-3 rounded-3xl border px-4 py-4 text-left shadow-sm ${selectedRide === id ? 'border-[#FF8C00] bg-[#FFF7ED]' : 'border-[#E5E7EB]'
              }`}
          >
            <div className="rounded-2xl bg-[#F3F4F6] p-2">
              <Icon size={24} className="text-[#1F2937]" />
            </div>
            <div>
              <p className="font-semibold">{name}</p>
              <p className="text-xs text-gray-500">{time}</p>
            </div>
            <p className="text-lg font-bold">₹{price.toFixed(2)}</p>
          </button>
        ))}
      </section>

      <div className="mt-5 rounded-2xl bg-[#F9FAFB] p-4 text-sm text-[#374151]">
        <p className="font-semibold">Trip Estimate</p>
        <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
          <span>{estimatedArrival}</span>
          <span>{estimatedDuration}</span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#E5E7EB] p-4 text-sm shadow-sm">
        <div className="flex items-center gap-2 font-medium">
          <CreditCard size={18} />
          <span>Visa •••• 4721</span>
        </div>
        <button className="font-semibold text-[#FF8C00]">Change</button>
      </div>

      <button
        onClick={handleConfirmRide}
        disabled={isConfirming}
        className="mt-6 w-full rounded-3xl bg-gradient-to-r from-[#FF8C00] to-[#CC7000] py-4 text-lg font-bold text-black shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isConfirming ? 'Confirming Ride...' : 'Confirm Ride'}
      </button>
    </div>
  )
}

export default RideSelectionPage
