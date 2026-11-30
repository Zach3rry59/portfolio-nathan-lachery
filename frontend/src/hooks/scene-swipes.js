import { clamp } from './navigation.js';

export function attachSceneSwipes(stage, getPosition, seek) {
  let gesture;

  function cancel() {
    if (gesture?.navigating) seek(gesture.startScene);
    gesture = null;
  }

  function start(event) {
    if (event.touches.length !== 1) { cancel(); return; }
    const target = event.target;
    if (target.closest('dialog, input, textarea, select, [contenteditable="true"]')) return;
    const reader = target.closest('.scene-reader');
    if (!reader) return;
    const touch = event.touches[0];
    gesture = {
      x: touch.clientX, y: touch.clientY, startScene: Math.round(getPosition()),
      height: reader.clientHeight,
      canReadDown: reader.scrollTop + reader.clientHeight < reader.scrollHeight - 2,
      canReadUp: reader.scrollTop > 2,
      navigating: false,
    };
  }

  function distance(touch) {
    return gesture.y - touch.clientY;
  }

  function move(event) {
    if (!gesture) return;
    if (event.touches.length !== 1) { cancel(); return; }
    const touch = event.touches[0];
    if (!gesture.navigating) {
      const dx = touch.clientX - gesture.x, dy = touch.clientY - gesture.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
      const horizontal = Math.abs(dx) > Math.abs(dy);
      // Keep the entire gesture with its owner, even when a native scroll reaches the edge.
      if (horizontal || (dy < 0 ? gesture.canReadDown : gesture.canReadUp)) {
        if (horizontal && event.cancelable) event.preventDefault();
        gesture = null;
        return;
      }
      gesture.navigating = true;
      gesture.span = clamp(gesture.height * .55, 150, 300);
    }
    if (event.cancelable) event.preventDefault();
    seek(gesture.startScene + clamp(distance(touch) / gesture.span, -1, 1));
  }

  function end(event) {
    if (gesture?.navigating && event.changedTouches.length && !event.touches.length) {
      const delta = distance(event.changedTouches[0]);
      const threshold = Math.min(60, gesture.span * .25);
      seek(gesture.startScene + (Math.abs(delta) >= threshold ? Math.sign(delta) : 0));
    }
    gesture = null;
  }

  stage.addEventListener('touchstart', start, { passive: true });
  stage.addEventListener('touchmove', move, { passive: false });
  stage.addEventListener('touchend', end);
  stage.addEventListener('touchcancel', cancel);
  return () => {
    stage.removeEventListener('touchstart', start);
    stage.removeEventListener('touchmove', move);
    stage.removeEventListener('touchend', end);
    stage.removeEventListener('touchcancel', cancel);
  };
}
