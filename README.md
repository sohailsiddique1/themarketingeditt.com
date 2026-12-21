# The Marketing Edit

Edit code.html, assets/site.css and assets/site.js. Run `python3 localhost.py` with Python 3.9+ to preview the layout. The static preview does not accept messages. Run Vercel locally with a separate development store to test the API.

The Vercel build copies the page to dist/index.html. Push to main for production.

## Enquiries
In Vercel, open Storage → themarketingeditt-enquiries → Browser → enquiries. Each accepted message is a private JSON file. Check regularly and remove records when no longer needed. No email alerts are configured. Never publish the storage token or commit enquiries. The API uses the Vercel-provided BLOB_READ_WRITE_TOKEN and a best-effort per-instance request limit.

Update canonical, analytics hostname, robots and sitemap when changing the production domain.
