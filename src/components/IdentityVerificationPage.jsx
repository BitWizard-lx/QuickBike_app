import { ArrowLeft, Camera, Image as ImageIcon, Lightbulb, ClipboardList, GraduationCap, HeadphonesIcon, UploadCloud, ArrowRight } from 'lucide-react'

function IdentityVerificationPage({ onNext }) {
  return (
    <div className="relative flex h-full min-h-[640px] flex-col overflow-y-auto bg-[#F3F4F6] px-5 pt-5 pb-48 md:min-h-[620px]">
      <header className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="text-[#FF8C00]"><ArrowLeft size={16} /></button>
          <div className="text-xs font-bold leading-tight text-gray-800">Identity<br />Verification</div>
        </div>
        <div className="text-sm font-bold leading-tight text-[#FF8C00] text-right">QuickBike<br />Driver</div>
      </header>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-1">
          <p className="text-[10px] font-bold text-[#92400E]">STEP 2 OF 4</p>
          <p className="text-[10px] text-gray-500">50% Complete</p>
        </div>
        <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-gray-200 mb-6">
          <div className="w-1/2 bg-[#FF8C00]"></div>
        </div>
        
        <h1 className="mb-2 text-2xl font-extrabold leading-tight text-[#111827]">
          Upload your ID card
        </h1>
        <p className="text-xs text-gray-600">To verify your identity, please upload a clear photo of your Aadhaar or Voter ID card.</p>
      </div>

      <div className="mb-4 flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white p-6 shadow-sm">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF7ED]">
          <Camera size={24} className="text-[#92400E]" />
        </div>
        <h3 className="mb-1 text-sm font-bold text-gray-800">ID Front</h3>
        <p className="text-center text-[10px] text-gray-400">Ensure all text is readable and the photo is clear</p>
      </div>

      <div className="mb-6 flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white p-6 shadow-sm">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF7ED]">
          <Camera size={24} className="text-[#92400E]" />
        </div>
        <h3 className="mb-1 text-sm font-bold text-gray-800">ID Back</h3>
        <p className="text-center text-[10px] text-gray-400">Capture the address and barcode clearly</p>
      </div>

      <div className="mb-24 rounded-3xl bg-white p-4 shadow-sm relative z-0">
        <div className="flex gap-2">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFF7ED]">
            <Lightbulb className="text-[#FF8C00]" size={14} />
          </div>
          <div>
            <h4 className="mb-2 text-[11px] font-bold text-gray-800">Quick Tips for Approval</h4>
            <ul className="space-y-1.5 text-[10px] text-gray-500">
              <li className="flex items-start gap-1"><span className="text-[#92400E]">•</span> Use a flat surface and natural lighting.</li>
              <li className="flex items-start gap-1"><span className="text-[#92400E]">•</span> Avoid camera flash or overhead glare.</li>
              <li className="flex items-start gap-1"><span className="text-[#92400E]">•</span> Place the card within the frame guide.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="absolute bottom-24 left-5 right-5 z-20">
        <button
          onClick={onNext}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D97706] py-3.5 text-sm font-bold text-white shadow-md"
        >
          Continue <ArrowRight size={16} />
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

export default IdentityVerificationPage
