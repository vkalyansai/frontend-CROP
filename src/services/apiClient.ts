import { ApiError } from '@/src/types';

export async function requestJson(url: string, init: RequestInit, timeoutMs = 30000): Promise<unknown> {
  let response: Response;
  try {
    response = await Promise.race([fetch(url, init), new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), timeoutMs))]);
  } catch {
    throw { title: 'Could not reach the backend', message: 'Check your connection and API base URL, then try again.', retryable: true } satisfies ApiError;
  }
  let body: unknown;
  try { body = await response.json(); } catch { throw { title: 'Unexpected backend response', message: 'The server did not return JSON.', retryable: true } satisfies ApiError; }
  if (!response.ok) {
    const detail = body && typeof body === 'object' ? (body as Record<string, unknown>).detail : undefined;
    throw { title: 'Request failed', message: typeof detail === 'string' ? detail : `The server returned HTTP ${response.status}.`, retryable: response.status >= 500 } satisfies ApiError;
  }
  return body;
}

export function integrationUnavailable(module: string): never {
  throw { title: `${module} integration pending`, message: `The ${module.toLowerCase()} backend contract has not been provided yet. Configure its API URL and confirm its endpoint with the backend owner.`, retryable: false } satisfies ApiError;
}
