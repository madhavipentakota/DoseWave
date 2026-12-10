import React, { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { UploadCloud, ScanLine, FileCheck2, Sparkles } from 'lucide-react';

export default function UploadBox({
  mode = 'package',
  onSimulatedScan,
  isScanning = false,
  selectedFileName,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const handleFiles = (files) => {
    if (!files || files.length === 0) return;
    onSimulatedScan(files[0].name);
  };

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`relative overflow-hidden rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
          isDragging
            ? 'border-[#13A89E] bg-[#E7F7F4]/70'
            : 'border-[#CBD8E1] bg-[#F5F8FA]/80 hover:border-[#13A89E]'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*,.pdf"
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
          aria-label={mode === 'prescription' ? 'Upload prescription file' : 'Upload medicine package photo'}
        />

        {isScanning && (
          <div className="absolute inset-0 bg-[#142D4E]/88 backdrop-blur-[1px] z-10 flex flex-col items-center justify-center p-6 text-white">
            <div className="relative w-56 h-36 rounded-xl border border-[#13A89E]/50 bg-[#203F61]/60 overflow-hidden flex items-center justify-center mb-4">
              <div className="text-left px-4 space-y-1.5 opacity-80">
                <div className="h-2.5 w-32 bg-white/30 rounded" />
                <div className="h-2 w-24 bg-[#13A89E]/60 rounded" />
                <div className="h-2 w-36 bg-white/20 rounded" />
                <div className="h-2 w-20 bg-white/25 rounded" />
              </div>
              {!shouldReduceMotion ? (
                <motion.div
                  className="absolute left-0 right-0 h-0.5 bg-[#13A89E] shadow-[0_0_12px_2px_#13A89E]"
                  animate={{ top: ['10%', '88%', '10%'] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              ) : (
                <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-[#13A89E]" />
              )}
            </div>
            <p className="text-sm font-semibold flex items-center gap-2">
              <ScanLine className="w-4 h-4 text-[#13A89E]" />
              Simulating label & prescription extraction...
            </p>
            <p className="text-xs text-white/70 mt-1">
              Frontend prototype demo — no live OCR or clinical database call
            </p>
          </div>
        )}

        <div className="mx-auto h-12 w-12 rounded-2xl bg-[#E7F7F4] text-[#087F78] flex items-center justify-center mb-3">
          {selectedFileName ? (
            <FileCheck2 className="w-6 h-6" aria-hidden="true" />
          ) : (
            <UploadCloud className="w-6 h-6" aria-hidden="true" />
          )}
        </div>

        <h4 className="text-sm font-bold text-[#142D4E]">
          {mode === 'prescription'
            ? 'Drag & drop prescription image or PDF'
            : 'Drag & drop medicine package or blister pack photo'}
        </h4>
        <p className="text-xs text-[#718096] mt-1 max-w-md mx-auto">
          {selectedFileName
            ? `Selected sample file: ${selectedFileName}`
            : 'Supports PNG, JPG, or PDF. Or run a one-click simulated extraction preview below.'}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="px-4 py-2 rounded-xl bg-white border border-[#E5EDF1] text-[#142D4E] text-xs font-semibold hover:bg-[#F5F8FA] transition-colors"
          >
            Choose File
          </button>
          <button
            type="button"
            onClick={() =>
              onSimulatedScan(
                mode === 'prescription' ? 'sample_prescription_rx.pdf' : 'sample_package_pack.jpg'
              )
            }
            className="px-4 py-2 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {mode === 'prescription'
                ? 'Simulate Prescription Scan'
                : 'Simulate Package Scan'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
