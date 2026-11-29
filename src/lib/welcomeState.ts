// Shared client session state coordinating WelcomeCurtain -> HeroPortraitStage handoff

let welcomeCompleted = false;
const listeners = new Set<() => void>();

export function isWelcomeCompleted(): boolean {
  return welcomeCompleted;
}

export function markWelcomeCompleted(): void {
  if (welcomeCompleted) return;
  welcomeCompleted = true;
  listeners.forEach((fn) => fn());
  listeners.clear();
}

export function onWelcomeCompleted(cb: () => void): () => void {
  if (welcomeCompleted) {
    cb();
    return () => {};
  }
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}
