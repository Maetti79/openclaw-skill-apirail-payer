#!/usr/bin/env node
/**
 * apirail.mjs
 *
 * CLI wrapper around @apirail/payer-sdk
 *
 * Env:
 *  - APIRAIL_BASE_URL
 *  - APIRAIL_WALLET_ID
 *  - APIRAIL_PAYMENT_MODE (native|masumi)
 */

function die(msg, code = 1) {
  console.error(msg);
  process.exit(code);
}

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'true';
      args[k] = v;
    } else {
      args._.push(a);
    }
  }
  return args;
}

async function loadSdk() {
  try {
    const mod = await import('@apirail/payer-sdk');
    return mod;
  } catch (e) {
    die(
      "Missing dependency '@apirail/payer-sdk'. Install it once:\n" +
        "  cd /Users/dennismittmann/.openclaw/workspace && npm install @apirail/payer-sdk\n" +
        "Then re-run this command.\n\n" +
        `Original error: ${e?.message || e}`
    );
  }
}

function getConfig() {
  const baseUrl = process.env.APIRAIL_BASE_URL;
  const walletId = process.env.APIRAIL_WALLET_ID;
  const paymentMode = process.env.APIRAIL_PAYMENT_MODE || 'native';

  if (!baseUrl) die('Missing env APIRAIL_BASE_URL');
  if (!walletId) die('Missing env APIRAIL_WALLET_ID');
  if (!['native', 'masumi'].includes(paymentMode)) die('Invalid APIRAIL_PAYMENT_MODE (use native|masumi)');

  return { baseUrl, walletId, paymentMode };
}

function printApis(apis) {
  // compact, stable-ish output
  for (const a of apis) {
    const id = a.id;
    const method = (a.method || '').toUpperCase().padEnd(6);
    const price = String(a.basePrice ?? '').padEnd(8);
    const name = (a.name || '').slice(0, 60);
    console.log(`${id}  ${method}  ${price}  ${name}`);
  }
}

async function main() {
  const argv = process.argv.slice(2);
  const cmd = argv[0];
  const args = parseArgs(argv.slice(1));

  if (!cmd || ['-h', '--help', 'help'].includes(cmd)) {
    console.log(
      [
        'apirail.mjs - ApiRail payer CLI',
        '',
        'Usage:',
        '  node skills/apirail-payer/scripts/apirail.mjs list-apis',
        '  node skills/apirail-payer/scripts/apirail.mjs call <apiRouteId> --json <payload-json>',
        '',
        'Env:',
        '  APIRAIL_BASE_URL',
        '  APIRAIL_WALLET_ID',
        '  APIRAIL_PAYMENT_MODE=native|masumi',
      ].join('\n')
    );
    process.exit(0);
  }

  const { PayerSDK } = await loadSdk();
  const { baseUrl, walletId, paymentMode } = getConfig();

  const payer = new PayerSDK({ baseUrl, walletId, paymentMode });

  if (cmd === 'list-apis' || cmd === 'list' || cmd === 'routes') {
    const apis = await payer.getAvailableApis();
    printApis(apis);
    return;
  }

  if (cmd === 'call') {
    const apiRouteId = args._[0];
    if (!apiRouteId) die('Missing apiRouteId');

    let payload = undefined;
    if (args.json && args.json !== 'true') {
      try {
        payload = JSON.parse(args.json);
      } catch {
        die('Invalid JSON passed via --json');
      }
    }

    const res = await payer.callApi(apiRouteId, payload);
    process.stdout.write(JSON.stringify(res, null, 2) + '\n');
    process.exit(res.success ? 0 : 2);
  }

  die(`Unknown command: ${cmd}`);
}

main().catch((e) => {
  console.error(e?.stack || e);
  process.exit(1);
});
