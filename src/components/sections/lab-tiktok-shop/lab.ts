// Comportamiento compartido de /tiktok-shop/: sin animaciones con reduced-motion o Save-Data.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
export const motionOk = () => !reduce.matches && !saveData;
