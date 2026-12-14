// Calibrated projection for the @svg-maps/india viewBox (612 x 696).
// x is linear in longitude; y is Mercator in latitude (fitted on Chandigarh and Kanyakumari).
const X_PER_DEG = 20.88;
const LON0 = 68.1;
const K = -1201.66;
const B = 837.83;

export function project(lat: number, lng: number) {
  const x = (lng - LON0) * X_PER_DEG;
  const m = Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  const y = K * m + B;
  return { x, y };
}
