import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AnalysisProvider } from '@/src/context/AnalysisContext';

export default function RootLayout() {
  return <AnalysisProvider><StatusBar style="dark" /><Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }} /></AnalysisProvider>;
}
