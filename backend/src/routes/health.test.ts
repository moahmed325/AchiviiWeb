import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import express from 'express';
import type { Server } from 'node:http';

// The health routes. Prisma is mocked, so no database is needed.

const queryRaw = vi.fn();
vi.mock('../lib/prisma.js', () => ({ prisma: { $queryRaw: queryRaw } }));

const { healthRouter } = await import('./health.js');

type HealthBody = { status: string; database?: string; ms?: number; timestamp: string };

let server: Server;
let baseUrl: string;

beforeAll(async () => {
  const app = express();
  app.use('/api/health', healthRouter);
  await new Promise<void>((resolve) => {
    server = app.listen(0, () => {
      const addr = server.address();
      if (!addr || typeof addr === 'string') throw new Error('Failed to bind');
      baseUrl = `http://localhost:${addr.port}`;
      resolve();
    });
  });
});

afterAll(() => new Promise<void>((resolve) => server.close(() => resolve())));

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe('GET /api/health', () => {
  it('answers ok without touching the database', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    expect(res.status).toBe(200);
    expect(((await res.json()) as HealthBody).status).toBe('ok');
    expect(queryRaw).not.toHaveBeenCalled();
  });
});

describe('GET /api/health/db', () => {
  it('answers ok when the database query succeeds', async () => {
    queryRaw.mockResolvedValue([{ '?column?': 1 }]);
    const res = await fetch(`${baseUrl}/api/health/db`);
    expect(res.status).toBe(200);
    const body = (await res.json()) as HealthBody;
    expect(body).toMatchObject({ status: 'ok', database: 'up' });
    expect(typeof body.ms).toBe('number');
    expect(queryRaw).toHaveBeenCalledTimes(1);
  });

  it('answers 503 without leaking the error when the database is unreachable', async () => {
    queryRaw.mockRejectedValue(new Error("Can't reach database server at db.example:5432"));
    const res = await fetch(`${baseUrl}/api/health/db`);
    expect(res.status).toBe(503);
    const body = (await res.json()) as HealthBody;
    expect(body).toMatchObject({ status: 'error', database: 'down' });
    expect(JSON.stringify(body)).not.toContain('db.example');
  });
});
