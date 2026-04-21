import { ArrowLeft, Clock, DollarSign, ShieldCheck, ArrowRight, ClipboardList, GraduationCap, HeadphonesIcon } from 'lucide-react'

function BecomeRiderPage({ onNext }) {
  return (
    <div className="relative flex h-full min-h-[640px] flex-col overflow-y-auto bg-[#F3F4F6] px-5 pt-5 pb-48 md:min-h-[620px]">
      <header className="mb-8 flex items-center justify-between">
        <button className="text-[#FF8C00]">
          <ArrowLeft size={20} />
        </button>
        <p className="text-base font-bold text-[#FF8C00]">QuickBike Driver</p>
        <button className="text-sm font-medium text-gray-600">Help</button>
      </header>

      <div className="mb-6 flex">
        <span className="rounded-full bg-[#FFEDD5] px-3 py-1 text-xs font-bold text-[#C2410C]">
          <ClipboardList size={12} className="mr-1 inline-block" /> OPEN FOR REGISTRATION
        </span>
      </div>

      <h1 className="mb-4 text-4xl font-extrabold leading-tight text-[#111827]">
        Become a<br />
        <span className="text-[#92400E]">QuickBike</span><br />
        Rider
      </h1>
      
      <p className="mb-8 text-sm text-gray-600">
        Earn on your own schedule. Start by completing your registration. Join the fastest-growing fleet in the city.
      </p>

      <div className="mb-4 rounded-3xl bg-white p-5 shadow-sm">
        <Clock className="mb-2 text-[#92400E]" size={24} />
        <h3 className="mb-1 font-bold text-gray-800">Flexible Hours</h3>
        <p className="text-xs text-gray-500">Be your own boss and ride whenever you want.</p>
      </div>

      <div className="mb-4 rounded-3xl bg-white p-5 shadow-sm">
        <DollarSign className="mb-2 text-[#92400E]" size={24} />
        <h3 className="mb-1 font-bold text-gray-800">Quick Payouts</h3>
        <p className="text-xs text-gray-500">Get your earnings deposited daily into your wallet.</p>
      </div>

      <div className="mb-8 rounded-3xl bg-white p-5 shadow-sm">
        <ShieldCheck className="mb-2 text-[#92400E]" size={24} />
        <h3 className="mb-1 font-bold text-gray-800">Insured Rides</h3>
        <p className="text-xs text-gray-500">Safety first. All trips are fully insured by us.</p>
      </div>

      <button
        onClick={onNext}
        className="mb-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#E87A00] py-4 text-sm font-bold text-black shadow-md"
      >
        Start Registration <ArrowRight size={18} />
      </button>

      <div className="mb-8 flex items-center justify-center gap-2 text-xs text-gray-500">
        <div className="flex -space-x-2">
          <div className="h-6 w-6 rounded-full bg-gray-300 border-2 border-[#F3F4F6]"></div>
          <div className="h-6 w-6 rounded-full bg-gray-400 border-2 border-[#F3F4F6]"></div>
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#92400E] border-2 border-[#F3F4F6] text-[8px] text-white">10k+</div>
        </div>
        Join 5,000+ active riders
      </div>

      <div className="absolute inset-x-5 bottom-24 rounded-2xl border border-gray-200 bg-white/90 p-4 shadow-lg backdrop-blur-sm z-10">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold text-[#92400E]">EARNING POTENTIAL</p>
          <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] text-green-700">↗ Peak Demand</span>
        </div>
        <p className="mt-1 text-2xl font-bold text-gray-800">₹2,100<span className="text-sm font-normal text-gray-500">/hr avg.</span></p>
        <p className="mt-2 text-[10px] text-gray-500">
          Riders in your area are currently earning 15% more due to high demand in the central business district.
        </p>
      </div>

      <nav className="absolute inset-x-0 bottom-0 z-30 flex justify-around rounded-b-3xl bg-white pb-6 pt-4 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button className="flex flex-col items-center gap-1">
          <div className="rounded-xl bg-[#FFEDD5] p-2 text-[#E87A00]">
            <ClipboardList size={20} />
          </div>
          <span className="text-[10px] font-bold text-[#E87A00]">Registration</span>
        </button>
        <button className="flex flex-col items-center gap-1 pt-2 text-gray-400">
          <GraduationCap size={20} />
          <span className="text-[10px] font-medium">Training</span>
        </button>
        <button className="flex flex-col items-center gap-1 pt-2 text-gray-400">
          <HeadphonesIcon size={20} />
          <span className="text-[10px] font-medium">Support</span>
        </button>
      </nav>
    </div>
  )
}

export default BecomeRiderPage
