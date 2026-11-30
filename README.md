# Independent Total Defense information website

Upload the extracted files to the root of your GitHub Pages repository. Enable Pages from the repository settings, selecting the branch and root folder.

500 template-generated articles with shared educational sections and topic/context variations. Review and edit before publishing. The homepage has no article links, as requested; article files can be accessed by their paths. Both header buttons are inactive placeholders. Not affiliated with Total Defense.

## Edit the header once

Edit the header element in index.html and commit the change. Every article loads that header using shared-header.js. Keep the script in the repository root. Shared CSS is in style.css. Relative header links and image paths resolve from index.html. Both original buttons remain placeholders.

Double-clicking HTML files displays the static fallback header. Changes to index.html synchronize on GitHub Pages or a local HTTP server (python -m http.server 8000). Offline file previews retain the original fallback header. The footer and article content remain unchanged.

The Home button in index.html is shared with all articles. Its relative index.html link is resolved against the repository root by shared-header.js.

The sitemap.xml file lists the homepage and all 500 article paths for https://us-totaldefense.github.io/ . Review product-specific details before publication.
