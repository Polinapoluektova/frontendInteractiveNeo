import type { LoanOffer, LoanStatementRequest } from '../types/loan';

/**
 * По умолчанию запросы отправляются на тот же адрес, с которого загружено
 * приложение. В режиме разработки Vite перенаправляет запросы /deal
 * на Spring Boot (http://localhost:8080).
 * Если API находится на другом адресе, можно задать VITE_API_BASE_URL.
 * В этом случае сервер API должен разрешать запросы с другого источника (CORS).
 */
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');

export class ApiError extends Error {
  readonly status: number;
  readonly fields: Record<string, string>;

  constructor(message: string, status: number, fields: Record<string, string> = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fields = fields;
  }
}

function extractMessage(
  payload: unknown,
  fallback: string,
): { message: string; fields: Record<string, string> } {
  if (typeof payload === 'string' && payload.trim()) {
    return { message: payload.trim(), fields: {} };
  }

  if (payload && typeof payload === 'object') {
    const data = payload as Record<string, unknown>;
    const fields: Record<string, string> = {};
    for (const [key, value] of Object.entries(data)) {
      if (typeof value === 'string' && value.trim()) {
        fields[key] = value;
      }
    }

    for (const key of ['message', 'error', 'detail']) {
      const value = data[key];
      if (typeof value === 'string' && value.trim()) {
        return { message: value.trim(), fields };
      }
    }

    const fieldMessages = Object.values(fields).filter((value) => value.length > 0);
    if (fieldMessages.length > 0) {
      return { message: fieldMessages.join('; '), fields };
    }
  }

  return { message: fallback, fields: {} };
}

async function request<T>(path: string, init: RequestInit): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...init.headers,
      },
    });
  } catch {
    throw new ApiError('Unable to reach the bank service. Check your connection and try again.', 0);
  }

  const rawBody = await response.text();
  let payload: unknown = null;
  if (rawBody) {
    try {
      payload = JSON.parse(rawBody);
    } catch {
      payload = rawBody;
    }
  }

  if (!response.ok) {
    const fallback =
      response.status >= 500
        ? 'The bank service is temporarily unavailable. Please try again later.'
        : `Request failed with status ${response.status}`;
    const { message, fields } = extractMessage(payload, fallback);
    throw new ApiError(message, response.status, fields);
  }

  return payload as T;
}

//  отправляет заявку и получает список кредитных предложений
export async function createStatement(payload: LoanStatementRequest): Promise<LoanOffer[]> {
  const data = await request<LoanOffer[] | null>('/deal/statement', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return Array.isArray(data) ? data : [];
}
// отправляет выбранное кредитное предложение на сервер
export async function selectLoanOffer(offer: LoanOffer): Promise<void> {
  await request<unknown>('/deal/offer/select', {
    method: 'POST',
    body: JSON.stringify(offer),
  });
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return 'Something went wrong. Please try again.';
}
