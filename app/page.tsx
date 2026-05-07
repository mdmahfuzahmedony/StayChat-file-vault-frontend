"use client";
import React, { useState, useEffect } from 'react';
import { Upload, Trash2, File as FileIcon, RefreshCw } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

// নতুন কম্পোনেন্ট ইম্পোর্ট
import { FilePreview } from '@/components/FilePreview';
import { UploadProgress } from '@/components/UploadProgress';

interface VaultFile {
  id: string;
  name: string;
  size: number;
  type: string;
  sha256: string;
  occurrenceCount: number;
  uploadDate: string;
  preview?: string;
}

export default function FileVault() {
  const [files, setFiles] = useState<VaultFile[]>([]);
  const [totalSize, setTotalSize] = useState<number>(0);
  const [uploading, setUploading] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);
  
  // Advanced Feature States
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    const savedFiles = localStorage.getItem('vault_files');
    if (savedFiles) {
      const parsed = JSON.parse(savedFiles);
      setFiles(parsed);
      calculateTotalSize(parsed);
    }
  }, []);

  const calculateTotalSize = (allFiles: VaultFile[]) => {
    const size = allFiles.reduce((acc, file) => acc + file.size, 0);
    setTotalSize(size);
  };

  const generateHash = async (file: File): Promise<string> => {
    const arrayBuffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
    return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // প্রিভিউ দেখানো (যদি ইমেজ হয়)
    if (file.type.startsWith('image/')) {
      setPreviewUrl(URL.createObjectURL(file));
    }

    setUploading(true);
    setUploadProgress(0);

    // প্রোগ্রেস বার এনিমেশন সিমুলেশন
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 95) { clearInterval(interval); return 95; }
        return prev + 5;
      });
    }, 50);

    const hash = await generateHash(file);
    clearInterval(interval);
    setUploadProgress(100);

    setTimeout(() => {
      const existingFiles = [...files];
      const duplicateIndex = existingFiles.findIndex(f => f.sha256 === hash);

      if (duplicateIndex !== -1) {
        existingFiles[duplicateIndex].occurrenceCount += 1;
        toast.success("Duplicate Found! Count updated.");
      } else {
        const newFile: VaultFile = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: file.size,
          type: file.type,
          sha256: hash,
          occurrenceCount: 1,
          uploadDate: new Date().toISOString(),
          preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined
        };
        existingFiles.push(newFile);
        toast.success("New file stored in vault!");
      }

      setFiles(existingFiles);
      calculateTotalSize(existingFiles);
      localStorage.setItem('vault_files', JSON.stringify(existingFiles));
      
      setUploading(false);
      setPreviewUrl(null);
      setUploadProgress(0);
      e.target.value = ""; 
    }, 500);
  };

  const handleDelete = (id: string) => {
    let updatedFiles = [...files];
    const index = updatedFiles.findIndex(f => f.id === id);
    if (index !== -1) {
      if (updatedFiles[index].occurrenceCount > 1) {
        updatedFiles[index].occurrenceCount -= 1;
        toast.success("Count decreased");
      } else {
        updatedFiles = updatedFiles.filter(f => f.id !== id);
        toast.success("Removed from vault");
      }
    }
    setFiles(updatedFiles);
    calculateTotalSize(updatedFiles);
    localStorage.setItem('vault_files', JSON.stringify(updatedFiles));
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Toaster position="top-center" />

      <main className="flex-grow p-6 md:p-12 max-w-4xl mx-auto w-full">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight">File Vault <span className="text-blue-600">v2.0</span></h1>
            <p className="text-slate-400 text-sm font-medium">LocalStorage Powered Deduplication</p>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl border border-slate-200 shadow-sm text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Occupied Storage</p>
            <p className="text-xl font-mono font-bold text-blue-600">{formatSize(totalSize)}</p>
          </div>
        </div>

        <section className="bg-white p-10 rounded-3xl shadow-sm border-2 border-dashed border-slate-200 mb-12 text-center hover:border-blue-400 transition-all group">
          <input type="file" id="vault-upload" className="hidden" onChange={handleUpload} disabled={uploading} />
          <label htmlFor="vault-upload" className="cursor-pointer flex flex-col items-center justify-center">
            
            {/* ১ নম্বর কম্পোনেন্ট: ইমেজ প্রিভিউ */}
            <FilePreview url={previewUrl} onClear={() => setPreviewUrl(null)} />

            {!previewUrl && (
              <div className="bg-blue-600 text-white p-4 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                {uploading ? <RefreshCw className="animate-spin w-6 h-6" /> : <Upload className="w-6 h-6" />}
              </div>
            )}
            
            <p className="text-lg font-bold text-slate-700">{uploading ? "Hashing File..." : "Click to upload your file"}</p>
            <p className="text-slate-400 text-sm mt-2">Identical files will not increase storage size</p>

            {/* ২ নম্বর কম্পোনেন্ট: প্রোগ্রেস বার */}
            <UploadProgress progress={uploadProgress} isUploading={uploading} />
          </label>
        </section>

        <div className="space-y-4">
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Vault Inventory</h2>
          {files.map((file) => (
            <div key={file.sha256} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="bg-slate-50 p-3 rounded-xl">
                  {file.preview ? <img src={file.preview} className="w-8 h-8 rounded object-cover shadow-sm" /> : <FileIcon className="text-slate-400" />}
                </div>
                <div>
                  <h3 className="font-bold text-slate-700 text-sm">{file.name}</h3>
                  <div className="flex gap-2 mt-1">
                    <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-0.5 rounded uppercase">{formatSize(file.size)}</span>
                    <span className="text-[10px] font-bold bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded uppercase">{file.occurrenceCount} uploads</span>
                  </div>
                </div>
              </div>
              <button onClick={() => handleDelete(file.id)} className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                <Trash2 size={20} />
              </button>
            </div>
          ))}
          {files.length === 0 && !uploading && (
            <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200 text-slate-400 font-bold uppercase text-xs tracking-widest">
              Vault is empty
            </div>
          )}
        </div>
      </main>
    </div>
  );
}