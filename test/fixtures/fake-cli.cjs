#!/usr/bin/env node
let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => { input += chunk; });
process.stdin.on('end', () => {
  if (input === 'fail') {
    process.stderr.write('authentication failed');
    process.exitCode = 1;
  } else {
    process.stdout.write(JSON.stringify({ args: process.argv.slice(2), input }));
  }
});
