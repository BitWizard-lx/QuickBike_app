import { useMemo, useState } from 'react'
import { Clock3, House, MapPin, Menu, User, BriefcaseBusiness, Bike, Activity, LocateFixed } from 'lucide-react'

const recentLocations = ['City Center Plaza', 'Main Railway Station', 'QuickBike Hub']

function BookingPage({ onQuickBook }) {
  const [activeChip, setActiveChip] = useState('Home')
  const [pickup, setPickup] = useState('145 Grand Avenue')
  const [dropoff, setDropoff] = useState('City Center Plaza')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChipSelect = (chip) => {
    setActiveChip(chip)
    if (chip === 'Home') setDropoff('City Center Plaza')
    if (chip === 'Work') setDropoff('Global Tech Park')
    if (chip === 'Add New') setDropoff('')
  }

  const canBook = useMemo(() => pickup.trim().length > 2 && dropoff.trim().length > 2, [pickup, dropoff])

  const handleQuickBook = () => {
    if (!canBook) return
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      onQuickBook()
    }, 600)
  }

  return (
    <div className="relative flex min-h-[640px] flex-col overflow-hidden px-5 pt-5 pb-24 md:min-h-[620px]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundColor: '#1A1C1E',
          backgroundImage: `
            radial-gradient(circle at 12% 18%, rgba(255,255,255,0.14) 0 2px, transparent 2px),
            radial-gradient(circle at 78% 25%, rgba(255,255,255,0.14) 0 2px, transparent 2px),
            radial-gradient(circle at 66% 74%, rgba(255,255,255,0.14) 0 2px, transparent 2px),
            radial-gradient(circle at 35% 64%, rgba(255,255,255,0.14) 0 2px, transparent 2px),
            linear-gradient(0deg, rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: 'auto, auto, auto, auto, 38px 38px, 38px 38px',
        }}
      />
      <div className="pointer-events-none absolute -left-16 top-12 h-48 w-48 rounded-full bg-[#FF8C00]/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-8 right-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
      <svg
        viewBox="0 0 600 700"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
        preserveAspectRatio="none"
      >
        <path d="M20 90 C140 60, 190 170, 300 145 S500 70, 590 150" stroke="rgba(255,255,255,0.30)" strokeWidth="7" fill="none" />
        <path d="M10 260 C120 280, 230 220, 330 270 S500 360, 610 315" stroke="rgba(255,255,255,0.28)" strokeWidth="6" fill="none" />
        <path d="M30 470 C160 430, 260 520, 360 500 S530 430, 620 520" stroke="rgba(255,255,255,0.24)" strokeWidth="8" fill="none" />
        <path d="M95 30 C70 160, 100 250, 70 390 S120 560, 100 700" stroke="rgba(255,255,255,0.20)" strokeWidth="5" fill="none" />
        <path d="M360 0 C345 110, 390 230, 350 350 S405 560, 390 700" stroke="rgba(255,255,255,0.20)" strokeWidth="5" fill="none" />
        <path d="M85 535 C210 455, 300 375, 470 322" stroke="#FF8C00" strokeWidth="8" opacity="0.35" fill="none" />
        <path d="M85 535 C210 455, 300 375, 470 322" stroke="#FF8C00" strokeWidth="4.5" strokeDasharray="9 11" fill="none" />
        <circle cx="85" cy="535" r="9" fill="#ffffff" />
        <circle cx="470" cy="322" r="9" fill="#FF8C00" />
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1A1C1E]/42 via-[#1A1C1E]/25 to-[#1A1C1E]/55" />

      <div className="relative z-10">
        <header className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="rounded-full border border-white/20 p-3 text-white">
              <Menu size={20} />
            </button>
            <p className="text-base font-semibold text-white">QuickBike</p>
          </div>
          <button className="rounded-full bg-white/10 p-3 text-white">
            <User size={20} />
          </button>
        </header>

        <section className="rounded-3xl border border-[#E5E7EB]/25 bg-white/95 p-5 text-[#111827] shadow-lg backdrop-blur-[2px]">
          <h2 className="mb-3 text-xl font-bold">Where to?</h2>
          <div className="mb-3 flex items-center gap-2 rounded-2xl bg-[#F9FAFB] px-3 py-3">
            <MapPin className="text-gray-500" size={16} />
            <input
              value={pickup}
              onChange={(event) => setPickup(event.target.value)}
              placeholder="Pickup point"
              className="w-full border-none bg-transparent text-sm text-gray-600 outline-none"
            />
          </div>
          <div className="mb-4 flex items-center gap-2 rounded-2xl bg-[#F9FAFB] px-3 py-3">
            <MapPin className="text-[#FF8C00]" size={16} />
            <input
              value={dropoff}
              onChange={(event) => setDropoff(event.target.value)}
              placeholder="Search destination..."
              className="w-full border-none bg-transparent text-sm text-gray-600 outline-none"
            />
          </div>
          <div className="mb-4 flex gap-2">
            {['Home', 'Work', 'Add New'].map((chip) => (
              <button
                key={chip}
                onClick={() => handleChipSelect(chip)}
                className={`rounded-full px-4 py-2 text-sm font-medium ${activeChip === chip ? 'bg-[#FFEDD5] text-[#C2410C]' : 'bg-[#F3F4F6] text-[#111827]'
                  }`}
              >
                {chip === 'Home' ? (
                  <span className="mr-2 inline-flex align-middle">
                    <House size={16} />
                  </span>
                ) : chip === 'Work' ? (
                  <span className="mr-2 inline-flex align-middle">
                    <BriefcaseBusiness size={16} />
                  </span>
                ) : null}
                {chip === 'Add New' ? (
                  <span className="mr-1 inline-flex align-middle text-base leading-none">+</span>
                ) : null}
                {chip === 'Add New' ? 'Add New' : chip}
              </button>
            ))}
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold tracking-wide text-gray-400">RECENT</p>
            <ul className="space-y-2">
              {recentLocations.map((location) => (
                <li key={location} className="flex items-center gap-2 text-sm text-gray-700">
                  <Clock3 size={14} />
                  {location}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mt-auto space-y-4">
          <div className="rounded-3xl border border-[#E5E7EB]/20 bg-white/10 px-4 py-5 shadow-lg">
            <p className="text-sm text-gray-200">Upgrade to</p>
            <h3 className="text-xl font-bold text-white">QuickBike Pro</h3>
            <p className="text-xs text-gray-300">Priority pickups and discounted fares</p>
          </div>
          <button
            onClick={handleQuickBook}
            disabled={!canBook || isSubmitting}
            className="w-full rounded-3xl bg-[#FF8C00] py-4 text-lg font-bold text-black shadow-lg disabled:cursor-not-allowed disabled:bg-[#FDBA74]"
          >
            {isSubmitting ? 'Searching Riders...' : 'Quick Book'}
          </button>
        </div>
      </div>

      {/* Map Location Symbol */}
      <button className="absolute bottom-20 right-5 z-20 rounded-full bg-white p-3 text-gray-800 shadow-lg">
        <LocateFixed size={20} />
      </button>

      {/* Bottom Navigation Bar */}
      <nav className="absolute inset-x-0 bottom-0 z-30 flex justify-around border-t border-white/10 bg-[#1A1C1E]/98 pb-5 pt-3 backdrop-blur-md">
        <button className="flex flex-col items-center gap-1 text-white">
          <Bike size={22} />
          <span className="text-xs font-medium">Ride</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <Activity size={22} />
          <span className="text-xs font-medium">Activity</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <User size={22} />
          <span className="text-xs font-medium">Account</span>
        </button>
      </nav>
    </div>
  )
}

export default BookingPage
