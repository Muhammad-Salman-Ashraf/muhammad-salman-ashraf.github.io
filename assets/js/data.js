/* All site content lives here. Edit the text, add an entry, save, and the page updates. */
const IMG = "assets/img/", CERT = "assets/cert/";

const RESEARCH = [
  {
    title: "Mitacs Globalink Research Internship",
    place: "Smart Cities and Communities (SCC) Laboratory, Western University, London, Ontario, Canada",
    when: "August to October 2026",
    who: "Supervisor: Dr. Ayan Sadhu",
    topic: "Evaluation of progressive damage in structures under natural hazard",
    points: [
      "Worked on vibration-based structural health monitoring in the SCC Laboratory under Dr. Ayan Sadhu.",
      "Applied signal processing methods to vibration measurements of structures.",
      "Worked with numerical, laboratory and field data.",
      "First-author conference abstract submitted to SPIE Smart Structures + NDE 2027."
    ],
    tags: ["MATLAB", "Signal processing", "Vibration data", "Experimental data"],
    imgs: [["mitacs-lab", "In the Smart Cities and Communities Laboratory at Western University"], ["western-uc", "Western University, London, Ontario"]]
  },
  {
    title: "Final Year Design Project",
    place: "NUST, Military College of Engineering, Risalpur",
    when: "August 2025 to May 2026",
    who: "Supervisor: Dr. Muhammad Shahid Siddique",
    topic: "Vibration-based damage classification of a bridge using signal processing, machine learning and deep learning",
    points: [
      "Worked with vibration data from an open benchmark bridge to classify its damage states.",
      "Applied signal processing to prepare the measured signals for analysis.",
      "Developed and compared machine learning and deep learning models for damage classification.",
      "Studied how the models reach their decisions, so that the results can be explained.",
      "The journal paper from this work has been submitted."
    ],
    tags: ["Python", "MATLAB", "Vibration data", "Signal processing", "Machine learning", "Deep learning"],
    gfx: "bridge", gfxCap: "Illustration: sensors on a bridge record its vibration, and the signals are used to classify damage."
  },
  {
    title: "REYES Research Programme",
    place: "Remote Experience for Young Engineers and Scientists, University of California, Berkeley",
    when: "July to October 2025",
    who: "Supervisor: Dr. Brenda Liliana Aguiñaga Serrano",
    topic: "Applied project management in industrial and construction initiatives",
    points: [
      "Reviewed project management frameworks and where AI-based methods fit into them.",
      "Studied how these methods are used in the industrial and construction sectors.",
      "Analysed case studies on efficiency and sustainability.",
      "Completed the programme and received the certificate of participation."
    ],
    tags: ["Project management", "AI in construction", "Literature review"],
    imgs: [["reyes", "Certificate of participation, REYES, University of California, Berkeley", "cert"]]
  }
];

const PUBS = [
  {
    title: "Vibration-Based Bridge Damage Classification Using Variational Mode Decomposition and Complementary Deep Learning Architectures with Interpretability Analysis",
    role: "First author", venue: "Data-Centric Engineering (Cambridge University Press)", status: "Submitted", cls: "review"
  },
  {
    title: "Adaptive Decomposition of Nonstationary Signals Using Successive Jump and Mode Decomposition",
    role: "First author", venue: "Health Monitoring of Structural and Biological Systems XXI, SPIE Smart Structures + Nondestructive Evaluation 2027", status: "Abstract submitted", cls: "review"
  }
];

const INTERESTS = ["Structural health monitoring", "Vibration-based damage detection", "Image-based inspection and computer vision", "Signal processing and decomposition",
  "Machine learning", "Deep learning", "Explainable and reliable AI", "Modal and system identification", "Experimental testing and shake-table studies",
  "Structural analysis and dynamics", "Sensor data quality", "Bridges and buildings", "Resilient infrastructure"];

const EXPERIENCE = [
  {
    org: "Water and Power Development Authority (WAPDA)", city: "Lahore, Mangla and Tarbela", when: "July to September 2025", role: "Civil Engineering Intern, summer internship programme",
    text: "A summer internship with Pakistan's national water and power authority. It began with a rotation through the head-office departments in Lahore and ended with field visits to the Mangla and Tarbela dams.",
    points: [
      "Worked in four departments in turn: Coordination and Monitoring, the Central Contract Cell, Hydro Planning and Hydro Resource Management.",
      "Learned how a hydropower project is planned, how its contracts are prepared and managed, and how its progress is monitored.",
      "Studied dam safety during the field visits, including seepage and hydrological monitoring, spillway operation and the working of the powerhouses.",
      "Prepared a technical report on water resource management and efficiency at the end of the internship."
    ],
    tags: ["Dam safety", "Hydropower", "Contract management", "Technical reporting"],
    imgs: [["wapda-1", "The dome of WAPDA House, Lahore"], ["wapda-salman", "At the spillway of Tarbela Dam"], ["wapda-spillway", "A spillway releasing water at Tarbela Dam"], ["wapda-turbine", "Turbine shaft of a generating unit in the Tarbela powerhouse"]]
  },
  {
    org: "Defence Housing Authority (DHA)", city: "Lahore", when: "June to July 2025", role: "Civil Engineering Intern, four weeks",
    text: "A four-week internship on the construction of a mosque in IVY Green, Sector Z, Phase 8, which combined site supervision with project planning.",
    points: [
      "Studied the architectural and structural drawings of the project and checked the work on site against them.",
      "Supervised excavation, backfilling and compaction, and followed steel fixing and bar bending through to inspection.",
      "Prepared the construction schedule of the mosque in Primavera P6 and updated it to report progress.",
      "Worked with the bar bending schedule and assisted the site team with quality checks."
    ],
    tags: ["Site supervision", "Primavera P6", "Bar bending schedule", "Quality control"],
    imgs: [["dhal-1", "Column reinforcement cages ready for formwork"], ["dhal-2", "A column starter at the mosque site"], ["dhal-3", "Circular reinforcement cages"], ["dhal-4", "Column ties and lap splices"]]
  },
  {
    org: "Capstone Builders and Engineers (Pvt.) Ltd.", city: "Lahore", when: "June 2025", role: "Civil Engineering Intern, two weeks",
    text: "A two-week internship in a contractor's office, working on drawings, measurements and quantities for building projects.",
    points: [
      "Read structural and architectural drawings and drafted building plans in AutoCAD, including the layout of an indoor games complex with a multi-purpose hall, changing rooms and a reception.",
      "Took measurements on site and assisted with layout marking and levelling.",
      "Calculated concrete quantities by hand and helped to prepare the bill of quantities.",
      "Maintained daily task records for project reporting."
    ],
    tags: ["AutoCAD drafting", "Quantity take-off", "BOQ", "Layout"],
    imgs: [["cap-indoor", "Indoor games complex with a multi-purpose hall, drafted in AutoCAD"], ["capstone-1", "Layout marked on site before excavation"], ["capstone-2", "Setting out with flags and lime lines"]]
  },
  {
    org: "Defence Housing Authority (DHA)", city: "Multan", when: "July to September 2024", role: "Civil Engineering Intern, Development Branch",
    text: "An eight-week internship in the Development Branch, with work in three sectors that covered roads, water supply and a sports complex.",
    points: [
      "In Sector U, followed road patchwork from backfilling and reinforced concrete work to the laying of asphalt.",
      "In Sector V, took part in flow, loop and pressure tests on the water supply network.",
      "In Sector R, followed the formwork and concreting of the seating steps of the sports complex.",
      "Observed field density tests, drafted drawings in AutoCAD, and prepared quantities, a bill of quantities and bar bending schedules using Excel and PlanSwift."
    ],
    tags: ["Roads", "Water network testing", "Formwork", "AutoCAD", "PlanSwift"],
    imgs: [["dham-1", "Formwork for the seating steps of the sports complex"], ["dham-2", "Field density test by the sand cone method"], ["dham-3", "Asphalt patch before compaction"], ["dham-4", "Reinforcement at the base of the seating structure"]]
  },
  {
    org: "Bahria Town (Bahria Enclave)", city: "Islamabad", when: "June 2024", role: "Civil Engineering Intern, Building Department",
    text: "An internship in the Building Department and my first experience of a building site, where I followed concrete work from formwork to curing.",
    points: [
      "Assisted the site team on slabs, walls, waterproofing and staircases.",
      "Followed each stage of concrete work in order: formwork, fixing of reinforcement, pouring and curing.",
      "Observed the casting of concrete cylinders and their dispatch for strength testing.",
      "Supported masonry and plastering works and day-to-day site management."
    ],
    tags: ["Concrete works", "Formwork", "Reinforcement", "Masonry"],
    imgs: [["bahria-1", "Pumping concrete into a slab"], ["bahria-2", "Slab reinforcement before the pour"], ["bahria-3", "Staircase formwork"], ["bahria-4", "Concrete cylinders for strength testing"]]
  }
];

/* Projects shown in full, with images */
const FEATURED = [
  {
    title: "Residential house: architectural and structural model", tool: "Autodesk Revit", when: "December 2024", badge: ["Individual project", "done"],
    course: "Computer-aided civil engineering (CACE) course, fifth semester",
    text: "A two-storey family house that I modelled alone, from the first wall to the reinforcement and the schedules, and issued as a set of 16 drawing sheets.",
    points: [
      "Architectural model with ground and first floor plans, four elevations, sections, and rendered exterior and interior views.",
      "Structural model of the reinforced concrete frame: isolated footings (6 ft by 4 ft, 18 in thick), 12 in by 12 in columns and 12 in by 24 in beams.",
      "Reinforcement modelled in the beams, columns and slab, with section views and a slab reinforcement plan.",
      "Schedules taken from the model for doors, windows, foundations, columns and beams, with concrete volumes."
    ],
    tags: ["Revit architecture", "Revit structure", "Reinforcement detailing", "Schedules and quantities", "Rendering"],
    imgs: [["cace-exterior", "Rendered exterior view of the house"], ["cace-3d", "The whole plot in 3D"], ["cace-interior", "Rendered interior view of the living area"], ["cace-elev", "North and south elevations"]]
  },
  {
    title: "M5 Multan to Sukkur Motorway: project plan", tool: "Primavera P6", when: "December 2024", badge: ["Group of five", "done"],
    course: "Construction Project Management course (CE-371), fifth semester",
    text: "A full management plan for a 392 km motorway, built in Primavera P6 with four teammates and delivered as a 47-page report.",
    points: [
      "Work breakdown structure from project management to quality control, with more than 75 work packages.",
      "More than 150 activities with durations, links and costs, shown as Gantt charts and a network diagram.",
      "Organisation breakdown structure, roles and responsibilities, and a stakeholder register.",
      "Labour, equipment and material resources assigned and levelled, with critical path and earned value analysis.",
      "Plans for cost, quality, communication, procurement, monitoring and payment.",
      "3D model and typical cross-section of the motorway prepared by the group."
    ],
    tags: ["Primavera P6", "WBS and OBS", "Critical path method", "Earned value", "Resource levelling"],
    fit: true,
    imgs: [["m5-model", "3D model and cross-section of the motorway, made by our group"], ["m5-resources", "Resource histogram after levelling, 2025 to 2031"], ["m5-cpm", "Activities, bars and logic links in Primavera P6"], ["m5-wbs", "Top level of the work breakdown structure"]]
  }
];

const PROJECTS = [
  { title: "Mosque construction schedule", tool: "Primavera P6", when: "2025", badge: ["Planning", "done"],
    text: "Activity schedule for a mosque project at DHA Lahore, built during my internship and updated with site progress.", img: "dhal-5", contain: true },
  { title: "Two-storey reinforced concrete frame", tool: "ETABS, AutoCAD, Revit", when: "January to May 2025", badge: ["Structural design", "done"],
    text: "Structural analysis of a two-storey frame in ETABS, with structural drawings and reinforcement details in AutoCAD." },
  { title: "Footing quantities by hand", tool: "Hand calculation", when: "2025", badge: ["Quantities", "done"],
    text: "Concrete volumes of stepped footings worked out from the drawings, as practice for the bill of quantities.", img: "capstone-3", contain: true },
  { title: "Ten-storey building: one model through three tools", tool: "ETABS, SAFE, Revit", when: "Planned", badge: ["Next project", "plan"],
    text: "Analysis and design in ETABS, foundation and slab design in SAFE, and the structural model with drawings in Revit." }
];

const LEADERSHIP = [
  { title: "Senior Prefect", org: "Military College of Engineering, NUST", when: "2026",
    text: "The senior student appointment at the college. The photo was taken after the appointment ceremony.", img: "prefect" },
  { title: "President, ASCE Student Chapter", org: "American Society of Civil Engineers, MCE-NUST", when: "August 2024 to December 2025",
    text: "Led the chapter and organised the ASCE Bridge Design Competition 2025, where teams built and load-tested popsicle-stick bridges.", img: "bridges", cert: "asce-bridge" },
  { title: "Student Member, ASCE", org: "American Society of Civil Engineers", when: "Member since September 2024",
    text: "Elected a Student Member by the Board of Direction of the society.", cert: "asce-member", certLabel: "View membership certificate" },
  { title: "President, Research and Innovation Club", org: "MCE-NUST", when: "September 2024 to May 2026",
    text: "Organised research workshops and helped students find resources and direction for their own projects.", cert: "ric" },
  { title: "Flood response volunteer", org: "Alkhidmat Foundation Pakistan", when: "2025",
    text: "Digital volunteering during the Pakistan floods of 2025.", cert: "flood" }
];

const SERVICE = [
  {
    title: "Blood donation camps with the Fatimid Foundation", when: "March 2023 to May 2026", role: "Organiser and volunteer",
    text: "For three years I helped organise blood donation camps at the college with the Fatimid Foundation, which provides blood to patients with thalassemia and other blood disorders.",
    points: [
      "Volunteered at blood donation drives for three years.",
      "Assisted with donor coordination, registration and event logistics.",
      "Organiser of the Blood Donation Camp 2026 at CMH Risalpur, held with the Fatimid Foundation, Peshawar."
    ],
    tags: ["Community service", "Event organisation", "Team coordination"], cert: "fatimid", certLabel: "View certificate of appreciation",
    imgs: [["fatimid-team", "With the Fatimid Foundation team at the Blood Donation Camp 2026"], ["fatimid-camp", "Donors during the camp"]]
  }
];

const AWARDS = [
  ["Semester Merit Cash Award", "Awarded in every semester of the degree, 2022 to 2026"],
  ["Prime Minister's Laptop Award", "For academic merit, February 2023"],
  ["CGPA 3.91 / 4.00", "Bachelor of Civil Engineering, NUST"],
  ["1044 / 1100", "Intermediate (Pre-Engineering), Government College University, Lahore"]
];

const CERTS = [
  ["pec-card", "Registered Engineer card", "Pakistan Engineering Council · December 2026", "Licences"],
  ["mitacs", "Mitacs Globalink Research Internship", "Mitacs, Canada · 2026", "Research"],
  ["reyes", "REYES research programme", "University of California, Berkeley · October 2025", "Research"],
  ["asce-member", "Student Member, ASCE", "American Society of Civil Engineers · September 2024", "Memberships"],
  ["asce-card", "ASCE membership card", "Member since 2024", "Memberships"],
  ["matlab-onramp", "MATLAB Onramp", "MathWorks · September 2025", "Courses"],
  ["kaggle", "Intro to Programming", "Kaggle · July 2026", "Courses"],
  ["revit", "Revit Architecture: Basic to Advanced", "Eduonix · August 2024", "Courses"],
  ["autocad", "AutoCAD 2023 MasterClass", "Udemy · June 2024", "Courses"],
  ["planswift", "PlanSwift Software for Beginners", "MindLuster · June 2025", "Courses"],
  ["pm101", "Project Management 101", "Simplilearn · August 2024", "Courses"],
  ["leadership", "Management Leadership (BUS401)", "Saylor Academy · August 2024", "Courses"],
  ["wapda", "Internship certificate", "WAPDA · 2025", "Internships"],
  ["dha-lahore", "Internship certificate", "DHA Lahore · 2025", "Internships"],
  ["capstone", "Internship letter", "Capstone Builders and Engineers · June 2025", "Internships"],
  ["dha-multan", "Internship certificate", "DHA Multan · 2024", "Internships"],
  ["bahria", "Internship letter", "Bahria Town, Bahria Enclave · June 2024", "Internships"],
  ["tsp", "Tunnel Seismic Prediction Technology", "Pakistan Tunneling and Trenchless Society · October 2025", "Workshops"],
  ["transport", "Innovation in Transportation Modeling and Mobility Research", "National Institute of Transportation, NUST · December 2025", "Workshops"],
  ["asce-bridge", "ASCE Bridge Design Competition 2025, organiser", "ASCE MCE Student Chapter", "Leadership"],
  ["ric", "Certificate of appreciation, Research and Innovation Club", "MCE-NUST", "Leadership"],
  ["fatimid", "Certificate of appreciation", "Fatimid Foundation", "Service"],
  ["flood", "Flood Response Heroes", "Alkhidmat Foundation Pakistan · 2025", "Service"]
];

const GALLERY = [
  ["gcu-tower", "The clock tower of Government College University, Lahore"],
  ["toronto-aerial", "Toronto from above"],
  ["mce-gate", "Military College of Engineering, Risalpur"],
  ["niagara-bridge", "The arch bridge at Niagara Falls, on the border of Canada and the United States"],
  ["wapda-salman", "At the spillway of Tarbela Dam"],
  ["western-uc", "University College, Western University"],
  ["grad-toss", "Graduation day at the Military College of Engineering"],
  ["western-campus", "Western University, London, Ontario"],
  ["wapda-spillway", "A spillway in operation, Tarbela Dam"],
  ["niagara-falls", "Niagara Falls lit at night"],
  ["wapda-powerhouse", "Mangla Dam and its powerhouse"],
  ["salman-toronto", "Nathan Phillips Square, Toronto"],
  ["wapda-house", "WAPDA House, Lahore"],
  ["bridge-night", "The arch bridge over the Niagara River at night"],
  ["wapda-dam", "Tarbela Dam from the hills"],
  ["cn-tower", "The CN Tower from the railway platform, Toronto"],
  ["bridges", "Popsicle-stick bridges at the ASCE Bridge Design Competition"],
  ["london-river", "Autumn on the river, London, Ontario"],
  ["wapda-gates", "Gate structure at Mangla Dam"],
  ["toronto-night", "The Toronto skyline across the water"],
  ["wapda-1", "The dome of WAPDA House, Lahore"],
  ["waffle-slab", "A concrete waffle slab ceiling, Ontario"],
  ["dhal-1", "Column reinforcement on site, DHA Lahore"],
  ["toronto-sunset", "Sunset over the lake shore"],
  ["wapda-turbine", "Inside the powerhouse at Tarbela"],
  ["autumn", "Autumn colours in Ontario"],
  ["towers", "Glass towers, downtown Toronto"],
  ["toronto-sign", "Toronto City Hall at night"]
];

/* width divided by height of every picture, used to lay photos out in even rows without cropping (made by a script) */
const RATIO = {"autumn": 0.562, "bahria-1": 1.333, "bahria-2": 0.75, "bahria-3": 0.75, "bahria-4": 0.75, "bridge-night": 0.562, "bridges": 1.333, "cace-3d": 2.086, "cace-elev": 1.333, "cace-exterior": 2.83, "cace-interior": 1.976, "cap-indoor": 1.9, "capstone-1": 1.333, "capstone-2": 1.333, "capstone-3": 0.75, "cn-tower": 0.562, "dhal-1": 1.333, "dhal-2": 0.75, "dhal-3": 1.333, "dhal-4": 0.75, "dhal-5": 1.414, "dham-1": 1.333, "dham-2": 0.762, "dham-3": 0.762, "dham-4": 1.333, "fatimid-camp": 1.778, "fatimid-team": 1.727, "gcu-salman": 0.75, "gcu-tower": 0.781, "grad-degree": 1.501, "grad-portrait": 0.667, "grad-toss": 1.5, "london-river": 0.562, "m5-cpm": 2.105, "m5-model": 1.444, "m5-resources": 1.6, "m5-wbs": 1.333, "mce-gate": 1.581, "mitacs-lab": 1.778, "niagara-bridge": 1.778, "niagara-falls": 0.76, "prefect": 2.083, "profile": 0.823, "salman-toronto": 1.333, "toronto-aerial": 1.778, "toronto-night": 0.8, "toronto-sign": 0.8, "toronto-sunset": 0.562, "towers": 0.562, "waffle-slab": 0.562, "wapda-1": 1.51, "wapda-dam": 0.75, "wapda-gates": 0.75, "wapda-house": 0.75, "wapda-powerhouse": 0.75, "wapda-salman": 1.333, "wapda-spillway": 1.333, "wapda-turbine": 0.75, "western-campus": 0.75, "western-uc": 0.562, "asce-bridge": 1.47, "asce-card": 2.583, "asce-member": 1.313, "autocad": 1.381, "bahria": 0.698, "capstone": 0.702, "dha-lahore": 1.399, "dha-multan": 1.288, "fatimid": 1.305, "flood": 0.78, "kaggle": 1.671, "leadership": 1.292, "matlab-onramp": 1.567, "mitacs": 1.28, "pec-card": 1.663, "planswift": 1.408, "pm101": 1.434, "revit": 1.415, "reyes": 1.335, "ric": 1.445, "transport": 1.453, "tsp": 1.548, "wapda": 1.406};
