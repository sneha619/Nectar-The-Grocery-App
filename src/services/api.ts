import { simulateApi } from '@/utils';
import type { ApiResponse } from '@/types';

/**
 * Base API client for simulated requests.
 * Designed to be easily replaceable with a real HTTP client (e.g. axios, fetch).
 */

const BASE_URL = '/api'; // Future: replace with real API base URL

/** Simulated GET request */
export async function apiGet<T>(
  _endpoint: string,
  mockData: T
): Promise<ApiResponse<T>> {
  // Future: replace with fetch(`${BASE_URL}${endpoint}`)
  void BASE_URL;
  const data = await simulateApi(mockData);
  return { data, success: true };
}

/** Simulated POST request */
export async function apiPost<T, B = unknown>(
  _endpoint: string,
  _body: B,
  mockResponse: T
): Promise<ApiResponse<T>> {
  const data = await simulateApi(mockResponse);
  return { data, success: true, message: 'Success' };
}

/** Simulated PUT request */
export async function apiPut<T, B = unknown>(
  _endpoint: string,
  _body: B,
  mockResponse: T
): Promise<ApiResponse<T>> {
  const data = await simulateApi(mockResponse);
  return { data, success: true, message: 'Updated successfully' };
}

/** Simulated DELETE request */
export async function apiDelete<T>(
  _endpoint: string,
  mockResponse: T
): Promise<ApiResponse<T>> {
  const data = await simulateApi(mockResponse);
  return { data, success: true, message: 'Deleted successfully' };
}
