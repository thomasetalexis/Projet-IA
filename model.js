// model.js

// v = [niveau normalisé, fréquence dominante normalisée,
//      8 fractions d'énergie].

function distance(a, b) {
  // Vérification des dimensions
  if (!Array.isArray(a) || !Array.isArray(b) ||
      a.length !== 10 || b.length !== 10) {
    throw new Error("Les vecteurs doivent contenir exactement 10 nombres.");
  }

  // Distance euclidienne
  let sum = 0;

  for (let i = 0; i < 10; i++) {
    const diff = a[i] - b[i];
    sum += diff * diff;
  }

  return Math.sqrt(sum);
}

function classify(samples, v, k, maxDistance) {
  // Vérification des paramètres
  if (!Array.isArray(samples)) {
    throw new Error("samples doit être un tableau.");
  }

  if (!Number.isInteger(k) || k <= 0) {
    throw new Error("k doit être un entier strictement positif.");
  }

  if (samples.length < k) {
    throw new Error("Nombre d'exemples inférieur à k.");
  }

  // Calcul des distances sans modifier samples
  const neighbors = samples.map(sample => ({
    label: sample.label,
    d: distance(sample.v, v)
  }));

  // Tri croissant des distances
  neighbors.sort((a, b) => a.d - b.d);

  // Sélection des k voisins les plus proches
  const closest = neighbors.slice(0, k);

  // Comptage des votes pour les trois classes
  const votes = [0, 0, 0];

  for (const neighbor of closest) {
    if (!Number.isInteger(neighbor.label) ||
        neighbor.label < 0 ||
        neighbor.label > 2) {
      throw new Error("Classe invalide : les labels doivent être 0, 1 ou 2.");
    }

    votes[neighbor.label]++;
  }

  // Distance du voisin le plus proche
  const d = closest[0].d;

  // Recherche d'une majorité strictement supérieure à 50 %
  let label = -1;

  for (let i = 0; i < votes.length; i++) {
    if (votes[i] > k / 2) {
      label = i;
      break;
    }
  }

  // Rejet si le voisin le plus proche est trop éloigné
  if (d > maxDistance) {
    label = -1;
  }

  return {
    label,
    votes,
    d
  };
}

// Exportation pour Node.js
module.exports = {
  distance,
  classify
};
