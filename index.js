export function pair(array) {
  return Promise.resolve(array.flatMap((x) => array.map((y) => [x, y])));
}

export function noSelf(pairs) {
  return pairs.filter(([x, y]) => JSON.stringify(x) !== JSON.stringify(y));
}

export function noDuplicates(pairs) {
  return pairs.filter((pair, index) => {
    const stringified = JSON.stringify(pair);
    return pairs.findIndex((p) => JSON.stringify(p) === stringified) === index;
  });
}

export function noReverse(pairs) {
  const results = [];
  while (pairs.length != 0) {
    const pair = pairs.shift();
    results.push(pair);
    const copy = JSON.parse(JSON.stringify(pair));
    const reversed = copy.reverse();
    pairs = pairs.filter((p) => JSON.stringify(p) !== JSON.stringify(reversed));
  }
  return results;
}

export function uniquePairs(array) {
  return pair(array).then(noSelf).then(noDuplicates).then(noReverse);
}
