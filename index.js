export function pair(array) {
  return Promise.resolve(array.flatMap((x) => array.map((y) => [x, y])));
}

export function noSelf(pairs) {
  return pairs.filter(([x, y]) => JSON.stringify(x) !== JSON.stringify(y));
}

export function noDuplicates(pairs) {
  const stringified = pairs.map((pair) => JSON.stringify(pair));
  const unique = [...new Set(stringified)];
  return unique.map((str) => JSON.parse(str));
}

export function noReverse(pairs) {
  const results = [];
  while (pairs.length != 0) {
    const pair = pairs.pop();
    results.push(pair);
    const reversed = pair.reverse();
    pairs = pairs.filter((p) => JSON.stringify(p) !== JSON.stringify(reversed));
  }
  return results.sort((a, b) => {
    const aStr = JSON.stringify(a);
    const bStr = JSON.stringify(b);
    return aStr < bStr ? -1 : aStr > bStr ? 1 : 0;
  });
}

export function uniquePairs(array) {
  return pair(array).then(noSelf).then(noDuplicates).then(noReverse);
}
