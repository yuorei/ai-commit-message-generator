import { spawn } from 'node:child_process';

export interface CliOptions {
  provider: 'codex' | 'claude';
  executable: string;
  model: string;
  effort: string;
  cwd: string;
  prompt: string;
  signal: AbortSignal;
}

export async function generateWithCli(options: CliOptions): Promise<string> {
  const { provider, executable, model, effort, cwd, prompt, signal } = options;
  const args = provider === 'codex'
    ? ['exec', '--sandbox', 'read-only', '-c', 'approval_policy="never"', '--ephemeral', '--color', 'never']
    : ['--print', '--output-format', 'text', '--tools', '', '--no-session-persistence'];
  if (model.trim()) args.push('--model', model.trim());
  if (effort) {
    if (provider === 'codex') args.push('-c', `model_reasoning_effort=${JSON.stringify(effort)}`);
    else args.push('--effort', effort);
  }
  if (provider === 'codex') args.push('-');
  return new Promise((resolve, reject) => {
    const child = spawn(executable, args, { cwd, signal, stdio: ['pipe', 'pipe', 'pipe'] });
    let output = '';
    let errors = '';
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk: string) => { output += chunk; });
    child.stderr.on('data', (chunk: string) => { errors += chunk; });
    child.stdin.on('error', () => { /* The process may exit before consuming stdin. */ });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code !== 0) reject(new Error(`${provider} の実行に失敗しました (${code ?? '中断'}): ${errors.trim() || output.trim() || '詳細なし'}`));
      else resolve(output);
    });
    child.stdin.end(prompt);
  });
}
