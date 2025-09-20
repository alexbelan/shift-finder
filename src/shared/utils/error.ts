function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function getErrorMessage(
  error: unknown,
  fallback: string = 'Unknown error',
): string {
  if (typeof error === 'string' && error) return error;
  if (error instanceof Error && error.message) return error.message;

  if (isRecord(error)) {
    const message = error.message;
    if (typeof message === 'string' && message) return message;

    const response = error.response;
    if (isRecord(response)) {
      const data = response.data;
      if (typeof data === 'string' && data) return data;
      if (isRecord(data)) {
        const dataMessage = data.message;
        if (typeof dataMessage === 'string' && dataMessage) return dataMessage;
        const dataError = data.error;
        if (typeof dataError === 'string' && dataError) return dataError;
      }
    }
  }

  return fallback;
}
