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
          <Radar className="text-white w-6 h-6" strokeWidth={2} />
        </div>
        <div>
          <h1 className="brand-title">التاجر الرقمي</h1>
          <p className="brand-subtitle">مصمم قصص النجاح</p>
        </div>
      </div>

      <div className="header-actions">
        <div className="header-status">
           <span className="status-dot"></span>
           <span>جاهز للتصدير</span>
        </div>

        <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors bg-transparent border-none cursor-pointer rounded-xl hover:bg-gray-100">
            <Share2 size={20} strokeWidth={2} />
        </button>

        <button
          onClick={onExport}
          disabled={isExporting}
          className="export-button"
        >
          {isExporting ? (
            <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></span>
          ) : (
            <Download size={18} strokeWidth={2} className="mr-2" />
          )}
          <span>تصدير الصورة</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
