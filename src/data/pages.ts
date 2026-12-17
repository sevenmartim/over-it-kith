export interface InfoPage {
  title: string
  sections: { heading?: string; body: string[] }[]
}

export const infoPages: Record<string, InfoPage> = {
  about: {
    title: 'About OVER IT',
    sections: [
      { body: ['OVER IT was founded in Lisbon in 2019 by a small team of designers who were tired of disposable fashion. We make contemporary streetwear in limited runs, produced with family-owned factories across northern Portugal.', 'Every piece is designed to be worn hard and kept for years: heavyweight fabrics, reinforced seams and timeless silhouettes that outlast the moment.'] },
      { heading: 'Craft', body: ['Our fleece is knitted and garment-dyed in Barcelos. Our leathers are tanned in Alcanena. Our knitwear is hand-finished in Guimarães.'] },
    ],
  },
  careers: { title: 'Careers', sections: [{ body: ['We are always looking for people who care about product, craft and community. Current openings include Retail Associate (Lisbon), Visual Merchandiser (Porto) and Junior Product Developer (Remote).', 'Send your CV and portfolio to careers@overit.example.'] }] },
  contact: { title: 'Contact', sections: [{ heading: 'Customer Care', body: ['Monday – Friday, 09:00 – 18:00 WET.', 'Email: care@overit.example'] }, { heading: 'Press', body: ['press@overit.example'] }] },
  shipping: {
    title: 'Shipping',
    sections: [
      { body: ['We ship worldwide from our warehouse in Porto. Orders placed before 13:00 WET on business days ship the same day.'] },
      { heading: 'Rates', body: ['Standard (3–5 business days): €8, complimentary on orders over €150.', 'Express (1–2 business days): €18.'] },
      { heading: 'Duties', body: ['Orders shipped outside the EU may be subject to import duties and taxes, which are the responsibility of the recipient.'] },
    ],
  },
  returns: { title: 'Returns & Exchanges', sections: [{ body: ['Unworn, unwashed items with original tags may be returned within 30 days of delivery for a full refund to the original payment method.', 'Exchanges for a different size are free of charge. Final sale items are marked at checkout and cannot be returned.'] }] },
  faq: {
    title: 'FAQ',
    sections: [
      { heading: 'How do your sizes fit?', body: ['Most OVER IT tops have a relaxed, boxy fit. If you are between sizes, we recommend sizing down. See the Size Guide for measurements.'] },
      { heading: 'Can I change my order?', body: ['We process orders quickly. Contact Customer Care within one hour of ordering and we will do our best.'] },
      { heading: 'Do you restock sold-out items?', body: ['Core essentials are restocked seasonally. Limited releases are not restocked.'] },
    ],
  },
  privacy: { title: 'Privacy Policy', sections: [{ body: ['We collect only the data necessary to fulfil your order and, with your consent, to send you marketing communications. We never sell your personal data.', 'You may request access to or deletion of your data at any time by contacting privacy@overit.example.'] }] },
  terms: { title: 'Terms of Service', sections: [{ body: ['By using this website you agree to these terms. All prices include VAT where applicable. We reserve the right to cancel orders in the event of pricing errors.', 'This storefront is a demonstration; no real orders or payments are processed.'] }] },
  accessibility: { title: 'Accessibility', sections: [{ body: ['We are committed to making our website usable by everyone. If you experience any difficulty, please contact care@overit.example and we will assist you.'] }] },
  stores: {
    title: 'Stores',
    sections: [
      { heading: 'Lisbon', body: ['Rua Garrett 74, Chiado, 1200-204 Lisboa', 'Mon–Sun 10:00–20:00'] },
      { heading: 'Porto', body: ['Rua das Flores 112, 4050-265 Porto', 'Mon–Sat 10:00–19:30'] },
    ],
  },
  'size-guide': {
    title: 'Size Guide',
    sections: [
      { heading: 'Tops (chest, cm)', body: ['XS 88–92 · S 92–96 · M 96–102 · L 102–108 · XL 108–114 · XXL 114–120'] },
      { heading: 'Bottoms (waist, cm)', body: ['XS 70–74 · S 74–78 · M 78–84 · L 84–90 · XL 90–96 · XXL 96–102'] },
      { heading: 'Footwear (EU)', body: ['Our footwear runs true to size. Half sizes should size up.'] },
    ],
  },
}
