# KiKai Dojo website

Static site built with [Eleventy](https://www.11ty.dev/) and edited through [Pages CMS](https://pagescms.org/).

- Content: `src/_data/*.yml` (pages) and `src/corsi/*.md` (one file per course)
- Templates: `src/_includes/`, `src/*.njk` · Styles: `src/style.css`
- Images: `src/img/` · Documents: `src/files/`
- CMS forms: `.pages.yml`

```sh
npm install
npm start        # dev server on http://localhost:8765
npm run build    # output in _site/
```
