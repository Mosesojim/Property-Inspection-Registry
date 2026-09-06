import json

with open("apps/api-server/package.json", "r") as f:
    data = json.load(f)

data["scripts"]["dev"] = "export NODE_ENV=development PORT=3001 && npm run build && npm run start"

with open("apps/api-server/package.json", "w") as f:
    json.dump(data, f, indent=2)
