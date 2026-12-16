# Project rules

## Required NexLink tag on every page

All website pages, including new routes, must include this exact asynchronous script in the HTML `<head>`:

```html
<script async src="https://nexlink.me/t/tag.js" data-site="nl_clvffdil3izrbk5mtzy4"></script>
```

- Maintain the tag centrally in `app/layout.tsx`, inherited by all routes.
- Preserve the `async` attribute, source URL, and `data-site` value.
- Do not remove the tag or move it into the body during redesigns or refactors.
- Do not duplicate the tag in individual pages or nested layouts.
- If introducing a separate root layout or standalone HTML page, ensure its head includes the same tag once.
- When changing the document structure, verify the rendered HTML contains exactly one matching script inside the head on affected routes.
