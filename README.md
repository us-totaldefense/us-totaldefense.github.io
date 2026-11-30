# Independent Kaspersky information website

Upload the extracted files to the root of your GitHub Pages repository. Enable Pages from the repository settings, selecting the branch and root folder.

500 template-generated articles with shared educational sections and topic/context variations. Review and edit before publishing. The homepage has no article links, as requested; article files can be accessed by their paths. Both header buttons are inactive placeholders. Not affiliated with Kaspersky.

## Edit the header once

Edit the header element in index.html and commit the change. Every article loads that header using shared-header.js. Keep the script in the repository root. Shared CSS is in style.css. Relative header links and image paths resolve from index.html. Both original buttons remain placeholders.

Test through GitHub Pages or a local HTTP server (python -m http.server 8000), not by double-clicking HTML files: browsers may block fetch on file://. JavaScript is required for the article header. The footer and article content remain unchanged.

The Home button in index.html is shared with all articles. Its relative index.html link is resolved against the repository root by shared-header.js.
