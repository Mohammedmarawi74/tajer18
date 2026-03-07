import React, { useMemo } from 'react';
import { SlideData, DesignSettings } from '../types';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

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
                        style={{ backgroundColor: `${design.secondaryColor}40` }}
                    >
                        <span 
                            className="slide-subtitle" 
                            style={{ color: design.accentColor }}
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

                     {/* Metric Highlight */}
                     <div className="metric-card">
                        <div 
                            className="metric-icon"
                            style={{ backgroundColor: `${design.themeColor}30`, color: design.themeColor }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
                        </div>
                        <div className="metric-info">
                            <p className="metric-label">{slide.metricLabel}</p>
                            <p 
                                className="metric-value" 
                                style={{ color: design.accentColor }}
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
                            <p className="text-xs opacity-50 mb-2">تحليل البيانات</p>
                            <div className="h-full w-full absolute bottom-0 left-0 right-0">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={slide.chartData}>
                                        <defs>
                                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor={design.themeColor} stopOpacity={0.8}/>
                                                <stop offset="95%" stopColor={design.themeColor} stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: design.backgroundColor, border: `1px solid ${design.secondaryColor}`, borderRadius: '8px' }}
                                            itemStyle={{ color: design.textColor }}
                                        />
                                        <Area 
                                            type="monotone" 
                                            dataKey="value" 
                                            stroke={design.themeColor} 
                                            fillOpacity={1} 
                                            fill="url(#colorValue)" 
                                            strokeWidth={3}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Branding Footer */}
            <div className="slide-design-footer">
                <span className="footer-right">منصة المستثمر</span>
                <span className="footer-left">al_investor.com</span>
                <div className="footer-accent-bar" />
            </div>

            {/* Decorative Gradients */}
            <div 
                className="decorative-blob blob-top"
                style={{ backgroundColor: design.themeColor }}
            />
            <div 
                className="decorative-blob blob-bottom" 
                style={{ backgroundColor: design.secondaryColor }}
            />
        </div>

      </div>
    </div>
  );
};

export default Preview;