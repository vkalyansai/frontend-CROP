import { createContext, useContext, useState, ReactNode } from 'react';
import { Crop, Prediction, ApiError } from '@/src/types';
type State = { crop?: Crop; imageUri?: string; prediction?: Prediction; error?: ApiError; setCrop: (c?: Crop) => void; setImageUri: (u?: string) => void; setPrediction: (p?: Prediction) => void; setError: (e?: ApiError) => void; reset: () => void };
const Ctx = createContext<State | undefined>(undefined);
export function AnalysisProvider({ children }: { children: ReactNode }) { const [crop, setCrop] = useState<Crop>(); const [imageUri, setImageUri] = useState<string>(); const [prediction, setPrediction] = useState<Prediction>(); const [error, setError] = useState<ApiError>(); const reset = () => { setCrop(undefined); setImageUri(undefined); setPrediction(undefined); setError(undefined); }; return <Ctx.Provider value={{ crop, imageUri, prediction, error, setCrop, setImageUri, setPrediction, setError, reset }}>{children}</Ctx.Provider>; }
export const useAnalysis = () => { const v = useContext(Ctx); if (!v) throw new Error('AnalysisProvider is missing'); return v; };
