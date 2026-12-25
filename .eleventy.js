const fs = require('fs');
const path = require('path');

const ICONS_DIR = path.join(__dirname, 'node_modules/lucide-static/icons');

module.exports = function (eleventyConfig) {
  eleventyConfig.addGlobalData("date", "git Last Modified");
  // Icon shortcode: reads the raw SVG straight from the lucide-static package
  // so every icon comes from a real source, never hand-typed.
  eleventyConfig.addShortcode('icon', function (name, classes) {
    const filePath = path.join(ICONS_DIR, `${name}.svg`);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Icon "${name}" not found in lucide-static.`);
    }
    let svg = fs.readFileSync(filePath, 'utf8');
    svg = svg.replace(/<!--[\s\S]*?-->\s*/, ''); // strip the license comment
    // Let Tailwind size it. Only touch the <svg> tag: shapes like <rect> need their own width/height.
    svg = svg.replace(/<svg[^>]*>/, (tag) => tag.replace(/\s(width|height)="\d+"/g, ''));
    svg = svg.replace(/\sclass="[^"]*"/, ''); // drop lucide's own class
    svg = svg.replace('<svg', `<svg class="${classes || ''}"`);
    svg = svg.replace(/\n\s*\n/g, '\n'); // tidy blank lines left behind
    return svg;
  });

  eleventyConfig.addFilter('readableDate', (d) =>
    new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }));

  eleventyConfig.addFilter('plain', (html) => String(html)
    .replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '')
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (m, href, text) => `${text} (${href.startsWith('/') ? 'https://collator.app' + href : href})`)
    .replace(/<h2[^>]*>/g, '\n### ').replace(/<h3[^>]*>/g, '\n#### ')
    .replace(/<li[^>]*>/g, '- ')
    .replace(/<\/(p|h[1-6]|li|tr|table|ul|ol|blockquote)>/g, '\n')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&rarr;/g, '')
    .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n\n').trim());

  eleventyConfig.addFilter('absolute', (html) => String(html).replace(/(href|src)="\//g, '$1="https://collator.app/'));

  eleventyConfig.addFilter('isoDate', (d) => new Date(d).toISOString());

  eleventyConfig.addPassthroughCopy('favicon.ico');
  eleventyConfig.addPassthroughCopy('favicon.svg');
  eleventyConfig.addPassthroughCopy('apple-touch-icon.png');
  eleventyConfig.addPassthroughCopy('icon-192.png');
  eleventyConfig.addPassthroughCopy('icon-512.png');
  eleventyConfig.addPassthroughCopy('icon-maskable-512.png');
  eleventyConfig.addPassthroughCopy('site.webmanifest');
  eleventyConfig.addPassthroughCopy('CNAME');
  eleventyConfig.addPassthroughCopy('.nojekyll');
  eleventyConfig.addPassthroughCopy('BingSiteAuth.xml');
  eleventyConfig.addPassthroughCopy('src/assets');
  eleventyConfig.addPassthroughCopy({ 'src/indexnow': '/' });

  return {
    dir: {
      input: 'src',
      includes: '_includes',
      data: '_data',
      output: '_site',
    },
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk',
  };
};
