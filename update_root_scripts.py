import json

with open("package.json", "r") as f:
    data = json.load(f)

data["scripts"]["dev"] = 'concurrently "npm run dev:api" "npm run dev:web"'
data["scripts"]["dev:api"] = 'npm run dev --workspace=@workspace/api-server'
data["scripts"]["dev:web"] = 'npm run dev --workspace=@workspace/property-inspection-registry'
data["scripts"]["build"] = 'npm run build --workspaces'

with open("package.json", "w") as f:
    json.dump(data, f, indent=2)
