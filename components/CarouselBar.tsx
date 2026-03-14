import React from 'react';
import { SlideData } from '../types';
import { Plus, Trash2, Copy } from 'lucide-react';

interface CarouselBarProps {
  slides: SlideData[];
  currentSlideId: string;
  onSelectSlide: (id: string) => void;
  onAddSlide: () => void;
  onDeleteSlide: (id: string) => void;
  onDuplicateSlide: (id: string) => void;
}

const CarouselBar: React.FC<CarouselBarProps> = ({
  slides,
  currentSlideId,
  onSelectSlide,
  onAddSlide,
  onDeleteSlide,
  onDuplicateSlide
}) => {
  return (
    <div className="carousel-bar">
      <div className="carousel-header">
         <span className="text-xs font-semibold uppercase">تخطيط الشرائح</span>
         <span className="text-xs" style={{ color: '#2563EB', fontWeight: 700 }}>{slides.length} شرائح</span>
      </div>

      <div className="carousel-scroll custom-scrollbar">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            onClick={() => onSelectSlide(slide.id)}
            className={`carousel-slide-thumb ${currentSlideId === slide.id ? 'active' : ''}`}
          >
            {/* Mini preview content */}
            <div className="thumb-content">
                <span className="slide-number">{index + 1}</span>
                <div className="w-full h-px bg-gray-200 mb-2"></div>
                <p className="text-[8px] text-center line-clamp-2 leading-tight font-medium">
                    {slide.title || 'بدون عنوان'}
                </p>
            </div>

            {/* Hover Actions */}
            <div className="thumb-actions">
                 <button
                    onClick={(e) => { e.stopPropagation(); onDeleteSlide(slide.id); }}
                    className="action-mini-btn delete-btn"
                    title="حذف"
                 >
                    <Trash2 size={10} strokeWidth={2} />
                 </button>
                 <button
                    onClick={(e) => { e.stopPropagation(); onDuplicateSlide(slide.id); }}
                    className="action-mini-btn duplicate-btn"
                    title="تكرار"
                 >
                    <Copy size={10} strokeWidth={2} />
                 </button>
            </div>
          </div>
        ))}

        <button
          onClick={onAddSlide}
          className="add-slide-btn"
        >
          <Plus size={20} strokeWidth={2} />
          <span className="text-xs font-medium">إضافة</span>
        </button>
      </div>
    </div>
  );
};

export default CarouselBar;
