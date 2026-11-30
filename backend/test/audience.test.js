import test from 'node:test';
import assert from 'node:assert/strict';
import { server, memoryRepository } from './helpers.mjs';
import { hashPassword } from '../src/services/password.js';

test('seuls les événements reconnus alimentent les totaux privés sur 7 ou 30 jours UTC', async t => {
  const password = 'isolated-audience-fixture';
  const repo = memoryRepository();
  const api = await server(t, repo, { adminEmail: 'admin@example.test', adminPasswordHash: await hashPassword(password) });
  assert.equal((await api('/admin/audience')).status, 401);
  for (const body of [{}, { event: 'unknown' }, { event: 'cv', email: 'x' }, { event: ['home'] }]) {
    assert.equal((await api('/audience', 'POST', body)).status, 400);
  }
  for (const header of ['DNT', 'Sec-GPC']) {
    assert.equal((await api('/audience', 'POST', { event: 'home' }, undefined, { [header]: '1' })).status, 204);
  }
  const login = await api('/auth/login', 'POST', { email: 'admin@example.test', password });
  const { token } = await login.json();
  assert.equal((await api('/admin/audience?days=999', 'GET', undefined, token)).status, 400);
  const early = new Date(Date.now() - 12 * 86400000).toISOString().slice(0, 10);
  await repo.countAudience(early, 'dev');
  for (const event of ['maintenance', 'cv', 'cv', 'linkedin', 'certificate']) {
    assert.equal((await api('/audience', 'POST', { event })).status, 204);
  }
  for (const period of [7, 30]) {
    const { data } = await (await api('/admin/audience?days=' + period, 'GET', undefined, token)).json();
    assert.equal(data.days.length, period);
    assert.equal(data.totals.home, 0);
    assert.equal(data.totals.cv, 2);
    assert.equal(data.totals.dev, period === 7 ? 0 : 1);
    assert.equal(data.totals.maintenance, 1);
    assert.equal(data.days.at(-1).visits, 1);
    assert.equal(data.totals.contactForm, 0);
  }
});
