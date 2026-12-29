const FORME = /^\s*(?:(\d+)\s*min|(\d+)\s*h(?:\s*(\d+))?)\s*$/i;

export function lireDuree(texte) {
  if (typeof texte !== 'string') throw new RangeError('Durée attendue sous forme de texte');
  const m = FORME.exec(texte);
  if (!m) throw new RangeError(`Durée illisible : « ${texte} »`);
  if (m[1] !== undefined) return Number(m[1]);
  const minutes = m[3] === undefined ? 0 : Number(m[3]);
  if (minutes > 59) throw new RangeError(`Minutes supérieures à 59 : « ${texte} »`);
  return Number(m[2]) * 60 + minutes;
}
