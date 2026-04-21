import { ArrowLeft, ChevronDown, Bike, CloudUpload, Info, ClipboardList, GraduationCap, HeadphonesIcon } from 'lucide-react'

function VehicleInfoPage({ onNext }) {
  return (
    <div className="relative flex h-full min-h-[640px] flex-col overflow-y-auto bg-[#F3F4F6] px-5 pt-5 pb-48 md:min-h-[620px]">
      <header className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="text-[#FF8C00]"><ArrowLeft size={16} /></button>
          <div className="text-xs font-bold text-gray-800">Registration</div>
        </div>
        <div className="text-sm font-bold text-[#FF8C00]">QuickBike Driver</div>
      </header>

      <div className="mb-6">
        <p className="text-[10px] font-bold text-[#92400E] mb-1">STEP 3 OF 4</p>
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-extrabold leading-tight text-[#111827]">
            Vehicle Information
          </h1>
          <span className="text-sm font-bold text-[#92400E]">75%</span>
        </div>
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-gray-200">
          <div className="w-[75%] bg-[#FF8C00]"></div>
        </div>
      </div>

      <div className="mb-6 h-32 w-full overflow-hidden rounded-2xl bg-gradient-to-b from-gray-300 to-gray-500 relative flex items-end p-4">
        <h2 className="text-lg font-bold text-white z-10 relative">Tell us about your ride</h2>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className="mb-4">
        <label className="mb-1 block text-xs font-medium text-gray-700">Vehicle Number</label>
        <div className="relative">
          <input
            type="text"
            placeholder="e.g. KA 01 AB 1234"
            className="w-full rounded-xl bg-gray-100 px-4 py-3 text-sm outline-none"
          />
          <Bike size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
        </div>
      </div>

      <div className="mb-4">
        <label className="mb-1 block text-xs font-medium text-gray-700">Model</label>
        <input
          type="text"
          placeholder="e.g. Honda Activa"
          className="w-full rounded-xl bg-gray-100 px-4 py-3 text-sm outline-none"
        />
      </div>

      <div className="mb-6">
        <label className="mb-1 block text-xs font-medium text-gray-700">Year</label>
        <div className="relative">
          <select className="w-full appearance-none rounded-xl bg-gray-100 px-4 py-3 text-sm outline-none">
            <option>2024</option>
            <option>2023</option>
            <option>2022</option>
          </select>
          <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
        </div>
      </div>

      <div className="mb-6">
        <label className="mb-2 block text-xs font-medium text-gray-700">RC (Registration Certificate)</label>
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white p-6 shadow-sm">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF7ED]">
            <CloudUpload size={20} className="text-[#92400E]" />
          </div>
          <h3 className="mb-1 text-xs font-bold text-gray-800">Upload Image or PDF</h3>
          <p className="text-[10px] text-gray-400">Max size 5MB (JPG, PNG, PDF)</p>
        </div>
      </div>

      <div className="mb-24 flex gap-3 rounded-2xl bg-gray-100 p-4">
        <Info className="flex-shrink-0 text-[#FF8C00]" size={16} />
        <p className="text-[10px] text-gray-500">
          Ensure the vehicle number and owner name are clearly visible in the RC document. This speeds up our verification process.
        </p>
      </div>

      <div className="absolute bottom-24 left-5 right-5 z-20">
        <button
          onClick={onNext}
          className="w-full rounded-full bg-[#D97706] py-3.5 text-sm font-bold text-white shadow-md"
        >
          Continue to Final Step
        </button>
      </div>

      <nav className="absolute inset-x-0 bottom-0 z-30 flex justify-around rounded-b-3xl bg-white pb-6 pt-4 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button className="flex flex-col items-center gap-1">
          <div className="rounded-xl bg-[#FFF7ED] p-2 text-[#E87A00]">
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

export default VehicleInfoPage
