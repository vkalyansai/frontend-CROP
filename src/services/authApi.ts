import { apiConfig } from '@/src/config/api';
import { integrationUnavailable } from './apiClient';

export type AuthSession = { accessToken: string; user: { id: string; email?: string; phone?: string; name?: string } };
/** Endpoints and response schema intentionally await the backend owner's contract. */
export async function login(_identifier: string, _password: string): Promise<never> { if (!apiConfig.authBaseUrl) return integrationUnavailable('Authentication'); return integrationUnavailable('Authentication'); }
export async function register(_input: { email?: string; phone?: string; password: string }): Promise<never> { if (!apiConfig.authBaseUrl) return integrationUnavailable('Authentication'); return integrationUnavailable('Authentication'); }
export async function startGoogleSignIn(): Promise<never> { return integrationUnavailable('Google Sign-In'); }
export async function logout(): Promise<void> { /* no token is persisted until backend contract and secure storage approach are approved */ }
