import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

export const healthRouter = Router();

healthRouter.get('/', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Achivii API'
  });
});

// Database probe: one trivial query. The keep-warm ping calls this so that both the Render service and the
// Supabase project see regular activity (a free Supabase project pauses after about a week without any).
healthRouter.get('/db', async (_req: Request, res: Response) => {
  const started = Date.now();
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ status: 'ok', database: 'up', ms: Date.now() - started, timestamp: new Date().toISOString() });
  } catch (err) {
    console.error('[Health] database probe failed:', err instanceof Error ? err.message : err);
    res.status(503).json({ status: 'error', database: 'down', timestamp: new Date().toISOString() });
  }
});
