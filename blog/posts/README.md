# Blog articles for Unit Converters

Each `.html` file in this folder is one article on https://unit-converters.org/blog/.

## Add an article
1. Save the article's HTML here. The file name becomes the web address:
   `how-to-convert-kg-to-lbs.html` → https://unit-converters.org/blog/how-to-convert-kg-to-lbs/
2. Put these lines at the very top (date, and the tool the button at the end links to):
   ```
   <!--
   date: 2026-12-10
   tool: /kg-to-lbs/ | Convert kg to lbs
   -->
   ```
3. The article must start with its `<h1>` title. The first paragraph becomes the description in Google; the first picture is its picture on the blog home page.
4. Pictures: save them in `blog/img/` and use `<img src="/blog/img/name.webp" alt="...">` (don't link to other websites' images).
5. Links to the site's own pages start with `/`, e.g. `<a href="/kg-to-lbs/">`.
6. In the site folder (~/my-AIproject/unitconverter), run:
   ```
   node scripts/build-blog.mjs
   git add -A && git commit -m "Blog: new article" && git push
   ```
   It makes the article page, updates /blog/ and the sitemap, and the push puts it live.

To change or delete an article, edit or remove its file here and do step 6 again.
