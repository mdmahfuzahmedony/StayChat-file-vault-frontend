import { HardDrive, Github } from "lucide-react"; // এখানে Github যোগ করা হয়েছে

const Navbar = () => (
  <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 py-3 md:py-4 px-4 md:px-6 sticky top-0 z-50 shadow-sm">
    <div className="max-w-6xl mx-auto flex justify-between items-center">
      
      {/* Logo Area */}
      <div className="flex items-center gap-2 group cursor-pointer">
        <div className="bg-blue-600 p-1.5 rounded-lg md:rounded-xl text-white group-hover:rotate-12 transition-transform">
          <HardDrive size={18} className="md:w-[22px] md:h-[22px]" />
        </div>
        <span className="text-lg md:text-xl font-bold tracking-tight text-slate-800">
          Vault<span className="text-blue-600">Flow</span>
        </span>
      </div>

      {/* Action Links */}
      <div className="flex gap-3 md:gap-5 items-center">
    
        {/* Portfolio Button */}
        <a 
          href="https://mahfuzahmedony.vercel.app/" 
          target="_blank" 
          rel="noreferrer"
          className="bg-blue-600 text-white px-4 py-2 md:px-5 md:py-2.5 rounded-lg md:rounded-xl text-[11px] md:text-sm font-bold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all whitespace-nowrap"
        >
          Portfolio
        </a>
      </div>

    </div>
  </nav>
);

export default Navbar;