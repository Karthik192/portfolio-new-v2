import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "jn13lz2v",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  },
});
