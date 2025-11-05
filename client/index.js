import { registerRootComponent } from 'expo';
import App from './App';

registerRootComponent(App);

const pallete = [
  {
    // orange
    text: '#f97316',
    bgColor: opacity => `rgba(251, 146, 60, ${opacity})`,
  },
  {
    // dark gray
    text: '#334155',
    bgColor: opacity => `rgba(30, 41, 59, ${opacity})`,
  },
  {
    // purple
    text: '#7c3aed',
    bgColor: opacity => `rgba(167, 139, 250, ${opacity})`,
  },
  {
    // green
    text: '#009950',
    bgColor: opacity => `rgba(0, 179, 89, ${opacity})`,
  },
  {
    // teal
    text: '#14b8a6',
    bgColor: opacity => `rgba(45, 212, 191, ${opacity})`,
  },
  {
    // red
    text: '#dc2626',
    bgColor: opacity => `rgba(248, 113, 113, ${opacity})`,
  },
  {
    // blue
    text: '#3b82f6',
    bgColor: opacity => `rgba(59, 130, 246, ${opacity})`,
  },
  {
    // indigo
    text: '#6366f1',
    bgColor: opacity => `rgba(99, 102, 241, ${opacity})`,
  },
  {
    // cyan
    text: '#06b6d4',
    bgColor: opacity => `rgba(6, 182, 212, ${opacity})`,
  },
  {
    // pink
    text: '#ec4899',
    bgColor: opacity => `rgba(236, 72, 153, ${opacity})`,
  },
  {
    // yellow
    text: '#eab308',
    bgColor: opacity => `rgba(234, 179, 8, ${opacity})`,
  },
  {
    // lime
    text: '#84cc16',
    bgColor: opacity => `rgba(132, 204, 22, ${opacity})`,
  },
  {
    // amber
    text: '#f59e0b',
    bgColor: opacity => `rgba(245, 158, 11, ${opacity})`,
  },
  {
    // sky
    text: '#0ea5e9',
    bgColor: opacity => `rgba(14, 165, 233, ${opacity})`,
  },
  {
    // violet
    text: '#8b5cf6',
    bgColor: opacity => `rgba(139, 92, 246, ${opacity})`,
  },
];

export const themeColors = {
  ...pallete[3], // default: orange theme
};