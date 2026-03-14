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
  Hash,
  Sparkles,
  TrendingUp
} from 'lucide-react';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  slide: SlideData;
  updateSlide: (data: Partial<SlideData>) => void;
  design: DesignSettings;
  updateDesign: (data: Partial<DesignSettings>) => void;
}

// Pre-defined Professional Themes - Al-Tajer Digital Modern Palette
const THEMES = [
  {
    id: 'modern-light',
    name: 'عصري (أبيض)',
    colors: {
      themeColor: '#2563EB',      // Electric Blue
      secondaryColor: '#1D4ED8',  // Electric Blue Dark
      accentColor: '#10B981',     // Mint Green
      backgroundColor: '#FFFFFF', // White
      textColor: '#0F172A',       // Charcoal
    }
  },
  {
    id: 'professional-blue',
    name: 'احترافي (أزرق)',
    colors: {
      themeColor: '#3B82F6',      // Blue 500
      secondaryColor: '#1E40AF',  // Blue 800
      accentColor: '#06B6D4',     // Cyan 500
      backgroundColor: '#F8FAFC', // Light Gray
      textColor: '#1E293B',       // Slate 800
    }
  },
  {
    id: 'elegant-purple',
    name: 'أنيق (بنفسجي)',
    colors: {
      themeColor: '#8B5CF6',      // Purple 500
      secondaryColor: '#6D28D9',  // Purple 700
      accentColor: '#F472B6',     // Pink 400
      backgroundColor: '#FAF5FF', // Purple 50
      textColor: '#1F2937',       // Gray 900
    }
  },
  {
    id: 'fresh-mint',
    name: 'منعش (أخضر)',
    colors: {
      themeColor: '#10B981',      // Emerald 500
      secondaryColor: '#047857',  // Emerald 700
      accentColor: '#F59E0B',     // Amber 500
      backgroundColor: '#ECFDF5', // Emerald 50
      textColor: '#111827',       // Gray 900
    }
  },
  {
    id: 'warm-orange',
    name: 'دافئ (برتقالي)',
    colors: {
      themeColor: '#F97316',      // Orange 500
      secondaryColor: '#EA580C',  // Orange 700
      accentColor: '#8B5CF6',     // Purple 500
      backgroundColor: '#FFF7ED', // Orange 50
      textColor: '#1C1917',       // Stone 900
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
          <tab.icon size={18} strokeWidth={2} />
          {tab.label}
        </button>
      ))}
    </div>

    <div className="sidebar-scroll-area custom-scrollbar">

      {activeTab === Tab.CONTENT && (
        <div className="editor-form">
          <div className="section-container">
            <label className="section-title">
              <Sparkles size={14} />
              العناوين
            </label>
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
            <label className="section-title">
              <LayoutTemplate size={14} />
              القصة (المحتوى)
            </label>
            <textarea
              value={slide.content}
              onChange={(e) => updateSlide({ content: e.target.value })}
              placeholder="اكتب ملخص قصة النجاح هنا..."
              rows={5}
              className="input-textarea"
            />
          </div>

          <div className="section-container">
             <label className="section-title">
               <TrendingUp size={14} />
               مؤشرات الأداء
             </label>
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
            <label className="section-title">
              <ImageIcon size={14} />
              صورة مميزة
            </label>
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
                className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all"
              >
                {slide.imageUrl ? (
                  <img src={slide.imageUrl} alt="Preview" className="w-full h-full object-cover rounded-2xl opacity-60 group-hover:opacity-40" />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                      <ImageIcon size={24} strokeWidth={1.5} />
                      <span className="text-xs font-medium">اضغط لرفع صورة</span>
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
                    <Upload size={20} className="text-blue-500" strokeWidth={1.5} />
                </div>
              </label>
              {slide.imageUrl && (
                  <button
                      onClick={() => updateSlide({ imageUrl: undefined })}
                      className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium hover:bg-red-600 border-none cursor-pointer shadow-lg"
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
                  <Palette size={16} strokeWidth={2} style={{ color: '#2563EB' }} />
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
                                  className="theme-circle"
                                  style={{ 
                                    background: `linear-gradient(135deg, ${theme.colors.themeColor} 0%, ${theme.colors.secondaryColor} 100%)`
                                  }}
                              />
                              <span className={`theme-name ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
                                  {theme.name}
                              </span>
                              {isActive && (
                                  <div className="absolute top-2 left-2 text-white bg-blue-500 rounded-full p-0.5 shadow-lg">
                                      <Check size={10} strokeWidth={3} />
                                  </div>
                              )}
                          </button>
                      );
                  })}
              </div>
          </div>

          <div className="w-full h-px bg-gray-100" />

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
                  label="لون التمييز"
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

          <div className="w-full h-px bg-gray-100" />

          <div className="section-container">
            <label className="section-title">العناصر المرئية</label>
            <div className="input-stack">
               <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors border border-transparent hover:border-gray-200">
                  <input
                      type="checkbox"
                      checked={design.showChart}
                      onChange={(e) => updateDesign({ showChart: e.target.checked })}
                      className="rounded-lg"
                  />
                  <span className="text-sm text-gray-700 flex items-center gap-2 font-medium">
                      <BarChart3 size={18} strokeWidth={1.5} />
                      إظهار الرسم البياني
                  </span>
               </label>
               <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors border border-transparent hover:border-gray-200">
                  <input
                      type="checkbox"
                      checked={design.showImage}
                      onChange={(e) => updateDesign({ showImage: e.target.checked })}
                      className="rounded-lg"
                  />
                  <span className="text-sm text-gray-700 flex items-center gap-2 font-medium">
                      <ImageIcon size={18} strokeWidth={1.5} />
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
                          <img src={logo.url} alt={logo.id} className="w-full h-full object-contain p-2" />
                          {design.logoUrl === logo.url && (
                              <div className="absolute top-1 right-1 text-white bg-blue-500 rounded-full p-0.5 shadow-lg">
                                  <Check size={10} strokeWidth={3} />
                              </div>
                          )}
                      </button>
                  ))}
                  <button
                      onClick={() => updateDesign({ logoUrl: undefined })}
                      className={`logo-option-btn logo-remove-btn ${!design.logoUrl ? 'active' : ''}`}
                      title="إزالة الشعار"
                  >
                      <XCircle className="logo-remove-icon" strokeWidth={1.5} />
                      <span className="text-[8px] opacity-50 font-medium">بدون</span>
                  </button>
              </div>

              <div className="w-full h-px bg-gray-100 mb-3" />

              <div className="flex items-center gap-3">
                  <div className="logo-selected-preview">
                      {design.logoUrl ? (
                          <img src={design.logoUrl} alt="Selected Logo" className="w-full h-full object-contain p-1" />
                      ) : (
                          <Hash size={16} className="text-gray-300" strokeWidth={1.5} />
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
          <div className="bg-blue-50 border border-blue-100 p-3 rounded-xl">
              <p className="text-xs text-blue-700 font-medium">
                  يمكنك كتابة أكواد CSS هنا لتخصيص الشريحة بشكل متقدم. استخدم الكلاسات الخاصة بـ Tailwind أو CSS قياسي.
                  <br/>
                  مثال: <code>.slide-title {'{ color: #2563EB; }'}</code>
              </p>
          </div>
          <textarea
            value={design.customCss}
            onChange={(e) => updateDesign({ customCss: e.target.value })}
            placeholder="/* Add custom CSS here */"
            className="flex-1 w-full bg-gray-900 border border-gray-200 rounded-xl p-4 text-xs font-mono text-gray-300 focus:border-blue-400 focus:outline-none resize-none leading-relaxed"
            spellCheck={false}
          />
        </div>
      )}

    </div>
  </div>
  );
};

export default Sidebar;
