import { Command } from 'commander';

export interface PostcliPlugin {
  name: string;
  registerCommands: (program: Command) => void;
  startMcpServer?: () => Promise<void>;
}

const KNOWN_PLUGINS = [
  '@postcli/substack',
  '@postcli/medium',
  '@postcli/linkedin',
  '@postcli/twitter',
  '@postcli/ghost',
  '@postcli/wordpress',
  '@postcli/hashnode',
  '@postcli/devto',
];

export async function discoverPlugins(): Promise<PostcliPlugin[]> {
  const plugins: PostcliPlugin[] = [];

  for (const pkgName of KNOWN_PLUGINS) {
    try {
      const mod = await import(pkgName);

      if (mod && typeof mod.registerCommands === 'function') {
        plugins.push({
          name: pkgName.replace('@postcli/', ''),
          registerCommands: mod.registerCommands,
          startMcpServer: mod.startMcpServer,
        });
      }
    } catch {
      // Package not installed, skip
    }
  }

  return plugins;
}
