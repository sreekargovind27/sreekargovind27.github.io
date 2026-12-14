import { existsSync } from "node:fs";

// The resume PDF is gitignored, so it is missing when GitHub builds the site.
// The button and pop-up only show when the file is there.
export const resumePdf = "/SreekarResumeUpdated.pdf";
export const hasResume = existsSync(`public${resumePdf}`);
