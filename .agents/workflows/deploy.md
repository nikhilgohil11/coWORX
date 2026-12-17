---
description: Deploy the static coWORX site to Cloudflare
---

1. Ensure the build passes (static export to `out/`):
```bash
npm run build
```

2. Deploy with Wrangler:
```bash
npm run deploy
```

3. Confirm Wrangler reports a successful publish for `coworx-website`.

**Note:** The site is a static export. There are no API routes and no enquiry storage; enquiries are handled on members.coworx.app.
