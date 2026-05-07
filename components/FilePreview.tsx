"use client";
import { ImageIcon, X } from "lucide-react";

interface FilePreviewProps {
  url: string | null;
  onClear: () => void;
}

export const FilePreview = ({ url, onClear }: FilePreviewProps) => {
  if (!url) return null;

  return (
    <div className="relative w-32 h-32 mb-4 group animate-in fade-in zoom-in duration-300">
      <img src={url} alt="Preview" className="w-full h-full object-cover rounded-2xl border-4 border-white shadow-xl" />
      <button 
        onClick={(e) => { e.preventDefault(); onClear(); }}
        className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <X size={14} />
      </button>
    </div>
  );
};