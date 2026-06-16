/* utilidades */
function normalizar(str = '') {
  return String(str).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}
