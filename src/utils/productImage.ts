/**
 * Pilot catalogue images (public/images/pilot) are 3:4 portrait: a_produto = white #FFFFFF
 * packshot, b/c = model shots. Square tiles show the packshot whole (object-contain on white)
 * instead of cropping collars and hems; model shots keep object-cover.
 */
export const isPilotImage = (src: string) => src.includes('images/pilot/')

export const isPilotPackshot = (src: string) => isPilotImage(src) && /\/a_produto\.jpg$/.test(src)

/**
 * object-fit class for a product image inside a square (or 4:5) white tile. Pilot model shots
 * are cropped slightly towards the top so faces/collars stay in frame.
 */
export const productImageFit = (src: string) =>
  isPilotPackshot(src) ? 'object-contain' : isPilotImage(src) ? 'object-cover object-[50%_30%]' : 'object-cover'
