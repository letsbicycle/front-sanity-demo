# Sanity Studio Hostname Configuration

## Method 1: Environment Variables (Recommended)

Create a `.env.local` file in your project root:

```bash
# Sanity Studio Configuration
SANITY_STUDIO_HOSTNAME=localhost
SANITY_STUDIO_PORT=3333

# Your existing Sanity environment variables
SANITY_STUDIO_PROJECT_ID=your-project-id
SANITY_STUDIO_DATASET=production
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-08-04
```

## Method 2: Direct Configuration in sanity.config.ts

The configuration has been added to your `sanity.config.ts`:

```typescript
export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  schema,
  plugins: [
    structureTool({structure}),
    visionTool({defaultApiVersion: apiVersion}),
  ],
  // Configure Studio hostname and port
  server: {
    hostname: process.env.SANITY_STUDIO_HOSTNAME || 'localhost',
    port: parseInt(process.env.SANITY_STUDIO_PORT || '3333'),
  },
})
```

## Method 3: CLI Configuration

The configuration has been added to your `sanity.cli.ts`:

```typescript
export default defineCliConfig({ 
  api: { projectId, dataset },
  server: {
    hostname: process.env.SANITY_STUDIO_HOSTNAME || 'localhost',
    port: parseInt(process.env.SANITY_STUDIO_PORT || '3333'),
  },
})
```

## Method 4: Package.json Scripts

You can also configure the hostname directly in your package.json scripts:

```json
{
  "scripts": {
    "dev": "sanity dev --hostname 0.0.0.0 --port 3333",
    "studio": "sanity dev --hostname localhost --port 3333"
  }
}
```

## Common Hostname Options

- `localhost` - Only accessible from your machine
- `0.0.0.0` - Accessible from any network interface (useful for Docker/containers)
- `127.0.0.1` - Loopback address
- Custom IP address - For specific network access

## Running with Custom Hostname

```bash
# Using environment variables
SANITY_STUDIO_HOSTNAME=0.0.0.0 npm run dev

# Using CLI directly
npx sanity dev --hostname 0.0.0.0 --port 3333

# Using the configured scripts
npm run studio
``` 