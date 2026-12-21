import { execFile, spawn, execSync } from 'node:child_process';

const PROJECT_ID = 'demo-zeevanna-role-tests';
const FIRESTORE_PORT = 8080;
const MAX_WAIT_MS = 60000;
const POLL_INTERVAL_MS = 1000;

function waitForPort(port, maxWaitMs) {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    function check() {
      const socket = new net.Socket();
      socket.setTimeout(1000);
      socket.once('connect', () => { socket.destroy(); resolve(); });
      socket.once('error', () => {
        socket.destroy();
        if (Date.now() - start > maxWaitMs) {
          reject(new Error(`Port ${port} not available after ${maxWaitMs}ms`));
        } else {
          setTimeout(check, POLL_INTERVAL_MS);
        }
      });
      socket.connect(port, '127.0.0.1');
    }
    check();
  });
}

async function main() {
  console.log('Starting Firebase Emulator...');

  const emulator = spawn('npx.cmd', [
    'firebase', 'emulators:start',
    '--only', 'firestore',
    '--project', PROJECT_ID
  ], {
    cwd: process.cwd(),
    windowsHide: true,
  });

  let emulatorOutput = '';
  emulator.stdout.on('data', (d) => { emulatorOutput += d.toString(); });
  emulator.stderr.on('data', (d) => { emulatorOutput += d.toString(); });

  emulator.on('error', (err) => {
    console.error('Emulator spawn error:', err.message);
  });

  try {
    await waitForPort(FIRESTORE_PORT, MAX_WAIT_MS);
    console.log('Emulator is ready on port', FIRESTORE_PORT);
    console.log('Running tests...\n');

    execSync('node --test tests/rules/*.test.js', {
      stdio: 'inherit',
      cwd: process.cwd(),
      env: { ...process.env, FIRESTORE_EMULATOR_HOST: `127.0.0.1:${FIRESTORE_PORT}` },
    });

    console.log('\nAll tests completed.');
  } catch (err) {
    console.error(`\nTest execution failed: ${err.message}`);
    process.exitCode = 1;
  } finally {
    console.log('Stopping emulator...');
    try { emulator.kill('SIGTERM'); } catch (_) {}
    await new Promise((r) => setTimeout(r, 2000));
    try { if (!emulator.killed) emulator.kill('SIGKILL'); } catch (_) {}
    console.log('Emulator stopped.');
  }
}

main().catch((err) => {
  console.error('Fatal:', err.message);
  process.exitCode = 1;
});