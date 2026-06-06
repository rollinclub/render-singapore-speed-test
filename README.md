# Render Singapore Speed Test

Tiny Node.js HTTP server for testing response speed from Render's Singapore region.

## Render

Create a new Render Web Service from this repo.

- Runtime: Node
- Region: Singapore
- Build command: `npm install`
- Start command: `npm start`
- Plan: Free

This repo also includes `render.yaml`, so Render can import it as a Blueprint.

## Test

Replace the URL with your Render service URL:

```powershell
curl.exe -L -o NUL -s -w "connect=%{time_connect}s tls=%{time_appconnect}s first_byte=%{time_starttransfer}s total=%{time_total}s`n" https://your-service.onrender.com/
```

Run it several times. The first request can include Render Free cold-start time.
