import { Crop } from '@/src/types';
export const CROPS: { id: Crop; name: string; emoji: string; color: string; blurb: string }[] = [
  { id: 'tomato', name: 'Tomato', emoji: '🍅', color: '#E95D4F', blurb: 'Leaf health check' },
  { id: 'potato', name: 'Potato', emoji: '🥔', color: '#B8824F', blurb: 'Leaf health check' },
  { id: 'rice', name: 'Rice', emoji: '🌾', color: '#D49B28', blurb: 'Leaf health check' },
  { id: 'chilli', name: 'Chilli', emoji: '🌶️', color: '#D64B42', blurb: 'Leaf health check' },
  { id: 'wheat', name: 'Wheat', emoji: '🌾', color: '#BD8731', blurb: 'Leaf health check' },
];
export const cropById = (id?: Crop) => CROPS.find(c => c.id === id);
