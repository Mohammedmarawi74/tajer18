export interface SlideData {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  metricLabel: string;
  metricValue: string;
  chartData: { name: string; value: number }[];
  imageUrl?: string;
}

export interface DesignSettings {
  themeColor: string;      // Primary Color
  secondaryColor: string;  // Secondary Color
  accentColor: string;     // Star/Highlight Color
  backgroundColor: string; // Background Color
  textColor: string;       // Text Color
  logoUrl: string | null;
  customCss: string;
  showChart: boolean;
  showImage: boolean;
  templateStyle: 'minimal' | 'modern' | 'bold';
}

export enum Tab {
  CONTENT = 'content',
  DESIGN = 'design',
  CSS = 'css',
  LAYERS = 'layers'
}

export const INITIAL_CHART_DATA = [
  { name: 'يناير', value: 400 },
  { name: 'فبراير', value: 300 },
  { name: 'مارس', value: 600 },
  { name: 'أبريل', value: 800 },
  { name: 'مايو', value: 500 },
];