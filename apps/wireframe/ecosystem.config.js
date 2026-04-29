const path = require('path')

const argEnvIndex = process.argv.indexOf('--env')
let argEnv = (argEnvIndex !== -1 && process.argv[argEnvIndex + 1]) || ''

const RUN_ENV_MAP = {
  local: { instances: 1, max_memory_restart: '500M' },
  dev:   { instances: 1, max_memory_restart: '500M' },
  prod:  { instances: 1, max_memory_restart: '1000M' },
}

if (!(argEnv in RUN_ENV_MAP)) {
  argEnv = 'prod'
}

const APP_DIR = __dirname
const ROOT = path.resolve(APP_DIR, '..', '..')
const NEXT_BIN = path.join(ROOT, 'node_modules', 'next', 'dist', 'bin', 'next')

const APPS = [
  { name: 'mcharge-wireframe', dir: 'apps/wireframe', port: 6030 },
  { name: 'mcharge-landing',   dir: 'apps/landing',   port: 6031 },
]

function makeApp({ name, dir, port }) {
  const cfg = RUN_ENV_MAP[argEnv]
  const baseEnv = (appEnv) => ({
    NODE_ENV: 'production',
    APP_ENV: appEnv,
    PORT: port,
  })

  return {
    name,
    cwd: path.join(ROOT, dir),
    script: NEXT_BIN,
    args: `start -p ${port}`,
    instances: cfg.instances,
    exec_mode: 'fork',
    watch: false,
    max_memory_restart: cfg.max_memory_restart,
    autorestart: true,
    time: true,
    merge_logs: true,
    out_file: path.join(ROOT, 'logs', `${name}-out.log`),
    error_file: path.join(ROOT, 'logs', `${name}-error.log`),
    env_local: baseEnv('local'),
    env_dev:   baseEnv('dev'),
    env_prod:  baseEnv('prod'),
  }
}

module.exports = {
  apps: APPS.map(makeApp),
}
