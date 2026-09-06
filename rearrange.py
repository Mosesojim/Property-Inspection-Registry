import os
import json
import shutil
import glob

# 1. Remove Replit specific files and folders
to_remove = [
    ".replit",
    ".replitignore",
    "replit.md",
]
for f in to_remove:
    if os.path.exists(f):
        if os.path.isdir(f):
            shutil.rmtree(f)
        else:
            os.remove(f)

for toml in glob.glob("artifacts/*/.replit-artifact"):
    shutil.rmtree(toml, ignore_errors=True)
for toml in glob.glob("apps/*/.replit-artifact"):
    shutil.rmtree(toml, ignore_errors=True)

# 2. Rename directories
if os.path.exists("artifacts") and not os.path.exists("apps"):
    os.rename("artifacts", "apps")

if os.path.exists("lib") and not os.path.exists("packages"):
    os.rename("lib", "packages")

# 3. Process package.json files
for root_dir, dirs, files in os.walk('.'):
    if 'node_modules' in dirs:
        dirs.remove('node_modules')
    if 'package.json' in files:
        path = os.path.join(root_dir, 'package.json')
        with open(path, 'r') as f:
            data = json.load(f)
        
        changed = False
        
        # Remove replit dependencies
        for field in ['dependencies', 'devDependencies', 'peerDependencies']:
            if field in data:
                keys_to_remove = [k for k in data[field].keys() if k.startswith('@replit/')]
                for k in keys_to_remove:
                    del data[field][k]
                    changed = True
        
        # Update workspaces in root package.json
        if path == './package.json' and 'workspaces' in data:
            data['workspaces'] = [
                "apps/*",
                "packages/*",
                "packages/integrations/*",
                "scripts"
            ]
            changed = True
            
        if changed:
            with open(path, 'w') as f:
                json.dump(data, f, indent=2)

# 4. Process tsconfig files
def replace_in_file(path, old, new):
    with open(path, 'r') as f:
        content = f.read()
    if old in content:
        with open(path, 'w') as f:
            f.write(content.replace(old, new))

for root_dir, dirs, files in os.walk('.'):
    if 'node_modules' in dirs:
        dirs.remove('node_modules')
    for f in files:
        if f.endswith('.json'):
            path = os.path.join(root_dir, f)
            replace_in_file(path, '"./lib/', '"./packages/')
            replace_in_file(path, '"../../lib/', '"../../packages/')

# 5. Fix HTML metadata
html_path = "apps/property-inspection-registry/index.html"
if os.path.exists(html_path):
    replace_in_file(html_path, "built on Replit. Update this description to reflect the app.", "for managing faults and inspections.")

# 6. Clean up Vite configs
vite_registry = """import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const rawPort = process.env.PORT || "3000";
const port = Number(rawPort);
if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}
const basePath = process.env.BASE_PATH || "/";

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(import.meta.dirname, '..', '..', 'attached_assets'),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist/public'),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: true,
    fs: { strict: true },
  },
  preview: {
    port,
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
"""

vite_mockup = """import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { mockupPreviewPlugin } from "./mockupPreviewPlugin";

const rawPort = process.env.PORT || "3000";
const port = Number(rawPort);
if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}
const basePath = process.env.BASE_PATH || "/";

export default defineConfig({
  base: basePath,
  plugins: [
    mockupPreviewPlugin(),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
  },
  server: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
    fs: { strict: true },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
"""

if os.path.exists("apps/property-inspection-registry/vite.config.ts"):
    with open("apps/property-inspection-registry/vite.config.ts", "w") as f:
        f.write(vite_registry)

if os.path.exists("apps/mockup-sandbox/vite.config.ts"):
    with open("apps/mockup-sandbox/vite.config.ts", "w") as f:
        f.write(vite_mockup)

# 7. Clean up main.tsx
main_tsx = """import { createRoot } from 'react-dom/client';

import App from './App';
import { ErrorBoundary } from '@/components/error-boundary';

import './index.css';

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
);
"""
if os.path.exists("apps/property-inspection-registry/src/main.tsx"):
    with open("apps/property-inspection-registry/src/main.tsx", "w") as f:
        f.write(main_tsx)

print("Migration complete!")
