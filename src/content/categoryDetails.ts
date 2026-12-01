import type { CategoryDetail, CategorySlug } from './types'

/**
 * Category page content.
 *
 * Content rules (PROJECT_STRATEGY.md):
 * - Describe product types and buyer choices in standard industry terms.
 * - No invented figures: gauges, R-values, dimensions, approvals and warranties
 *   are presented as choices to specify, confirmed per manufacturer in the quote.
 * - Anything about Blackforest's own services carries a TBC reference.
 * Technical content to be reviewed against client spec sheets (OPEN_QUESTIONS Q9).
 */
export const categoryDetails: Record<CategorySlug, CategoryDetail> = {
  'metal-wall-panels': {
    meta: {
      title: 'Metal Wall Panels | Commercial Supplier | Blackforest Supply',
      description:
        'Exposed fastener, concealed fastener and architectural metal wall panels for commercial projects. Send your drawings for a project quote.',
    },
    h1: 'Commercial metal wall panels',
    lead: 'Exposed and concealed fastener wall panel systems for commercial, industrial and institutional facades, sourced from the manufacturers in your spec.',
    overview: [
      'Metal wall panels are formed steel or aluminum sheets that make up the exterior skin of a building. They are chosen for durability, low maintenance and the range of profiles, colours and finishes available, from ribbed industrial panels to flat architectural facades.',
      'The right panel depends on how the building will look, how it is framed, the exposure it faces and the budget. We help you compare systems, confirm the details your drawings call for and price the full package, including trim and accessories.',
    ],
    systems: [
      {
        title: 'Exposed fastener panels',
        body: 'Ribbed or corrugated profiles fastened through the panel face. Economical and quick to install, common on industrial buildings, warehouses and metal buildings.',
      },
      {
        title: 'Concealed fastener panels',
        body: 'Fasteners sit hidden in the side joint, giving clean lines and a more architectural look. Used on commercial, retail and institutional facades.',
      },
      {
        title: 'Flush and reveal panels',
        body: 'Flat-faced panels with defined reveals between them, for a crisp, modern facade. Often used for feature walls, entrances and soffits.',
      },
      {
        title: 'Insulated wall panels',
        body: 'Panels with an insulating core bonded between two metal skins. Covered in detail on the insulated metal panels page.',
      },
    ],
    specs: [
      { label: 'Profile and panel width', detail: 'Sets the look of the facade and the panel coverage. Usually fixed by the architect’s spec or elevations.' },
      { label: 'Material and thickness', detail: 'Steel or aluminum, and the gauge or thickness. Affects strength, span between supports, dent resistance and cost.' },
      { label: 'Finish and colour', detail: 'Paint system, colour and texture. Finish choice affects fade and chalk resistance and the finish warranty available.' },
      { label: 'Orientation', detail: 'Vertical or horizontal installation changes the support framing, trim details and sometimes the profile options.' },
      { label: 'Attachment and substructure', detail: 'Girts, sub-girts and clips the panel fixes to. Must suit the wall assembly and any continuous insulation.' },
      { label: 'Trim and flashings', detail: 'Corners, base, head, jamb and transition trim. Usually matched in colour and priced with the panels.' },
      { label: 'Warranty', detail: 'Finish and panel warranties vary by manufacturer and product. Confirm what the project spec requires.' },
    ],
    applications: [
      { title: 'Commercial and retail facades', body: 'Durable, low-maintenance exteriors with a wide colour range for brand and design intent.' },
      { title: 'Industrial and warehouse buildings', body: 'Cost-effective cladding for large wall areas where speed of install matters.' },
      { title: 'Institutional buildings', body: 'Schools, healthcare and civic buildings where long service life and appearance both count.' },
      { title: 'Re-cladding', body: 'Updating or protecting an existing building with a new metal skin over the existing wall.' },
    ],
    quoteChecklist: [
      'Elevations or wall drawings, or approximate square footage',
      'Specified manufacturer, profile and finish, if known',
      'Panel orientation and wall assembly details',
      'Project ZIP code and target delivery date',
    ],
    faqs: [
      {
        q: 'Should I use exposed or concealed fastener wall panels?',
        a: 'Exposed fastener panels cost less and install faster, which suits industrial and metal buildings. Concealed fastener panels hide the fasteners for a cleaner appearance and are usually chosen when the facade is a design feature. The project spec and budget normally decide it.',
      },
      {
        q: 'What do you need to price a wall panel package?',
        a: 'Elevations or an approximate square footage, the specified profile and finish if there is one, the panel orientation and the delivery location. Partial information is fine to start. We will ask about anything missing.',
      },
      {
        q: 'Can you supply the exact panel and colour on our drawings?',
        a: 'Send the spec section and drawings and we will price the specified system where we can source it, and tell you if an alternative needs approval.',
        tbc: 'Q8',
      },
      {
        q: 'Do you supply trim, flashings and fasteners with the panels?',
        a: 'Ask us to price the full package. Matching trim, flashings, fasteners and closures are normally quoted alongside the panels so everything arrives together.',
        tbc: 'Q13',
      },
      {
        q: 'What lead times should I expect?',
        a: 'Lead times depend on the manufacturer, profile, finish and quantity, and change through the year. We confirm current lead times in your quote.',
      },
    ],
    related: ['insulated-metal-panels', 'metal-roofing', 'metal-building-supplies'],
  },

  'insulated-metal-panels': {
    meta: {
      title: 'Insulated Metal Panels (IMPs) | Blackforest Supply',
      description:
        'Insulated metal wall and roof panels for warehouses, cold storage, manufacturing and commercial buildings. Request project pricing.',
    },
    h1: 'Insulated metal panels',
    lead: 'Single-component wall and roof panels that combine the exterior skin, insulation and interior liner, for faster enclosure and consistent thermal performance.',
    overview: [
      'An insulated metal panel (IMP) bonds an insulating foam or mineral wool core between two metal skins. One panel provides the weather barrier, the insulation and the interior finish, so the building envelope goes up in a single installation.',
      'IMPs are widely used where thermal performance, speed of construction and clean interiors matter: distribution centres, cold storage, food processing and manufacturing. Architectural IMPs bring the same performance to offices, schools and commercial facades.',
    ],
    systems: [
      { title: 'Wall panels', body: 'Vertical or horizontal panels for the building envelope, in a range of profiles and face textures.' },
      { title: 'Roof panels', body: 'Insulated panels designed for roof applications, combining the roof covering and insulation.' },
      { title: 'Cold storage panels', body: 'Panels with thicker cores for coolers, freezers and temperature-controlled facilities.' },
      { title: 'Architectural panels', body: 'Flat or textured faces with refined joints for visible, design-led facades.' },
    ],
    specs: [
      { label: 'Panel thickness and thermal target', detail: 'Driven by the energy code and the building use. Thicker cores give higher insulation values.' },
      { label: 'Core type', detail: 'Foam cores (such as polyisocyanurate) for thermal efficiency, or mineral wool cores where fire performance is required.' },
      { label: 'Panel width and profile', detail: 'Affects appearance, coverage and the number of joints on the elevation.' },
      { label: 'Face finish and texture', detail: 'Exterior and interior colours and textures. Interior faces are often specified for washdown or clean environments.' },
      { label: 'Joint and fastening', detail: 'Joint design affects air and water sealing and whether fasteners are concealed.' },
      { label: 'Fire and code approvals', detail: 'Required listings and assembly approvals depend on the project and jurisdiction. Confirm them early.' },
      { label: 'Warranty', detail: 'Panel and finish warranties vary by manufacturer and product line.' },
    ],
    applications: [
      { title: 'Warehouses and distribution', body: 'Large enclosures built quickly with consistent insulation across the whole envelope.' },
      { title: 'Cold storage and food processing', body: 'Temperature-controlled spaces where thermal performance and cleanable interiors are essential.' },
      { title: 'Manufacturing', body: 'Durable, insulated envelopes for production facilities and their offices.' },
      { title: 'Commercial and institutional', body: 'Architectural IMPs for offices, schools and facilities that need performance and a finished look.' },
    ],
    quoteChecklist: [
      'Elevations and roof plan, or wall and roof areas',
      'Thermal or energy code requirement, if known',
      'Specified manufacturer, panel and finish, if known',
      'Any fire rating or approval requirements',
      'Project ZIP code and target delivery date',
    ],
    faqs: [
      {
        q: 'What is an insulated metal panel?',
        a: 'A panel with an insulating core bonded between two metal skins. It provides the exterior finish, the insulation and the interior liner in one component.',
      },
      {
        q: 'Why choose IMPs over a field-assembled wall?',
        a: 'Fewer components and a single installation usually mean faster enclosure and more consistent insulation, because the panel is made under factory conditions. The right choice still depends on the design, budget and performance requirements.',
      },
      {
        q: 'Can insulated panels be used on roofs?',
        a: 'Yes. Insulated roof panels are available for many building types. Slope, spans and the roof design determine which panel suits the project.',
      },
      {
        q: 'Are fire-rated insulated panels available?',
        a: 'Panels with mineral wool cores are used where fire-rated assemblies are required. Required approvals depend on the project, so share the spec or code requirement and we will check options.',
      },
      {
        q: 'What do you need to quote insulated panels?',
        a: 'Wall and roof areas or drawings, the thermal target, any fire requirements, the preferred finish and the delivery location.',
      },
    ],
    related: ['metal-wall-panels', 'metal-roofing', 'metal-building-supplies'],
  },

  'metal-roofing': {
    meta: {
      title: 'Commercial Metal Roofing Supply | Blackforest Supply',
      description:
        'Standing seam and exposed fastener metal roofing systems for new commercial roofs and re-roofing. Send your roof plan for a quote.',
    },
    h1: 'Commercial metal roofing systems',
    lead: 'Standing seam and exposed fastener roof systems for low-slope and steep-slope commercial roofs, new construction and re-roofing.',
    overview: [
      'Metal roofing is chosen for long service life, low maintenance and resistance to wind, weather and fire. Commercial roof systems range from structural standing seam that spans between purlins to architectural panels installed over a solid deck.',
      'The system you need depends on the roof slope, the structure underneath, wind and snow exposure, and the appearance the design calls for. We help match the system to the roof and price the panels, clips, trim and accessories together.',
    ],
    systems: [
      { title: 'Structural standing seam', body: 'Spans between structural supports and suits low-slope commercial and industrial roofs. Seams are raised above the water line.' },
      { title: 'Architectural standing seam', body: 'Installed over a solid deck on steeper slopes, where the roof is part of the building’s appearance.' },
      { title: 'Exposed fastener roof panels', body: 'Economical ribbed panels fastened through the face. Common on metal buildings, agricultural and light industrial roofs.' },
      { title: 'Re-roof and retrofit systems', body: 'New metal roofs installed over existing roofs, often with a framing system to correct slope. Needs a structural review.' },
    ],
    specs: [
      { label: 'Roof slope', detail: 'The minimum slope a panel allows is one of the first things that narrows the choice of system.' },
      { label: 'Seam type and height', detail: 'Mechanically seamed or snap-together seams. Affects weather performance on low slopes and install method.' },
      { label: 'Material and thickness', detail: 'Steel or aluminum and its gauge or thickness, which affect spans, strength and cost.' },
      { label: 'Clips and thermal movement', detail: 'Clip type allows the panel to expand and contract. Long panel runs need the right clip design.' },
      { label: 'Deck and underlayment', detail: 'Solid deck or open framing, and the underlayment the system and code require.' },
      { label: 'Wind and code requirements', detail: 'Wind uplift and other approvals required for the project location and building.' },
      { label: 'Finish and warranty', detail: 'Paint system and colour, and the finish and weathertightness warranties the project needs.' },
    ],
    applications: [
      { title: 'New commercial roofs', body: 'Long-life roofs for offices, retail, institutional and industrial buildings.' },
      { title: 'Re-roofing', body: 'Replacing or covering failing roofs, often over the existing roof to reduce tear-off.' },
      { title: 'Metal buildings', body: 'Roof panels and trim for pre-engineered and conventional metal buildings.' },
      { title: 'Architectural roofs and canopies', body: 'Visible roofs, mansards and canopies where profile and colour are part of the design.' },
    ],
    quoteChecklist: [
      'Roof plan with dimensions and slope',
      'New roof or re-roof, and the existing roof type if re-roofing',
      'Specified system, manufacturer and finish, if known',
      'Wind or code requirements on the spec',
      'Project ZIP code and target delivery date',
    ],
    faqs: [
      {
        q: 'What is the difference between structural and architectural standing seam?',
        a: 'Structural standing seam spans between supports such as purlins and is used on low-slope roofs. Architectural standing seam needs a solid deck below it and is generally used on steeper, visible roofs.',
      },
      {
        q: 'Can a metal roof go over an existing roof?',
        a: 'Often, yes. Retrofit systems install over many existing roofs, sometimes with framing to add slope. The existing structure must be reviewed to confirm it can carry the new system.',
      },
      {
        q: 'Do I need snow retention on a metal roof?',
        a: 'Metal roofs shed snow quickly. Where sliding snow could reach entrances, walkways, lower roofs or equipment, snow retention is usually recommended. See our snow guards and snow retention page.',
      },
      {
        q: 'What do you need to quote a metal roof?',
        a: 'A roof plan with dimensions and slope, whether it is new or a re-roof, the specified system if there is one, and the delivery location.',
      },
    ],
    related: ['snow-guards', 'insulated-metal-panels', 'metal-building-supplies'],
  },

  'snow-guards': {
    meta: {
      title: 'Metal Roof Snow Guards and Snow Retention | Blackforest Supply',
      description:
        'Snow guards, snow fence systems and seam clamps for standing seam and exposed fastener metal roofs. Get a snow retention quote.',
    },
    h1: 'Metal roof snow guards and snow retention',
    lead: 'Snow guards, snow fence systems and seam clamps that hold snow on metal roofs, protecting people, property and equipment below.',
    overview: [
      'Metal roofs shed snow and ice quickly, and sliding snow can damage gutters, lower roofs and equipment or injure people below. Snow retention systems hold snow in place so it melts or releases gradually.',
      'The right system depends on the roof profile, slope, panel length and the snow load where the building stands. Layouts are normally calculated from those details, so the information you send makes a real difference to the quote.',
    ],
    systems: [
      { title: 'Clamp-on systems for standing seam', body: 'Clamps grip the standing seam without penetrating the panel, and carry snow fences or individual guards.' },
      { title: 'Snow fence and rail systems', body: 'Continuous bars or rails across the roof that hold back snow along the full run.' },
      { title: 'Individual snow guards', body: 'Pad or bracket style guards installed in a pattern across the roof.' },
      { title: 'Systems for exposed fastener roofs', body: 'Brackets designed for ribbed and corrugated roof panels.' },
    ],
    specs: [
      { label: 'Roof profile and seam type', detail: 'Determines which clamp or bracket fits. Send the panel manufacturer and profile if known.' },
      { label: 'Roof slope and run length', detail: 'Longer, steeper runs hold more snow and usually need more rows.' },
      { label: 'Snow load', detail: 'Based on the project location. Used to calculate how many guards or rows are needed.' },
      { label: 'Panel material and thickness', detail: 'Affects how clamps are rated on the roof.' },
      { label: 'Layout', detail: 'Number of rows and spacing, worked out from the details above.' },
      { label: 'Finish and colour', detail: 'Colour-matched components blend with the roof.' },
    ],
    applications: [
      { title: 'Entrances and walkways', body: 'Keep snow from sliding onto people at doors, paths and loading areas.' },
      { title: 'Lower roofs and gutters', body: 'Protect lower roofs, gutters and downspouts from sliding snow and ice.' },
      { title: 'Rooftop and ground equipment', body: 'Protect HVAC units, vents, meters and vehicles below the roof edge.' },
      { title: 'Re-roof and retrofit', body: 'Add snow retention to existing metal roofs where sliding snow has caused problems.' },
    ],
    quoteChecklist: [
      'Roof panel manufacturer and profile, or seam photos',
      'Roof slope and eave-to-ridge run length',
      'Roof plan or eave lengths to be protected',
      'Project ZIP code (used for snow load)',
    ],
    faqs: [
      {
        q: 'Why install snow guards on a metal roof?',
        a: 'Metal roofs release snow suddenly. Snow retention holds it in place so it melts or slides off gradually, protecting people, gutters, lower roofs and equipment below.',
      },
      {
        q: 'How is a snow retention layout worked out?',
        a: 'From the roof profile, slope, run length, panel material and the snow load at the project location. Manufacturers use these details to calculate rows and spacing.',
      },
      {
        q: 'Do clamp-on snow guards damage the roof?',
        a: 'Clamp systems for standing seam roofs grip the seam rather than penetrating the panel. Check the roof manufacturer’s requirements for attachments on warrantied roofs.',
      },
      {
        q: 'Can clamps be used for other rooftop attachments?',
        a: 'Seam clamps are also used to attach items such as solar mounts, signs and walkways without penetrating the roof. Tell us what you need to attach.',
      },
      {
        q: 'What do you need to quote snow retention?',
        a: 'The roof profile or panel manufacturer, roof slope, run length, the eaves to protect and the project ZIP code.',
      },
    ],
    related: ['metal-roofing', 'metal-building-supplies', 'metal-wall-panels'],
  },

  'metal-building-supplies': {
    meta: {
      title: 'Metal Building Supply | Panels, Trim and Accessories',
      description:
        'Panels, trim, fasteners, closures and accessories for pre-engineered and conventional metal buildings. Send a material list for pricing.',
    },
    h1: 'Metal building supplies',
    lead: 'Panels, trim, fasteners, closures and accessories for pre-engineered and conventional metal buildings, priced as a complete material list.',
    overview: [
      'A metal building needs more than panels. Trim, flashings, fasteners, closures, sealants and accessories all have to match the panel profile and colour, and arrive in the right quantities.',
      'Send a material list, drawings or just the building size and we will price the package. We also help with repairs, additions and replacement panels for existing buildings.',
    ],
    systems: [
      { title: 'Wall and roof panels', body: 'Exposed and concealed fastener panels in profiles commonly used on metal buildings.' },
      { title: 'Trim and flashings', body: 'Eave, rake, corner, base, door and window trim, colour-matched to the panels.' },
      { title: 'Fasteners and closures', body: 'Colour-matched fasteners, foam closures and sealants for weathertight details.' },
      { title: 'Accessories', body: 'Items such as gutters, downspouts, light panels and ventilation, depending on the building.' },
    ],
    specs: [
      { label: 'Building size and roof pitch', detail: 'Sets panel lengths, quantities and trim runs.' },
      { label: 'Panel profile and thickness', detail: 'Must match the building design, or the existing panels on repairs and additions.' },
      { label: 'Colours', detail: 'Wall, roof and trim colours, chosen from the manufacturer’s range.' },
      { label: 'Trim package', detail: 'Which trim pieces the building needs, based on openings and details.' },
      { label: 'Fasteners and sealing', detail: 'Fastener type and colour, closures and sealants for each panel and trim condition.' },
      { label: 'Insulation and accessories', detail: 'Any insulation, light panels, ventilation or drainage items needed.' },
    ],
    applications: [
      { title: 'Pre-engineered metal buildings', body: 'Complete panel and trim packages for new metal buildings.' },
      { title: 'Agricultural and storage', body: 'Barns, equipment storage and self-storage facilities.' },
      { title: 'Light industrial', body: 'Workshops, small plants and commercial service buildings.' },
      { title: 'Additions and repairs', body: 'Matching panels and trim for extensions and damage repairs on existing buildings.' },
    ],
    quoteChecklist: [
      'Material list, drawings or building dimensions',
      'Panel profile and colours (or photos of existing panels)',
      'Openings: doors, windows and framed openings',
      'Project ZIP code and target delivery date',
    ],
    faqs: [
      {
        q: 'Can you price a full material list from my drawings?',
        a: 'Yes, send the drawings or the building dimensions and openings, and we will prepare a priced material list for panels, trim, fasteners and accessories.',
        tbc: 'Q13',
      },
      {
        q: 'Can you match panels on an existing building?',
        a: 'Send photos, the panel profile and any manufacturer information you have. Matching depends on whether the profile and colour are still available.',
      },
      {
        q: 'Do you supply colour-matched fasteners and trim?',
        a: 'Trim and fasteners are normally priced in the same colours as the panels so the package arrives ready to install.',
      },
      {
        q: 'What lead times should I expect?',
        a: 'Lead times depend on the manufacturer, profile, colours and quantity. We confirm them in your quote.',
      },
    ],
    related: ['metal-roofing', 'metal-wall-panels', 'snow-guards'],
  },
}
