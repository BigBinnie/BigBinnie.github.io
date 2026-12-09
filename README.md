# Binwei Yao — personal website

A lightweight Jekyll academic website with a custom single-column layout. The design takes inspiration from [Yasi Zhang's academic homepage](https://yasminzhang.github.io/) (portrait, academic content, compact resource links) and [skyzh's personal website](https://www.skyzh.dev/) (quiet navigation, narrow reading column, typography, and whitespace). All biography, publication content, and images belong to this site; reference-site assets are not copied.

## Preview locally

```sh
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000. For a production build:

```sh
JEKYLL_ENV=production bundle exec jekyll build --strict_front_matter
```

Generated files go into `_site/` and are not committed. The main site uses its own Jekyll layout and CSS, with no Hugo or Minimal Mistakes runtime dependency.

## Edit content

- `_config.yml`: site title, portrait, and analytics.
- `_includes/social-icons.html`: header contact links and inline SVG icons.
- `_data/navigation.yml`: top navigation.
- `_includes/about.md`: single-paragraph biography in Markdown.
- `_includes/research.md`: Research Statement card content.
- `index.html`: homepage section order.
- `_data/publications.json`: titles, authors, years, venues, images, venue labels, and resource links. The homepage, publication index, and detail-page headers share this list.
- Publications are displayed by year, newest first; `category` metadata is retained for future filtering.
- `_data/education.json`, `_data/experience.json`, `_data/awards.json`: background and honors.
- `_data/teaching.json`: teaching entries.
- `_data/news.yml`: homepage news between the introduction and publications, newest first. Initial entries summarize existing publication records using confirmed years.
- `publication/*/index.html`, `project/*/index.html`, `teaching/*/index.html`: detail pages. Publications use `layout: publication` and a `paper_id` to read shared metadata; project and teaching pages use `layout: single`.
- `projects/index.html`: project index.
- `uploads/resume.pdf`: linked resume.
- `_layouts/single.html`: shared document, navigation, metadata, and footer.
- `assets/css/main.scss`: layout, typography, and responsive breakpoints.

The desktop reading column is 780px wide. Navigation wraps on small screens, and publication metadata wraps on narrow screens. The site uses system fonts, semantic headings, a skip link, visible keyboard focus, and reduced-motion support.

Existing URLs, files, and images are retained. Older archives and advanced Hugo demo pages remain static compatibility pages outside the new main navigation, with their old assets. The publication RSS feed is generated from the shared paper data; other XML feeds and the sitemap retain legacy entries. The old Hugo CMS (`admin/`) is excluded from the build.

## Publish on GitHub Pages

In **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**. `.github/workflows/pages.yml` builds and deploys `_site/` on pushes to `main`; pull requests build without deploying.

The workflow uses Ruby 3.3. Local verification uses Ruby 2.6 / Jekyll 3.10; the lockfile includes macOS and Linux platforms. Remote CI runs after changes are pushed.

## Content update, December 2026

The supplied resume and Research Statement were used to update biography, research directions, education, experience, honors, all 12 papers/preprints, and the patent listing. Published author lists were reconciled against arXiv, ACL Anthology, and the journal record where the two supplied documents differed. Publication status for unpublished manuscripts follows the resume. No PDF URL is invented for manuscripts without a supplied public link. Equal-contribution marks follow the resume. The detailed statement PDF is not included in the website; the CV download is the supplied latest resume.

Verified bibliographic records include:
- https://arxiv.org/abs/2510.25110
- https://arxiv.org/abs/2509.23055
- https://link.springer.com/article/10.1007/s11431-025-3036-5
- https://aclanthology.org/2022.emnlp-main.156/

## Interactions

`assets/js/interactions.js` progressively enhances research-area filters, per-year counts, and active-section navigation. All papers remain readable without JavaScript. News shows the latest six entries (through the April 2026 Microsoft Research fellowship); a native “Earlier news” disclosure keeps the archive accessible with or without JavaScript. Publication rows use fine separators and small category markers. Typography retains 15px black body text in a 640px content column, with a single teal accent for links and controls. Decorative entrance animations and the scroll progress bar have been removed; portrait and message-avatar hover effects respect reduced-motion preferences. The header remains visible, with anchor offsets adjusted to its height.

### Personal message entry

The homepage ends with a cute illustrated avatar and a “Leave me a message”
dialog. The form opens the visitor's email application with a prefilled message
to binwei.yao@wisc.edu; the visitor must send it there. No AI service, backend,
or browser storage is used. A direct email link is available without JavaScript.
The avatar in `assets/images/chat-avatar.png` was restyled using built-in image
generation: cute chibi proportions, round glasses, smiling eyes, blue sweater,
cheek resting on one hand, transparent background.

The homepage displays only publications with `selected: true` (Binwei as first or co-first author). The complete list remains at `/publication/`. Both use the same publication template and retain area filters and reverse chronological ordering. Update the selected flag when adding publications.
