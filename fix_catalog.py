import json
import os

catalog = {
  '@replit/vite-plugin-cartographer': '^0.5.21',
  '@replit/vite-plugin-dev-banner': '^0.1.1',
  '@replit/vite-plugin-runtime-error-modal': '^0.0.6',
  '@tailwindcss/vite': '^4.1.14',
  '@tanstack/react-query': '^5.90.21',
  '@types/node': '^25.3.3',
  '@types/react': '^19.2.0',
  '@types/react-dom': '^19.2.0',
  '@vitejs/plugin-react': '^5.0.4',
  'class-variance-authority': '^0.7.1',
  'clsx': '^2.1.1',
  'drizzle-orm': '^0.45.2',
  'framer-motion': '^12.23.24',
  'lucide-react': '^0.545.0',
  'react': '19.1.0',
  'react-dom': '19.1.0',
  'tailwind-merge': '^3.3.1',
  'tailwindcss': '^4.1.14',
  'tsx': '^4.21.0',
  'vite': '^7.3.2',
  'wouter': '^3.3.5',
  'zod': '^3.25.76'
}

for root_dir, dirs, files in os.walk('.'):
    if 'node_modules' in dirs:
        dirs.remove('node_modules')
    if 'package.json' in files:
        path = os.path.join(root_dir, 'package.json')
        with open(path, 'r') as f:
            data = json.load(f)
        
        changed = False
        for field in ['dependencies', 'devDependencies', 'peerDependencies']:
            if field in data:
                for k, v in data[field].items():
                    if v.startswith('catalog:'):
                        data[field][k] = catalog.get(k, '*')
                        changed = True
                    if v.startswith('workspace:'):
                        data[field][k] = '*'
                        changed = True
        
        if changed:
            with open(path, 'w') as f:
                json.dump(data, f, indent=2)
            print(f"Updated {path}")
