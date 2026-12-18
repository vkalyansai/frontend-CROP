import { apiConfig } from '@/src/config/api';
import { integrationUnavailable } from './apiClient';

/** Deliberately no endpoint or body is guessed: Praveen must supply OpenAPI/docs first. */
export type YieldBackendContract = { endpoint: string; requestExample: unknown; responseExample: unknown };
export async function predictYield(_request: unknown): Promise<never> {
  if (!apiConfig.yieldBaseUrl) return integrationUnavailable('Yield prediction');
  return integrationUnavailable('Yield prediction');
}
