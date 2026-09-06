import json

path = 'package.json'
with open(path, 'r') as f:
    data = json.load(f)

# Add workspaces
data['workspaces'] = [
    "artifacts/*",
    "lib/*",
    "lib/integrations/*",
    "scripts"
]

# Update dev script to start property-inspection-registry
data['scripts'] = {
    "dev": "npm run dev --workspace=@workspace/property-inspection-registry",
    "build": "npm run build --workspace=@workspace/property-inspection-registry"
}

if 'packageManager' in data:
    del data['packageManager']

with open(path, 'w') as f:
    json.dump(data, f, indent=2)

print("Updated root package.json")
