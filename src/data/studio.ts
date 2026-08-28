export interface Stat {
  value: number
  suffix: string
  prefix?: string
  label: string
}

export const stats: Stat[] = [
  { value: 100, prefix: '+', suffix: '', label: 'Global design awards, 1st place' },
  { value: 85, prefix: '+', suffix: '', label: 'Years of experience' },
  { value: 3, suffix: '', label: 'Generations' },
  { value: 2, suffix: '', label: 'Offices — Mexico and London' },
  { value: 15, prefix: '+', suffix: '', label: 'Countries designed / built in' },
  { value: 250, suffix: '', label: 'Experts globally' },
  { value: 5.2, suffix: ' M', label: 'sqm in design' },
  { value: 8.5, suffix: ' M', label: 'sqm built' },
]

export const whoWeAre = `Sordo Madaleno is a third-generation Mexican architecture studio, founded in 1937, now working between Mexico City and London. We practice architecture as generosity—shaping spaces where terrain, tradition, and memory thrive together. Our process is rigorous and iterative, guided by deep study rather than fixed style. From hospitality to culture and civic space, we design at human scale with materials that carry meaning, creating environments that feel rooted, welcoming, and generationally enduring.`

export const evolvingPractice = [
  `Sordo Madaleno's international momentum stems from nearly a century shaping Mexico's built environment. Three generations of practice have produced an archive that functions as living infrastructure: a scaffold for testing, questioning, and transforming inherited knowledge. Projects like San Ignacio de Loyola Church, Palacio de Justicia, Palmas 555, and Westin Regina Los Cabos helped define Mexico's modern architectural landscape and continue to guide how the studio evolves.`,
  `Recent and ongoing work includes the New Collection Centre for the Hungarian Museum of Natural History in Debrecen; El Molinón Stadium in Gijón—a large scale sports arena that extends into an activated civic realm; the masterplan for Ánima Village, a landscape-driven commerce zone and home to Arte Abierto—the first public art gallery in Los Cabos; the Canadian School in Puebla; the Atlas Academia Facility in Guadalajara; a commercial zone in Asunción, Paraguay designed as a publicly accessible park; a residential development in Marbella, Spain; and a public park project in Riyadh, KSA.`,
  `The studio has received over 200 design awards and nominations, including MCHAP, WAF, Dezeen, and Domus, and has won several international competitions across Saudi Arabia, Eastern Europe, Latin America, the Americas, and the Middle East, further consolidating its global presence.`,
]

export interface TimelineWork {
  name: string
  place: string
  year: number
}

export const legacyWorks: TimelineWork[] = [
  { name: 'Hotel Presidente', place: 'Acapulco, Mexico', year: 1958 },
  { name: 'San Ignacio de Loyola Church', place: 'Mexico City, Mexico', year: 1961 },
  { name: 'Palacio de Justicia', place: 'Mexico City, Mexico', year: 1964 },
  { name: 'Palmas 555', place: 'Mexico City, Mexico', year: 1975 },
  { name: 'Westin Regina', place: 'Los Cabos, Mexico', year: 1994 },
  { name: 'San Josemaría Escrivá Church', place: 'Mexico City, Mexico', year: 2009 },
  { name: 'Atlas PC', place: 'Guadalajara, Mexico', year: 2024 },
  { name: 'Ánima Village', place: 'Los Cabos, Mexico', year: 2025 },
  { name: 'Casa SM', place: 'Mexico City, Mexico', year: 2025 },
  { name: 'Canadian School', place: 'Puebla, Mexico', year: 2026 },
  { name: 'Gateway Hubs', place: 'Riyadh, KSA', year: 2027 },
  { name: 'New Debrecen Collection Centre', place: 'Debrecen, Hungary', year: 2028 },
]

export interface Discipline {
  title: string
  image: string
  caption: string
}

export const disciplines: Discipline[] = [
  {
    title: 'Architecture',
    image: '/images/valle-aerial.jpg',
    caption: 'Valle San Nicolás, Valle de Bravo, Mexico, 2021',
  },
  {
    title: 'Urban Planning',
    image: '/images/anima-aerial.jpg',
    caption: 'Ánima Village, Los Cabos, Mexico, 2025',
  },
  {
    title: 'Landscape',
    image: '/images/canadian-terraces.jpg',
    caption: 'Canadian School, Puebla, Mexico, 2026',
  },
  {
    title: 'Interior Design',
    image: '/images/casa-sm-living.jpg',
    caption: 'Casa SM, Mexico City, Mexico, 2025',
  },
]

export interface Value {
  title: string
  text: string
}

export const values: Value[] = [
  {
    title: 'Landscape First',
    text: `Landscape is always the protagonist. We begin by reading the site, its topography, ecologies, climate, and memories, so that our architecture becomes part of the site's continuum, not a disruption.`,
  },
  {
    title: 'Regenerative Lineage',
    text: `We see three generations of practice as living infrastructure. A scaffold for testing, questioning, and transforming inherited knowledge into new ways of building.`,
  },
  {
    title: 'Collaborative Craft',
    text: `We act as conductors of a collaborative process, aligning the needs of our client communities with the expertise of artisans, engineers, and developers to create projects that integrate financial, technical, and cultural intelligence.`,
  },
  {
    title: 'Design as Hospitality',
    text: `We approach every project as generous hosts, with a responsibility to the land, its people, and future generations. We design with the long term and harmony in mind, ensuring that we give back to what's already there.`,
  },
  {
    title: 'Abundance in Place',
    text: `Our Latin American roots teach us to see abundance in what's already there—working with climate, regional resources, and place-based practices as sources of innovation with global relevance.`,
  },
  {
    title: 'Reciprocal Systems',
    text: `We don't chase a singular aesthetic. Our "style" is a rigorous, iterative, and intuitive process. Merging research, sketching, mock-ups, prototyping, and design so that each project clearly speaks to the needs of the community, place, and time.`,
  },
]

export const valuesIntro = `We practice architecture as an act of generosity, beginning with deep listening—to terrains, traditions, and the memories embedded in place. Three generations of Mexican lineage shape how we work: honouring material intimacy, artisanal knowledge, and communal relationships across diverse geographies. Our spaces are designed at human scale, grounded in ecological context, and built to feel open, connective, and abundant.`

export const missionText = `In a culture that often celebrates spectacle and iconicity, Sordo Madaleno prioritises research and diversity. We privilege the hand over the screen and material over image. Our process begins with touching, testing, drawing—tactile investigations that honour the layered realities of either a site, community, or historical context. We choose to tell a faceted story, rather than relying heavily on one perspective.`

export const researchIntro = [
  `Research is an indispensable and interdependent part of Sordo Madaleno's practice. While we maintain a dedicated multidisciplinary research department, its work is never siloed; research operates as an embedded, continuous process that accompanies each project from its earliest inquiries through its afterlives.`,
  `Each project attends to the layered conditions that precede design—terrains, traditions, memories—through careful study: mapping ecologies, tracing typological lineages, uncovering social and material histories. These insights accumulate like strata—layers of what is inherited, received, and remembered—creating foundations for architecture that belongs to its place.`,
  `Within the studio, Research acts as a steward of institutional knowledge: a living library and an active lens. Drawing from multiple disciplines—from GIS mapping to material studies to cultural analysis—the department ensures design decisions are sensitive, informed, and grounded.`,
]

export interface ResearchStream {
  title: string
  keywords: string[]
  text: string
}

export const researchStreams: ResearchStream[] = [
  {
    title: 'Terrains',
    keywords: ['ecologies', 'atmospheres', 'materials'],
    text: `Terrains attune us to ecologies, atmospheres, and materials. We begin by reading the land (its climate, topography, light, and resources) to understand how it already organizes life. Architecture then becomes part of the site's continuum—not an imposition on it—creating spaces where built form, landscape, and ecology exist in harmony.`,
  },
  {
    title: 'Tradition',
    keywords: ['typology', 'craft', 'technique'],
    text: `Tradition focuses our attention on form, craft, and technique. We study vernacular architectures, structural logics, and artisanal knowledge to understand why things were made the way they were. Rather than replicate the past, we translate these lessons into contemporary approaches and programs, so each project feels both of its time and anchored in lineage.`,
  },
  {
    title: 'Memory',
    keywords: ['rituals', 'ancestral practice'],
    text: `Memory gathers rituals, ancestral practices, and lived histories. We listen for the stories embedded in objects, materials, and shared practices, treating them as the foundation of design. By making space for existing and emerging rituals, our architecture holds continuity and change at once, honouring what came before while enabling new forms of collective life to unfold.`,
  },
]
