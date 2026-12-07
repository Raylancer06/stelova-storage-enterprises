import { Product, SiteContent } from "@/lib/types";

export const PRODUCT_CATEGORIES = [
  "Warehouse & Pallet Racks",
  "Shelving & Slotted Angle Racks",
  "Mezzanine Floors",
  "Specialized Storage",
  "Office Storage",
  "Cable Trays",
] as const;

export const SEED_PRODUCTS: Product[] = [
  {
    id: "prod-warehouse-rack",
    slug: "warehouse-rack",
    name: "Warehouse Rack",
    category: "Warehouse & Pallet Racks",
    shortDescription:
      "Modular vertical racking engineered to maximize warehouse cubic capacity and streamline inventory access.",
    description:
      "STELOVA Warehouse Racks are engineered for systematic, high-density storage across distribution centers, manufacturing plants, and logistics hubs. Designed with precision-formed steel uprights and adjustable horizontal beams, each bay is tailored to your facility's aisle width, ceiling clearance, and material handling equipment.",
    images: ["/images/real-warehouse-racking.jpg", "/images/warehouse-rack.jpg"],
    features: [
      "Precision-formed steel uprights for consistent structural alignment",
      "Adjustable beam elevations to accommodate varying SKU heights",
      "Compatible with standard forklifts, reach trucks, and manual picking",
      "Corrosion-resistant industrial powder-coated finish",
      "Modular expansion capability as inventory grows",
    ],
    applications: [
      "3PL & Logistics Distribution Centers",
      "Manufacturing Raw Material & Finished Goods Stores",
      "FMCG & Wholesale Warehousing",
      "E-Commerce Fulfillment Facilities",
    ],
    specifications: [
      { label: "Material Grade", value: "Structural & Cold-Rolled Steel (per project spec)" },
      { label: "Load Capacity", value: "Engineered to client UDL / pallet weight requirements" },
      { label: "Dimensions", value: "Custom height, depth, and bay span per site layout" },
      { label: "Surface Finish", value: "Industrial Powder Coating (Navy / Yellow / Custom)" },
      { label: "Assembly", value: "Bolted & interlocking modular frame" },
    ],
    relatedSlugs: ["pallet-rack", "heavy-duty-rack", "warehouse-storage-rack"],
    seoTitle: "Warehouse Rack | Heavy-Duty Storage Systems | STELOVA",
    seoDescription:
      "Custom-engineered warehouse racks by STELOVA Storage Enterprises. Optimize vertical space and streamline logistics operations.",
    featured: true,
  },
  {
    id: "prod-pallet-rack",
    slug: "pallet-rack",
    name: "Pallet Rack",
    category: "Warehouse & Pallet Racks",
    shortDescription:
      "Selective and high-density pallet racking systems built for direct forklift accessibility and safe multi-level pallet storage.",
    description:
      "STELOVA Pallet Racks provide 100% selectivity for palletized loads across multiple vertical levels. Built to withstand continuous forklift operations, these racks improve inventory rotation (FIFO/LIFO) while keeping aisles clear and warehouse workflows organized.",
    images: ["/images/pallet-rack.jpg", "/images/real-pallet-frames.jpg"],
    features: [
      "Direct access to every stored pallet without shifting adjacent loads",
      "Heavy-gauge box beams with safety locking pins",
      "Optional row spacers, upright protectors, and wire mesh decking",
      "High-visibility safety yellow beams for forklift operator clarity",
    ],
    applications: [
      "Palletized Distribution Warehouses",
      "Cold Chain & Beverage Storage",
      "Automotive & Machinery Component Hubs",
      "Bulk Retail Supply Depots",
    ],
    specifications: [
      { label: "Racking Type", value: "Selective / Double-Deep / Drive-In (Configurable)" },
      { label: "Pallet Compatibility", value: "Euro, ISO, and custom wooden/plastic pallets" },
      { label: "Load Capacity", value: "Customized per pallet weight and bay span" },
      { label: "Finish", value: "Epoxy Polyester Powder Coated" },
      { label: "Safety Accessories", value: "Column guards, baseplates, and beam locks" },
    ],
    relatedSlugs: ["warehouse-rack", "heavy-duty-rack", "industrial-rack"],
    seoTitle: "Pallet Rack Systems | Industrial Pallet Storage | STELOVA",
    seoDescription:
      "High-strength selective pallet racks engineered by STELOVA for efficient forklift-operated warehouses.",
    featured: true,
  },
  {
    id: "prod-heavy-duty-rack",
    slug: "heavy-duty-rack",
    name: "Heavy Duty Rack",
    category: "Warehouse & Pallet Racks",
    shortDescription:
      "Reinforced structural steel racking designed for high-load industrial components, dies, machinery parts, and bulk cartons.",
    description:
      "Built for demanding manufacturing floors and heavy engineering facilities, STELOVA Heavy Duty Racks deliver dependable load-bearing stability for bulky, dense, or high-weight stock. Each unit is configured around your load distribution and handling workflow.",
    images: ["/images/real-heavy-duty-rack.jpg", "/images/heavy-duty-rack.jpg"],
    features: [
      "Reinforced upright columns and heavy-duty load beams",
      "Available with steel decking panels, GI gratings, or timber decks",
      "Floor-anchored baseplates for maximum lateral stability",
      "Long service life under continuous industrial loading",
    ],
    applications: [
      "Die & Mold Storage in Tool Rooms",
      "Heavy Engineering & Fabrication Plants",
      "Bulk Hardware & Electrical Equipment Warehouses",
      "Automotive Spare Parts Depots",
    ],
    specifications: [
      { label: "Frame Structure", value: "Heavy-duty upright profiles with braced struts" },
      { label: "Decking Options", value: "Mild Steel panels, perforated steel, or open beam" },
      { label: "Load Capacity", value: "Engineered per heavy-load requirement" },
      { label: "Finish", value: "Pre-treated & powder coated" },
      { label: "Installation", value: "Anchor-bolted floor mounting" },
    ],
    relatedSlugs: ["industrial-rack", "pallet-rack", "cantilever-rack"],
    seoTitle: "Heavy Duty Rack | Industrial Load Racking | STELOVA",
    seoDescription:
      "Robust heavy-duty racks by STELOVA engineered for dense industrial materials, dies, and bulk storage.",
    featured: true,
  },
  {
    id: "prod-warehouse-storage-rack",
    slug: "warehouse-storage-rack",
    name: "Warehouse Storage Rack",
    category: "Warehouse & Pallet Racks",
    shortDescription:
      "Versatile multi-bay storage racking tailored for mixed SKU warehouses, carton picking, and organized stockroom layouts.",
    description:
      "STELOVA Warehouse Storage Racks bridge the gap between manual carton picking and bulk pallet storage. With configurable shelf depths and beam levels, they enable fast order picking and clear visual inventory control.",
    images: ["/images/warehouse-storage-rack.jpg", "/images/shelving-rack.jpg"],
    features: [
      "Flexible bay configurations for mixed SKU sizes",
      "Clean, snag-free edges for safe manual picking",
      "Expandable add-on bays to reduce structural cost across long rows",
      "Compatible with barcode labeling and bin dividers",
    ],
    applications: [
      "E-Commerce Order Picking Zones",
      "Pharmaceutical & Healthcare Supply Rooms",
      "Textile & Apparel Distribution",
      "Regional Consolidation Hubs",
    ],
    specifications: [
      { label: "Configuration", value: "Main bay + continuous add-on bays" },
      { label: "Shelf Adjustability", value: "Incremental vertical pitch adjustment" },
      { label: "Load Capacity", value: "Tailored to carton or pallet load profile" },
      { label: "Finish", value: "Powder coated in standard or brand colors" },
    ],
    relatedSlugs: ["warehouse-rack", "storage-rack", "shelving-rack"],
    seoTitle: "Warehouse Storage Rack | Modular Bay Racking | STELOVA",
    seoDescription:
      "Versatile warehouse storage racks for fast order picking and organized inventory management by STELOVA.",
  },
  {
    id: "prod-industrial-rack",
    slug: "industrial-rack",
    name: "Industrial Rack",
    category: "Warehouse & Pallet Racks",
    shortDescription:
      "Custom-built industrial racking systems engineered for factory production lines, tool cribs, and raw material staging.",
    description:
      "STELOVA Industrial Racks are designed to integrate directly into active manufacturing environments. Whether staging work-in-progress assemblies or organizing heavy spare parts, our racking systems support lean, safe plant operations.",
    images: ["/images/industrial-rack.jpg", "/images/hero-warehouse.jpg"],
    features: [
      "Engineered for high-traffic factory and plant environments",
      "Customizable shelf spacing, depth, and upright heights",
      "Optional mesh side/back cladding for secure containment",
      "Easy reconfiguration as production lines evolve",
    ],
    applications: [
      "Assembly Line Staging Areas",
      "Plant Maintenance & MRO Stores",
      "Electrical & Mechanical Component Warehouses",
      "Packaging Material Storage",
    ],
    specifications: [
      { label: "Construction", value: "Cold-rolled / hot-rolled steel sections" },
      { label: "Finish", value: "Anti-corrosive primer & industrial powder coat" },
      { label: "Dimensions", value: "Built to plant floorplan specifications" },
      { label: "Load Rating", value: "Configured per application requirement" },
    ],
    relatedSlugs: ["heavy-duty-rack", "warehouse-rack", "cantilever-rack"],
    seoTitle: "Industrial Rack | Factory & Plant Storage | STELOVA",
    seoDescription:
      "Durable industrial racks for manufacturing plants, MRO stores, and production staging by STELOVA.",
  },
  {
    id: "prod-shelving-rack",
    slug: "shelving-rack",
    name: "Shelving Rack",
    category: "Shelving & Slotted Angle Racks",
    shortDescription:
      "Clean, modular steel shelving units ideal for hand-loaded cartons, spare parts bins, archives, and retail backrooms.",
    description:
      "STELOVA Shelving Racks offer an economical, space-efficient solution for light-to-medium duty manual storage. Designed for quick assembly and effortless shelf height adjustments, they keep small parts, boxes, and documents neatly categorized.",
    images: ["/images/shelving-rack.jpg", "/images/real-library-shelving.jpg"],
    features: [
      "Smooth steel shelves with reinforced underside stiffeners",
      "Quick-adjust shelf levels for changing inventory profiles",
      "Open or closed-back/side panel options",
      "Compact footprint suitable for narrow aisles",
    ],
    applications: [
      "Spare Parts & Hardware Stores",
      "Retail Backroom Stockrooms",
      "Laboratory & Hospital Supply Rooms",
      "Office & Institutional Archives",
    ],
    specifications: [
      { label: "Material", value: "Cold-Rolled Close Annealed (CRCA) Steel" },
      { label: "Shelf Levels", value: "Configurable (typically 4 to 7+ levels)" },
      { label: "Finish", value: "Powder coated for scratch and rust resistance" },
      { label: "Assembly", value: "Bolted or boltless modular construction" },
    ],
    relatedSlugs: ["slotted-angle-rack", "storage-rack", "mobile-compactor"],
    seoTitle: "Shelving Rack | Modular Steel Shelving | STELOVA",
    seoDescription:
      "Modular steel shelving racks for organized spare parts, retail stockrooms, and commercial storage.",
    featured: true,
  },
  {
    id: "prod-slotted-angle-rack",
    slug: "slotted-angle-rack",
    name: "Slotted Angle Rack",
    category: "Shelving & Slotted Angle Racks",
    shortDescription:
      "Classic, adaptable slotted angle steel shelving for cost-effective, reconfigurable light-to-medium storage.",
    description:
      "STELOVA Slotted Angle Racks remain one of the most versatile storage systems for workshops, stockrooms, and commercial facilities. Precision-punched angle uprights allow shelves to be positioned at exact intervals and easily reconfigured or dismantled when relocating.",
    images: ["/images/slotted-angle-rack.jpg"],
    features: [
      "Precision-punched slotted angle uprights for flexible shelf spacing",
      "Corner gusset plates for rigid, wobble-free framing",
      "Cost-effective and straightforward to assemble or relocate",
      "Optional plastic foot caps to protect finished floors",
    ],
    applications: [
      "Workshops & Service Centers",
      "Record & Document Rooms",
      "Small Business & Retail Stockrooms",
      "Institutional & Educational Stores",
    ],
    specifications: [
      { label: "Upright Type", value: "Perforated Slotted Angle Steel" },
      { label: "Shelves", value: "Formed steel panels with corner stiffeners" },
      { label: "Fasteners", value: "Zinc-plated nuts, bolts, and corner plates" },
      { label: "Finish", value: "Stove-enameled or powder-coated finish" },
    ],
    relatedSlugs: ["shelving-rack", "storage-rack", "office-almirah"],
    seoTitle: "Slotted Angle Rack | Flexible Steel Shelving | STELOVA",
    seoDescription:
      "Durable slotted angle racks for versatile, budget-friendly commercial and workshop storage by STELOVA.",
  },
  {
    id: "prod-storage-rack",
    slug: "storage-rack",
    name: "Storage Rack",
    category: "Shelving & Slotted Angle Racks",
    shortDescription:
      "All-purpose steel storage racks engineered for commercial, industrial, and institutional organization.",
    description:
      "STELOVA Storage Racks are tailored to bring order and accessibility to any stockroom or facility. Available across light, medium, and heavy-duty configurations, each system is built for durability and clean visual presentation.",
    images: ["/images/real-library-shelving.jpg", "/images/storage-rack.jpg"],
    features: [
      "Available in light, medium, and heavy-duty variants",
      "Clean industrial aesthetic with durable powder coat",
      "Customizable bay width, depth, and shelf count",
      "Easy to clean and maintain",
    ],
    applications: [
      "Commercial Offices & Utility Rooms",
      "Wholesale & Retail Back-of-House",
      "Light Manufacturing & Assembly Units",
      "Hospitality & Facility Management Stores",
    ],
    specifications: [
      { label: "Duty Class", value: "Light / Medium / Heavy (per application)" },
      { label: "Material", value: "Mild Steel / CRCA Steel" },
      { label: "Dimensions", value: "Customizable to available room dimensions" },
      { label: "Finish", value: "Powder coated" },
    ],
    relatedSlugs: ["shelving-rack", "warehouse-storage-rack", "slotted-angle-rack"],
    seoTitle: "Storage Rack | Commercial & Industrial Racks | STELOVA",
    seoDescription:
      "Customizable steel storage racks for commercial, retail, and industrial applications by STELOVA.",
  },
  {
    id: "prod-modular-mezzanine-floor",
    slug: "modular-mezzanine-floor",
    name: "Modular Mezzanine Floor",
    category: "Mezzanine Floors",
    shortDescription:
      "Bolt-together multi-tier structural steel mezzanine platforms that double usable floor area without building expansion.",
    description:
      "STELOVA Modular Mezzanine Floors unlock unused vertical overhead space inside existing warehouses and factories. Engineered as freestanding, bolt-together structural steel platforms, they can be dismantled, expanded, or relocated without permanent civil alterations.",
    images: ["/images/real-mezzanine-dual.jpg", "/images/real-mezzanine-stairs.jpg", "/images/mezzanine-floor.jpg"],
    features: [
      "Freestanding bolt-together steel structure—no major civil work required",
      "Doubles or triples usable operational floor space within existing height",
      "Includes safety handrails, kickplates, staircases, and pallet loading gates",
      "Can integrate racking systems above or below the deck",
    ],
    applications: [
      "High-Ceiling Warehouses & Fulfillment Centers",
      "Factory Production & Assembly Expansion",
      "In-Plant Office & Supervisor Cabins",
      "Multi-Tier Pick Modules",
    ],
    specifications: [
      { label: "Structure", value: "Hot-rolled / Cold-formed structural steel columns & joists" },
      { label: "Decking Options", value: "Chequered steel plate, slotted panels, or heavy plywood" },
      { label: "Load Capacity", value: "Designed per uniform distributed load requirements" },
      { label: "Safety Features", value: "Perimeter guardrails, toe boards, and access stairs" },
    ],
    relatedSlugs: ["mezzanine-floor", "heavy-duty-rack", "warehouse-rack"],
    seoTitle: "Modular Mezzanine Floor | Multi-Tier Warehouse Space | STELOVA",
    seoDescription:
      "Expand your warehouse footprint vertically with STELOVA Modular Mezzanine Floors—freestanding, bolt-together steel platforms.",
    featured: true,
  },
  {
    id: "prod-mezzanine-floor",
    slug: "mezzanine-floor",
    name: "Mezzanine Floor",
    category: "Mezzanine Floors",
    shortDescription:
      "Custom-engineered industrial mezzanine platforms for heavy storage, packing stations, and elevated factory workspaces.",
    description:
      "STELOVA Mezzanine Floors are custom-designed around your building's column grid, clear height, and operational workflow. Whether creating elevated storage decks or additional workspace, our structural engineers ensure safe, rigid performance.",
    images: ["/images/real-mezzanine-white.jpg", "/images/mezzanine-platform.jpg"],
    features: [
      "Custom column spacing to preserve unobstructed ground-floor workflows",
      "High-load structural beams and bracing",
      "Integrated lighting, gate, and staircase planning",
      "Finished in high-visibility safety colors for handrails and edges",
    ],
    applications: [
      "Industrial Manufacturing Facilities",
      "Logistics & Packing Operations",
      "Automotive Service & Parts Mezzanines",
      "Showroom & Archive Extensions",
    ],
    specifications: [
      { label: "Design Type", value: "Structural Column Mezzanine / Rack-Supported" },
      { label: "Deck Surface", value: "Steel grating, chequered plate, or composite deck" },
      { label: "Clear Height", value: "Tailored to facility ceiling and clearance" },
      { label: "Finish", value: "Industrial primer and epoxy/powder coating" },
    ],
    relatedSlugs: ["modular-mezzanine-floor", "warehouse-rack", "industrial-rack"],
    seoTitle: "Mezzanine Floor | Industrial Steel Mezzanines | STELOVA",
    seoDescription:
      "Custom-engineered steel mezzanine floors by STELOVA to maximize vertical warehouse and factory space.",
  },
  {
    id: "prod-cantilever-rack",
    slug: "cantilever-rack",
    name: "Cantilever Rack",
    category: "Specialized Storage",
    shortDescription:
      "Open-front cantilever arm racking engineered for long, bulky, and irregular loads such as pipes, bars, timber, and sheets.",
    description:
      "STELOVA Cantilever Racks eliminate front vertical columns, providing unobstructed horizontal access for long and awkward materials. Heavy structural upright towers and adjustable cantilever arms allow safe loading via forklift or overhead crane.",
    images: ["/images/cantilever-rack.jpg"],
    features: [
      "Unobstructed front access with zero vertical column interference",
      "Single-sided or double-sided upright configurations",
      "Adjustable arm elevations with optional end-stops to prevent rolling",
      "Heavy-duty bolted base for stable cantilevered load distribution",
    ],
    applications: [
      "Steel Pipes, Tubes, and Bar Stock",
      "Timber, Plywood, and Structural Profiles",
      "Aluminum Extrusions & PVC Conduits",
      "Sheet Metal & Furniture Panels",
    ],
    specifications: [
      { label: "Configuration", value: "Single-sided or Double-sided tower" },
      { label: "Arm Style", value: "Horizontal or inclined arms with end-stoppers" },
      { label: "Load Capacity", value: "Engineered per arm length and bundle weight" },
      { label: "Finish", value: "Heavy-duty industrial enamel or powder coat" },
    ],
    relatedSlugs: ["heavy-duty-rack", "industrial-rack", "pallet-rack"],
    seoTitle: "Cantilever Rack | Pipe, Bar & Long-Load Storage | STELOVA",
    seoDescription:
      "Heavy-duty cantilever racks for steel pipes, timber, bars, and long materials by STELOVA.",
    featured: true,
  },
  {
    id: "prod-mobile-compactor",
    slug: "mobile-compactor",
    name: "Mobile Compactor",
    category: "Specialized Storage",
    shortDescription:
      "High-density mobile shelving on floor tracks that eliminates fixed aisles and maximizes archive and parts storage.",
    description:
      "STELOVA Mobile Compactors mount precision shelving carriages onto floor-level steel rails, allowing multiple rows to compact together and open a single working aisle wherever needed. Ideal for organizations seeking maximum storage capacity in limited floor space.",
    images: ["/images/real-compactor-blue.jpg", "/images/real-compactor-grey.jpg", "/images/mobile-compactor.jpg"],
    features: [
      "Up to double the storage capacity compared to static shelving",
      "Smooth mechanical hand-wheel drive for effortless carriage movement",
      "Central aisle locking mechanism and anti-tilt rail safety",
      "Dust-resistant perimeter sealing options for sensitive archives",
    ],
    applications: [
      "Corporate Record & Legal Document Archives",
      "Pharmaceutical & Hospital Medical Records",
      "High-Value Industrial Tool & Spare Parts Rooms",
      "Libraries, Banks, and Government Departments",
    ],
    specifications: [
      { label: "Drive Mechanism", value: "Mechanical geared hand-wheel / push-pull" },
      { label: "Track System", value: "Floor-mounted or recessed steel guide rails" },
      { label: "Security", value: "Centralized locking & individual bay locks" },
      { label: "Finish", value: "Powder coated CRCA steel" },
    ],
    relatedSlugs: ["shelving-rack", "filing-cabinet", "office-almirah"],
    seoTitle: "Mobile Compactor | High-Density Archive Storage | STELOVA",
    seoDescription:
      "Space-saving mobile compactor shelving systems for archives, offices, and spare parts rooms by STELOVA.",
    featured: true,
  },
  {
    id: "prod-office-almirah",
    slug: "office-almirah",
    name: "Office Almirah",
    category: "Office Storage",
    shortDescription:
      "Heavy-duty steel office almirahs with secure multi-point locking and adjustable shelves for corporate and plant offices.",
    description:
      "STELOVA Office Almirahs are built from high-grade CRCA steel for long-lasting security and clean corporate presentation. Designed with reinforced doors, smooth-action handles, and adjustable internal shelves, they protect files, supplies, and equipment.",
    images: ["/images/office-storage.jpg"],
    features: [
      "Reinforced double-door construction with concealed hinges",
      "Reliable multi-point locking system with duplicate keys",
      "Adjustable internal steel shelves for binders and boxes",
      "Optional internal locker compartment for valuables",
    ],
    applications: [
      "Corporate & Administrative Offices",
      "Factory Floor Supervisor & QA Offices",
      "Educational Institutions & Hospitals",
      "Government & Banking Branches",
    ],
    specifications: [
      { label: "Material", value: "Prime Cold-Rolled (CRCA) Steel" },
      { label: "Shelf Configuration", value: "Adjustable steel shelves (optional locker)" },
      { label: "Locking", value: "3-way / multi-point shoot-bolt lock" },
      { label: "Finish", value: "Scratch-resistant epoxy powder coat" },
    ],
    relatedSlugs: ["filing-cabinet", "mobile-compactor", "slotted-angle-rack"],
    seoTitle: "Office Almirah | Heavy-Duty Steel Cabinets | STELOVA",
    seoDescription:
      "Secure, powder-coated steel office almirahs for corporate, institutional, and industrial offices by STELOVA.",
  },
  {
    id: "prod-filing-cabinet",
    slug: "filing-cabinet",
    name: "Filing Cabinet",
    category: "Office Storage",
    shortDescription:
      "Precision-built vertical steel filing cabinets with smooth telescopic channels and anti-tilt central locking.",
    description:
      "STELOVA Filing Cabinets keep physical records, contracts, and suspension folders organized and protected. Each drawer runs on heavy-duty telescopic ball-bearing slides and features a centralized lock for convenient single-key security.",
    images: ["/images/filing-cabinet.jpg"],
    features: [
      "Smooth full-extension telescopic ball-bearing drawer slides",
      "Anti-tilt mechanism preventing multiple drawers opening simultaneously",
      "Centralized lock securing all drawers at once",
      "Label holders on every drawer face for fast indexing",
    ],
    applications: [
      "HR, Finance, and Legal Departments",
      "Healthcare & Clinic Patient Records",
      "Industrial Quality & Compliance Documentation",
      "Corporate Reception & Admin Desks",
    ],
    specifications: [
      { label: "Configurations", value: "2-Drawer, 3-Drawer, and 4-Drawer vertical units" },
      { label: "File Compatibility", value: "A4 and Foolscap / Legal suspension files" },
      { label: "Material", value: "CRCA Steel with powder-coated finish" },
      { label: "Locking", value: "Centralized cam lock with anti-tilt safety" },
    ],
    relatedSlugs: ["office-almirah", "mobile-compactor", "shelving-rack"],
    seoTitle: "Filing Cabinet | Steel Vertical File Storage | STELOVA",
    seoDescription:
      "Durable steel filing cabinets with telescopic slides and central locking by STELOVA Storage Enterprises.",
  },
  {
    id: "prod-cable-tray",
    slug: "cable-tray",
    name: "Cable Tray",
    category: "Cable Trays",
    shortDescription:
      "Precision-fabricated steel cable management trays engineered for safe, organized routing of industrial power and data cables.",
    description:
      "STELOVA Cable Trays provide structured overhead and wall-mounted pathways for electrical power distribution and instrumentation cabling. Available in perforated, ladder, and solid-bottom profiles, they simplify maintenance and future cable expansion.",
    images: ["/images/cable-tray.jpg"],
    features: [
      "Clean, burr-free edges to protect cable insulation during pulling",
      "Complete range of bends, tees, risers, crosses, and couplers",
      "Ventilated designs to prevent heat buildup in dense cable runs",
      "Easy overhead, wall, or rack-mounted installation",
    ],
    applications: [
      "Manufacturing Plants & Industrial Substations",
      "Commercial Complexes & IT Data Centers",
      "Warehouse High-Bay Lighting & Automation Runs",
      "Infrastructure & Utility Corridors",
    ],
    specifications: [
      { label: "Tray Profiles", value: "Perforated, Ladder Type, and Solid Bottom" },
      { label: "Material Options", value: "Mild Steel (MS) / Galvanized Iron (GI)" },
      { label: "Finish Options", value: "Pre-Galvanized, Hot-Dip Galvanized, or Powder Coated" },
      { label: "Accessories", value: "Horizontal/vertical bends, tees, reducers, covers" },
    ],
    relatedSlugs: [
      "electrical-cable-tray",
      "gi-cable-tray",
      "ladder-type-cable-tray",
    ],
    seoTitle: "Cable Tray | Industrial Cable Management | STELOVA",
    seoDescription:
      "Precision-fabricated industrial cable trays and accessories by STELOVA Storage Enterprises.",
    featured: true,
  },
  {
    id: "prod-electrical-cable-tray",
    slug: "electrical-cable-tray",
    name: "Electrical Cable Tray",
    category: "Cable Trays",
    shortDescription:
      "Ventilated electrical cable trays designed for safe power distribution, earthing continuity, and organized plant wiring.",
    description:
      "STELOVA Electrical Cable Trays safely support low-voltage, high-voltage, and control cables across industrial and commercial buildings. Perforated bases promote airflow and allow straightforward cable tie-downs.",
    images: ["/images/electrical-cable-tray.jpg"],
    features: [
      "Perforated ventilation slots reduce cable thermal derating",
      "Uniformly punched mounting holes for rapid site installation",
      "Supports clean separation of power and data/control lines",
      "Compatible with standard threaded rod and cantilever wall brackets",
    ],
    applications: [
      "Factory Power Distribution Rooms",
      "Commercial HVAC & MEP Shafts",
      "Control Panel & Switchgear Rooms",
      "Warehouse & Logistics Facilities",
    ],
    specifications: [
      { label: "Material", value: "Galvanized Iron (GI) / Mild Steel (MS)" },
      { label: "Width & Flange", value: "Custom widths and flange heights per cable load" },
      { label: "Finish", value: "Hot-Dip Galvanized / Pre-Galvanized / Powder Coated" },
      { label: "Fittings", value: "Coupler plates, 90° elbows, tees, and covers" },
    ],
    relatedSlugs: ["cable-tray", "gi-cable-tray", "mild-steel-cable-tray"],
    seoTitle: "Electrical Cable Tray | Power & Control Routing | STELOVA",
    seoDescription:
      "Ventilated electrical cable trays for industrial power and control cabling by STELOVA.",
  },
  {
    id: "prod-gi-cable-tray",
    slug: "gi-cable-tray",
    name: "GI Cable Tray",
    category: "Cable Trays",
    shortDescription:
      "Corrosion-resistant Galvanized Iron (GI) cable trays engineered for long-term durability in indoor and humid environments.",
    description:
      "STELOVA GI Cable Trays are manufactured from galvanized steel sheets or hot-dip galvanized after fabrication for superior rust protection. They deliver reliable, low-maintenance cable support in demanding industrial and semi-outdoor zones.",
    images: ["/images/gi-cable-tray.jpg"],
    features: [
      "Superior corrosion resistance in humid or coastal industrial zones",
      "Available in pre-galvanized and hot-dip galvanized finishes",
      "High structural rigidity with returned top flanges",
      "Matching galvanized couplers, brackets, and covers",
    ],
    applications: [
      "Process Plants & Chemical Facilities",
      "Outdoor & Semi-Covered Utility Bridges",
      "Food Processing & Cold Storage Facilities",
      "Commercial Basements & Parking Structures",
    ],
    specifications: [
      { label: "Material", value: "Galvanized Iron (GI)" },
      { label: "Galvanizing", value: "Pre-Galvanized or Hot-Dip Galvanized" },
      { label: "Profile", value: "Perforated or Ladder Type" },
      { label: "Dimensions", value: "Standard lengths with custom width/depth options" },
    ],
    relatedSlugs: ["cable-tray", "ladder-type-cable-tray", "electrical-cable-tray"],
    seoTitle: "GI Cable Tray | Galvanized Steel Cable Trays | STELOVA",
    seoDescription:
      "Corrosion-resistant GI cable trays in perforated and ladder profiles by STELOVA.",
  },
  {
    id: "prod-ladder-type-cable-tray",
    slug: "ladder-type-cable-tray",
    name: "Ladder Type Cable Tray",
    category: "Cable Trays",
    shortDescription:
      "Heavy-duty ladder-style cable trays with welded or bolted rungs for long-span, heavy power cable runs.",
    description:
      "STELOVA Ladder Type Cable Trays are engineered for heavy-gauge power cables and longer support spans. Two structural side rails joined by transverse rungs offer maximum airflow, easy cable cleating, and high load capacity.",
    images: ["/images/cable-tray.jpg"],
    features: [
      "High load-bearing strength for long support spans",
      "Maximum open ventilation to prevent cable overheating",
      "Easy top and bottom cable entry/exit along any rung",
      "Rigid side rails suitable for heavy-duty industrial risers",
    ],
    applications: [
      "Main Power Risers & Substation Feeders",
      "Heavy Manufacturing & Steel/Cement Plants",
      "Power Generation & Utility Corridors",
      "Long-Span Overhead Pipe & Cable Racks",
    ],
    specifications: [
      { label: "Structure", value: "C-channel or Z-channel side rails with transverse rungs" },
      { label: "Material", value: "Mild Steel (MS) / Galvanized Iron (GI)" },
      { label: "Finish", value: "Hot-Dip Galvanized, Pre-Galvanized, or Painted/Powder Coated" },
      { label: "Rung Spacing", value: "Standard or custom pitch per cable bend radius" },
    ],
    relatedSlugs: ["gi-cable-tray", "mild-steel-cable-tray", "cable-tray"],
    seoTitle: "Ladder Type Cable Tray | Heavy-Duty Power Trays | STELOVA",
    seoDescription:
      "Heavy-duty ladder type cable trays for long-span power cables and industrial risers by STELOVA.",
  },
  {
    id: "prod-mild-steel-cable-tray",
    slug: "mild-steel-cable-tray",
    name: "Mild Steel Cable Tray",
    category: "Cable Trays",
    shortDescription:
      "Economical, high-strength Mild Steel (MS) cable trays available in custom powder-coated or painted finishes.",
    description:
      "STELOVA Mild Steel Cable Trays offer a strong, cost-effective cable support solution for indoor industrial and commercial projects. Fabricated with precision bends and available in custom powder-coated or enamel finishes to match facility standards.",
    images: ["/images/ms-cable-tray.jpg"],
    features: [
      "High mechanical strength and clean dimensional accuracy",
      "Customizable powder-coated or painted finishes for indoor aesthetics",
      "Compatible with standard ceiling suspension and wall brackets",
      "Available in perforated and ladder configurations",
    ],
    applications: [
      "Indoor Factory & Assembly Line Wiring",
      "Commercial Buildings & Office Interiors",
      "Warehouse Automation & Lighting Distribution",
      "Electrical Control Rooms",
    ],
    specifications: [
      { label: "Material", value: "Mild Steel (MS)" },
      { label: "Finish", value: "Epoxy Powder Coated / Industrial Enamel / HDG" },
      { label: "Profiles", value: "Perforated, Ladder, and Raceways" },
      { label: "Accessories", value: "Full suite of bends, tees, and mounting hardware" },
    ],
    relatedSlugs: ["cable-tray", "electrical-cable-tray", "ladder-type-cable-tray"],
    seoTitle: "Mild Steel Cable Tray | Custom MS Cable Trays | STELOVA",
    seoDescription:
      "Precision-fabricated mild steel cable trays with custom finishes by STELOVA Storage Enterprises.",
  },
];

export const SEED_CONTENT: SiteContent = {
  companyName: "STELOVA Storage Enterprises",
  tagline: "Smart Storage. Strong Solutions.",
  heroHeadline: "Engineered Industrial Storage Systems Built for High-Density Performance",
  heroSubheadline:
    "STELOVA Storage Enterprises designs, manufactures, and supplies heavy-duty warehouse racking, modular mezzanine floors, mobile compactors, cable trays, and steel office storage tailored to your facility.",
  aboutHeadline: "Precision Steel Storage Engineering for Modern Warehouses & Industry",
  aboutDescription:
    "STELOVA Storage Enterprises delivers reliable, space-optimizing industrial storage infrastructure. From selective pallet racking and multi-tier mezzanine floors to slotted angle shelving and industrial cable trays, every system is engineered around your facility's load requirements, workflow, and safety standards.",
  phonePrimary: "+91-9810648934",
  phoneSecondary: "+91-9891513386",
  email: "stelovastorageenterprises2711@gmail.com",
  whatsappNumber: "919891513386",
  address: "House No. 78C, PS DSIDC Sultanpuri Industrial Area, New Delhi – 110041",
  workingHours: "Mon – Sat: 9:00 AM – 6:30 PM",
  faqs: [
    {
      id: "faq-1",
      question: "What are Pallet Racks used for in a warehouse?",
      answer:
        "Pallet racks are engineered to store palletized goods horizontally across multiple vertical levels. They maximize overhead warehouse cube space, protect inventory from floor damage, and allow direct forklift accessibility for faster loading and picking.",
    },
    {
      id: "faq-2",
      question: "Are STELOVA storage racks customizable to our facility dimensions?",
      answer:
        "Yes. Every racking and mezzanine system is customized to your facility's floorplan, ceiling height, aisle width, pallet or carton dimensions, and required load capacity per level.",
    },
    {
      id: "faq-3",
      question: "How does a Modular Mezzanine Floor increase storage space?",
      answer:
        "A modular mezzanine floor utilizes unused vertical height inside your existing warehouse or factory to create a freestanding second or third structural level—effectively doubling usable floor area without the cost of civil construction or relocation.",
    },
    {
      id: "faq-4",
      question: "Are your racking systems easy to install and relocate?",
      answer:
        "Yes. Our modular bolted and interlocking designs allow straightforward on-site assembly, future beam-level adjustments, and safe dismantling and relocation if your facility expands or moves.",
    },
    {
      id: "faq-5",
      question: "How do I choose between Slotted Angle Racks and Heavy Duty Racks?",
      answer:
        "Slotted angle racks are ideal for light-to-medium hand-loaded cartons, spare parts bins, and archive files. Heavy duty racks and pallet racks are built for high-load industrial components, machinery dies, and forklift-handled pallets.",
    },
    {
      id: "faq-6",
      question: "Do you supply Cable Trays in both GI and Mild Steel?",
      answer:
        "Yes. We supply Perforated, Ladder Type, and Electrical Cable Trays in Galvanized Iron (GI) and Mild Steel (MS) with matching bends, tees, couplers, and mounting accessories.",
    },
  ],
  projects: [
    {
      id: "proj-1",
      title: "High-Bay Selective Pallet Racking Installation",
      sector: "3PL & Logistics Distribution",
      location: "NCR Industrial Corridor",
      systemInstalled: "Selective Pallet Rack & Upright Protection",
      summary:
        "Multi-aisle selective pallet racking layout engineered for high-throughput forklift operations and clear FIFO inventory flow.",
      highlights: [
        "Full vertical bay utilization up to warehouse clear height",
        "Safety yellow load beams for high-visibility forklift alignment",
        "Anchor-bolted floorplates with end-of-aisle column guards",
      ],
      image: "/images/real-pallet-frames.jpg",
    },
    {
      id: "proj-2",
      title: "Two-Tier Modular Mezzanine & Shelving Integration",
      sector: "Automotive & Spare Parts",
      location: "Haryana Manufacturing Belt",
      systemInstalled: "Modular Mezzanine Floor + Slotted Angle Shelving",
      summary:
        "Freestanding structural steel mezzanine platform doubling usable SKU picking space above ground-floor packing bays.",
      highlights: [
        "Bolt-together structural steel deck with safety handrails",
        "Integrated access staircase and pallet loading gate",
        "Organized multi-level spare parts shelving on upper tier",
      ],
      image: "/images/real-mezzanine-stairs.jpg",
    },
    {
      id: "proj-3",
      title: "Cantilever Pipe & Bar Storage Yard",
      sector: "Engineering & Metal Fabrication",
      location: "Industrial Estate, North India",
      systemInstalled: "Double-Sided Heavy Duty Cantilever Rack",
      summary:
        "Open-front cantilever racking towers designed for safe, organized storage of long steel tubes, sections, and bar bundles.",
      highlights: [
        "Unobstructed front access for forklift loading",
        "Adjustable cantilever arms with end-stoppers",
        "Clear segregation of material grades and diameters",
      ],
      image: "/images/real-mezzanine-dual.jpg",
    },
    {
      id: "proj-4",
      title: "High-Density Archive & Overhead Cable Management",
      sector: "Corporate & Industrial Plant",
      location: "Delhi NCR",
      systemInstalled: "Mobile Compactor + GI Ladder & Perforated Cable Trays",
      summary:
        "Combined space-saving mobile compactor archive installation and overhead GI cable tray routing for plant utilities.",
      highlights: [
        "Track-mounted mobile compactors maximizing archive capacity",
        "Ventilated GI cable trays for clean power and data separation",
        "Powder-coated office almirahs and filing cabinets for admin wing",
      ],
      image: "/images/real-compactor-blue.jpg",
    },
  ],
  testimonials: [
    {
      id: "test-1",
      sector: "Logistics & Warehousing Operations",
      role: "Warehouse Operations Manager",
      quote:
        "Transitioning to selective pallet racking helped us organize our floor aisles cleanly and cut forklift retrieval delays across daily dispatches.",
    },
    {
      id: "test-2",
      sector: "Automotive Component Manufacturing",
      role: "Plant Facility Head",
      quote:
        "The modular mezzanine floor allowed us to add a dedicated spare parts picking level within our existing shed without disrupting ground production.",
    },
    {
      id: "test-3",
      sector: "Electrical & MEP Contracting",
      role: "Project Engineer",
      quote:
        "Consistent fabrication quality across GI perforated and ladder cable trays made overhead installation straightforward and clean on site.",
    },
  ],
};
