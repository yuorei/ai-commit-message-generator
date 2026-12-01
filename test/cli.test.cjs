const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { generateWithCli } = require('../dist/cli');
const executable = path.join(__dirname, 'fixtures', 'fake-cli.cjs');
const options = { executable, cwd: __dirname, model: 'example-model', effort: 'high', prompt: '差分', signal: new AbortController().signal };

test('Codex にモデル、effort と差分を渡す', async () => {
  const result = JSON.parse(await generateWithCli({ ...options, provider: 'codex' }));
  assert.deepEqual(result.args, ['exec', '--sandbox', 'read-only', '-c', 'approval_policy="never"', '--ephemeral', '--color', 'never', '--model', 'example-model', '-c', 'model_reasoning_effort="high"', '-']);
  assert.equal(result.input, '差分');
});

test('Claude にモデル、effort と差分を渡す', async () => {
  const result = JSON.parse(await generateWithCli({ ...options, provider: 'claude' }));
  assert.deepEqual(result.args, ['--print', '--output-format', 'text', '--tools', '', '--no-session-persistence', '--model', 'example-model', '--effort', 'high']);
  assert.equal(result.input, '差分');
});

test('未指定のモデルと effort は CLI の設定に任せる', async () => {
  const result = JSON.parse(await generateWithCli({ ...options, provider: 'claude', model: '', effort: '' }));
  assert.equal(result.args.includes('--model'), false);
  assert.equal(result.args.includes('--effort'), false);
});

test('CLI の失敗を通知できる', async () => {
  await assert.rejects(generateWithCli({ ...options, provider: 'codex', prompt: 'fail' }), /authentication failed/);
});
