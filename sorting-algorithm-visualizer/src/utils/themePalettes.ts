import { ColorThemeMode } from '../types';

export interface ThemeColors {
  background: string;
  canvasBg: string;
  defaultBar: string;
  defaultBarBorder: string;
  comparing: string;
  swapping: string;
  overwriting: string;
  pivot: string;
  activeRangeBg: string;
  activeRangeBorder: string;
  sortedFinal: string;
  sortedLocal: string;
  minTracked: string;
  boundaryLine: string;
  textColor: string;
  textMuted: string;
}

export const THEME_PALETTES: Record<ColorThemeMode, ThemeColors> = {
  default: {
    background: '#0F172A', // Slate 900
    canvasBg: '#1E293B', // Slate 800
    defaultBar: '#475569', // Slate 600
    defaultBarBorder: '#64748B',
    comparing: '#F59E0B', // Amber 500
    swapping: '#EC4899', // Pink 500
    overwriting: '#0D9488', // Teal 600
    pivot: '#8B5CF6', // Purple 500
    activeRangeBg: 'rgba(139, 92, 246, 0.12)',
    activeRangeBorder: '#A78BFA',
    sortedFinal: '#10B981', // Emerald 500
    sortedLocal: '#34D399', // Emerald 400
    minTracked: '#06B6D4', // Cyan 500
    boundaryLine: '#F43F5E', // Rose 500
    textColor: '#F8FAFC',
    textMuted: '#94A3B8',
  },
  'high-contrast': {
    background: '#000000',
    canvasBg: '#111111',
    defaultBar: '#555555',
    defaultBarBorder: '#AAAAAA',
    comparing: '#FFD700', // Gold / High Contrast Yellow
    swapping: '#FF1493', // Deep Pink
    overwriting: '#00FFFF', // High Cyan
    pivot: '#BF55EC', // Bright Purple
    activeRangeBg: 'rgba(255, 255, 255, 0.15)',
    activeRangeBorder: '#FFFFFF',
    sortedFinal: '#00FF66', // Neon Green
    sortedLocal: '#66FF99',
    minTracked: '#00E5FF',
    boundaryLine: '#FF3333',
    textColor: '#FFFFFF',
    textMuted: '#CCCCCC',
  },
  deuteranopia: {
    background: '#0F172A',
    canvasBg: '#1E293B',
    defaultBar: '#475569',
    defaultBarBorder: '#64748B',
    comparing: '#E69F00', // Okabe-Ito Orange
    swapping: '#CC79A7', // Okabe-Ito Reddish Purple
    overwriting: '#56B4E9', // Okabe-Ito Sky Blue
    pivot: '#0072B2', // Okabe-Ito Blue
    activeRangeBg: 'rgba(0, 114, 178, 0.15)',
    activeRangeBorder: '#56B4E9',
    sortedFinal: '#009E73', // Okabe-Ito Bluish Green
    sortedLocal: '#99D8C9',
    minTracked: '#D55E00', // Okabe-Ito Vermillion
    boundaryLine: '#E69F00',
    textColor: '#F8FAFC',
    textMuted: '#94A3B8',
  },
};
