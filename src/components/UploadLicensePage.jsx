import { ArrowLeft, Camera, Image as ImageIcon, Lightbulb, ClipboardList, GraduationCap, HeadphonesIcon, UploadCloud } from 'lucide-react'

function UploadLicensePage({ onNext }) {
  return (
    <div className="relative flex h-full min-h-[640px] flex-col overflow-y-auto bg-[#F3F4F6] px-5 pt-5 pb-48 md:min-h-[620px]">
      <header className="mb-6 flex items-center justify-between">
        <button className="text-gray-600"><ArrowLeft size={20} /></button>
        <p className="text-sm font-bold text-gray-800">QuickBike Driver</p>
        <div className="flex font-bold text-[#FF8C00]">ÜB</div>
      </header>

      <div className="mb-6">
        <p className="mb-1 text-[10px] font-bold text-[#E87A00]">STEP 1 OF 4</p>
        <h1 className="mb-4 text-2xl font-extrabold leading-tight text-[#111827]">
          Upload Driving<br />License
        </h1>
        <div className="flex gap-1 mb-4">
          <div className="h-1 w-8 rounded-full bg-[#E87A00]"></div>
          <div className="h-1 w-6 rounded-full bg-gray-200"></div>
          <div className="h-1 w-6 rounded-full bg-gray-200"></div>
          <div className="h-1 w-6 rounded-full bg-gray-200"></div>
        </div>
        <p className="text-xs text-gray-600">Please upload a clear photo of your valid DL (Front & Back)</p>
      </div>

      <div className="mb-4 flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white p-6 shadow-sm">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF7ED]">
          <Camera size={24} className="text-[#92400E]" />
        </div>
        <h3 className="mb-1 text-sm font-bold text-gray-800">Front Side</h3>
        <p className="mb-4 text-center text-[10px] text-gray-400">Ensure the photo is readable and not blurred</p>
        <button className="flex items-center gap-1 text-[10px] font-bold text-[#92400E]">
          <UploadCloud size={12} /> TAP TO UPLOAD
        </button>
      </div>

      <div className="mb-6 flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white p-6 shadow-sm">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F3F4F6]">
          <ImageIcon size={24} className="text-[#92400E]" />
        </div>
        <h3 className="mb-1 text-sm font-bold text-gray-800">Back Side</h3>
        <p className="mb-4 text-center text-[10px] text-gray-400">Make sure the expiry date is clearly visible</p>
        <button className="flex items-center gap-1 text-[10px] font-bold text-[#92400E]">
          <UploadCloud size={12} /> TAP TO UPLOAD
        </button>
      </div>

      <div className="mb-8 rounded-3xl bg-gray-100 p-4">
        <div className="flex gap-2">
          <Lightbulb className="text-[#FF8C00] flex-shrink-0" size={16} />
          <div>
            <h4 className="mb-2 text-[11px] font-bold text-gray-800">Quick Guidelines</h4>
            <ul className="space-y-1 text-[10px] text-gray-500">
              <li className="flex gap-1"><span className="text-[#92400E]">•</span> Avoid glares from camera flash</li>
              <li className="flex gap-1"><span className="text-[#92400E]">•</span> Place ID on a flat, neutral surface</li>
              <li className="flex gap-1"><span className="text-[#92400E]">•</span> Capture all four corners of the document</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="absolute bottom-24 left-5 right-5 z-20">
        <button
          onClick={onNext}
          className="w-full rounded-full bg-[#D1D5DB] py-3.5 text-sm font-bold text-white shadow-sm"
        >
          Continue &gt;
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

export default UploadLicensePage
