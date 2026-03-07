import React from 'react';
import { Download, Radar, Share2 } from 'lucide-react';

interface NavbarProps {
  onExport: () => void;
  isExporting: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ onExport, isExporting }) => {
  return (
    <header className="navbar-header">
      <div className="brand-section">
        <div className="brand-icon-box">
          <Radar className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="brand-title">رادار المستثمر</h1>
          <p className="brand-subtitle">مصمم قصص النجاح</p>
        </div>
      </div>

      <div className="header-actions">
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
           <span className={`w-2 h-2 rounded-full bg-green-500 ${!isExporting ? 'animate-pulse' : ''}`}></span>
           <span className="text-xs text-brand-muted">رؤية 2030</span>
        </div>
        
        <button className="p-2 text-brand-muted hover:text-white transition-colors bg-transparent border-none cursor-pointer">
            <Share2 size={20} />
        </button>

        <button
          onClick={onExport}
          disabled={isExporting}
          className="export-button"
        >
          {isExporting ? (
            <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></span>
          ) : (
            <Download size={18} className="mr-2" />
          )}
          <span>تصدير الصورة</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;