// Which projects get published, and where.
//   public  - on the normal site for everyone
//   hidden  - only on the secret preview link (/preview/<preview key>/)
//   draft   - not published anywhere
import { getCollection } from 'astro:content';
import { site } from './site';
import { sectionIds } from './sections';

export type Mode = 'public' | 'preview';

// Letters, numbers and dashes only, so the key is always a valid web address
export const previewKey = site.preview_key.replace(/[^a-zA-Z0-9-]/g, '');

export async function getProjects(mode: Mode) {
  const all = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const visible = all.filter((p) =>
    mode === 'public' ? p.data.visibility === 'public' : p.data.visibility !== 'draft',
  );
  // Same order everywhere: Projects, then In Progress, then At Work
  return sectionIds.flatMap((id) => visible.filter((p) => p.data.section === id));
}

// Start of every link for a mode: '' on the normal site, '/preview/<key>' on the preview
export const rootFor = (mode: Mode) => (mode === 'preview' ? `/preview/${previewKey}` : '');
