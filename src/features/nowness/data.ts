/**
 * NOWNESS × OVER IT — editorial catalog.
 *
 * Image fields are paths relative to /public/images (e.g. 'stores/lisbon.jpg') and must be
 * rendered through `img()` from ./assets. `node scripts/verify-nowness-images.mjs` asserts every
 * image exists and every `shopProducts` slug is a real catalog product.
 */

export type TopicSlug = 'art-and-design' | 'culture-and-lifestyles' | 'fashion-and-beauty' | 'food-and-travel' | 'music-and-dance'

export type SeriesSlug =
  | 'in-residence'
  | 'define-beauty'
  | 'in-motion'
  | 'sound-and-vision'
  | 'portrait-of-a-place'
  | 'over-it-shorts'
  | 'nowness-picks'
  | 'raw-materials'

export interface Credit {
  role: string
  name: string
}

export interface Film {
  slug: string
  title: string
  series: SeriesSlug
  topic: TopicSlug
  director: string
  /** "m:ss" */
  duration: string
  /** ISO date, YYYY-MM-DD */
  date: string
  location: string
  dek: string
  essay: string[]
  credits: Credit[]
  tags: string[]
  image: string
  /** Product slugs from src/data/products.ts (rendered as "Shop the Story"). */
  shopProducts?: string[]
}

export interface Series {
  slug: SeriesSlug
  title: string
  tagline: string
  description: string
  cover: string
}

export interface Topic {
  slug: TopicSlug
  title: string
  /** Uppercase label used on film pages ("CULTURE AND LIFESTYLES"). */
  label: string
  description: string
  cover: string
}

export interface Playlist {
  slug: string
  title: string
  curator: string
  description: string
  films: string[]
}

export interface Contributor {
  slug: string
  name: string
  city: string
  bio: string
}

export interface MoreToLoveItem {
  title: string
  kicker: string
  body: string
  image: string
  to: string
}

export interface TopicRow {
  title: string
  films: string[]
}

/* ------------------------------------------------------------------ */
/* Topics                                                              */
/* ------------------------------------------------------------------ */

export const topics: Topic[] = [
  {
    slug: 'art-and-design',
    title: 'Art & Design',
    label: 'Art and Design',
    description: 'Studios, workshops and the people who make objects worth keeping — from the print room to the cutting table.',
    cover: 'lookbook/journal-03.jpg',
  },
  {
    slug: 'culture-and-lifestyles',
    title: 'Culture & Lifestyles',
    label: 'Culture and Lifestyles',
    description: 'Subcultures, rituals and the small daily habits that end up defining a generation.',
    cover: 'stores/interior-2.jpg',
  },
  {
    slug: 'fashion-and-beauty',
    title: 'Fashion & Beauty',
    label: 'Fashion and Beauty',
    description: 'Cloth, skin and silhouette: portraits of dressing as a form of authorship.',
    cover: 'hero/womens-winter-2026.jpg',
  },
  {
    slug: 'food-and-travel',
    title: 'Food & Travel',
    label: 'Food and Travel',
    description: 'Tables, counters and cities after hours — slow travel through the places that feed us.',
    cover: 'stores/cafe-hero.jpg',
  },
  {
    slug: 'music-and-dance',
    title: 'Music & Dance',
    label: 'Music and Dance',
    description: 'Bodies in rooms, sound in motion. Choreography, live sessions and the clubs that hold them.',
    cover: 'hero/winter-2026.jpg',
  },
]

/* ------------------------------------------------------------------ */
/* Series                                                              */
/* ------------------------------------------------------------------ */

export const series: Series[] = [
  {
    slug: 'in-residence',
    title: 'In Residence',
    tagline: 'Inside the studios where things get made',
    description:
      'A slow-looking series that moves into a maker’s space for a week and stays until the camera disappears. Ateliers, print rooms and lofts, filmed in natural light.',
    cover: 'stores/lisbon.jpg',
  },
  {
    slug: 'define-beauty',
    title: 'Define Beauty',
    tagline: 'Personal definitions of beauty, in cloth and skin',
    description:
      'Our long-running portrait series asks one question — what is beautiful to you? — and lets the answer take whatever shape it needs. This season: tailoring, texture and the faces that wear them.',
    cover: 'hero/womens-winter-2026.jpg',
  },
  {
    slug: 'in-motion',
    title: 'In Motion',
    tagline: 'Choreography in unexpected rooms',
    description:
      'Dancers and choreographers take over offices, back rooms, stairwells and shop floors. Short, physical films about what happens when a body meets an ordinary space.',
    cover: 'hero/winter-2026.jpg',
  },
  {
    slug: 'sound-and-vision',
    title: 'Sound & Vision',
    tagline: 'Live sessions, recorded where the music lives',
    description:
      'One take, one room, one artist. Sound & Vision records musicians in the places that shaped them — kitchens, gardens, record shops and empty bars.',
    cover: 'stores/porto.jpg',
  },
  {
    slug: 'portrait-of-a-place',
    title: 'Portrait of a Place',
    tagline: 'Cities, filmed slowly',
    description:
      'Neighbourhood studies from the six cities OVER IT calls home. No narration, no guides — just the rhythm of a street from first light to last orders.',
    cover: 'stores/tokyo.jpg',
  },
  {
    slug: 'over-it-shorts',
    title: 'OVER IT Shorts',
    tagline: 'Under two minutes, made in-house',
    description:
      'Quick, playful films made by the OVER IT studio team — the shop floor, the stockroom, the fitting room and the jokes in between.',
    cover: 'stores/interior-1.jpg',
  },
  {
    slug: 'nowness-picks',
    title: 'Nowness Picks',
    tagline: 'The best short films from around the world, chosen by our editors',
    description:
      'Our editors’ selection of independent cinema: festival discoveries, documentary excerpts and singular voices that deserve a wider audience.',
    cover: 'lookbook/hero.jpg',
  },
  {
    slug: 'raw-materials',
    title: 'Raw Materials',
    tagline: 'Where fabric comes from',
    description:
      'Tanneries, mills and weaving sheds. Raw Materials follows a single material from its source to the finished garment — and the hands it passes through.',
    cover: 'lookbook/journal-02.jpg',
  },
]

/* ------------------------------------------------------------------ */
/* Contributors                                                        */
/* ------------------------------------------------------------------ */

export const contributors: Contributor[] = [
  { slug: 'ines-valadares', name: 'Inês Valadares', city: 'Lisbon', bio: 'Documentary filmmaker and former textile student whose films linger on hands, tools and unfinished work.' },
  { slug: 'kenji-morooka', name: 'Kenji Morooka', city: 'Tokyo', bio: 'Cinematographer-turned-director known for rain-soaked city studies shot entirely on long lenses.' },
  { slug: 'marguerite-okafor', name: 'Marguerite Okafor', city: 'London', bio: 'Fashion filmmaker whose portraits treat clothing as a character with its own point of view.' },
  { slug: 'tomas-reboredo', name: 'Tomás Reboredo', city: 'Porto', bio: 'Music video director and sound recordist who records every session live, in one take, with no overdubs.' },
  { slug: 'saskia-lindqvist', name: 'Saskia Lindqvist', city: 'Stockholm', bio: 'Choreographer and director exploring how ordinary architecture changes the way a body moves.' },
  { slug: 'dev-arora', name: 'Dev Arora', city: 'New York', bio: 'Editor and director making deadpan documentaries about artists, collectors and their obsessions.' },
  { slug: 'clemence-duval', name: 'Clémence Duval', city: 'Paris', bio: 'Photographer and filmmaker drawn to dawn light, empty streets and the routines of early risers.' },
  { slug: 'rafa-mendes', name: 'Rafa Mendes', city: 'Lisbon', bio: 'Member of the OVER IT studio team; writes, shoots and edits the OVER IT Shorts on a phone and a tripod.' },
  { slug: 'aiko-hayashida', name: 'Aiko Hayashida', city: 'Tokyo', bio: 'Food writer and director whose films about cafés and counters are built around a single gesture.' },
  { slug: 'jonah-whitlock', name: 'Jonah Whitlock', city: 'London', bio: 'Night-time image-maker capturing Soho’s bars, clubs and late kitchens in grainy 16mm.' },
]

/* ------------------------------------------------------------------ */
/* Films                                                               */
/* ------------------------------------------------------------------ */

function crew(director: string, dop: string, editor: string, music: string, extra: Credit[] = []): Credit[] {
  return [
    { role: 'Director', name: director },
    { role: 'Producer', name: 'NOWNESS × OVER IT Studio' },
    { role: 'Director of Photography', name: dop },
    { role: 'Editor', name: editor },
    { role: 'Music', name: music },
    ...extra,
    { role: 'Styling', name: 'OVER IT Studio' },
  ]
}

export const films: Film[] = [
  {
    slug: 'nowness-picks-the-quiet-hour',
    title: 'Nowness Picks: The Quiet Hour',
    series: 'nowness-picks',
    topic: 'culture-and-lifestyles',
    director: 'Dev Arora',
    duration: '8:12',
    date: '2026-12-16',
    location: 'Lisbon',
    dek: 'Director Dev Arora follows the hour between closing time and darkness in a Lisbon flagship, in an exclusive preview of his festival-bound documentary',
    essay: [
      'Premiered at this year’s DocLisboa, Dev Arora’s The Quiet Hour turns its camera on the sixty minutes after a shop closes its doors — when the lights dim, the music stops and the staff finally get to stand still.',
      'Shot over a single winter in the OVER IT flagship on Rua do Norte, the film catalogues the small rituals of the hour: rails straightened by hand, receipts counted twice, a pair of boots returned to the window display at a slightly better angle. Nobody speaks to camera. Nobody needs to.',
      'In an exclusive excerpt, Arora’s deadpan eye finds comedy and tenderness in the after-hours shop floor, and in the haphazard community of people who keep it running long after the customers have gone home.',
    ],
    credits: crew('Dev Arora', 'Inês Valadares', 'Dev Arora', 'Ana Lua Caiano'),
    tags: ['Documentary', 'Lisbon', 'Retail', 'City Life', 'Humour', 'Night'],
    image: 'lookbook/hero.jpg',
    shopProducts: ['moto-leather-jacket-black', 'heavyweight-pocket-tee-grey', 'washed-dad-cap-charcoal'],
  },
  {
    slug: 'in-motion-night-shift',
    title: 'In Motion: Night Shift',
    series: 'in-motion',
    topic: 'music-and-dance',
    director: 'Saskia Lindqvist',
    duration: '1:42',
    date: '2026-12-14',
    location: 'London',
    dek: 'A lone dancer turns an empty after-hours office into a stage, finding release in fluorescent light and leather',
    essay: [
      'Saskia Lindqvist has always been interested in the rooms we are told not to dance in. For Night Shift, she gave the dancer Ola Brandt a single instruction: the office is yours until the cleaners arrive.',
      'What follows is ninety seconds of controlled abandon — a body sliding across carpet tiles, spinning on a swivel chair, collapsing against a photocopier. Brandt wears the OVER IT Moto Leather Jacket throughout, its weight changing every movement.',
      '“Leather is the opposite of what you’d want to dance in,” says Lindqvist. “That resistance is the choreography.”',
    ],
    credits: crew('Saskia Lindqvist', 'Hugo Barros', 'Mia Sørensen', 'Loraine James', [{ role: 'Dancer', name: 'Ola Brandt' }]),
    tags: ['Dance', 'Choreography', 'Office', 'Leather', 'Short Film'],
    image: 'hero/winter-2026.jpg',
    shopProducts: ['moto-leather-jacket-black', 'over-it-script-tee-black', 'aero-knit-trainer-black'],
  },
  {
    slug: 'in-residence-atelier-lisboa',
    title: 'In Residence: Atelier Lisboa',
    series: 'in-residence',
    topic: 'art-and-design',
    director: 'Inês Valadares',
    duration: '10:18',
    date: '2026-12-11',
    location: 'Lisbon',
    dek: 'Inside the Alfama workshop where OVER IT’s undyed knits are sampled, unpicked and sampled again',
    essay: [
      'Up three flights of stairs in Alfama, behind a door with no sign, six people spend their days making the same sweater over and over until it is right. This is Atelier Lisboa, the sampling room where every OVER IT knit begins.',
      'Inês Valadares spent a week inside, filming the slow arithmetic of the place: gauge swatches pinned to cork boards, a hand-flat machine clattering in the corner, a tape measure draped permanently around the head knitter’s neck.',
      'There is no music in the film, only the sound of the room. Valadares wanted the audience to feel the time it takes. “You can’t rush wool,” the head knitter Dona Rosa tells her, almost as a warning. “It remembers.”',
      'The result is a quiet, absorbing portrait of craft as patience — and a reminder that the clothes we wear every day were once a question someone stayed late to answer.',
    ],
    credits: crew('Inês Valadares', 'Inês Valadares', 'Pedro Saraiva', 'Field recording'),
    tags: ['Craft', 'Knitwear', 'Lisbon', 'Atelier', 'Documentary'],
    image: 'stores/lisbon.jpg',
    shopProducts: ['heavyweight-pocket-tee-grey', 'shawl-collar-cardigan-charcoal', 'raw-selvedge-denim-indigo'],
  },
  {
    slug: 'sound-and-vision-the-porto-tapes',
    title: 'Sound & Vision: The Porto Tapes',
    series: 'sound-and-vision',
    topic: 'music-and-dance',
    director: 'Tomás Reboredo',
    duration: '6:12',
    date: '2026-12-09',
    location: 'Porto',
    dek: 'A riverside session with the Porto trio recording cassette-only folk songs in their grandmother’s kitchen',
    essay: [
      'The trio Maré Baixa only release music on cassette, and only in editions of one hundred. For Sound & Vision, they let Tomás Reboredo record three songs in the kitchen where they first learned to harmonise.',
      'Reboredo recorded everything live, to tape, in a single afternoon. The kettle is audible in the second song; so is a passing tram. He kept both.',
      'The film is less a music video than a document of a place and a sound that may not exist in ten years — warm, imperfect and impossible to replicate.',
    ],
    credits: crew('Tomás Reboredo', 'Carla Pinho', 'Tomás Reboredo', 'Maré Baixa'),
    tags: ['Live Session', 'Folk', 'Porto', 'Cassette', 'Music'],
    image: 'stores/porto.jpg',
  },
  {
    slug: 'define-beauty-powder-and-ink',
    title: 'Define Beauty: Powder & Ink',
    series: 'define-beauty',
    topic: 'fashion-and-beauty',
    director: 'Marguerite Okafor',
    duration: '3:44',
    date: '2026-12-07',
    location: 'Paris',
    dek: 'Three women, three coats, and a palette of powder, camel and ink: Marguerite Okafor on tailoring as self-portrait',
    essay: [
      'For the new season of Define Beauty, Marguerite Okafor asked three Parisian women to choose a coat and tell her what it says about them. A tattoo artist chose powder blue. A cellist chose burgundy. A retired judge chose camel, “because it forgives.”',
      'Okafor films each woman alone in a white room, letting the cloth do most of the talking — the swing of a hem, the weight of a collar turned up against nothing.',
      'The film argues, gently, that beauty is less about how something looks than how it lets you move through the world.',
    ],
    credits: crew('Marguerite Okafor', 'Léa Fontaine', 'Marguerite Okafor', 'Clara Ponty'),
    tags: ['Portrait', 'Tailoring', 'Paris', 'Womenswear', 'Beauty'],
    image: 'hero/womens-winter-2026.jpg',
    shopProducts: ['womens-overcoat-powder-blue', 'womens-wool-coat-burgundy', 'womens-belted-trench-camel'],
  },
  {
    slug: 'in-motion-back-room-rituals',
    title: 'In Motion: Back Room Rituals',
    series: 'in-motion',
    topic: 'music-and-dance',
    director: 'Saskia Lindqvist',
    duration: '9:30',
    date: '2026-12-04',
    location: 'Lisbon',
    dek: 'Four dancers, one bar after closing: a study of touch, trust and tiredness at 4am',
    essay: [
      'Back Room Rituals was filmed in a single night in the bar behind the OVER IT Lisbon flagship, after the last guest had gone. Four dancers, who had never worked together, were given the room and a loose score.',
      'Lindqvist’s camera stays close, almost uncomfortably so. Hands rest on shoulders, heads on chests; bodies hold each other up as exhaustion sets in.',
      'The result sits somewhere between documentary and dance — a portrait of the strange intimacy of the very late night.',
    ],
    credits: crew('Saskia Lindqvist', 'Hugo Barros', 'Mia Sørensen', 'Gaika', [{ role: 'Choreography', name: 'Saskia Lindqvist with the dancers' }]),
    tags: ['Dance', 'Night', 'Bar', 'Choreography', 'Lisbon'],
    image: 'stores/bar.jpg',
  },
  {
    slug: 'raw-materials-shearling',
    title: 'Raw Materials: Shearling',
    series: 'raw-materials',
    topic: 'fashion-and-beauty',
    director: 'Inês Valadares',
    duration: '4:08',
    date: '2026-12-02',
    location: 'Alentejo',
    dek: 'From an Alentejo farm to the finished rider jacket: following a single hide through eleven pairs of hands',
    essay: [
      'Raw Materials begins where most fashion films end: with the thing itself. This episode follows a single shearling hide from a family farm in the Alentejo to the finished OVER IT Shearling Rider.',
      'Along the way it passes through eleven pairs of hands — a farmer, a tanner, a sorter, a cutter, and finally a machinist who has been sewing the same seam for thirty years.',
      'Valadares lets each of them speak briefly about their part, building a quiet case for knowing where your clothes come from.',
    ],
    credits: crew('Inês Valadares', 'Rui Teixeira', 'Pedro Saraiva', 'Bruno Pernadas'),
    tags: ['Leather', 'Supply Chain', 'Craft', 'Portugal', 'Outerwear'],
    image: 'lookbook/journal-06.jpg',
    shopProducts: ['shearling-rider-jacket-brown', 'field-leather-jacket-cognac'],
  },
  {
    slug: 'portrait-of-a-place-tokyo-after-rain',
    title: 'Portrait of a Place: Tokyo After Rain',
    series: 'portrait-of-a-place',
    topic: 'food-and-travel',
    director: 'Kenji Morooka',
    duration: '11:02',
    date: '2026-11-30',
    location: 'Tokyo',
    dek: 'Kenji Morooka’s long-lens study of Ura-Harajuku in the hour after a winter storm',
    essay: [
      'Kenji Morooka waited eleven days for the right rain. When it finally came — heavy, then suddenly gone — he spent the following hour filming the backstreets of Ura-Harajuku from a single rooftop.',
      'Shot entirely on a 600mm lens, the film flattens the city into layers: umbrellas folding, shop shutters rising, steam lifting from a ramen counter.',
      'There are no faces in close-up and no dialogue. Morooka calls it “a weather report for the soul.”',
      'It is the most meditative entry yet in Portrait of a Place, and a perfect antidote to the noise of the season.',
    ],
    credits: crew('Kenji Morooka', 'Kenji Morooka', 'Aiko Hayashida', 'Chihei Hatakeyama'),
    tags: ['Tokyo', 'City Life', 'Rain', 'Travel', 'Slow Cinema'],
    image: 'stores/tokyo.jpg',
    shopProducts: ['technical-shell-parka-olive', 'washed-dad-cap-charcoal'],
  },
  {
    slug: 'over-it-shorts-box-logo',
    title: 'OVER IT Shorts: Box Logo',
    series: 'over-it-shorts',
    topic: 'culture-and-lifestyles',
    director: 'Rafa Mendes',
    duration: '1:51',
    date: '2026-11-27',
    location: 'Lisbon',
    dek: 'One white tee, twelve strangers, one question: what does a logo actually mean?',
    essay: [
      'Rafa Mendes stood outside the Lisbon flagship with a stack of white box logo tees and asked passers-by a simple question: what does a logo mean to you?',
      'The answers ranged from the philosophical (“belonging”) to the practical (“it hides stains”) to the brutally honest (“nothing, but I’ll take a free shirt”).',
      'Cut together in under two minutes, it is a funny, affectionate snapshot of streetwear culture — and of the brand laughing at itself.',
    ],
    credits: crew('Rafa Mendes', 'Rafa Mendes', 'Rafa Mendes', 'OVER IT Studio'),
    tags: ['Streetwear', 'Street Interviews', 'Humour', 'Lisbon'],
    image: 'stores/interior-1.jpg',
    shopProducts: ['vintage-box-logo-tee-white', 'classic-logo-tee-black', 'foam-trucker-cap-white'],
  },
  {
    slug: 'in-residence-the-cafe-at-rua-nova',
    title: 'In Residence: The Café at Rua Nova',
    series: 'in-residence',
    topic: 'food-and-travel',
    director: 'Aiko Hayashida',
    duration: '7:24',
    date: '2026-11-25',
    location: 'Porto',
    dek: 'A week behind the counter of Café OVER IT, where the first espresso is pulled at 6.40am sharp',
    essay: [
      'Aiko Hayashida builds her films around one gesture. In The Café at Rua Nova, it is the tamp: the small, firm press of coffee into the basket that begins every one of the café’s six hundred daily espressos.',
      'Over a week she films head barista Joana and her team as they open, serve, clean and close — a choreography of milk jugs and saucers that rarely misses a beat.',
      'The film is a love letter to the café as a public living room, and to the people who keep it warm.',
    ],
    credits: crew('Aiko Hayashida', 'Carla Pinho', 'Aiko Hayashida', 'Bruno Pernadas'),
    tags: ['Coffee', 'Hospitality', 'Porto', 'Ritual', 'Food'],
    image: 'stores/cafe-interior.jpg',
    shopProducts: ['essential-crew-tee-white', 'field-watch-black'],
  },
  {
    slug: 'define-beauty-the-wool-coat',
    title: 'Define Beauty: The Wool Coat',
    series: 'define-beauty',
    topic: 'fashion-and-beauty',
    director: 'Marguerite Okafor',
    duration: '5:24',
    date: '2026-11-23',
    location: 'London',
    dek: 'A no-nonsense portrait of the coat as armour, heirloom and second skin',
    essay: [
      'Everyone has a coat story. For this episode of Define Beauty, Marguerite Okafor collected a dozen of them — from a grandmother’s camel overcoat to a plaid coat bought with a first pay cheque.',
      'Interwoven with the testimonies is a quiet sequence filmed in the OVER IT pattern room, as a new wool coat is cut and assembled.',
      'The film asks what makes a garment worth keeping, and lands on an answer that is as much about memory as about cloth.',
    ],
    credits: crew('Marguerite Okafor', 'Jonah Whitlock', 'Marguerite Okafor', 'Kelly Lee Owens'),
    tags: ['Outerwear', 'Wool', 'Heirloom', 'Portrait', 'London'],
    image: 'hero/atelier-essentials.jpg',
    shopProducts: ['womens-plaid-wool-coat-navy', 'womens-belted-trench-camel'],
  },
  {
    slug: 'sound-and-vision-ondas',
    title: 'Sound & Vision: Ondas',
    series: 'sound-and-vision',
    topic: 'music-and-dance',
    director: 'Tomás Reboredo',
    duration: '4:33',
    date: '2026-11-20',
    location: 'London',
    dek: 'Lisbon-born producer Ondas builds a track from the sounds of a London record shop, live and in one take',
    essay: [
      'Ondas makes music out of rooms. For Sound & Vision, the Lisbon-born, London-based producer spent an afternoon sampling the creaks, clicks and conversations of a Soho record shop.',
      'Then, in one take and with the shop still open, she built them into a track on a battered sampler balanced on the counter.',
      'Reboredo films the process with a single roaming camera, capturing the moment a room becomes a song.',
    ],
    credits: crew('Tomás Reboredo', 'Jonah Whitlock', 'Tomás Reboredo', 'Ondas'),
    tags: ['Electronic', 'Live Session', 'London', 'Record Shop', 'Sampling'],
    image: 'stores/london.jpg',
  },
  {
    slug: 'portrait-of-a-place-le-marais-at-dawn',
    title: 'Portrait of a Place: Le Marais at Dawn',
    series: 'portrait-of-a-place',
    topic: 'food-and-travel',
    director: 'Clémence Duval',
    duration: '9:27',
    date: '2026-11-18',
    location: 'Paris',
    dek: 'Bakers, street sweepers and night-shift nurses: the Marais before the rest of Paris wakes',
    essay: [
      'Clémence Duval has been photographing the Marais at dawn for a decade. This is her first film about it, and it feels like the distillation of every one of those mornings.',
      'Between 5 and 7am, the neighbourhood belongs to a different population: bakers sliding trays into ovens, sweepers hosing down cobbles, nurses walking home in the blue light.',
      'Duval films them with enormous respect, and the city that emerges is softer, slower and more generous than the one tourists see.',
    ],
    credits: crew('Clémence Duval', 'Clémence Duval', 'Léa Fontaine', 'Nils Frahm'),
    tags: ['Paris', 'Dawn', 'City Life', 'Travel', 'Documentary'],
    image: 'stores/paris-2.jpg',
  },
  {
    slug: 'raw-materials-selvedge',
    title: 'Raw Materials: Selvedge',
    series: 'raw-materials',
    topic: 'art-and-design',
    director: 'Kenji Morooka',
    duration: '3:28',
    date: '2026-11-16',
    location: 'Okayama',
    dek: 'On a shuttle loom in Okayama, the denim for OVER IT’s raw selvedge jeans is woven at a walking pace',
    essay: [
      'Modern looms weave denim at astonishing speed. The shuttle looms of Okayama do not. They produce a narrow, dense cloth with a clean self-finished edge — the selvedge — at roughly the pace of a slow walk.',
      'Kenji Morooka filmed one such mill over three days, focusing on the rhythmic, almost musical clatter of the shuttle and the people who keep the old machines alive.',
      'It is a short, hypnotic film about the value of doing things slowly, and the cloth that results.',
    ],
    credits: crew('Kenji Morooka', 'Kenji Morooka', 'Aiko Hayashida', 'Field recording'),
    tags: ['Denim', 'Japan', 'Weaving', 'Craft', 'Selvedge'],
    image: 'lookbook/journal-03.jpg',
    shopProducts: ['raw-selvedge-denim-indigo', 'denim-trucker-jacket-indigo', 'sherpa-denim-jacket-indigo'],
  },
  {
    slug: 'in-motion-altitude',
    title: 'In Motion: Altitude',
    series: 'in-motion',
    topic: 'music-and-dance',
    director: 'Saskia Lindqvist',
    duration: '7:25',
    date: '2026-11-13',
    location: 'Serra da Estrela',
    dek: 'Two dancers in technical shells perform a duet against the wind at 1,993 metres',
    essay: [
      'Altitude was filmed on the highest point of mainland Portugal in a single, freezing morning. The dancers wore OVER IT technical shells; the wind did the rest.',
      'Lindqvist choreographed the piece around resistance — every movement is a negotiation with the weather, every lift a small act of defiance.',
      'The result is the most elemental In Motion film yet, and a striking demonstration of what clothing built for the outdoors can actually do.',
    ],
    credits: crew('Saskia Lindqvist', 'Rui Teixeira', 'Mia Sørensen', 'Ben Frost', [{ role: 'Dancers', name: 'Ola Brandt, Kofi Mensah' }]),
    tags: ['Dance', 'Mountains', 'Outdoors', 'Technical Outerwear', 'Wind'],
    image: 'hero/technical-outerwear.jpg',
    shopProducts: ['technical-shell-parka-olive', 'nylon-bomber-rust', 'city-daypack-navy'],
  },
  {
    slug: 'nowness-picks-the-pour',
    title: 'Nowness Picks: The Pour',
    series: 'nowness-picks',
    topic: 'food-and-travel',
    director: 'Aiko Hayashida',
    duration: '3:15',
    date: '2026-11-11',
    location: 'Tokyo',
    dek: 'Ninety seconds, one kettle, one cup: a meditation on the perfect pour-over',
    essay: [
      'The Pour is exactly what it says: a single pour-over coffee, made by a single barista, filmed in a single unbroken shot.',
      'Aiko Hayashida slows the footage just enough that every spiral of water becomes visible, every bloom of grounds a small event.',
      'Selected by our editors for its total, uncompromising focus — a film that rewards your full attention.',
    ],
    credits: crew('Aiko Hayashida', 'Kenji Morooka', 'Aiko Hayashida', 'Ryuichi Sakamoto (licensed)'),
    tags: ['Coffee', 'Tokyo', 'Ritual', 'One Take', 'Food'],
    image: 'stores/cafe-pourover.jpg',
  },
  {
    slug: 'over-it-shorts-shop-floor',
    title: 'OVER IT Shorts: Shop Floor',
    series: 'over-it-shorts',
    topic: 'culture-and-lifestyles',
    director: 'Rafa Mendes',
    duration: '1:28',
    date: '2026-11-09',
    location: 'Lisbon',
    dek: 'The stockroom team stages a fashion show with whatever is left on the rails at closing time',
    essay: [
      'Every Thursday, the OVER IT stockroom team has fifteen minutes between the last customer and the alarm being set. Last month, they used it to stage a fashion show.',
      'Rafa Mendes filmed it on his phone. The runway is the main aisle; the soundtrack is whatever was on the shop playlist; the looks are assembled from the returns rail.',
      'It is silly, joyful and deeply sincere — exactly what the Shorts are for.',
    ],
    credits: crew('Rafa Mendes', 'Rafa Mendes', 'Rafa Mendes', 'OVER IT Studio'),
    tags: ['Humour', 'Behind the Scenes', 'Retail', 'Fashion Show'],
    image: 'stores/interior-3.jpg',
    shopProducts: ['williams-hoodie-heather-grey', 'nelson-crewneck-white'],
  },
  {
    slug: 'in-residence-bowery-loft',
    title: 'In Residence: Bowery Loft',
    series: 'in-residence',
    topic: 'art-and-design',
    director: 'Dev Arora',
    duration: '18:36',
    date: '2026-11-06',
    location: 'New York',
    dek: 'Painter Lou Sato has lived and worked in the same Bowery loft since 1979. We moved in for a week',
    essay: [
      'Lou Sato’s loft is a museum of forty-five years of work: canvases stacked twelve deep, a kitchen that doubles as a print studio, a bed hidden behind a wall of paint tins.',
      'Dev Arora spent a week living alongside Sato as he prepared for his first retrospective, filming the slow process of deciding what to show — and what to finally throw away.',
      'Funny, poignant and occasionally exasperating, Bowery Loft is a portrait of an artist and of a New York that is disappearing.',
      'Sato’s retrospective opens at the New Museum in February 2027.',
    ],
    credits: crew('Dev Arora', 'Ellie Chen', 'Dev Arora', 'Arthur Russell (licensed)'),
    tags: ['Painting', 'New York', 'Artist Studio', 'Documentary', 'Archive'],
    image: 'stores/new-york.jpg',
  },
  {
    slug: 'portrait-of-a-place-soho-nocturne',
    title: 'Portrait of a Place: Soho Nocturne',
    series: 'portrait-of-a-place',
    topic: 'food-and-travel',
    director: 'Jonah Whitlock',
    duration: '22:34',
    date: '2026-11-04',
    location: 'London',
    dek: 'Jonah Whitlock’s grainy 16mm love letter to Soho between midnight and the first bus',
    essay: [
      'Soho at night has been filmed a thousand times. Jonah Whitlock’s Soho Nocturne feels like the first time anyone has bothered to listen to it.',
      'Shot on 16mm over a winter of night walks, the film moves between the last kitchens, the last bars and the first cleaners, its soundtrack built from overheard fragments.',
      'At twenty-two minutes, it is the longest Portrait of a Place yet — and one of the most immersive.',
    ],
    credits: crew('Jonah Whitlock', 'Jonah Whitlock', 'Marguerite Okafor', 'Burial (licensed)'),
    tags: ['London', 'Night', '16mm', 'City Life', 'Soho'],
    image: 'stores/london-2.jpg',
  },
  {
    slug: 'define-beauty-bare-skin-heavy-cloth',
    title: 'Define Beauty: Bare Skin, Heavy Cloth',
    series: 'define-beauty',
    topic: 'fashion-and-beauty',
    director: 'Marguerite Okafor',
    duration: '8:33',
    date: '2026-11-02',
    location: 'Lisbon',
    dek: 'Make-up artist Nadia Ferro on the beauty of faces left alone, and clothes that do the talking',
    essay: [
      'Nadia Ferro has done make-up for some of the biggest campaigns in Europe. Her favourite look, she says, is none at all.',
      'In this Define Beauty portrait, Okafor films Ferro preparing models for the OVER IT Winter lookbook — mostly by taking things away. A touch of balm, a brushed brow, nothing more.',
      'Against heavy wools and leathers, the bare faces look startlingly modern. The film makes a quiet case for restraint.',
    ],
    credits: crew('Marguerite Okafor', 'Léa Fontaine', 'Marguerite Okafor', 'Clara Ponty', [{ role: 'Make-up', name: 'Nadia Ferro' }]),
    tags: ['Beauty', 'Make-up', 'Lookbook', 'Portrait', 'Minimalism'],
    image: 'lookbook/journal-04.jpg',
    shopProducts: ['womens-chevron-knit-rust', 'womens-relaxed-trouser-blue'],
  },
  {
    slug: 'sound-and-vision-garden-sessions',
    title: 'Sound & Vision: Garden Sessions',
    series: 'sound-and-vision',
    topic: 'music-and-dance',
    director: 'Tomás Reboredo',
    duration: '7:52',
    date: '2026-10-30',
    location: 'Porto',
    dek: 'A string quartet plays among the lemon trees of the café garden as the autumn light goes',
    essay: [
      'The garden behind Café OVER IT in Porto is the size of a tennis court and full of lemon trees. For one evening in October, it was also a concert hall.',
      'Quarteto Lumen played three short pieces as the light went from gold to blue. Reboredo recorded them with two microphones and filmed with a single, slowly circling camera.',
      'Birds, a distant church bell and the clink of glasses all made the final mix.',
    ],
    credits: crew('Tomás Reboredo', 'Carla Pinho', 'Tomás Reboredo', 'Quarteto Lumen'),
    tags: ['Classical', 'Strings', 'Garden', 'Porto', 'Live Session'],
    image: 'stores/cafe-garden.jpg',
  },
  {
    slug: 'raw-materials-vegetable-tanned',
    title: 'Raw Materials: Vegetable-Tanned',
    series: 'raw-materials',
    topic: 'art-and-design',
    director: 'Inês Valadares',
    duration: '6:53',
    date: '2026-10-28',
    location: 'Tuscany',
    dek: 'Bark, water and forty days: the Tuscan tannery behind OVER IT’s small leather goods',
    essay: [
      'Vegetable tanning is the oldest way of turning hide into leather, and one of the slowest. It uses tannins from tree bark instead of chemicals, and takes around forty days.',
      'Valadares films a family tannery outside Florence that has worked this way for four generations, following hides through the pits, the drums and the drying lofts.',
      'The leather that emerges ages beautifully — darkening, softening and recording the life of whoever carries it.',
    ],
    credits: crew('Inês Valadares', 'Rui Teixeira', 'Pedro Saraiva', 'Field recording'),
    tags: ['Leather', 'Italy', 'Tannery', 'Craft', 'Accessories'],
    image: 'lookbook/journal-02.jpg',
    shopProducts: ['leather-bifold-wallet-brown', 'leather-derby-brown', 'field-leather-jacket-cognac'],
  },
  {
    slug: 'in-motion-after-dark',
    title: 'In Motion: After Dark',
    series: 'in-motion',
    topic: 'fashion-and-beauty',
    director: 'Saskia Lindqvist',
    duration: '4:41',
    date: '2026-10-26',
    location: 'Lisbon',
    dek: 'The OVER IT Winter 2026 lookbook, set in motion through the empty streets of the Bairro Alto',
    essay: [
      'After Dark began life as a lookbook. Saskia Lindqvist turned it into a dance film, taking the ten looks of OVER IT Winter 2026 out of the studio and into the streets of the Bairro Alto after midnight.',
      'Each look gets a short solo: a slow spin under a street lamp, a run down a tiled staircase, a pause in a doorway.',
      'The collection is about weight and texture; the film makes you feel both.',
    ],
    credits: crew('Saskia Lindqvist', 'Hugo Barros', 'Mia Sørensen', 'Loraine James'),
    tags: ['Lookbook', 'Fashion Film', 'Lisbon', 'Night', 'Winter 2026'],
    image: 'lookbook/journal-01.jpg',
    shopProducts: ['moto-leather-jacket-black', 'studded-shoulder-bag-silver', 'womens-utility-field-jacket-olive'],
  },
  {
    slug: 'nowness-picks-window-seat',
    title: 'Nowness Picks: Window Seat',
    series: 'nowness-picks',
    topic: 'culture-and-lifestyles',
    director: 'Clémence Duval',
    duration: '10:00',
    date: '2026-10-23',
    location: 'Paris',
    dek: 'A single café window, a single day, and the hundreds of lives that pass in front of it',
    essay: [
      'Clémence Duval set up a camera behind a café window in the 11th arrondissement at opening time and left it running until close.',
      'Window Seat condenses those fourteen hours into ten minutes: commuters, lovers, dog walkers, a man who passes nine times. The glass becomes a screen, the street a cast.',
      'Chosen by our editors for its patience and its unexpected humour.',
    ],
    credits: crew('Clémence Duval', 'Clémence Duval', 'Léa Fontaine', 'Erik Satie (arr. Clara Ponty)'),
    tags: ['Paris', 'Café', 'Observation', 'Time-lapse', 'Humour'],
    image: 'stores/cafe-window.jpg',
  },
  {
    slug: 'over-it-shorts-the-fitting',
    title: 'OVER IT Shorts: The Fitting',
    series: 'over-it-shorts',
    topic: 'fashion-and-beauty',
    director: 'Rafa Mendes',
    duration: '1:37',
    date: '2026-10-21',
    location: 'Lisbon',
    dek: 'Ninety seconds in the fitting room with the studio’s most opinionated tailor',
    essay: [
      'Senhor Abílio has been altering trousers for OVER IT since the first shop opened. He has opinions about hems. He has opinions about everything.',
      'Rafa Mendes filmed a single fitting — an oxford shirt and a pair of chinos — and let Abílio talk.',
      'The result is ninety seconds of tailoring wisdom, delivered with the comic timing of a man who has seen every possible mistake.',
    ],
    credits: crew('Rafa Mendes', 'Rafa Mendes', 'Rafa Mendes', 'OVER IT Studio', [{ role: 'Tailor', name: 'Abílio Santos' }]),
    tags: ['Tailoring', 'Humour', 'Behind the Scenes', 'Menswear'],
    image: 'stores/interior-4.jpg',
    shopProducts: ['oxford-button-down-chambray', 'tapered-chino-khaki'],
  },
  {
    slug: 'portrait-of-a-place-ribeira',
    title: 'Portrait of a Place: Ribeira',
    series: 'portrait-of-a-place',
    topic: 'food-and-travel',
    director: 'Tomás Reboredo',
    duration: '6:31',
    date: '2026-10-19',
    location: 'Porto',
    dek: 'Fishermen, port lodges and laundry lines: Porto’s riverfront in one long autumn afternoon',
    essay: [
      'Tomás Reboredo grew up three streets from the Ribeira. His Portrait of a Place is the film of someone who knows exactly where to stand.',
      'He moves from the fish market to the port lodges across the river, pausing on laundry lines, card games and the light on the Dom Luís bridge.',
      'Built around a field recording of the neighbourhood, it is a film you hear as much as see.',
    ],
    credits: crew('Tomás Reboredo', 'Carla Pinho', 'Tomás Reboredo', 'Field recording'),
    tags: ['Porto', 'River', 'Travel', 'Neighbourhood', 'Field Recording'],
    image: 'stores/porto-2.jpg',
  },
  {
    slug: 'in-residence-the-print-room',
    title: 'In Residence: The Print Room',
    series: 'in-residence',
    topic: 'art-and-design',
    director: 'Marguerite Okafor',
    duration: '5:16',
    date: '2026-10-16',
    location: 'London',
    dek: 'Screen-printers Hale & Daughter on ink, accidents and the graphic tees they print by hand',
    essay: [
      'In a railway arch in Hackney, father and daughter Rob and Ama Hale print every graphic tee for OVER IT London by hand, one colour at a time.',
      'Okafor films a full print run, from mixing ink to pulling the squeegee to hanging the shirts to dry, and lets the Hales talk about the happy accidents that make each print unique.',
      'It is a warm, tactile portrait of a family business — and of the idea that a mass-produced object can still carry a human mark.',
    ],
    credits: crew('Marguerite Okafor', 'Jonah Whitlock', 'Marguerite Okafor', 'Kelly Lee Owens'),
    tags: ['Screen Printing', 'London', 'Graphic Design', 'Family Business', 'Craft'],
    image: 'stores/interior-2.jpg',
    shopProducts: ['graphic-pullover-hoodie-gold', 'womens-cropped-graphic-tee-black', 'contrast-stitch-tee-navy'],
  },
]

/* ------------------------------------------------------------------ */
/* Playlists                                                           */
/* ------------------------------------------------------------------ */

export const playlists: Playlist[] = [
  {
    slug: 'made-by-hand',
    title: 'Made by Hand',
    curator: 'NOWNESS Editors',
    description: 'Ateliers, looms, tanneries and print rooms — films about the people who still make things one at a time.',
    films: ['in-residence-atelier-lisboa', 'raw-materials-selvedge', 'raw-materials-vegetable-tanned', 'in-residence-the-print-room', 'raw-materials-shearling'],
  },
  {
    slug: 'after-midnight',
    title: 'After Midnight',
    curator: 'Jonah Whitlock',
    description: 'Night films for night owls: empty offices, back rooms and the city between last orders and the first bus.',
    films: ['portrait-of-a-place-soho-nocturne', 'in-motion-back-room-rituals', 'in-motion-night-shift', 'in-motion-after-dark', 'nowness-picks-the-quiet-hour'],
  },
  {
    slug: 'slow-cinema',
    title: 'Slow Cinema',
    curator: 'Kenji Morooka',
    description: 'Long takes, long lenses and no hurry. Put the phone down for these.',
    films: ['portrait-of-a-place-tokyo-after-rain', 'nowness-picks-window-seat', 'portrait-of-a-place-le-marais-at-dawn', 'nowness-picks-the-pour'],
  },
  {
    slug: 'coffee-and-company',
    title: 'Coffee & Company',
    curator: 'Café OVER IT',
    description: 'Counters, kettles and the public living rooms we call cafés.',
    films: ['in-residence-the-cafe-at-rua-nova', 'nowness-picks-the-pour', 'nowness-picks-window-seat', 'sound-and-vision-garden-sessions'],
  },
  {
    slug: 'bodies-in-rooms',
    title: 'Bodies in Rooms',
    curator: 'Saskia Lindqvist',
    description: 'Every In Motion film, plus the sessions that inspired them.',
    films: ['in-motion-night-shift', 'in-motion-back-room-rituals', 'in-motion-altitude', 'in-motion-after-dark', 'sound-and-vision-ondas'],
  },
  {
    slug: 'studio-in-two-minutes',
    title: 'The Studio in Two Minutes',
    curator: 'OVER IT Studio',
    description: 'The quickest way to get to know us: every OVER IT Short, back to back.',
    films: ['over-it-shorts-box-logo', 'over-it-shorts-shop-floor', 'over-it-shorts-the-fitting'],
  },
]

/* ------------------------------------------------------------------ */
/* Homepage curation                                                   */
/* ------------------------------------------------------------------ */

export const homeCuration = {
  hero: 'nowness-picks-the-quiet-hour',
  topicRows: [
    { title: 'The Art of Slowing Down', films: ['raw-materials-selvedge', 'portrait-of-a-place-tokyo-after-rain', 'nowness-picks-the-pour'] },
    { title: 'Dance on Film', films: ['in-motion-altitude', 'in-motion-back-room-rituals', 'in-motion-after-dark'] },
    { title: 'Made by Hand', films: ['in-residence-atelier-lisboa', 'raw-materials-vegetable-tanned', 'in-residence-the-print-room'] },
  ] satisfies TopicRow[],
  featuredSeries: { series: 'in-motion' as SeriesSlug, films: ['in-motion-night-shift', 'in-motion-back-room-rituals'] },
  picks: ['nowness-picks-the-quiet-hour', 'portrait-of-a-place-soho-nocturne', 'in-residence-bowery-loft', 'define-beauty-powder-and-ink', 'sound-and-vision-the-porto-tapes', 'raw-materials-selvedge'],
}

export const moreToLove: MoreToLoveItem[] = [
  {
    kicker: 'Exhibition',
    title: 'Lou Sato: Forty-Five Years on the Bowery',
    body: 'The New Museum presents the first retrospective of painter Lou Sato, whose Bowery loft is the subject of our latest In Residence film. Bringing together more than 120 canvases, prints and notebooks — many never shown before — the exhibition traces a singular practice shaped by one room and one street across four and a half decades. 12 February – 30 May 2027.',
    image: 'stores/new-york-2.jpg',
    to: '/nowness/watch/in-residence-bowery-loft',
  },
  {
    kicker: 'Event',
    title: 'Garden Sessions Live at Café OVER IT Porto',
    body: 'Following our Sound & Vision film, Quarteto Lumen return to the lemon-tree garden behind Café OVER IT for three candlelit winter concerts. Programmes range from Haydn to new commissions by Porto composers, with coffee and pastéis served from the café counter. Free with registration in store. Fridays, 9, 16 and 23 January 2027.',
    image: 'stores/cafe-front.jpg',
    to: '/nowness/watch/sound-and-vision-garden-sessions',
  },
  {
    kicker: 'Installation',
    title: 'After Dark: The Lookbook as Cinema',
    body: 'The OVER IT Lisbon flagship turns its windows into screens this season, looping In Motion: After Dark from dusk until 2am. Inside, the ten looks of Winter 2026 are shown alongside the dancers’ annotated choreography notes and stills from the shoot. Open late every Thursday until 26 February 2027.',
    image: 'stores/lisbon-2.jpg',
    to: '/lookbook',
  },
]

/* ------------------------------------------------------------------ */
/* Lookups & helpers                                                   */
/* ------------------------------------------------------------------ */

/** Films sorted newest first. */
export const filmsByDate: Film[] = [...films].sort((a, b) => b.date.localeCompare(a.date))

export const filmBySlug = (slug: string) => films.find((f) => f.slug === slug)
export const seriesBySlug = (slug: string) => series.find((s) => s.slug === slug)
export const topicBySlug = (slug: string) => topics.find((t) => t.slug === slug)
export const playlistBySlug = (slug: string) => playlists.find((p) => p.slug === slug)
export const contributorByName = (name: string) => contributors.find((c) => c.name === name)

export const filmsInSeries = (slug: string) => filmsByDate.filter((f) => f.series === slug)
export const filmsInTopic = (slug: string) => filmsByDate.filter((f) => f.topic === slug)
export const filmsByDirector = (name: string) => filmsByDate.filter((f) => f.director === name)
export const filmsWithTag = (tag: string) => filmsByDate.filter((f) => f.tags.includes(tag))

export function resolveFilms(slugs: string[]): Film[] {
  return slugs.map(filmBySlug).filter((f): f is Film => !!f)
}

export function durationToSeconds(d: string): number {
  const [m, s] = d.split(':').map(Number)
  return (m || 0) * 60 + (s || 0)
}

export function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** "14 December 2026" (cards). */
export function formatCardDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

/** "December 16, 2026" (article). */
export function formatLongDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${MONTHS[m - 1]} ${d}, ${y}`
}

export function totalDuration(list: Film[]): string {
  const sec = list.reduce((n, f) => n + durationToSeconds(f.duration), 0)
  const m = Math.round(sec / 60)
  return m >= 60 ? `${Math.floor(m / 60)} hr ${m % 60} min` : `${m} min`
}
