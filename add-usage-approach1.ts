import * as fs from 'fs';
import * as path from 'path';

const USAGE = `## 10. Usage

1️⃣ Configure environment: copy \".env.example\" to \".env\" and set \"VITE_GEMINI_API_KEY\".
2️⃣ Start dev server: run \
pm run dev\" (Vite + Express + tsx).
3️⃣ Begin: open \
http://localhost:5000\", upload a contract via LandingView, query ChatPanel/CitationQAPage for grounded answers with statutory citations.
`;

const FILE = path.resolve('README.md');

function addUsageSection(): void {
  const content = fs.readFileSync(FILE, 'utf-8');
  const marker = '## 9. Installation & Setup';
  const idx = content.indexOf(marker);
  if (idx < 0) { console.error('Marker not found in README.md'); return; }
  const pos = content.indexOf('\n', idx) + 1;
  fs.writeFileSync(FILE, content.slice(0, pos) + USAGE + content.slice(pos), 'utf-8');
  console.log('Usage section appended to README.md');
}

// addUsageSection(); // uncomment to execute
