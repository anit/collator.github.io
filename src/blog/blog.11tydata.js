module.exports = {
  layout: 'layouts/post.njk',
  tags: ['posts'],
  section: 'blog',
  ctaHref: '#download',
  hideCaption: true,
  ogType: 'article',
  eleventyComputed: {
    permalink: (d) => `/blog/${d.page.fileSlug}/`,
  },
};
