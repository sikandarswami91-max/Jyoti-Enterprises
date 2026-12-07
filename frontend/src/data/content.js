export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Machinery', href: '#machinery' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Manufacturing Expertise',
    description:
      'Hands-on command of conventional turning, precision surface grinding, drilling, and tool room operations for industrial production runs.',
  },
  {
    number: '02',
    title: 'Quality Commitment',
    description:
      'Every machined surface, bore, and flange is checked against customer specifications and engineering drawings prior to dispatch.',
  },
  {
    number: '03',
    title: 'Skilled Technical Team',
    description:
      'Experienced machinists and tool room operators trained to handle tight tolerances and repeatable batch job work.',
  },
  {
    number: '04',
    title: 'On-Time Delivery',
    description:
      'Disciplined job scheduling across ten dedicated shop-floor machines to keep customer production lines supplied on schedule.',
  },
];

export const SERVICES = [
  {
    number: '01',
    title: 'Precision Tool Room Work',
    description:
      'Dedicated tool room machining, die and fixture work, surface finishing, and tight-tolerance part preparation built to technical prints.',
    scope: 'Dies, Jigs, Fixtures & Tooling Support',
  },
  {
    number: '02',
    title: 'Industrial Job Work',
    description:
      'Reliable contract machining and batch job work tailored for industrial manufacturers, OEM vendors, and machinery workshops.',
    scope: 'Batch & Repeat Production Runs',
  },
  {
    number: '03',
    title: 'Component Machining',
    description:
      'Accurate turning, boring, facing, threading, and drilling of ferrous and non-ferrous metal parts on 4-foot and 6-foot lathes.',
    scope: 'Lathe Turning, Boring & Drilling',
  },
  {
    number: '04',
    title: 'Sheet Metal / Tool Room Job Work',
    description:
      'Precision slotting, surface grinding, and secondary tool room finishing supporting sheet metal assemblies and press tooling.',
    scope: 'Press Tool Support & Surface Finishing',
  },
  {
    number: '05',
    title: 'Customized Industrial Components',
    description:
      'Custom metal components manufactured strictly to customer samples, CAD drawings, and specific material requirements.',
    scope: 'Made-to-Drawing Custom Fabrication',
  },
];

export const PRODUCTS = [
  {
    id: 'ci-ring',
    code: 'JE-01',
    filterGroup: 'ci-rings',
    name: 'C.I. Ring',
    category: 'Machined Cast Iron Bore & Collar',
    image: '/assets/products/ci-ring-bore.png',
    visualType: 'ci-ring',
    summary:
      'Precision-turned Cast Iron (C.I.) rings featuring stepped internal bore machining, clean concentric seating faces, and durable surface finish.',
    material: 'Cast Iron (C.I.)',
    machining: '6ft & 4ft Lathe Turning, Boring',
    supplyScope: 'Custom OD / ID Sizes · Batch Supply',
    applications: 'Industrial housings, bearing seats & heavy-duty assemblies',
    specs: ['Material: Cast Iron (C.I.)', 'Lathe Turned & Bored', 'Custom OD / ID Sizes'],
  },
  {
    id: 'industrial-metal-components',
    code: 'JE-02',
    filterGroup: 'machined',
    name: 'Industrial Metal Components',
    category: 'Internally Threaded & Turned Sleeves',
    image: '/assets/products/ci-ring-cup.png',
    visualType: 'metal-components',
    summary:
      'Cylindrical metal sleeves and cups machined with accurate internal threading, smooth outer diameters, and consistent wall thickness.',
    material: 'Ferrous & Non-Ferrous Metals',
    machining: 'Internal Threading, Facing & Grinding',
    supplyScope: 'Standard & Custom Dimensions',
    applications: 'Pipe fittings, machinery sleeves & mechanical couplings',
    specs: ['Internal Threading & Facing', 'Smooth Turned Finish', 'Batch Production Ready'],
  },
  {
    id: 'customized-components',
    code: 'JE-03',
    filterGroup: 'custom',
    name: 'Customized Components',
    category: 'Machined Cast Coupling & Valve Housings',
    image: '/assets/products/cast-coupling-assembly.png',
    visualType: 'customized-components',
    summary:
      'Custom-machined cast alloy couplings and industrial housings finished to client drawings and physical samples with drilled mounting lugs.',
    material: 'Cast Alloy / Industrial Grade Metal',
    machining: 'Precision Turning, Facing & Drilling',
    supplyScope: 'Built to Sample or Engineering Print',
    applications: 'Valve bodies, flanged couplings & OEM sub-assemblies',
    specs: ['Drawing / Sample Based', 'Turning & Precision Drilling', 'Tailored Tolerances'],
  },
  {
    id: 'other-job-work-products',
    code: 'JE-04',
    filterGroup: 'ci-rings',
    name: 'Other Job Work Products',
    category: 'Batch C.I. Rings & Lugged Collars',
    image: '/assets/products/ci-rings-batch.png',
    visualType: 'job-work',
    summary:
      'High-repeatability job work batches of lugged cast iron rings and industrial collars processed across our dedicated lathe and grinder shop floor.',
    material: 'Cast Iron & Industrial Steels',
    machining: 'Lathe Turning, Surface Grinding & Drilling',
    supplyScope: 'Contract Job Work · Flexible Lot Sizes',
    applications: 'Lugged retaining rings, industrial collars & OEM job work',
    specs: ['Contract Job Work', 'Consistent Lot Quality', 'Flexible Batch Quantities'],
  },
];

export const MACHINERY_LIST = [
  {
    id: 'lathe-6ft',
    name: 'Lathe Machine – 6 Foot',
    quantity: 2,
    unit: 'Nos',
    capability:
      'Heavy turning, facing, boring, and threading for longer industrial shafts, rollers, and larger diameter C.I. rings.',
  },
  {
    id: 'lathe-4ft',
    name: 'Lathe Machine – 4 Feet',
    quantity: 4,
    unit: 'Nos',
    capability:
      'High-throughput precision turning for medium and compact industrial bushes, collars, pins, and repeat batch job work.',
  },
  {
    id: 'surface-grinder',
    name: 'Surface Grinder',
    quantity: 2,
    unit: 'Nos',
    capability:
      'Precision flat grinding for parallel faces, tool room plates, die blocks, and smooth mating surfaces.',
  },
  {
    id: 'drill-machine',
    name: 'Drill Machine',
    quantity: 2,
    unit: 'Nos',
    capability:
      'Accurate hole drilling, countersinking, and pitch-circle preparation across metal plates, flanges, and custom components.',
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Precision Manufacturing',
    description:
      'Controlled machining setups across dedicated lathes, surface grinders, and drill machines ensure consistent dimensional accuracy.',
  },
  {
    number: '02',
    title: 'Quality Focus',
    description:
      'Careful raw-material handling and stage-wise visual and dimensional checks before any batch leaves the workshop.',
  },
  {
    number: '03',
    title: 'Skilled Technical Team',
    description:
      'Experienced shop-floor operators who understand tool room requirements, machinability, and practical industrial tolerances.',
  },
  {
    number: '04',
    title: 'Timely Delivery',
    description:
      'Structured machine allocation across 10 shop-floor units helps meet committed dispatch timelines reliably.',
  },
  {
    number: '05',
    title: 'Customized Solutions',
    description:
      'Flexible job work tailored to your drawings, physical samples, and required order quantities.',
  },
];
