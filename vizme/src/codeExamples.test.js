import { codeExamples } from './codeExamples';
import { topics } from './topicCatalog';

test('every topic has a main example in all three languages', () => {
  expect(Object.keys(codeExamples).sort()).toEqual(topics.map((topic) => topic.id).sort());
  for (const topic of topics) {
    const example = codeExamples[topic.id];
    for (const section of ['main']) {
      expect(example[section].name).toBeTruthy();
      expect(example[section].summary).toBeTruthy();
      for (const language of ['cpp', 'python', 'typescript']) {
        expect(example[section].code[language].trim().length).toBeGreaterThan(40);
      }
    }
  }
});
