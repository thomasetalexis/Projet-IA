
function distance(a, b) {
  let sum = 0;

  for (let i = 0; i < 10; i++) {
    const diff = a[i] - b[i];
    sum += diff * diff;
  }

  return Math.sqrt(sum);
}

function classify(samples, v, k, maxDistance) {
  if (samples.length < k) {
    throw new Error("Nombre d'exemples insuffisant");
  }

  const sorted = samples.map(sample => ({
    label: sample.label,
    d: distance(sample.v, v)
  }));

  sorted.sort((a, b) => a.d - b.d);

  const neighbors = sorted.slice(0, k);

  const votes = [0, 0, 0];

  for (const neighbor of neighbors) {
    votes[neighbor.label]++;
  }

  const d = neighbors[0].d;

  let label = -1;

  for (let i = 0; i < 3; i++) {
    if (votes[i] > k / 2) {
      label = i;
      break;
    }
  }

  if (d > maxDistance) {
    label = -1;
  }

  return { label, votes, d };
}

module.exports = { distance, classify };
