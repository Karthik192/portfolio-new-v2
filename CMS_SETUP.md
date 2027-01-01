# Headless CMS Setup Guide (Sanity, Hygraph & WordPress)

This portfolio is pre-wired with a **typed CMS adapter** in `src/lib/cms/`.
Out of the box, it renders Karthik's resume data from `src/lib/cms/placeholders.ts`. As soon as you connect **Sanity CMS** (free tier), **Hygraph**, or **WordPress**, your live CMS content replaces the local defaults automatically.

---

## Option A: Sanity CMS (Recommended Free Tier)

Sanity gives you a generous free tier (unlimited content types, 200k+ API requests/month, and a hosted Sanity Studio).

1. Create a free account at [sanity.io](https://www.sanity.io) and create a project (or run `npm create sanity@latest` in a separate folder).
2. Copy your **Project ID** from [sanity.io/manage](https://www.sanity.io/manage) and add it to `.env.local`:
   ```env
   CMS_PROVIDER=sanity
   SANITY_PROJECT_ID=your_project_id
   SANITY_DATASET=production
   CMS_REVALIDATE_SECRET=your-secret
   ```
3. Add these document types to your Sanity Studio `schemaTypes`:
   - **`siteConfig`**: `name`, `monogram`, `role`, `tagline`, `headlinePrefix`, `headlineHighlight`, `locationBadge`, `cityLabel`, `timezoneOffsetMinutes` (number), `timezoneShort`, `email`, `availabilityStatus`, `availabilityText`, `resumeUrl`, `workstationSpec`, `aboutBio` (array of string), `aboutInterests` (array of string), `howIWorkTitle`, `howIWorkSubtitle`, `whatYouGetItems` (array of string), `ctaHeadline`, `ctaSubtext`, `githubUrl`, `linkedinUrl`, `xUrl`.
   - **`project`**: `slug` (string), `title`, `category`, `tagline`, `description`, `highlights` (array of string), `techStack` (array of string), `gradient`, `githubUrl`, `liveUrl`, `stars` (number), `year`, `role`, `projectType`, `featured` (boolean).
   - **`post`**: `slug` (string), `title`, `excerpt`, `publishedAt`, `readTime`, `tags` (array of string), `featured` (boolean), `accentGradient`, `content` (array of string).
   - **`experience`**: `company`, `role`, `period`, `location`, `current` (boolean), `summary`, `impact` (array of string), `techStack` (array of string).
   - **`techItem`**: `name`, `category` (`FRONTEND` | `BACKEND` | `AI` | `TOOLS`).
   - **`useItem`**: `name`, `category` (`Hardware` | `Dev` | `CLI` | `Apps`), `spec`, `description`, `url`.
   - **`guestbookEntry`**: `author`, `handle`, `message`, `createdAt`.
   - **`bucketListItem`**: `title`, `category`, `done` (boolean), `doneDate`.

4. **Instant Updates (Webhook)**:
   In Sanity Manage → **API → Webhooks**, add a `POST` webhook on Create/Update/Delete pointing to:
   `https://your-domain.com/api/revalidate?secret=your-secret`

---

## Option B: Hygraph or WordPress

- **Hygraph**: Set `CMS_PROVIDER=hygraph` and `HYGRAPH_ENDPOINT=...` in `.env.local`.
- **WordPress**: Set `CMS_PROVIDER=wordpress` and `WORDPRESS_API_URL=https://your-site.com/wp-json/wp/v2`.
