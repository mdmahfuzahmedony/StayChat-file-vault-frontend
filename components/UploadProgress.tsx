"use client";

interface UploadProgressProps {
  progress: number;
  isUploading: boolean;
}

export const UploadProgress = ({ progress, isUploading }: UploadProgressProps) => {
  if (!isUploading) return null;

  return (
    <div className="w-full max-w-xs mt-6 space-y-2 animate-in slide-in-from-bottom-2 duration-300">
      <div className="flex justify-between text-[10px] font-bold text-blue-600 uppercase tracking-widest">
        <span>Uploading...</span>
        <span>{progress}%</span>
      </div>
      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200">
        <div 
          className="bg-blue-600 h-full transition-all duration-300 ease-out shadow-[0_0_8px_rgba(37,99,235,0.5)]" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};