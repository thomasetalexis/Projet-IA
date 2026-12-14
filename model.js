
function distance(a, b) {
  let sum = 0;

  for (let i = 0; i < a.length; i++) {
    const diff = a[i] - b[i];
    sum += diff * diff;
  }

  return Math.sqrt(sum);
}

function classify(samples, v, k, maxDistance) {
  if (samples.length < k) {
    throw new Error("Pas assez d'exemples");
  }

  // Calcul des distances sans modifier le tableau original
  const sorted = samples.map(sample => ({
    label: sample.label,
    d: distance(sample.v, v)
  }));

  // Tri des voisins par distance croissante
  sorted.sort((a, b) => a.d - b.d);

  // Sélection des k plus proches voisins
  const neighbors = sorted.slice(0, k);

  // Comptage des votes
  const votes = [0, 0, 0];

  for (const neighbor of neighbors) {
    votes[neighbor.label]++;
  }

  // Distance minimale
  const d = neighbors[0].d;

  // Recherche d'une majorité stricte
  let label = -1;

  for (let i = 0; i < 3; i++) {
    if (votes[i] > k / 2) {
      label = i;
      break;
    }
  }

  // Rejet si la distance dépasse le seuil
  if (d > maxDistance) {
    label = -1;
  }

  return { label, votes, d };
}

module.exports = { distance, classify };
