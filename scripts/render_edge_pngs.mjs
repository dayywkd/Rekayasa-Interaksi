import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const WORKSPACE = 'c:\\Users\\ASUS\\Tugas RI';
const MANIFEST_PATH = path.join(WORKSPACE, 'scripts', '_tmp_html', 'manifest.json');
const EDGE_PROFILE_DIR = path.join(WORKSPACE, 'scripts', '_edge_profile');
const EDGE_EXE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PROTO_HTML = path.join(WORKSPACE, 'prototype', 'index.html');
const SCREENSHOT_DIR = path.join(WORKSPACE, 'prototype_screenshots');

fs.mkdirSync(EDGE_PROFILE_DIR, { recursive: true });
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const filters = process.argv.slice(2);
const manifest = fs.existsSync(MANIFEST_PATH)
  ? JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')).map(j => ({
      name: j.name,
      w: j.w,
      h: j.h,
      url: pathToFileURL(j.htmlPath).href,
      pngPath: j.pngPath
    }))
  : [];

const protoBaseUrl = pathToFileURL(PROTO_HTML).href;
const showcaseJobs = [
  { name: 'app_01_screen1', w: 1020, h: 910, url: `${protoBaseUrl}?showcase=s1`, pngPath: path.join(SCREENSHOT_DIR, 'app_01_screen1.png') },
  { name: 'app_02_screen2', w: 1020, h: 910, url: `${protoBaseUrl}?showcase=s2`, pngPath: path.join(SCREENSHOT_DIR, 'app_02_screen2.png') },
  { name: 'app_03_screen3', w: 1340, h: 910, url: `${protoBaseUrl}?showcase=s3`, pngPath: path.join(SCREENSHOT_DIR, 'app_03_screen3.png') },
  { name: 'app_04_screen4', w: 1020, h: 910, url: `${protoBaseUrl}?showcase=s4`, pngPath: path.join(SCREENSHOT_DIR, 'app_04_screen4.png') },
  { name: 'app_05_screen5', w: 1020, h: 910, url: `${protoBaseUrl}?showcase=s5`, pngPath: path.join(SCREENSHOT_DIR, 'app_05_screen5.png') },
  { name: 'app_06_screen6', w: 1020, h: 910, url: `${protoBaseUrl}?showcase=s6`, pngPath: path.join(SCREENSHOT_DIR, 'app_06_screen6.png') }
];

const allJobs = [...manifest, ...showcaseJobs];
const activeJobs = filters.length > 0
  ? allJobs.filter(j => filters.some(f => j.name.includes(f)))
  : allJobs;

for (const job of activeJobs) {
  execFileSync(
    EDGE_EXE,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      `--user-data-dir=${EDGE_PROFILE_DIR}`,
      `--window-size=${job.w},${job.h}`,
      `--screenshot=${job.pngPath}`,
      job.url
    ],
    { stdio: 'pipe', timeout: 30000 }
  );

  const stat = fs.statSync(job.pngPath);
  const buf = fs.readFileSync(job.pngPath);
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  console.log(`Rendered ${path.basename(job.pngPath)} (${width}x${height}, ${stat.size} bytes)`);
}
