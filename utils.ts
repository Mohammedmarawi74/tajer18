import React from 'react';
import { toPng } from 'html-to-image';

export const handleImageUpload = (
  event: React.ChangeEvent<HTMLInputElement>, 
  callback: (url: string) => void
) => {
  const file = event.target.files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      callback(reader.result as string);
    };
    reader.readAsDataURL(file);
  }
};

export const exportSlideAsPng = async (elementId: string, fileName: string) => {
  const node = document.getElementById(elementId);
  if (!node) return;

  try {
    // Create a temporary link for download
    const link = document.createElement('a');
    link.download = `${fileName}.png`;

    // Configuration for better quality and compatibility
    const dataUrl = await toPng(node, {
      quality: 1.0,
      pixelRatio: 3, // Increased for professional high-res output
      cacheBust: true, // Prevents caching issues with external images
      style: {
        // Ensure the export doesn't inherit any transformative styles from parent
        transform: 'none',
        margin: '0',
      },
    });
    
    link.href = dataUrl;
    link.click();
  } catch (error) {
    console.error('Export failed:', error);
    alert('حدث خطأ أثناء تصدير الصورة. يرجى المحاولة مرة أخرى.');
  }
};