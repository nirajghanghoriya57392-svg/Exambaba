import { AlertTriangle, ShieldCheck, Link as LinkIcon, Building } from 'lucide-react';

export default function DisclaimerPage() {
  return (
    <div className="pt-24 px-6 max-w-4xl mx-auto pb-16 text-slate-700">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-navy mb-4">Disclaimer</h1>
        <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Important Notice to All Users</p>
      </div>

      <div className="bg-[#f8fafc] border-l-4 border-l-red-500 p-6 md:p-8 rounded-r-2xl mb-12 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-8 h-8 text-red-500" />
          <h2 className="text-xl font-bold text-navy">Non-Government Affiliation</h2>
        </div>
        <p className="text-lg leading-relaxed text-slate-700 font-medium">
          <strong>EXAMSBABA.COM is NOT an official government website, nor is it associated, affiliated, authorized, or endorsed by any government entity or organization.</strong> We are an independent educational platform operating globally to provide structured information regarding public sector employment and exam preparation strategies.
        </p>
      </div>

      <div className="space-y-8">
        <div className="flex gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-navy mb-2">Educational Purposes Only</h3>
            <p className="text-slate-600 leading-relaxed">
              All information, study material, vacancy details, exam pattern analysis, and tracking tools available on EXAMSBABA.COM are presented solely for educational and informational purposes. Our team actively extracts public data and simplifies it. Although we strive for complete accuracy, we cannot guarantee it due to fast-changing official announcements.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-12 h-12 bg-saffron/10 rounded-xl flex items-center justify-center shrink-0">
            <Building className="w-6 h-6 text-saffron" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-navy mb-2">No Responsibility for Recruitment</h3>
            <p className="text-slate-600 leading-relaxed">
              EXAMSBABA.COM does not conduct recruitments, issue admit cards, or declare results. We only act as a centralized intelligence layer that aggregates public updates. Users are strictly advised to visit the official department websites (often ending in <i>.gov.in</i> or <i>.nic.in</i>) to verify the authenticity of any recruitment drive before submitting financial or personal data.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0">
            <LinkIcon className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-navy mb-2">External Links & AdSense</h3>
            <p className="text-slate-600 leading-relaxed">
              Through this website, you can link to other websites which are not under the control of EXAMSBABA.COM. We have no control over the nature, content, and availability of those sites. The inclusion of any links does not necessarily imply a recommendation or endorse the views expressed within them. Some advertisements presented by Google AdSense and third-party vendors may also place cookies on your browser.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
