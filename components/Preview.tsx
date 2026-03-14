import React, { useMemo } from 'react';
import { SlideData, DesignSettings } from '../types';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, Calendar } from 'lucide-react';

interface PreviewProps {
  slide: SlideData;
  design: DesignSettings;
  previewId: string;
}

const Preview: React.FC<PreviewProps> = ({ slide, design, previewId }) => {

  // Generate dynamic styles based on design settings
  const slideStyle = useMemo(() => ({
    backgroundColor: design.backgroundColor,
    color: design.textColor,
  }), [design]);

  return (
    <div className="preview-stage">
      {/* Background Grid Pattern for "Editor" feel */}
      <div className="preview-grid-bg"></div>

      <div className="slide-mount group">

        {/* The Slide Container */}
        <div
          id={previewId}
          className="slide-box flex flex-col p-10 z-10"
          style={slideStyle}
        >
            {/* Inject Custom CSS scoped roughly to this component */}
            <style dangerouslySetInnerHTML={{ __html: design.customCss }} />

            {/* Header Section */}
            <div className="slide-header">
                {design.logoUrl && (
                    <div className="logo-container">
                        <img
                          src={design.logoUrl}
                          alt="Brand Logo"
                          className="logo-img"
                          crossOrigin="anonymous"
                        />
                    </div>
                )}
                <div className={`titles-container ${design.logoUrl ? 'has-logo' : ''}`}>
                    <div
                        className="slide-subtitle-box"
                        style={{ 
                          borderColor: `${design.themeColor}30`,
                          background: `linear-gradient(135deg, ${design.themeColor}08 0%, ${design.themeColor}15 100%)`
                        }}
                    >
                        <span
                            className="slide-subtitle"
                            style={{ color: design.themeColor }}
                        >
                            {slide.subtitle}
                        </span>
                    </div>
                    <h1
                        className="slide-title"
                        style={{ color: design.textColor }}
                    >
                        {slide.title}
                    </h1>
                </div>
            </div>

            {/* Main Content Body */}
            <div className="slide-body">
                <div className="slide-main-col">
                     <p className="slide-content">
                        {slide.content}
                     </p>

                     {/* Metric Highlight - Modern Card */}
                     <div className="metric-card">
                        <div
                            className="metric-icon"
                            style={{ 
                              background: `linear-gradient(135deg, ${design.themeColor}15 0%, ${design.themeColor}25 100%)`,
                              color: design.themeColor 
                            }}
                        >
                            <TrendingUp size={22} strokeWidth={2.5} />
                        </div>
                        <div className="metric-info">
                            <p className="metric-label">{slide.metricLabel}</p>
                            <p
                                className="metric-value"
                                style={{ color: design.themeColor }}
                            >
                                {slide.metricValue}
                            </p>
                        </div>
                     </div>
                </div>

                {/* Left Side Visuals */}
                <div className="visuals-sidebar">
                    {design.showImage && slide.imageUrl && (
                        <div className="slide-image-box">
                            <img
                              src={slide.imageUrl}
                              alt="Visual"
                              className="slide-image"
                              crossOrigin="anonymous"
                            />
                            <div className="slide-image-overlay" />
                        </div>
                    )}

                    {design.showChart && (
                        <div className="slide-chart-box">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                <Calendar size={14} style={{ color: design.themeColor }} />
                                <span style={{ fontSize: '0.75rem', color: '#6B7280', fontWeight: 600 }}>تحليل البيانات</span>
                            </div>
                            <div className="h-full w-full absolute bottom-0 left-0 right-0" style={{ height: 'calc(100% - 2rem)', bottom: '0.5rem', left: '0.5rem', right: '0.5rem' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={slide.chartData}>
                                        <defs>
                                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor={design.themeColor} stopOpacity={0.4}/>
                                                <stop offset="95%" stopColor={design.themeColor} stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <Tooltip
                                            contentStyle={{ 
                                              backgroundColor: design.backgroundColor, 
                                              border: `1px solid ${design.themeColor}30`, 
                                              borderRadius: '12px',
                                              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                              fontFamily: 'Tajawal, sans-serif',
                                              fontSize: '0.75rem'
                                            }}
                                            itemStyle={{ color: design.textColor }}
                                            labelStyle={{ color: '#6B7280', marginBottom: '0.25rem' }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="value"
                                            stroke={design.themeColor}
                                            fillOpacity={1}
                                            fill="url(#colorValue)"
                                            strokeWidth={3}
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Branding Footer - Modern */}
            <div className="slide-design-footer">
                <span className="footer-right">منصة التاجر الرقمي</span>
                <span className="footer-left">al-tajer.digital</span>
                <div className="footer-accent-bar" style={{ 
                  background: `linear-gradient(90deg, ${design.themeColor} 0%, ${design.accentColor} 50%, ${design.themeColor} 100%)`
                }} />
            </div>

            {/* Decorative Gradients - Softer */}
            <div
                className="decorative-blob blob-top"
                style={{ backgroundColor: design.themeColor }}
            />
            <div
                className="decorative-blob blob-bottom"
                style={{ backgroundColor: design.accentColor }}
            />
        </div>

      </div>
    </div>
  );
};

export default Preview;
