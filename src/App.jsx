import { useState } from 'react'
import BookingPage from './components/BookingPage'
import RideSelectionPage from './components/RideSelectionPage'
import RideCompletePage from './components/RideCompletePage'
import LiveTrackingPage from './components/LiveTrackingPage'
import BecomeRiderPage from './components/BecomeRiderPage'
import UploadLicensePage from './components/UploadLicensePage'
import IdentityVerificationPage from './components/IdentityVerificationPage'
import VehicleInfoPage from './components/VehicleInfoPage'
import ReviewSubmitPage from './components/ReviewSubmitPage'
function ScreenContainer({ children, dark = false }) {
  return (
    <article className="w-full overflow-hidden rounded-[28px] border border-[#E5E7EB] bg-white shadow-xl">
      <div className="grid md:grid-cols-[1.1fr_0.9fr]">
        <div className={dark ? 'bg-[#1A1C1E] text-white' : 'bg-white text-[#111827]'}>{children}</div>
        <aside className="hidden border-l border-[#E5E7EB] bg-[#F9FAFB] p-6 md:block">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B7280]">Live Ride Panel</p>
          <h3 className="mt-2 text-2xl font-bold text-[#111827]">QuickBike Dashboard</h3>
          <p className="mt-2 text-sm text-[#6B7280]">
            Track request status, ETA updates, payment details, and rider confirmation in real time.
          </p>

          <div className="mt-6 space-y-3">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
              <p className="text-xs text-[#6B7280]">Service Availability</p>
              <p className="mt-1 text-lg font-bold text-[#16A34A]">Online in your area</p>
            </div>
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
              <p className="text-xs text-[#6B7280]">Average Wait Time</p>
              <p className="mt-1 text-lg font-bold text-[#111827]">3 - 6 mins</p>
            </div>
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
              <p className="text-xs text-[#6B7280]">Today Promotions</p>
              <p className="mt-1 text-lg font-bold text-[#EA580C]">Up to 25% off on Pro rides</p>
            </div>
          </div>
        </aside>
      </div>
    </article>
  )
}

function App() {
  const [activeScreen, setActiveScreen] = useState(0)
  const nextScreen = () => setActiveScreen((prev) => (prev + 1) % 9)
  const isBookingScreen = activeScreen === 0

  const renderActiveScreen = () => {
    if (activeScreen === 0) return <BookingPage onQuickBook={nextScreen} />
    if (activeScreen === 1) return <RideSelectionPage onConfirmRide={nextScreen} />
    if (activeScreen === 2) return <LiveTrackingPage onSafetyOrSOS={nextScreen} />
    if (activeScreen === 3) return <RideCompletePage onPayComplete={nextScreen} />
    if (activeScreen === 4) return <BecomeRiderPage onNext={nextScreen} />
    if (activeScreen === 5) return <UploadLicensePage onNext={nextScreen} />
    if (activeScreen === 6) return <IdentityVerificationPage onNext={nextScreen} />
    if (activeScreen === 7) return <VehicleInfoPage onNext={nextScreen} />
    if (activeScreen === 8) return <ReviewSubmitPage onNext={() => setActiveScreen(0)} />
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#F3F4F6] to-[#E5E7EB] p-4 md:p-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-5">

        <div key={activeScreen} className="screen-transition w-full">
          <ScreenContainer dark={isBookingScreen}>{renderActiveScreen()}</ScreenContainer>
        </div>
      </div>
    </main>
  )
}

export default App
