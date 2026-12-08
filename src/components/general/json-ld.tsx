/**
 * Structured data for search engines. "<" is escaped so text from the CMS
 * can never close the script tag.
 */
const JsonLd = ({ data }: { data: unknown }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
  />
);

export default JsonLd;
