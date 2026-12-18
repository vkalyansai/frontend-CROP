import { apiConfig } from '@/src/config/api';
import { integrationUnavailable } from './apiClient';

export type HistoryRecord = { id: string; createdAt: string; crop: string; result: string };
/** Requires an authenticated backend history endpoint. No local sample history is used. */
export async function getPredictionHistory(): Promise<never> { if (!apiConfig.historyBaseUrl) return integrationUnavailable('Prediction history'); return integrationUnavailable('Prediction history'); }
