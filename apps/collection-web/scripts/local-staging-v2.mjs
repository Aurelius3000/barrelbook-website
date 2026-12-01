// Local web app against barrelbook-staging-v2 at http://localhost:4182, the only staging-v2 origin
// the app accepts. Settings are read by Node's --env-file from the ignored .env.staging-v2.local.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const STAGING_V2_APP_ID = '1:387460631515:web:d70b9207059b90c55075fe';
const ORIGIN = 'http://localhost:4182';

const command = process.argv[2];
const env = process.env;
const problems = [
  !['dev', 'build', 'start'].includes(command) && 'command must be dev, build or start',
  env.NEXT_PUBLIC_FIREBASE_PROJECT_ID !== 'barrelbook-staging-v2' && 'NEXT_PUBLIC_FIREBASE_PROJECT_ID must be barrelbook-staging-v2',
  env.NEXT_PUBLIC_FIREBASE_APP_ID !== STAGING_V2_APP_ID && 'NEXT_PUBLIC_FIREBASE_APP_ID must be the staging-v2 web app',
  env.NEXT_PUBLIC_USE_FIREBASE_EMULATORS !== 'false' && 'NEXT_PUBLIC_USE_FIREBASE_EMULATORS must be false',
  env.BARRELBOOK_PILOT_ORIGIN !== ORIGIN && `BARRELBOOK_PILOT_ORIGIN must be ${ORIGIN}`,
].filter(Boolean);
if (problems.length) throw new Error(`This launcher requires the staging-v2 environment: ${problems.join('; ')}.`);

const args = [fileURLToPath(new URL('../node_modules/next/dist/bin/next', import.meta.url)), command];
if (command !== 'build') args.push('--port', '4182', '--hostname', 'localhost');
const child = spawn(process.execPath, args, {
  cwd: fileURLToPath(new URL('..', import.meta.url)), stdio: 'inherit',
  env: {
    ...env,
    BARRELBOOK_WEB_LOCAL_STAGING: 'true',
    NEXT_TELEMETRY_DISABLED: '1',
    // /api/pilot-access verifies sign-ins with this machine's Application Default Credentials.
    // Identity Toolkit refuses user credentials without a quota project, which the app shows as
    // "We couldn't verify your account".
    GOOGLE_CLOUD_QUOTA_PROJECT: env.GOOGLE_CLOUD_QUOTA_PROJECT || 'barrelbook-staging-v2',
  },
});
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
child.on('exit', code => process.exit(code ?? 0));
