import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { Readable } from 'node:stream'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { apply, __test } from '../index.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (name) => readFile(path.join(root, name), 'utf8')

const manifest = JSON.parse(await read('package.json'))
assert.equal(manifest.name, 'dsh-design-muse')
assert.equal(manifest.private, undefined)
assert.equal(manifest.license, 'MIT')
assert.equal(manifest.repository.url, 'git+https://github.com/design-muse-lab/dsh-design-muse.git')
assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml')
assert.equal(manifest.dsh.client.platform, 'web')
assert.equal(manifest.engines.dsh, '^0.4.0-rc.2')
assert.ok(manifest.exports['./client'])
assert.ok(manifest.exports['./icon'])
assert.ok(manifest.files.includes('client.js'))
for (const locale of ['zh', 'en']) {
  const data = JSON.parse(await read(`locale/${locale}.json`))
  assert.ok(data.meta.title.length > 0)
  assert.ok(data.meta.description.length > 20)
}
assert.match(await read('cordis.patch.yml'), /id: design-muse[\s\S]*name: dsh-design-muse/)
assert.ok((await stat(path.join(root, 'icon.svg'))).size < 256 * 1024)
assert.ok((await read('icon.svg')).includes('viewBox="0 0 36 36"'))

const clone = (value) => JSON.parse(JSON.stringify(value))
const sample = {
  concepts: [
    {
      title: '纸上归途',
      one_liner: '把每一次抵达，折成一封寄给城市的信。',
      insight: '年轻人需要一个仪式，确认自己仍然属于这里。',
      story: '以车票与信封为原型，把迁徙折进纸面，让平面图形随折叠产生路径。',
      visual_keywords: ['折痕', '车票', '经纬', '铅灰', '暖橙'],
      palette: [
        { name: '夜航蓝', hex: '#20364d', role: '主色' },
        { name: '月台黄', hex: '#e7b55f', role: '辅色' },
        { name: '信号橙', hex: '#d96945', role: '点缀色' },
        { name: '雾白', hex: '#f5f1e8', role: '背景色' },
      ],
      design_language: '大字距无衬线标题搭配手写站名，纸张保留折痕压凹。',
      copy: { headline: '每一程，都有回音', tagline: '把城市的距离，折成一封可达的信。', body: '在流动的日常里，留下一条属于自己的路线。' },
      applications: ['地铁站灯箱', '展览门票', '城市漫游手册'],
      next_step: '先做折叠海报的打样，验证图形在折叠前后都能成立。',
    },
  ],
}
sample.concepts.push(
  { ...cloneForSample(sample.concepts[0]), title: '纸外回声' },
  { ...cloneForSample(sample.concepts[0]), title: '城市折页' },
)

function cloneForSample(value) {
  return JSON.parse(JSON.stringify(value))
}

// Pure helpers.
assert.deepEqual(__test.extractJson('```json\n' + JSON.stringify(sample) + '\n```'), sample)
assert.deepEqual(__test.extractJson('Here is the result:\n' + JSON.stringify(sample) + '\nDone.'), sample)
assert.equal(__test.extractJson('not json'), null)
assert.equal(__test.normalizeConcepts(sample).length, 3)
const normalized = __test.normalizeConcepts({ concepts: [{ title: ' 练习 ', palette: ['#abc', '#123456'] }] })[0]
assert.equal(normalized.palette.length, 4)
assert.equal(normalized.palette[0].hex, '#AABBCC')
assert.equal(normalized.palette[1].hex, '#123456')
assert.equal(normalized.copy.headline, '练习')
assert.equal(__test.normalizeConcepts({ concepts: [] }).length, 0)
assert.throws(() => __test.sanitizeInput({ requirement: 'a' }), /至少/)
assert.equal(__test.sanitizeInput({ requirement: '设计一个礼盒', mode: 'evil', language: 'fr' }).mode, 'generate')
assert.equal(__test.sanitizeInput({ requirement: '设计一个礼盒', language: 'fr' }).language, 'zh')
assert.equal(__test.sanitizeInput({ requirement: '设计一个礼盒', count: 99 }).count, 3)
assert.match(__test.buildPrompts({ requirement: '设计一个礼盒', language: 'zh', mode: 'generate', exclude: [], seed: null }).user, /设计一个礼盒/)
assert.match(__test.buildPrompts({ requirement: 'design a box', language: 'en', mode: 'deepen', exclude: ['Old'], seed: { title: 'Old', one_liner: 'x' } }).user, /Deepen the chosen direction/)
assert.equal(__test.redactError('failed key=sk-1234567890abcdef'), 'failed key=[redacted]')

// Same-origin / owner fence.
const trustedReq = { socket: { remoteAddress: '127.0.0.1' }, headers: { host: '127.0.0.1:9999', origin: 'http://127.0.0.1:9999', 'sec-fetch-site': 'same-origin' } }
const owner = { principal: { kind: 'owner' } }
assert.equal(__test.isTrustedRequest(trustedReq, 'http://127.0.0.1:9999', owner), true)
assert.equal(__test.isTrustedRequest({ ...trustedReq, headers: { ...trustedReq.headers, host: 'localhost:9999', origin: 'http://localhost:9999' } }, 'http://127.0.0.1:9999', owner), true)
assert.equal(__test.isTrustedRequest({ ...trustedReq, headers: { ...trustedReq.headers, origin: 'http://evil.example' } }, 'http://127.0.0.1:9999', owner), false)
assert.equal(__test.isTrustedRequest({ ...trustedReq, headers: { ...trustedReq.headers, host: '127.0.0.1:9998', origin: 'http://127.0.0.1:9998' } }, 'http://127.0.0.1:9999', owner), false)
assert.equal(__test.isTrustedRequest({ ...trustedReq, headers: { ...trustedReq.headers, 'sec-fetch-site': 'cross-site' } }, 'http://127.0.0.1:9999', owner), false)
assert.equal(__test.isTrustedRequest(trustedReq, 'http://127.0.0.1:9999', { principal: { kind: 'guest' } }), false)
assert.equal(__test.isTrustedRequest({ ...trustedReq, socket: { remoteAddress: '10.0.0.2' } }, 'http://127.0.0.1:9999', owner), false)

// Full route path with a fake model: request -> validation -> model stream -> normalized JSON.
class MockRequest extends Readable {
  constructor(body, method = 'POST', headers = {}) {
    super()
    this.method = method
    this.headers = {
      host: '127.0.0.1:9999',
      origin: 'http://127.0.0.1:9999',
      'sec-fetch-site': 'same-origin',
      'content-type': 'application/json',
      ...headers,
    }
    this.socket = { remoteAddress: '127.0.0.1' }
    this.body = body
  }
  _read() {
    if (this.body !== undefined) this.push(Buffer.from(this.body))
    this.push(null)
  }
}
function mockResponse() {
  return {
    status: null, body: '', writableEnded: false, destroyed: false,
    writeHead(status) { this.status = status },
    end(chunk) { this.body = String(chunk ?? ''); this.writableEnded = true },
    on() {},
    removeListener() {},
  }
}
const routes = new Map()
let streamCalls = 0
const fakeLlm = {
  async listProviders() { return [{ id: 'fake', name: 'Fake' }] },
  async listModels() { return [{ id: 'model-1', name: 'Model 1' }] },
  stream(options) {
    streamCalls += 1
    assert.equal(options.provider, 'fake')
    assert.equal(options.model, 'model-1')
    return (async function* () {
      yield { type: 'text-delta', index: 0, text: JSON.stringify(sample) }
      yield { type: 'finish', reason: { kind: 'stop' } }
    })()
  },
}
const hostServices = {
  llm: fakeLlm,
  agentDefaultModel: { currentSelection: () => ({ provider: 'fake', model: 'model-1' }) },
}
const webCtx = {
  get: (name) => hostServices[name],
  effect: (fn) => fn(),
  webServer: {
    getOrigin: () => 'http://127.0.0.1:9999',
    register(route) { routes.set(route.path, route); return () => routes.delete(route.path) },
  },
}
apply({ inject: (_deps, callback) => callback(webCtx) })
assert.equal(routes.size, 2)
assert.ok(routes.has('/plugins/dsh-design-muse/status'))
assert.ok(routes.has('/plugins/dsh-design-muse/generate'))

const generateRoute = routes.get('/plugins/dsh-design-muse/generate')
const statusRoute = routes.get('/plugins/dsh-design-muse/status')

{
  const res = mockResponse()
  await generateRoute.handler(new MockRequest(JSON.stringify({ requirement: '为流动的城市展设计主视觉', language: 'zh' })), res, owner)
  assert.equal(res.status, 200)
  const payload = JSON.parse(res.body)
  assert.equal(payload.concepts.length, 3)
  assert.equal(payload.concepts[0].title, '纸上归途')
  assert.equal(payload.meta.provider, 'fake')
  assert.equal(payload.meta.model, 'model-1')
  assert.equal(streamCalls, 1)
}
{
  const res = mockResponse()
  await generateRoute.handler(new MockRequest(JSON.stringify({ requirement: 'a' })), res, owner)
  assert.equal(res.status, 400)
  assert.match(JSON.parse(res.body).error, /至少/)
  assert.equal(streamCalls, 1)
}
{
  const res = mockResponse()
  await generateRoute.handler(new MockRequest(JSON.stringify({ requirement: '为城市展设计主视觉' }), 'POST', { origin: 'http://evil.example' }), res, owner)
  assert.equal(res.status, 403)
  assert.equal(streamCalls, 1)
}
{
  const res = mockResponse()
  await generateRoute.handler(new MockRequest('', 'GET'), res, owner)
  assert.equal(res.status, 405)
}
{
  // A one-direction batch is retried once, then rejected rather than called a "3 directions" success.
  const originalLlm = hostServices.llm
  const before = streamCalls
  hostServices.llm = {
    async listProviders() { return [{ id: 'fake', name: 'Fake' }] },
    async listModels() { return [{ id: 'model-1', name: 'Model 1' }] },
    stream() {
      streamCalls += 1
      return (async function* () {
        yield { type: 'text-delta', index: 0, text: JSON.stringify({ concepts: [sample.concepts[0]] }) }
        yield { type: 'finish', reason: { kind: 'stop' } }
      })()
    },
  }
  const res = mockResponse()
  await generateRoute.handler(new MockRequest(JSON.stringify({ requirement: '为城市展设计主视觉', language: 'zh' })), res, owner)
  hostServices.llm = originalLlm
  assert.equal(res.status, 502)
  assert.match(JSON.parse(res.body).error, /只返回了 1 个/)
  assert.equal(streamCalls - before, 2)
}
{
  const res = mockResponse()
  await statusRoute.handler(new MockRequest('', 'GET', { origin: undefined }), res, owner)
  assert.equal(res.status, 200)
  assert.deepEqual(JSON.parse(res.body), { ready: true, provider: 'fake', model: 'model-1' })
}

// Client static contract checks.
const client = await read('client.js')
assert.match(client, /window\.__ModuleLoader__\.load\(/)
assert.match(client, /id: 'dsh-design-muse'/)
assert.equal((client.match(/require\(['"]([^'"]+)['"]\)/g) || []).join(','), "require('react')")
assert.ok(!client.includes('@deepseek-ai/dsh-client-ui-primitives'))
assert.ok(client.includes("ctx.slots.inject('main'"))
assert.ok(client.includes("ctx.slots.inject('sidebar.panellist'"))
assert.ok(client.includes('--dsw-alias-bg-base'))
assert.ok(client.includes('--dsw-alias-label-primary'))

console.log('design-muse validation passed: manifest, locales, helpers, route fence, full fake-model generation, client contract')
