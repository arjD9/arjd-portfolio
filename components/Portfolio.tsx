'use client'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from 'next/font/google'

const display = Shippori_Mincho({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display' })
const sans = Zen_Kaku_Gothic_New({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-sans' })

const D = { fontFamily: "var(--font-display), 'Yu Mincho', 'Hiragino Mincho ProN', Georgia, serif" }
const S = { fontFamily: 'var(--font-sans), system-ui, sans-serif' }
const ZH = { fontFamily: "'Noto Serif SC', 'Songti SC', 'Yu Mincho', 'Hiragino Mincho ProN', 'SimSun', serif" }

/* ─── DATA ──────────────────────────────────────────────────── */

const EMAIL = 'adindiga@uwaterloo.ca'
const LINKEDIN = 'https://www.linkedin.com/in/arjundindigal'
const RESUME = '/Arjun%20Dindigal.pdf'

// The quote under your name on the home page. Change the text or the name here.
// 'original' is optional text in the original language shown large above the English (delete the line for none).
// 'highlight' is the part shown in red. It must be exact words from the text (or leave it empty for none).
const QUOTE = {
  original: '勝人者有力，自勝者強',
  text: 'He who overcomes others is strong; he who overcomes himself is mighty.',
  highlight: 'he who overcomes himself is mighty',
  by: 'Laozi · Tao Te Ching, ch. 33 · trans. Legge',
}

type Experience = { id: string; company: string; role: string; year: string; date: string; location: string; bullets: string[] }

const EXPERIENCES: Experience[] = [
  {
    id: 'linamar-toronto', company: 'Linamar Corporation', role: 'Mechanical Design Engineering Intern, Automation & Tooling', year: '2026 –',
    date: 'Sept 2026 – Present', location: 'Toronto, ON',
    bullets: [
      'Designed and released 5 EOAT systems and 3 production fixtures for ABB robotic welding and automation cells.',
      'Supported the design and integration of 8+ mechanical assemblies, resolving design, interference, and packaging constraints.',
      'Performed structural, payload, and mounting analyses to validate tooling against robot and application requirements.',
      'Generated CAD models, GD&T drawings, BOMs, and manufacturing documentation for fabrication and integration.',
      'Supported commissioning, troubleshooting, and deployment of production equipment with cross-functional teams.',
    ],
  },
  {
    id: 'watonomous', company: 'WATonomous', role: 'Mechanical Engineer, Humanoid Team', year: '2026 –',
    date: 'May 2026 – Present', location: 'Waterloo, ON',
    bullets: [
      'Designed humanoid arm and forearm assemblies in Onshape, applying GD&T and FEA before fabrication.',
      'Performed actuator selection and sizing using torque, packaging, backdrivability, and range-of-motion requirements.',
      'Built and tested 3D-printed prototypes to validate joint geometry, component fit, and mechanical integration.',
      'Integrated hardware across mechanical, electrical, and ROS 2 interfaces, resolving issues through structured validation testing.',
    ],
  },
  {
    id: 'linamar', company: 'Linamar Corporation', role: 'Mechanical Design Engineering Intern', year: '2026',
    date: 'Jan 2026 – May 2026', location: 'Guelph, ON',
    bullets: [
      'Designed and validated 10+ production fixtures using SolidWorks, GD&T, and DFMA principles.',
      'Reduced cycle times by 20–40 seconds per operation through fixture redesigns and ergonomic process improvements.',
      'Reverse engineered failed electromechanical and robotic components, releasing replacement hardware to restore production uptime.',
      'Reduced defective parts by 10%+ through fixture redesigns, cycle studies, and improved part-handling methods.',
      'Delivered designs from concept through fabrication, validation, and production deployment.',
    ],
  },
  {
    id: 'rocketry', company: 'Waterloo Rocketry', role: 'Mechanical Engineer', year: '2025',
    date: 'Aug 2025 – Jan 2026', location: 'Waterloo, ON',
    bullets: [
      'Built test fixtures and camera systems for 10+ static engine tests with real-time telemetry.',
      'Designed 3D-printed enclosures and support structures for harsh testing environments.',
      'Assembled and calibrated propulsion systems within 5% of predicted thrust.',
    ],
  },
  {
    id: 'pratyin', company: 'Pratyin Infotech Consulting', role: 'Software Development Intern', year: '2025',
    date: 'May 2025 – Aug 2025', location: 'Toronto, ON',
    bullets: [
      'Java + FastAPI integration syncing 5,000+ invoices with 99.7% accuracy.',
      'Automated Python data pipelines processing 200,000 records/month, cutting manual work by 20%.',
      'Shipped 2 production-ready features in 2 months, zero critical bugs deployed.',
    ],
  },
]

type Group = { label: string; imgs: string[]; captions?: string[] }
type Block = { title: string; imgs: string[]; captions?: string[]; text: string }

type Item = {
  id: string
  name: string
  line: string
  meta?: string
  status?: string
  detail: string
  imgs: string[]
  captions?: string[]
  note?: string
  groups?: Group[]
  blocks?: Block[]
  facts?: [string, string][]
  video?: string | null
  parts?: Item[]
}

// ─── ADD NEW PARTS HERE ──────────────────────────────────────
// 1. Drop photos into /public/images/prints/
// 2. Copy one object below, paste at the end, update id / name / line / detail / imgs
const PARTS: Item[] = [
  {
    id: 'p1', name: 'Custom Keychain', line: 'Aluminum · Plastic', meta: 'Aluminum · Plastic',
    detail: 'Designed and manufactured a custom aluminum keychain assembly from concept to production by developing detailed CAD models and engineering drawings, then machining the components using manual mill and lathe operations. Applied GD&T principles, precision drilling, tapping, deburring, and assembly techniques while maintaining dimensional accuracy, manufacturability, and high-quality surface finishes throughout the fabrication process.',
    imgs: ['/images/prints/keychain-01.jpeg', '/images/prints/keychain-02.jpeg', '/images/prints/keychain-03.png', '/images/prints/keychain-04.png', '/images/prints/keychain-05.png', '/images/prints/keychain-06.png', '/images/prints/keychain-07.png'],
  },
  {
    id: 'p2', name: 'Spring Holder', line: 'Aluminum · Plastic', meta: 'Aluminum · Plastic',
    detail: 'Designed a wall-mounted spring holder assembly in SolidWorks to improve operator accessibility and reduce production cycle time by enabling faster spring retrieval at the workstation. Developed a two-component design with threaded fastening features and coordinated with the tool room on manufacturing tolerances, fitment, and fabrication considerations to ensure reliable assembly, durability, and manufacturability in a production environment.',
    imgs: ['/images/prints/springholder-01.jpg', '/images/prints/springholder-02.jpg', '/images/prints/springholder-03.jpg', '/images/prints/springholder-04.jpg'],
  },
  {
    id: 'p3', name: 'Shaft Holder', line: 'PETG', meta: 'PETG',
    detail: 'Designed and developed a wall-mounted shaft holder to improve workplace organization and operator efficiency by keeping critical components directly at the workstation. Modeled the assembly in SolidWorks and manufactured it using PETG 3D printing, optimizing the design for durability, ease of installation, and practical use within a production environment.',
    imgs: ['/images/prints/shaftholder-01.jpg', '/images/prints/shaftholder-02.jpg', '/images/prints/shaftholder-03.jpg'],
  },
  {
    id: 'p4', name: 'Sanding Ring', line: 'PETG · Heat Treated 4140 Steel', meta: 'PETG · Heat Treated 4140 Steel',
    detail: 'Designed and developed a protective sanding ring fixture to prevent damage to welded shaft assemblies during post-weld finishing operations. Identified a recurring production issue where operators were scratching parts while sanding weld overlap areas, leading to scrap and increased costs. Iterated through 4–5 design revisions using rapid PETG 3D-printed prototypes before finalizing a production-ready solution that improved protection, usability, and overall manufacturing efficiency while reducing part damage and associated losses.',
    imgs: ['/images/prints/pturing-01.jpg', '/images/prints/pturing-02.jpg', '/images/prints/pturing-03.jpg', '/images/prints/pturing-04.jpg'],
  },
  {
    id: 'p5', name: 'Chuck Key Holder', line: 'PLA', meta: 'PLA',
    detail: 'Designed and manufactured a dedicated chuck key holder to improve workplace organization and accessibility within the shop environment. Created the model in SolidWorks and produced the final part using high-infill PLA 3D printing to ensure durability and reliable daily use, eliminating clutter and preventing chuck keys from being misplaced or falling around the workstation.',
    imgs: ['/images/prints/chuckholder-01.jpg', '/images/prints/chuckholder-02.jpg'],
  },
  {
    id: 'p6', name: 'Gauge Holder', line: 'Carbon Fibre PLA', meta: 'Carbon Fibre PLA',
    detail: 'Designed a customizable gauge holder in SolidWorks to reduce tool loss and damage caused by operators frequently dropping or misplacing gauges on the production floor. Developed a parameterized design with adjustable gauge spacing based on total length requirements, allowing the model to be quickly modified and 3D printed in carbon fiber PLA for different gauge sizes while improving durability, organization, and manufacturing efficiency.',
    imgs: ['/images/prints/guageholder-01.jpg'],
  },
  {
    id: 'p7', name: 'Reverse Engineered Robotic Gripper', line: 'Steel', meta: 'Steel',
    detail: 'Reverse engineered a robotic arm gripper by taking precise measurements using vernier calipers and recreating the full assembly in SolidWorks to match existing geometry and functionality. Designed and manufactured a replacement gripper in aluminum using milling and machining processes to restore functionality while waiting for an official replacement, ensuring minimal downtime in production and maintaining operational continuity.',
    imgs: ['/images/prints/arm-01.jpg', '/images/prints/arm-02.jpeg'],
  },
  {
    id: 'p8', name: 'Temperature Sensor Holder', line: 'PLA · FDM', meta: 'PLA · FDM',
    detail: 'Collaborated with a quality engineer to address an issue where temperature sensors were being improperly stored, causing washers to fall off and leading to inefficiencies and material loss. Measured the operation and sensor assembly using precision tools, then designed a universal temperature sensor holder in SolidWorks. Manufactured the solution using carbon fiber PLA 3D printing with over 25 slots to accommodate multiple sensor types, improving organization, reducing part loss, saving operator time, and providing a standardized storage solution for future use.',
    imgs: ['/images/prints/tempsensor-01.jpg', '/images/prints/tempsensor-02.jpg'],
  },
  {
    id: 'p9', name: 'Reverse Engineered Nozzle', line: 'Copper', meta: 'Copper',
    detail: 'A weld nozzle on a production line failed and the original drawing had incomplete dimensions, so I reverse engineered the part by taking measurements, performing calculations, and reconstructing the full geometry in SolidWorks. I then optimized the design to slightly reduce material usage while maintaining functionality, created a complete manufacturing drawing for the machine shop, and coordinated fabrication. The replacement weld nozzle was produced and returned to service within one day, minimizing downtime and restoring production quickly.',
    imgs: ['/images/prints/nozzle-01.jpg', '/images/prints/nozzle-02.jpg'],
  },
  {
    id: 'p10', name: 'Chuck Key Organization Plate', line: 'Carbon Fibre PLA', meta: 'Carbon Fibre PLA',
    detail: 'Identified an organization issue on a weld line where chuck keys for different operations were frequently misplaced, leading to downtime and inefficiency. Designed and 3D printed carbon fiber PLA organization plates for three distinct operations, incorporating engraved labels for clear identification and structured storage. The solution improved tool organization, reduced lost equipment, and made it easier for operators to quickly return chuck keys to the correct location, increasing overall workflow efficiency.',
    imgs: ['/images/prints/organization-01.jpg', '/images/prints/organization-02.jpg', '/images/prints/organization-03.jpg', '/images/prints/organization-04.jpg'],
  },
  {
    id: 'p11', name: 'Pinion Housing', line: 'Delrin', meta: 'Delrin',
    detail: 'Designed a pinion holder in SolidWorks and manufactured it from Delrin to improve the safe handling and transportation of pinions on the shop floor. The holder was integrated onto a cart-based system to allow operators to move multiple pinions efficiently between workstations while preventing damage, improving organization, and reducing handling time during production.',
    imgs: ['/images/prints/pinionholder-01.jpeg', '/images/prints/pinionholder-02.jpeg', '/images/prints/pinionholder-03.jpeg'],
  },
  {
    id: 'p12', name: 'Ring Gear Housing', line: 'ABS', meta: 'ABS',
    detail: 'Designed and 3D printed ABS holders for two different ring gear challenge parts to improve organization and handling on the weld machine. The holders were engineered to fit precisely within an existing enclosure and included a sliding, snug-fit geometry to securely locate the ring gears during operation. ABS was selected for its heat resistance due to elevated part temperatures during production, reducing scattering, improving workflow efficiency, and ensuring consistent, repeatable part placement on the machine.',
    imgs: ['/images/prints/rdmptuholder-01.jpg', '/images/prints/rdmptuholder-02.jpg', '/images/prints/rdmptuholder-03.jpg', '/images/prints/rdmptuholder-04.jpg'],
  },
]

// EOAT photos live in /public/eoat/
const EOAT_GROUPS: Group[] = [
  { label: 'EOAT 1', imgs: ['/eoat/eoat-1-1.png', '/eoat/eoat-1-2.png'] },
  { label: 'EOAT 2', imgs: ['/eoat/eoat-2-1.png', '/eoat/eoat-2-2.png'] },
  { label: 'EOAT 3', imgs: ['/eoat/eoat-3-1.png', '/eoat/eoat-3-3.png'] },
  { label: 'EOAT 4', imgs: ['/eoat/eoat-4-1.png', '/eoat/eoat-4-2.png'] },
  { label: 'EOAT 5', imgs: ['/eoat/eoat-5-1.png', '/eoat/eoat-5-2.png'] },
]

// Reject slide photos live in /public/slide/ (v1-01.png ... v1-14.png, v2-01.png ... v2-15.png)
const REJ = (v: string, from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => `/slide/${v}-${String(from + i).padStart(2, '0')}.png`)

const REJECT_BLOCKS: Block[] = [
  {
    title: 'v1 · Frame',
    imgs: REJ('v1', 1, 4),
    captions: ['v1 · Frame (weldment)', 'v1 · Frame (weldment)', 'v1 · Frame (weldment)', 'v1 · Frame (weldment)'],
    text: 'The slide needs something solid to sit on. It has to be held at the head of the four conveyors, in the right position under the EOAT, and it has to carry the weight of the slide plus the repeated impact of parts landing on it. That is the job of the frame.\n\nI designed it as a welded steel frame using the weldments tools in CAD. Building it from structural members this way lets the frame be laid out as a skeleton of beams, with the lengths, joints and cut list generated from the model, which keeps the drawing package consistent with the geometry. The frame has base plates at the feet, which give it a flat footprint to locate and fix it to the floor, and mounting tabs at the top, which are the points the slide attaches to.\n\nThe frame itself is not where the wear happens. It is a rigid support, so a welded steel structure is a sensible choice for it. The part of the system that is exposed to sliding parts and repeated impact is the slide, and that is where the design concerns in version 1 ended up.',
  },
  {
    title: 'v1 · Curved chute slide',
    imgs: REJ('v1', 5, 9),
    captions: ['v1 · Base sheet and side walls', 'v1 · Curved chutes', 'v1 · Chute layout, top view', 'v1 · Chute layout, front view', 'v1 · Base sheet, underside'],
    text: 'The job of the slide is to take parts released by the EOAT and guide each one onto the correct conveyor. The EOAT drops parts onto the slide, gravity moves them down it, and the geometry steers them sideways into one of four lanes, one for each conveyor.\n\nIn version 1 the lanes were formed by curved chutes. The chutes were made from sheet metal and welded onto a sheet metal base, with side walls to keep parts on the slide, and the base then attached to the frame. The curves are what do the steering. They gradually move a part from where it lands under a gripper toward the lane that feeds its conveyor, which avoids abrupt changes in direction. The whole design was based on one assumption: that the EOAT could drop three parts at once, one from each of its three grippers.\n\nI also had two concerns about how this slide was built, and they only became more important as I thought about how it would be used. First, wear. Parts sliding over thin sheet metal, over and over, wear the surface, and the sheet had no protection. Second, repair. Because the chutes were welded onto the sheet, if something went wrong we would have had to cut it apart and reweld a new sheet, which means more downtime and more welding work every time. Neither concern was about whether the design worked on day one. They were about whether it would stay working and be easy to fix.',
  },
  {
    title: 'v1 · Assembly',
    imgs: REJ('v1', 10, 14),
    captions: ['v1 · Assembly with EOAT and conveyors', 'v1 · Assembly with EOAT and conveyors', 'v1 · Frame and assembly', 'v1 · Side view', 'v1 · Top view with EOAT grippers'],
    text: 'The assembly shows how everything fits together: the frame, the slide mounted on it, the four conveyors running away from the bottom of the slide, and the EOAT with its three grippers positioned above the top of it. Building the full assembly was important because it let me check how the slide lined up with the conveyors and with the gripper positions, not just whether it worked as a standalone part.\n\nThe assembly is also where the real problem became clear. The EOAT has three grippers, but there are four conveyors and four chutes. When all three grippers release at once, the parts cannot be spread evenly across four lanes. The centre of the slide always receives the most load. One drop pattern repeated over and over therefore does not stay balanced. Each cycle leaves the chutes slightly more uneven than the last, so by the end of the process the number of parts in each chute is always different. Evening that out is extra work, and extra work is extra cycle time.\n\nThis was not a geometry mistake that could be fixed by changing a curve. It was a mismatch between a three-gripper tool and a four-lane slide, and no single drop pattern of three could solve it. That is why the fix had to include the process, not just the slide.',
  },
  {
    title: 'Changing the process',
    imgs: [],
    text: 'Rather than keep adjusting the slide, I stepped back and treated it as a process problem. I worked with automation and a designer to come up with a different way of dropping parts that would reduce cycle time and keep the number of parts in each chute even.\n\nInstead of dropping three parts every cycle, the EOAT now follows a pattern that alternates between dropping three parts, two parts and one part at a time. The pattern repeats over a set of four cycles, and it is designed so that after those four cycles the number of parts in each chute is balanced. In other words, the imbalance that used to build up on every cycle is now cancelled out within every set of four, so it never accumulates.\n\nThis matters for two reasons. It removes the extra work of rebalancing the chutes, which is what was adding cycle time. And it changes what the slide has to do: with drops of different sizes landing in different places, the slide no longer needs curved chutes steering three parts at once. That opened the door to a simpler mechanical design, which is what version 2 is.',
  },
  {
    title: 'v2 · Frame',
    imgs: REJ('v2', 1, 3),
    captions: ['v2 · Frame (weldment)', 'v2 · Frame (weldment)', 'v2 · Frame (weldment)'],
    text: 'The version 2 frame does the same job as before. It is a welded steel weldment that holds the slide at the head of the four conveyors, with base plates at the feet and mounting tabs at the top. The frame was modelled with the weldments tools again, and it is kept as a rigid support while the changes in version 2 focus on the parts of the slide that wear and need to be serviced.',
  },
  {
    title: 'v2 · Base sheet and side sheets',
    imgs: REJ('v2', 4, 8),
    captions: ['v2 · Base sheet with side sheets', 'v2 · Base sheet with wedges', 'v2 · Base sheet, top view', 'v2 · Chute layout, front view', 'v2 · Base sheet, underside'],
    text: 'In version 2 the curved chutes were replaced by straight chutes on the sides. Straight chutes are simpler to make and simpler to understand, and with the new drop pattern they do not need to steer parts through a curve.\n\nThe side sheets are plasma nitrided. Plasma nitriding is a surface treatment that hardens the outer layer of the metal, which makes it much more resistant to wear. I used it on the side sheets because they are the surfaces that take the most contact from parts, and this directly addressed the wear concern I had with version 1. The base underneath stays as a regular sheet, with the treated surfaces protecting the areas that see the most rubbing.\n\nI also ran FEA on the base sheet. The goal was to find out how much load it could take, and to validate it against cyclic stress. The cyclic part matters because the slide is not loaded once. It sees a drop every cycle, so a sheet that is strong enough for a single load could still crack from fatigue over many repeats. The base sheet also has holes for the bolts that hold the wedges, so the analysis was a way of confirming it would stay sound with those features in it.',
  },
  {
    title: 'v2 · Wedges',
    imgs: REJ('v2', 9, 10),
    captions: ['v2 · Wedge', 'v2 · Wedge, side view'],
    text: 'Where version 1 had curved chutes welded into the middle of the sheet, version 2 has triangle wedges that bolt on. The wedges sit in the middle of the slide and split the flow into lanes, working with the straight chutes on the sides to divide the width into four.\n\nThe important change is that they bolt on. In version 1, if the middle of the slide was damaged or worn, the fix was to reweld a new sheet. Now, if a wedge wears or something goes wrong with one, you unbolt it and replace the wedge, and the process carries on. There is no cutting, no rewelding, and no need to replace the whole slide. The part that is most likely to need replacing is designed to be the easiest part to replace.\n\nI ran FEA on the wedges to check bending and the other loads they see. Each wedge is a protruding feature that parts hit as they come down the slide, so I wanted to confirm it would hold up to that without bending, and to choose the geometry on the basis of the analysis, not guesswork.',
  },
  {
    title: 'v2 · Assembly',
    imgs: REJ('v2', 11, 15),
    captions: ['v2 · Assembly with EOAT and conveyors', 'v2 · Assembly with EOAT and conveyors', 'v2 · Frame and assembly', 'v2 · Side view', 'v2 · Front view with EOAT grippers'],
    text: 'The version 2 assembly has the same layout as version 1: the frame, the slide, the four conveyors below it, and the EOAT with its three grippers above. What has changed is how they work together.\n\nThe slide now works hand in hand with the new drop pattern. The EOAT drops three parts, then two, then one, in a repeating set of four cycles, and the straight chutes and wedges feed those parts into the four conveyors so that the chutes finish every set of four cycles with an even number of parts. The result is a system that cuts cycle time and keeps the loading of the chutes balanced, in a slide that is simpler to build, protected against wear, and quick to repair.',
  },
  {
    title: 'v1 to v2 at a glance',
    imgs: [],
    text: 'Process: three drops every cycle became an alternating pattern of 3, 2 and 1 part drops over a set of four cycles, so the chutes end up balanced and the rebalancing work that added cycle time goes away.\n\nChutes: curved welded chutes became straight chutes on the sides with bolt-on triangle wedges in the middle.\n\nWear: unprotected sheet became plasma nitrided side sheets that protect the surface where parts rub.\n\nRepair: if something went wrong, a new sheet had to be rewelded. Now you replace the wedges.\n\nValidation: FEA on the base sheet for load and cyclic stress, and on the wedges for bending.',
  },
  {
    title: 'Design and documentation',
    imgs: [],
    text: 'I handled this project from concept all the way through to drawings. That started with understanding the problem and sketching how parts could be guided from the EOAT to the conveyors, then building the frame as a weldment and modelling the sheet and the wedges, and putting everything together in a full assembly to check fit against the EOAT and the conveyors.\n\nFrom there I ran the FEA described above on the base sheet and the wedges, and used the results to confirm the design before it was made. Once the design was settled I produced the technical drawings for the parts and the assembly so that the frame, the sheet and the wedges could be fabricated and put together.\n\nThroughout, I worked with automation and a designer, especially on the process change, because the answer to the problem was split between how the EOAT drops parts and how the slide receives them. Version 2 is the result of treating those two as one problem.',
  },
]

const PROJECTS: Item[] = [
  {
    id: 'tendon', name: 'Tendon-Driven Robotic Forearm & Hand',
    line: 'Five-actuator underactuated hand with fingertip force feedback and a custom joint characterization rig',
    status: 'In progress · Oct 2026 – Present',
    meta: 'SolidWorks · FEA · ESP32 · MATLAB · Python · Tendon routing · Underactuated design · Force sensing · Closed-loop grip control · Test fixture design · Backlash & repeatability analysis · Additive manufacturing',
    detail: 'An ongoing project to design a modular tendon-driven robotic forearm and hand with five servo actuators housed in the forearm and independently controlled fingers. Each long finger has three joints but a single flexion tendon, so motion is coordinated by tendon routing, joint stiffness, mechanical stops, elastic return bands, and contact with the object. This keeps the hand anthropomorphic without a motor per joint, and it makes the tendon transmission the central design problem: routing paths, PTFE guides, spool geometry, and tendon pretension determine how much force and travel actually reach the fingertip, and lost motion from tendon stretch, joint clearance, and friction has to be designed out rather than tuned around. The forearm is designed as a serviceable product, with removable servo spools, adjustable tendon pretension, accessible fasteners, replaceable tendons and joint pins, and a removable electronics cover. Control runs on an ESP32 driving a PCA9685 PWM board from a dedicated servo supply with a shared ground, with calibrated open and closed limits per finger, rate-limited coordinated motion, and four programmed grasps: power, pinch, tripod, and hook.\n\nThe hand closes the loop with fingertip force sensing. A force-sensitive sensor in the thumb or index fingertip is filtered and calibrated against known masses, then used to detect contact and stop tendon tightening once the object is secured, so the hand adapts its grip to the object instead of crushing it. I am comparing open-loop and force-limited grasps on the same objects to measure what the feedback actually improves, and treating the sensor honestly as contact and grip feedback rather than a precision force gauge unless the calibration supports more.\n\nTo back the design with data, I am also building a compact joint characterization rig: a printed test jig with an interchangeable servo mount, a printed output arm, an adjustable mechanical load, and an AS5600 magnetic angle sensor reading the true output angle. An automated sweep commands positions in fixed increments in both directions and logs commanded versus measured angle to CSV for analysis in Python. The rig is used to quantify backlash, positioning error, step response, and repeatability of the actuators before they are committed to the hand, so actuator and transmission decisions are backed by measurements rather than assumptions.\n\nThe hand is being validated through iterative prototyping, grasp testing, and transmission-performance evaluation, with FEA on load-bearing components. Design targets include a closing time under 2 seconds, holding a 250 g object for 10 seconds, at least 80% success over 20 grasp attempts on three objects, 20 consecutive open-close cycles, and a tendon replacement time under 10 minutes. Measured results, CAD renders, and test footage will be added here as testing progresses.',
    imgs: ['/images/finger.jpeg', '/images/finger1.png', '/images/finger2.png'],
    captions: ['', 'v1 · Pointer finger', 'v1 · Hand assembly (in progress)'],
    facts: [['5', 'Servo actuators'], ['< 2 s', 'Target closing time'], ['250 g', 'Target hold, 10 s']],
  },
  {
    id: 'eoat', name: 'Die Casting EOAT',
    line: 'Five pneumatic clamping tools for sawing aluminum die castings, 10–15 lb saved per tool',
    meta: 'SolidWorks · FEA · ABB RobotStudio · Pneumatics · Sensing · Bolted assembly · Weight optimization',
    detail: 'Designed five end-of-arm tools at Linamar, one for each of five different aluminum die cast parts, that let a robot hold a casting rigidly while a saw cuts it. Sawing puts real load and vibration into the part, so the casting has to stay put in the clamps or the cut goes out of tolerance. Each tool also had to stay light enough for the robot payload, cheap to build, and able to fit and move inside the cell.\n\nThe tooling is aluminum and fastened entirely with bolts, a deliberate decision. It reduced cost and avoided welding, and welding aluminum also produces a chemical byproduct that I wanted out of the build. A bolted assembly is also easier to modify when a customer asks for a change.\n\nClamping was the central trade-off. I iterated between hydraulic and pneumatic clamping and settled on pneumatics, then sourced a pneumatic system able to hold an aluminum casting through a saw cut, with over 1,000 lb of clamping force. Clamping force is air pressure times piston area, so meeting it came down to cylinder size and mechanism, not just supply pressure. I also helped with the pneumatic layout, deciding how air is routed to the valves so all the clamps close at the same time, since a clamp that closes early can push or shift the casting before the others engage.\n\nI made the sensing decisions for each tool: how to detect when a clamp is on or off and when it is down or up, with each state sending a signal, plus an inductive sensor to detect part presence so the system knows a casting is in the tool before it clamps.\n\nThe design went through several rounds of customer requests, including a requirement for a certain kind of pneumatic system. EOAT 4 is a good example. The part comes in a left-hand and a right-hand version, and I first designed one EOAT to pick up both at the same time. That interfered with the nest and other tooling around it, so it was split into two EOATs, one for each hand.\n\nI ran FEA on the various clamps and on the base plate to confirm they held under clamping and cutting loads and to find material I could remove, which, together with weight calculations and optimization, saved roughly 10–15 lb per EOAT. I designed a frame to hold the tooling and distribute its weight, and used ABB RobotStudio to check how each tool looked on the robot and in the cell before anything was built.',
    imgs: [],
    note: 'For privacy reasons, photos of the customers\' parts being clamped can\'t be shown, so these galleries show the tooling only.',
    groups: EOAT_GROUPS,
    facts: [['5', 'EOATs, one per part'], ['1,000+ lb', 'Clamping force'], ['10–15 lb', 'Saved per tool']],
  },
  {
    id: 'reject', name: 'Reject Slide Conveyor',
    line: 'Slide that funnels rejected parts from a 3-gripper EOAT onto four conveyors, redesigned for even loading and easy repair',
    meta: 'SolidWorks · Weldments · Sheet metal · FEA · Cyclic stress · Plasma nitriding · Process design · Technical drawings',
    detail: 'When a part is rejected, it cannot continue down the line. It has to be taken out of the process and sorted onto one of four separate conveyors, and the end-of-arm tool that carries the parts has three grippers. The reject slide is the piece of hardware in between. It takes parts released by the EOAT and funnels them into the four conveyors.\n\nI designed the slide and owned the project from concept through the frame, the sheet and wedge parts, the full assembly, and the technical drawings. It went through two versions. The first one worked on the assumption that the EOAT could drop three parts at once, and that assumption turned out to be wrong in a way that no change to the slide alone could fix. That led to a change in the process itself, worked out with automation and a designer, and to a mechanical redesign in version 2 that is simpler, protected against wear, and quick to repair.\n\nEach stage is broken down below, with the photos first and the explanation underneath.',
    imgs: [],
    note: 'For privacy reasons, the customers\' parts can\'t be shown, so the images here show the slide, frame and tooling only.',
    blocks: REJECT_BLOCKS,
    facts: [['4', 'Conveyors fed'], ['3', 'EOAT grippers'], ['4 cycles', 'To a balanced count']],
  },
  {
    id: 'vex', name: 'Autonomous VEX Retrieval Bot',
    line: '15% mass reduction, 98% turn accuracy, 92% retrieval success',
    meta: 'SolidWorks · FEA · Gear train design · Drivetrain · Mass optimization · PID · Sensor fusion · C++',
    detail: 'Led the mechanical design of an autonomous retrieval robot built to acquire and place objects under tight time and performance constraints. The architecture was driven by a torque-versus-speed trade-off: I sized the drivetrain and elevator gear ratios against motor stall torque, target travel speed, and the lifted payload, then laid out the torque transmission path so loads went through supported shafts rather than cantilevered members. The custom chassis was iterated for stiffness-to-weight, with material removed from low-stress regions and kept around motor mounts, bearing supports, and the elevator column, achieving a 15% mass reduction without measurable loss of rigidity. Weight distribution and centre of gravity were tuned to keep traction consistent and prevent tipping during elevator extension. Over 8 custom components were designed in CAD, with hole patterns and shaft clearances toleranced for repeatable assembly and low-friction rotation. On the controls side, PID loops and sensor fusion closed the loop on motion, giving 98% turn accuracy and 92% retrieval success across repeated trials, and mechanical backlash and chassis flex were treated as controls-relevant error sources rather than tuned around.',
    imgs: ['/images/vex-01.jpg', '/images/vex-02.jpeg', '/images/vex-03.jpeg', '/images/vex-04.jpg', '/images/vex-05.jpg', '/images/vex-06.jpg', '/images/vex-07.jpg', '/images/vex-08.jpg', '/images/vex-09.jpg'],
    video: 'https://www.youtube.com/embed/U5MgGNN_4Jk?si=gar5LqpS8Pg7ZvK1',
    facts: [['15%', 'Mass reduction'], ['98%', 'Turn accuracy'], ['92%', 'Retrieval success']],
  },
  {
    id: 'cart', name: 'Reverse Engineered Regress Cart',
    line: '100+ kg industrial cart rebuilt for manufacture: DFMA, waterjet-cut, GD&T-documented',
    meta: 'SolidWorks · FEA · DFMA · GD&T · Tolerance stack-up · Waterjet · Weldment design',
    detail: 'Reverse engineered a 100+ kg production cart in active use and redesigned it around DFMA to cut part count, assembly time, and fabrication cost. I measured the existing unit and rebuilt it in SolidWorks, then ran multiple revisions focused on load path, joint design, and ease of assembly. The redesign used waterjet-cut plate with self-locating tab-and-slot features, so parts register to each other during assembly and reduce reliance on fixturing and operator judgment. I accounted for waterjet kerf and edge taper when setting hole and slot tolerances, and called out critical datums and fits in GD&T manufacturing drawings so the machinists could produce parts that assembled first time. Fastener selection and joint layout were chosen to keep the structure serviceable. Ergonomics were treated as a design requirement: handle height and placement, wheel layout, and access points were set around technician use. I worked directly with the machine shop on nesting, material, and fabrication sequence, producing a cart with fewer parts, faster assembly, and structural integrity under industrial loading.',
    imgs: ['/images/cart-01.jpg', '/images/cart-02.jpg', '/images/cart-03.png', '/images/cart-04.jpg'],
    video: 'https://www.youtube.com/embed/2CA7vmuQ3vw',
    facts: [['100+ kg', 'Cart redesigned']],
  },
  {
    id: 'gauge', name: 'Runout Gauge',
    line: 'Bearing-supported inspection gauge, CMM-validated and deployed to production',
    meta: 'SolidWorks · GD&T · Tolerance stack-up · Metrology · CMM correlation · Bearing fits · FDM prototyping · Machining',
    detail: 'Designed an in-process runout gauge for the Linamar shop floor to replace a slower, less repeatable inspection method. The first concept rotated the part directly on a gear surface, which introduced surface-induced vibration and inconsistent readings. I redesigned it around a bearing-supported puck and housing, isolating rotation from the gear geometry and giving a smooth, repeatable datum axis. Roughly 8 custom components (housing, alignment features, bearing interfaces) were developed with the measurement chain in mind: bearing seat concentricity, datum alignment, and fit selection were controlled so the gauge\'s own error stayed a small fraction of the part tolerance it had to inspect. I prototyped in FDM to validate fit, ergonomics, and function cheaply before committing to metal, then machined the final version in aluminum for durability and dimensional stability on the floor, working with tool room machinists on manufacturability and achievable tolerances. Repeatability was verified by benchmarking against CMM data, and the gauge was deployed into live production, improving inspection reliability and cutting per-part inspection time.',
    imgs: ['/images/runout-01.jpeg', '/images/runout-02.jpeg', '/images/runout-03.jpg', '/images/runout-04.jpg', '/images/runout-05.jpg', '/images/runout-06.jpeg', '/images/runout-07.jpeg'],
    video: 'https://www.youtube.com/embed/CsTB8vzFzGU',
    facts: [['~8', 'Custom components'], ['Live', 'Deployed in production']],
  },
  {
    id: 'stairs', name: 'Welded Stairs',
    line: 'Welded steel access structure, designed from first principles and proof-loaded above design load',
    meta: 'SolidWorks Weldments · FEA · Structural analysis · Weld design · Load path · Proof testing · Fabrication drawings',
    detail: 'Designed a welded steel stair and platform system to give safe, ergonomic access to an industrial production line. I developed straight, L-shaped, and platform-based configurations in SolidWorks using weldment and sheet metal tools, comparing them on footprint, access, and material usage. The structural layout was done from first principles: stringer geometry, tread bracket spacing, and platform supports were sized by tracing the load path from tread to stringer to base, with attention to bending in the stringers and weld joint loading. Rise, run, and tread geometry were set for comfortable, repeatable stepping. I produced fabrication drawings with weld callouts, cut lists, and dimensioned assembly views, and coordinated with the weldment team on joint preparation, sequencing, and distortion control so the finished structure matched the model. The completed structure was physically load-tested above expected service conditions to validate it, then primed and painted for long-term corrosion protection in a plant environment.',
    imgs: ['/images/stairs-01.jpg', '/images/stairs-02.jpg', '/images/stairs-03.jpg', '/images/stairs-04.jpg', '/images/stairs-05.jpg', '/images/stairs-06.jpg', '/images/stairs-07.jpg', '/images/stairs-08.jpg', '/images/stairs-09.jpg', '/images/stairs-10.jpg', '/images/stairs-11.jpg'],
    facts: [['3', 'Layouts compared']],
  },
  {
    id: 'parts', name: 'Printed & Machined Parts',
    line: '12 production fixtures, holders, and rapid replacements across plastics and metals',
    meta: 'SolidWorks · DFMA · Material selection · FDM · Manual mill & lathe · Fits & tolerances · Reverse engineering',
    detail: 'A collection of fixtures, holders, and replacement components designed and made on the Linamar shop floor, each driven by a real production problem such as scrap, downtime, lost tooling, or operator handling. Material choice was part of each design: ABS where part temperatures required heat resistance, carbon fibre PLA and PETG where stiffness, wear, and durability mattered, Delrin for low-friction part handling, aluminum and copper for machined and weld-process components, and heat-treated 4140 steel where wear resistance was needed. Process selection followed the same logic: FDM for fast iteration and low-volume organizers, manual mill and lathe for functional hardware, with tolerances and fits chosen per part for press, snug, or clearance behaviour. Several parts were reverse engineered from failed or undocumented components to restore production quickly.',
    imgs: ['/images/prints/tempsensor-01.jpg'], parts: PARTS,
    facts: [['12', 'Parts designed and made']],
  },
]

// Cover image for each project tile on the Projects page. Change any of these to the photo you like best.
const COVERS: Record<string, string> = {
  tendon: '/images/finger1.png',
  eoat: '/eoat/eoat-1-1.png',
  reject: '/slide/v2-11.png',
  vex: '/images/vex-01.jpg',
  cart: '/images/cart-01.jpg',
  gauge: '/images/runout-01.jpeg',
  stairs: '/images/stairs-01.jpg',
  parts: '/images/prints/tempsensor-01.jpg',
}
const cover = (p: Item) => COVERS[p.id] ?? p.imgs[0]

// One-line result shown under each project tile on the Projects page.
const TAGS: Record<string, string> = {
  tendon: 'Five-actuator tendon-driven hand with fingertip force feedback',
  eoat: 'Five pneumatic clamping tools · 1,000+ lb clamp force · 10–15 lb saved each',
  reject: 'Slide feeding rejects onto four conveyors with a balanced 3-2-1 drop pattern',
  vex: '15% lighter · 98% turn accuracy · 92% retrieval success',
  cart: '100+ kg cart rebuilt for manufacture with DFMA and waterjet',
  gauge: 'CMM-validated runout gauge, deployed to production',
  stairs: 'Welded access structure, proof-loaded above design load',
  parts: '12 shop-floor fixtures, holders and rapid replacements',
}

const TOOLKIT = 'SolidWorks (Weldments, Sheet Metal, PDM, FEA), Fusion 360, Onshape, AutoCAD, Inventor, GD&T, DFMA, Machining, FDM/SLA, Fixture Design, Python, MATLAB, C/C++ (ESP32), Linux, Git, STM32, ROS'
const INTERESTS = 'Robotics, rocketry, manufacturing, triathlon, golf, lifting, photography'

const GYM_TRACKER_URL = 'https://docs.google.com/spreadsheets/d/1n55fCkjTbq4fRDdX-duE-72flZUlar5hGinjMlM436Y/view?usp=sharing'
const STRAVA_URL = 'https://www.strava.com/athletes/arjundindigal'
const SPOTIFY_URL = 'https://open.spotify.com/user/arjundindigal?si=d149e66474c34a82'

const DISCIPLINES = [
  ['Swim', 'Continuous swim technique, easy swim, aerobic swim'],
  ['Bike', 'Long, threshold, zone 2, aero lock'],
  ['Run', 'Tempo, long, brick run'],
  ['Strength', 'Anterior, posterior, upper'],
  ['Weekly volume', 'Around 10–15 hours per week'],
]

const PRS = [
  ['5K', '19:30'],
  ['10K', '42:00'],
  ['Half marathon', '1:31'],
  ['Marathon', '3:14'],
  ['IRONMAN 70.3', '5:42'],
]

const RACING = [
  ['IRONMAN Barcelona 140.6', 'October 3, 2027', 'Next race'],
  ['IRONMAN 70.3 La Quinta', 'December 6, 2026', 'Finished · 5:42'],
]

type Section = 'home' | 'about' | 'projects' | 'training'

// The page address (the part after #) decides what is shown, so the browser Back button works and every project
// has a link you can send: yoursite.com/#projects/eoat
type Route = { section: Section; project?: string; part?: string }
const SECTIONS: string[] = ['home', 'about', 'projects', 'training']
const parse = (hash: string): Route => {
  const [s = '', project, part] = hash.replace(/^#/, '').split('/')
  if (!SECTIONS.includes(s) || s === 'home') return { section: 'home' }
  return s === 'projects' ? { section: 'projects', project, part } : { section: s as Section }
}

/* ─── SMALL PIECES ──────────────────────────────────────────── */

const muted = 'text-[#86837b]'
const boxCls = 'rounded-xl border border-[#e8e4dc]/20 px-4 py-2 transition-colors duration-200 hover:border-[#e8e4dc]/55 hover:bg-[#e8e4dc]/[0.05]'
const linkCls = 'underline decoration-[#e8e4dc]/20 underline-offset-[5px] transition-colors duration-200 hover:decoration-[#e8e4dc]/70'

// A small red seal (hanko) in the Japanese signature-stamp style. Change the character to anything you like.
function Seal({ size = 28 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="inline-flex flex-shrink-0 select-none items-center justify-center rounded-[3px] leading-none text-[#050505]"
      style={{ width: size, height: size, fontSize: size * 0.62, background: '#c8503f', fontFamily: "var(--font-display), 'Yu Mincho', 'Hiragino Mincho ProN', 'Noto Serif JP', serif" }}
    >
      匠
    </span>
  )
}

function Dot() {
  return <span aria-hidden className="mr-2 inline-block h-[5px] w-[5px] rounded-full align-middle" style={{ background: '#c8503f' }} />
}

// A faint, slowly turning ensō (open brush circle) behind the page.
function Enso() {
  const mask = 'conic-gradient(from 30deg, transparent 0deg, transparent 24deg, #000 80deg, #000 360deg)'
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-screen overflow-hidden">
      <div
        className="enso absolute -right-44 top-20 h-[460px] w-[460px] rounded-full border-[1.5px] border-[#e8e4dc]/[0.07] md:-right-20"
        style={{ WebkitMaskImage: mask, maskImage: mask }}
      />
    </div>
  )
}

function Back({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`mb-16 text-[13px] transition-colors duration-200 hover:text-[#e8e4dc] ${muted}`} style={S}>
      ← {label}
    </button>
  )
}

function useSwipe(step: (d: number) => void) {
  const [x0, setX0] = useState<number | null>(null)
  return {
    onTouchStart: (e: React.TouchEvent) => setX0(e.touches[0].clientX),
    onTouchEnd: (e: React.TouchEvent) => {
      if (x0 === null) return
      const dx = e.changedTouches[0].clientX - x0
      if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1)
      setX0(null)
    },
  }
}

function Lightbox({ imgs, i, setI, alt, captions, onClose }: {
  imgs: string[]; i: number; setI: React.Dispatch<React.SetStateAction<number>>; alt: string; captions?: string[]; onClose: () => void
}) {
  const n = imgs.length
  const step = (d: number) => setI(c => (c + d + n) % n)
  const swipe = useSwipe(step)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') setI(c => (c - 1 + n) % n)
      else if (e.key === 'ArrowRight') setI(c => (c + 1) % n)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n])
  const caption = captions?.[i]
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]/95 px-4"
      onClick={onClose}
      {...swipe}
    >
      <button type="button" onClick={onClose} className={`absolute right-5 top-5 text-[13px] transition-colors hover:text-[#e8e4dc] ${muted}`} style={S}>Close ✕</button>
      <img
        src={imgs[i]}
        alt={caption || `${alt} ${i + 1}`}
        draggable={false}
        onClick={e => e.stopPropagation()}
        className="max-h-[78vh] max-w-full select-none rounded-xl border border-[#e8e4dc]/10 object-contain"
      />
      {caption && <p className={`mt-4 text-[12px] ${muted}`} style={S}>{caption}</p>}
      {n > 1 && (
        <div onClick={e => e.stopPropagation()} className={`mt-4 flex w-full max-w-[360px] items-center justify-between text-[12px] ${muted}`} style={S}>
          <button type="button" onClick={() => step(-1)} className="transition-colors hover:text-[#e8e4dc]">← Prev</button>
          <span>{i + 1} / {n}</span>
          <button type="button" onClick={() => step(1)} className="transition-colors hover:text-[#e8e4dc]">Next →</button>
        </div>
      )}
    </div>,
    document.body,
  )
}

function Gallery({ imgs, alt, captions }: { imgs: string[]; alt: string; captions?: string[] }) {
  const [i, setI] = useState(0)
  const [bad, setBad] = useState<Set<string>>(new Set())
  const [open, setOpen] = useState(false)
  const n = imgs.length
  const step = (d: number) => setI(c => (c + d + n) % n)
  const swipe = useSwipe(step)
  if (!n) return null
  const caption = captions?.[i]
  // The frame is invisible and has a fixed shape so the page never changes height when the photo changes; the outline is on the photo itself so it hugs the image exactly.
  // The current photo and its neighbours stay mounted, so switching is a crossfade between photos that are already loaded.
  const near = new Set([i, (i + 1) % n, (i - 1 + n) % n])
  return (
    <div className="mb-10">
      <div
        tabIndex={n > 1 ? 0 : undefined}
        role="group"
        aria-label={`${alt} photos`}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) }
          else if (e.key === 'ArrowRight') { e.preventDefault(); step(1) }
        }}
        className="relative aspect-[4/3] w-full touch-pan-y rounded-xl outline-none focus-visible:ring-1 focus-visible:ring-[#c8503f]/60"
        {...swipe}
      >
        {imgs.map((src, k) => {
          if (!near.has(k)) return null
          const active = k === i
          if (bad.has(src)) {
            return active ? (
              <div key={k} className={`absolute inset-0 flex items-center justify-center rounded-xl border border-[#e8e4dc]/10 text-[12px] ${muted}`} style={S}>Photo not found</div>
            ) : null
          }
          return (
            <img
              key={k}
              src={src}
              alt={active ? (caption || `${alt} ${k + 1}`) : ''}
              aria-hidden={!active}
              title={active ? 'Click to enlarge' : undefined}
              decoding="async"
              draggable={false}
              onClick={() => { if (active) setOpen(true) }}
              className={`absolute inset-0 m-auto h-auto max-h-full w-auto max-w-full select-none rounded-xl border border-[#e8e4dc]/10 transition-opacity duration-300 ease-out ${active ? 'cursor-zoom-in' : 'pointer-events-none'}`}
              style={{ opacity: active ? 1 : 0 }}
              onError={() => setBad(prev => new Set(prev).add(src))}
            />
          )
        })}
      </div>
      {captions && <p className={`mt-3 min-h-[18px] text-[12px] ${muted}`} style={S}>{caption}</p>}
      {n > 1 && (
        <div className={`mt-3 flex items-center justify-between text-[12px] ${muted}`} style={S}>
          <button type="button" onClick={() => step(-1)} className="transition-colors hover:text-[#e8e4dc]">← Prev</button>
          <span>{i + 1} / {n}</span>
          <button type="button" onClick={() => step(1)} className="transition-colors hover:text-[#e8e4dc]">Next →</button>
        </div>
      )}
      {open && <Lightbox imgs={imgs} i={i} setI={setI} alt={alt} captions={captions} onClose={() => setOpen(false)} />}
    </div>
  )
}

function Detail({ item }: { item: Item }) {
  return (
    <div className="fade">
      <h1 className="mb-2 text-[38px] font-light leading-[1.1] tracking-[0.01em]" style={D}>{item.name}</h1>
      {item.status && <p className={`mb-1 text-[12px] uppercase tracking-[0.16em] ${muted}`} style={S}><Dot />{item.status}</p>}
      {item.meta && <p className={`mb-10 text-[13px] ${muted}`} style={S}>{item.meta}</p>}
      {item.facts && (
        <div className="mb-10 grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-x-6 gap-y-5">
          {item.facts.map(([v, l]) => (
            <div key={l} className="border-t border-[#e8e4dc]/10 pt-3">
              <p className="text-[26px] font-light leading-none" style={D}>{v}</p>
              <p className={`mt-2 text-[11px] ${muted}`} style={S}>{l}</p>
            </div>
          ))}
        </div>
      )}
      <Gallery key={item.id} imgs={item.imgs} alt={item.name} captions={item.captions} />
      {item.video && (
        <div className="mb-10 aspect-video">
          <iframe
            src={item.video}
            title={item.name}
            className="h-full w-full"
            style={{ border: 0 }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
      <p className="whitespace-pre-line text-[14px] font-light leading-[1.8] text-[#b9b5ac]" style={S}>{item.detail}</p>
      {item.groups && (
        <div className="mt-14">
          {item.note && <p className={`mb-8 text-[12px] italic ${muted}`} style={S}>{item.note}</p>}
          {item.groups.map(g => (
            <div key={g.label}>
              <p className={`mb-3 text-[11px] uppercase tracking-[0.16em] ${muted}`} style={S}>{g.label}</p>
              <Gallery imgs={g.imgs} alt={g.label} captions={g.captions} />
            </div>
          ))}
        </div>
      )}
      {item.blocks && (
        <div className="mt-16">
          {item.note && <p className={`mb-12 text-[12px] italic ${muted}`} style={S}>{item.note}</p>}
          {item.blocks.map(b => (
            <section key={b.title} className="mb-16">
              <h2 className="mb-5 text-[24px] font-normal leading-tight" style={D}>{b.title}</h2>
              <Gallery imgs={b.imgs} alt={b.title} captions={b.captions} />
              <p className="whitespace-pre-line text-[14px] font-light leading-[1.8] text-[#b9b5ac]" style={S}>{b.text}</p>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

/* ─── HOME ──────────────────────────────────────────────────── */

function Home({ go }: { go: (s: Section) => void }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <div className="fade">
      <div className="mb-6 flex items-start justify-between gap-6">
        <h1 className="text-[56px] font-light leading-none tracking-[0.01em] md:text-[68px]" style={D}>Arjun Dindigal</h1>
        <span className="mt-2 hidden sm:block"><Seal /></span>
      </div>
      <div className="mb-12 space-y-1 text-[15px] font-light" style={S}>
        <p>Mechatronics Engineering</p>
        <p>University of Waterloo</p>
        <p className={muted}>Seeking summer 2027 opportunities</p>
      </div>
      <figure className="mb-24 border-l border-[#c8503f]/70 pl-5 md:pl-6">
        {QUOTE.original && (
          <p lang="zh" className="mb-4 text-[28px] font-normal leading-[1.3] tracking-[0.14em] text-[#e8e4dc] md:text-[38px]" style={ZH}>{QUOTE.original}</p>
        )}
        <blockquote
          className={`font-normal tracking-[0.01em] ${QUOTE.original ? 'text-[18px] leading-[1.55] text-[#b9b5ac] md:text-[21px]' : 'text-[24px] leading-[1.35] text-[#e8e4dc] md:text-[31px]'}`}
          style={D}
        >
          &ldquo;
          {QUOTE.highlight && QUOTE.text.includes(QUOTE.highlight)
            ? QUOTE.text.split(QUOTE.highlight).flatMap((part, i, arr) =>
                i < arr.length - 1
                  ? [part, <span key={i} style={{ color: '#c8503f' }}>{QUOTE.highlight}</span>]
                  : [part],
              )
            : QUOTE.text}
          &rdquo;
        </blockquote>
        <figcaption className={`mt-4 text-[11px] uppercase tracking-[0.18em] ${muted}`} style={S}>{QUOTE.by}</figcaption>
      </figure>

      <div className="mb-24">
        {EXPERIENCES.map(e => {
          const isOpen = open === e.id
          return (
            <div key={e.id}>
              <button
                onClick={() => setOpen(isOpen ? null : e.id)}
                aria-expanded={isOpen}
                className="group flex w-full items-baseline justify-between gap-6 py-3 text-left"
              >
                <span>
                  <span className="text-[22px] font-normal leading-tight transition-opacity duration-200 group-hover:opacity-50" style={D}>{e.company}</span>
                  <span className={`block text-[12px] font-light ${muted}`} style={S}>{e.role}</span>
                </span>
                <span className={`flex-shrink-0 text-[13px] font-light ${muted}`} style={S}>{e.year}</span>
              </button>
              {isOpen && (
                <div className="fade pb-6 pt-1">
                  <p className={`mb-3 text-[12px] ${muted}`} style={S}>{e.date} · {e.location}</p>
                  <ul className="space-y-2 text-[13px] font-light leading-[1.75] text-[#b9b5ac]" style={S}>
                    {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <nav className="flex flex-wrap gap-3 text-[13px] font-light" style={S}>
        <button onClick={() => go('about')} className={boxCls}>About</button>
        <button onClick={() => go('projects')} className={boxCls}>Projects</button>
        <button onClick={() => go('training')} className={boxCls}>Training</button>
        <a href={RESUME} target="_blank" rel="noreferrer" className={boxCls}>Resume</a>
        <a href={LINKEDIN} target="_blank" rel="noreferrer" className={boxCls}>LinkedIn</a>
        <a href={`mailto:${EMAIL}`} className={boxCls}>Email</a>
      </nav>
    </div>
  )
}

/* ─── ABOUT ─────────────────────────────────────────────────── */

function About({ go }: { go: (s: Section) => void }) {
  const rows = [
    ['Education', 'B.A.Sc. Mechatronics Engineering, University of Waterloo, 2025 – 2030'],
    ['Location', 'Waterloo / Toronto, ON'],
    ['Toolkit', TOOLKIT],
    ['Outside', INTERESTS],
    ['Contact', EMAIL],
  ]
  return (
    <div className="fade">
      <Back label="Arjun Dindigal" onClick={() => go('home')} />
      <h1 className="mb-10 text-[38px] font-light leading-[1.1] tracking-[0.01em]" style={D}>About</h1>
      <div className="mb-16 space-y-5 text-[14px] font-light leading-[1.85] text-[#b9b5ac]" style={S}>
        <p>
          I&rsquo;m a Mechatronics Engineering student focused on R&amp;D in robotics systems, with interests spanning
          mechanical design, electromechanics, perception, and software. I built my foundation through self-directed
          learning and hands-on co-ops, driven by curiosity for how complex systems are engineered end to end.
        </p>
        <p>
          My approach is rooted in experimentation and iteration: breaking problems down from first principles,
          building working prototypes, and refining through testing and failure.
        </p>
      </div>
      <dl className="text-[13px] font-light" style={S}>
        {rows.map(([k, v]) => (
          <div key={k} className="flex gap-8 border-t border-[#e8e4dc]/10 py-4">
            <dt className={`w-20 flex-shrink-0 ${muted}`}>{k}</dt>
            <dd className="leading-relaxed">{k === 'Contact' ? <a href={`mailto:${v}`} className={linkCls}>{v}</a> : v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/* ─── PROJECTS ──────────────────────────────────────────────── */

function Narrow({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-[640px]">{children}</div>
}

function Projects({ go, route, nav }: { go: (s: Section) => void; route: Route; nav: (path: string) => void }) {
  const project = PROJECTS.find(p => p.id === route.project) ?? null
  const part = project?.parts?.find(p => p.id === route.part) ?? null

  // Level 3: a single part
  if (project && part) {
    return (
      <Narrow>
        <Back label={project.name} onClick={() => nav(`projects/${project.id}`)} />
        <Detail item={part} />
      </Narrow>
    )
  }

  // Level 2: a project, or the parts grid
  if (project) {
    if (project.parts) {
      return (
        <Narrow>
          <div className="fade">
            <Back label="Projects" onClick={() => nav('projects')} />
            <h1 className="mb-4 text-[38px] font-light leading-[1.1] tracking-[0.01em]" style={D}>{project.name}</h1>
            {project.meta && <p className={`mb-6 text-[13px] ${muted}`} style={S}>{project.meta}</p>}
            {project.facts && (
              <div className="mb-8 grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-x-6 gap-y-5">
                {project.facts.map(([v, l]) => (
                  <div key={l} className="border-t border-[#e8e4dc]/10 pt-3">
                    <p className="text-[26px] font-light leading-none" style={D}>{v}</p>
                    <p className={`mt-2 text-[11px] ${muted}`} style={S}>{l}</p>
                  </div>
                ))}
              </div>
            )}
            <p className="mb-14 max-w-[520px] text-[14px] font-light leading-[1.8] text-[#b9b5ac]" style={S}>{project.detail}</p>
            <div className="grid grid-cols-2 gap-x-5 gap-y-9">
              {project.parts.map(p => (
                <button key={p.id} onClick={() => nav(`projects/${project.id}/${p.id}`)} className="group self-start text-left">
                  <div className="mb-3 aspect-square overflow-hidden rounded-xl border border-[#e8e4dc]/10 bg-[#0c0c0c] transition-colors duration-300 group-hover:border-[#e8e4dc]/45">
                    <img
                      src={p.imgs[0]}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      onError={e => { e.currentTarget.style.display = 'none' }}
                    />
                  </div>
                  <p className="text-[18px] font-normal leading-tight" style={D}>{p.name}</p>
                  <p className={`mt-0.5 text-[12px] font-light ${muted}`} style={S}>{p.line}</p>
                </button>
              ))}
            </div>
          </div>
        </Narrow>
      )
    }
    return (
      <Narrow>
        <Back label="Projects" onClick={() => nav('projects')} />
        <Detail item={project} />
      </Narrow>
    )
  }

  // Level 1: gallery of project tiles
  return (
    <div className="fade">
      <Back label="Arjun Dindigal" onClick={() => go('home')} />
      <h1 className="mb-12 text-[38px] font-light leading-[1.1] tracking-[0.01em]" style={D}>Projects</h1>
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
        {PROJECTS.map(p => (
          <button key={p.id} onClick={() => nav(`projects/${p.id}`)} className="group self-start text-left">
            <div className="mb-3 aspect-square overflow-hidden rounded-xl border border-[#e8e4dc]/10 bg-[#0c0c0c] transition-colors duration-300 group-hover:border-[#e8e4dc]/45">
              <img
                src={cover(p)}
                alt={p.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                onError={e => { e.currentTarget.style.display = 'none' }}
              />
            </div>
            <p className="text-[18px] font-normal leading-tight" style={D}>{p.name}</p>
            {p.status && <p className={`mt-1 text-[11px] uppercase tracking-[0.14em] ${muted}`} style={S}><Dot />{p.status.split(' · ')[0]}</p>}
            <p className={`mt-1 text-[12px] font-light leading-snug ${muted}`} style={S}>{TAGS[p.id] ?? p.line}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ─── TRAINING ──────────────────────────────────────────────── */

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="mb-16">
      <p className={`mb-4 text-[11px] uppercase tracking-[0.16em] ${muted}`} style={S}>{label}</p>
      {children}
    </section>
  )
}

function Training({ go }: { go: (s: Section) => void }) {
  const links = [
    ['Training tracker', GYM_TRACKER_URL],
    ['Strava', STRAVA_URL],
    ['Spotify', SPOTIFY_URL],
  ]
  return (
    <div className="fade">
      <Back label="Arjun Dindigal" onClick={() => go('home')} />
      <h1 className="mb-5 text-[38px] font-light leading-[1.1] tracking-[0.01em]" style={D}>Training</h1>
      <p className="mb-16 max-w-[440px] text-[14px] font-light leading-[1.85] text-[#b9b5ac]" style={S}>
        Outside of engineering I&rsquo;m at the gym, on a golf course, or training for races. Constant improvement keeps my headspace level.
      </p>

      <Block label="Personal records">
        <div>
          {PRS.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-6 border-t border-[#e8e4dc]/10 py-4">
              <p className="text-[20px] font-normal leading-tight" style={D}>{k}</p>
              <p className="text-[20px] font-light tabular-nums" style={D}>{v}</p>
            </div>
          ))}
          <div className="border-t border-[#e8e4dc]/10 pt-4">
            <a href={STRAVA_URL} target="_blank" rel="noreferrer" className={`text-[13px] font-light ${linkCls}`} style={S}>Full history on Strava</a>
          </div>
        </div>
      </Block>

      <Block label="Racing">
        <div>
          {RACING.map(([name, date, tag]) => (
            <div key={name} className="flex items-baseline justify-between gap-6 border-t border-[#e8e4dc]/10 py-4">
              <div>
                <p className="text-[20px] font-normal leading-tight" style={D}>{name}</p>
                <p className={`text-[12px] font-light ${muted}`} style={S}>{date}</p>
              </div>
              <span className={`flex-shrink-0 text-[12px] font-light ${muted}`} style={S}>{tag}</span>
            </div>
          ))}
        </div>
      </Block>

      <Block label="Ironman training">
        <div>
          {DISCIPLINES.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-6 border-t border-[#e8e4dc]/10 py-4">
              <p className="text-[20px] font-normal leading-tight" style={D}>{k}</p>
              <p className={`text-right text-[12px] font-light ${muted}`} style={S}>{v}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block label="Golf">
        <div className="mb-8 flex flex-wrap items-end gap-x-10 gap-y-4">
          <div>
            <p className={`text-[11px] ${muted}`} style={S}>Handicap</p>
            <p className="text-[64px] font-light leading-none" style={D}>8.6</p>
          </div>
          <p className="min-w-[200px] flex-1 text-[14px] font-light leading-[1.8] text-[#b9b5ac]" style={S}>
            Playing consistently for two years. A good way to take the load off and compete with friends, and easily one of my favourite hobbies.
          </p>
        </div>
        <div className="aspect-video bg-black">
          <iframe
            src="https://www.youtube.com/embed/4KbalLxFi04"
            title="Golf"
            className="h-full w-full"
            style={{ border: 0 }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </Block>

      <div className="flex flex-wrap gap-x-8 gap-y-2 text-[14px] font-light" style={S}>
        {links.map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" className={linkCls}>{label}</a>
        ))}
      </div>
    </div>
  )
}

/* ─── ROOT ──────────────────────────────────────────────────── */

export default function Portfolio() {
  const [route, setRoute] = useState<Route>({ section: 'home' })
  const [ready, setReady] = useState(false)

  // Read the address on load (so a shared link opens the right page) and follow the Back / Forward buttons.
  useEffect(() => {
    const sync = () => setRoute(parse(window.location.hash))
    sync()
    setReady(true)
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  const nav = (path: string) => {
    window.history.pushState(null, '', path ? `#${path}` : window.location.pathname + window.location.search)
    setRoute(parse(path))
    window.scrollTo({ top: 0 })
  }
  const go = (s: Section) => nav(s === 'home' ? '' : s)

  return (
    <div className={`${display.variable} ${sans.variable} relative min-h-screen overflow-x-hidden bg-[#050505] text-[#e8e4dc] antialiased`}>
      <Enso />
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } }
        .fade { animation: fadeUp .5s ease both }
        @keyframes ensoSpin { to { transform: rotate(360deg) } }
        .enso { animation: ensoSpin 240s linear infinite }
        @media (prefers-reduced-motion: reduce) { .enso { animation: none } .fade { animation: none } }
        ::selection { background: #c8503f; color: #050505 }
      `}</style>
      <main className="relative z-10 mx-auto flex min-h-screen max-w-[960px] flex-col px-6 pb-12 pt-24 md:pt-32">
        <div className="flex-1">
          {ready && route.section === 'home' && <Narrow><Home key="home" go={go} /></Narrow>}
          {ready && route.section === 'about' && <Narrow><About key="about" go={go} /></Narrow>}
          {ready && route.section === 'projects' && <Projects key="projects" go={go} route={route} nav={nav} />}
          {ready && route.section === 'training' && <Narrow><Training key="training" go={go} /></Narrow>}
        </div>
        <footer className={`mt-24 text-[11px] font-light ${muted}`} style={S}>© 2026 Arjun Dindigal</footer>
      </main>
    </div>
  )
}
