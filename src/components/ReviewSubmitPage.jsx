import { ArrowLeft, CheckCircle2, ClipboardList, GraduationCap, HeadphonesIcon, IdCard, Bike, FileText, Check } from 'lucide-react'

function ReviewSubmitPage({ onNext }) {
  return (
    <div className="relative flex h-full min-h-[640px] flex-col overflow-y-auto bg-[#F3F4F6] px-5 pt-5 pb-48 md:min-h-[620px]">
      <header className="mb-6 flex items-center">
        <button className="text-[#FF8C00] mr-4"><ArrowLeft size={16} /></button>
        <div className="text-sm font-bold text-[#FF8C00]">QuickBike Driver</div>
      </header>

      <div className="mb-6">
        <div className="flex gap-1 mb-4 h-1">
          <div className="h-full flex-1 rounded-full bg-[#FF8C00]"></div>
          <div className="h-full flex-1 rounded-full bg-[#FF8C00]"></div>
          <div className="h-full flex-1 rounded-full bg-[#FF8C00]"></div>
          <div className="h-full flex-1 rounded-full bg-[#FF8C00]"></div>
        </div>
        <p className="mb-1 text-[10px] font-bold text-[#92400E]">STEP 4 OF 4</p>
        <h1 className="mb-2 text-2xl font-extrabold leading-tight text-[#111827]">
          Review & Submit
        </h1>
        <p className="text-xs text-gray-600">Please confirm your details before submitting your application for verification.</p>
      </div>

      <div className="space-y-4 mb-6">
        {/* Card 1 */}
        <div className="flex items-center justify-between rounded-3xl bg-white p-4 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#92400E]"></div>
          <div className="flex items-center gap-3 pl-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF7ED]">
               <IdCard className="text-[#92400E]" size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-800">Driver's License</h3>
              <p className="text-[10px] text-gray-500 mb-1">License # ending in 4521</p>
              <button className="text-[10px] font-bold text-[#92400E]">Edit details</button>
            </div>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-[10px] font-bold text-green-700">
            <CheckCircle2 size={12} /> Completed
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex items-center justify-between rounded-3xl bg-white p-4 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#92400E]"></div>
          <div className="flex items-center gap-3 pl-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF7ED]">
               <Bike className="text-[#92400E]" size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-800">Vehicle Info</h3>
              <p className="text-[10px] text-gray-500 mb-1">Honda Super Cub (Black)</p>
              <button className="text-[10px] font-bold text-[#92400E]">Edit details</button>
            </div>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-[10px] font-bold text-green-700">
            <CheckCircle2 size={12} /> Completed
          </div>
        </div>

        {/* Card 3 */}
        <div className="flex items-center justify-between rounded-3xl bg-white p-4 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#92400E]"></div>
          <div className="flex items-center gap-3 pl-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF7ED]">
               <FileText className="text-[#92400E]" size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-800">National ID /<br/>Passport</h3>
              <p className="text-[10px] text-gray-500 mb-1">Uploaded 2 files<br/>(Front & Back)</p>
            </div>
          </div>
          <div className="flex items-center gap-1 flex-col align-end justify-start self-start">
            <div className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-[10px] font-bold text-green-700">
              <CheckCircle2 size={12} /> Completed
            </div>
          </div>
        </div>
      </div>

      <div className="mb-24 rounded-3xl bg-gray-200/50 p-5 mt-auto">
        <label className="flex items-start gap-3 mb-6 relative cursor-pointer">
          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-gray-300 bg-white mt-0.5">
          </div>
          <div>
            <span className="text-xs font-bold text-gray-800 block mb-1">I agree to the QuickBike Partner Agreement.</span>
            <span className="text-[10px] text-gray-500 block leading-relaxed">
              I certify that all information provided is accurate and I understand that background checks will be conducted in accordance with local regulations.
            </span>
          </div>
        </label>
        <button
          onClick={onNext}
          className="w-full rounded-full bg-[#D97706] py-3.5 text-sm font-bold text-white shadow-md mb-3"
        >
          Submit Application
        </button>
        <div className="flex items-center justify-center gap-1 text-[10px] text-gray-500">
          <Check size={12} /> Verification usually takes 24-48 hours.
        </div>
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

export default ReviewSubmitPage
