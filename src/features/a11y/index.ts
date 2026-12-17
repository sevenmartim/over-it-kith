// Session 18 — Accessibility (WCAG 2.2 AA) & SEO public API.
export { default as SkipLink, SkipLinks } from './SkipLink'
export { default as useFocusTrap, getFocusable, FOCUSABLE_SELECTOR, type FocusTrapOptions } from './useFocusTrap'
export { default as useRovingFocus, type RovingFocusOptions } from './useRovingFocus'
export { default as AccessibleDialog, type AccessibleDialogProps, type DialogVariant } from './AccessibleDialog'
export { Banner, Nav, Main, Region, Complementary, ContentInfo, SearchLandmark } from './Landmarks'
export { default as VisuallyHidden } from './VisuallyHidden'
export { default as LiveRegionProvider, useAnnounce } from './LiveRegion'
export { default as RouteAnnouncer } from './RouteAnnouncer'
export { default as A11yGlobalStyles } from './A11yGlobalStyles'

export { default as Seo, type SeoProps } from './seo/Seo'
export { default as JsonLd } from './seo/JsonLd'
export { HomeSeo, ProductSeo, CollectionSeo, NoIndexSeo } from './seo/presets'
export {
  organizationJsonLd,
  websiteJsonLd,
  productJsonLd,
  breadcrumbJsonLd,
  collectionJsonLd,
  serializeJsonLd,
  type JsonLdObject,
  type Crumb,
} from './seo/jsonld'
export { SITE_URL, absUrl, DEFAULT_OG_IMAGE } from './seo/siteConfig'
