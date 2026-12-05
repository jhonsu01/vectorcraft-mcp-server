import { describe, expect, it } from 'vitest';
import { resolveInstall } from '../../src/config.js';

describe('install detection (Windows folders and VECTORCRAFT_DIR)', () => {
  const win = (cli: string, env: NodeJS.ProcessEnv = { ProgramFiles: 'C:\\Program Files' }) => resolveInstall(env, (p) => p === cli, 'win32', 'C:\\Users\\u');
  it('finds vectorcraft-cli in Program Files and in the ArtCraft Launcher folder', () => {
    expect(win('C:\\Program Files\\VectorCraft\\vectorcraft-cli.exe').cli).toBe('C:\\Program Files\\VectorCraft\\vectorcraft-cli.exe');
    expect(win('C:\\Program Files\\ArtCraft\\VectorCraft\\vectorcraft-cli.exe').cli).toBe('C:\\Program Files\\ArtCraft\\VectorCraft\\vectorcraft-cli.exe');
  });
  it('takes VECTORCRAFT_DIR naming a folder called like the app', () => {
    const cli = 'D:\\Tools\\VectorCraft\\vectorcraft-cli.exe';
    expect(win(cli, { VECTORCRAFT_DIR: 'D:\\Tools\\VectorCraft' }).cli).toBe(cli);
  });
  it('still takes VECTORCRAFT_DIR naming the executable itself', () => {
    const cli = 'D:\\Tools\\VectorCraft\\vectorcraft-cli.exe';
    expect(win(cli, { VECTORCRAFT_DIR: cli }).cli).toBe(cli);
    const mac = resolveInstall({ VECTORCRAFT_DIR: '/Applications/VectorCraft.app' }, (p) => p === '/Applications/VectorCraft.app/Contents/MacOS/vectorcraft-cli', 'darwin', '/Users/u');
    expect(mac.cli).toBe('/Applications/VectorCraft.app/Contents/MacOS/vectorcraft-cli');
  });
});
