import { pair, noSelf, noDuplicates, noReverse, uniquePairs } from './index.js';
// import { pair, noSelf, noDuplicates, noReverse, uniquePairs } from 'list-pairs';

// Array of numbers
const numbers = [1, 2, 3];

const numberPairs = await uniquePairs(numbers);
console.log('Number Pairs:', numberPairs);

// Alternatively you can have more control using the individual functions
const allPairs = await pair(numbers);
console.log('All Pairs:', allPairs);

const noSelfPairs = noSelf(allPairs);
console.log('No Self Pairs:', noSelfPairs);

const noDuplicatePairs = noDuplicates(noSelfPairs);
console.log('No Duplicate Pairs:', noDuplicatePairs);

const finalPairs = noReverse(noDuplicatePairs);
console.log('Final Unique Pairs:', finalPairs);

// You can also chain them directly
const chainedNumberPairs = await pair(numbers)
  .then(noSelf)
  .then(noDuplicates)
  .then(noReverse);
console.log('Chained Unique Pairs:', chainedNumberPairs);

console.log('---');

// Array of objects
// Do the same with objects
const objects = [{ a: 1 }, { b: 2 }, { c: 3 }];

const objectPairs = await uniquePairs(objects);
console.log('Object Pairs:', objectPairs);

// Here using the individual functions
const chainedObjectPairs = await pair(objects)
  .then(noSelf)
  .then(noDuplicates)
  .then(noReverse);
console.log('Chained Unique Pairs:', chainedObjectPairs);
