# Anders Søgaard — AI Portfolio

Static website, ready for GitHub Pages. No build process, API key, database, or paid hosting required. The initial portfolio contains 16 AI in Accounting projects from the supplied archives. Personal projects can be added when their information is ready.

## Preview on your computer

1. Extract the ZIP into a normal folder.
2. Double-click `index.html`. The project cards, filters and details work locally.
3. Supporting links point to public projects or to selected PDF reports and HTML results in the `assets` folder. External projects may require connectivity or their own access and quota settings.

## Publish for free on GitHub Pages

1. Sign in to GitHub and create a **public** repository named `ai-portfolio` (or choose another name). Do not upload the original project ZIPs.
2. In your new repository, choose **Add file → Upload files**. Drag the extracted website files **and the assets folder** into the upload area (not the enclosing folder or ZIP). `index.html` must be at the repository root. Commit changes. You may keep `project-editor.html` and `editor.js` local if you do not want them publicly accessible.
3. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. Open the link shown under Settings → Pages once deployment succeeds. For GitHub user Bodyyc and repository ai-portfolio, the expected address is `https://bodyyc.github.io/ai-portfolio/`. It will not be active until deployment succeeds. Submit that link to your teacher.
5. Test the live website and its project links before submitting.

## Add more projects without writing code

1. In the extracted website folder, open `project-editor.html`.
2. Choose **Add a new project**, fill out the fields, choose the category Personal (or another category), and click **Save project to editor**.
3. Click **Download updated projects.js**. Replace the existing `projects.js` in your local folder with the downloaded file (ensure the filename stays `projects.js`, not `projects (1).js`).
4. Refresh `index.html` to check the new project. Project totals, filters and cards update automatically.
5. In GitHub, upload the replacement `projects.js` at the repository root and commit it. The published URL stays the same. For additional local supporting files, put them in `assets` and upload them too, using matching relative links such as `assets/my-demo.pdf`. Use only public-safe material.

The editor can also revise or remove existing projects. Save each changed project before downloading. Edits are in memory until you export; reopening the editor loads whatever is currently in the local `projects.js`. To edit manually, each project is an object in the array in `projects.js`. No other code changes are required.

## Publication scope

The portfolio uses short project summaries, existing demo links and selected final PDF reports and HTML results; it excludes original archives, source datasets, API credentials, copyrighted course content and personal transcripts. Customer review quotations were omitted from the published report copies. Links supplied in the course submissions are not independently verified. Review the content and existing linked repositories for privacy/access before publishing. The two personal projects were not supplied with this batch and have not been fabricated or counted.

The project cards use titles instead of headline metrics. Research findings remain in the project details. The six research report links now point to the original final PDF submissions; the Trendslop report is unchanged and its classification discrepancy is noted on the project card.
