export type Crop = 'tomato' | 'potato' | 'rice' | 'chilli' | 'wheat';
export type Probability = { label: string; probability: number };
export type Prediction = { disease: string; confidence: number; probabilities: Probability[]; symptoms?: string; description?: string; nextSteps?: string[]; uncertain: boolean };
export type ApiError = { title: string; message: string; retryable: boolean };
