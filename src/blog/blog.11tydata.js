module.exports = {
  layout: 'layouts/post.njk',
  tags: ['posts'],
  section: 'blog',
  ctaHref: '#download',
  hideCaption: true,
  eleventyComputed: {
    permalink: (d) => `/blog/${d.page.fileSlug}/`,
    ogUrl: (d) => `https://collator.app/blog/${d.page.fileSlug}/`,
  },
};
