# Siddhi Shinde — Portfolio

Existing v0 Next.js project, updated with Siddhi’s own content and an organized, responsive layout.

## Run on Windows (VS Code PowerShell)

```powershell
npm install
npm run dev
```

Open the local URL printed in the terminal. To verify a production build, run `npm run build`.

## Maintain your portfolio
- `lib/content.ts` is the central source of truth: skills, education, certificates, projects, research, achievements and social links. Edit existing entries or add new ones.
- `public/images/` stores portrait and project cover images (conceptual visuals, not screenshots).
- Replace `public/resume/Siddhi_Shinde_Resume.pdf` with a newer PDF to update the download. The current PDF is the original supplied resume; it includes a phone number, even though no phone number appears directly on the site. Review it before making the portfolio public.
- External credential and social URLs are retained from the project. Verify each in your browser before publishing. Project repository/demo links are intentionally hidden until real URLs are supplied.
- The existing contact endpoint uses FormSubmit. It may require one-time activation by the recipient. Do not assume delivery until activation and a real test message are confirmed. You can use the direct email link meanwhile. Review FormSubmit's privacy terms before enabling it for visitors.
- Deploy updates through the existing Vercel project linked to your GitHub repository to preserve the same production domain. No site has been published by this ZIP update.

Keep secrets and .env files out of Git. Back up the original ZIP.
