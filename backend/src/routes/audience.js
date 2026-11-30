import { rateLimit } from 'express-rate-limit';
import { audienceKeys } from '../../../shared/audience.js';
import { HttpError } from '../middleware/errors.js';

const dayMs = 86_400_000;
const dateKey = time => new Date(time).toISOString().slice(0, 10);

export function audienceRoutes(router, repository, auth) {
  const limiter = rateLimit({ windowMs: 60_000, limit: 90, standardHeaders: 'draft-8', legacyHeaders: false });
  router.post('/audience', limiter, async (req, res) => {
    if (req.get('DNT') === '1' || req.get('Sec-GPC') === '1') return res.sendStatus(204);
    if (!req.is('application/json') || !req.body || Object.keys(req.body).length !== 1 || !audienceKeys.includes(req.body.event)) {
      throw new HttpError(400, 'INVALID_EVENT', 'Événement non reconnu.');
    }
    if (!repository.status().connected) throw new HttpError(503, 'DB_UNAVAILABLE', 'Statistiques indisponibles.');
    const day = dateKey(Date.now());
    await repository.countAudience(day, req.body.event, new Date(Date.parse(day) + 90 * dayMs));
    res.sendStatus(204);
  });
  router.get('/admin/audience', auth.requireAdmin, async (req, res) => {
    const period = req.query.days ?? '7';
    if (!['7', '30'].includes(period)) throw new HttpError(400, 'INVALID_PERIOD', 'Période invalide.');
    const end = Date.parse(dateKey(Date.now()));
    const start = end - (Number(period) - 1) * dayMs;
    const rows = await repository.audienceDays(dateKey(start), dateKey(end));
    const byDate = new Map(rows.map(row => [row._id, row]));
    const totals = Object.fromEntries(audienceKeys.map(key => [key, 0]));
    const days = [];
    for (let time = start; time <= end; time += dayMs) {
      const date = dateKey(time), row = byDate.get(date);
      for (const key of audienceKeys) totals[key] += row?.[key] ?? 0;
      days.push({ date, visits: (row?.home ?? 0) + (row?.dev ?? 0) + (row?.maintenance ?? 0) });
    }
    res.json({ data: { totals, days } });
  });
}
