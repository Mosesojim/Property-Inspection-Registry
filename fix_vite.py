with open("apps/property-inspection-registry/vite.config.ts", "r") as f:
    content = f.read()

content = content.replace("  },\n  },\n  preview:", "  },\n  preview:")
with open("apps/property-inspection-registry/vite.config.ts", "w") as f:
    f.write(content)
