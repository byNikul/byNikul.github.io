// ================================
// 🎨 DOMAIN COLOR SYSTEM
// ================================
const DOMAINS = {
  hardware: { label: "DESIGN & PROTOTYPING", color: "#22c55e" },
  systems: { label: "ANALYSIS, CONTROLS & SIMULATION", color: "#ff8000" },
  robotics: { label: "ROBOTICS, MECHATRONICS & HARDWARE", color: "#a855f7" },
  product: { label: "PROGRAMMING & AI / ML", color: "#facc15" },
  manufacturing: { label: "MANUFACTURING & CONTINUOUS IMPROVEMENT", color: "#f43f5e" },
  experimental: { label: "EXPERIMENTATION & RESEARCH", color: "#38bdf8" },
  leadership: { label: "LEADERSHIP & INITIATIVE", color: "#9ca3af" }
};

// ================================
// 🏷️ TAG REGISTRY
// ================================
const TAGS = {
  // ---- Design & Prototyping ----
  cad: { label: "CAD", domain: "hardware" },
  solidworks: { label: "SOLIDWORKS", domain: "hardware" },
  onshape: { label: "ONSHAPE", domain: "hardware" },
  autocad: { label: "AUTOCAD", domain: "hardware" },
  gdt: { label: "GD&T (ASME Y14.5)", domain: "hardware" },
  dfma: { label: "DFMA", domain: "hardware" },
  tolerance: { label: "TOLERANCE STACK-UP", domain: "hardware" },
  drawings: { label: "TECHNICAL DRAWINGS", domain: "hardware" },
  prototyping: { label: "RAPID PROTOTYPING", domain: "hardware" },
  printing3d: { label: "FDM 3D PRINTING", domain: "hardware" },
  fixtures: { label: "FIXTURE DESIGN", domain: "hardware" },

  // ---- Analysis, Controls & Simulation ----
  fea: { label: "FEA", domain: "systems" },
  ansys: { label: "ANSYS", domain: "systems" },
  stress: { label: "STRESS & STRAIN ANALYSIS", domain: "systems" },
  matlab: { label: "MATLAB", domain: "systems" },
  simulink: { label: "SIMULINK", domain: "systems" },
  statespace: { label: "STATE-SPACE MODELING", domain: "systems" },
  digitaltwin: { label: "DIGITAL TWIN", domain: "systems" },
  orbital: { label: "ORBITAL MECHANICS", domain: "systems" },
  quaternion: { label: "QUATERNION DYNAMICS", domain: "systems" },
  adcs: { label: "CLOSED-LOOP ADCS", domain: "systems" },
  ekf: { label: "EXTENDED KALMAN FILTER", domain: "systems" },
  pdcontrol: { label: "PD CONTROL", domain: "systems" },
  multiagent: { label: "MULTI-AGENT CONTROL", domain: "systems" },
  gazebo: { label: "GAZEBO", domain: "systems" },
  hil: { label: "HIL SIMULATION", domain: "systems" },

  // ---- Robotics, Mechatronics & Hardware ----
  mechatronics: { label: "MECHATRONICS", domain: "robotics" },
  electromech: { label: "ELECTROMECHANICAL SYSTEMS", domain: "robotics" },
  ros: { label: "ROS", domain: "robotics" },
  arduino: { label: "ARDUINO", domain: "robotics" },
  plc: { label: "PLC", domain: "robotics" },
  pneumatics: { label: "PNEUMATICS", domain: "robotics" },
  sensors: { label: "SENSOR INTEGRATION", domain: "robotics" },
  actuators: { label: "ACTUATORS & MOTORS", domain: "robotics" },
  testing: { label: "SYSTEM TESTING", domain: "robotics" },

  // ---- Programming & AI / ML ----
  python: { label: "PYTHON", domain: "product" },
  ml: { label: "DEEP LEARNING", domain: "product" },
  pytorch: { label: "PYTORCH", domain: "product" },
  tensorflow: { label: "TENSORFLOW", domain: "product" },
  vscode: { label: "VS CODE", domain: "product" },
  git: { label: "GIT", domain: "product" },
  github: { label: "GITHUB", domain: "product" },
  kaggle: { label: "KAGGLE", domain: "product" },
  web: { label: "WEB DEVELOPMENT", domain: "product" },

  // ---- Manufacturing, Continuous Improvement & Operations ----
  leansixsigma: { label: "LEAN SIX SIGMA", domain: "manufacturing" },
  dmaic: { label: "DMAIC", domain: "manufacturing" },
  kaizen: { label: "KAIZEN", domain: "manufacturing" },
  rca: { label: "ROOT CAUSE ANALYSIS", domain: "manufacturing" },
  capa: { label: "CAPA", domain: "manufacturing" },
  fives: { label: "5S", domain: "manufacturing" },
  pokayoke: { label: "POKA-YOKE", domain: "manufacturing" },
  vsm: { label: "VALUE STREAM MAPPING", domain: "manufacturing" },
  sops: { label: "SOPs & WORK INSTRUCTIONS", domain: "manufacturing" },
  kpi: { label: "KPI TRACKING", domain: "manufacturing" },
  safety: { label: "OSHA & LOTO", domain: "manufacturing" },

  // ---- Experimentation & Research ----
  research: { label: "RESEARCH", domain: "experimental" },
  data: { label: "DATA ANALYSIS", domain: "experimental" },
  hackathon: { label: "HACKATHON", domain: "experimental" }
};

// ============================================================================================
// 🚀 PROJECT DATA
// fields:
//   - status   : "highlighted" (main featured grid) | "archived" ("Other Projects" section)
//   - progress : "in-progress" (labels tile with yellow ribbon) | "complete"
// ============================================================================================
const projects = [
  {
    id: "jeopardy-clashroyale",
    title: "Jeopardy × Clash Royale",
    subtitle: "MATLAB-Based Game System Architecture",
    status: "archived",
    progress: "complete",
    years: [2025],
    tags: ["matlab", "simulink"],
    thumbnail: "assets/projects/jeopardy-clashroyale/thumbnail.webp",

    summary:
      "A five-window Jeopardy game built in MATLAB App Designer and Simulink, with an Excel-driven question bank, timed difficulty levels, and turn-based multiplayer.",

    detailHTML: `<h2>Overview</h2>
<p>
A semester-long team project to build a complete, playable Jeopardy-style game in MATLAB, themed around Clash Royale. I helped design both the user interface and the backend game engine.
</p>

<h3>At a Glance</h3>
<ul>
  <li><strong>5 connected windows:</strong> Main Menu, Single Player, Multiplayer, Instructions, and End Screen</li>
  <li><strong>Data-driven content:</strong> questions, answers, hints, and point values load from Excel at runtime, so the game can be updated without touching code</li>
  <li><strong>Full game logic:</strong> answer checking, scoring, difficulty-based timers, randomized Double Jeopardy, and turn-based multiplayer</li>
</ul>

<h3>What I Did</h3>
<ul>
  <li>Structured navigation between windows with event-driven callbacks and shared game state.</li>
  <li>Wrote custom functions for question selection, answer validation, scoring, and timers.</li>
  <li>Built the pipeline that reads and parses the Excel question bank at runtime.</li>
  <li>Debugged a large set of interconnected callbacks across multiple windows.</li>
</ul>

<h3>What I Learned</h3>
<p>
How to organize a larger piece of software so it stays maintainable: separating content from code, keeping state consistent across windows, and debugging systems where one callback triggers many others.
</p>

<h3>Tools</h3>
<ul>
  <li>MATLAB App Designer, Simulink, Excel data integration</li>
</ul>`,

    media: [
      { type: "image", src: "assets/projects/jeopardy-clashroyale/jeopardy-clashroyale.png", label: "Screenshot of the Game Main Menu" },
      { type: "video", src: "assets/projects/jeopardy-clashroyale/jeopardy-clashroyale.mp4", label: "Screen Recording of the Game in Action" }
    ],

    attachments: [
      { label: "Project Files (.zip)", src: "assets/projects/jeopardy-clashroyale/jeopardy-clashroyale.zip" }
    ]
  },

  {
    id: "gravityspy-ml",
    title: "GravitySPY ML Framework",
    subtitle: "Multi-View Deep Learning for Gravitational Wave Glitch Classification",
    status: "highlighted",
    progress: "complete",
    years: [2024],
    tags: ["python", "ml", "tensorflow", "data", "research", "kaggle"],
    thumbnail: "assets/projects/gravityspy-ml/thumbnail.webp",

    summary:
      "Designed and benchmarked three multi-view CNN architectures to classify noise glitches in LIGO gravitational wave data, reaching 95.85% validation accuracy across 22 classes.",

    detailHTML: `<h2>Overview</h2>
<p>
Gravitational wave detectors like LIGO are so sensitive that non-astrophysical noise bursts ("glitches") can hide or mimic real signals. This research project developed deep learning models that classify these glitches from LIGO's O3 observing run, using four time-window views of each event to improve accuracy.
</p>

<h3>At a Glance</h3>
<ul>
  <li><strong>95.85%</strong> validation accuracy (Early Fusion), the best of three architectures</li>
  <li><strong>22,000+</strong> samples across <strong>22</strong> glitch classes</li>
  <li><strong>4 views per sample</strong> (0.5 s, 1.0 s, 2.0 s, 4.0 s spectrograms)</li>
  <li><strong>3 fusion strategies</strong> designed and compared head-to-head</li>
</ul>

<h3>What I Did</h3>
<ul>
  <li>Helped design and implement a four-input deep learning framework in TensorFlow/Keras.</li>
  <li>Restructured the dataset and built the multi-view data pipeline.</li>
  <li>Engineered custom NumPy-based data generators that assemble inputs on the fly during training, working around RAM limits that prevented loading the full dataset.</li>
  <li>Developed and benchmarked three architectures:
    <ul>
      <li><strong>Early Fusion</strong> (95.85%): four 224×224 views combined into one 448×448 image before feature extraction.</li>
      <li><strong>Late Fusion</strong> (95.76%): four independent CNNs with predictions combined by a custom fusion class.</li>
      <li><strong>Intermediate Fusion</strong> (94.40%): per-view feature extraction merged through custom attention layers and Inception-Residual blocks.</li>
    </ul>
  </li>
  <li>Evaluated models with confusion matrices and classification reports, using checkpointing and validation monitoring during training.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
  <li><strong>More complexity did not mean more accuracy.</strong> The most sophisticated model (Intermediate Fusion) scored lowest, while the simplest approach scored highest.</li>
  <li><strong>Engineering constraints shape ML work.</strong> Memory limits forced a custom data-loading design, which was as important to the project as the model architecture.</li>
</ul>

<h3>Tools</h3>
<ul>
  <li>Python, TensorFlow/Keras, NumPy, Kaggle</li>
  <li>Multi-view CNNs, attention layers, Inception-Residual blocks, Adam optimizer, categorical cross-entropy</li>
</ul>`,

    media: [
      { type: "pdf", src: "assets/projects/gravityspy-ml/gravityspy-ml.pdf", label: "Research Paper" },
      { type: "image", src: "assets/projects/gravityspy-ml/gravityspy-ml1.png", label: "Data Distribution" },
      { type: "image", src: "assets/projects/gravityspy-ml/gravityspy-ml2.png", label: "Data Distribution Visualization" },
      { type: "image", src: "assets/projects/gravityspy-ml/gravityspy-ml3.webp", label: "Data Categorization" },
      { type: "image", src: "assets/projects/gravityspy-ml/gravityspy-ml4.jpg", label: "Different Views of the Same Data Sample" },
      { type: "image", src: "assets/projects/gravityspy-ml/gravityspy-ml5.jpg", label: "Early Fusion Model Architecture" },
      { type: "image", src: "assets/projects/gravityspy-ml/gravityspy-ml6.jpg", label: "Intermediate Fusion Model Architecture" },
      { type: "image", src: "assets/projects/gravityspy-ml/gravityspy-ml7.jpg", label: "Late Fusion Model Architecture" }
    ],

    attachments: [
      { label: "Kaggle Profile [Code, Trained Models, and Dataset] (Webpage)", src: "https://www.kaggle.com/n1kulx0" }
    ]
  },

  {
    id: "portfolio-website",
    title: "Portfolio Website",
    subtitle: "YOU'RE ON IT RIGHT NOW! GO EXPLORE IT AND SEE THE CODE ON GITHUB!!",
    status: "archived",
    progress: "complete",
    years: [2025, 2026],
    tags: ["web", "github", "git", "vscode"],
    thumbnail: "assets/projects/portfolio-website/thumbnail.webp",

    summary:
      "This site: a personal portfolio built from scratch in plain HTML, CSS, and JavaScript, with a data-driven project system and GitHub Pages deployment.",

    detailHTML: `<h2>Overview</h2>
<p>
A personal portfolio built from scratch to document my engineering work. I had no prior web development experience when I started; the goal was a fast, lightweight site that I fully control instead of a template or website builder.
</p>

<h3>At a Glance</h3>
<ul>
  <li><strong>No frameworks:</strong> plain HTML, CSS, and JavaScript</li>
  <li><strong>Data-driven:</strong> every project page is generated from one structured data file, so adding a project means adding an entry, not writing a new page</li>
  <li><strong>Rich media:</strong> embedded videos, PDFs, images, and interactive 3D CAD models</li>
  <li><strong>Live deployment</strong> through GitHub Pages with Git version control</li>
</ul>

<h3>What I Did</h3>
<ul>
  <li>Designed the site layout, styling system, and project rendering logic.</li>
  <li>Built a tag and color system that groups skills by domain across all projects.</li>
  <li>Learned and debugged layout, rendering, styling, and deployment issues by working through documentation and iterating, using AI tools as a learning aid along the way.</li>
  <li>Set up Git and GitHub for the first time for version control and hosting.</li>
</ul>

<h3>What I Learned</h3>
<p>
How to pick up an unfamiliar technology stack quickly, structure content so it scales, and ship a working product that I keep improving. Suggestions and feedback are always welcome by email.
</p>`,

    media: [
      { type: "website", src: "https://bynikul.github.io", label: "Portfolio Website" }
    ],

    attachments: [
      { label: "GitHub Repository", src: "https://github.com/byNikul/byNikul.github.io" }
    ]
  },

  {
    id: "solidworks-model-mania",
    title: "Parametric CAD Challenges",
    subtitle: "SOLIDWORKS Model Mania® Speed-Modeling Challenges (2000–2010)",
    status: "archived",
    progress: "complete",
    years: [2025, 2026],
    tags: ["solidworks", "drawings", "fea"],
    thumbnail: "assets/projects/solidworks-model-mania/thumbnail.webp",

    summary:
      "Rebuilt 11 past SOLIDWORKS Model Mania® competition parts from technical drawings, with design changes and SimulationXpress stress studies, focusing on speed, accuracy, and robust design intent.",

    detailHTML: `<h2>Overview</h2>
<p>
SOLIDWORKS Model Mania® is a timed competition that mirrors real engineering work: model a part from a 2D drawing, then make engineering changes without the model breaking. I worked through past challenges from 2000 to 2010 to build speed and to practice building models that hold up under revision. More models will be added.
</p>

<h3>At a Glance</h3>
<ul>
  <li><strong>11 competition parts</strong> modeled from drawings, viewable as interactive 3D models below</li>
  <li><strong>3 stress studies</strong> in SOLIDWORKS SimulationXpress (2008, 2009, 2010 challenges)</li>
  <li>Phase 2 design changes applied without rebuild failures</li>
</ul>

<h3>What I Did</h3>
<ul>
  <li>Read and interpreted the competition drawings, then built fully defined sketches and features to match every dimension.</li>
  <li>Planned feature order and reference geometry so that later dimension changes would not break the model.</li>
  <li>Rebuilt several parts more than once to make the feature tree cleaner, faster to rebuild, and easier to modify.</li>
  <li>Ran static stress studies on the challenges that included a simulation phase.</li>
</ul>

<h3>What I Learned</h3>
<p>
The difference between drawing geometry and designing a model. A part that rebuilds cleanly after a design change takes planning: which features depend on which, what is referenced to what, and what an engineer is likely to change next.
</p>

<h3>Tools</h3>
<ul>
  <li>SOLIDWORKS (part modeling, configurations, SimulationXpress), engineering drawing interpretation</li>
</ul>`,

    media: [
      { type: "sketchfab", src: "https://sketchfab.com/models/f37feab56b7545d6936064cdd8c11b58/embed", label: "Model Mania Challenge Year 2000 Phase 2" },
      { type: "sketchfab", src: "https://sketchfab.com/models/bd5c6a26b017411083a42fcb77556969/embed", label: "Model Mania Challenge Year 2001 Phase 2" },
      { type: "sketchfab", src: "https://sketchfab.com/models/5d4b0e20e80f429c9d4c5a85a70088f4/embed", label: "Model Mania Challenge Year 2002 Phase 1" },
      { type: "sketchfab", src: "https://sketchfab.com/models/24d459a510f640cea27b65921498faaf/embed", label: "Model Mania Challenge Year 2003 Phase 2" },
      { type: "sketchfab", src: "https://sketchfab.com/models/a61d88c7bafe470ea3129179c2770b86/embed", label: "Model Mania Challenge Year 2004 Phase 2" },
      { type: "sketchfab", src: "https://sketchfab.com/models/2648ce4a717448b0bca068dee78653a1/embed", label: "Model Mania Challenge Year 2005 Phase 2" },
      { type: "sketchfab", src: "https://sketchfab.com/models/04a08f17703345e6904d5b77e266ef70/embed", label: "Model Mania Challenge Year 2006 Phase 2" },
      { type: "sketchfab", src: "https://sketchfab.com/models/4e5e083e4d6942f98b80b5460f8055d1/embed", label: "Model Mania Challenge Year 2007 Phase 2" },
      { type: "sketchfab", src: "https://sketchfab.com/models/6eb9548f6f4943f8afefe9ad79b90085/embed", label: "Model Mania Challenge Year 2008 Phase 2" },
      { type: "pdf", src: "assets/projects/solidworks-model-mania/solidworks-model-mania1.pdf", label: "SOLIDWORKS SimulationXpress Study 2008 Phase 2" },
      { type: "sketchfab", src: "https://sketchfab.com/models/af23c09f140449389042c7e066e2214c/embed", label: "Model Mania Challenge Year 2009 Phase 1" },
      { type: "pdf", src: "assets/projects/solidworks-model-mania/solidworks-model-mania2.pdf", label: "SOLIDWORKS SimulationXpress Study 2009 Phase 2" },
      { type: "sketchfab", src: "https://sketchfab.com/models/67c1a5534ad14803b2af969f999e05ee/embed", label: "Model Mania Challenge Year 2010 Phase 2" },
      { type: "pdf", src: "assets/projects/solidworks-model-mania/solidworks-model-mania3.pdf", label: "SOLIDWORKS SimulationXpress Study 2010 Phase 2" }
    ],

    attachments: [
      { label: "SOLIDWORKS Project Files (.zip) [Coming Soon]", src: "assets/projects/solidworks-model-mania/solidworks-model-mania.zip" }
    ]
  },

  {
    id: "home-me",
    title: "HomeMe: A Smart Relocation Assistant",
    subtitle: "48-Hour Hackathon: Enclosure Design for a Portable GPS Device",
    status: "highlighted",
    progress: "complete",
    years: [2025],
    tags: ["solidworks", "printing3d", "prototyping", "dfma", "hackathon"],
    thumbnail: "assets/projects/home-me/thumbnail.webp",

    summary:
      "Designed and 3D printed the enclosure for a portable GPS relocation assistant in 48 hours, packaging a Raspberry Pi, Arduino GPS module, and touchscreen into a print-safe PLA/TPU housing.",

    detailHTML: `<h2>Overview</h2>
<p>
HomeMe was built at the STEM Connect Hackathon (Fall 2025): a portable device that uses GPS to show new residents nearby community events and utility providers. The team built the hardware, backend, and touchscreen interface; <strong>my role was the mechanical design and fabrication of the enclosure</strong>.
</p>

<h3>At a Glance</h3>
<ul>
  <li><strong>48 hours</strong> from concept to a printed, assembled enclosure</li>
  <li>Housed a <strong>Raspberry Pi, Arduino with GPS shield, wiring, and a touchscreen</strong></li>
  <li><strong>Two materials:</strong> rigid PLA for structure, flexible TPU for the screen retainer</li>
  <li>Printed without failures on limited material with no spare parts</li>
</ul>

<h3>What I Did</h3>
<ul>
  <li>Designed a modular enclosure in SOLIDWORKS built around reliable printing: flat surfaces for bed adhesion, no steep overhangs, and minimal supports.</li>
  <li>Planned internal clearances for wiring, mounting points, and ventilation, keeping assembly fast.</li>
  <li>Chose materials by function: PLA where stiffness mattered, TPU where the part needed to flex to hold the screen securely.</li>
  <li>Added engraved branding (the team's panda mascot and the SASE logo) without adding print risk.</li>
</ul>

<h3>What I Learned</h3>
<p>
Under a hard deadline with no second chances, design for manufacturing comes first. Every geometry choice was judged by whether it would print correctly the first time, which is the same trade-off engineers make when designing for any production process.
</p>

<h3>Tools</h3>
<ul>
  <li>SOLIDWORKS, FDM 3D printing (PLA, TPU), design for additive manufacturing</li>
</ul>`,

    media: [
      { type: "model", src: "assets/projects/home-me/home-me.glb", poster: "assets/projects/home-me/home-me-model-poster.webp", size: "0.5 MB", label: "Interactive 3D Model" },
      { type: "image", src: "assets/projects/home-me/home-me1.jpg", label: "Hackathon Presentation" },
      { type: "image", src: "assets/projects/home-me/home-me2.png", label: "CAD Snapshot" },
      { type: "image", src: "assets/projects/home-me/home-me3.png", label: "AI-Polished Render of the Final Product" }
    ],

    attachments: [
      { label: "CAD Files (.zip)", src: "assets/projects/home-me/home-me.zip" },
      { label: "Hackathon Submission Page (Webpage)", src: "https://devpost.com/software/home-me-76dsv8" }
    ]
  },

  {
    id: "cubesat-digital-twin",
    title: "CubeSat Digital Twin",
    subtitle: "From SOLIDWORKS CAD to Closed-Loop Attitude Control and 3D Telemetry",
    status: "highlighted",
    progress: "in-progress",
    years: [2026],
    tags: ["matlab", "arduino", "adcs", "ekf", "solidworks", "digitaltwin", "quaternion", "pdcontrol", "actuators"],
    thumbnail: "assets/projects/cubesat-digital-twin/thumbnail.webp",

    summary:
      "A simulated 3U CubeSat that turns to a commanded attitude and holds it. The controller also runs in C++ on an Arduino Uno, where a 45° slew matched the MATLAB run to within a millionth of a degree.",

    detailHTML: `<h2>Overview</h2>
<p><strong>Active development.</strong> The spacecraft is simulated. The attitude controller has been tested on a real Arduino Uno.</p>
<p>
A digital twin lets engineers test a spacecraft in simulation before building it. This project models how a 3U CubeSat rotates: the CAD model supplies the mass and inertia, a physics model applies the torques the satellite would feel in low Earth orbit, and a control loop turns the satellite to a commanded attitude and holds it there.
</p>

<h3>At a Glance</h3>
<ul>
  <li><strong>Controller on real hardware:</strong> C++ on an Arduino Uno, within 0.000001° of the MATLAB controller over a 45° slew</li>
  <li><strong>120° slew from rest</strong>, settling to within 1° in about 24 seconds</li>
  <li><strong>About 0.5° pointing error</strong> at the end of the 150-second test</li>
  <li><strong>13.8° peak error</strong> under a constant 10⁻⁴ N·m push on each axis, which is the main weakness to fix next</li>
  <li><strong>Mass properties from CAD:</strong> 2.45 kg and the full inertia tensor, exported from SOLIDWORKS</li>
  <li><strong>20 Hz control loop</strong> with sensor noise, wheel torque limits, and wheel speed limits</li>
</ul>

<h3>What's Built So Far</h3>
<ol>
  <li>
    <strong>Hardware (CAD):</strong>
    Modeled the complete satellite in SOLIDWORKS: structural chassis, avionics stack, solar arrays, payload enclosure, and ADCS module. Material assignments (Al 6061-T6, FR-4) give a real mass distribution instead of an idealized box.
  </li>
  <li>
    <strong>Physics model:</strong>
    Rigid-body rotation using Euler's equations and quaternion kinematics, including the momentum stored in the wheels. Disturbances are gravity-gradient torque and aerodynamic drag at a fixed 400 km altitude, with a simplified model of Earth's magnetic field.
  </li>
  <li>
    <strong>State estimation:</strong>
    A 7-state Extended Kalman Filter combines noisy star tracker and gyroscope readings to estimate attitude and rotation rate.
  </li>
  <li>
    <strong>Control:</strong>
    A quaternion PD controller computes the torque, and three reaction wheels apply it. Magnetorquers work against the momentum that builds up in the wheels.
  </li>
  <li>
    <strong>3D visualization:</strong>
    The simulated attitude drives the CAD model in MATLAB's satellite viewer. The orbit in the animation is only for display; the physics model covers rotation, not orbital motion.
  </li>
</ol>

<h3>Processor-in-the-Loop Test: Controller on an Arduino Uno</h3>
<p>
The spacecraft, sensor noise, and Kalman filter run in MATLAB on a PC. At every control step, the PC sends the attitude and rotation rate to the Uno over USB, and the Uno sends back the wheel torques.
</p>
<ul>
  <li><strong>Serial link:</strong> 1,000 packets sent with none lost, and a deliberately damaged packet was rejected.</li>
  <li><strong>Controller check:</strong> all 503 input cases matched MATLAB, with a worst torque difference of 1.0 × 10⁻⁹ N·m.</li>
  <li><strong>Closed-loop 45° slew:</strong> the worst error was 0.147° over the last 10 seconds, against a 0.5° requirement.</li>
  <li><strong>Timing:</strong> the median round trip was 15.4 ms and the worst was 39.6 ms. All 1,200 steps stayed under the 50 ms limit.</li>
  <li><strong>Not met yet:</strong> it settled in 21.9 seconds, against a 15-second requirement.</li>
</ul>
<p>
This is processor-in-the-loop, not full hardware-in-the-loop: the simulation waits for each reply, and data travels over USB instead of real sensor or actuator signals.
</p>

<h3>Simulation Test 1: Slew, Disturbance, and Recovery (150 s)</h3>
<ul>
  <li><strong>Slew (0–30 s):</strong> starting at rest, the satellite makes a single 120° rotation to its first target.</li>
  <li><strong>Disturbance (30–60 s):</strong> a constant 10⁻⁴ N·m torque pushes on all three axes. The controller stops the drift, but holds 13.8° off target while the push lasts.</li>
  <li><strong>Recovery (60–150 s):</strong> the push ends and the target changes. The satellite settles to within 1° in about 43 seconds and holds to about 0.5°.</li>
</ul>
<p>
The media panel shows the pointing error, along with attitude, body rates, and wheel speeds from the MATLAB run.
</p>

<h3>What Changed in the Controller</h3>
<p>
An earlier version left about 7° of error at the end of this test. Two mistakes caused it, and both are now fixed:
</p>
<ul>
  <li><strong>Wrong reference frame:</strong> the attitude error was computed in the inertial frame, while the gyro rates and wheel torques are in the body frame. The two nearly agree at small angles, so the problem only showed up in large slews.</li>
  <li><strong>Reversed momentum dumping:</strong> the magnetorquer command had its cross product backwards, so it added wheel momentum instead of removing it.</li>
</ul>

<h3>Known Limitations</h3>
<ul>
  <li><strong>No integral action:</strong> a PD controller cannot remove the steady error from a constant push.</li>
  <li><strong>Slower than the goal:</strong> my requirement is to settle in 15 seconds, but single slews from rest take 21 to 27 seconds to stay within 0.5°, and recovery after the push takes longer.</li>
  <li><strong>Gyro bias is not estimated</strong> by the filter.</li>
  <li><strong>Simplified environment:</strong> no orbit propagation, and an approximate magnetic field instead of the IGRF model.</li>
</ul>

<h3>Next Steps</h3>
<ul>
  <li><strong>Tougher hardware tests:</strong> add delays and sensor faults, then move to a simulation that runs in real time.</li>
  <li><strong>Faster settling:</strong> retune the controller to meet the 15-second requirement.</li>
  <li><strong>Better disturbance rejection:</strong> add integral action or a disturbance estimate, and estimate gyro bias in the filter.</li>
  <li><strong>More missions:</strong> sun tracking, ground-station tracking, and magnetic detumbling.</li>
  <li><strong>Structural FEA:</strong> launch loads, random vibration, and modal analysis.</li>
</ul>

<h3>Tools</h3>
<ul>
  <li>SOLIDWORKS (CAD, mass properties), MATLAB, Satellite Scenario Viewer, C++ on Arduino Uno</li>
  <li>The MATLAB and Arduino code was developed with substantial AI assistance, including the two controller fixes above.</li>
</ul>`,

    media: [
      { type: "model", src: "assets/projects/cubesat-digital-twin/cubesat-exterior.glb", poster: "assets/projects/cubesat-digital-twin/cubesat-exterior-poster.webp", size: "0.5 MB", label: "3D CAD Model: Completed 3U Assembly (Colors Added for Clarity)" },
      { type: "image", src: "assets/projects/cubesat-digital-twin/pil-slew-45deg.png", label: "Arduino Uno Test: 45° Slew Compared With MATLAB" },
      { type: "image", src: "assets/projects/cubesat-digital-twin/pointing-error.png", label: "Simulation Test 1: Pointing Error (Python Re-Run of the MATLAB Model)" },
      { type: "image", src: "assets/projects/cubesat-digital-twin/mission-telemetry.png", label: "Simulation Test 1: Attitude, Body Rates & Wheel Speeds (MATLAB)" },
      { type: "model", src: "assets/projects/cubesat-digital-twin/cubesat-interior.glb", poster: "assets/projects/cubesat-digital-twin/cubesat-interior-poster.webp", size: "1.4 MB", label: "3D CAD Model: Inside View With Two Side Panels Removed (Colors Added for Clarity)" },
      { type: "video", src: "assets/projects/cubesat-digital-twin/cubesat-digital-twin1.mp4", label: "3D Attitude Animation (Earlier Run, Before the Controller Fixes)" }
    ],

    attachments: [
      { label: "Arduino Uno Test Report (.pdf)", src: "assets/projects/cubesat-digital-twin/cubesat-pil-test.pdf" },
      { label: "CAD Assembly Files (.zip) [Coming Soon]", src: "" },
      { label: "Digital Twin System Architecture Document (.pdf) [Coming Soon]", src: "" }
    ]
  },

  {
    id: "active-suspension-quarter-car",
    title: "Active Vehicle Suspension System",
    subtitle: "2-DOF Quarter-Car Dynamics, State-Space Modeling & Electromechanical Voice Coil Actuation",
    status: "highlighted",
    progress: "complete",
    years: [2026],
    tags: ["matlab", "statespace", "electromech", "data"],
    thumbnail: "assets/projects/active-suspension-quarter-car/thumbnail.webp",

    summary:
      "Modeled, identified, and simulated a 2-DOF quarter-car suspension with an electromechanical voice coil actuator in MATLAB. A shaped actuator voltage cut peak body motion by 32% and RMS vibration by 38% compared with the passive suspension.",

    detailHTML: `<h2>Overview</h2>
<p>
A team project for <strong>EE/ME 324 Dynamical Systems</strong> at Clarkson University (teammate names omitted for privacy). We modeled a vehicle suspension from first principles, extracted its real parameters from test data, and then added an electromechanical <strong>voice coil actuator</strong> to see how much active control could improve the ride when the car hits a 5 cm road bump.
</p>

<h3>At a Glance</h3>
<ul>
  <li><strong>32% lower</strong> peak body displacement with a −24 V actuator pulse</li>
  <li><strong>47% smaller</strong> rebound and <strong>38% lower</strong> RMS vibration with a shaped, time-varying voltage</li>
  <li><strong>10% lower</strong> peak tire deflection, so road holding improved as well as ride comfort</li>
  <li>Suspension parameters identified from test data: <i>k</i>₁ = 16,776 N/m, <i>b</i>₁ = 2,498 N·s/m, damping ratio ζ = 0.431</li>
  <li>961-case design-space sweep mapping peak body motion across stiffness and damping</li>
</ul>

<h3>What Was Done</h3>
<ol>
  <li>
    <strong>Modeling from first principles:</strong>
    Derived the coupled equations of motion for the car body (<i>m</i>₁ = 500 kg) and wheel (<i>m</i>₂ = 15 kg) using free-body diagrams and Newton's second law, then rewrote them as a 4-state model in standard state-space form (<b>ẋ</b> = <b>Ax</b> + <b>Bu</b>).
  </li>
  <li>
    <strong>Parameter identification from test data:</strong>
    Found the suspension stiffness with a least-squares fit to static loading data, and the damping with the logarithmic decrement of a measured free-vibration decay. The peak ratios stayed constant across all four cycles, which confirmed that a viscous damping model fits.
  </li>
  <li>
    <strong>Simulation and sensitivity studies:</strong>
    Simulated the response to a 0.05 m road bump and repeated it with the stiffness and damping each increased and decreased tenfold. A finer sweep showed the nominal damping is <em>not</em> the optimum: peak body motion is lowest at about 2× the nominal damping.
  </li>
  <li>
    <strong>Electromechanical actuator modeling:</strong>
    Added a voice coil actuator in parallel with the suspension. It is modeled with a Lorentz force (<i>F<sub>a</sub></i> = α<i>i<sub>a</sub></i>), a back-EMF voltage (<i>e</i><sub>emf</sub> = α(<i>ẏ</i>₁ − <i>ẏ</i>₂)), and a coil circuit equation from Kirchhoff's voltage law. The coil current becomes a fifth state, giving a coupled electrical–mechanical model with two inputs and three outputs.
  </li>
  <li>
    <strong>Control strategy:</strong>
    Compared five constant voltages (−24 V to +24 V) against the passive suspension. Then designed a shaped voltage profile: −24 V during the bump, then +24 V to catch the rebound, with the switching time tuned by a parameter sweep.
  </li>
  <li>
    <strong>Visualization pipeline:</strong>
    Built a single MATLAB script that reproduces every result and automatically renders the animations, design-space map, pole map, frequency response, and summary dashboard shown here.
  </li>
</ol>

<h3>Key Engineering Insights</h3>
<ul>
  <li><strong>Passive design is always a compromise.</strong> A 10× softer spring cut peak motion by 30%, but the car would sag about 2.9 m under its own weight, which is impossible. Isolation has to be balanced against static deflection.</li>
  <li><strong>The actuator adds damping even when switched off.</strong> With 0 V applied, the back-EMF drives current through the coil resistance, adding α²/<i>R<sub>w</sub></i> = 2,000 N·s/m of damping, nearly doubling the suspension's own.</li>
  <li><strong>Timing matters more than magnitude.</strong> A constant voltage reduces the peak but leaves the rebound almost unchanged. Reversing the voltage at the right moment removes most of the rebound within the same ±24 V limit.</li>
  <li><strong>Open-loop has limits.</strong> The shaped profile only works because the bump timing is known in advance. A real vehicle would need feedback, such as a voltage proportional to measured body velocity ("skyhook" control).</li>
</ul>

<h3>Tools &amp; Methods</h3>
<ul>
  <li>MATLAB, Control System Toolbox (<code>ss</code>, <code>lsim</code>, <code>freqresp</code>, pole analysis)</li>
  <li>State-space modeling of coupled electromechanical systems</li>
  <li>System identification: least-squares regression, logarithmic decrement</li>
  <li>Parametric sweeps, transmissibility analysis, and programmatic animation (MP4 and GIF export)</li>
</ul>`,

    media: [
      { type: "video", src: "assets/projects/active-suspension-quarter-car/Anim4_ActiveControl.mp4", label: "Active Control: Passive vs. −24 V Pulse vs. Shaped Voltage" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/Dashboard_Summary.png", label: "Project Summary Dashboard" },
      { type: "video", src: "assets/projects/active-suspension-quarter-car/Anim1_Nominal.mp4", label: "Nominal Quarter-Car Response to a 5 cm Bump" },
      { type: "video", src: "assets/projects/active-suspension-quarter-car/Anim2_Stiffness.mp4", label: "Effect of Suspension Stiffness (0.1× / 1× / 10×)" },
      { type: "video", src: "assets/projects/active-suspension-quarter-car/Anim3_Damping.mp4", label: "Effect of Suspension Damping (0.1× / 1× / 10×)" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/FigB2_DesignSpaceMap.png", label: "Design Space: Peak Body Motion vs. Stiffness and Damping" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/FigA1_StaticFit.png", label: "Parameter Identification: Static Loading Test (Stiffness)" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/FigA2_LogDecrement.png", label: "Parameter Identification: Free-Response Decay (Damping)" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/Fig02_NominalResponse.png", label: "Nominal Vehicle and Wheel Response" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/Fig03_Stiffness_Vehicle.png", label: "Stiffness Study: Vehicle Displacement" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/Fig04_Stiffness_Wheel.png", label: "Stiffness Study: Wheel Displacement" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/Fig05_Damping_Vehicle.png", label: "Damping Study: Vehicle Displacement" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/Fig06_Damping_Wheel.png", label: "Damping Study: Wheel Displacement" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/FigB1_DampingSweep.png", label: "Damping Sweep: Optimum Near 2× Nominal" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/Fig07_VoltageComparison.png", label: "Vehicle Displacement for Different Actuator Voltages" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/Fig08_ImprovedVoltage.png", label: "Constant vs. Shaped Actuator Voltage" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/FigB3_PulseEndSweep.png", label: "Tuning the Shaped Voltage Switching Time" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/FigB4_ActuatorEffort.png", label: "Actuator Effort: Voltage, Current, and Force" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/FigB5_PoleMap.png", label: "Pole Map: Passive Cases vs. Voice Coil System" },
      { type: "image", src: "assets/projects/active-suspension-quarter-car/FigB6_Transmissibility.png", label: "Road-to-Body Transmissibility" },
      { type: "pdf", src: "assets/projects/active-suspension-quarter-car/active-vehicle-suspension-system.pdf", label: "Project Report" },
    ],

    attachments: [
      { label: "Project Files including MATLAB Code(.zip)", src: "assets/projects/active-suspension-quarter-car/active-vehicle-suspension-system.zip" }
    ]
  },

  {
    id: "power-cleaner-cad-model",
    title: "Cordless Power Cleaner Reverse-Engineering",
    subtitle: "Full-Scale Solid Modeling, Production Drawings & 3ds Max Animations",
    status: "highlighted",
    progress: "in-progress",
    years: [2026],
    tags: ["solidworks", "drawings", "printing3d"],
    thumbnail: "assets/projects/power-cleaner-cad-model/thumbnail.webp",

    summary:
      "Reverse-engineering a commercial cordless power cleaner into true-size SOLIDWORKS models, production drawings with GD&T, exploded assemblies with BOMs, and 3ds Max animations.",

    detailHTML: `<h2>Overview</h2>
<p><strong>Work in progress: 3D models, drawings, and renders will be published here as they are completed.</strong></p>
<p>
For <strong>ME 444</strong> at Clarkson University, I am reverse-engineering a real cordless handheld power cleaner: measuring the physical product and rebuilding it as true-size, manufacturing-ready SOLIDWORKS models, then documenting it the way a production engineering team would.
</p>

<h3>Scope</h3>
<ul>
  <li><strong>9 modeled components</strong> from real measurements:
    <ul>
      <li>Two-piece clam-shell housing with handle, trigger, vents, screw bosses, and ribbing (Parts 1–2)</li>
      <li>Removable battery compartment with guide rails, latch, and contact interface (Parts 3–5)</li>
      <li>Spray lance wand, angled nozzle, and detergent reservoir with functional threads (Parts 6–8)</li>
      <li>Internal pump fittings, connectors, motor brackets, and O-rings (Part 9)</li>
    </ul>
  </li>
  <li><strong>Mass properties</strong> for every part and assembly from assigned materials (mass, volume, surface area, center of mass)</li>
  <li><strong>Production drawings</strong> to ANSI/ASME standards: third-angle projection, section views, dimensions, tolerances, and GD&amp;T</li>
  <li><strong>Assemblies:</strong> an internal shell subassembly plus two full product configurations (spray wand and foam reservoir)</li>
  <li><strong>Exploded views</strong> with balloon callouts and Bills of Materials</li>
  <li><strong>Three 3ds Max animations:</strong> 360° turntable, exploded disassembly, and spray operation</li>
  <li><strong>Extras:</strong> a scaled 3D-printed model, a technical marketing poster, and preliminary FEA stress analysis</li>
</ul>

<h3>Why It Matters</h3>
<p>
Reverse engineering a real product exercises the full design-documentation chain: measuring accurately, modeling complex ergonomic surfaces, building assemblies that fit together, and producing drawings someone else could manufacture from.
</p>

<h3>Coming Soon</h3>
<ul>
  <li>Interactive 3D models of the shell assembly and both product configurations</li>
  <li>Drawing sheets and exploded-view documentation</li>
  <li>3ds Max animation clips</li>
  <li>Final design report and CAD files</li>
</ul>

<h3>Tools</h3>
<ul>
  <li>SOLIDWORKS (parts, assemblies, drawings, mass properties), Autodesk 3ds Max, FDM 3D printing</li>
</ul>`,

    media: [
      { type: "image", src: "assets/projects/power-cleaner-cad-model/cordless-powercleaner1.jpg", label: "The Cordless Power Cleaner Being Reverse-Engineered" }
    ],

    attachments: [
      { label: "SOLIDWORKS Assembly Files (.zip) [Coming Soon]", src: "" }
    ]
  },

  {
    id: "truss-fea-analysis",
    title: "Truss Configurations Structural Analysis",
    subtitle: "Pratt, Warren & Flat Trusses: Analytical (MATLAB) vs. Finite Element (ANSYS) Parametric Study",
    status: "highlighted",
    progress: "complete",
    years: [2026],
    tags: ["ansys", "fea", "matlab", "data"],
    thumbnail: "assets/projects/truss-fea-analysis/thumbnail.webp",

    summary:
      "Compared Pratt, Warren, and Flat trusses across 3 aerospace materials and 4 member sizes using a MATLAB virtual-work solver and ANSYS FEA. The two methods agreed within 2% across all 60 cases.",

    detailHTML: `<h2>Overview</h2>
<p>
Aerospace structures have to be strong and light at the same time, because every extra kilogram costs fuel. This project for <strong>AE 350 Aerospace Structures I</strong> at Clarkson University asked a practical design question: <em>how do truss geometry, member size, member shape, and material each change how a structure deflects and how close it gets to failure?</em>
</p>
<p>
I analyzed three common truss layouts (16 m span, 100 kN center load) two independent ways, by hand-derived theory in MATLAB and by finite element analysis in ANSYS, then used each method to check the other.
</p>

<h3>At a Glance</h3>
<ul>
  <li><strong>60 load cases</strong> across 3 truss types, 3 materials, 4 stiffness values, and 4 member sizes in 2 cross-section shapes</li>
  <li><strong>&lt; 2% error</strong> in deflection and <strong>&lt; 0.1% error</strong> in stress between MATLAB and ANSYS</li>
  <li><strong>Pratt truss performed best:</strong> lowest deflection (5.94 mm vs. 6.45 mm Warren and 6.96 mm Flat) and tied for lowest peak stress (50.93 MPa vs. 58.81 MPa Warren)</li>
  <li><strong>Titanium carried 3.5× more load</strong> before yielding than steel (1,728 kN vs. 491 kN), while steel was the stiffest</li>
  <li><strong>Doubling member size</strong> (15 → 30 mm) cut both deflection and stress by about <strong>75%</strong>, at the cost of 4× the material</li>
</ul>

<h3>What was done</h3>
<ol>
  <li>
    <strong>Defined the study:</strong>
    Set up Pratt, Warren, and Flat trusses with identical span, supports (pin and roller), and loading, then planned parameter sweeps over Young's modulus (ASTM A36 steel, 6061-T6 aluminum, Ti-6Al-4V titanium), circular radius, and square half-length.
  </li>
  <li>
    <strong>Analytical solver (MATLAB):</strong>
    Built a solver that assembles the method-of-joints equilibrium equations for any truss layout, finds every member force, computes center deflection with the unit-load (virtual work) method, and scales to each material's yield strength to find the critical load. The script was developed with AI assistance, then reviewed, and validated against the FEA results.
  </li>
  <li>
    <strong>Finite element analysis (ANSYS):</strong>
    Modeled all three trusses as beam structures in ANSYS Static Structural and ran every parameter combination to extract deflection, member stress, and yield load.
  </li>
  <li>
    <strong>Validation and reporting:</strong>
    Compared the two methods case by case with percent error, plotted both on shared axes, and wrote a technical paper and presentation on the findings.
  </li>
</ol>

<h3>Key Engineering Insights</h3>
<ul>
  <li><strong>Stiffness and strength are different properties.</strong> Changing Young's modulus changed deflection but left stress unchanged, because member forces in a statically determinate truss depend only on geometry and load. Steel was the stiffest, yet titanium was by far the strongest.</li>
  <li><strong>Layout alone changes performance.</strong> With identical members and material, the Warren truss stressed its members 15% more than the Pratt, purely because of how its diagonals route the load.</li>
  <li><strong>Check where an improvement really comes from.</strong> Square members looked 21.5% better than circular ones, but they also carry 27% more area. Most of the gain is extra material, not the shape.</li>
  <li><strong>Knowing what the model leaves out.</strong> The study did not include structural mass or compressive buckling, which are critical for real aerospace trusses. Strength-to-weight ratios and Euler buckling limits are the natural next step.</li>
</ul>

<h3>Tools &amp; Methods</h3>
<ul>
  <li>ANSYS Workbench (Static Structural, beam elements), MATLAB</li>
  <li>Method of joints, unit-load / virtual work deflection, yield-load scaling</li>
  <li>Verification by independent methods, parametric studies, technical writing and presentation</li>
</ul>`,

    media: [
      { type: "video", src: "assets/projects/truss-fea-analysis/pratt-deformation.mp4", label: "ANSYS Deformation Animation: Pratt Truss Under 100 kN Load" },
      { type: "pdf", src: "assets/projects/truss-fea-analysis/AE350_Project_Presentation.pdf", label: "Project Presentation" },
      { type: "image", src: "assets/projects/truss-fea-analysis/setup-boundary-conditions.png", label: "ANSYS Setup: Supports and 100 kN Center Load" },
      { type: "image", src: "assets/projects/truss-fea-analysis/pratt-deformation.png", label: "Pratt Truss: Total Deformation" },
      { type: "image", src: "assets/projects/truss-fea-analysis/warren-deformation.png", label: "Warren Truss: Total Deformation" },
      { type: "image", src: "assets/projects/truss-fea-analysis/flat-deformation.png", label: "Flat Truss: Total Deformation" },
      { type: "image", src: "assets/projects/truss-fea-analysis/pratt-stress.png", label: "Pratt Truss: Axial Stress (Peak 50.9 MPa)" },
      { type: "image", src: "assets/projects/truss-fea-analysis/warren-stress.png", label: "Warren Truss: Axial Stress (Peak 58.8 MPa, 15% Higher: Shorter 3.46 m Depth, No Verticals)" },
      { type: "image", src: "assets/projects/truss-fea-analysis/flat-stress.png", label: "Flat Truss: Axial Stress (Peak 50.9 MPa)" },
      { type: "image", src: "assets/projects/truss-fea-analysis/matlab-vs-ansys.png", label: "MATLAB vs. ANSYS Agreement" },
      { type: "pdf", src: "assets/projects/truss-fea-analysis/AE350_Project.pdf", label: "Full Technical Paper" }
    ],

    attachments: [
      { label: "ANSYS Project Files (.zip)", src: "assets/projects/truss-fea-analysis/truss-fea-analysis.zip" },
      { label: "MATLAB Solver Script (.m)", src: "assets/projects/truss-fea-analysis/matlab_truss_script.m" },
      { label: "Technical Paper (.pdf)", src: "assets/projects/truss-fea-analysis/AE350_Project.pdf" },
      { label: "Analytical Solutions (.zip)", src: "assets/projects/truss-fea-analysis/analytical-solutions.zip" }
    ]
  }
];

// ============================================================================================
// 🔬 RESEARCH SECTION (homepage)
//   - updates: newest first. The Updates block stays hidden while the list is empty. Example:
//       { date: "Mar 2027", type: "Conference", text: "Presenting a poster at ...", link: "https://..." }
//     type can be anything short: Conference, Paper, Poster, Talk, Award
// ============================================================================================
const RESEARCH = {
  interests: [
    { title: "Spacecraft guidance, navigation, and control", text: "Estimating attitude from noisy sensors, and controlling it through disturbances and actuator limits." },
    { title: "Space robotics", text: "Robots that can assemble and service structures in orbit." },
    { title: "Simulation to hardware", text: "Checking that a controller behaves on a real processor the way it did in simulation." }
  ],

  experience: [
    { when: "Dec 2025 – Present", title: "Undergraduate Researcher, Clarkson University", text: "Autonomous in-space assembly with Prof. Gordon Li. Details will be shared here once they are public." },
    { when: "Jan – May 2025", title: "Photoacoustic Research Laboratory, Clarkson University", text: "Designed and 3D-printed fixtures for aligning ultrasonic sensors." },
    { when: "Mar – Jul 2024", title: "Research Intern, Spartificial", text: "Compared three neural networks for classifying noise in LIGO gravitational wave data.", link: "project.html?id=gravityspy-ml", linkText: "See the project" }
  ],

  updates: []
};
