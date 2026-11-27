import test from 'node:test';
import assert from 'node:assert/strict';
import { attachSceneSwipes } from '../src/hooks/scene-swipes.js';

function stageFixture({ scrollTop = 0, overflow = 0, carousel = false } = {}) {
  const reader = { clientWidth: 390, clientHeight: 700, scrollHeight: 700 + overflow, scrollTop };
  const target = { closest: selector => selector === '.scene-reader' ? reader : selector === '.carousel-stage' && carousel };
  const listeners = new Map(), positions = [];
  const stage = {
    addEventListener: (name, fn) => listeners.set(name, fn),
    removeEventListener: name => listeners.delete(name),
  };
  const detach = attachSceneSwipes(stage, () => 2, value => positions.push(value));
  function fire(type, x = 0, y = 0, count = 1) {
    const point = { clientX: x, clientY: y };
    const event = {
      target, touches: Array(count).fill(point), changedTouches: [point], cancelable: true,
      preventDefault() { this.defaultPrevented = true; },
    };
    listeners.get(type)?.(event);
    return Boolean(event.defaultPrevented);
  }
  fire('touchstart');
  return { fire, positions, reader, detach };
}

test('un geste suit le doigt, puis avance ou recule d’une seule scène selon son axe', () => {
  for (const [x, y, next] of [[120, 4, 3], [-120, 4, 1], [4, -120, 3], [4, 120, 1]]) {
    const { fire, positions } = stageFixture();
    assert.equal(fire('touchmove', x / 2, y / 2), true);
    assert.ok(Math.abs(positions[0] - 2) > 0 && Math.abs(positions[0] - 2) < 1);
    fire('touchmove', x, y);
    fire('touchend', x, y, 0);
    assert.equal(positions.at(-1), next);
  }
});

test('un geste court, annulé ou interrompu par un deuxième doigt revient à sa scène', () => {
  for (const [type, count] of [['touchend', 0], ['touchcancel', 0], ['touchstart', 2], ['touchmove', 2]]) {
    const { fire, positions, detach } = stageFixture();
    assert.equal(fire('touchmove', 3), false);
    fire('touchmove', 20);
    fire(type, 20, 0, count);
    assert.equal(positions.at(-1), 2);
    detach();
    assert.equal(fire('touchmove', 100), false);
  }
});

test('un mouvement vertical commencé en lecture reste natif même en atteignant le bas', () => {
  const { fire, positions, reader } = stageFixture({ overflow: 240 });
  assert.equal(fire('touchmove', 0, -30), false);
  reader.scrollTop = 240;
  assert.equal(fire('touchmove', 0, -150), false);
  fire('touchend', 0, -150, 0);
  assert.deepEqual(positions, []);
  fire('touchstart');
  assert.equal(fire('touchmove', 0, -120), true);
  fire('touchend', 0, -120, 0);
  assert.equal(positions.at(-1), 3);
});

test('la carte garde le geste horizontal et une scène longue peut être quittée par le côté', () => {
  const card = stageFixture({ carousel: true, overflow: 200 });
  assert.equal(card.fire('touchmove', 110, -8), false);
  assert.deepEqual(card.positions, []);
  const scene = stageFixture({ scrollTop: 50, overflow: 200 });
  assert.equal(scene.fire('touchmove', 110, -8), true);
  scene.fire('touchend', 110, -8, 0);
  assert.equal(scene.positions.at(-1), 3);
});
