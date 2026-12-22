import 'reflect-metadata';
import { describe, expect, it, vi } from 'vitest';

import { GetHealthStatusUseCase } from './get-health-status.use-case.js';
import type { HealthStatusReaderPort } from './ports/health-status-reader.port.js';

describe('GetHealthStatusUseCase', () => {
  it('returns the status supplied by its outbound port', () => {
    const status = {
      status: 'ok' as const,
      service: 'joinhook-public-api' as const,
      timestamp: '2026-12-22T12:00:00.000Z',
      uptimeSeconds: 42,
      dependencies: {
        postgresql: 'not_checked' as const,
      },
    };

    const reader: HealthStatusReaderPort = {
      read: vi.fn(() => status),
    };

    const useCase = new GetHealthStatusUseCase(reader);

    expect(useCase.execute()).toEqual(status);
    expect(reader.read).toHaveBeenCalledOnce();
  });
});
