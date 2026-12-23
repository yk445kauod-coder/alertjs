const test = require('node:test');
const assert = require('node:assert');
const { JSDOM } = require('jsdom');

const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));

function boot() {
  const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost/' });
  dom.window.matchMedia = () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  });
  global.window = dom.window;
  global.document = dom.window.document;

  delete require.cache[require.resolve('../index.js')];
  const alErt = require('../index.js');
  return { dom, alErt, doc: dom.window.document };
}

test('registers itself on window', () => {
  const { dom } = boot();
  assert.strictEqual(typeof dom.window.alErt.fire, 'function');
});

test('fire renders the title and the text', async () => {
  const { alErt, doc } = boot();
  alErt.fire({ title: 'Delete', text: 'This cannot be undone', language: 'en' });
  await tick();

  assert.strictEqual(doc.querySelector('.al-ert-title').textContent, 'Delete');
  assert.strictEqual(doc.querySelector('.al-ert-text').textContent, 'This cannot be undone');
  assert.ok(doc.querySelector('.al-ert-container'));
});

test('the confirm button resolves isConfirmed', async () => {
  const { alErt, doc } = boot();
  const answer = alErt.fire({ title: 'Save?', language: 'en' });
  await tick();

  doc.querySelector('.al-ert-button.confirm').click();

  assert.deepStrictEqual(await answer, { isConfirmed: true });
});

test('the deny button resolves isDenied', async () => {
  const { alErt, doc } = boot();
  const answer = alErt.fire({ title: 'Save?', showDenyButton: true, language: 'en' });
  await tick();

  doc.querySelector('.al-ert-button.deny').click();

  assert.deepStrictEqual(await answer, { isDenied: true });
});

test('the cancel button resolves a dismissal', async () => {
  const { alErt, doc } = boot();
  const answer = alErt.fire({ title: 'Save?', showCancelButton: true, language: 'en' });
  await tick();

  doc.querySelector('.al-ert-button.cancel').click();

  assert.deepStrictEqual(await answer, { isDismissed: true, dismiss: 'cancel' });
});

async function waitFor(condition, timeout = 2000) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    if (condition()) return true;
    await tick(10);
  }
  return false;
}

test('Arabic is right to left, English is not', async () => {
  const { alErt, doc } = boot();
  alErt.fire({ title: 'مرحبا' });
  await tick();

  const arabic = doc.querySelector('.al-ert-container');
  assert.ok(arabic);
  assert.ok(!arabic.className.includes('ltr'), 'Arabic must not be marked ltr');

  alErt.close();
  assert.ok(await waitFor(() => doc.querySelectorAll('.al-ert-container').length === 0),
    'closing must remove the container');

  alErt.fire({ title: 'Hello', language: 'en' });
  await tick();
  assert.ok(doc.querySelector('.al-ert-container').className.includes('ltr'));
});

test('the success shortcut sets the success icon', async () => {
  const { alErt, doc } = boot();
  alErt.success('Done', 'Saved', { language: 'en' });
  await tick();

  assert.ok(doc.querySelector('.al-ert-icon.success'));
});

