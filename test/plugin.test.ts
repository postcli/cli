import { describe, it } from 'node:test';
import assert from 'node:assert';
import { discoverPlugins } from '../src/plugin.js';

describe('discoverPlugins', () => {
  it('returns an array', async () => {
    const plugins = await discoverPlugins();
    assert.ok(Array.isArray(plugins));
  });

  it('discovers @postcli/substack when linked', async () => {
    const plugins = await discoverPlugins();
    const substack = plugins.find(p => p.name === 'substack');
    assert.ok(substack, 'substack plugin should be discovered');
    assert.strictEqual(typeof substack.registerCommands, 'function');
    assert.strictEqual(typeof substack.startMcpServer, 'function');
  });

  it('plugin names have no scope prefix', async () => {
    const plugins = await discoverPlugins();
    for (const p of plugins) {
      assert.ok(!p.name.includes('@'), `plugin name "${p.name}" should not contain @`);
      assert.ok(!p.name.includes('/'), `plugin name "${p.name}" should not contain /`);
    }
  });
});
