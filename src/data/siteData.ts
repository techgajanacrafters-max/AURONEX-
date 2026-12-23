export interface NavItem {
  label: string;
  href: string;
}

export interface IndustryItem {
  id: string;
  code: string;
  title: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  overview: string;
  challenges: string[];
  applications: string[];
  engineeringSolutions: string[];
  operationalBenefits: string[];
}

export interface SolutionItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  introduction: string;
  technicalOverview: string;
  keyCapabilities: string[];
  industrialApplications: string[];
  operationalBenefits: string[];
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const COMPANY_INFO = {
  legalName: "AURONEX INDIA GCC PRIVATE LIMITED",
  shortName: "AURONEX",
  tagline: "Engineering Intelligent Automation for Modern Industries.",
  phone: "+91 9042650740",
  rawPhone: "9042650740",
  whatsappUrl: "https://wa.me/919042650740",
  email: "admin@auronexgcc.com",
  emails: [
    "admin@auronexgcc.com",
    "support@auronexgcc.com",
  ],
  logoPath: "/images/auronex-logo.png",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Solutions", href: "/solutions" },
  { label: "Contact", href: "/contact" },
];

export const CORE_CAPABILITIES = [
  {
    code: "01",
    title: "PLC & Control Architecture",
    description:
      "Deterministic logic engineering, redundant controller architectures, and high-speed I/O synchronization for continuous and discrete manufacturing lines.",
  },
  {
    code: "02",
    title: "SCADA & Supervisory Control",
    description:
      "Centralized plant-wide monitoring, real-time alarm management, historical trending, and secure supervisory control across distributed assets.",
  },
  {
    code: "03",
    title: "HMI & Operator Ergonomics",
    description:
      "Intuitive, high-contrast operator interfaces engineered for rapid diagnostics, recipe management, and reduced operator response time.",
  },
  {
    code: "04",
    title: "Industrial IoT & Connectivity",
    description:
      "Edge-to-enterprise telemetry via OPC UA, MQTT, and industrial Ethernet protocols enabling condition monitoring and data-driven operations.",
  },
  {
    code: "05",
    title: "Robotics & Motion Cells",
    description:
      "Synchronized multi-axis motion, robotic tending, and safety-interlocked workcells engineered for repeatable cycle precision.",
  },
  {
    code: "06",
    title: "Control Panel Engineering",
    description:
      "Structured electrical schematic design, MCC/PCC and PLC cabinet assembly, thermal management, and rigorous pre-dispatch testing.",
  },
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: "automotive-manufacturing",
    code: "IND-01",
    title: "Automotive & Manufacturing",
    shortDescription:
      "High-speed assembly, robotic welding, and automated material handling architectures engineered for repeatable cycle times and uptime.",
    image: "/images/industry-automotive.jpg",
    imageAlt:
      "Automated automotive manufacturing assembly line with robotic welding arms",
    overview:
      "Automotive and discrete manufacturing facilities depend on tightly synchronized production cells, zero-defect assembly verification, and uninterrupted material flow across body-in-white, powertrain, and final assembly operations.",
    challenges: [
      "Maintaining tight cycle-time tolerances across multi-station assembly lines",
      "Coordinating safety interlocks between robotic workcells and human operators",
      "Achieving part-level traceability and error-proofing across high-mix production",
    ],
    applications: [
      "Robotic welding, dispensing, and press-tending cell automation",
      "Conveyor, AGV/AMR, and automated guided transfer synchronization",
      "Torque-monitoring, vision inspection, and Poka-Yoke verification stations",
    ],
    engineeringSolutions: [
      "High-speed PLC & motion control architectures with deterministic fieldbus",
      "Line-level SCADA/HMI dashboards for OEE, cycle-time, and fault diagnostics",
      "Barcode/RFID work-in-progress tracking integrated with plant MES layers",
    ],
    operationalBenefits: [
      "Improved line throughput and reduced unplanned micro-stoppages",
      "Consistent dimensional and assembly quality across shifts",
      "Full component genealogy and audit-ready production records",
    ],
  },
  {
    id: "pharmaceuticals-healthcare",
    code: "IND-02",
    title: "Pharmaceuticals & Healthcare",
    shortDescription:
      "Precision batch control, cleanroom environmental monitoring, and compliant electronic record systems engineered for regulated production.",
    image: "/images/industry-pharma.jpg",
    imageAlt:
      "Sterile pharmaceutical cleanroom automated vial filling and inspection line",
    overview:
      "Pharmaceutical and healthcare manufacturing demands strict process repeatability, contamination prevention, and tamper-evident electronic batch records to support regulatory compliance and patient safety.",
    challenges: [
      "Ensuring consistent batch execution and sterile environmental parameters",
      "Capturing tamper-evident audit trails, alarm logs, and electronic signatures",
      "Minimizing manual intervention in classified cleanroom environments",
    ],
    applications: [
      "Automated Clean-in-Place (CIP) and Sterilize-in-Place (SIP) skids",
      "HVAC differential pressure, temperature, and humidity monitoring",
      "High-speed vial filling, blister packaging, and serialization lines",
    ],
    engineeringSolutions: [
      "Recipe-driven batch control systems structured around ISA-88 principles",
      "Secure SCADA historian and audit-trail reporting architectures",
      "Validated HMI access control with role-based operator authentication",
    ],
    operationalBenefits: [
      "Consistent batch-to-batch quality and reduced deviation risk",
      "Streamlined electronic batch record generation and review",
      "Enhanced cleanroom environmental stability and alarm responsiveness",
    ],
  },
  {
    id: "food-beverage",
    code: "IND-03",
    title: "Food & Beverage",
    shortDescription:
      "Hygienic process automation, automated CIP/SIP sequencing, and high-speed packaging control engineered for continuous plant throughput.",
    image: "/images/industry-food.jpg",
    imageAlt:
      "Automated stainless-steel food and beverage bottling and packaging conveyor line",
    overview:
      "Food and beverage plants balance high-volume continuous processing with frequent product changeovers, strict hygiene protocols, and tight cold-chain or thermal processing tolerances.",
    challenges: [
      "Managing rapid SKU changeovers without excessive line downtime or waste",
      "Enforcing hygienic washdown-compatible hardware and automated sanitation",
      "Tracking ingredient lot genealogy from receiving through palletizing",
    ],
    applications: [
      "Automated batching, blending, pasteurization, and thermal control",
      "High-speed bottling, canning, checkweighing, and case-packing lines",
      "Automated CIP cycles with conductivity, flow, and temperature verification",
    ],
    engineeringSolutions: [
      "Washdown-rated IP65/IP69K field enclosures and stainless HMI stations",
      "Centralized recipe management for rapid, error-free line changeovers",
      "Energy and utility sub-metering integrated into plant SCADA",
    ],
    operationalBenefits: [
      "Reduced product giveaway, changeover loss, and water/chemical usage",
      "Consistent taste, texture, and thermal safety compliance",
      "Real-time visibility into packaging efficiency and line bottlenecks",
    ],
  },
  {
    id: "power-energy",
    code: "IND-04",
    title: "Power & Energy",
    shortDescription:
      "Substation automation, intelligent switchgear control, and real-time power quality telemetry engineered for resilient energy networks.",
    image: "/images/industry-power.jpg",
    imageAlt:
      "Modern industrial electrical substation and switchgear control room",
    overview:
      "Industrial power generation, captive power plants, and electrical distribution networks require millisecond-level protection coordination, automated load management, and continuous asset health visibility.",
    challenges: [
      "Preventing cascading electrical faults and minimizing outage duration",
      "Balancing captive generation, grid supply, and peak demand loads",
      "Integrating legacy protection relays with modern supervisory networks",
    ],
    applications: [
      "Intelligent MCC, PCC, and automated power factor correction systems",
      "Substation SCADA, breaker control, and sequence-of-events recording",
      "Captive solar, DG synchronization, and plant-wide energy management",
    ],
    engineeringSolutions: [
      "Redundant PLC/RTU architectures supporting Modbus, DNP3, and IEC 61850",
      "Automated load-shedding and generator synchronization logic",
      "Real-time power quality, harmonic, and feeder load analytics dashboards",
    ],
    operationalBenefits: [
      "Higher electrical network reliability and faster fault isolation",
      "Lower peak demand penalties and optimized energy distribution",
      "Proactive transformer and switchgear maintenance planning",
    ],
  },
  {
    id: "chemical-process",
    code: "IND-05",
    title: "Chemical & Process Industries",
    shortDescription:
      "Closed-loop process control, hazardous-area instrumentation integration, and safety interlock systems engineered for continuous plants.",
    image: "/images/industry-chemical.jpg",
    imageAlt:
      "Automated chemical process plant with stainless steel reactors and control valves",
    overview:
      "Chemical and continuous process facilities operate under demanding pressure, temperature, and corrosion conditions where precise PID loop tuning and fail-safe interlocks are essential for plant safety and yield.",
    challenges: [
      "Maintaining tight multivariable control across exothermic and continuous reactions",
      "Ensuring fail-safe emergency shutdowns and alarm rationalization",
      "Integrating field transmitters across hazardous and corrosive plant zones",
    ],
    applications: [
      "Reactor temperature, pressure, level, and pH closed-loop PID control",
      "Automated dosing, blending, distillation, and tank farm management",
      "Hazardous-area instrumentation marshalling with intrinsic safety barriers",
    ],
    engineeringSolutions: [
      "Hot-standby redundant PLC/DCS-style control architectures",
      "High-availability SCADA operator consoles with prioritized alarm management",
      "Structured interlock matrices and pre-commissioned control cabinets",
    ],
    operationalBenefits: [
      "Improved reaction yield, product consistency, and raw material efficiency",
      "Reduced operator alarm fatigue during abnormal plant conditions",
      "Safer, deterministic plant startup, hold, and shutdown sequences",
    ],
  },
  {
    id: "textile-packaging",
    code: "IND-06",
    title: "Textile & Packaging",
    shortDescription:
      "Synchronized multi-axis drive control, web tension regulation, and high-speed converting automation engineered for continuous lines.",
    image: "/images/solution-integration.jpg",
    imageAlt:
      "High-speed automated textile and industrial packaging machinery with servo drives",
    overview:
      "Textile mills and high-speed packaging converters rely on precise web tension, synchronized drive ratios, and rapid defect detection to maximize output without material breakage or registration drift.",
    challenges: [
      "Maintaining uniform web tension across acceleration and deceleration ramps",
      "Synchronizing multi-axis servo drives and Variable Frequency Drives (VFDs)",
      "Minimizing yarn breaks, film waste, and unplanned mechanical downtime",
    ],
    applications: [
      "Spinning, weaving, dyeing, and finishing machine automation",
      "Form-fill-seal, cartoning, strapping, and end-of-line palletizing",
      "Closed-loop tension, dancer-roll, and print-mark registration control",
    ],
    engineeringSolutions: [
      "High-speed servo and VFD drive networking with synchronized motion profiles",
      "Intuitive machine-level HMIs with fault-code guidance and recipe storage",
      "Energy monitoring and predictive drive-load diagnostics",
    ],
    operationalBenefits: [
      "Higher machine operating speeds with minimal web or material wastage",
      "Consistent fabric/packaging quality and accurate cut-to-length registration",
      "Faster operator troubleshooting and reduced mechanical wear",
    ],
  },
];

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: "plc-programming-automation",
    number: "01",
    title: "PLC Programming & Automation",
    subtitle: "Deterministic Machine & Process Control Engineering",
    image: "/images/solution-plc.jpg",
    imageAlt: "Industrial PLC rack and structured control wiring inside automation cabinet",
    introduction:
      "Programmable Logic Controllers (PLCs) form the deterministic backbone of modern industrial automation. AURONEX engineers modular, well-documented PLC software architectures designed for long-term maintainability, predictable cycle execution, and seamless plant expansion.",
    technicalOverview:
      "We develop structured IEC 61131-3 compliant control logic (Ladder Logic, Structured Text, Function Block Diagrams, and Sequential Function Charts) tailored to discrete machinery, continuous process skids, and redundant plant-wide control systems. Every program is built with standardized fault routines, simulation-ready blocks, and clear tag naming conventions.",
    keyCapabilities: [
      "Modular IEC 61131-3 software architecture and reusable function blocks",
      "High-speed I/O processing, PID loop tuning, and motion synchronization",
      "Redundant CPU, power supply, and industrial ring-network topologies",
      "Legacy PLC migration, retrofit engineering, and logic standardization",
    ],
    industrialApplications: [
      "Automated assembly lines, conveyors, and material handling systems",
      "Batching, mixing, CIP/SIP skids, and utility plant automation",
      "Packaging machinery, press automation, and special-purpose machines (SPMs)",
    ],
    operationalBenefits: [
      "Predictable cycle times and reduced unplanned machine stoppages",
      "Faster field troubleshooting through structured diagnostics and alarm codes",
      "Scalable codebases that simplify future line modifications",
    ],
  },
  {
    id: "scada-systems-monitoring",
    number: "02",
    title: "SCADA Systems & Industrial Monitoring",
    subtitle: "Centralized Supervisory Control, Telemetry & Plant Visibility",
    image: "/images/solution-scada.jpg",
    imageAlt: "Industrial SCADA control room with multi-screen plant telemetry displays",
    introduction:
      "Supervisory Control and Data Acquisition (SCADA) systems unify distributed plant equipment into a single operational command center. AURONEX designs high-clarity SCADA environments that empower plant engineers and supervisors with actionable real-time visibility.",
    technicalOverview:
      "Our SCADA architectures combine redundant server/client topologies, high-speed tag historians, ISA-18.2 inspired alarm rationalization, and secure role-based access control. We integrate heterogeneous PLCs, RTUs, power meters, and field instruments over OPC UA, Modbus TCP, Profinet, and EtherNet/IP.",
    keyCapabilities: [
      "Multi-node SCADA graphics with ISA-101 situational-awareness design",
      "Real-time and historical trending with high-resolution data logging",
      "Automated shift, batch, energy, and downtime reporting engines",
      "Prioritized alarm management, escalation, and event-sequence logs",
    ],
    industrialApplications: [
      "Plant-wide utility monitoring (compressed air, chillers, boilers, ETP/STP)",
      "Substation and captive power distribution supervisory control",
      "Multi-line manufacturing floor OEE and asset status monitoring",
    ],
    operationalBenefits: [
      "Rapid root-cause identification during process upsets or equipment faults",
      "Elimination of manual logbooks through automated digital reporting",
      "Improved cross-shift consistency and plant-wide energy oversight",
    ],
  },
  {
    id: "hmi-development",
    number: "03",
    title: "HMI Development & Operator Interfaces",
    subtitle: "Ergonomic Machine-Level Visualization & Diagnostics",
    image: "/images/solution-hmi.jpg",
    imageAlt: "Industrial stainless-steel operator console with touchscreen HMI panel",
    introduction:
      "An operator's interaction with complex machinery depends on clarity under pressure. AURONEX develops intuitive Human-Machine Interfaces (HMIs) that present critical machine states, interlocks, and recovery steps without visual clutter.",
    technicalOverview:
      "We design responsive, high-contrast operator screens structured around clear navigation hierarchies—overview, unit control, diagnostics, recipe management, and maintenance bypasses. Screen layouts minimize operator clicks and highlight abnormal states using disciplined colour and typography.",
    keyCapabilities: [
      "Clean, low-clutter screen hierarchies tailored for shop-floor visibility",
      "Guided fault diagnostics showing exact sensor/interlock status",
      "Secure recipe management with parameter limits and version control",
      "Multi-level user authentication and operator action audit logging",
    ],
    industrialApplications: [
      "Local operator consoles on packaging, CNC, and assembly stations",
      "Cleanroom stainless-steel HMI stations for pharma and food skids",
      "Mobile/tablet-ready web HMI views for plant floor supervisors",
    ],
    operationalBenefits: [
      "Shorter operator training curves and fewer configuration errors",
      "Faster recovery from line jams, sensor trips, or emergency stops",
      "Consistent machine operation across different operator skill levels",
    ],
  },
  {
    id: "industrial-iot-smart-manufacturing",
    number: "04",
    title: "Industrial IoT & Smart Manufacturing",
    subtitle: "Edge-to-Enterprise Connectivity & Condition Telemetry",
    image: "/images/solution-iiot.jpg",
    imageAlt: "Industrial IoT edge gateway hardware mounted in automation cabinet",
    introduction:
      "Industrial IoT (IIoT) bridges the gap between shop-floor control networks and enterprise analytics. AURONEX implements secure edge data acquisition architectures that unlock real-time machine health and energy insights without compromising OT stability.",
    technicalOverview:
      "We deploy industrial edge gateways that poll PLCs, smart sensors, vibration monitors, and energy meters, normalizing telemetry into structured OPC UA, MQTT, or REST payloads. Data is buffered locally during network interruptions and transmitted securely to on-premise or cloud analytics platforms.",
    keyCapabilities: [
      "Non-intrusive OT data extraction via OPC UA, MQTT, and industrial protocols",
      "Edge store-and-forward buffering for resilient telemetry delivery",
      "Condition monitoring for motors, bearings, thermal drift, and power quality",
      "Real-time OEE, energy-per-unit, and utilization KPI dashboards",
    ],
    industrialApplications: [
      "Retrofitting legacy machinery with smart IIoT sensor gateways",
      "Multi-site plant performance benchmarking and remote diagnostics",
      "Predictive maintenance alerting based on vibration and current signatures",
    ],
    operationalBenefits: [
      "Early detection of mechanical wear before catastrophic failure",
      "Data-backed visibility into energy waste and idle machine capacity",
      "Clean separation between deterministic OT control and IT analytics",
    ],
  },
  {
    id: "robotics-factory-automation",
    number: "05",
    title: "Robotics & Factory Automation",
    subtitle: "Automated Workcells, Motion & Material Handling",
    image: "/images/solution-robotics.jpg",
    imageAlt: "6-axis industrial robotic arm inside a guarded smart manufacturing cell",
    introduction:
      "Robotic workcells and automated material handling systems elevate precision, repeatability, and workplace ergonomics in repetitive or hazardous manufacturing tasks. AURONEX engineers complete robotic cell integration from mechanical layout coordination to safety validation.",
    technicalOverview:
      "We integrate articulated 6-axis robots, SCARA units, and cobots with PLC cell controllers, machine vision cameras, end-of-arm tooling (EOAT), and safety PLCs. Every cell is engineered with light curtains, safety scanners, and dual-channel e-stop circuits.",
    keyCapabilities: [
      "Robotic pick-and-place, machine tending, palletizing, and dispensing cells",
      "Vision-guided robotics for part localization and quality verification",
      "Multi-axis servo synchronization with conveyors and rotary indexers",
      "Integrated functional safety architecture (light curtains, interlocks, safe zones)",
    ],
    industrialApplications: [
      "End-of-line case packing and high-speed robotic palletizing",
      "CNC and injection-molding machine tending cells",
      "Automated assembly, fastening, and precision adhesive dispensing",
    ],
    operationalBenefits: [
      "Consistent 24/7 repeatability on high-precision or strenuous tasks",
      "Improved workplace safety by automating hazardous handling zones",
      "Higher cell throughput and reduced scrap from handling errors",
    ],
  },
  {
    id: "industrial-system-integration",
    number: "06",
    title: "Industrial System Integration",
    subtitle: "Unified Multi-Vendor Automation & OT Networking",
    image: "/images/solution-integration.jpg",
    imageAlt: "Interconnected industrial manufacturing cell with conveyors, vision, and PLC cabinets",
    introduction:
      "Modern factories rarely run on a single hardware vendor. AURONEX specializes in uniting disparate machines, OEM skids, drives, vision systems, and plant utilities into one cohesive, communicating automation ecosystem.",
    technicalOverview:
      "Our integration engineering spans industrial network design (managed switches, VLAN segmentation, redundant ring topologies), protocol conversion, and inter-machine handshaking. We ensure deterministic communication between upstream/downstream equipment and central supervisory systems.",
    keyCapabilities: [
      "Multi-vendor PLC, drive, and OEM skid communication integration",
      "Resilient industrial Ethernet, Profinet, EtherNet/IP, and Modbus architectures",
      "Segmented OT network design with industrial firewalls and remote-access gateways",
      "Synchronized line-level handshaking, accumulation, and buffer control",
    ],
    industrialApplications: [
      "Connecting standalone packaging machines into a unified production line",
      "Integrating third-party utility skids into central plant SCADA",
      "Brownfield plant modernization and phased control system upgrades",
    ],
    operationalBenefits: [
      "Elimination of isolated 'islands of automation' on the shop floor",
      "Reduced line starvation and blocking through coordinated handshaking",
      "Clean, documented network topology that simplifies IT/OT collaboration",
    ],
  },
  {
    id: "mes-digitalization",
    number: "07",
    title: "Manufacturing Execution Systems (MES) & Digitalization",
    subtitle: "Paperless Shop-Floor Execution, Traceability & Genealogy",
    image: "/images/hero-automation.jpg",
    imageAlt: "Smart manufacturing floor with digital production status displays and traceability stations",
    introduction:
      "Bridging ERP planning with real-time shop-floor execution requires structured digitalization. AURONEX builds MES and shop-floor digitalization workflows that replace paper travelers with live production tracking, quality gates, and end-to-end genealogy.",
    technicalOverview:
      "We implement modular MES layers covering work-order dispatch, barcode/RFID part serialization, automated quality hold/release logic, and ERP/database integration. Operators receive digital work instructions while management gains real-time WIP and yield visibility.",
    keyCapabilities: [
      "Digital work-order execution and automated machine data capture",
      "Unit-level serialization, barcode/RFID scanning, and genealogy tracking",
      "In-line quality check gates with automated pass/fail routing",
      "Bi-directional ERP/WMS synchronization via structured APIs or SQL staging",
    ],
    industrialApplications: [
      "Component-level assembly traceability in automotive and electronics",
      "Paperless batch execution and material consumption verification",
      "Real-time shop-floor Andon boards and shift performance tracking",
    ],
    operationalBenefits: [
      "Complete forward and backward lot traceability in seconds",
      "Elimination of manual data-entry errors and paper bottlenecks",
      "Faster identification of yield losses and work-in-progress delays",
    ],
  },
  {
    id: "control-panel-engineering",
    number: "08",
    title: "Control Panel Engineering",
    subtitle: "Custom MCC, PCC & PLC Cabinet Design, Build & Testing",
    image: "/images/about-engineering.jpg",
    imageAlt: "Open industrial PLC and MCC control panel showcasing neat wiring ducts and switchgear",
    introduction:
      "Reliable automation software depends on disciplined electrical hardware engineering. AURONEX delivers end-to-end control panel engineering—from schematic design and component sizing to precision assembly, ferrule marking, and Factory Acceptance Testing.",
    technicalOverview:
      "Every panel is engineered with structured CAD schematics, thermal dissipation calculations, proper EMC separation between power and signal wiring, and clear terminal/wire numbering. Panels undergo comprehensive point-to-point continuity, insulation, and power-up verification prior to dispatch.",
    keyCapabilities: [
      "Detailed electrical schematics, GA layouts, and BOM engineering",
      "PLC, VFD, Servo Drive, MCC, and PCC panel fabrication & wiring",
      "Disciplined cable routing, ferrule labeling, and EMC shielding practices",
      "Comprehensive pre-dispatch inspection and I/O simulation testing",
    ],
    industrialApplications: [
      "Main plant PLC/SCADA marshalling and remote I/O cabinets",
      "Multi-drive VFD and servo motion control enclosures",
      "Stainless-steel IP65/IP66 operator and hygienic process panels",
    ],
    operationalBenefits: [
      "Clean, service-friendly cabinet layouts that cut maintenance time",
      "High electrical reliability and reduced noise-related signal faults",
      "Complete as-built documentation for long-term plant lifecycle support",
    ],
  },
];

export const PROPOSED_WORKFLOW: WorkflowStep[] = [
  {
    step: "01",
    title: "Requirement Analysis",
    description:
      "Structured assessment of process objectives, machine specifications, safety constraints, and existing plant infrastructure.",
    deliverables: [
      "Process & I/O audit",
      "Functional Requirement Specification (FRS)",
      "Automation scope & architecture outline",
    ],
  },
  {
    step: "02",
    title: "Engineering & Solution Design",
    description:
      "Detailed hardware selection, electrical schematic drafting, network topology planning, and control philosophy definition.",
    deliverables: [
      "Electrical CAD & GA drawings",
      "PLC/SCADA architecture blueprint",
      "Bill of Materials (BOM) & safety matrix",
    ],
  },
  {
    step: "03",
    title: "Development & Integration",
    description:
      "Modular PLC logic coding, HMI/SCADA screen engineering, IIoT connectivity setup, and precision control panel assembly.",
    deliverables: [
      "IEC 61131-3 PLC & motion code",
      "HMI/SCADA visualization & historians",
      "Wired and labeled control cabinets",
    ],
  },
  {
    step: "04",
    title: "Testing & Validation",
    description:
      "Rigorous bench simulation, I/O loop verification, interlock validation, and Factory Acceptance Testing (FAT) before site deployment.",
    deliverables: [
      "Simulated logic & alarm verification",
      "Point-to-point electrical check sheets",
      "Pre-dispatch FAT sign-off package",
    ],
  },
  {
    step: "05",
    title: "Commissioning & Support",
    description:
      "Controlled site installation, cold/hot commissioning, Site Acceptance Testing (SAT), operator training, and lifecycle assistance.",
    deliverables: [
      "On-site startup & loop tuning",
      "As-built documentation & backups",
      "Operator handover & maintenance support",
    ],
  },
];
