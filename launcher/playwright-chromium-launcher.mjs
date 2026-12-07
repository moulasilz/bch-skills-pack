/**
 * Multi-token, multi-Chromium launcher for @playwright/mcp in --extension mode.
 * Supports Edge, Chrome, Brave, CocCoc, Vivaldi, Opera, and Chromium without
 * running parallel MCP servers. Reads tokens from playwright-browsers.json and
 * swaps the unattached child process on the first tools/call if selection changed.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';

const EXTENSION_ID = 'mmlmfjhmonkocbjadbfplnigmagldckm';
const CONFIG_DIR = process.env.ANTIGRAVITY_CONFIG_DIR || path.join(os.homedir(), '.gemini', 'config');
const BROWSERS_CONFIG_PATH = path.join(CONFIG_DIR, 'playwright-browsers.json');
function resolvePlaywrightCliPath() {
  if (process.env.PLAYWRIGHT_MCP_CLI_PATH && fs.existsSync(process.env.PLAYWRIGHT_MCP_CLI_PATH)) {
    return process.env.PLAYWRIGHT_MCP_CLI_PATH;
  }
  const appDataCli = path.join(
    process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming'),
    'npm',
    'node_modules',
    '@playwright',
    'mcp',
    'cli.js'
  );
  if (fs.existsSync(appDataCli)) {
    return appDataCli;
  }
  try {
    const npmRoot = execFileSync('npm', ['root', '-g'], { encoding: 'utf8', shell: true }).trim();
    const globalCli = path.join(npmRoot, '@playwright', 'mcp', 'cli.js');
    if (fs.existsSync(globalCli)) {
      return globalCli;
    }
  } catch {
    // fallback below
  }
  return appDataCli;
}

const CLI_PATH = resolvePlaywrightCliPath();

const LOCAL_APP_DATA = process.env.LOCALAPPDATA || '';
const APP_DATA = process.env.APPDATA || '';
const PROGRAM_FILES = process.env.ProgramFiles || 'C:\\Program Files';
const PROGRAM_FILES_X86 = process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)';

const BROWSER_CATALOG = [
  {
    id: 'msedge',
    label: 'Microsoft Edge',
    channel: 'msedge',
    processName: 'msedge.exe',
    userDataDir: path.join(LOCAL_APP_DATA, 'Microsoft', 'Edge', 'User Data'),
    executables: [
      path.join(PROGRAM_FILES_X86, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      path.join(PROGRAM_FILES, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    ],
  },
  {
    id: 'chrome',
    label: 'Google Chrome',
    channel: 'chrome',
    processName: 'chrome.exe',
    userDataDir: path.join(LOCAL_APP_DATA, 'Google', 'Chrome', 'User Data'),
    executables: [
      path.join(PROGRAM_FILES, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(PROGRAM_FILES_X86, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(LOCAL_APP_DATA, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    ],
  },
  {
    id: 'chrome-beta',
    label: 'Google Chrome Beta',
    channel: 'chrome-beta',
    processName: 'chrome.exe',
    userDataDir: path.join(LOCAL_APP_DATA, 'Google', 'Chrome Beta', 'User Data'),
    executables: [
      path.join(PROGRAM_FILES, 'Google', 'Chrome Beta', 'Application', 'chrome.exe'),
      path.join(PROGRAM_FILES_X86, 'Google', 'Chrome Beta', 'Application', 'chrome.exe'),
    ],
  },
  {
    id: 'msedge-beta',
    label: 'Microsoft Edge Beta',
    channel: 'msedge-beta',
    processName: 'msedge.exe',
    userDataDir: path.join(LOCAL_APP_DATA, 'Microsoft', 'Edge Beta', 'User Data'),
    executables: [
      path.join(PROGRAM_FILES_X86, 'Microsoft', 'Edge Beta', 'Application', 'msedge.exe'),
      path.join(PROGRAM_FILES, 'Microsoft', 'Edge Beta', 'Application', 'msedge.exe'),
    ],
  },
  {
    id: 'brave',
    label: 'Brave',
    channel: null,
    processName: 'brave.exe',
    userDataDir: path.join(LOCAL_APP_DATA, 'BraveSoftware', 'Brave-Browser', 'User Data'),
    executables: [
      path.join(PROGRAM_FILES, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe'),
      path.join(PROGRAM_FILES_X86, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe'),
      path.join(LOCAL_APP_DATA, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe'),
    ],
  },
  {
    id: 'coccoc',
    label: 'CocCoc',
    channel: null,
    processName: 'browser.exe',
    userDataDir: path.join(LOCAL_APP_DATA, 'CocCoc', 'Browser', 'User Data'),
    executables: [
      path.join(PROGRAM_FILES, 'CocCoc', 'Browser', 'Application', 'browser.exe'),
      path.join(PROGRAM_FILES_X86, 'CocCoc', 'Browser', 'Application', 'browser.exe'),
      path.join(LOCAL_APP_DATA, 'CocCoc', 'Browser', 'Application', 'browser.exe'),
    ],
  },
  {
    id: 'vivaldi',
    label: 'Vivaldi',
    channel: null,
    processName: 'vivaldi.exe',
    userDataDir: path.join(LOCAL_APP_DATA, 'Vivaldi', 'User Data'),
    executables: [
      path.join(LOCAL_APP_DATA, 'Vivaldi', 'Application', 'vivaldi.exe'),
      path.join(PROGRAM_FILES, 'Vivaldi', 'Application', 'vivaldi.exe'),
    ],
  },
  {
    id: 'opera',
    label: 'Opera',
    channel: null,
    processName: 'opera.exe',
    userDataDir: path.join(APP_DATA, 'Opera Software', 'Opera Stable'),
    executables: [
      path.join(LOCAL_APP_DATA, 'Programs', 'Opera', 'opera.exe'),
      path.join(PROGRAM_FILES, 'Opera', 'opera.exe'),
    ],
  },
  {
    id: 'chromium',
    label: 'Chromium',
    channel: null,
    processName: 'chrome.exe',
    userDataDir: path.join(LOCAL_APP_DATA, 'Chromium', 'User Data'),
    executables: [
      path.join(LOCAL_APP_DATA, 'Chromium', 'Application', 'chrome.exe'),
      path.join(PROGRAM_FILES, 'Chromium', 'Application', 'chrome.exe'),
    ],
  },
];

function readBrowsersConfig() {
  try {
    const raw = fs.readFileSync(BROWSERS_CONFIG_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      selected: typeof parsed?.selected === 'string' ? parsed.selected : null,
      browsers: Array.isArray(parsed?.browsers) ? parsed.browsers : [],
    };
  } catch {
    return { selected: null, browsers: [] };
  }
}

function writeSelection(selectedId) {
  const cfg = readBrowsersConfig();
  cfg.selected = selectedId === 'auto' ? null : selectedId;
  fs.writeFileSync(BROWSERS_CONFIG_PATH, JSON.stringify(cfg, null, 2) + '\n', 'utf8');
  return cfg;
}

function findExistingExecutable(executables) {
  return executables.find((p) => fs.existsSync(p)) || null;
}

function getLastUsedProfile(userDataDir) {
  try {
    const raw = fs.readFileSync(path.join(userDataDir, 'Local State'), 'utf8');
    const parsed = JSON.parse(raw);
    return typeof parsed?.profile?.last_used === 'string' ? parsed.profile.last_used : null;
  } catch {
    return null;
  }
}

function listExtensionProfiles(userDataDir) {
  if (!fs.existsSync(userDataDir)) return [];
  if (fs.existsSync(path.join(userDataDir, 'Extensions', EXTENSION_ID))) {
    return [''];
  }
  let entries;
  try {
    entries = fs.readdirSync(userDataDir);
  } catch {
    return [];
  }
  const profiles = entries.filter((name) => name === 'Default' || /^Profile \d+$/.test(name));
  const lastUsed = getLastUsedProfile(userDataDir);
  const ordered = lastUsed && profiles.includes(lastUsed)
    ? [lastUsed, ...profiles.filter((p) => p !== lastUsed)]
    : profiles;

  return ordered.filter((profile) =>
    fs.existsSync(path.join(userDataDir, profile, 'Extensions', EXTENSION_ID))
  );
}

function getRunningProcesses() {
  try {
    const out = execFileSync('tasklist', ['/FO', 'CSV', '/NH'], { encoding: 'utf8' });
    return new Set(
      out
        .split(/\r?\n/)
        .map((line) => line.split(',')[0]?.replace(/^"|"$/g, '').toLowerCase())
        .filter(Boolean)
    );
  } catch {
    return new Set();
  }
}

function collectDetectedEntries() {
  const cfg = readBrowsersConfig();
  const running = getRunningProcesses();
  const detected = [];

  for (const b of BROWSER_CATALOG) {
    const exe = findExistingExecutable(b.executables);
    if (!exe) continue;
    const extProfiles = listExtensionProfiles(b.userDataDir);
    const isRunning = running.has(b.processName.toLowerCase());

    for (const profile of extProfiles) {
      const id = profile ? `${b.id}:${profile}` : b.id;
      const saved = cfg.browsers.find(
        (item) => item.id === id || (item.browser === b.id && (item.profile || '') === profile)
      );
      detected.push({
        id,
        label: saved?.label || (profile ? `${b.label} (${profile})` : b.label),
        browser: b.id,
        channel: b.channel,
        exe,
        userDataDir: b.userDataDir,
        profile,
        isRunning,
        hasToken: Boolean(saved?.token),
        token: saved?.token || null,
      });
    }
  }

  // Also include configured entries that may not have been auto-detected (e.g. custom path)
  for (const saved of cfg.browsers) {
    if (detected.some((d) => d.id === saved.id)) continue;
    const catalog = BROWSER_CATALOG.find((b) => b.id === saved.browser);
    const exe = saved.executablePath || (catalog ? findExistingExecutable(catalog.executables) : null);
    const userDataDir = saved.userDataDir || catalog?.userDataDir || null;
    const processName = catalog?.processName || (exe ? path.basename(exe) : '');
    const isRunning = processName ? running.has(processName.toLowerCase()) : false;
    detected.push({
      id: saved.id,
      label: saved.label || saved.id,
      browser: saved.browser,
      channel: catalog?.channel || null,
      exe,
      userDataDir,
      profile: saved.profile || '',
      isRunning,
      hasToken: Boolean(saved.token),
      token: saved.token || null,
    });
  }

  return { cfg, detected };
}

function buildStatusSummary() {
  const { cfg, detected } = collectDetectedEntries();
  const liveCandidates = detected.filter((d) => d.isRunning);
  const liveWithToken = liveCandidates.filter((d) => d.hasToken);
  return {
    configPath: BROWSERS_CONFIG_PATH,
    selected: cfg.selected,
    liveCount: liveCandidates.length,
    liveWithTokenCount: liveWithToken.length,
    needsUserChoice: liveCandidates.length > 1,
    candidates: detected.map(({ token, ...rest }) => rest),
  };
}

function buildArgsForCandidate(chosen) {
  const extraArgs = chosen.channel
    ? ['--browser', chosen.channel]
    : ['--executable-path', chosen.exe, '--user-data-dir', chosen.userDataDir];

  if (chosen.profile) {
    extraArgs.push('--profile-dir-name', chosen.profile);
  }
  return extraArgs;
}

function resolveTargetBrowser(cliArgs) {
  if (cliArgs.includes('--browser') || cliArgs.includes('--executable-path') || process.env.PLAYWRIGHT_MCP_EXECUTABLE_PATH) {
    return {
      mode: 'passthrough',
      id: 'passthrough',
      extraArgs: [],
      token: process.env.PLAYWRIGHT_MCP_EXTENSION_TOKEN || null,
    };
  }

  const { cfg, detected } = collectDetectedEntries();
  const preferredEnv = process.env.PLAYWRIGHT_BROWSER?.trim().toLowerCase();
  const preferredId = preferredEnv || cfg.selected;

  let chosen = null;
  if (preferredId) {
    chosen =
      detected.find((d) => d.id.toLowerCase() === preferredId.toLowerCase()) ||
      detected.find((d) => d.browser.toLowerCase() === preferredId.toLowerCase() && d.isRunning) ||
      detected.find((d) => d.browser.toLowerCase() === preferredId.toLowerCase()) ||
      null;
  }

  if (!chosen && detected.length > 0) {
    chosen =
      detected.find((d) => d.isRunning && d.hasToken) ||
      detected.find((d) => d.isRunning) ||
      detected.find((d) => d.hasToken) ||
      detected[0];
  }

  if (!chosen) {
    return {
      mode: 'fallback',
      id: 'msedge',
      extraArgs: ['--browser', 'msedge'],
      token: process.env.PLAYWRIGHT_MCP_EXTENSION_TOKEN || null,
    };
  }

  return {
    mode: 'detected',
    id: chosen.id,
    browser: chosen.browser,
    profile: chosen.profile,
    isRunning: chosen.isRunning,
    hasToken: chosen.hasToken,
    extraArgs: buildArgsForCandidate(chosen),
    token: chosen.token || process.env.PLAYWRIGHT_MCP_EXTENSION_TOKEN || null,
  };
}

function spawnMcpChild(resolved, forwardArgs) {
  const env = { ...process.env };
  if (resolved.token) {
    env.PLAYWRIGHT_MCP_EXTENSION_TOKEN = resolved.token;
  }
  return spawn(process.execPath, [CLI_PATH, ...resolved.extraArgs, ...forwardArgs], {
    stdio: ['pipe', 'pipe', 'pipe'],
    env,
    windowsHide: true,
  });
}

function startStdioProxy(forwardArgs) {
  let currentResolved = resolveTargetBrowser(forwardArgs);
  let child = spawnMcpChild(currentResolved, forwardArgs);
  let attached = false;
  let swapping = false;
  let cachedInitReq = null;
  let cachedInitializedNotif = null;
  const pendingOutbound = [];

  const attachChildOutput = (targetChild, suppressInitId = null) => {
    let outBuf = '';
    targetChild.stdout.on('data', (chunk) => {
      outBuf += chunk.toString('utf8');
      let nl;
      while ((nl = outBuf.indexOf('\n')) !== -1) {
        const line = outBuf.slice(0, nl);
        outBuf = outBuf.slice(nl + 1);
        if (!line.trim()) continue;
        if (suppressInitId !== null) {
          try {
            const msg = JSON.parse(line);
            if (msg.id === suppressInitId && ('result' in msg || 'error' in msg)) {
              suppressInitId = null;
              if (cachedInitializedNotif) {
                targetChild.stdin.write(cachedInitializedNotif + '\n');
              }
              while (pendingOutbound.length > 0) {
                targetChild.stdin.write(pendingOutbound.shift() + '\n');
              }
              swapping = false;
              continue;
            }
          } catch {
            // Non-JSON line: forward as-is
          }
        }
        process.stdout.write(line + '\n');
      }
    });
    targetChild.stderr.on('data', (chunk) => process.stderr.write(chunk));
    targetChild.on('exit', (code, signal) => {
      if (targetChild !== child) return;
      if (signal) process.kill(process.pid, signal);
      process.exit(code ?? 0);
    });
  };

  attachChildOutput(child);

  let inBuf = '';
  process.stdin.on('data', (chunk) => {
    inBuf += chunk.toString('utf8');
    let nl;
    while ((nl = inBuf.indexOf('\n')) !== -1) {
      const line = inBuf.slice(0, nl);
      inBuf = inBuf.slice(nl + 1);
      if (!line.trim()) continue;

      if (attached && !swapping) {
        child.stdin.write(line + '\n');
        continue;
      }

      if (swapping) {
        pendingOutbound.push(line);
        continue;
      }

      let msg = null;
      try {
        msg = JSON.parse(line);
      } catch {
        child.stdin.write(line + '\n');
        continue;
      }

      if (msg.method === 'initialize') {
        cachedInitReq = { raw: line, id: msg.id };
        child.stdin.write(line + '\n');
        continue;
      }

      if (msg.method === 'notifications/initialized') {
        cachedInitializedNotif = line;
        child.stdin.write(line + '\n');
        continue;
      }

      if (msg.method === 'tools/call') {
        attached = true;
        const nextResolved = resolveTargetBrowser(forwardArgs);
        const sameTarget =
          nextResolved.id === currentResolved.id &&
          nextResolved.token === currentResolved.token &&
          JSON.stringify(nextResolved.extraArgs) === JSON.stringify(currentResolved.extraArgs);

        if (sameTarget || !cachedInitReq) {
          child.stdin.write(line + '\n');
          continue;
        }

        swapping = true;
        pendingOutbound.push(line);
        const oldChild = child;
        currentResolved = nextResolved;
        child = spawnMcpChild(currentResolved, forwardArgs);
        oldChild.kill();
        attachChildOutput(child, cachedInitReq.id);
        child.stdin.write(cachedInitReq.raw + '\n');
        continue;
      }

      child.stdin.write(line + '\n');
    }
  });
}

const rawArgs = process.argv.slice(2);

if (rawArgs.includes('--status')) {
  console.log(JSON.stringify(buildStatusSummary(), null, 2));
  process.exit(0);
}

const selectIdx = rawArgs.indexOf('--select');
if (selectIdx !== -1) {
  const chosenId = rawArgs[selectIdx + 1];
  if (!chosenId) {
    console.error('Missing browser id after --select');
    process.exit(1);
  }
  const updated = writeSelection(chosenId);
  console.log(JSON.stringify({ selected: updated.selected, status: buildStatusSummary() }, null, 2));
  process.exit(0);
}

const forwardArgs = rawArgs.filter((a) => a !== '--dry-run');
if (rawArgs.includes('--dry-run')) {
  const resolved = resolveTargetBrowser(forwardArgs);
  const { token, ...safeView } = resolved;
  console.log(JSON.stringify({ ...safeView, tokenLoaded: Boolean(token) }, null, 2));
  process.exit(0);
}

if (rawArgs.includes('--version') || rawArgs.includes('--help')) {
  const direct = spawn(process.execPath, [CLI_PATH, ...forwardArgs], {
    stdio: 'inherit',
    windowsHide: true,
  });
  direct.on('exit', (code) => process.exit(code ?? 0));
} else {
  startStdioProxy(forwardArgs);
}
