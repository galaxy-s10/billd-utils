import { strictEqual } from 'node:assert';

import { replaceKeyFromValue } from '../src/js/utils';

['$&', 'US$$5', 'a$`b', "$'"].forEach((name) => {
  strictEqual(replaceKeyFromValue('Hello {name}!', { name }), `Hello ${name}!`);
});

strictEqual(replaceKeyFromValue('{a.b} {aXb}', { 'a.b': '1' }), '1 {aXb}');
strictEqual(replaceKeyFromValue('{(x)}', { '(x)': '1' }), '1');
strictEqual(replaceKeyFromValue('{[x}', { '[x': '1' }), '1');
strictEqual(replaceKeyFromValue('{0}', { 0: 5 }), '5');
strictEqual(replaceKeyFromValue('{Name} {NAME}', { name: 'A' }), 'A A');
strictEqual(replaceKeyFromValue('{fn}', { fn: () => 'ok' }), 'ok');
