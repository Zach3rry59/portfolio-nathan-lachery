import assert from 'node:assert/strict';
import test from 'node:test';
import { referenceCv } from '../../shared/cv.js';
import { relevantToProfile } from '../src/data/cv-focus.js';

test('les formations conservent leur ordre et le MEI a le même accent que le TSMI et le BTS', () => {
  const dates = profile => referenceCv.training.filter(entry => relevantToProfile(entry, profile)).map(entry => entry.date);
  assert.deepEqual(dates('industrie'), ['En cours', '2016', '2015', '2014', '1re année']);
  assert.deepEqual(dates('dev'), ['2024', '2022']);
});

test('les sigles sont des mots entiers et le détail précise un intitulé générique', () => {
  assert.ok(relevantToProfile({ title: 'Bac pro', detail: 'Maintenance des équipements industriels' }, 'industrie'));
  assert.ok(relevantToProfile({ title: 'Mécanicienne' }, 'industrie'));
  assert.ok(relevantToProfile({ title: 'Bac pro MEI' }, 'industrie'));
  assert.equal(relevantToProfile({ title: 'Meilleur projet' }, 'industrie'), false);
  assert.equal(relevantToProfile({ title: 'Développeur', detail: 'Maintenance du site' }, 'industrie'), false);
});
