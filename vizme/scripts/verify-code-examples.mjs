import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { codeExamples } from '../src/codeExamples.js';
import { topics } from '../src/topicCatalog.js';
import { sortingCode } from '../src/sortingCode.js';

const directory = mkdtempSync(join(tmpdir(), 'vizme-code-'));
const failures = [];
let checked = 0;
const entries = [
  ...topics.map((topic) => ({ id: topic.id, example: codeExamples[topic.id] })),
  ...Object.entries(sortingCode).map(([id, main]) => ({ id: `sorting-${id}`, example: { main } })),
];
try {
  for (const topic of entries) {
    const example = topic.example;
    if (!example) {
      failures.push(`${topic.id}: missing code examples`);
      continue;
    }
    for (const section of ['main']) {
      for (const [language, extension] of [
        ['cpp', 'cpp'],
        ['python', 'py'],
        ['typescript', 'ts'],
      ]) {
        const code = example[section]?.code?.[language];
        if (!code?.trim()) {
          failures.push(`${topic.id}/${section}/${language}: missing code`);
          continue;
        }
        const filename = join(directory, `${topic.id}-${section}.${extension}`);
        writeFileSync(filename, code);
        const command =
          language === 'cpp'
            ? 'clang++'
            : language === 'python'
              ? 'python3'
              : join(process.cwd(), 'node_modules/.bin/tsc');
        const args =
          language === 'cpp'
            ? ['-std=c++20', '-fsyntax-only', filename]
            : language === 'python'
              ? [
                  '-c',
                  'import sys; source=open(sys.argv[1]).read(); exec(compile("from __future__ import annotations\\n"+source, sys.argv[1], "exec"))',
                  filename,
                ]
              : [
                  '--ignoreConfig',
                  '--noEmit',
                  '--strict',
                  '--target',
                  'es2022',
                  '--lib',
                  'es2022',
                  filename,
                ];
        const result = spawnSync(command, args, { encoding: 'utf8', timeout: 20000 });
        checked += 1;
        if (result.status !== 0)
          failures.push(
            `${topic.id}/${section}/${language}:\n${result.stderr || result.stdout || result.error}`,
          );
      }
    }
  }
} finally {
  rmSync(directory, { recursive: true, force: true });
}
if (failures.length) {
  console.error(failures.join('\n\n'));
  process.exitCode = 1;
} else {
  console.log(
    `Checked ${checked} C++, Python, and TypeScript snippets across ${entries.length} examples.`,
  );
}
