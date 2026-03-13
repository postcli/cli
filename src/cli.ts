#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import { discoverPlugins } from './plugin.js';

async function main() {
  const plugins = await discoverPlugins();

  // Handle --mcp <platform> before commander
  const mcpIdx = process.argv.indexOf('--mcp');
  if (mcpIdx !== -1) {
    const platform = process.argv[mcpIdx + 1];
    if (!platform) {
      console.error(chalk.red('Usage: postcli --mcp <platform>'));
      console.error(chalk.dim(`Available: ${plugins.map(p => p.name).join(', ') || '(no plugins installed)'}`));
      process.exit(1);
    }
    const plugin = plugins.find(p => p.name === platform);
    if (!plugin) {
      console.error(chalk.red(`Unknown platform: ${platform}`));
      console.error(chalk.dim(`Available: ${plugins.map(p => p.name).join(', ') || '(no plugins installed)'}`));
      process.exit(1);
    }
    if (!plugin.startMcpServer) {
      console.error(chalk.red(`Plugin "${platform}" does not support MCP server mode.`));
      process.exit(1);
    }
    await plugin.startMcpServer();
    return;
  }

  const program = new Command()
    .name('postcli')
    .description('Publishing skills for AI agents')
    .version(process.env.npm_package_version || '0.1.0')
    .enablePositionalOptions()
    .passThroughOptions();

  if (plugins.length === 0) {
    program.addHelpText('after', `
${chalk.yellow('No plugins installed.')} Install one to get started:

  ${chalk.cyan('npm install -g @postcli/substack')}
`);
  }

  for (const plugin of plugins) {
    plugin.registerCommands(program);
  }

  program.parse();
}

main().catch((err) => {
  console.error(chalk.red(`Error: ${err.message}`));
  process.exit(1);
});
