# Operating the local site

Use the lockfile and the Node version in the README. Keep a reviewed copy of the source, public media and lockfile together before editing. Change navigation in src/data/navigation.yaml and brand settings in src/data/site.yaml. Only add real contact links once approved.

For each change, run all README checks, preview the compiled output and record the content reviewer and supporting evidence privately. To roll back locally, restore the previous reviewed source and assets together, reinstall from its lockfile and rebuild. Keep personal inquiries out of fixtures, screenshots, console logs and browser storage.

When a build fails, inspect the first Astro schema or reference error. Check filename, IDs, slug collisions, category status and image path case. Leave incomplete records in draft. Re-run the generated-site audit after rebuilding so the audit sees current HTML.
