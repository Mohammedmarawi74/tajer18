import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Preview from "./components/Preview";
import CarouselBar from "./components/CarouselBar";
import { SlideData, DesignSettings, Tab, INITIAL_CHART_DATA } from "./types";
import { exportSlideAsPng } from "./utils";

const DEFAULT_SLIDE: SlideData = {
  id: "1",
  title: "الركائز الاستراتيجية للتحول الرقمي",
  subtitle: "تحليل البيانات والنمو الاقتصادي",
  content:
    "لقد ساهم التحول الرقمي في زيادة كفاءة العمليات بنسبة 40% من خلال أتمتة الإجراءات واستخدام الذكاء الاصطناعي في تحليل البيانات الضخمة.",
  metricLabel: "نمو العائدات",
  metricValue: "+150%",
  chartData: INITIAL_CHART_DATA,
  imageUrl: "https://picsum.photos/400/300?grayscale",
};

const DEFAULT_DESIGN: DesignSettings = {
  themeColor: "#6366f1", // Indigo 500 (Primary)
  secondaryColor: "#4338ca", // Indigo 700 (Secondary)
  accentColor: "#facc15", // Yellow 400 (Star/Accent)
  backgroundColor: "#1e293b", // Slate 800 (Background)
  textColor: "#f8fafc", // Slate 50 (Text)
  logoUrl: null,
  customCss: "",
  showChart: true,
  showImage: true,
  templateStyle: "modern",
};

const App: React.FC = () => {
  const [slides, setSlides] = useState<SlideData[]>([DEFAULT_SLIDE]);
  const [activeSlideId, setActiveSlideId] = useState<string>(DEFAULT_SLIDE.id);
  const [design, setDesign] = useState<DesignSettings>(DEFAULT_DESIGN);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.CONTENT);
  const [isExporting, setIsExporting] = useState(false);

  // Helper to get current slide safely
  const activeSlide = slides.find((s) => s.id === activeSlideId) || slides[0];

  const updateSlide = (updates: Partial<SlideData>) => {
    setSlides((prev) =>
      prev.map((s) => (s.id === activeSlideId ? { ...s, ...updates } : s)),
    );
  };

  const updateDesign = (updates: Partial<DesignSettings>) => {
    setDesign((prev) => ({ ...prev, ...updates }));
  };

  const addSlide = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newSlide: SlideData = {
      ...DEFAULT_SLIDE,
      id: newId,
      title: "قصة نجاح جديدة",
      subtitle: "عنوان فرعي",
    };
    setSlides([...slides, newSlide]);
    setActiveSlideId(newId);
  };

  const deleteSlide = (id: string) => {
    if (slides.length <= 1) return;
    const newSlides = slides.filter((s) => s.id !== id);
    setSlides(newSlides);
    if (activeSlideId === id) {
      setActiveSlideId(newSlides[0].id);
    }
  };

  const duplicateSlide = (id: string) => {
    const slideToCopy = slides.find((s) => s.id === id);
    if (!slideToCopy) return;
    const newId = Math.random().toString(36).substr(2, 9);
    const newSlide = {
      ...slideToCopy,
      id: newId,
      title: `${slideToCopy.title} (نسخة)`,
    };
    setSlides([...slides, newSlide]);
    setActiveSlideId(newId);
  };

  const handleExport = async () => {
    setIsExporting(true);
    // Slight delay to ensure React has rendered any pending updates
    setTimeout(async () => {
      await exportSlideAsPng("preview-canvas", `radar-slide-${activeSlideId}`);
      setIsExporting(false);
    }, 100);
  };

  return (
    <div className="app-layout" dir="rtl">
      <Navbar onExport={handleExport} isExporting={isExporting} />

      <div className="main-flex">
        {/* Editor Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          slide={activeSlide}
          updateSlide={updateSlide}
          design={design}
          updateDesign={updateDesign}
        />

        {/* Main Canvas Area */}
        <main className="canvas-wrapper">
          <Preview
            slide={activeSlide}
            design={design}
            previewId="preview-canvas"
          />

          <CarouselBar
            slides={slides}
            currentSlideId={activeSlideId}
            onSelectSlide={setActiveSlideId}
            onAddSlide={addSlide}
            onDeleteSlide={deleteSlide}
            onDuplicateSlide={duplicateSlide}
          />
        </main>
      </div>
    </div>
  );
};

export default App;
