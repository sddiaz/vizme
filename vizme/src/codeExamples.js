import { codeExamplesPatterns } from './codeExamplesPatterns.js';
import { codeExamplesStructures } from './codeExamplesStructures.js';
import { codeExamplesA } from './codeExamplesA.js';
import { codeExamplesB } from './codeExamplesB.js';
import { codeExamplesC } from './codeExamplesC.js';

export const codeExamples = {
  ...codeExamplesA,
  ...codeExamplesB,
  ...codeExamplesC,
  ...codeExamplesStructures,
  ...codeExamplesPatterns,
};
