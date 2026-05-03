import { useState, useRef } from 'react';
import { PayslipForm } from './components/PayslipForm';
import { PayslipPreview } from './components/PayslipPreview';
import { PayslipData, INITIAL_DATA } from './types';
import * as htmlToImage from 'html-to-image';
import jsPDF from 'jspdf';
import { Eye, Settings, Github, Landmark, RefreshCw, FileDown, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [data, setData] = useState<PayslipData>(INITIAL_DATA);
  const [isExporting, setIsExporting] = useState(false);
  const [zoom, setZoom] = useState(0.7); // 70% zoom for better view
  const previewRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (isExporting) return;
    setIsExporting(true);
    
    try {
      const element = document.getElementById('payslip-preview');
      if (!element) throw new Error('Preview element not found');

      const dataUrl = await htmlToImage.toPng(element, {
        quality: 1,
        pixelRatio: 4, // 4x for high quality print
        backgroundColor: '#ffffff',
      });

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Payslip_${data.employeeName.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleReset = () => {
    if (confirm('Reset to sample data?')) {
      setData(INITIAL_DATA);
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#f2f2f2] overflow-hidden font-sans text-[#1a1a1a]">
      {/* Sidebar Editor Section */}
      <aside className="w-[350px] bg-white border-r border-[#e5e5e5] flex flex-col z-20 shadow-xl shrink-0">
        <div className="p-6 border-b border-[#f2f2f2] flex justify-between items-center bg-white sticky top-0 z-30">
          <div>
            <h1 className="text-[10px] font-bold uppercase tracking-widest text-[#999]">Document Engine</h1>
            <p className="text-xl font-semibold mt-1 flex items-center gap-2">
              <Landmark className="w-5 h-5 text-indigo-600" />
              Generator
            </p>
          </div>
          <button 
            onClick={handleReset}
            className="p-2 text-[#999] hover:text-[#1a1a1a] transition-colors"
            title="Reset to default"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-white">
          <PayslipForm 
            data={data} 
            onChange={setData} 
            onDownload={handleDownload}
            onReset={handleReset}
          />
        </div>

        <div className="p-6 bg-[#fcfcfc] border-t border-[#e5e5e5] z-30">
          <button 
            onClick={handleDownload}
            disabled={isExporting}
            className="w-full py-4 bg-[#1a1a1a] text-white text-sm font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-black transition-all active:scale-[0.98] shadow-lg shadow-black/10 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <span>Export as PDF</span>
                <FileDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Preview Canvas Section */}
      <main className="flex-1 relative flex flex-col bg-[#d1d1d1] overflow-hidden">
        {/* Toolbar */}
        <div className="bg-white/90 backdrop-blur-md border-b border-gray-300 p-3 flex items-center justify-center gap-6 z-10">
          <div className="flex items-center gap-3">
             <span className="text-[10px] font-bold uppercase text-gray-500">Zoom Scale</span>
             <input 
              type="range" 
              min="0.3" 
              max="1.5" 
              step="0.05" 
              value={zoom} 
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="w-40 accent-black"
             />
             <span className="text-[10px] font-bold w-12 text-center bg-gray-100 py-1 rounded">{Math.round(zoom * 100)}%</span>
          </div>
          <div className="h-4 w-px bg-gray-300"></div>
          <div className="text-[10px] font-bold uppercase text-gray-500 tracking-widest bg-black/5 px-4 py-1.5 rounded-full">
            Print Format: 210mm x 297mm
          </div>
        </div>

        <div className="flex-1 overflow-auto p-12 flex justify-center custom-scrollbar">
          <motion.div 
            style={{ 
              transform: `scale(${zoom})`,
              transformOrigin: 'top center',
              width: '210mm',
              height: `calc(297mm * ${zoom})`
            }}
            className="shrink-0 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative"
          >
            <PayslipPreview data={data} containerRef={previewRef} />
          </motion.div>
        </div>

        {/* Status Indicator */}
        <div className="absolute bottom-6 right-6 bg-[#1a1a1a] text-white px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-4 shadow-2xl z-20">
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
             <span>Engine Ready</span>
          </div>
          <div className="h-3 w-[1px] bg-white/20"></div>
          <div className="text-white/40">V1.2.0 Production</div>
        </div>
      </main>
    </div>
  );
}
