import { handlers } from './handlers';

export function startMockServer() {
  const originalFetch = globalThis.fetch;

  globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const url = typeof input === 'string' ? input : input.toString();

    const method = init?.method?.toUpperCase() ?? 'GET';

    for (const handler of handlers) {
      const result = await handler(url, method, init);
      if (result) return result;
    }

    return originalFetch(input, init);
  };
}
