import React from 'react';
import { SlideData, DesignSettings, Tab } from '../types';
import { handleImageUpload } from '../utils';
import { 
  LayoutTemplate, 
  Palette, 
  Code, 
  Upload, 
  Image as ImageIcon,
  BarChart3,
  Check,
  XCircle,
  Hash
} from 'lucide-react';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  slide: SlideData;
  updateSlide: (data: Partial<SlideData>) => void;
  design: DesignSettings;
  updateDesign: (data: Partial<DesignSettings>) => void;
}

// Pre-defined Professional Themes
const THEMES = [
  {
    id: 'nature',
    name: 'طبيعة (زمردي)',
    colors: {
      themeColor: '#10b981',      // Emerald 500
      secondaryColor: '#064e3b',  // Emerald 900
      accentColor: '#34d399',     // Emerald 400
      backgroundColor: '#022c22', // Emerald 950
      textColor: '#ecfdf5',
    }
  },
  {
    id: 'royal',
    name: 'رسمي (نيلي)',
    colors: {
      themeColor: '#3b82f6',      // Blue 500
      secondaryColor: '#1e3a8a',  // Blue 900
      accentColor: '#60a5fa',     // Blue 400
      backgroundColor: '#172554', // Blue 950
      textColor: '#eff6ff',
    }
  },
  {
    id: 'night',
    name: 'ليلي (داكن)',
    colors: {
      themeColor: '#6366f1',      // Indigo 500
      secondaryColor: '#4338ca',  // Indigo 700
      accentColor: '#facc15',     // Yellow 400 (Star)
      backgroundColor: '#1e293b', // Slate 800
      textColor: '#f8fafc',
    }
  },
  {
    id: 'vibrant',
    name: 'حيوي (وردي)',
    colors: {
      themeColor: '#ec4899',      // Pink 500
      secondaryColor: '#831843',  // Pink 900
      accentColor: '#f472b6',     // Pink 400
      backgroundColor: '#500724', // Pink 950
      textColor: '#fdf2f8',
    }
  },
  {
    id: 'luxury',
    name: 'فاخر (ذهبي)',
    colors: {
      themeColor: '#d97706',      // Amber 600
      secondaryColor: '#78350f',  // Amber 900
      accentColor: '#fbbf24',     // Amber 400
      backgroundColor: '#451a03', // Amber 950
      textColor: '#fffbeb',
    }
  }
];

const PRESET_LOGOS = [
  { id: 'logo-1', url: '/logooo/logo-1.png' },
  { id: 'logo-2', url: '/logooo/logo-2.png' },
  { id: 'logo-3', url: '/logooo/logo-3.png' },
  { id: 'logo-4', url: '/logooo/logo-4.png' },
];

const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  slide,
  updateSlide,
  design,
  updateDesign
}) => {
  
  const tabs = [
    { id: Tab.CONTENT, icon: LayoutTemplate, label: 'المحتوى' },
    { id: Tab.DESIGN, icon: Palette, label: 'التصميم' },
    { id: Tab.CSS, icon: Code, label: 'CSS' },
  ];

  const handleThemeApply = (theme: typeof THEMES[0]) => {
    updateDesign({
        themeColor: theme.colors.themeColor,
        secondaryColor: theme.colors.secondaryColor,
        accentColor: theme.colors.accentColor,
        backgroundColor: theme.colors.backgroundColor,
        textColor: theme.colors.textColor,
    });
  };

  const ColorPicker = ({ label, value, onChange }: { label: string, value: string, onChange: (val: string) => void }) => (
    <div className="color-field">
        <span className="color-label">{label}</span>
        <div className="color-input-wrapper">
            <span className="color-hex">{value}</span>
            <div className="color-swatch-btn">
                <input 
                    type="color" 
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="color-picker-native"
                />
            </div>
        </div>
    </div>
  );

  return (
    <div className="sidebar-panel">
      {/* Tab Navigation */}
      <div className="sidebar-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`sidebar-tab-trigger ${activeTab === tab.id ? 'active' : ''}`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="sidebar-scroll-area custom-scrollbar">
        
        {activeTab === Tab.CONTENT && (
          <div className="editor-form">
            <div className="section-container">
              <label className="section-title">العناوين</label>
              <div className="input-stack">
                <input
                  type="text"
                  value={slide.title}
                  onChange={(e) => updateSlide({ title: e.target.value })}
                  placeholder="العنوان الرئيسي"
                  className="input-text"
                />
                <input
                  type="text"
                  value={slide.subtitle}
                  onChange={(e) => updateSlide({ subtitle: e.target.value })}
                  placeholder="العنوان الفرعي"
                  className="input-text"
                />
              </div>
            </div>

            <div className="section-container">
              <label className="section-title">القصة (المحتوى)</label>
              <textarea
                value={slide.content}
                onChange={(e) => updateSlide({ content: e.target.value })}
                placeholder="اكتب ملخص قصة النجاح هنا..."
                rows={5}
                className="input-textarea"
              />
            </div>

            <div className="section-container">
               <label className="section-title">مؤشرات الأداء</label>
               <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={slide.metricLabel}
                    onChange={(e) => updateSlide({ metricLabel: e.target.value })}
                    placeholder="اسم المؤشر (نمو)"
                    className="input-text"
                  />
                  <input
                    type="text"
                    value={slide.metricValue}
                    onChange={(e) => updateSlide({ metricValue: e.target.value })}
                    placeholder="القيمة (+150%)"
                    className="input-text"
                  />
               </div>
            </div>

            <div className="section-container">
              <label className="section-title">صورة مميزة</label>
              <div className="relative group">
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={(e) => handleImageUpload(e, (url) => updateSlide({ imageUrl: url }))}
                  className="hidden" 
                  id="slide-image-upload" 
                />
                <label 
                  htmlFor="slide-image-upload"
                  className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/10 rounded-xl cursor-pointer hover:border-brand-accent/50 hover:bg-white/5 transition-all"
                >
                  {slide.imageUrl ? (
                    <img src={slide.imageUrl} alt="Preview" className="w-full h-full object-cover rounded-xl opacity-60 group-hover:opacity-40" />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-brand-muted">
                        <ImageIcon size={24} />
                        <span className="text-xs">اضغط لرفع صورة</span>
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
                      <Upload size={20} className="text-white" />
                  </div>
                </label>
                {slide.imageUrl && (
                    <button 
                        onClick={() => updateSlide({ imageUrl: undefined })}
                        className="absolute top-2 right-2 bg-red-500/80 p-1 rounded-md text-white hover:bg-red-600 text-xs border-none cursor-pointer"
                    >
                        إزالة
                    </button>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === Tab.DESIGN && (
          <div className="editor-form">
            
            {/* Theme Templates */}
            <div className="section-container">
                <div className="flex items-center gap-2 mb-3">
                    <Palette size={14} className="text-brand-accent" />
                    <label className="section-title mb-0">قوالب الألوان</label>
                </div>
                <div className="theme-grid">
                    {THEMES.map((theme) => {
                        const isActive = design.backgroundColor === theme.colors.backgroundColor && design.themeColor === theme.colors.themeColor;
                        return (
                            <button
                                key={theme.id}
                                onClick={() => handleThemeApply(theme)}
                                className={`theme-card ${isActive ? 'active' : ''}`}
                            >
                                <div 
                                    className="theme-cicle" 
                                    style={{ backgroundColor: theme.colors.themeColor }} 
                                />
                                <span className={`theme-name ${isActive ? 'text-white' : 'text-gray-400'}`}>
                                    {theme.name}
                                </span>
                                {isActive && (
                                    <div className="absolute top-2 left-2 text-brand-accent">
                                        <Check size={12} />
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
            
            <div className="w-full h-px bg-white/10" />

            {/* Granular Color Customization */}
            <div className="section-container">
              <label className="section-title">تخصيص الألوان</label>
              <div className="input-stack">
                 <ColorPicker 
                    label="اللون الأساسي" 
                    value={design.themeColor} 
                    onChange={(c) => updateDesign({ themeColor: c })} 
                 />
                 <ColorPicker 
                    label="اللون الثانوي" 
                    value={design.secondaryColor} 
                    onChange={(c) => updateDesign({ secondaryColor: c })} 
                 />
                 <ColorPicker 
                    label="لون النجوم" 
                    value={design.accentColor} 
                    onChange={(c) => updateDesign({ accentColor: c })} 
                 />
                 <ColorPicker 
                    label="لون الخلفية" 
                    value={design.backgroundColor} 
                    onChange={(c) => updateDesign({ backgroundColor: c })} 
                 />
                 <ColorPicker 
                    label="لون النص" 
                    value={design.textColor} 
                    onChange={(c) => updateDesign({ textColor: c })} 
                 />
              </div>
            </div>

            <div className="w-full h-px bg-white/10" />

            <div className="section-container">
              <label className="section-title">العناصر المرئية</label>
              <div className="input-stack">
                 <label className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                    <input 
                        type="checkbox" 
                        checked={design.showChart}
                        onChange={(e) => updateDesign({ showChart: e.target.checked })}
                        className="rounded border-gray-600 text-brand-accent focus:ring-brand-accent bg-transparent"
                    />
                    <span className="text-sm text-gray-300 flex items-center gap-2">
                        <BarChart3 size={16} />
                        إظهار الرسم البياني
                    </span>
                 </label>
                 <label className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                    <input 
                        type="checkbox" 
                        checked={design.showImage}
                        onChange={(e) => updateDesign({ showImage: e.target.checked })}
                        className="rounded border-gray-600 text-brand-accent focus:ring-brand-accent bg-transparent"
                    />
                    <span className="text-sm text-gray-300 flex items-center gap-2">
                        <ImageIcon size={16} />
                        إظهار الصورة
                    </span>
                 </label>
              </div>
            </div>

            <div className="section-container">
                <label className="section-title">اختيار الشعار (Logo)</label>
                <div className="logo-selector-grid mb-3">
                    {PRESET_LOGOS.map((logo) => (
                        <button
                            key={logo.id}
                            onClick={() => updateDesign({ logoUrl: logo.url })}
                            className={`logo-option-btn ${design.logoUrl === logo.url ? 'active' : ''}`}
                        >
                            <img src={logo.url} alt={logo.id} className="w-full h-full object-contain p-1" />
                            {design.logoUrl === logo.url && (
                                <div className="absolute top-1 right-1 text-brand-accent bg-black/40 rounded-full">
                                    <Check size={10} />
                                </div>
                            )}
                        </button>
                    ))}
                    <button
                        onClick={() => updateDesign({ logoUrl: undefined })}
                        className={`logo-option-btn logo-remove-btn ${!design.logoUrl ? 'active' : ''}`}
                        title="إزالة الشعار"
                    >
                        <XCircle className="logo-remove-icon" />
                        <span className="text-[8px] opacity-50">بدون</span>
                    </button>
                </div>
                
                <div className="w-full h-px bg-white/5 mb-3" />
                
                <div className="flex items-center gap-3">
                    <div className="logo-selected-preview">
                        {design.logoUrl ? (
                            <img src={design.logoUrl} alt="Selected Logo" className="w-full h-full object-contain" />
                        ) : (
                            <Hash size={16} className="text-gray-700" />
                        )}
                    </div>
                    <label className="flex-1 cursor-pointer">
                        <input 
                            type="file" 
                            accept="image/*" 
                            onChange={(e) => handleImageUpload(e, (url) => updateDesign({ logoUrl: url }))}
                            className="hidden" 
                        />
                        <div className="custom-logo-upload-btn">
                            أو رفع شعار مخصص
                        </div>
                    </label>
                </div>
            </div>
          </div>
        )}

        {activeTab === Tab.CSS && (
          <div className="space-y-4 h-full flex flex-col">
            <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-lg">
                <p className="text-xs text-blue-200">
                    يمكنك كتابة أكواد CSS هنا لتخصيص الشريحة بشكل متقدم. استخدم الكلاسات الخاصة بـ Tailwind أو CSS قياسي.
                    <br/>
                    مثال: <code>.slide-title {'{ color: yellow; }'}</code>
                </p>
            </div>
            <textarea
              value={design.customCss}
              onChange={(e) => updateDesign({ customCss: e.target.value })}
              placeholder="/* Add custom CSS here */"
              className="flex-1 w-full bg-[#1e1e1e] border border-white/10 rounded-lg p-4 text-xs font-mono text-gray-300 focus:border-brand-accent focus:outline-none resize-none leading-relaxed"
              spellCheck={false}
            />
          </div>
        )}

      </div>
    </div>
  );
};

export default Sidebar;