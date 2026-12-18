import { ApiError, Crop, Prediction, Probability } from '@/src/types';
import { apiConfig } from '@/src/config/api';
const BASE_URL = apiConfig.diseaseBaseUrl;
const timeout = <T,>(promise: Promise<T>, ms = 30000): Promise<T> => new Promise((resolve, reject) => { const id = setTimeout(() => reject(new Error('Request timed out.')), ms); promise.then(v => { clearTimeout(id); resolve(v); }, e => { clearTimeout(id); reject(e); }); });
const asNumber = (value: unknown) => typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : NaN;
function parsePrediction(body: unknown): Prediction {
  if (!body || typeof body !== 'object') throw new Error('The server returned an unexpected response.');
  const o = body as Record<string, unknown>;
  // Accepted aliases are intentionally limited to common FastAPI response naming; confirm with backend before changing.
  const disease = o.disease ?? o.prediction ?? o.predicted_disease;
  const confidence = asNumber(o.confidence);
  if (typeof disease !== 'string' || !disease.trim() || !Number.isFinite(confidence)) throw new Error('The server response is missing disease or confidence.');
  const raw = o.class_probabilities ?? o.probabilities ?? {};
  const probabilities: Probability[] = Array.isArray(raw) ? raw.map((x: any) => ({ label: String(x.label ?? x.class ?? x.name ?? ''), probability: asNumber(x.probability ?? x.score ?? x.value) })).filter(x => x.label && Number.isFinite(x.probability)) : Object.entries(raw as Record<string, unknown>).map(([label, probability]) => ({ label, probability: asNumber(probability) })).filter(x => Number.isFinite(x.probability));
  const toText = (v: unknown) => typeof v === 'string' ? v : undefined;
  const steps = o.suggested_next_steps ?? o.next_steps ?? o.recommendations;
  return { disease, confidence: confidence <= 1 ? confidence * 100 : confidence, probabilities: probabilities.map(p => ({ ...p, probability: p.probability <= 1 ? p.probability * 100 : p.probability })), symptoms: toText(o.symptoms), description: toText(o.description), nextSteps: Array.isArray(steps) ? steps.filter((x): x is string => typeof x === 'string') : undefined, uncertain: Boolean(o.uncertain ?? o.is_uncertain ?? false) };
}
export async function predictDisease(crop: Crop, imageUri: string): Promise<Prediction> {
  if (!BASE_URL) throw { title: 'Backend not configured', message: 'Set EXPO_PUBLIC_API_BASE_URL in .env and restart Expo.', retryable: false } satisfies ApiError;
  const form = new FormData();
  const name = imageUri.split('/').pop() || 'leaf.jpg'; const match = /\.(\w+)$/.exec(name); const type = `image/${(match?.[1] || 'jpeg').replace('jpg', 'jpeg')}`;
  form.append('crop', crop); form.append('file', { uri: imageUri, name, type } as unknown as Blob);
  let response: Response;
  try { response = await timeout(fetch(`${BASE_URL}/predict`, { method: 'POST', body: form })); } catch (e) { if ((e as ApiError).title) throw e; throw { title: 'Could not reach the backend', message: 'Check your internet connection and API base URL, then try again.', retryable: true } satisfies ApiError; }
  let data: unknown; try { data = await response.json(); } catch { throw { title: 'Unexpected backend response', message: 'The server did not return JSON.', retryable: true } satisfies ApiError; }
  if (!response.ok) { const detail = typeof data === 'object' && data ? (data as any).detail : undefined; throw { title: 'Prediction failed', message: typeof detail === 'string' ? detail : `The server returned HTTP ${response.status}.`, retryable: response.status >= 500 } satisfies ApiError; }
  try { return parsePrediction(data); } catch (e) { throw { title: 'Unexpected backend response', message: e instanceof Error ? e.message : 'Response could not be read.', retryable: true } satisfies ApiError; }
}
