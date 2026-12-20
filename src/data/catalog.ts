import heroNecklaceImg from '../assets/images/hero_necklace_campaign_1797766617199.jpg';
import solitaireRingImg from '../assets/images/product_solitaire_ring_1797766616208.jpg';
import emeraldCuffImg from '../assets/images/product_emerald_cuff_1797766616910.jpg';
import pearlEarringsImg from '../assets/images/product_pearl_earrings_1797766616968.jpg';
import signetPendantImg from '../assets/images/product_signet_pendant_1797766619969.jpg';
import goldWatchImg from '../assets/images/product_gold_watch_1797767137106.jpg';
import sapphireBroochImg from '../assets/images/product_sapphire_brooch_1797767138390.jpg';
import rubyNecklaceImg from '../assets/images/product_ruby_necklace_1797767138509.jpg';
import diamondTiaraImg from '../assets/images/product_diamond_tiara_1797767138286.jpg';
import onyxSignetImg from '../assets/images/product_onyx_signet_1797767139626.jpg';
import tennisBraceletImg from '../assets/images/product_tennis_bracelet_1797767140651.jpg';
import atelierImg from '../assets/images/atelier_craftsmanship_1797766619712.jpg';
import modelNecklaceImg from '../assets/images/model_wearing_necklace_1797767567224.jpg';
import modelRingImg from '../assets/images/model_wearing_ring_1797767567320.jpg';
import modelCuffImg from '../assets/images/model_wearing_emerald_cuff_1797767568829.jpg';
import modelEarringsImg from '../assets/images/model_wearing_earrings_1797767568278.jpg';
import modelRubyBridalImg from '../assets/images/model_wearing_ruby_bridal_1797767567716.jpg';
import modelWatchBroochImg from '../assets/images/model_wearing_watch_brooch_1797767569312.jpg';

export type Category =
  | 'All'
  | 'Necklaces'
  | 'Rings'
  | 'Bracelets'
  | 'Earrings'
  | 'Watches'
  | 'Brooches'
  | 'Bridal'
  | 'Signets';

export type PageRoute = 'home' | 'collections' | 'atelier' | 'maison';

export type TransitionMaskType = 'circular' | 'diagonal' | 'horizontal';

export interface AnatomyPoint {
  id: string;
  label: string;
  detail: string;
  anchorX: number;
  anchorY: number;
  side: 'left' | 'right';
  calloutY: number;
}

export interface GalleryView {
  id: string;
  label: string;
  objectPosition: string;
  scale: number;
  filter: string;
  rotateY: number;
}

export interface Product {
  id: string;
  reference: string;
  name: string;
  subtitle: string;
  category: Exclude<Category, 'All'>;
  price: number;
  edition: string;
  metal: string;
  gemstone: string;
  caratWeight: string;
  craftHours: string;
  origin: string;
  accentGlow: string;
  image: string;
  modelImage: string;
  modelCaption: string;
  description: string;
  story: string;
  sizes: string[];
  anatomy: AnatomyPoint[];
  galleryViews: GalleryView[];
  angleNotes: {
    0: string;
    90: string;
    180: string;
    270: string;
  };
}

export interface CategoryShowcaseItem {
  id: Exclude<Category, 'All'>;
  label: string;
  subtitle: string;
  count: number;
  image: string;
  glow: string;
}

export const ATELIER_IMAGE = atelierImg;

export const PRODUCTS: Product[] = [
  {
    id: 'soleil-riviere',
    reference: 'ORV-01',
    name: 'Soleil Rivière Collar',
    subtitle: 'Articulated 18k yellow gold collar with pear-cut diamond centerpiece',
    category: 'Necklaces',
    price: 28400,
    edition: 'Numbered Edition',
    metal: '18k Satin Yellow Gold',
    gemstone: 'F-VVS1 Natural Diamonds',
    caratWeight: '6.84 ct total',
    craftHours: '142 hours',
    origin: 'Place Vendôme Atelier',
    accentGlow: 'rgba(212, 175, 106, 0.34)',
    image: heroNecklaceImg,
    modelImage: modelNecklaceImg,
    modelCaption: 'Worn in deep obsidian silk — demonstrating the collarbone drape of the pear-cut drop.',
    description:
      'Sculpted in undulating gold ribbons that follow the collarbone, this signature rivière suspends a 2.10 ct pear-cut diamond inside a continuous halo of brilliant rounds.',
    story:
      'Each hand-carved segment moves independently on concealed gold pivots so the collar rests weightlessly against the skin, gathering warm ambient light from every angle.',
    sizes: ['38 cm', '40 cm', '42 cm'],
    anatomy: [
      {
        id: 'pear-center',
        label: 'Pear-Cut Center Stone',
        detail: '2.10 ct F-VVS1 diamond suspended on twin V-tip gold claws.',
        anchorX: 49,
        anchorY: 57,
        side: 'left',
        calloutY: 66,
      },
      {
        id: 'channel-halo',
        label: 'Recessed Pavé Ribbon',
        detail: '74 calibrated round brilliants recessed into sculpted 18k walls.',
        anchorX: 29,
        anchorY: 42,
        side: 'left',
        calloutY: 28,
      },
      {
        id: 'hand-burnished',
        label: 'Hand-Hammered Border',
        detail: 'Softly textured golden rim diffuses reflections rather than glare.',
        anchorX: 74,
        anchorY: 42,
        side: 'right',
        calloutY: 32,
      },
      {
        id: 'articulated-link',
        label: 'Concealed Pivot Clasp',
        detail: 'Micro-hinged gallery links engineered for fluid drape.',
        anchorX: 60,
        anchorY: 16,
        side: 'right',
        calloutY: 68,
      },
    ],
    galleryViews: [
      { id: 'front', label: 'Hero Angle', objectPosition: '50% 50%', scale: 1, filter: 'contrast(1.03)', rotateY: 0 },
      { id: 'drop', label: 'Center Stone', objectPosition: '49% 60%', scale: 1.55, filter: 'brightness(1.05) contrast(1.08)', rotateY: -6 },
      { id: 'wing', label: 'Ribbon Curve', objectPosition: '28% 40%', scale: 1.45, filter: 'contrast(1.06)', rotateY: 8 },
      { id: 'clasp', label: 'Drape Study', objectPosition: '72% 38%', scale: 1.38, filter: 'brightness(0.98) contrast(1.08)', rotateY: -10 },
    ],
    angleNotes: {
      0: 'Full frontal curvature showing the central drop silhouette.',
      90: 'Low-profile gallery revealing recessed pavé stone seats.',
      180: 'Mirror-finished underside stamped with the Orvéa hallmark.',
      270: 'Lateral articulation showcasing tapered collar fluidity.',
    },
  },
  {
    id: 'aurelia-solitaire',
    reference: 'ORV-02',
    name: 'Aurelia Emerald Solitaire',
    subtitle: 'Architectural cathedral solitaire with emerald-cut diamond',
    category: 'Rings',
    price: 16900,
    edition: 'Made to Order',
    metal: '18k Mirror Yellow Gold',
    gemstone: 'E-VS1 Emerald-Cut Diamond',
    caratWeight: '2.45 ct center',
    craftHours: '64 hours',
    origin: 'Place Vendôme Atelier',
    accentGlow: 'rgba(235, 224, 198, 0.28)',
    image: solitaireRingImg,
    modelImage: modelRingImg,
    modelCaption: 'Styled against matte cashmere to frame the hall-of-mirrors emerald cut.',
    description:
      'Pure architectural restraint: a crisp step-cut emerald diamond elevated on sweeping twin gold struts that flood the pavilion with light from every direction.',
    story:
      'Inspired by Haussmann arches, the split cathedral shank tapers cleanly from 2.6 mm down to knife-edge claw prongs shaped under 40× magnification.',
    sizes: ['49', '51', '53', '55', '57'],
    anatomy: [
      {
        id: 'step-cut',
        label: 'Emerald-Cut Crown',
        detail: '57 hall-of-mirrors facets delivering quiet white brilliance.',
        anchorX: 52,
        anchorY: 26,
        side: 'right',
        calloutY: 24,
      },
      {
        id: 'claw-prong',
        label: 'Eagle-Talon Prongs',
        detail: 'Four hand-forged gold claws holding the girdle at minimal width.',
        anchorX: 41,
        anchorY: 31,
        side: 'left',
        calloutY: 26,
      },
      {
        id: 'split-arch',
        label: 'Open Cathedral Gallery',
        detail: 'Elevated basket architecture draws ambient light beneath the stone.',
        anchorX: 47,
        anchorY: 46,
        side: 'left',
        calloutY: 64,
      },
      {
        id: 'comfort-band',
        label: 'Beveled Knife-Edge Shank',
        detail: 'Solid recycled 18k gold with a softly domed inner profile.',
        anchorX: 58,
        anchorY: 64,
        side: 'right',
        calloutY: 68,
      },
    ],
    galleryViews: [
      { id: 'front', label: 'Three-Quarter', objectPosition: '50% 50%', scale: 1, filter: 'contrast(1.04)', rotateY: 0 },
      { id: 'crown', label: 'Table & Prongs', objectPosition: '50% 28%', scale: 1.6, filter: 'brightness(1.06) contrast(1.1)', rotateY: -8 },
      { id: 'arch', label: 'Gallery Arch', objectPosition: '49% 47%', scale: 1.5, filter: 'contrast(1.05)', rotateY: 8 },
      { id: 'shank', label: 'Gold Profile', objectPosition: '55% 66%', scale: 1.4, filter: 'brightness(0.96) contrast(1.08)', rotateY: -5 },
    ],
    angleNotes: {
      0: 'Balanced three-quarter view emphasizing height and clarity.',
      90: 'True side profile exposing the airy open cathedral bridge.',
      180: 'Interior shank finish engraved with individual serial number.',
      270: 'Opposite gallery strut illustrating symmetrical tension.',
    },
  },
  {
    id: 'verdure-cuff',
    reference: 'ORV-03',
    name: 'Verdure Emerald Cuff',
    subtitle: 'Satin-brushed 18k gold hinged bangle inlaid with Colombian emeralds',
    category: 'Bracelets',
    price: 34200,
    edition: 'One of Three',
    metal: '18k Brushed Yellow Gold',
    gemstone: 'Muzo Colombian Emeralds',
    caratWeight: '11.20 ct emerald',
    craftHours: '188 hours',
    origin: 'Place Vendôme Atelier',
    accentGlow: 'rgba(16, 138, 86, 0.36)',
    image: emeraldCuffImg,
    modelImage: modelCuffImg,
    modelCaption: 'Sculpted emerald channel worn along the wrist in satin evening drape.',
    description:
      'A continuous ribbon of deep green baguette emeralds runs seamlessly through satin-brushed solid gold, accented by asymmetrical triangular pavé diamond clasps.',
    story:
      'Over 14 months, our gemologists matched 48 step-cut emeralds from Muzo for exact hue and translucency so the channel reads as a single uninterrupted ribbon of green.',
    sizes: ['Small (15 cm)', 'Medium (16.5 cm)', 'Large (18 cm)'],
    anatomy: [
      {
        id: 'emerald-channel',
        label: 'Matched Muzo Emeralds',
        detail: '48 step-cut baguettes set edge-to-edge in a concealed channel.',
        anchorX: 54,
        anchorY: 50,
        side: 'right',
        calloutY: 64,
      },
      {
        id: 'diamond-chevron',
        label: 'Pavé Diamond Accents',
        detail: 'Twin angular clusters of micro-set white diamonds mark the crest.',
        anchorX: 59,
        anchorY: 36,
        side: 'right',
        calloutY: 26,
      },
      {
        id: 'satin-finish',
        label: 'Fine Linear Brushing',
        detail: 'Hand-applied silky texture creates rich contrast with polished edges.',
        anchorX: 35,
        anchorY: 52,
        side: 'left',
        calloutY: 64,
      },
      {
        id: 'flush-hinge',
        label: 'Engineered Box Hinge',
        detail: 'Flush precision clasp stamped 750 with twin safety catches.',
        anchorX: 41,
        anchorY: 29,
        side: 'left',
        calloutY: 26,
      },
    ],
    galleryViews: [
      { id: 'front', label: 'Plinth View', objectPosition: '50% 50%', scale: 1, filter: 'contrast(1.03)', rotateY: 0 },
      { id: 'inlay', label: 'Emerald Channel', objectPosition: '56% 48%', scale: 1.55, filter: 'saturate(1.1) contrast(1.08)', rotateY: 7 },
      { id: 'hinge', label: 'Hinge & Stamp', objectPosition: '42% 33%', scale: 1.6, filter: 'contrast(1.06)', rotateY: -9 },
      { id: 'curve', label: 'Inner Gallery', objectPosition: '30% 50%', scale: 1.4, filter: 'brightness(0.98) contrast(1.08)', rotateY: 5 },
    ],
    angleNotes: {
      0: 'Diagonal presentation displaying the seamless green horizon.',
      90: 'Flush hinge mechanism engineered for effortless one-hand opening.',
      180: 'Interior emerald window cutouts allowing light through every stone.',
      270: 'Brushed gold bevel reflecting warm gallery tungsten tone.',
    },
  },
  {
    id: 'chrono-lumiere',
    reference: 'ORV-06',
    name: 'Chrono Lumière Timepiece',
    subtitle: 'Architectural 18k gold dress watch with champagne mother-of-pearl dial',
    category: 'Watches',
    price: 38900,
    edition: 'Numbered Edition',
    metal: '18k Yellow Gold Milanese',
    gemstone: 'F-VVS Bezel Diamonds',
    caratWeight: '1.84 ct bezel',
    craftHours: '210 hours',
    origin: 'Geneva & Paris Ateliers',
    accentGlow: 'rgba(218, 178, 98, 0.36)',
    image: goldWatchImg,
    modelImage: modelWatchBroochImg,
    modelCaption: 'Paired with tailored wool to reveal the slender rectangular diamond bezel.',
    description:
      'A slender octagonal case lined with 56 micro-set diamonds frames an iridescent champagne mother-of-pearl dial and supple hand-woven 18k gold Milanese strap.',
    story:
      'Driven by a manually wound ultra-thin Swiss calibre measuring just 2.4 mm thick, the Lumière merges Parisian sculptural silhouette with Geneva chronometric restraint.',
    sizes: ['15 cm Strap', '16.5 cm Strap', '18 cm Strap'],
    anatomy: [
      {
        id: 'mop-dial',
        label: 'Mother-of-Pearl Dial',
        detail: 'Natural champagne nacre slice paired with hand-applied gold batons.',
        anchorX: 48,
        anchorY: 48,
        side: 'left',
        calloutY: 62,
      },
      {
        id: 'diamond-bezel',
        label: 'Octagonal Diamond Bezel',
        detail: '56 grain-set brilliants tracing crisp bevelled case geometry.',
        anchorX: 46,
        anchorY: 32,
        side: 'left',
        calloutY: 26,
      },
      {
        id: 'diamond-crown',
        label: 'Cabochon Winding Crown',
        detail: 'Fluted 18k gold crown tipped with an inverted brilliant diamond.',
        anchorX: 50,
        anchorY: 24,
        side: 'right',
        calloutY: 26,
      },
      {
        id: 'milanese-mesh',
        label: 'Woven Milanese Bracelet',
        detail: 'Fluid articulated gold links engineered for effortless drape.',
        anchorX: 74,
        anchorY: 50,
        side: 'right',
        calloutY: 64,
      },
    ],
    galleryViews: [
      { id: 'front', label: 'Dial View', objectPosition: '50% 50%', scale: 1, filter: 'contrast(1.03)', rotateY: 0 },
      { id: 'bezel', label: 'Diamond Bezel', objectPosition: '49% 46%', scale: 1.55, filter: 'brightness(1.04) contrast(1.08)', rotateY: -7 },
      { id: 'crown', label: 'Crown Detail', objectPosition: '50% 28%', scale: 1.7, filter: 'contrast(1.08)', rotateY: 8 },
      { id: 'mesh', label: 'Gold Mesh', objectPosition: '76% 52%', scale: 1.5, filter: 'contrast(1.06)', rotateY: -8 },
    ],
    angleNotes: {
      0: 'Full octagonal case displaying champagne dial luminosity.',
      90: 'Ultra-thin 5.4 mm profile resting cleanly beneath a cuff.',
      180: 'Exhibition sapphire caseback revealing Côtes de Genève bridges.',
      270: 'Woven Milanese articulation hugging the contour of the wrist.',
    },
  },
  {
    id: 'ciel-sapphire-brooch',
    reference: 'ORV-07',
    name: 'Ciel Sapphire Brooch',
    subtitle: 'Sculptural floral starburst brooch with royal Ceylon blue sapphire',
    category: 'Brooches',
    price: 46500,
    edition: 'Unique Creation',
    metal: '18k Yellow Gold & Platinum',
    gemstone: 'Unheated Ceylon Sapphire',
    caratWeight: '7.40 ct sapphire · 4.10 ct diamond',
    craftHours: '245 hours',
    origin: 'Place Vendôme Atelier',
    accentGlow: 'rgba(38, 92, 224, 0.42)',
    image: sapphireBroochImg,
    modelImage: modelWatchBroochImg,
    modelCaption: 'Pinned crisply to a black lapel where the unheated sapphire commands the eye.',
    description:
      'Radiating botanical platinum petals and tapered baguette diamonds burst outward from a velvet-blue 7.40 ct unheated Ceylon cushion sapphire.',
    story:
      'Transformable by design, the hidden back clasp converts this museum-calibre lapel brooch into a luminous evening pendant within seconds.',
    sizes: ['One Size · 52 mm span'],
    anatomy: [
      {
        id: 'ceylon-center',
        label: 'Unheated Ceylon Sapphire',
        detail: '7.40 ct velvet royal blue cushion cut certified by SSEF.',
        anchorX: 49,
        anchorY: 48,
        side: 'left',
        calloutY: 32,
      },
      {
        id: 'baguette-halo',
        label: 'Radial Baguette Collar',
        detail: 'Custom-calibrated tapered baguettes fanning around the sapphire.',
        anchorX: 39,
        anchorY: 60,
        side: 'left',
        calloutY: 68,
      },
      {
        id: 'gold-branches',
        label: 'Hand-Textured Gold Twigs',
        detail: 'Carved 18k yellow gold tendrils contrast crisp platinum leaves.',
        anchorX: 65,
        anchorY: 30,
        side: 'right',
        calloutY: 28,
      },
      {
        id: 'platinum-petals',
        label: 'Sculpted Platinum Petals',
        detail: 'Hand-burnished concave leaves catch oblique evening light.',
        anchorX: 63,
        anchorY: 62,
        side: 'right',
        calloutY: 68,
      },
    ],
    galleryViews: [
      { id: 'front', label: 'Starburst', objectPosition: '50% 50%', scale: 1, filter: 'contrast(1.04)', rotateY: 0 },
      { id: 'core', label: 'Sapphire Core', objectPosition: '49% 49%', scale: 1.7, filter: 'saturate(1.12) contrast(1.08)', rotateY: -6 },
      { id: 'rays', label: 'Gold Tendrils', objectPosition: '62% 30%', scale: 1.55, filter: 'contrast(1.06)', rotateY: 9 },
      { id: 'leaf', label: 'Platinum Edge', objectPosition: '36% 56%', scale: 1.5, filter: 'brightness(1.03) contrast(1.08)', rotateY: -8 },
    ],
    angleNotes: {
      0: 'Direct frontal symmetry radiating outward from the blue core.',
      90: 'Domed three-dimensional floral relief rising 14 mm from stone.',
      180: 'Dual convertible clasp transforming brooch into suspended pendant.',
      270: 'Side view revealing hidden platinum knife-edge support lattice.',
    },
  },
  {
    id: 'rubis-imperial',
    reference: 'ORV-08',
    name: 'Rubis Impérial Bridal Pendant',
    subtitle: 'Pigeon-blood Burmese ruby teardrop framed in filigree gold & diamonds',
    category: 'Bridal',
    price: 54000,
    edition: 'Unique Bridal Suite',
    metal: '18k Filigree Yellow Gold',
    gemstone: 'Burmese Ruby & Diamonds',
    caratWeight: '4.18 ct ruby · 5.20 ct diamond',
    craftHours: '268 hours',
    origin: 'Place Vendôme Atelier',
    accentGlow: 'rgba(196, 28, 62, 0.42)',
    image: rubyNecklaceImg,
    modelImage: modelRubyBridalImg,
    modelCaption: 'Heirloom Burmese ruby teardrop illuminated against ivory draped silk.',
    description:
      'An heirloom bridal centerpiece uniting a saturated 4.18 ct pigeon-blood ruby pear with openwork botanical gold filigree and graduating marquise diamonds.',
    story:
      'Every gold leaf scroll is pierced by hand with a hair-thin jeweller’s saw, allowing velvet crimson light to glow through the collar from every side.',
    sizes: ['40 cm', '42 cm', '45 cm'],
    anatomy: [
      {
        id: 'burmese-ruby',
        label: 'Pigeon-Blood Ruby Pear',
        detail: '4.18 ct unheated Burmese teardrop displaying crimson fluorescence.',
        anchorX: 50,
        anchorY: 54,
        side: 'left',
        calloutY: 34,
      },
      {
        id: 'gold-filigree',
        label: 'Pierced Gold Arabesque',
        detail: 'Hand-engraved botanical lacework uniting outer diamond petals.',
        anchorX: 39,
        anchorY: 70,
        side: 'left',
        calloutY: 70,
      },
      {
        id: 'marquise-crown',
        label: 'Marquise Bail Trio',
        detail: 'Articulated trefoil of diamonds suspends the medallion fluidly.',
        anchorX: 51,
        anchorY: 28,
        side: 'right',
        calloutY: 28,
      },
      {
        id: 'diamond-garland',
        label: 'Twin Garland Chain',
        detail: 'Alternating pear and bezel-set round diamonds drape the neckline.',
        anchorX: 66,
        anchorY: 64,
        side: 'right',
        calloutY: 68,
      },
    ],
    galleryViews: [
      { id: 'front', label: 'Bridal Medallion', objectPosition: '50% 50%', scale: 1, filter: 'contrast(1.04)', rotateY: 0 },
      { id: 'ruby', label: 'Ruby Heart', objectPosition: '50% 54%', scale: 1.75, filter: 'saturate(1.12) contrast(1.08)', rotateY: -6 },
      { id: 'chain', label: 'Diamond Garland', objectPosition: '50% 24%', scale: 1.48, filter: 'brightness(1.04)', rotateY: 8 },
      { id: 'lace', label: 'Gold Filigree', objectPosition: '52% 72%', scale: 1.65, filter: 'contrast(1.08)', rotateY: -8 },
    ],
    angleNotes: {
      0: 'Symmetrical heirloom framing highlighting the crimson ruby teardrop.',
      90: 'Openwork gallery depth engineered for ambient backlighting.',
      180: 'Silken articulated back plate protecting delicate bridal lace.',
      270: 'Lateral diamond drape tracing natural collarbone geometry.',
    },
  },
  {
    id: 'couronne-tiara',
    reference: 'ORV-09',
    name: 'Couronne Diamond Diadem',
    subtitle: 'Architectural bridal tiara in platinum and champagne gold',
    category: 'Bridal',
    price: 78000,
    edition: 'Bespoke Commission',
    metal: 'Platinum & 18k Champagne Gold',
    gemstone: 'D–E Color Marquise Diamonds',
    caratWeight: '18.60 ct total',
    craftHours: '390 hours',
    origin: 'Place Vendôme Atelier',
    accentGlow: 'rgba(225, 218, 206, 0.36)',
    image: diamondTiaraImg,
    modelImage: modelRubyBridalImg,
    modelCaption: 'Bridal elevation styled in candlelit salon warmth with floral diamond hair accents.',
    description:
      'Delicate cascading ribbons of marquise, pear, and micro-pavé diamonds rise into a luminous bridal diadem light enough to wear comfortably from vow to midnight.',
    story:
      'Crafted using traditional French trembler settings on the central pear drops, the diadem catches microscopic movement with a living whisper of sparkle.',
    sizes: ['Bespoke Head Fitting'],
    anatomy: [
      {
        id: 'apex-marquise',
        label: 'Central Star Marquise',
        detail: 'Five matched D-color marquise diamonds crowning the central crest.',
        anchorX: 50,
        anchorY: 22,
        side: 'right',
        calloutY: 26,
      },
      {
        id: 'trembler-drop',
        label: 'Suspended Pear Drop',
        detail: 'Articulated pear diamond hung on a hidden platinum bail.',
        anchorX: 50,
        anchorY: 59,
        side: 'right',
        calloutY: 66,
      },
      {
        id: 'arch-ribbons',
        label: 'Sweeping Pavé Arches',
        detail: 'Interlacing champagne gold and platinum arcs echo cathedral vaults.',
        anchorX: 35,
        anchorY: 38,
        side: 'left',
        calloutY: 30,
      },
      {
        id: 'floral-wing',
        label: 'Side Blossom Motifs',
        detail: 'Graduating diamond florets taper smoothly toward the hairline.',
        anchorX: 25,
        anchorY: 55,
        side: 'left',
        calloutY: 68,
      },
    ],
    galleryViews: [
      { id: 'front', label: 'Full Crest', objectPosition: '50% 50%', scale: 1, filter: 'contrast(1.03)', rotateY: 0 },
      { id: 'apex', label: 'Center Peak', objectPosition: '50% 28%', scale: 1.65, filter: 'brightness(1.06) contrast(1.08)', rotateY: -6 },
      { id: 'wing', label: 'Lateral Florets', objectPosition: '28% 50%', scale: 1.55, filter: 'contrast(1.05)', rotateY: 9 },
      { id: 'drop', label: 'Suspended Pear', objectPosition: '50% 58%', scale: 1.65, filter: 'brightness(1.04)', rotateY: -8 },
    ],
    angleNotes: {
      0: 'Full arched elevation presenting balanced botanical symmetry.',
      90: 'Feathered lateral taper curved for secure bespoke hair fitting.',
      180: 'Concealed silk-compatible velvet loops anchoring comb pins.',
      270: 'Translucent gallery wirework rendering the frame nearly weightless.',
    },
  },
  {
    id: 'maree-drops',
    reference: 'ORV-04',
    name: 'Marée Baroque Drops',
    subtitle: 'South Sea baroque pearl earrings with articulated diamond marquise links',
    category: 'Earrings',
    price: 12600,
    edition: 'Limited Series',
    metal: '18k Yellow Gold',
    gemstone: 'South Sea Pearls & Diamonds',
    caratWeight: '1.92 ct diamond · 14 mm pearls',
    craftHours: '76 hours',
    origin: 'Place Vendôme Atelier',
    accentGlow: 'rgba(220, 212, 196, 0.3)',
    image: pearlEarringsImg,
    modelImage: modelEarringsImg,
    modelCaption: 'Side-profile movement capturing warm rim light along each South Sea baroque pearl.',
    description:
      'Organic oceanic luster balanced by crisp geometric structure. Each pair joins three articulated diamond-set marquise links to a naturally sculpted South Sea baroque pearl.',
    story:
      'No two drops share the exact contour. Every pearl is paired by hand over natural north light for matching champagne-rose overtones and suspended on quiet golden swivels.',
    sizes: ['One Size · 54 mm drop'],
    anatomy: [
      {
        id: 'stud-top',
        label: 'Bezel-Set Solitaire Stud',
        detail: 'Matched round brilliant diamonds anchor each drop close to the lobe.',
        anchorX: 36,
        anchorY: 19,
        side: 'left',
        calloutY: 22,
      },
      {
        id: 'marquise-links',
        label: 'Articulated Pavé Links',
        detail: 'Three flexible gold lozenges create liquid motion with every turn.',
        anchorX: 31,
        anchorY: 42,
        side: 'left',
        calloutY: 62,
      },
      {
        id: 'pearl-bail',
        label: 'Hidden Swivel Bail',
        detail: '360-degree micro-joint lets each pearl balance freely in motion.',
        anchorX: 59,
        anchorY: 46,
        side: 'right',
        calloutY: 28,
      },
      {
        id: 'baroque-nacre',
        label: 'Luminous Baroque Nacre',
        detail: 'Unbleached 14 mm South Sea pearls exhibiting orient iridescence.',
        anchorX: 68,
        anchorY: 62,
        side: 'right',
        calloutY: 68,
      },
    ],
    galleryViews: [
      { id: 'front', label: 'Paired View', objectPosition: '50% 50%', scale: 1, filter: 'contrast(1.03)', rotateY: 0 },
      { id: 'links', label: 'Diamond Links', objectPosition: '36% 32%', scale: 1.55, filter: 'brightness(1.05) contrast(1.08)', rotateY: 8 },
      { id: 'pearls', label: 'Nacre Luster', objectPosition: '62% 62%', scale: 1.5, filter: 'contrast(1.06)', rotateY: -7 },
      { id: 'profile', label: 'Drop Balance', objectPosition: '50% 42%', scale: 1.35, filter: 'brightness(0.98) contrast(1.08)', rotateY: 6 },
    ],
    angleNotes: {
      0: 'Full symmetrical pairing highlighting scale and organic silhouette.',
      90: 'Articulation axis illustrating effortless sway while worn.',
      180: 'Perforated rear gallery allowing light directly behind pavé stones.',
      270: 'Macro orient sheen across both unbleached baroque pearls.',
    },
  },
  {
    id: 'eclat-tennis-bracelet',
    reference: 'ORV-10',
    name: 'Éclat Emerald-Cut Tennis Bracelet',
    subtitle: 'Flexible 18k gold ribbon set with continuous emerald-cut diamonds',
    category: 'Bracelets',
    price: 41800,
    edition: 'Signature Collection',
    metal: '18k Yellow Gold',
    gemstone: 'F-VS1 Emerald-Cut Diamonds',
    caratWeight: '14.50 ct total',
    craftHours: '128 hours',
    origin: 'Place Vendôme Atelier',
    accentGlow: 'rgba(244, 224, 174, 0.36)',
    image: tennisBraceletImg,
    modelImage: modelCuffImg,
    modelCaption: 'Effortless wrist fluidity complementing high-contrast evening silhouettes.',
    description:
      'Thirty-nine calibrated emerald-cut diamonds framed in sleek individual gold bezels link seamlessly into a supple river of quiet step-cut fire.',
    story:
      'Unlike exposed prong settings, our chamfered mini-bezel gallery protects every stone edge while creating a crisp, unmistakable architectural cadence around the wrist.',
    sizes: ['16 cm', '17.5 cm', '19 cm'],
    anatomy: [
      {
        id: 'emerald-link',
        label: 'Bezel-Set Emerald Link',
        detail: 'Individually articulated 18k gold frame prevents twisting on skin.',
        anchorX: 48,
        anchorY: 47,
        side: 'left',
        calloutY: 30,
      },
      {
        id: 'hidden-clasp',
        label: 'Double-Safety Tongue Clasp',
        detail: 'Flush-locking hidden clasp with twin figure-eight gold arms.',
        anchorX: 60,
        anchorY: 61,
        side: 'right',
        calloutY: 66,
      },
      {
        id: 'matching-color',
        label: 'Matched F-VS1 Suite',
        detail: 'Stones sorted side-by-side for identical table width and color.',
        anchorX: 31,
        anchorY: 56,
        side: 'left',
        calloutY: 68,
      },
      {
        id: 'low-profile',
        label: 'Sculpted Side Gallery',
        detail: 'Open side arches let light traverse every pavilion cleanly.',
        anchorX: 70,
        anchorY: 40,
        side: 'right',
        calloutY: 30,
      },
    ],
    galleryViews: [
      { id: 'front', label: 'Coiled Ribbon', objectPosition: '50% 50%', scale: 1, filter: 'contrast(1.04)', rotateY: 0 },
      { id: 'links', label: 'Emerald Facets', objectPosition: '47% 46%', scale: 1.65, filter: 'brightness(1.06) contrast(1.08)', rotateY: -6 },
      { id: 'clasp', label: 'Safety Clasp', objectPosition: '60% 60%', scale: 1.65, filter: 'contrast(1.08)', rotateY: 8 },
      { id: 'glow', label: 'Golden Rim', objectPosition: '30% 52%', scale: 1.5, filter: 'brightness(1.02)', rotateY: -7 },
    ],
    angleNotes: {
      0: 'Full spiral presenting continuous alignment of 39 emerald cuts.',
      90: 'Flush bezel height designed for effortless everyday layering.',
      180: 'Underside links polished smooth for zero snag on fine silk.',
      270: 'Hidden spring clasp locked with dual safety wings.',
    },
  },
  {
    id: 'souverain-onyx-signet',
    reference: 'ORV-11',
    name: 'Souverain Onyx Signet',
    subtitle: 'Heavy sculpted 18k gold signet inlaid with black onyx and star diamond',
    category: 'Signets',
    price: 7900,
    edition: 'Signature Collection',
    metal: '18k Satin Yellow Gold',
    gemstone: 'Natural Onyx & Star Diamond',
    caratWeight: '0.28 ct center diamond',
    craftHours: '48 hours',
    origin: 'Place Vendôme Atelier',
    accentGlow: 'rgba(180, 146, 82, 0.34)',
    image: onyxSignetImg,
    modelImage: modelRingImg,
    modelCaption: 'Architectural hand presence contrasting mirror-cut black onyx against warm skin.',
    description:
      'Architectural heirloom presence: a solid satin-brushed gold shoulder carved with subtle acanthus fluting cradles a mirror-polished black onyx tablet and eight-point star diamond.',
    story:
      'Cast as a single substantial 19-gram blank before hand-filing, the Souverain balances commanding weight with a softly domed inner comfort sleeve.',
    sizes: ['54', '56', '58', '60', '62'],
    anatomy: [
      {
        id: 'star-diamond',
        label: 'Eight-Point Star Diamond',
        detail: 'Flush-set F-VVS diamond carved inside a traditional star bezel.',
        anchorX: 50,
        anchorY: 38,
        side: 'right',
        calloutY: 28,
      },
      {
        id: 'onyx-tablet',
        label: 'Mirror-Cut Black Onyx',
        detail: 'Precision lapidary tablet flush-inlaid into a raised brushed rim.',
        anchorX: 43,
        anchorY: 44,
        side: 'left',
        calloutY: 32,
      },
      {
        id: 'carved-shoulder',
        label: 'Fluted Acanthus Shoulders',
        detail: 'Hand-chased classical relief tapering cleanly down the shank.',
        anchorX: 46,
        anchorY: 61,
        side: 'left',
        calloutY: 66,
      },
      {
        id: 'satin-bezel',
        label: 'Fine Brushed Gold Rim',
        detail: 'Linear satin finish frames the deep gloss of the black stone.',
        anchorX: 60,
        anchorY: 44,
        side: 'right',
        calloutY: 66,
      },
    ],
    galleryViews: [
      { id: 'front', label: 'Head-On', objectPosition: '50% 50%', scale: 1, filter: 'contrast(1.04)', rotateY: 0 },
      { id: 'star', label: 'Star Setting', objectPosition: '50% 39%', scale: 1.75, filter: 'brightness(1.06) contrast(1.08)', rotateY: -6 },
      { id: 'relief', label: 'Shoulder Carving', objectPosition: '50% 60%', scale: 1.6, filter: 'contrast(1.08)', rotateY: 8 },
      { id: 'rim', label: 'Brushed Bezel', objectPosition: '42% 38%', scale: 1.5, filter: 'contrast(1.06)', rotateY: -8 },
    ],
    angleNotes: {
      0: 'Commanding face-on view contrasting onyx depth against golden star.',
      90: 'Carved shoulder taper demonstrating classical sculptural balance.',
      180: 'Solid internal gallery stamped with French eagle head hallmark.',
      270: 'Brushed metallic edge wrapping cleanly around the bezel.',
    },
  },
  {
    id: 'astrea-medallion',
    reference: 'ORV-05',
    name: 'Astrea Celestial Medallion',
    subtitle: 'Hand-engraved 18k gold talisman with starburst diamond pavé',
    category: 'Necklaces',
    price: 9800,
    edition: 'Signature Collection',
    metal: '18k Sandblasted Yellow Gold',
    gemstone: 'G-VS1 Pavé Diamonds',
    caratWeight: '1.18 ct diamond',
    craftHours: '52 hours',
    origin: 'Place Vendôme Atelier',
    accentGlow: 'rgba(218, 178, 92, 0.34)',
    image: signetPendantImg,
    modelImage: modelNecklaceImg,
    modelCaption: 'Layered effortlessly along the collarbone to catch natural gallery light.',
    description:
      'A modern heirloom etched with hand-engraved constellations encircling a raised sixteen-point diamond compass rose, suspended from a supple heavy cable chain.',
    story:
      'Each disc is struck from solid recycled gold, grained softly by hand, and individually engraved under a microscope so light gathers selectively along the celestial ridges.',
    sizes: ['45 cm Chain', '50 cm Chain', '60 cm Chain'],
    anatomy: [
      {
        id: 'starburst-core',
        label: 'Sixteen-Point Diamond Star',
        detail: 'Micropavé white diamonds radiate from a raised central ridge.',
        anchorX: 50,
        anchorY: 50,
        side: 'right',
        calloutY: 28,
      },
      {
        id: 'zodiac-frieze',
        label: 'Hand-Engraved Frieze',
        detail: 'Constellations and fine milgrain beading carved with traditional burins.',
        anchorX: 38,
        anchorY: 42,
        side: 'left',
        calloutY: 30,
      },
      {
        id: 'bail-loop',
        label: 'Sculpted Tapered Bail',
        detail: 'Thick cast suspension ring keeps the medallion balanced flat.',
        anchorX: 50,
        anchorY: 24,
        side: 'left',
        calloutY: 66,
      },
      {
        id: 'spring-clasp',
        label: 'Hallmarked Spring Ring',
        detail: 'Finished with a solid 750 tag and adjustable mid-chain loop.',
        anchorX: 78,
        anchorY: 66,
        side: 'right',
        calloutY: 66,
      },
    ],
    galleryViews: [
      { id: 'front', label: 'Silk Lay', objectPosition: '50% 50%', scale: 1, filter: 'contrast(1.03)', rotateY: 0 },
      { id: 'star', label: 'Starburst Pavé', objectPosition: '50% 50%', scale: 1.75, filter: 'brightness(1.05) contrast(1.08)', rotateY: -6 },
      { id: 'edge', label: 'Milgrain Border', objectPosition: '36% 42%', scale: 1.6, filter: 'contrast(1.08)', rotateY: 8 },
      { id: 'chain', label: 'Clasp & Chain', objectPosition: '76% 64%', scale: 1.55, filter: 'brightness(0.99) contrast(1.08)', rotateY: -9 },
    ],
    angleNotes: {
      0: 'Face-on view displaying the balanced engraved celestial ring.',
      90: 'Coin thickness profile revealing solid weight and chamfered edge.',
      180: 'Satin back plate available for complimentary bespoke monogramming.',
      270: 'Light graze across the starburst ridges and delicate milgrain beads.',
    },
  },
];

export const CATEGORY_SHOWCASE: CategoryShowcaseItem[] = [
  { id: 'Necklaces', label: 'Necklaces', subtitle: 'Collars & medallions', count: 2, image: heroNecklaceImg, glow: 'rgba(212,175,106,0.38)' },
  { id: 'Rings', label: 'Rings', subtitle: 'Solitaires & settings', count: 1, image: solitaireRingImg, glow: 'rgba(235,224,198,0.32)' },
  { id: 'Bracelets', label: 'Bracelets', subtitle: 'Cuffs & tennis ribbons', count: 2, image: emeraldCuffImg, glow: 'rgba(16,138,86,0.38)' },
  { id: 'Earrings', label: 'Earrings', subtitle: 'Pearls & articulated drops', count: 1, image: pearlEarringsImg, glow: 'rgba(220,212,196,0.32)' },
  { id: 'Watches', label: 'Watches', subtitle: 'Haute horlogerie', count: 1, image: goldWatchImg, glow: 'rgba(218,178,98,0.38)' },
  { id: 'Brooches', label: 'Brooches', subtitle: 'Sculptural sapphires', count: 1, image: sapphireBroochImg, glow: 'rgba(38,92,224,0.44)' },
  { id: 'Bridal', label: 'Bridal', subtitle: 'Diadems & ruby suites', count: 2, image: rubyNecklaceImg, glow: 'rgba(196,28,62,0.42)' },
  { id: 'Signets', label: 'Signets', subtitle: 'Onyx & carved gold', count: 1, image: onyxSignetImg, glow: 'rgba(180,146,82,0.36)' },
];

export const ALL_CATEGORIES: Category[] = [
  'All',
  'Necklaces',
  'Rings',
  'Bracelets',
  'Earrings',
  'Watches',
  'Brooches',
  'Bridal',
  'Signets',
];

export const ATELIER_CHAPTERS = [
  {
    index: '01',
    title: 'Hand-Drawn Gouache & Wax Form',
    body: 'Every creation begins on heavy cream paper in full 1:1 scale before our sculptors carve its proportions in jeweller’s wax, testing balance and shadow before casting a single gram of gold.',
  },
  {
    index: '02',
    title: 'Single-Origin Stones & Calibrated Selection',
    body: 'Natural diamonds, Muzo emeralds, Ceylon sapphires, Burmese rubies, and South Sea pearls are examined under diffused north daylight. Fewer than one in forty stones satisfies our standard.',
  },
  {
    index: '03',
    title: 'Articulation & Micro-Setting',
    body: 'Master setters work beneath 40× stereoscopic optics to seat every stone within razor-thin gold edges, crafting hidden hinges and swivels so high jewellery moves effortlessly with the wearer.',
  },
];

export interface LookbookCard {
  productId: string;
  title: string;
  mood: string;
  portrait: string;
}

export const LOOKBOOK_HIGHLIGHTS: LookbookCard[] = [
  { productId: 'soleil-riviere', title: 'Soleil Rivière', mood: 'Evening Silk', portrait: modelNecklaceImg },
  { productId: 'maree-drops', title: 'Marée Drops', mood: 'Luminous Profile', portrait: modelEarringsImg },
  { productId: 'verdure-cuff', title: 'Verdure Cuff', mood: 'Architectural Emerald', portrait: modelCuffImg },
  { productId: 'rubis-imperial', title: 'Rubis Impérial', mood: 'Candlelit Bridal', portrait: modelRubyBridalImg },
  { productId: 'aurelia-solitaire', title: 'Aurelia Solitaire', mood: 'Quiet Minimalism', portrait: modelRingImg },
  { productId: 'ciel-sapphire-brooch', title: 'Ciel & Lumière', mood: 'Tailored Salon', portrait: modelWatchBroochImg },
];

export const formatPrice = (value: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
