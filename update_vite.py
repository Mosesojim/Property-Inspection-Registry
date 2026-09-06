import re

path = 'apps/property-inspection-registry/vite.config.ts'
with open(path, 'r') as f:
    content = f.read()

proxy_config = """
  server: {
    port,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: true,
    fs: { strict: true },
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  },
"""

content = re.sub(r'  server: \{[\s\S]*?\},', proxy_config.strip(), content)

with open(path, 'w') as f:
    f.write(content)
