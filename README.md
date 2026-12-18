# A Christmas Letter for You

A mobile-friendly Christmas letter site. Each recipient enters their own random code and sees only their own message.

## Deploy on Vercel

1. Import this repository as a Vercel project.
2. Leave the framework preset as **Other**. The repository's configuration serves the static frontend in `public/` and the server-side function at `/api/unlock`.
3. Deploy. No environment variables, database, or build command are needed.
4. Share the production URL and send each recipient their corresponding access code privately.

## Privacy

No recipient names, messages or access codes are included as plaintext in the committed app. The server looks up a digest of the random code and decrypts only the corresponding authenticated ciphertext. The 20-character random codes have 100 bits of entropy; they are case-insensitive and can be entered without hyphens. Treat each as a secret: anyone with a code can read that message. The repository can be private as an additional safeguard.

This version has no admin dashboard or analytics. New letters can be added by generating additional encrypted records and redeploying. Never commit a list of plaintext codes.
