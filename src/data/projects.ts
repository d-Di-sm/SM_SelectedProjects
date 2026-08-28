export interface ProjectImage {
  src: string
  caption: string
  wide?: boolean
}

export interface ProjectTheme {
  title: string
  text: string
}

export interface Project {
  id: string
  index: string
  title: string
  location: string
  type: string
  client: string
  status: string
  size: string
  hero: ProjectImage
  intro: string[]
  themes: ProjectTheme[]
  gallery: ProjectImage[]
  quote?: string
}

export const projects: Project[] = [
  {
    id: 'debrecen',
    index: '3.1',
    title: 'New Debrecen Collection Centre',
    location: 'Debrecen, Hungary',
    type: 'Museum',
    client: 'Municipality of the City of Debrecen, Hungarian Museum of Natural History',
    status: 'In Design',
    size: '43,000 sqm',
    hero: {
      src: '/images/debrecen-exterior.jpg',
      caption:
        'Exterior view of the Debrecen Collection Centre, where the stratified brick façade establishes a subtle rhythm of light and shadow.',
    },
    intro: [
      `The New Debrecen Collection Centre is a 43,000 sqm facility in Debrecen, Hungary, designed to house, research, and preserve the Hungarian Museum of Natural History's 11 million objects. Located within the University of Debrecen Science Park, the Centre consolidates five departments—geology, paleontology, zoology, anthropology, and ecology—into one unified structure supporting controlled storage, scientific research, and limited public display.`,
      `The plan is radically lucid across three floors and a basement level: 28,000 sqm of archive storage, 6,000 sqm of study spaces and conservation laboratories, and the welcoming atrium for student groups and research professionals. Internal courtyards introduce controlled light and ventilation into daily workspaces, ensuring staff comfort without compromising museum-standard conservation requirements.`,
    ],
    themes: [
      {
        title: 'Architecture as a Vessel',
        text: `The architectural concept draws from traditional Hungarian clay vessels—earthenware containers historically used in rural households to store water, milk, wine, grains, and fermented foods. The 141m by 83m elongated rectilinear building adopts this same principle: a solid container intended to protect and incubate. The Centre's defining feature is its stratified brick façade—an abstracted archive of Hungary's geological and material history, with brick tones mirroring the five departments housed within.`,
      },
      {
        title: 'Grounded in Material and Landscape',
        text: `The façade is a material expression of the collection's natural heritage. Our design presents a stripped back interpretation of vernacular brickwork, historically plastered over: the brick-clad facade unveils the raw material, evoking the investigative practices of archaeologists, geologists, and anthropologists. Its entrance is spartan, its openings strategic—windows negated from the strata of the façade. The Centre is enveloped by consistency—its identity lives in texture and solidity.`,
      },
    ],
    gallery: [
      {
        src: '/images/debrecen-exhibition.jpg',
        caption:
          'A double-height exhibition space reveals selected pieces of the collection, unfolding layers of natural history through time, material, and shared knowledge.',
      },
      {
        src: '/images/debrecen-collection.jpg',
        caption:
          'The visible collection offers a glimpse into the museum’s daily life, where conservation, research, and care take place in plain sight.',
      },
      {
        src: '/images/debrecen-facade.jpg',
        caption:
          'The brick façade becomes a stratified record of material history, where variations in tone and texture reflect the soils and layers of time embedded in the territory.',
      },
      {
        src: '/images/debrecen-courtyard.jpg',
        caption:
          'Light-filled double-height spaces foster a sense of calm and attentiveness, framing observation as a quiet dialogue between object, space, and those who care for it.',
      },
      {
        src: '/Videos/Helsinki.mp4',
        caption:
          'An elongated brick volume that aligns with the flat horizon, settling quietly into the landscape.',
        wide: true,
      },
    ],
    quote: `The Centre's staff are stewards of the objects, and the architecture becomes an extension of that stewardship—providing a space of unity between conservator, stakeholder, architecture, and environment.`,
  },
  {
    id: 'anima-village',
    index: '3.2',
    title: 'Ánima Village',
    location: 'Los Cabos, Mexico',
    type: 'Mixed Use',
    client: 'SOMA',
    status: 'Built',
    size: '60,283 sqm',
    hero: {
      src: '/images/anima-aerial.jpg',
      caption:
        'Aerial view of Ánima Village, where retail is redefined as an open, landscape-led public environment structured by plazas, gardens, and pedestrian movement.',
    },
    intro: [
      `Ánima Village reimagines commercial development in Los Cabos by approaching it as a landscape-led public environment rather than a conventional retail centre. Located in Cabo del Sol, the project weaves low-rise terracotta pavilions and open-air plazas through native gardens, creating a walkable village shaped by shade, water, and carefully calibrated microclimates.`,
      `Six plazas—programmed for art, well-being, recreation, and social life—structure the masterplan along a mountain-to-sea axis, allowing public life to unfold outdoors throughout the year. At its cultural core sits Arte Abierto, the first public art gallery in Los Cabos, conceived as a subterranean space carved into the terrain.`,
      `Designed as an open and accessible destination, Ánima Village places ecological performance, cultural exchange, and community access at the centre of its vision, offering an alternative to the region's gated resort developments.`,
    ],
    themes: [
      {
        title: 'Placemaking through Terrain and Material',
        text: `Ánima Village is shaped by the convergence of Cabo del Sol's diverse landscapes and the material traditions of Mexican towns. Desert and tropical ecologies inform a palette of earth-toned masonry, timber, water, and native planting. Material choices like stone, handcrafted brick, terracotta, and pigmented concrete anchor the village to its context, expressing craft, permanence, and time.`,
      },
      {
        title: 'Arte Abierto',
        text: `Arte Abierto forms the cultural heart of Ánima Village, conceived as a public art space embedded within the landscape rather than expressed as a standalone object. Carved into the terrain, the gallery unfolds below ground, allowing architecture to recede and give prominence to art, light, and atmosphere. Rather than isolating art from daily life, Arte Abierto positions cultural engagement as part of the village's everyday rhythm.`,
      },
      {
        title: 'Construction as Collective Care',
        text: `Ánima Village was built over 30 months by more than 100 construction workers, each carefully translating drawings into structure on site, layer by layer. Construction unfolded as a collaborative act where architectural intent met material precision through constant coordination between studio and site—grounding the project in material presence and human experience.`,
      },
    ],
    gallery: [
      {
        src: '/Videos/Anima.mp4',
        caption:
          'Central plaza where daily life converges, bringing together vegetation, open-air retail, and shaded gathering spaces to shape a vibrant, walkable public realm.',
        wide: true,
      },
      {
        src: '/images/anima-arte-abierto.jpg',
        caption:
          'Arte Abierto Gallery, sunken into the landscape and shaped by the terrain, where architecture recedes to allow art, light, and atmosphere to take precedence.',
      },
      {
        src: '/images/anima-construction.jpg',
        caption:
          'By caring for each detail, construction became a process of translation, where drawings, materials, and on-site decisions aligned to shape spaces grounded in craft.',
      },
    ],
  },
  {
    id: 'flying-boats',
    index: '3.3',
    title: 'Flying Boats',
    location: 'Nanhai, China',
    type: 'Installation',
    client: 'Nanhai district in Foshan, Guangdong Province',
    status: 'Built',
    size: '350 sqm',
    hero: {
      src: '/images/flying-boats-exterior.jpg',
      caption:
        'Exterior image from park view, showing the installation as an accessible public structure integrated into the landscape.',
    },
    intro: [
      `Flying Boats is a cultural installation by Sordo Madaleno in collaboration with WUA Studio that uses architecture to reframe a familiar object—asking how the common can be seen anew. The project is part of Art at Qiaoshan – Art Field Nanhai, a cultural program spread across eight traditional villages in the Nanhai District, bringing together artists and architects from 15 countries. The central theme of this edition—"be like water"—served as both concept and method.`,
      `Located within a former silk-production building, Flying Boats draws influence from the form of the dragon boat: an object deeply embedded in village life, craftsmanship, and seasonal ritual. Rather than presenting the boats as static artifacts, the installation traces their lifecycle—how they are stored, revealed, and experienced over time.`,
    ],
    themes: [
      {
        title: 'Reframing the Dragon Boat',
        text: `Flying Boats is conceived as a reinterpretation rather than a re-enactment. The installation translates the boat's cultural presence into a sequence of spatial atmospheres that unfold vertically, guiding visitors through states of stillness, anticipation, and movement. The ground floor evokes submersion and rest; the first level suggests buoyancy and emergence; the upper level captures speed, rhythm, and collective momentum, echoing festival processions through spatial acceleration and visual layering.`,
      },
      {
        title: 'Light as Active Agent',
        text: `Throughout the installation, light, shadow, and reflection act as active agents rather than decorative effects. Subtle optical shifts destabilize perception, allowing the familiar to appear transformed—fluid, atmospheric, and quietly dynamic. In this way, Flying Boats reframes ritual as experience, translating cultural memory into spatial sequence rather than static representation.`,
      },
    ],
    gallery: [
      {
        src: '/images/flying-boats-interior.jpg',
        caption:
          'The structure extends onto the terrace as an inhabitable framework, where form, movement, and play invite children and visitors to engage the installation.',
      },
      {
        src: '/images/flying-boats-water.jpg',
        caption:
          'Inside, filtered light and layered textures evoke water, movement, and ritual, transforming structure into a symbolic landscape.',
      },
      {
        src: '/images/flying-boats-sketch.jpg',
        caption:
          'Three vertical states structure the experience: submersion and rest below, buoyancy at mid-level, and speed and collective rhythm above.',
      },
    ],
    quote: `Merging cultural heritage and contemporary art, Flying Boats traces themes of slumber, awakening, and pride through oblique, layered representations of collective memory.`,
  },
  {
    id: 'valle-san-nicolas',
    index: '3.4',
    title: 'Valle San Nicolás',
    location: 'Valle de Bravo, Mexico',
    type: 'Masterplan, Clubhouse, Stables',
    client: 'Confidential',
    status: 'Built',
    size: '8,125 sqm',
    hero: {
      src: '/images/valle-aerial.jpg',
      caption:
        'Aerial view of the stables, anchoring the landscape as the clubhouse and lake unfold beyond, framed by the forested mountains of Valle de Bravo.',
    },
    intro: [
      `Valle San Nicolás is conceived as a retreat where daily life unfolds in close dialogue with the landscape of Valle de Bravo. Rather than imposing a rigid layout, the masterplan organises homes, paths, and shared spaces around a central lake, allowing water, forest, and topography to guide movement and orientation.`,
      `At the heart of the development, the clubhouse sits lightly along the water's edge, operating as a social anchor for the community. Spaces for dining, leisure, and wellbeing open outward, encouraging an outdoor way of inhabiting the site. Complementing this collective core, the stables introduce a distinct architectural expression, where structure, rhythm, and openness frame everyday interaction with the landscape.`,
    ],
    themes: [
      {
        title: 'Landscape as Structure',
        text: `The masterplan uses the lake as an organising element rather than a focal object. Movement, gathering, and daily life unfold around it through a sequence of paths and clearings, where water, vegetation, and light structure experience and orientation. Community emerges through dispersion, not concentration, allowing the landscape to set the pace of inhabitation.`,
      },
      {
        title: 'Circular Movement',
        text: `Conceived as a continuous spatial system, the stables unfold through circular movement rather than fixed form. Architecture, activity, and landscape overlap, allowing routines, encounters, and views to flow naturally. More than a building, the space is inhabited as an environment shaped by motion, openness, and its natural setting.`,
      },
    ],
    gallery: [
      {
        src: '/images/valle-clubhouse.jpg',
        caption:
          'Aerial view of the clubhouse anchoring the lake, reading as an extension of the landscape rather than an object placed within it.',
      },
      {
        src: '/images/valle-sunset.jpg',
        caption:
          'Sunset exterior view of the clubhouse, where open circulation dissolves the line between built space and the surrounding landscape.',
      },
      {
        src: '/Videos/ValleSN.mp4',
        caption:
          'Aerial view of the riding circuit, where daily paths unfold in a circular rhythm, and the stables sit at the heart of an open, lived-in landscape.',
        wide: true,
      },
    ],
  },
  {
    id: 'academia-atlas',
    index: '3.5',
    title: 'Academia Atlas',
    location: 'Zapopan, Mexico',
    type: 'Cultural Institution, Public Space, Sports Facilities',
    client: 'Atlas FC',
    status: 'Built',
    size: '5,213 sqm',
    hero: {
      src: '/images/atlas-staircase.jpg',
      caption:
        'Helicoidal staircase formed in pigmented concrete, operating as a solid spatial connector linking training, communal, and educational spaces.',
    },
    intro: [
      `The Atlas Project is a sports, training and community complex designed for the Atlas Football Club. It gives a home to emerging and veteran athletes, supporting Mexico's longstanding affinity with the game of football. The project works on two levels: to register the characteristics of its Guadalajara site, and to unite people through collective experience. It aims for ecological awareness to become inseparable from the ritual of sport.`,
      `Materially, the project draws influence from the volcanic rock and soil of Zapopan, reflecting its texture and colour in red-pigmented concrete, brick, and volcanic stone. The design organises six football pitches around a central building, establishing a modular grid that shapes circulation and supports flexible adaptation of functions—bringing the club's community-facing programme under one roof.`,
    ],
    themes: [
      {
        title: 'Evoking the Earth of Guadalajara',
        text: `Positioned on the periphery of Guadalajara, the Atlas Project engages a landscape shaped by expansion, infrastructure, and residual open land. Rather than treating this condition as neutral, the project acknowledges it as an active context. Its open configuration resists enclosure, allowing sport to remain visible, collective, and connected to its surroundings—architecture as a mediator between organized sport and an evolving urban periphery.`,
      },
      {
        title: 'A System of Spaces',
        text: `The complex is organised through a clear spatial logic, structured around a central building that acts as the project's primary connector. From this linear spine, circulation extends laterally, stitching together indoor and outdoor spaces. Shaded routes and open passages blur the boundary between built form and landscape, allowing light, air, and movement to permeate the complex—a campus that is legible, adaptable, and continuously animated by daily use.`,
      },
    ],
    gallery: [
      {
        src: '/images/atlas-sketch.jpg',
        caption:
          'Early sketch examining spatial intersections where overlapping programs and movement generate a connected framework rather than isolated zones.',
      },
      {
        src: '/images/atlas-pitch.jpg',
        caption:
          'View toward the football pitch from the stands, where field and structure align to frame use, movement, and collective presence.',
      },
    ],
  },
  {
    id: 'canadian-school',
    index: '3.6',
    title: 'Canadian School',
    location: 'Puebla, Mexico',
    type: 'Educational',
    client: 'Canadian School',
    status: 'Under Construction',
    size: '21,847 sqm',
    hero: {
      src: '/images/canadian-aerial.jpg',
      caption:
        'Aerial view of stepped terraces, rooftop gardens, and pathways. Set into the natural slope, classrooms sit low and sheltered while their roofs rise as planted fields.',
    },
    intro: [
      `Set within sight of Mexico's active Popocatépetl volcano, Sordo Madaleno's Canadian School rethinks the typical architecture of primary schools beyond classrooms and corridors. Formed of a flowing, centrifugal campus, six sunken classrooms coalesce around an open green heart. As students move across the grounds, walking across shaded patios and thresholds, the relationship between buildings and landscape becomes their primary teacher.`,
      `The design regenerates the agrarian past of its site, reintroducing native planting and recalling pre-Hispanic communal forms through its low-lying massing. Traditional brickwork—native to the region—is engineered into curved forms, all of which orient towards the nearby, living volcano.`,
    ],
    themes: [
      {
        title: 'Rooted in the Puebla Valley',
        text: `Descending approximately three metres from street level, the campus embeds itself into the natural slope of the terrain, unfolding as a series of gentle terraces rather than a singular architectural object. The spatial language draws from pre-Hispanic settlement patterns found throughout the Puebla–Tlaxcala Valley. Throughout the campus, orientation toward Popocatépetl anchors experience, positioning the landscape itself as a continuous point of reference and a primary source of learning.`,
      },
      {
        title: 'Learning through Encounter',
        text: `The school builds on Puebla's tradition of masonry and concrete construction. Sordo Madaleno's team worked with local fabricators to adapt regional brick-making techniques, re-engineering typically rectangular bricks into curved units, prefabricated for efficient assembly. The Canadian School draws from Mexico's history of pedagogy, from the Aztec Calmécac to the open-air schools of the 20th century—an environment where children learn through movement, discovery, and encounter.`,
      },
    ],
    gallery: [
      {
        src: '/images/canadian-volcano.jpg',
        caption:
          'The campus in direct relationship with the active Popocatépetl volcano—a constant presence shaping the valley’s geography, soils, and cultural imagination.',
      },
      {
        src: '/images/canadian-masonry.jpg',
        caption:
          'Masonry studies tracing the development of curved brickwork, where traditional techniques are adapted to form continuous circular volumes.',
      },
      {
        src: '/Videos/Canadian.mp4',
        caption:
          'Stepped terraces forming the campus landscape, where curved masonry volumes emerge from the ground as a continuous, inhabitable terrain.',
        wide: true,
      },
    ],
  },
  {
    id: 'gateway-hubs',
    index: '3.7',
    title: 'Gateway Hubs',
    location: 'Riyadh, Saudi Arabia',
    type: 'Public Space, Cultural',
    client: 'Confidential',
    status: 'Under Construction',
    size: '157,718 sqm',
    hero: {
      src: '/images/gateway-night.jpg',
      caption:
        'Night view of the Entertainment Hub, where stepped terraces glow softly, transforming the park’s edge into an open civic landscape.',
    },
    intro: [
      `Part of a new public park in Riyadh, the project is structured by a continuous infrastructural loop that organises movement across multiple districts. Rather than reinforcing the loop as a boundary, the design engages it as a spatial condition, transforming points of access into porous transitions between infrastructure, landscape, and civic life.`,
      `Three gateway hubs—Culture, Sports, and Entertainment—anchor this strategy. Each hub reworks parking and circulation infrastructure into layered public space, combining shade, planting, water, and open frameworks to support art, recreation, and collective gathering. Experienced sequentially, the hubs operate as connected civic thresholds that soften scale and extend public life across the park.`,
    ],
    themes: [
      {
        title: 'Engaging the Loop',
        text: `At key points along its perimeter, the loop thickens and transforms. What would typically function as circulation and parking becomes layered civic ground, where access is reimagined as inhabitable space. Through shade, planting, water, and open frameworks, these thresholds mediate between city and park, dissolving the scale of infrastructure into a sequence of porous transitions.`,
      },
      {
        title: 'Three Civic Thresholds',
        text: `Positioned along the park's edge, the Entertainment Hub transforms stepped geometry into an inhabitable grandstand—architecture as stage and audience at once. The Cultural Centre reinterprets Najdi solidity through rotation, carving, and depth; its layered geometry generates courtyards, shaded loggias, and a central void anchoring art and civic exchange. Conceived as a linear campus, the Sports Hub fragments the perimeter into active thresholds beneath a unifying roof structure.`,
      },
    ],
    gallery: [
      {
        src: '/Videos/KSP.mp4',
        caption:
          'Night render of the hub, where proportions, interlocking forms, and the dialogue between solids and voids transform the space into a livable, atmospheric threshold.',
        wide: true,
      },
    ],
  },
  {
    id: 'casa-sm',
    index: '3.8',
    title: 'Casa SM',
    location: 'Mexico City, Mexico',
    type: 'Residential',
    client: 'Confidential',
    status: 'Built',
    size: '2,500 sqm',
    hero: {
      src: '/images/casa-sm-garden.jpg',
      caption:
        'View from the garden, where the ash tree and concrete canopy define the spatial order of the house, establishing a clear relationship between structure, shade, and landscape.',
    },
    intro: [
      `Casa SM is the physical embodiment of a third-generation family architecture studio. Originally designed in 1951 by Juan Sordo Madaleno, the house reflects the clarity of Mexican modernism—a movement he helped define. Nearly 75 years later, it stands as a record of time, thoughtfully remodeled by successive generations while remaining a place where values are established, adapted, and carried forward.`,
      `The home is shaped by simple geometry, organized around an ash tree planted when the family first arrived. The raw concrete structure contrasts with the tree's twisting bark and delicate foliage, staging a dialogue between permanence and change. A new concrete canopy unifies the residence under a single horizontal plane. Beneath it, the house gathers around a family library and the central courtyard.`,
    ],
    themes: [
      {
        title: 'A Sequence of Patios',
        text: `The home is organized through a sequence of interconnected patios that mediate between interior and exterior, public and private. These transitional spaces introduce rhythm and permeability, dissolving rigid boundaries and extending daily life into the landscape. From the core—the courtyard holding the ash tree and the double-height family library—social spaces unfold outward, while private rooms occupy the perimeter.`,
      },
      {
        title: 'Structure & Material Intelligence',
        text: `Casa SM builds upon Mexico's architectural tradition of concrete while advancing it structurally and technically. The canopy spans over 25 metres, with cantilevers reaching nearly 15 metres—dimensions that exceed conventional reinforced concrete limits and demanded precise coordination between architecture, engineering, and construction. A restrained material palette—concrete, timber, glass, and landscape—ensures spatial clarity, where technical rigor supports atmospheric warmth.`,
      },
    ],
    gallery: [
      {
        src: '/images/casa-sm-patio.jpg',
        caption:
          'Entry patio connecting the house’s social spaces, acting as a transitional threshold between city and interior.',
      },
      {
        src: '/images/casa-sm-living.jpg',
        caption:
          'View from the double-height library, the spatial core of the house, toward the courtyard.',
      },
      {
        src: '/images/casa-sm-canopy.jpg',
        caption:
          'Structural grid of the canopy, revealing the underlying order that organizes space, light, and proportion across the house.',
      },
      {
        src: '/images/casa-sm-wide.jpg',
        caption:
          'View from the garden, where integrated lighting traces the concrete canopy, transforming the house’s horizontal plane into a luminous threshold.',
        wide: true,
      },
    ],
    quote: `Casa SM demonstrates how domestic architecture can serve as a ground for experimentation. Within its measured scale, structure, material, and landscape converge—allowing architectural ideas to evolve through time while remaining rooted in place.`,
  },
]
