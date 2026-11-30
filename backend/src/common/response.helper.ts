export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export function ok<T>(data: T, pagination?: ApiResponse<T>["pagination"]): ApiResponse<T> {
  return { success: true, data, ...(pagination ? { pagination } : {}) };
}

export function fail(error: string): ApiResponse<null> {
  return { success: false, error };
}
