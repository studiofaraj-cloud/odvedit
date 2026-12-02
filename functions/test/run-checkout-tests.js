/**
 * Runs checkoutSession.emulator.test.js against a Firestore emulator and
 * always stops the emulator afterwards (`npm run test:checkout` in functions/).
 *
 * `firebase emulators:exec` leaves the Java emulator running on Windows when it
 * exits, so the next run fails with "port taken". Here the emulator is started
 * with `emulators:start` and its whole process tree is stopped at the end.
 */
const { spawn, spawnSync } = require('node:child_process');
const net = require('node:net');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..', '..');
const CONFIG = path.join('functions', 'test', 'firebase.emulator.json');
const TEST = path.join(__dirname, 'checkoutSession.emulator.test.js');
const PORT = require('./firebase.emulator.json').emulators.firestore.port;
const PROJECT = 'demo-odv';
const READY_TIMEOUT_MS = 90000;
const isWindows = process.platform === 'win32';

const portInUse = (port) => new Promise((resolve) => {
    const socket = net.connect({ port, host: '127.0.0.1' });
    socket.once('connect', () => { socket.destroy(); resolve(true); });
    socket.once('error', () => resolve(false));
});

let emulator = null;
let emulatorExited = null;

function stopEmulator() {
    if (!emulator || emulator.exitCode !== null) return emulatorExited || Promise.resolve();
    if (isWindows) {
        // The root is a cmd.exe shell: /T also stops firebase's node and the Java emulator.
        spawnSync('taskkill', ['/pid', String(emulator.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
        try { process.kill(-emulator.pid, 'SIGINT'); } catch (e) { /* already gone */ }
    }
    return emulatorExited;
}

async function main() {
    if (await portInUse(PORT)) {
        console.error(`Port ${PORT} is already in use: stop the process listening on it (a leftover Firestore emulator?) and retry.`);
        return 1;
    }

    console.log(`Starting the Firestore emulator on port ${PORT}...`);
    emulator = spawn('firebase', ['emulators:start', '--config', CONFIG, '--only', 'firestore', '--project', PROJECT], {
        cwd: ROOT,
        shell: isWindows,
        detached: !isWindows,
        stdio: ['ignore', 'pipe', 'pipe']
    });
    emulatorExited = new Promise((resolve) => emulator.once('exit', resolve));

    let output = '';
    const ready = await new Promise((resolve) => {
        const timer = setTimeout(() => resolve(false), READY_TIMEOUT_MS);
        const onData = (chunk) => {
            output += chunk;
            if (/All emulators ready/i.test(output)) { clearTimeout(timer); resolve(true); }
        };
        emulator.stdout.on('data', onData);
        emulator.stderr.on('data', onData);
        emulator.once('exit', () => { clearTimeout(timer); resolve(false); });
    });
    if (!ready) {
        console.error('The Firestore emulator did not start:\n' + output.slice(-2000));
        return 1;
    }

    const run = spawnSync(process.execPath, [TEST], {
        cwd: ROOT,
        stdio: 'inherit',
        env: { ...process.env, FIRESTORE_EMULATOR_HOST: `127.0.0.1:${PORT}`, GCLOUD_PROJECT: PROJECT }
    });
    return run.status === null ? 1 : run.status;
}

process.on('SIGINT', () => { stopEmulator().then(() => process.exit(130)); });

main()
    .catch((err) => { console.error(err); return 1; })
    .then(async (code) => {
        await stopEmulator();
        process.exit(code);
    });
