import { garis, TINTA } from '../pena.js';
export const ukuran = [400, 400];
export function gambar(g) { for (const t of [[[70, 70], [330, 330]], [[330, 70], [70, 330]]]) { garis(g, t, TINTA, 80); garis(g, t, '#ff3b4e', 52); garis(g, t, '#ff8d97', 12); } }
