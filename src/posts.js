const files = import.meta.glob('./posts/*.md', { eager: true });
export const posts = Object.entries(files).map(([path, mod]) => ({
  ...mod.frontmatter,
  slug: path.split('/').pop().slice(0,-3),
  Content: mod.Content,
  minutes: Math.max(1, Math.ceil(mod.rawContent().trim().split(/\s+/).length / 220))
})).sort((a,b) => b.date.localeCompare(a.date));
