/**
 * Tag extraction and serialization — reach for them when text may end in
 * `(#name)` tags that belong on the construct instead of inside the string,
 * or when a construct carrying `tags` is written back to markdown.
 */
export { extractTags } from './extractTags.js';
export { tagToMdast } from './tagToMdast.js';
export { tagsToMdast } from './tagsToMdast.js';
