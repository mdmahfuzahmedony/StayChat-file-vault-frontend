"use client";
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Upload, Trash2, File as FileIcon, HardDrive, RefreshCw, Layers } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

// ১. TypeScript এর জন্য ফাইলের ধরণ ঠিক করা
interface VaultFile {
  _id: string;
  name: string;
  size: number;
  type: string;
  sha256: string;
  occurrenceCount: number;
  uploadDate: string;
}

// ২. তোমার ব্যাকএন্ড এপিআই ইউআরএল
const API_URL = "https://stat-chat-file-vault-backend-m7tk.vercel.app/files";

export default function FileVault() {
  const [files, setFiles] = useState<VaultFile[]>([]);
  const [totalSize, setTotalSize] = useState<number>(0);
  const [uploading, setUploading] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  // ৩. ফাইলের লিস্ট ডাটাবেজ থেকে আনার ফাংশন
  const fetchFiles = useCallback(async () => {
    try {
      const res = await axios.get(API_URL);
      setFiles(res.data.files || []);
      setTotalSize(res.data.totalOccupiedSize || 0);
    } catch (err) {
      console.error("Fetch Error:", err);
      // শুরুতে এরর না দেখানোর জন্য টোস্ট অফ রাখলাম, তবে কনসোলে দেখা যাবে
    }
  }, []);

  // ৪. পেজ লোড হওয়ার পর ডাটা আনা (Hydration Guard সহ)
  useEffect(() => {
    setMounted(true);
    fetchFiles();
  }, [fetchFiles]);

  // ৫. নতুন ফাইল আপলোড করার লজিক
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("🔘 Upload button clicked!"); 
    const file = e.target.files?.[0];
    if (!file) return;
    
    const formData = new FormData();
    formData.append('file', file);
    setUploading(true);

    try {
      const res = await axios.post(API_URL, formData);
      if (res.status === 200) {
        toast.success("Duplicate! Count updated.");
      } else {
        toast.success("New file stored in vault!");
      }
      fetchFiles(); // আপলোড শেষে লিস্ট আপডেট করো
    } catch (err) {
      toast.error("Upload failed. Check server connection.");
    } finally {
      setUploading(false);
      e.target.value = ""; // ইনপুট ক্লিয়ার করো
    }
  };

  // ৬. ফাইল ডিলিট করার লজিক
  const handleDelete = async (id: string) => {
    try {
      const res = await axios.delete(`${API_URL}/${id}`);
      toast.success(res.data.message);
      fetchFiles(); // ডিলিট শেষে লিস্ট আপডেট করো
    } catch (err) {
      toast.error("Delete operation failed");
    }
  };

  // ৭. ফাইলের সাইজ সুন্দর করে দেখানোর ফাংশন (MB/KB)
  const formatSize = (bytes: number) => {
    if (!bytes || bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Hydration এরর থেকে বাঁচার জন্য এটি জরুরি
  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans text-slate-900">
      <Toaster position="top-center" />
      
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 flex items-center gap-3">
              <HardDrive className="text-blue-600 w-8 h-8" /> File Vault <span className="text-blue-600">v2.0</span>
            </h1>
            <p className="text-slate-500 mt-1">Smart SHA-256 Deduplication Storage System</p>
          </div>
          <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="bg-blue-50 p-2 rounded-lg"><Layers className="text-blue-600 w-5 h-5" /></div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Occupied Storage</p>
              <p className="text-xl font-mono font-bold text-slate-700">{formatSize(totalSize)}</p>
            </div>
          </div>
        </header>

        {/* Upload Zone */}
        <section className="bg-white p-10 rounded-3xl shadow-sm border-2 border-dashed border-slate-200 mb-10 transition-all hover:border-blue-400 group">
          <input type="file" id="vault-upload" className="hidden" onChange={handleUpload} />
          <label htmlFor="vault-upload" className="cursor-pointer flex flex-col items-center justify-center text-center">
            <div className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg shadow-blue-200 mb-4 group-hover:scale-110 transition-transform">
              {uploading ? <RefreshCw className="animate-spin w-6 h-6" /> : <Upload className="w-6 h-6" />}
            </div>
            <p className="text-lg font-semibold text-slate-700">
              {uploading ? "Analyzing & Hashing..." : "Click to upload your file"}
            </p>
            <p className="text-slate-400 text-sm mt-2 font-medium italic">Identification by SHA-256 Hash</p>
          </label>
        </section>

        {/* File Inventory List */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-1">Vault Inventory</h2>
          {files.map((file) => (
            <div key={file._id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 overflow-hidden">
                <div className="bg-slate-100 p-3 rounded-xl text-slate-500 flex-shrink-0">
                  <FileIcon className="w-6 h-6" />
                </div>
                <div className="overflow-hidden">
                  <h3 className="font-bold text-slate-700 truncate">{file.name}</h3>
                  <div className="flex flex-wrap gap-2 mt-1">
                    <span className="text-[10px] font-mono bg-slate-100 text-slate-500 px-2 py-0.5 rounded uppercase">
                      SHA: {file.sha256.substring(0, 10)}...
                    </span>
                    <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-0.5 rounded">
                      {formatSize(file.size)}
                    </span>
                    <span className="text-[10px] font-bold bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded flex items-center gap-1">
                      {file.occurrenceCount} uploads
                    </span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => handleDelete(file._id)}
                className="ml-4 p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                title="Graduated Delete"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}

          {files.length === 0 && !uploading && (
            <div className="text-center py-20 bg-slate-100/50 rounded-3xl border border-dashed border-slate-200 text-slate-400">
              Vault is currently empty.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}