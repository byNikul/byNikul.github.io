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
A semester-long team project to build a complete, playable Jeopardy-style game in MATLAB themed around Clash Royale. I helped architect both the frontend interface and the backend game engine.
</p>

<h3>System Architecture</h3>
<table>
  <thead>
    <tr><th>Subsystem</th><th>Implementation</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Multi-Window UI</strong></td><td>5 connected App Designer views (Main Menu, Single Player, Multiplayer, Instructions, End Screen) managed via event-driven callbacks</td></tr>
    <tr><td><strong>Runtime Data Pipeline</strong></td><td>Loads questions, answers, hints, and point values dynamically from Excel spreadsheets so content updates without touching code</td></tr>
    <tr><td><strong>Gameplay Engine</strong></td><td>Handles question selection, answer validation, score tracking, difficulty-based timers, randomized Double Jeopardy, and turn-based multiplayer</td></tr>
  </tbody>
</table>

<h3>What I Learned</h3>
<p>
How to keep multi-window software maintainable by separating content from code, managing shared state cleanly across screens, and debugging interconnected callback chains.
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
Gravitational-wave detectors like LIGO are so sensitive that non-astrophysical noise bursts ("glitches") can hide or mimic real signals. This research project built and benchmarked multi-view deep learning models on LIGO's O3 observing run (<strong>22,000+ samples</strong>, <strong>22 glitch classes</strong>), fusing four spectrogram time windows (0.5 s, 1.0 s, 2.0 s, 4.0 s) per event.
</p>

<h3>Architecture Benchmark</h3>
<table>
  <thead>
    <tr><th>Strategy</th><th>How the 4 Views Are Combined</th><th>Validation Accuracy</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Early Fusion</strong></td><td>Combines four 224×224 spectrograms into one 448×448 composite image before feature extraction</td><td><strong>95.85%</strong></td></tr>
    <tr><td><strong>Late Fusion</strong></td><td>Trains four independent CNNs and aggregates class probabilities via a custom fusion class</td><td>95.76%</td></tr>
    <tr><td><strong>Intermediate Fusion</strong></td><td>Extracts per-view features separately, then merges through custom attention layers and Inception-Residual blocks</td><td>94.40%</td></tr>
  </tbody>
</table>

<h3>What I Built</h3>
<ul>
  <li>Helped design and implement the four-input deep learning framework in TensorFlow/Keras and restructured the multi-view dataset pipeline.</li>
  <li>Engineered custom NumPy-based data generators to assemble multi-view batches on the fly during training, bypassing RAM limits that prevented loading the full dataset.</li>
  <li>Evaluated architectures with confusion matrices, classification reports, checkpointing, and validation monitoring.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
  <li><strong>More complexity did not mean higher accuracy.</strong> Intermediate Fusion scored lowest despite attention and Inception-Residual blocks, while Early Fusion scored highest.</li>
  <li><strong>Engineering constraints drive ML design.</strong> Building the memory-efficient data generator was just as critical as tuning the CNN architectures.</li>
</ul>

<h3>Tools</h3>
<ul>
  <li>Python, TensorFlow/Keras, NumPy, Kaggle (multi-view CNNs, attention layers, Inception-Residual blocks, Adam, categorical cross-entropy)</li>
</ul>`,

    media: [
      { type: "pdf", src: "assets/projects/gravityspy-ml/gravityspy-ml.pdf", label: "Research Paper" },
      { type: "image", src: "assets/projects/gravityspy-ml/gravityspy-ml1.png", label: "Data Distribution" },
      { type: "image", src: "assets/projects/gravityspy-ml/gravityspy-ml2.png", label: "Data Distribution Visualization" },
      { type: "image", src: "assets/projects/gravityspy-ml/gravityspy-ml3.png", label: "Data Categorization" },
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
A personal portfolio built from scratch to document my engineering work. With no prior web development experience going in, the goal was a fast, lightweight site I fully control rather than a template or site builder.
</p>

<h3>Site Architecture</h3>
<table>
  <thead>
    <tr><th>Layer</th><th>How It Works</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Core Stack</strong></td><td>Vanilla HTML, CSS, and JavaScript—zero frameworks or external template builders</td></tr>
    <tr><td><strong>Data-Driven Pages</strong></td><td>Every card and detail page renders dynamically from one structured file (<code>data.js</code>)</td></tr>
    <tr><td><strong>Domain Tagging &amp; Views</strong></td><td>Color-coded skill domains, dynamic filters, and multi-track view switching for large projects</td></tr>
    <tr><td><strong>Rich Media &amp; Hosting</strong></td><td>Supports images, videos, PDFs, interactive 3D embeds, and live deployment on GitHub Pages via Git</td></tr>
  </tbody>
</table>

<h3>What I Learned</h3>
<p>
How to pick up an unfamiliar stack quickly, debug layout and rendering issues by iterating (using AI tools as a learning aid along the way), and structure content so the site scales cleanly. Feedback is always welcome by email.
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
SOLIDWORKS Model Mania® is a timed competition mirroring real engineering workflows: model a part from a 2D drawing, then apply engineering changes without breaking the feature tree. I worked through past challenges from 2000 to 2010 to sharpen modeling speed and design intent (more models will be added).
</p>

<h3>Challenge Summary</h3>
<table>
  <thead>
    <tr><th>Scope</th><th>Completed Work</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Parametric Parts</strong></td><td>11 competition parts (2000–2010) rebuilt from technical drawings with interactive 3D embeds below</td></tr>
    <tr><td><strong>Design Revisions</strong></td><td>Applied Phase 2 engineering modifications cleanly without rebuild failures</td></tr>
    <tr><td><strong>Stress Studies</strong></td><td>3 static FEA studies in SOLIDWORKS SimulationXpress (2008, 2009, 2010 Phase 2)</td></tr>
  </tbody>
</table>

<h3>What I Focused On</h3>
<ul>
  <li>Interpreted 2D engineering drawings and built fully defined sketches matching every dimension.</li>
  <li>Ordered features and reference geometry deliberately so downstream edits wouldn't break the model, rebuilding parts multiple times to clean up rebuild speed and tree clarity.</li>
</ul>

<h3>What I Learned</h3>
<p>
The difference between drawing geometry and designing a parametric model: planning parent-child dependencies, stable references, and anticipating what an engineer is likely to change next.
</p>

<h3>Tools</h3>
<ul>
  <li>SOLIDWORKS (part modeling, configurations, SimulationXpress), engineering drawing interpretation</li>
</ul>`,

    media: [
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2000_phase_1.glb", label: "Model Mania Challenge Year 2000 Phase 1" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2000_phase_2.glb", label: "Model Mania Challenge Year 2000 Phase 2" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2001_phase_1.glb", label: "Model Mania Challenge Year 2001 Phase 1" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2001_phase_2.glb", label: "Model Mania Challenge Year 2001 Phase 2" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2002_phase_1.glb", label: "Model Mania Challenge Year 2002 Phase 1" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2002_phase_2b.glb", label: "Model Mania Challenge Year 2002 Phase 2 (Revision B)" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2002_phase_2c.glb", label: "Model Mania Challenge Year 2002 Phase 2 (Revision C)" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2002_phase_2d.glb", label: "Model Mania Challenge Year 2002 Phase 2 (Revision D)" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2003_phase_1.glb", label: "Model Mania Challenge Year 2003 Phase 1" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2003_phase_2.glb", label: "Model Mania Challenge Year 2003 Phase 2" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2004_phase_1.glb", label: "Model Mania Challenge Year 2004 Phase 1" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2004_phase_2.glb", label: "Model Mania Challenge Year 2004 Phase 2" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2005_phase_1.glb", label: "Model Mania Challenge Year 2005 Phase 1" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2005_phase_2.glb", label: "Model Mania Challenge Year 2005 Phase 2" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2006_phase_1.glb", label: "Model Mania Challenge Year 2006 Phase 1" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2006_phase_2.glb", label: "Model Mania Challenge Year 2006 Phase 2" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2007_phase_1.glb", label: "Model Mania Challenge Year 2007 Phase 1" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2007_phase_2.glb", label: "Model Mania Challenge Year 2007 Phase 2" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2008_phase_1.glb", label: "Model Mania Challenge Year 2008 Phase 1" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2008_phase_2.glb", label: "Model Mania Challenge Year 2008 Phase 2" },
      { type: "pdf", src: "assets/projects/solidworks-model-mania/solidworks-model-mania1.pdf", label: "SOLIDWORKS SimulationXpress Study 2008 Phase 2" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2009_phase_1.glb", label: "Model Mania Challenge Year 2009 Phase 1" },
      { type: "pdf", src: "assets/projects/solidworks-model-mania/solidworks-model-mania2.pdf", label: "SOLIDWORKS SimulationXpress Study 2009 Phase 2" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2010_phase_1.glb", label: "Model Mania Challenge Year 2010 Phase 1" },
      { type: "model", src: "assets/projects/solidworks-model-mania/model_mania_2010_phase_2.glb", label: "Model Mania Challenge Year 2010 Phase 2" },
      { type: "pdf", src: "assets/projects/solidworks-model-mania/solidworks-model-mania3.pdf", label: "SOLIDWORKS SimulationXpress Study 2010 Phase 2" }
    ],

    attachments: [
      { label: "SOLIDWORKS Project Files", src: "https://drive.google.com/drive/folders/1zZmsFENRIyL0FQykY5lsh5Y1aBI9uVhx?usp=drive_link" }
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
    thumbnail: "assets/projects/home-me/thumbnail.png",

    summary:
      "Designed and 3D printed the enclosure for a portable GPS relocation assistant in 48 hours, packaging a Raspberry Pi, Arduino GPS module, and touchscreen into a print-safe PLA/TPU housing.",

    detailHTML: `<h2>Overview</h2>
<p>
HomeMe was built in 48 hours at the STEM Connect Hackathon (Fall 2025): a portable GPS device showing new residents nearby community events and utility providers. While teammates handled backend APIs, electronics, and UI, <strong>I led the mechanical enclosure design and 3D fabrication</strong>.
</p>

<h3>Enclosure Breakdown</h3>
<table>
  <thead>
    <tr><th>Constraint / Feature</th><th>Engineering Approach</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Timeline &amp; Risk</strong></td><td>48 hours from concept to assembled enclosure—printed cleanly on the first run with zero spare material</td></tr>
    <tr><td><strong>Packaged Hardware</strong></td><td>Modular housing fitting a Raspberry Pi, Arduino with GPS shield, internal wiring paths, ventilation, and touchscreen</td></tr>
    <tr><td><strong>Material Segmentation</strong></td><td>Rigid <strong>PLA</strong> for dimensional stability and stiffness; flexible <strong>TPU</strong> to hold the touchscreen securely</td></tr>
    <tr><td><strong>Printability &amp; Branding</strong></td><td>Flat bed-friendly faces, avoided overhangs/supports, plus engraved team panda mascot and SASE logo</td></tr>
  </tbody>
</table>

<h3>What I Learned</h3>
<p>
Under a hard deadline with no second chances, design for manufacturing comes first. Every geometry decision was judged by whether it would print reliably the first time—the same trade-off engineers face in production.
</p>

<h3>Tools</h3>
<ul>
  <li>SOLIDWORKS, FDM 3D printing (PLA, TPU), Design for Additive Manufacturing (DfAM)</li>
</ul>`,

    media: [
      { type: "model", src: "assets/projects/home-me/home-me.glb", label: "Interactive 3D CAD: HomeMe Enclosure" },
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
    subtitle: "3U Spacecraft Design, Attitude Control & Processor-in-the-Loop Testing",
    status: "highlighted",
    featured: true,
    progress: "in-progress",
    years: [2025, 2026],
    tags: ["solidworks", "gdt", "dfma", "drawings", "matlab", "digitaltwin", "quaternion", "adcs", "ekf", "pdcontrol", "actuators", "arduino", "research"],
    thumbnail: "assets/projects/cubesat-digital-twin/thumbnail.webp",

    summary:
      "A 3U CubeSat designed down to the last screw, then taught to point itself: a 255-piece SOLIDWORKS assembly, a MATLAB attitude simulation, and the same controller running on a real Arduino.",

    // Uses the Overview text below, so there is only one copy to edit
    get detailHTML() { return this.views[0].detailHTML; },

    views: [
      {
        id: "overview",
        label: "Overview",
        detailHTML: `<div class="project-guide">
  <strong>Pick your track:</strong>
  <button type="button" class="inline-view-link" data-switch-view="cad">Design &amp; Build</button> or
  <button type="button" class="inline-view-link" data-switch-view="controls">Controls, Simulation &amp; Robotics</button>
</div>

<h2>One Satellite, Three Connected Parts</h2>
<p>
How do you test a satellite before it exists? I started this digital twin in 2025 to find out. The CAD sets the mass and inertia, the simulation flies it, and a real microcontroller steers it.
</p>
<ul>
  <li><strong>Design:</strong> 255 pieces, 50 unique parts, 19 drawing sheets, 3.46 kg</li>
  <li><strong>Simulate:</strong> a 120° turn to within 1° of the target in about 24 s, with noisy sensors</li>
  <li><strong>Test on hardware:</strong> an Arduino Uno matched the MATLAB controller to within a millionth of a degree</li>
</ul>

<h3>What's Next</h3>
<ul>
  <li>Cut settling time from 21.9 s to my 15 s goal</li>
  <li>Structural FEA for launch loads and vibration</li>
  <li>Sun tracking, ground station tracking, and detumbling</li>
</ul>

<h3>My Role and AI Use</h3>
<p>
I set the requirements, built the frame, panels, layout, fasteners, and custom subsystems in SOLIDWORKS (referencing manufacturer CAD/specs only for COTS wheels, radio, and avionics), and ran the MATLAB and Arduino work.
</p>
<p><small>Student project, not built or reviewed for flight. Some purchased units use manufacturer CAD models, which belong to their owners.</small></p>`
      },
      {
        id: "cad",
        label: "Design & Build",
        aspectFilter: "cad",
        detailHTML: `<h2>A Full Satellite in a 10 × 10 × 34 cm Frame</h2>
<p>
A telescope, three reaction wheels, three magnetorquers, a star tracker, and the full avionics stack share one 3U aluminum frame, split into three modular bays clamped on M3 threaded rods.
</p>
<ul>
  <li><strong>Scale &amp; effort:</strong> 255 pieces (50 unique parts), ~150 hours of SOLIDWORKS work since 2025</li>
  <li><strong>19 drawing sheets:</strong> ASME Y14.5-2018 GD&amp;T, hole tables, assembly torque schedule, exploded view, and 50-item BOM</li>
  <li><strong>Materials &amp; hardware:</strong> 6061-T6 frame &amp; spacers, 316/A2 stainless rods &amp; fasteners (M1.6–M3), PEEK bushings</li>
</ul>

<h3>Spacecraft Architecture (3 Bays)</h3>
<table>
  <thead>
    <tr><th>Section</th><th>Hardware Inside</th><th>Key Details</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Payload Bay</strong></td><td>Earth-facing telescope concept &amp; camera electronics</td><td>56 mm aperture, 200 mm focal length, primary/secondary mirrors on 3 thin arms, light baffle (~8.6 m/px @ 500 km, not ray-traced)</td></tr>
    <tr><td><strong>ADCS Bay</strong></td><td>3 reaction wheels, 3 magnetorquer rods, star tracker</td><td>50 mN·m·s wheels per axis; star tracker tilted 25° above +X away from Earth &amp; Sun; wheel/tracker plates &amp; brackets</td></tr>
    <tr><td><strong>Avionics Bay</strong></td><td>Battery pack, EPS, OBC, radio, IMU/magnetometer, UHF antenna</td><td>4×18650 cells (~50 Wh); IMU ~12 cm from nearest wheel; 5 Sun sensors + 1 coarse sensor in antenna cover</td></tr>
    <tr><td><strong>Structure &amp; Mechanisms</strong></td><td>3-piece side rails, 12 ribs, panels, 2 deployment switches</td><td>12 M3×84 threaded rods with 4 spacer sizes; SS plungers (6.94 mm stroke) in PEEK bushings; 146+ fasteners</td></tr>
  </tbody>
</table>

<h3>CDS rev 14.1 Design Checks</h3>
<table>
  <thead>
    <tr><th>Design check</th><th>Limit</th><th>CAD Result</th></tr>
  </thead>
  <tbody>
    <tr><td>Mass (with 80 g wiring allowance)</td><td>4 kg (my goal)</td><td>3.46 kg</td></tr>
    <tr><td>Center of mass offset (X / Y / Z)</td><td>20 / 20 / 70 mm</td><td>0.2 / 0.4 / 23.3 mm</td></tr>
    <tr><td>Parts past the rails</td><td>6.5 mm</td><td>5.5 mm</td></tr>
    <tr><td>Interferences</td><td>None</td><td>None found</td></tr>
  </tbody>
</table>
<p><small>Center of mass and rail limits: CubeSat Design Specification rev 14.1. Purchased units use published or estimated masses.</small></p>

<h3>Design Decisions &amp; Drawing Specs</h3>
<ul>
  <li><strong>Made it machinable:</strong> Split a one-piece wheel mount that couldn't be milled from one side into a flat plate and two identical brackets.</li>
  <li><strong>Made it buildable:</strong> Checking every joint caught oversized tapped holes and rod clearances through PCBs before anything was built.</li>
  <li><strong>Planned the assembly &amp; torque spec (Sheet 18):</strong> Magnetorquers install before the wheels that cover their screws; includes flat-table rail alignment and A2-70 stainless tightening torques (0.09–0.65 N·m) with low-outgassing threadlocker notes.</li>
</ul>

<h3>What I Modeled vs. COTS References</h3>
<table>
  <thead>
    <tr><th>Work / Subsystem</th><th>Qty</th><th>Source / Reference</th></tr>
  </thead>
  <tbody>
    <tr><td>Frame, ribs, panels, bottom plate, switch brackets &amp; mounts</td><td>–</td><td>Custom SOLIDWORKS CAD (with revisions on standard switch hardware)</td></tr>
    <tr><td>Telescope concept, star tracker, Sun sensors (5), magnetorquers (3), IMU board, 4×18650 battery</td><td>12</td><td>Custom SOLIDWORKS CAD from typical published dimensions (no single vendor SKU)</td></tr>
    <tr><td>Fasteners, nuts, washers, M3 threaded rods &amp; spacers</td><td>150+</td><td>Standard ISO/metric hardware modeled and sized across M1.6–M3</td></tr>
    <tr><td>Reaction wheels (RW400, 50 mN·m·s)</td><td>3</td><td>COTS reference CAD: <strong>AAC Clyde Space</strong></td></tr>
    <tr><td>Radio (Beacon S)</td><td>1</td><td>COTS reference CAD: <strong>ANT61</strong></td></tr>
    <tr><td>EPS I, OBC, UHF Antenna III, 3U Solar Panels (×2)</td><td>5</td><td>COTS sizing &amp; published mass reference: <strong>EnduroSat</strong></td></tr>
  </tbody>
</table>

<h3>What's Next</h3>
<p>Modal and launch-load FEA, starting with one-piece versus three-piece side frames.</p>
<p><small>SOLIDWORKS · GD&amp;T (ASME Y14.5-2018) · DFMA. Not built yet; drawing tolerances are proposals. Referenced COTS designs and standard hardware belong to their respective owners.</small></p>`
      },
      {
        id: "controls",
        label: "Controls, Simulation & Robotics",
        aspectFilter: "controls",
        detailHTML: `<h2>From Noisy Sensors to a Steady Satellite</h2>
<p>
The loop runs at 20 Hz: estimate the attitude, compute the torque, drive the wheels. The controller runs in MATLAB and on an Arduino Uno, so I can compare the two step by step.
</p>
<ul>
  <li><strong>Dynamics:</strong> rigid-body rotation with quaternions, wheel momentum, gravity-gradient and drag torques, and a simplified magnetic field</li>
  <li><strong>Estimation:</strong> a 7-state Extended Kalman Filter on star tracker and gyro data</li>
  <li><strong>Control:</strong> quaternion PD on three reaction wheels, sized to match the CAD (8 mN·m, 50 mN·m·s each), with magnetorquers for momentum dumping</li>
  <li><strong>Processor-in-the-loop:</strong> the Uno receives the simulated state over USB and sends back the torque</li>
</ul>

<table>
  <thead>
    <tr><th>Test</th><th>Goal</th><th>Result</th></tr>
  </thead>
  <tbody>
    <tr><td>Uno: 45° slew, error after settling</td><td>0.5°</td><td>0.151°</td></tr>
    <tr><td>Uno: reply time, 1,200 steps</td><td>Under 50 ms</td><td>15.4 ms median, 20.3 ms worst</td></tr>
    <tr><td>Uno compared with MATLAB</td><td>Match</td><td>Within 7.3 × 10⁻⁷ deg</td></tr>
    <tr><td>Uno: 45° slew, settling time</td><td>15 s</td><td><strong>21.9 s, not met yet</strong></td></tr>
    <tr><td>Simulation: 120° slew to within 1°</td><td>–</td><td>About 24 s</td></tr>
    <tr><td>Simulation: peak error under a constant 10⁻⁴ N·m push per axis</td><td>–</td><td>11.8°</td></tr>
  </tbody>
</table>

<h3>What Broke, and Why</h3>
<ul>
  <li><strong>Wrong frame:</strong> the attitude error was computed in the inertial frame, but the wheels act in the body frame. Small turns looked fine; large ones didn't.</li>
  <li><strong>Reversed cross product:</strong> momentum dumping was adding wheel momentum instead of removing it.</li>
</ul>

<h3>Limits and Next Steps</h3>
<ul>
  <li><strong>Settling time:</strong> retune the gains; the wheels still have torque and momentum to spare</li>
  <li><strong>Constant pushes:</strong> PD alone leaves a steady error, so add integral action or a disturbance estimate</li>
  <li><strong>Gyro bias:</strong> add it to the filter, which doesn't estimate it yet</li>
  <li><strong>Hardware:</strong> move from a simulation that waits for the Uno to one that runs in real time, with real sensor and actuator signals</li>
</ul>

<h3>My Role & AI Use</h3>
<p>
I set the requirements & wrote and ran the MATLAB and Arduino tests. Used AI to organize the code better and fix bugs.
</p>
<p><small>MATLAB · Aerospace Toolbox · C++ on Arduino Uno. Rotation only; the orbit in the video is for display.</small></p>`
      }
    ],

    media: [
      { type: "website", aspect: "cad", src: "assets/projects/cubesat-digital-twin/cubesat-3d-viewer.html", label: "Interactive 3D CubeSat Explorer (255 Parts, Exploded View, Cutaway & Part Inspector) Built by Claude AI" },
      { type: "model", aspect: "cad", up: "z", src: "assets/projects/cubesat-digital-twin/3U_CubeSat-Open.glb", label: "Interactive 3D CAD: Inside, Panels Removed" },
      { type: "model", aspect: "cad", up: "z", src: "assets/projects/cubesat-digital-twin/3U_CubeSat.glb", label: "Interactive 3D CAD: Complete Satellite" },
      { type: "video", aspect: "cad", src: "assets/projects/cubesat-digital-twin/cubesat-exploded-animation.mp4", label: "How 255 Pieces Go Together" },
      { type: "image", aspect: "cad", src: "assets/projects/cubesat-digital-twin/cubesat-section.png", label: "Section View: Telescope, Attitude Control, Avionics" },
      { type: "pdf", aspect: "cad", src: "assets/projects/cubesat-digital-twin/cubesat-drawings.pdf", label: "Engineering Drawings, 19 Sheets" },
      { type: "image", aspect: "cad", src: "assets/projects/cubesat-digital-twin/cubesat-exploded.png", label: "Exploded View: 50 Unique Parts" },
      { type: "video", aspect: "controls", src: "assets/projects/cubesat-digital-twin/cubesat-digital-twin1.mp4", label: "Simulation: 120° Slew, Disturbance & Recovery (150 s at 2x Speed)" },
      { type: "image", aspect: "controls", src: "assets/projects/cubesat-digital-twin/cubesat-arduino-slew.png", label: "Arduino vs. MATLAB: 45° Slew" },
      { type: "image", aspect: "controls", src: "assets/projects/cubesat-digital-twin/cubesat-arduino-latency.png", label: "Arduino Reply Time: 1,200 Steps, None Over 50 ms" },
      { type: "image", aspect: "controls", src: "assets/projects/cubesat-digital-twin/cubesat-digital-twin1.png", label: "Simulation: Attitude, Body Rates & Wheel Speeds" }
    ],

    attachments: [
      { aspect: "cad", label: "Download Engineering Drawings, 19 Sheets (.pdf)", src: "assets/projects/cubesat-digital-twin/cubesat-drawings.pdf" },
      { aspect: "controls", label: "COMING SOON -- MATLAB & Arduino Code (GitHub Repository)", src: "" }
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
A team project (teammate names omitted for privacy). We modeled a 2-DOF quarter-car suspension from first principles, identified real physical parameters from test data, and added an electromechanical <strong>voice coil actuator</strong> to study active ride control over a 5 cm road bump.
</p>

<h3>Measured Results &amp; Identified Parameters</h3>
<table>
  <thead>
    <tr><th>Metric / Parameter</th><th>Result</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>−24 V actuator pulse</strong></td><td><strong>32% lower</strong> peak body displacement vs. passive suspension</td></tr>
    <tr><td><strong>Shaped ±24 V profile</strong></td><td><strong>47% smaller</strong> rebound, <strong>38% lower</strong> RMS vibration, <strong>10% lower</strong> peak tire deflection</td></tr>
    <tr><td><strong>Identified suspension stiffness (<i>k</i>₁)</strong></td><td>16,776 N/m (least-squares fit to static loading data)</td></tr>
    <tr><td><strong>Identified damping (<i>b</i>₁) &amp; ratio (ζ)</strong></td><td>2,498 N·s/m, ζ = 0.431 (logarithmic decrement across 4 decay cycles)</td></tr>
    <tr><td><strong>Design-space sweep</strong></td><td>961-case sweep across stiffness &amp; damping (minimum peak motion near 2× nominal damping)</td></tr>
  </tbody>
</table>

<h3>Modeling &amp; Control Pipeline</h3>
<table>
  <thead>
    <tr><th>Stage</th><th>What Was Done</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>1. Mechanical Model</strong></td><td>Derived coupled equations for car body (<i>m</i>₁ = 500 kg) and wheel (<i>m</i>₂ = 15 kg) into a 4-state model (<b>ẋ</b> = <b>Ax</b> + <b>Bu</b>)</td></tr>
    <tr><td><strong>2. Sensitivity Sweeps</strong></td><td>Simulated a 0.05 m road bump across 0.1× / 1× / 10× stiffness and damping variations plus a finer 961-case sweep</td></tr>
    <tr><td><strong>3. Voice Coil Coupling</strong></td><td>Added Lorentz force (<i>F<sub>a</sub></i> = α<i>i<sub>a</sub></i>), back-EMF (<i>e</i><sub>emf</sub> = α(<i>ẏ</i>₁ − <i>ẏ</i>₂)), and Kirchhoff coil dynamics as a 5th state (2 inputs, 3 outputs)</td></tr>
    <tr><td><strong>4. Control Strategy</strong></td><td>Benchmarked five constant voltages (−24 V to +24 V), then tuned a switching time (−24 V during bump, +24 V to catch rebound)</td></tr>
    <tr><td><strong>5. Visualization</strong></td><td>Single MATLAB script reproducing all results, pole maps, transmissibility plots, animations (MP4/GIF), and dashboard</td></tr>
  </tbody>
</table>

<h3>Key Engineering Insights</h3>
<ul>
  <li><strong>Passive design is always a compromise.</strong> A 10× softer spring cut peak motion by 30%, but the car would sag ~2.9 m under its own weight—isolation must balance static deflection.</li>
  <li><strong>The actuator damps even at 0 V.</strong> Back-EMF drives current through coil resistance, adding α²/<i>R<sub>w</sub></i> = 2,000 N·s/m of damping (nearly doubling the passive damper).</li>
  <li><strong>Timing matters more than magnitude.</strong> Constant voltage cuts the initial peak but leaves rebound unchanged; reversing polarity at the tuned time suppresses rebound within the same ±24 V limit.</li>
  <li><strong>Open-loop has limits.</strong> Pre-shaped voltage assumes bump timing is known; a real vehicle needs feedback such as velocity-proportional "skyhook" control.</li>
</ul>

<h3>Tools &amp; Methods</h3>
<ul>
  <li>MATLAB, Control System Toolbox (<code>ss</code>, <code>lsim</code>, <code>freqresp</code>, pole analysis), state-space electromechanical modeling, least-squares &amp; logarithmic decrement ID, programmatic MP4/GIF export</li>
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
    subtitle: "SOLIDWORKS Modeling, GD&T Drawings & Two Product Configurations",
    status: "highlighted",
    progress: "complete",
    years: [2026],
    tags: ["solidworks", "drawings", "gdt", "dfma"], // add "printing3d" back when a photo of the print is on the page
    thumbnail: "assets/projects/power-cleaner-cad-model/thumbnail.webp",

    summary:
      "A DeWalt cordless power cleaner rebuilt as a full-size CAD assembly: 31 parts, two working configurations, and 16 drawings with GD&T.",

    detailHTML: `<h2>Overview</h2>
<p>
For this project, I took a real <strong>DeWalt cordless power cleaner</strong> and rebuilt it as a full-size CAD assembly. The model opens up like the real product: two housing halves, a hinged battery box, a trigger, swappable nozzles, and the screws that hold it together—all measured using just a basic vernier caliper and a lot of intuition.
</p>

<h3>Assembly Breakdown</h3>
<table>
  <thead>
    <tr><th>Scope</th><th>Details</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Total Parts</strong></td><td><strong>31 parts</strong> (22 detailed main parts from housing halves to labels + 9 internal stand-in parts)</td></tr>
    <tr><td><strong>Configurations</strong></td><td><strong>2 configurations</strong> on one shared body &amp; nose socket: spray wand and soap bottle</td></tr>
    <tr><td><strong>Fasteners &amp; Fit</strong></td><td><strong>17 screws</strong> standardized to two lengths, with matching posts, ribs, and tongue-and-groove seams</td></tr>
    <tr><td><strong>Documentation</strong></td><td><strong>16 drawing sheets</strong> to ASME Y14.5-2018 GD&amp;T with dimensions, exploded views, and parts lists</td></tr>
    <tr><td><strong>Effort</strong></td><td><strong>100+ hours</strong> of measurement, SOLIDWORKS 2026 modeling, fit iteration, and drafting</td></tr>
  </tbody>
</table>

<h3>The Hard Parts</h3>
<ul>
  <li><strong>Making the housing close.</strong> The two halves, battery box, and back cover meet along curved edges—the back cover had to be refitted to both battery halves before seams lined up.</li>
  <li><strong>Designing the inside, not just the shell.</strong> Built internal ribs, screw posts, and mounts plus simplified stand-in dummies for the motor, pump, hose, and control board to reserve packaging space.</li>
  <li><strong>One nose, two attachments.</strong> The spray wand and soap head lock into the same socket, so both had to fit cleanly without modifying the housing.</li>
</ul>

<h3>What I Did &amp; Next Step</h3>
<ul>
  <li>Measured and photographed the physical unit with a vernier caliper, iterated through 100+ hours of SOLIDWORKS 2026 modeling and fit checks, and built the 16-sheet drawing package.</li>
  <li>Built exploded-view animations and exported interactive 3D assemblies of all three configurations for the embedded Three.js CAD viewer.</li>
  <li><strong>Next:</strong> Build a full-size 3D-printed prototype to test real-world fits and tolerances.</li>
</ul>

<h3>What I Learned</h3>
<ul>
  <li><strong>Individual parts look fine until you assemble them.</strong> Most of the real work happens at interfaces—curved seams, internal clearances, matching screw posts, and shared attachment sockets.</li>
  <li><strong>Hand-measuring curved geometry teaches which dimensions matter most.</strong> With a vernier caliper, you lock down critical mating features first and fair the ergonomic shell around them.</li>
  <li><strong>Design for assembly has to start early.</strong> Planning internal ribs, wall thicknesses, and two standardized screw lengths forces real-world manufacturing thinking from day one.</li>
  <li><strong>2D drawings catch mistakes that 3D hides.</strong> Defining datums, section cuts, and GD&amp;T across 16 ASME Y14.5-2018 sheets forces inspectable, buildable geometry.</li>
</ul>

<h3>Tools</h3>
<p>SOLIDWORKS, GD&amp;T (ASME Y14.5-2018), Three.js interactive 3D CAD viewer, image/video editing &amp; AI tools for animations</p>

<p><em>Student learning project, a close reproduction with minor adjustments for structural integrity and ease of manufacturing, not an exact clone. Not affiliated with or endorsed by DeWalt; original logos were replaced with generic labels, and tolerances and materials are proposed estimates.</em></p>`,

    media: [
      { type: "model", src: "assets/projects/power-cleaner-cad-model/power_cleaner_wand.glb", label: "Interactive 3D CAD: Full Assembly with Spray Wand" },
      { type: "video", src: "assets/projects/power-cleaner-cad-model/Power_Cleaner_Wand_Animation.mp4", label: "Exploded Animation: Spray Wand" },
      { type: "video", src: "assets/projects/power-cleaner-cad-model/Power_Cleaner_Wash_Bottle_Animation.mp4", label: "Exploded Animation: Soap Bottle" },
      { type: "image", src: "assets/projects/power-cleaner-cad-model/inside-view.png", label: "Inside the Housing: Ribs, Screw Posts, and Simplified Internals" },
      { type: "image", src: "assets/projects/power-cleaner-cad-model/exploded-view.png", label: "Exploded View with 22 Main Parts" },
      { type: "model", src: "assets/projects/power-cleaner-cad-model/power_cleaner_wand_exploded.glb", label: "Interactive 3D CAD: Exploded View (22 Main Parts)" },
      { type: "model", src: "assets/projects/power-cleaner-cad-model/power_cleaner_wash_bottle.glb", label: "Interactive 3D CAD: Soap Bottle Configuration" },
      { type: "pdf", src: "assets/projects/power-cleaner-cad-model/power-cleaner-engineering-drawings.pdf", label: "Engineering Drawings, 16 Sheets" },
      { type: "image", src: "assets/projects/power-cleaner-cad-model/cordless-powercleaner1.jpg", label: "The Real Unit" }
    ],

    attachments: [
      { label: "Engineering Drawings (.pdf)", src: "assets/projects/power-cleaner-cad-model/power-cleaner-engineering-drawings.pdf" },
      { label: "CAD Files and Drawings (Google Drive)", src: "https://drive.google.com/drive/folders/17i7bI6iEFLhvOIJzZPWwP_9PMgufyOaG?usp=drive_link" }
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
Aerospace structures must be strong and light because every extra kilogram costs fuel. I analyzed three truss layouts (16 m span, 100 kN center load, pin-and-roller supports) across <strong>60 parametric cases</strong> using two independent methods: hand-derived virtual work in MATLAB and beam FEA in ANSYS Static Structural.
</p>

<h3>Truss Layout Comparison (16 m Span, 100 kN Load)</h3>
<table>
  <thead>
    <tr><th>Truss Layout</th><th>Center Deflection</th><th>Peak Axial Stress</th><th>Notes</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Pratt Truss</strong></td><td><strong>5.94 mm</strong> (lowest)</td><td><strong>50.93 MPa</strong> (tied lowest)</td><td>Best overall stiffness &amp; stress performance</td></tr>
    <tr><td><strong>Warren Truss</strong></td><td>6.45 mm</td><td>58.81 MPa (15% higher)</td><td>Shorter 3.46 m depth and no vertical members</td></tr>
    <tr><td><strong>Flat Truss</strong></td><td>6.96 mm</td><td>50.93 MPa (tied lowest)</td><td>Highest deflection across the three layouts</td></tr>
  </tbody>
</table>

<h3>Parametric Study &amp; Validation Summary</h3>
<table>
  <thead>
    <tr><th>Metric / Sweep</th><th>Finding</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>MATLAB vs. ANSYS Agreement (60 cases)</strong></td><td><strong>&lt; 2% error</strong> in deflection and <strong>&lt; 0.1% error</strong> in stress</td></tr>
    <tr><td><strong>Materials (3 aerospace alloys)</strong></td><td>ASTM A36 steel was stiffest; Ti-6Al-4V titanium carried <strong>3.5× more load</strong> before yielding than steel (1,728 kN vs. 491 kN), alongside 6061-T6 aluminum</td></tr>
    <tr><td><strong>Cross-Section Size (4 sizes, 2 shapes)</strong></td><td>Doubling member size (15 → 30 mm) cut both deflection and stress by ~<strong>75%</strong> at 4× material cost</td></tr>
  </tbody>
</table>

<h3>Workflow</h3>
<ul>
  <li><strong>Analytical Solver (MATLAB):</strong> Built a general method-of-joints + unit-load (virtual work) solver to find every member force, center deflection, and critical yield load (script developed with AI assistance, then reviewed and validated against FEA).</li>
  <li><strong>FEA &amp; Reporting (ANSYS):</strong> Modeled all 60 cases across 3 layouts, 3 materials, 4 stiffness values, and circular/square sections in ANSYS Workbench, then cross-checked percent error and documented findings in a technical paper and presentation.</li>
</ul>

<h3>Key Engineering Insights</h3>
<ul>
  <li><strong>Stiffness and strength are separate properties.</strong> Changing Young's modulus changed deflection while leaving stress identical in a statically determinate truss—steel was stiffest, titanium was strongest.</li>
  <li><strong>Geometry routes load.</strong> With identical members and material, the Warren truss carried 15% higher peak stress purely due to diagonal layout and shorter depth.</li>
  <li><strong>Normalize shape gains by area.</strong> Square sections looked 21.5% better than circular ones, largely because they carry 27% more cross-sectional area.</li>
  <li><strong>Know model limits.</strong> This study excluded structural self-weight and compressive Euler buckling—both essential next steps for aerospace sizing.</li>
</ul>

<h3>Tools &amp; Methods</h3>
<ul>
  <li>ANSYS Workbench (Static Structural, beam elements), MATLAB, method of joints, virtual work deflection, yield-load scaling</li>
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