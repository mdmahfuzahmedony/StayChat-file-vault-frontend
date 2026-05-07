import { ExternalLink } from 'lucide-react';

const Footer = () => (
  <footer className="bg-white border-t border-slate-200 py-12 mt-auto">
    <div className="max-w-6xl mx-auto px-6 text-center">
      <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Assessment Task — Round 1 & 2</p>
      <h3 className="text-slate-600 font-semibold mb-6">StayChat AI Technical Challenge</h3>
      
      <div className="flex flex-col items-center gap-4">
        <p className="text-sm text-slate-500 font-medium">
          Developed with 💻 by <span className="text-blue-600 font-bold">Mahfuz Ahmed</span>
        </p>

        {/* তোমার পোর্টফোলিও লিঙ্ক এখানে */}
        <a 
          href="https://mahfuzahmedony.vercel.app/" 
          target="_blank" 
          className="flex items-center gap-2 text-xs font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"
        >
          View My Full Portfolio <ExternalLink size={14} />
        </a>
        
        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-full border border-slate-100 mt-2">
          <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Backend Status: Connected</span>
        </div>
      </div>
      
      <p className="mt-8 text-[10px] text-slate-300">© 2024 All Rights Reserved</p>
    </div>
  </footer>
);

export default Footer;