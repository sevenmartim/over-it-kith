import { serializeJsonLd, type JsonLdObject } from './jsonld'

/** Renders one or more JSON-LD blocks inline. Valid anywhere in the document per Google. */
export default function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
}
