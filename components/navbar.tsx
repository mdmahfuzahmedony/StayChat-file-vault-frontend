import { HardDrive } from "lucide-react";

const Navbar = () => (
  <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 py-4 px-6 sticky top-0 z-50 shadow-sm">
    <div className="max-w-6xl mx-auto flex justify-between items-center">
      <div className="flex items-center gap-2 group cursor-pointer">
        <div className="bg-blue-600 p-1.5 rounded-xl text-white group-hover:rotate-12 transition-transform">
          <HardDrive size={22} />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-800">
          Vault<span className="text-blue-600">Flow</span>
        </span>
      </div>
      <div className="flex gap-5 items-center">
        <a href="https://github.com/mdmahfuzahmedony" target="_blank" className="text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors">GitHub</a>
        <a 
          href="https://mahfuzahmedony.vercel.app/" 
          target="_blank" 
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all"
        >
          My Portfolio
        </a>
      </div>
    </div>
  </nav>
);

export default Navbar