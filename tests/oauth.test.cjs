const assert = require('node:assert/strict');
const { after, beforeEach, test } = require('node:test');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const Module = require('node:module');
const os = require('node:os');
const path = require('node:path');

const root = path.join(__dirname, '..');
const output = fs.mkdtempSync(path.join(os.tmpdir(), 'users-garden-oauth-'));
after(() => fs.rmSync(output, { recursive: true, force: true }));
const config = path.join(output, 'tsconfig.json');
fs.writeFileSync(config, JSON.stringify({
  extends: path.join(root, 'tsconfig.json'),
  compilerOptions: { noEmit: false, incremental: false, allowJs: true, checkJs: false, module: 'Node16', moduleResolution: 'Node16', jsx: 'react-jsx', rootDir: root, outDir: path.join(output, 'compiled'), typeRoots: [path.join(root, 'node_modules/@types')] },
  include: [path.join(root, 'pages/oauth.tsx'), path.join(root, 'next-env.d.ts')],
}));
const compiler = path.join(path.dirname(require.resolve('typescript/package.json')), 'bin', 'tsc');
execFileSync(process.execPath, [compiler, '--project', config], { stdio: 'inherit' });

const resolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
  const alias = /^@(common|modules)\/(.*)$/.exec(request);
  if (alias) return resolve.call(this, path.join(output, 'compiled', alias[1], alias[2]), ...rest);
  return resolve.call(this, request.startsWith('react') ? require.resolve(request, { paths: [root] }) : request, ...rest);
};

process.env.API_AES_KEY = '0123456789abcdef0123456789abcdef';
process.env.API_IV_KEY = Buffer.from('fedcba9876543210').toString('base64');
const aes = require(path.join(output, 'compiled/modules/aes.js'));
const aesjs = aes.default ?? aes;
const { getServerSideProps, default: Page } = require(path.join(output, 'compiled/pages/oauth.js'));

const KEY = 'INT-01234567-89ab-cdef-0123-DEV-fedcba98-7654-3210-fedc';
const encrypt = (text) => {
  const cipher = new aesjs.ModeOfOperation.ctr(aesjs.utils.utf8.toBytes(process.env.API_AES_KEY), new aesjs.Counter([...Buffer.from(process.env.API_IV_KEY, 'base64')]));
  return aesjs.utils.hex.fromBytes(cipher.encrypt(aesjs.utils.utf8.toBytes(text)));
};

let asked;
beforeEach(() => {
  asked = [];
  global.fetch = async (url, { headers }) => {
    asked.push(headers['X-API-KEY']);
    return { json: async () => (headers['X-API-KEY'] === KEY ? { viewer: { id: 'viewer' } } : { error: true }) };
  };
});
async function open(key) {
  const headers = {};
  const result = await getServerSideProps({ query: { key }, res: { setHeader: (name, value) => (headers[name] = value) } });
  return { result, headers };
}
const HOME = { redirect: { permanent: false, destination: '/' } };

test('signs in with a working key and returns only a redirect', async () => {
  const { result, headers } = await open(encrypt(KEY));
  assert.deepEqual(result, HOME);
  assert.equal(headers['Set-Cookie'], `gardening_session=${KEY}; Path=/; Secure; SameSite=Lax`);
  assert.equal(headers['Cache-Control'], 'private, no-store');
  assert.equal(Page(), null);
});

test('never reveals what other text decrypts to, and never sends it to the API', async () => {
  const secret = encrypt('a private value encrypted with the same key');
  const altered = encrypt(KEY).replace(/^../, '00');
  for (const value of [secret, '00'.repeat(55), altered, encrypt(`${KEY}\r\nSet-Cookie: a=b`), 'zz', 'abc', '', undefined, ['00', '11'], '00'.repeat(5000)]) {
    const { result, headers } = await open(value);
    assert.deepEqual(result, HOME);
    assert.equal(headers['Set-Cookie'], undefined);
  }
  assert.deepEqual(asked, []);
});

test('refuses a well-formed key that no account has, and an unreachable API', async () => {
  const unknown = encrypt(KEY.replace('01234567', '76543210'));
  assert.equal((await open(unknown)).headers['Set-Cookie'], undefined);
  assert.equal(asked.length, 1);
  global.fetch = async () => { throw new Error('offline'); };
  assert.equal((await open(encrypt(KEY))).headers['Set-Cookie'], undefined);
});
