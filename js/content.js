/*
  ALL SITE CONTENT LIVES IN THIS FILE.
  ------------------------------------
  Edit text here, save, refresh the page. See README.md for how to add a project or photo.

  Image paths: write them WITHOUT the extension, relative to assets/img/
    e.g. "fsae_powertrain_thermal/05_cooling_air_path"
  The site loads  <path>.webp  (large) and  <path>-sm.webp  (thumbnail).
  Card covers live in assets/img/covers/<id>.webp (made by _working/build_covers.py).

  Each item:
    summary         one line under the card title
    inShort         "In short" block at the top of the detail view (2 lines max)
    readouts        up to 2 on the card (results with a baseline only)
    detailReadouts  optional, up to 3 in the detail sidebar (defaults to readouts)
    tools           names must match the Skills list exactly to show up in the skill filter
    ogImage         optional: image path (one of the item's real figures) for the /work/ page's share image

  Detail sections: each "body" is a list of blocks:
    "text"                             -> a paragraph
    ["a", "b"]                         -> a bullet list
    { img: "path", cap: "caption" }    -> one figure
    { imgs: [{img, cap}, {img, cap}] } -> two figures side by side
  "Tools & Methods" is added automatically at the end from the tools list.
*/

window.SITE = {
  person: {
    name: "Aditya Tushar Phadnis",
    tagline:
      "Mechanical engineer focused on design, thermal, CFD and structural analysis. Master of Science in Engineering student at the University of Michigan (4.0 GPA, graduating May 2027).",
    email: "aditya.tushar.phadnis@gmail.com", // the only place the email is written; every link and message reads it from here
    linkedin: "https://www.linkedin.com/in/aditya-phadnis10",
    availability: "Open to full-time roles · May 2027",
    resume: "assets/Aditya_Phadnis_Resume.pdf",
    portfolio: "assets/Aditya_Phadnis_Portfolio.pdf", // hero "Portfolio" button, shown right after Resume; "" hides it
    headshot: "profile/headshot",
  },

  stats: [
    { value: "4", label: "Internships" },
    { value: "4+", label: "Years of FSAE" },
    { value: "15+", label: "Projects Completed" },
    { value: "2+", label: "Years of Experience" },
  ],

  about: [
    "I'm a Master of Science in Engineering (MSE) student in Mechanical Engineering at the University of Michigan (4.0 GPA, May 2027). My work centers on design, thermal, CFD and structural analysis: I have built and validated simulation models for EV battery cooling, data center cold plates and lightweight vehicle structures.",
    "Before Michigan, I earned my B.Tech in Mechanical Engineering at IIT Roorkee, studied turbulent flows, boundary layer theory and spacecraft technology at the Technical University of Munich, and raced with IIT Roorkee Motorsports, finishing as captain of its 110+ member Formula Student electric car team. Today I run particle-tracking experiments on a robot-driven inner-ear model in the Erinin Research Group.",
    "I'm looking for full-time roles in design, CAE, thermal, CFD and analysis engineering, starting after I graduate in May 2027.",
  ],

  filters: ["Thermal/CFD", "Structures/FEA", "Design & Mechanisms", "Aerodynamics", "Optimization", "Experimental"],

  /* ======================================================================
     EXPERIENCE (newest first)
     ====================================================================== */
  experience: [
    {
      id: "rowship",
      coverAI: "Illustration of generic two-part casting molds",
      code: "EXP-01",
      title: "Mechanical Engineering Intern",
      org: "Rowship Venture Studio",
      dates: "May 2026 to Aug 2026",
      location: "Ann Arbor, MI",
      logo: null,
      role: "Product design, prototyping and testing",
      summary:
        "Owned early design, prototyping and testing of a startup's first product, an adhesive-free, suction-based nasal dilator.",
      inShort:
        "Startup internship: I owned early design, prototyping and testing of the company's first product, an adhesive-free, suction-based nasal dilator. I built the molds and casting process, chose the final cup geometry and documented the work behind the patent filing.",
      readouts: [{ value: "1 in 2 → 1 in 10", label: "cast cups with dome defects" }],
      tools: ["SolidWorks", "Onshape", "3D printing", "GD&T", "Silicone casting", "Vacuum degassing", "Mold design", "Prototype testing"],
      sections: [
        {
          h: "Context & Scope",
          body: [
            "Rowship Venture Studio builds early-stage products in Ann Arbor. Working directly with the founders, I owned the mechanical side of a nasal dilator that holds on with suction instead of adhesive, from CAD through cast prototypes and testing.",
            "The product is confidential until its patent is filed, so this page stays at a high level and shows no images.",
          ],
        },
        {
          h: "What I Did",
          body: [
            [
              "Designed two-part SLA-printed casting molds, revising draft angles, vents and hard stops to fix early tearing of the cast parts.",
              "Refined silicone casting with pump-driven, two-stage degassing, cutting dome defects from about 1 in 2 cups to 1 in 10.",
              "Cast and compared 5 suction-cup variants and chose a 2 mm cup geometry.",
              "Ran 10 pull tests per condition on dry, normal and oily skin, tuning cup geometry to raise pull force and hold time.",
              "Designed a 9-cup snap-fit manifold that draws suction from a squeeze bulb.",
              "Documented the design, process and test history as the engineering record supporting the company's patent filing.",
            ],
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Final cup geometry chosen to balance skin adhesion against moldability and bonding.",
              "A repeatable casting process, with dome defects cut from about 1 in 2 cups to 1 in 10.",
              "Traced the final unit's vacuum loss to a missing check valve, giving a clear next design step.",
              "A complete engineering record behind the patent filing.",
            ],
          ],
        },
        {
          h: "Engineering Considerations",
          body: [
            "Every cup change traded grip on skin against how reliably the part could be molded and bonded. Mold details (draft, venting, hard stops) mattered as much as the part geometry, because a design that tears on demolding never reaches testing.",
          ],
        },
      ],
    },
    {
      id: "deploynxt",
      // short quote in the detail sidebar; the link goes to the full recommendation
      endorsement: { quote: "I believe he has strong potential as a Mechanical Design Engineer.", by: "Kunal Naik, Co-Founder, DeployNXT" },
      code: "EXP-02",
      title: "Mechanical Product Design Intern",
      org: "DeployNXT",
      dates: "May 2025 to Aug 2025",
      location: "Gujarat, India (Remote)",
      logo: "01_logos/org_deploynxt",
      video: { src: "deploynxt/01_petal_opening_loop.mp4", poster: "deploynxt/02_petal_opening_poster" },
      cardVideo: true,
      role: "Mechanism design, kinematics and FEA",
      summary:
        "Designed deployable mechanism concepts for a petal-style solar array that stows compactly and opens in a controlled, synchronized motion.",
      inShort:
        "Product design internship: I modeled deployable petal mechanisms in SolidWorks, verified sequencing and interference-free motion with kinematic studies, and refined the petal structure with FEA.",
      readouts: [],
      tools: ["SolidWorks", "Kinematic studies", "FEA", "GD&T", "Planetary gears", "Cam-slot linkages", "DFM/DFA"],
      sections: [
        {
          h: "Context & Scope",
          body: [
            "DeployNXT develops deployable systems. My project was a solar array whose panels fan out like petals: compact when stowed, opening in a controlled and repeatable sequence, and reliable enough for high-cycle outdoor use.",
          ],
        },
        {
          h: "What I Did",
          body: [
            [
              "Modeled deployable mechanism concepts in SolidWorks for compact stowed packaging and controlled deployment.",
              "Explored ways to drive every petal from one input, including a slotted hub where each petal's slot sets how far it travels.",
              "Designed synchronized multi-link deployment with planetary gears and cam-slot linkages for repeatable motion.",
              "Verified deployment sequencing and interference-free motion with kinematic studies, including tolerance effects.",
              "Ran static FEA on the petal under gravity and wind loading, then iterated the structure.",
            ],
            {
              imgs: [
                { img: "deploynxt/03_slotted_hub_concept_cad", cap: "Slotted hub concept: each slot length sets how far its petal turns." },
                { img: "deploynxt/04_stacked_petals_cad", cap: "Stacked petals in the stowed position." },
              ],
            },
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "A synchronized deployment concept with verified, interference-free motion through the full opening sequence.",
              "A stiffer petal, reached by adding a rib and then moving to a hexagonal petal design, checked with FEA.",
            ],
            { img: "deploynxt/05_petal_fea_deformation", cap: "First petal design: deformation under load, before the rib was added." },
            {
              imgs: [
                { img: "deploynxt/07_petal_with_rib_fea_deformation", cap: "Petal with a stiffening rib: deformation under load." },
                { img: "deploynxt/10_hexagonal_petal_fea_deformation", cap: "Hexagonal petal redesign: deformation under gravity and wind loading." },
              ],
            },
          ],
        },
        {
          h: "Engineering Considerations",
          body: [
            "I compared the options on backlash, cam wear, assembly complexity and reliability for high-cycle outdoor use. A slotted hub needs no separate stop for each petal, but it is costly to machine and adds resisting torque once a petal reaches the end of its slot. Gearing spreads the motion evenly and lets the gear ratio manage motor torque.",
          ],
        },
      ],
    },
    {
      id: "khageshvara-aviation-technology",
      ogImage: "khageshvara_uav/09_propeller_streamlines", // figure used for this page's link-preview image
      coverAI: "Illustration of a V-tail UAV with distributed propellers",
      code: "EXP-03",
      title: "Aerodynamics Engineer Intern",
      org: "Khageshvara Aviation Technology",
      dates: "Jan 2025 to May 2025",
      location: "Jaipur, India (Remote)",
      logo: "01_logos/org_khageshvara",
      role: "Stability analysis and aircraft layout",
      summary:
        "Diagnosed static instability in the preliminary design of a 5.5 m span, 70 kg V-tail tilt-rotor eVTOL using XFLR5 and VSPAero, and proposed a CG shift to fix it.",
      inShort:
        "Aerodynamics internship: I found that the preliminary design of a 5.5 m span V-tail UAV was statically unstable, proposed moving its center of gravity from 0.69 m to 0.35 m by relocating the motors and battery, and confirmed the revised layout's dynamic stability.",
      readouts: [{ value: "0.69 → 0.35 m", label: "proposed center of gravity shift, unstable to stable" }],
      detailReadouts: [
        { value: "0.69 → 0.35 m", label: "proposed center of gravity shift, unstable to stable" },
        { value: "~1 s", label: "short-period and phugoid modes damp out" },
        { value: "0.5 s", label: "roll and Dutch roll modes damp out" },
      ],
      tools: ["XFLR5", "VSPAero", "ANSYS Fluent", "Excel", "Flight stability analysis"],
      sections: [
        {
          h: "Context & Scope",
          body: [
            "Khageshvara Aviation Technology is developing a 5.5 m span, ~70 kg tilt-rotor eVTOL UAV with an aspect ratio of 7 and a 43° V-tail. I worked remotely on its aerodynamics and stability during preliminary design.",
          ],
        },
        {
          h: "What I Did",
          body: [
            [
              "Modeled the aircraft in XFLR5 and VSPAero and checked static stability. The first center of gravity (CG) sat at 0.692 m, behind the 0.466 m neutral point, so the aircraft was statically unstable.",
              "Proposed moving the CG forward to 0.352 m by relocating the 4 inboard and 2 outboard motors and the 25 kg battery, tracked with an Excel CG tool.",
              "Ran dynamic stability analysis on the proposed layout.",
              "Switched the V-tail from a NACA 2412 to a symmetric NACA 0012/0009 airfoil to cut pitching moment.",
              "Set up rotating-mesh ANSYS Fluent CFD to study how propeller downwash shifts the wing's local angle of attack.",
            ],
            {
              imgs: [
                { img: "khageshvara_uav/02_cg_layout_drawing", cap: "CG layout drawing used to place the major masses." },
                { img: "khageshvara_uav/03_motor_battery_layout", cap: "Motor and battery positions in the stability model." },
              ],
            },
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Proposed a statically stable layout, with the CG at 0.35 m instead of 0.69 m and trim near 47.7 m/s.",
              "Short-period and phugoid modes damp within ~1 s; roll and Dutch roll modes within 0.5 s.",
              "Recommended wing dihedral to fix the marginal spiral mode.",
            ],
            { img: "khageshvara_uav/04_pitching_moment_vs_alpha", cap: "Pitching moment falls with angle of attack with the proposed CG, the sign of static stability." },
          ],
        },
        {
          h: "Engineering Considerations",
          body: [
            "Moving mass was the fastest fix to propose: relocating the motors and battery shifts the CG without redesigning the wing or tail. A symmetric tail airfoil gives up some lift but removes the built-in pitching moment that was working against trim.",
            { img: "khageshvara_uav/09_propeller_streamlines", cap: "Rotating-mesh propeller CFD setup: streamlines through the propeller disk." },
          ],
        },
      ],
    },
    {
      id: "forbes-marshall",
      coverAI: "Illustration of a steam pipeline with a separator and gauges",
      code: "EXP-04",
      title: "Thermal Research Intern",
      org: "Forbes Marshall",
      dates: "Nov 2024 to Jan 2025",
      location: "Pune, India",
      logo: "01_logos/org_forbes_marshall",
      role: "Steam property modeling in Python",
      summary:
        "Built a Python steam property tool (IAPWS-IF97) toward calculating dryness fraction, a key input to steam system efficiency.",
      inShort:
        "Thermal research internship: I built a Python tool that returns steam region and enthalpy from pressure and temperature, interpolated steam-table data for saturated liquid and vapor, and formulated faster spline-based property look-ups.",
      readouts: [],
      tools: ["Python", "IAPWS-IF97", "Spline interpolation", "Steam tables"],
      sections: [
        {
          h: "Context & Scope",
          body: [
            "Forbes Marshall makes steam engineering and control equipment. Dryness fraction, the share of a steam flow that is vapor rather than liquid, is a key input to steam system efficiency. Calculating it needs three enthalpies: the mixture's, the saturated liquid's and the saturated vapor's.",
          ],
        },
        {
          h: "What I Did",
          body: [
            [
              "Built a Python IAPWS-IF97 tool that returns the steam region and enthalpy from pressure and temperature inputs, covering regions 1, 2, 4 and 5.",
              "Interpolated steam-table data for saturated liquid and vapor enthalpy, supplying 2 of the 3 inputs to dryness fraction.",
              "Formulated 1-D and 2-D spline-based table look-up (SBTL) methods to speed up two-phase property evaluation.",
            ],
            {
              imgs: [
                { img: "forbes_marshall/01_iapws_if97_regions", cap: "IAPWS-IF97 regions: each has its own equation, so the tool first finds the region." },
                { img: "forbes_marshall/02_sbtl_1d_spline", cap: "1-D spline-based table look-up: knots, nodes and the local spline polynomial." },
              ],
            },
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "A working Python property tool for IF97 regions 1, 2, 4 and 5.",
              "Saturated liquid and vapor enthalpy from steam-table interpolation, 2 of the 3 inputs to dryness fraction.",
              "1-D and 2-D SBTL formulations as the basis for faster property evaluation.",
            ],
          ],
        },
        {
          h: "Engineering Considerations",
          body: [
            "Inside the two-phase region, pressure and temperature alone don't fix the state of the steam, so the mixture enthalpy needs one more property. That is why dryness fraction is built from the saturated liquid and vapor enthalpies, and why fast, smooth look-ups (splines) matter for real-time use.",
            { img: "forbes_marshall/03_sbtl_2d_spline", cap: "2-D spline-based look-up grid for two-input property evaluation." },
          ],
        },
      ],
    },
  ],

  /* ======================================================================
     RESEARCH
     ====================================================================== */
  research: [
    {
      id: "erinin-research-group",
      code: "RES-01",
      title: "Erinin Research Group",
      org: "University of Michigan",
      dates: "Aug 2025 to Present",
      location: "Ann Arbor, MI",
      video: { src: "erinin_research/05_ur5e_arm_moving_loop.mp4", poster: "erinin_research/06_ur5e_arm_poster", fit: "cover", pos: "50% 14%" },
      cardVideo: true,
      role: "Research Associate: experiments, automation and fixtures",
      tags: ["Experimental"],
      summary:
        "Run particle-tracking experiments on a robot-rotated, clear inner-ear canal model to study particle motion in positional vertigo.",
      inShort:
        "Experimental fluids research: I automate a UR5e robot arm and camera to rotate a clear inner-ear canal model, track the particles inside, and produce data that validates CFD simulations.",
      readouts: [{ value: "APS DFD 2026", label: "conference talk (co-author)" }],
      tools: ["MATLAB", "UR5e robot arm", "FLIR camera", "Particle tracking", "Fixture design"],
      callout: {
        label: "Conference talk · Co-author",
        title:
          "A Robotically Actuated, Index-Matched Physical Model of the Human Inner Ear for Experimental Investigation of Vestibular Disorders",
        where:
          "APS Division of Fluid Dynamics Annual Meeting 2026 · Session: Biological Fluid Dynamics: Small Vessels and Microcirculation",
        authors: "Sarah Ho, Krishanu Kumar, Aditya Phadnis, Jaehyeon Song, Jesse Capecelatro, Martin Erinin",
      },
      sections: [
        {
          h: "Context & Scope",
          body: [
            "Positional vertigo is linked to small particles moving inside the inner ear's fluid-filled canals. The lab uses a clear, index-matched physical model of a canal, rotated by a robot arm the way a head turns, so the particles can be filmed and tracked directly.",
            {
              imgs: [
                { img: "erinin_research/01_ur5e_rig_in_lab", cap: "The UR5e robot arm rig in the lab." },
                { img: "erinin_research/04_inner_ear_canal_model", cap: "Clear inner-ear canal model." },
              ],
            },
          ],
        },
        {
          h: "What I Did",
          body: [
            [
              "Run particle-tracking experiments on the rotating canal model.",
              "Automate the UR5e robot arm and a FLIR camera in MATLAB to run repeatable elbow and wrist rotation sweeps.",
              "Track particles with MATLAB cross-correlation, producing experimental data to validate CFD simulations.",
              "Design and fabricate custom mounts and fixtures that improve camera alignment and particle tracking accuracy.",
            ],
            { img: "erinin_research/02_canal_and_camera_on_arm", cap: "Canal model and camera mounted together on the arm, so the camera rotates with the canal." },
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Repeatable, automated rotation sweeps in place of manual runs.",
              "Particle paths averaged over repeated runs, ready for comparison with CFD.",
              "Co-author of a talk at the APS Division of Fluid Dynamics Annual Meeting 2026.",
            ],
            { img: "erinin_research/03_particle_mean_path_5_runs", cap: "Mean particle path over 5 runs, colored by mean speed." },
          ],
        },
        {
          h: "Engineering Considerations",
          body: [
            "Validation data is only useful if it repeats. Scripting the arm and camera together removes run-to-run differences in motion and timing, and rigid fixtures keep the camera aligned with the canal so tracking errors don't creep in between runs.",
          ],
        },
      ],
    },
    {
      id: "phase-field-fracture",
      code: "RES-02",
      title: "Phase-Field Modeling of Material Fracture",
      org: "Bachelor's Thesis, Prof. Manish Joglekar, IIT Roorkee",
      dates: "Jul 2024 to May 2025",
      location: "Roorkee, India",
      role: "Model development and validation",
      tags: ["Structures/FEA"],
      summary:
        "Built an Abaqus fracture model with a custom Fortran element that predicts where cracks grow without a preset path.",
      inShort:
        "Bachelor's thesis: I implemented phase-field fracture in Abaqus through a custom Fortran element, automated model setup in MATLAB, and reproduced published crack paths for tension benchmarks.",
      readouts: [],
      tools: ["Abaqus", "Fortran", "MATLAB", "Phase-field fracture", "Mesh convergence studies"],
      sections: [
        {
          h: "Project Context",
          body: [
            "Predicting where a crack starts and how it grows matters for any part under load. Classical methods need the crack path defined in advance. Phase-field models instead treat the crack as a smooth damage field that finds its own path through the material.",
          ],
        },
        {
          h: "Engineering Problem",
          body: [
            "Abaqus has no built-in phase-field fracture model, so it had to be added as a custom element and then checked against published benchmarks before it could be trusted.",
            { img: "phase_field_thesis/02_single_crack_geometry", cap: "Single-edge crack tension benchmark: geometry and loading." },
          ],
        },
        {
          h: "Approach & Methodology",
          body: [
            [
              "Wrote a custom Fortran user element that couples the displacement field with the phase (damage) field.",
              "Wrote a MATLAB script that adapts standard Abaqus input files to the custom element, removing manual edits.",
              "Ran tension benchmarks: a single crack, and symmetric and asymmetric double cracks.",
              "Studied the effect of the length scale parameter and of mesh size on the force response.",
            ],
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            "The length scale sets how wide the smeared crack is, and the mesh has to be fine enough to resolve it. Finer meshes cost run time, so I swept both to find where the answer stops changing.",
            {
              imgs: [
                { img: "phase_field_thesis/06_force_vs_displacement_length_scale", cap: "Force vs displacement for different length scales." },
                { img: "phase_field_thesis/08_peak_force_mesh_convergence", cap: "Peak reaction force converges as the mesh is refined." },
              ],
            },
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Reproduced published crack paths for single and double-crack tension benchmarks, including crack coalescence.",
              "Peak reaction force converges once element size nears half the length scale (0.0325 mm).",
            ],
            {
              imgs: [
                { img: "phase_field_thesis/05_single_crack_damage_field", cap: "Single crack: the damage field grows straight across the specimen." },
                { img: "phase_field_thesis/10_asymmetric_double_crack_path", cap: "Asymmetric double crack: the two cracks turn and join." },
              ],
            },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "The result is a reusable Abaqus workflow for crack prediction without preset paths. It taught me how much a fracture result depends on regularization and mesh choices, and to verify those before reading anything into a crack path.",
          ],
        },
      ],
    },
  ],

  /* ======================================================================
     PROJECTS. "featured: n" sets the order in the Featured row; the rest show in file order (newest first).
     ====================================================================== */
  projects: [
    {
      id: "fsae-powertrain-thermal",
      code: "PRJ-01",
      featured: 1,
      title: "Formula Student EV: Powertrain Thermal Management",
      org: "IIT Roorkee Motorsports",
      dates: "Apr 2022 to Apr 2025",
      location: "Roorkee, India",
      tags: ["Thermal/CFD"],
      role: "Battery cooling design, thermal modeling and coolant loop sizing",
      summary:
        "Redesigned air cooling for a 529 V, 756-cell race car HV battery pack after cells overheated on the previous car, and sized the motor and inverter coolant loop.",
      inShort:
        "Cells overheated on the previous car. I redesigned the air cooling of the car's 529 V, 8.4 kWh, 756-cell HV battery pack (the accumulator) from a cell model and CFD, and logged data confirmed every cell stayed below the 60°C limit through endurance.",
      readouts: [
        { value: "69 → 58°C", label: "predicted peak cell: natural convection vs 35 CFM per row" },
        { value: "< 60°C", label: "every cell through endurance (FSAE limit), logged" },
      ],
      detailReadouts: [
        { value: "< 60°C", label: "every cell through endurance (FSAE limit), logged" },
        { value: "69 → 58°C", label: "predicted peak cell: natural convection vs 35 CFM per row" },
        { value: "1.1 kW", label: "predicted pack heat over a 22 km endurance race" },
      ],
      tools: ["MATLAB", "Simulink", "ANSYS Fluent", "ANSYS Icepak", "Conjugate heat transfer CFD", "Equivalent circuit cell model", "Effectiveness-NTU", "HPPC test data", "3D printing"],
      sections: [
        {
          h: "Project Context",
          body: [
            "IIT Roorkee Motorsports designs, builds and races a Formula Student electric car. From April 2022 to April 2025 I owned powertrain thermal management: keeping the battery pack (the accumulator), the motor and the motor controller (inverter) inside their temperature limits through the endurance event, the longest race of the competition.",
          ],
        },
        {
          h: "Engineering Problem",
          body: [
            "On the previous car, cells overheated. Formula Student rules cap cell temperature at 60°C, so the new pack had to stay below that for a full 22 km endurance race.",
            "The new accumulator, a 529 V, 8.4 kWh HV battery pack, holds 756 cells (126 in series, 6 in parallel). It is air cooled, and air can only reach the cells through the gaps between modules. The motor and inverter also needed a liquid loop that keeps coolant entering them at or below 50°C.",
          ],
        },
        {
          h: "Approach & Methodology",
          body: [
            "I built the analysis as one chain: cell test data, then pack heat, then airflow, then fans.",
            [
              "Cell heat model: fitted an equivalent circuit cell model in MATLAB/Simulink to HPPC (hybrid pulse power characterization) test data, then ran it over the endurance drive cycle.",
              "Pack CFD: ran conjugate heat transfer CFD on a row of segments (ANSYS Icepak on the earlier car; ANSYS Fluent with the k-omega SST model and mesh independence studies on the later car) and swept the airflow rate to find the flow that keeps the hottest cell under 60°C.",
              "Fans: sized the cooling fans with MATLAB/Simulink heat-load and pressure-drop models, using the 1.6 kPa pack losses from CFD.",
              "Motor and inverter loop: built a transient Simulink model combining drive-cycle loss data, lumped thermal masses, an effectiveness-NTU radiator model and fan-curve airflow.",
              "Segment holders: designed and 3D printed FR-ABS segment holders for the HV battery pack.",
            ],
            {
              imgs: [
                { img: "fsae_powertrain_thermal/07_hppc_test_data", cap: "HPPC test data: current and voltage pulses used to fit the cell model." },
                { img: "fsae_powertrain_thermal/08_cell_model_vs_experiment", cap: "Cell model voltage tracks the experimental discharge data." },
              ],
            },
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            [
              "Airflow vs pressure drop: more air lowers cell temperature but raises pack pressure drop and fan load. The sweep found the flow that keeps the hottest cell under the limit instead of simply pushing the most air.",
              "Fan choice: the fans had to deliver that flow against the CFD pressure loss while fitting a small frontal area behind the pack.",
              "Model cost: the pack CFD used a steady, averaged heat load and the symmetry of each row to keep run times practical, while the cell model carried the transient behavior.",
              "Radiator: chose an off-the-shelf radiator core by simulation, picking the most effective option with the smallest frontal area.",
            ],
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Every cell stayed below the 60°C FSAE limit across endurance, confirmed by logged data from the car.",
              "The FR-ABS segment holders passed FSAE technical inspection.",
              "Cell model: 1.1 kW of pack heat (1.47 W per cell) predicted over the 22 km endurance race, and a 69°C peak cell temperature under natural convection.",
              "CFD airflow sweep set 35 CFM per row, for a predicted 58°C peak cell temperature.",
              "Motor and inverter loop sized for 1.9 kW of average losses, with the radiator core and 24 V pumps (1.05 bar at 7.5 L/min) selected from pressure-drop calculations for a 50°C inlet.",
              "Won the MathWorks Modelling Award at Formula Bharat 2023 for the powertrain thermal model.",
            ],
            {
              imgs: [
                { img: "fsae_powertrain_thermal/10_cell_temperature_natural_convection", cap: "Without forced cooling, cell temperature climbs through the race toward 69°C." },
                { img: "fsae_powertrain_thermal/11_temperature_and_pressure_vs_airflow", cap: "CFD airflow sweep: 35 CFM per row brings the peak cell to 58°C." },
              ],
            },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "The redesigned cooling fixed the overheating seen on the previous car, and the logged endurance data matched what the models predicted.",
            "The main lesson: treat thermal design as one connected model. Test data feeds the cell model, the cell model feeds CFD, and CFD feeds the hardware choices. Checking each link before moving to the next kept the final fan and pump choices grounded.",
            { img: "fsae_powertrain_thermal/01_accumulator_cell_temperature_cfd", cap: "Pack CFD at a lower-airflow case: the hottest cells sit at the downstream end of the row." },
          ],
        },
      ],
    },
    {
      id: "fsae-aero-composites",
      code: "PRJ-02",
      featured: 2,
      title: "Formula Student EV: Aerodynamics & Composites",
      org: "IIT Roorkee Motorsports",
      dates: "Apr 2022 to Apr 2025",
      location: "Roorkee, India",
      tags: ["Aerodynamics", "Experimental"],
      role: "Aerodynamic design, CFD, wind tunnel testing and composite bodywork",
      summary:
        "Designed the front wing, rear wing and bodywork with CFD and wind tunnel tests, and led the carbon fiber bodywork build.",
      inShort:
        "I designed and validated the car's wings and bodywork with ANSYS Fluent and wind tunnel testing, and led carbon fiber bodywork fabrication. The car's simulated lap time was 17% lower than the previous car's, with 30% less structural mass.",
      readouts: [
        { value: "17%", label: "simulated lap time cut vs the previous car" },
        { value: "30%", label: "structural mass cut vs the previous car" },
      ],
      detailReadouts: [
        { value: "17%", label: "simulated lap time cut vs the previous car" },
        { value: "30%", label: "structural mass cut vs the previous car" },
        { value: "within 7%", label: "Fluent vs measured wind tunnel forces" },
      ],
      tools: ["ANSYS Fluent", "ANSYS ACP", "SolidWorks", "3D printing", "Composite manufacturing", "Laser cutting", "Wind tunnel testing", "Vacuum bagging", "Aero maps", "Topology optimization", "Epoxy adhesives", "Materials testing (UTM)"],
      sections: [
        {
          h: "Project Context",
          body: [
            "On IIT Roorkee Motorsports' electric Formula Student car, I worked on the aerodynamic package (front wing, rear wing, bodywork and undertray) and on the carbon fiber composite bodywork, from April 2022 to April 2025. The team represented India at Formula Student UK 2023 at Silverstone, taking 1st in Engineering Design among Asian teams.",
          ],
        },
        {
          h: "Engineering Problem",
          body: [
            "Downforce adds grip in corners, but every wing also adds drag and weight. The goal was a better downforce-to-drag ratio than the previous car, plus lighter bodywork that still meets stiffness and FSAE safety targets.",
          ],
        },
        {
          h: "Approach & Methodology",
          body: [
            [
              "Airfoil: selected the Selig S1223 for its high lift-to-drag ratio at the car's low Reynolds number.",
              "CFD: designed the wings and bodywork in SolidWorks and analyzed them, and the full car, in ANSYS Fluent.",
              "Wind tunnel: fabricated a 3D-printed S1223 test wing and tested it on a force balance to check the CFD.",
              "Undertray: swept diffuser angles and ground clearance in Fluent.",
              "DRS: designed the rear wing's drag reduction system (DRS) mechanism and topology-optimized its mount.",
              "Aero maps: ran Fluent sweeps of yaw, pitch, roll, ride height and steer so lap simulations use the forces the car really sees on track.",
              "Composites: tested CFRP panels for stiffness and strength on a UTM to choose woven carbon fiber on an XPS foam core, designed the layup in ANSYS ACP, and built the bodywork by vacuum bagging with 3D-printed PLA molds and epoxy adhesives.",
            ],
            {
              imgs: [
                { img: "fsae_aero_composites/02_full_car_aero_package_pressure", cap: "Full-car CFD: surface pressure on the aero package." },
                { img: "fsae_aero_composites/13_rear_wing_streamlines", cap: "Rear wing CFD: streamlines over the multi-element wing." },
              ],
            },
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            [
              "Ratio, not peak downforce: designs were judged on downforce-to-drag ratio, since extra drag costs time on the straights.",
              "Trust, then use: CFD was checked against the wind tunnel before it drove design decisions.",
              "Aero maps one parameter at a time: varying each attitude separately kept the number of runs practical while still covering what matters for lap time.",
              "Composites: carbon fiber takes more effort to build, but it delivered the mass saving while meeting stiffness and safety targets.",
            ],
            { img: "fsae_aero_composites/36_composites_carbon_bodywork_finished", cap: "Finished carbon fiber bodywork." },
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Achieved a 17% lower simulated lap time versus the previous car through a better downforce-to-drag ratio.",
              "Cut structural mass 30% versus the previous car with carbon fiber bodywork, while meeting stiffness and FSAE safety targets.",
              "Mesh-independent k-omega SST Fluent CFD matched measured wing forces within 7% on the 3D-printed S1223 wing section.",
              "Optimized the undertray diffuser to a peak downforce-to-drag ratio of 4.55.",
              "Topology-optimized the DRS mount, cutting 400 g.",
              "Built aero maps for lap-based force prediction.",
            ],
            {
              imgs: [
                { img: "fsae_aero_composites/28_wind_tunnel_wing_mounted", cap: "3D-printed S1223 wing section mounted for wind tunnel testing." },
                { img: "fsae_aero_composites/24_diffuser_sweep_downforce_to_drag", cap: "Diffuser sweep: downforce-to-drag ratio peaks at 4.55." },
              ],
            },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "The new package made the car faster and lighter. Testing a simple wing section in the tunnel was a cheap way to earn confidence in every simulation that followed.",
          ],
        },
      ],
    },
    {
      id: "cold-plate",
      ogImage: "cold_plate_data_center/20_final_design_exploded", // figure used for this page's link-preview image
      code: "PRJ-03",
      featured: 3,
      title: "AI Data Center Chip Cooling Cold Plate Design",
      org: "Advanced Heat Transfer Course Project, University of Michigan",
      dates: "Sep 2026 to Dec 2026",
      location: "Ann Arbor, MI",
      tags: ["Thermal/CFD"],
      role: "Thermal modeling, CFD validation, design sweeps and plant analysis",
      summary:
        "Designed a split-flow copper microchannel cold plate for a 2 kW AI chip that raises the coolant return temperature from the spec's 45°C to 67.5°C with the junction held at 90°C, hot enough for dry cooling and heat reuse.",
      inShort:
        "I redesigned the cold plate on a 2 kW AI chip so the coolant can leave as hot as possible while the junction stays at or below 90°C. I built layered MATLAB thermal models, validated them with Fluent CFD, and swept channel width and flow layout. The final split-flow plate raises the coolant return temperature from the spec's 45°C to 67.5°C, at 8.4 kPa, and halves the plate's thermal resistance.",
      readouts: [
        { value: "67.5°C", label: "coolant return at a 90°C junction (spec baseline 45°C)" },
        { value: "0.0037 K/W", label: "cold plate thermal resistance, half the baseline's 0.0074 K/W" },
      ],
      detailReadouts: [
        { value: "45 → 67.5°C", label: "coolant return: spec baseline vs final design (90°C junction)" },
        { value: "0.0037 K/W", label: "cold plate thermal resistance, half the baseline's 0.0074 K/W" },
        { value: "8.4 kPa", label: "plate pressure drop (20 kPa limit, baseline 6.75 kPa)" },
      ],
      tools: ["MATLAB", "ANSYS Fluent", "Thermal resistance networks", "Spreading resistance (Fourier series)", "Conjugate heat transfer CFD", "Parametric sweeps"],
      sections: [
        {
          h: "Project Context",
          body: [
            "AI accelerators now dissipate kilowatts per chip, and data centers carry that heat away with liquid cold plates. This Advanced Heat Transfer course project (Sep to Dec 2026) designed the cold plate for one 2 kW chip in a 10 MW facility. The spec fixed the chip, the coolant (PG25 at 0.0417 kg/s per plate, entering at 32°C) and the package (0.0075 K/W), so only the cold plate was open to design.",
            { img: "cold_plate_data_center/10_baseline_exploded", cap: "Baseline cold plate on the 2 kW chip, exploded view (thicknesses not to scale)." },
          ],
        },
        {
          h: "Engineering Problem",
          body: [
            "Hotter coolant leaving the plate pays off at the plant. If it is well above the outdoor air temperature, a dry cooler can replace the evaporative cooling tower, and the heat can be reused. The goal was to maximize the coolant outlet temperature while keeping the junction at or below 90°C (5 K of margin below the 95°C limit) and the plate pressure drop at or below 20 kPa, using parts that are mass-produced today.",
            { img: "cold_plate_data_center/11_temperature_budget", cap: "Coolant to junction: the spec baseline, and the re-sized baseline pushed to a 90°C junction." },
          ],
        },
        {
          h: "Approach & Methodology",
          body: [
            [
              "Models in layers, all in MATLAB: a 1-D resistance network, a single-channel model (Shah and London Nusselt numbers with a Hausen entry term, fin efficiency and friction factor) for heat transfer coefficient and pressure drop, and an exact Fourier-series spreading solution for heat from the real 28 mm die.",
              "Re-sized the baseline: with heat from the real 28 mm die, the spec plate reached 77.7°C and missed its 75°C target, so I sized a 125-channel, 0.30 mm baseline that meets it (74.7°C at 6.75 kPa).",
              "Validated the models against published cold plate test data (Martinez et al. 2024), a hand calculation of the baseline and final channels, and laminar Fluent CFD of one channel cell (up to 667,000 cells) for all three layouts.",
              "Swept channel width with straight flow, then compared straight flow with split flow from a center inlet slot.",
            ],
            {
              imgs: [
                { img: "cold_plate_data_center/12_channel_cross_sections", cap: "Channel cross-sections at true scale, baseline and final. The dotted cell was simulated in Fluent." },
                { img: "cold_plate_data_center/13_straight_vs_split_flow", cap: "Straight flow over 75 mm (top) vs split flow from a 2 mm center slot (bottom)." },
              ],
            },
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            [
              "Channel width: narrowing the channels from 0.30 to 0.125 mm raised the outlet 4.6 K, because the heat transfer coefficient rose 2.4x, but straight-flow pressure drop climbed to 33 kPa. Below 0.125 mm the gain flattens: 0.10 mm adds only 0.5 K for 72% more pressure drop.",
              "Flow path: laminar pressure drop scales with path length and speed, so split flow (two 37.5 mm paths at half the speed) cut the pressure drop from 33 to 8.4 kPa at the same outlet temperature. It is a proven layout, used in commercial cold plates, and needs only a slotted cover.",
              "Practical over best: a liquid metal TIM and a copper-diamond base would add 2.6 K, but neither is mass-producible today, so the final design uses a PTM7950 phase-change pad and a 1.5 mm copper base.",
            ],
            {
              imgs: [
                { img: "cold_plate_data_center/14_channel_width_sweep", cap: "Channel width sweep with straight flow: outlet temperature vs plate pressure drop." },
                { img: "cold_plate_data_center/15_pareto_front", cap: "Split flow reaches the same outlet at about a quarter of the pressure drop." },
              ],
            },
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Final design: 333 channels of 0.125 mm with 0.10 mm fins, split flow from a 2 mm slot, a 1.5 mm copper base and a PTM7950 TIM2.",
              "Raised the coolant return temperature from the spec's 45°C to 67.5°C with the junction held at 90°C (a re-sized baseline plate reaches 60.3°C at the same junction), at 8.4 kPa against the baseline's 6.75 kPa.",
              "Halved the cold plate's thermal resistance, from 0.0074 to 0.0037 K/W; the junction-to-coolant total fell from 14.86 to 11.23 mK/W.",
              "The MATLAB models matched all three Fluent cases within 0.5 K on temperature and 2% on pressure drop.",
              "At the plant, the hotter water lets a dry cooler replace the cooling tower: water use falls from 1.98 L/kWh to about zero at the same ~3.5% cooling energy, and the heat leaves at 65.5°C, hot enough to reuse.",
            ],
            {
              imgs: [
                { img: "cold_plate_data_center/18_gain_by_change", cap: "What each change added to the outlet temperature at a 90°C junction." },
                { img: "cold_plate_data_center/17_temperature_maps", cap: "Coolant and plate-bottom temperatures: baseline (top) vs final split-flow design (bottom)." },
              ],
            },
            { img: "cold_plate_data_center/20_final_design_exploded", cap: "Final design, exploded view: 333 channels fed from a center slot." },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "The package, not the plate, now sets the limit: a perfect coolant on this plate would reach only 69.9°C, and the practical design gets about 75% of that gain. Building the models in layers and checking each one against test data and CFD made it possible to sweep many designs quickly and trust the answer. The next steps are a better lid and TIMs (worth up to 5.4 K) and a full-plate model and prototype to test how the flow shares across the 333 channels.",
            { img: "cold_plate_data_center/21_plant_diagram", cap: "Plant view: the hotter coolant lets a dry cooler replace the cooling tower." },
          ],
        },
      ],
    },
    {
      id: "smallsat-panel",
      code: "PRJ-04",
      featured: 4,
      title: "SmallSat Payload Equipment Panel Topology Optimization",
      org: "Team Course Project, University of Michigan",
      dates: "Sep 2026 to Dec 2026",
      location: "Ann Arbor, MI",
      tags: ["Structures/FEA", "Optimization"],
      role: "Topology optimization, CAD automation and verification FEA",
      summary:
        "Cut a SmallSat payload panel's mass 44% with topology optimization in ANSYS and verified it against launch, vibration and thermal loads.",
      inShort:
        "I topology-optimized a SmallSat payload panel in ANSYS, automated the step from density field to CAD in Python, and verified the 4 mm design under launch, vibration and thermal loads. Mass fell from 346 g to 195 g.",
      readouts: [
        { value: "346 → 195 g", label: "panel mass, 44% lighter" },
        { value: "85.5 Hz", label: "first mode (70 Hz minimum)" },
      ],
      detailReadouts: [
        { value: "346 → 195 g", label: "panel mass, 44% lighter" },
        { value: "85.5 Hz", label: "first mode (70 Hz minimum)" },
        { value: "0.39 · 0.19", label: "margins of safety: random vibration · thermal stress" },
      ],
      tools: ["ANSYS Workbench", "ANSYS Mechanical", "Python", "Topology optimization", "Modal and random vibration FEA", "Thermal-stress FEA"],
      sections: [
        {
          h: "Project Context",
          body: [
            "A SmallSat payload equipment panel carries the avionics boxes through launch. Every gram saved on structure is a gram available for the mission. The topology-optimized panel was compared against a traditional machined panel (the 346 g baseline).",
          ],
        },
        {
          h: "Engineering Problem",
          body: [
            "Make the panel as light as possible while meeting every requirement: strength under 12 g launch loads, a first natural frequency of at least 70 Hz, random vibration and the thermal stress from 20 W of avionics heat.",
          ],
        },
        {
          h: "Approach & Methodology",
          body: [
            [
              "Ran topology optimization in ANSYS to remove material where it carries little load.",
              "Automated a Python pipeline that converts the optimized density field into clean CAD, enabling a 7-thickness design sweep.",
              "Verified the rebuilt design with static (12 g), modal, random vibration (5.57 Grms) and thermal-stress (20 W) FEA.",
            ],
            { img: "smallsat_panel/08_optimizer_vs_rebuilt_cad", cap: "Optimizer density field (left) and the CAD rebuilt from it by the Python pipeline (right)." },
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            "The optimizer's raw output can't be machined, and its mass estimate isn't final. Rebuilding every candidate as CAD and re-checking it showed the true mass at each plate thickness, and 4 mm gave the lightest part that met all requirements.",
            { img: "smallsat_panel/06_mass_vs_thickness_sweep", cap: "Thickness sweep: validated rebuilt mass is lowest at 4 mm (0.195 kg)." },
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Reduced panel mass by 44%, from 346 g to 195 g.",
              "The 4 mm design met all requirements under 12 g launch loads, with an 85.5 Hz first mode (70 Hz minimum).",
              "Random vibration (5.57 Grms) and thermal-stress (20 W) FEA gave von Mises safety margins of 0.39 and 0.19.",
              "Co-authored a shaker test plan with 4 accelerometers, strain gauges and abort criteria to validate the FEA.",
            ],
            {
              imgs: [
                { img: "smallsat_panel/11_static_modal_result_a", cap: "Static FEA of the 4 mm panel under launch load: total deformation." },
                { img: "smallsat_panel/15_random_vibration_stress", cap: "Random vibration: 3-sigma stress, highest beside the mounting bolts." },
              ],
            },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "The panel is lighter and still passes every check, and the Python pipeline made it practical to compare seven thicknesses instead of one. The lesson: an optimizer gives a starting shape, and the verified CAD is what counts.",
            { img: "smallsat_panel/17_thermal_stress", cap: "Combined heat and launch load: von Mises stress, the case with the smallest margin." },
          ],
        },
      ],
    },
    {
      id: "starter-generator",
      code: "PRJ-05",
      featured: 5,
      title: "Thermal Design and Optimization of Starter-Generator",
      org: "IIT Roorkee, with Hindustan Aeronautics Ltd. (HAL)",
      dates: "Jan 2024 to May 2024",
      location: "Roorkee, India",
      tags: ["Thermal/CFD"],
      role: "CFD analysis and axial fan redesign",
      summary:
        "Found why a helicopter starter-generator's brushes overheat using conjugate heat transfer CFD, then sized an axial-fan redesign.",
      inShort:
        "A helicopter starter-generator's brushes were overheating. I used conjugate heat transfer CFD to find a 602°C hot spot with the stock fan, and an axial-fan redesign cut the predicted peak to 321°C.",
      readouts: [{ value: "602 → 321°C", label: "predicted peak brush temperature: stock fan vs axial fan at 100 m/s" }],
      tools: ["ANSYS Fluent", "Conjugate heat transfer CFD", "Poly-hexcore meshing", "Mesh independence study", "Axial fan design"],
      sections: [
        {
          h: "Project Context",
          body: [
            "A starter-generator starts a helicopter's engine and then generates its electrical power. It cools itself with a fan on its own shaft. Hindustan Aeronautics Ltd. (HAL) reported sparking and overheating near the brushes during continuous operation of a 7.5 kW unit rated at 11,700 rpm, and supplied the 3D model and heat loads.",
            { img: "starter_generator_hal/03_cooling_airflow_schematic", cap: "Cooling air path: in through the inlet duct, past the brushes and windings, and out radially." },
          ],
        },
        {
          h: "Engineering Problem",
          body: [
            "The machine sheds about 30% of its input power as heat. The stock centrifugal fan pulls air in axially and throws it out radially, and that air has to carry the heat away from the brushes, commutator and windings. The goal: find where and why the brushes overheat, and improve cooling without adding weight or size.",
          ],
        },
        {
          h: "Approach & Methodology",
          body: [
            [
              "Simplified HAL's 3D model to the internal air domain and used a quarter model by symmetry.",
              "Built a poly-hexcore mesh of about 3.9 million cells with wall inflation layers, and ran a mesh independence study.",
              "Ran conjugate heat transfer CFD in ANSYS Fluent with a realizable k-epsilon turbulence model, air properties at 3,000 m altitude and HAL's heat loads on the brushes, commutator, rotor and windings.",
              "Simulated the stock centrifugal fan to locate the hot spots, then replaced it with an axial fan sized from turbomachinery velocity triangles and ran a 16-case parametric sweep of axial inflow velocity.",
            ],
            {
              imgs: [
                { img: "starter_generator_hal/06_cfd_air_domain", cap: "Quarter-model air domain used for CFD." },
                { img: "starter_generator_hal/07_mesh", cap: "Poly-hexcore mesh with inflation layers in the narrow passages." },
              ],
            },
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            [
              "Fan sizing: a smaller hub-to-tip ratio and a larger outlet blade angle both raise flow. I sized a 0.3 hub-to-tip ratio (40.8 mm hub) and a 75° average outlet blade angle, inside the stock fan's space.",
              "Where to quote results: the model treats air as incompressible, which holds only below a Mach number of about 0.33. Above roughly 108 m/s that assumption fails, so results are quoted at 100 m/s, inside the model's limits.",
              "Quarter model: symmetry cut the cell count and run time substantially, at the cost of not capturing flow that isn't symmetric.",
            ],
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Located a 602°C brush hot spot with the stock centrifugal fan, with a vortex forming on the inlet-facing side of the brushes.",
              "The axial-fan redesign cut the predicted peak brush temperature from 602°C to 321°C at 100 m/s axial inflow.",
            ],
            {
              imgs: [
                { img: "starter_generator_hal/09_base_case_temperature_section", cap: "Stock fan: temperature on a section through the machine. The brushes run hottest." },
                { img: "starter_generator_hal/15_axial_case_velocity_section", cap: "Axial-fan redesign: velocity field through the machine." },
              ],
            },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "The study gave HAL a clear cause for the overheating and a fan concept that fits the same envelope with a much lower predicted brush temperature. The natural next steps are detailed blade design and a test on the real unit.",
            "My biggest takeaway was to check every result against the model's own assumptions before quoting it.",
          ],
        },
      ],
    },
    {
      id: "rail-section",
      coverAI: "Illustration of a spot-welded thin-walled steel rail section",
      code: "PRJ-06",
      featured: 6,
      title: "Thin-Walled Rail Section Mass Optimization",
      org: "Automotive Body Structures Course Project, University of Michigan",
      dates: "Sep 2025 to Dec 2025",
      location: "Ann Arbor, MI",
      tags: ["Structures/FEA", "Optimization"],
      role: "Section design iterations and structural analysis",
      summary:
        "Cut the cross-section area of a stamped, spot-welded steel rail 80% while meeting axial, bending and stiffness targets.",
      inShort:
        "I took a stamped steel rail section through 10 design iterations, replaced beads with crowns to make ultra-high-strength steel formable, and cut its area 80% (2,107 to 428 mm²) while meeting every load and manufacturing target.",
      readouts: [
        { value: "80%", label: "lighter section (2,107 → 428 mm²)" },
        { value: "498 kN", label: "axial capacity (450 kN minimum)" },
      ],
      detailReadouts: [
        { value: "2,107 → 428 mm²", label: "section area, 80% cut vs the first load-compliant design" },
        { value: "498 kN", label: "axial capacity (450 kN minimum)" },
        { value: "27 kN·m", label: "bending capacity (10 kN·m minimum)" },
      ],
      tools: ["GAS 2.0", "Effective-width buckling analysis", "DFM/DFA", "Advanced high-strength steels"],
      sections: [
        {
          h: "Project Context",
          body: [
            "Car body rails are thin steel sections, stamped and spot-welded together, that carry crash and bending loads. In this Automotive Body Structures course project (Sep to Dec 2025), I minimized the mass of one rail section using GAS 2.0, a thin-walled section analysis tool based on effective-width buckling.",
          ],
        },
        {
          h: "Engineering Problem",
          body: [
            [
              "Loads: axial capacity above 450 kN, bending above 10 kN·m and effective stiffness (Ixx) above 2.0 × 10⁶ mm⁴.",
              "Package: an 80 x 160 mm envelope with 15 mm weld flanges.",
              "Manufacturing: at most 3 parts per spot weld, draft of at least 6°, radii of at least 3 mm, and forming stretch within 80% of the steel's total elongation.",
            ],
          ],
        },
        {
          h: "Approach & Methodology",
          body: [
            [
              "The 1 mm dual-phase steel baseline (560 mm²) failed every target.",
              "Beads raised axial capacity to 294 kN but couldn't reach 450 kN.",
              "Forming checks forced lower-strength steels, so the first design to meet the loads needed 3.2 and 3.5 mm walls (2,107 mm²).",
              "Shallower 3 mm beads brought it to 931 mm². Replacing beads with crowns then allowed martensitic and dual-phase steels at thinner gauges (521 mm²).",
              "A final 4-part split put thickness where stiffness needs it.",
            ],
            {
              imgs: [
                { img: "rail_section_optimization/03_beaded_iteration_section", cap: "Beaded iteration: beads fight buckling but add forming stretch." },
                { img: "rail_section_optimization/04_crowned_iteration_section", cap: "Crowned iteration: similar buckling control with far less stretch." },
              ],
            },
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            [
              "Beads vs crowns: switching to 3 mm crowns cut peak forming stretch from 25% to 7.8%, which made ultra-high-strength steel formable: CR 1350Y/1700T martensitic steel (1,350 MPa yield, 1,700 MPa tensile).",
              "Gauge distribution: the top and bottom walls carry most of the stiffness, so they got 1.1 and 1.09 mm martensitic steel while the side walls dropped to 0.5 mm.",
              "Stiffness governed: effective Ixx ended just 0.3% above its target, so it, not strength, set the final gauges.",
            ],
            { img: "rail_section_optimization/05_four_part_split_parts_table", cap: "Final 4-part split with a different steel and gauge for each part." },
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Cut section area 80% (2,107 to 428 mm²) from the first load-compliant design over 10 iterations.",
              "Met all targets: 498 kN axial (450 kN minimum), 27 kN·m bending (10 kN·m minimum) and effective Ixx of 2.006 × 10⁶ mm⁴.",
              "Peak stretch of 7.8%, within the 10.4% limit for the dual-phase part, and no die lock in any of the 4 parts.",
            ],
            { img: "rail_section_optimization/08_final_design_iteration_10", cap: "Final design (iteration 10): four parts, 0.5 to 1.1 mm gauges." },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "The biggest gains came from manufacturing insight, not just structural sizing: choosing a feature that forms easily (crowns) opened the door to much stronger steel, and that is what made thin walls possible.",
          ],
        },
      ],
    },
    {
      id: "light-switch-actuator",
      code: "PRJ-07",
      title: "IR-Controlled Light Switch Actuator",
      org: "Personal Project",
      dates: "Oct 2026",
      location: "",
      tags: ["Design & Mechanisms"],
      role: "Mechanism design, analysis, firmware and wiring",
      summary:
        "Designed a servo-driven linkage that flips a wall light switch from an IR remote, with CAD checks, a torque model, firmware and wiring.",
      inShort:
        "I designed a 3D-printable, servo-driven parallelogram linkage that flips a wall toggle switch from an IR remote, checked it in CAD and with a torque model, and wrote the Arduino firmware and wiring plan.",
      readouts: [
        { value: "0.17 N·m", label: "peak servo torque, lowest of 4 concepts (predicted)" },
        { value: "≥ 1.58 mm", label: "parked clearance for hand use (1.5 mm target)" },
      ],
      detailReadouts: [
        { value: "0.17 N·m", label: "peak servo torque, lowest of 4 concepts (predicted)" },
        { value: "≥ 1.58 mm", label: "parked clearance for hand use, 9 CAD cases (1.5 mm target)" },
      ],
      tools: ["FreeCAD", "Python", "C++", "Engineering drawings", "GD&T", "Linkage design", "Tolerance analysis"],
      sections: [
        {
          h: "Project Context",
          body: [
            "The goal was to switch a room light on and off from bed using the IR remote from an Arduino kit, with a 3D-printed mechanism beside the wall switch. No drilling, nothing touching the switch wiring, and the switch had to stay usable by hand.",
          ],
        },
        {
          h: "Engineering Problem",
          body: [
            [
              "The lever tip swings ±10 mm on an arc around a pivot hidden behind the plate, so the design was checked for pivots 5, 8 and 11 mm behind the plate face.",
              "Separate ON and OFF commands, so repeating a command is harmless.",
              "A small SG90 hobby servo has limited torque and travel, which makes the drive geometry critical.",
            ],
          ],
        },
        {
          h: "Approach & Methodology",
          body: [
            [
              "Compared 4 drive concepts with one contact model; the parallelogram linkage needed the lowest servo torque.",
              "Chose the parallelogram linkage: its coupler moves without rotating, so two fingers bracket the lever and push it up or down, then return to park.",
              "Built a parametric FreeCAD model driven by a 126-parameter table, with interference, clearance and motion checks run by script.",
              "Wrote Arduino firmware with a calibration console, a ±72° push limit and a servo that switches off after each push.",
            ],
            {
              imgs: [
                { img: "light_switch_actuator/03_pushing_down_on_to_off", cap: "Pushing ON to OFF at the lever's snap-over point." },
                { img: "light_switch_actuator/04_pushing_up_off_to_on", cap: "Pushing OFF to ON." },
              ],
            },
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            [
              "Energy, not leverage, is the real limit: pushing 6 N through the tip's travel takes about 70 N·mm of work, and the servo's limited swing caps the work it can deliver whatever the gearing.",
              "Kept the SG90 over a stronger MG996R servo, because the kit's power module can't safely supply the bigger servo's stall current.",
              "Brittle resin: the lowest stress safety factor is about 11 (at least 5 even after halving the resin's strength), so the parts are strong enough.",
            ],
            { img: "light_switch_actuator/09_torque_vs_crank_angle", cap: "Torque needed to flip the switch against what an SG90 can give, across crank angle." },
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Peak servo torque of 0.17 N·m at a 6 N switch force, the lowest of the 4 concepts (predicted).",
              "0 mm³ static interference across 19 part pairs, and no overlap through a −80° to +80° motion sweep (CAD checks).",
              "At least 1.58 mm parked clearance across 9 pivot and tape cases, against a 1.5 mm target.",
              "Repeated commands stop at least 0.75 mm short of the lever at the 72° firmware limit, so the servo never stalls against the switch.",
            ],
            {
              imgs: [
                { img: "light_switch_actuator/06_exploded_assembly", cap: "Exploded view in assembly order." },
                { img: "light_switch_actuator/08_wiring_diagram", cap: "Wiring diagram: the servo runs from the power module, never from the Arduino's 5 V pin." },
              ],
            },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "The result is a complete design package: parametric CAD, printable parts, dimensioned drawings, firmware, wiring and an acceptance test plan. Comparing concepts with one shared contact model made the choice clear.",
          ],
        },
      ],
    },
    {
      id: "morphing-kite",
      ogImage: "morphing_kite_mdo/12_merged_pareto_front", // figure used for this page's link-preview image
      coverAI: "Illustration of a tethered energy-harvesting kite and its ground drum",
      code: "PRJ-08",
      title: "Multidisciplinary Optimization of Morphing Energy Harvesting Kite",
      org: "Multidisciplinary Design Optimization Course Project, University of Michigan",
      dates: "Jan 2026 to Apr 2026",
      location: "Ann Arbor, MI",
      tags: ["Optimization", "Aerodynamics"],
      role: "Coupled models, sensitivity analysis and optimization",
      summary:
        "Built a multidisciplinary optimization framework to maximize power and cut cost for a tethered energy-harvesting kite.",
      inShort:
        "I built coupled MATLAB models of a tethered kite's aerodynamics, structure, tether and power, ran sampling and two optimizers, and found a predicted 12 kW, $3,000 design at 39% below baseline cost.",
      readouts: [{ value: "$3,000 at 12 kW", label: "predicted design, 39% below baseline cost" }],
      detailReadouts: [
        { value: "$3,000 at 12 kW", label: "predicted design, 39% below baseline cost" },
        { value: "~6x", label: "faster SQP solves after design-variable scaling" },
        { value: "within 0.1%", label: "simulated annealing vs SQP optima" },
      ],
      tools: ["MATLAB", "SQP (fmincon)", "Simulated annealing", "Latin Hypercube sampling", "Sensitivity analysis", "Pareto analysis"],
      sections: [
        {
          h: "Project Context",
          body: [
            "In airborne wind energy, a tethered kite flies in strong winds at altitude and pulls its tether off a ground drum to generate power. This Multidisciplinary Design Optimization course project (Jan to Apr 2026) asked how to design such a kite for the most power at the lowest cost.",
          ],
        },
        {
          h: "Engineering Problem",
          body: [
            "Maximize power and minimize cost across 6 design variables: chord, tether length, angle of attack, elevation angle, beam thickness and airfoil (NACA 2412, 4412 or 6412). Constraints: stress within yield with a 1.5 factor of safety, tip deflection within 10 mm, a tether tension limit and an aspect ratio of 4 to 20, at a fixed 12 m/s wind.",
            { img: "morphing_kite_mdo/02_mdo_architecture", cap: "MDO architecture: aerodynamics, structures, tether, power and cost models and how they connect." },
          ],
        },
        {
          h: "Approach & Methodology",
          body: [
            [
              "Built coupled MATLAB models: a drag polar with stall, an Euler-Bernoulli wing beam, Loyd-type tether tension and power from spool speed and tension.",
              "Sampled 10,000 designs by Latin Hypercube to rank which variables drive power.",
              "Optimized with Simulated Annealing and SQP (fmincon), using multi-start runs.",
              "Scaled the design variables using the Hessian to speed up SQP.",
              "Built weighted-sum power-cost Pareto fronts for each airfoil and merged them into one front.",
            ],
            {
              imgs: [
                { img: "morphing_kite_mdo/06_global_sensitivity_pie", cap: "Global sensitivity from 10,000 samples: elevation angle drives power most." },
                { img: "morphing_kite_mdo/09_optimizer_convergence", cap: "Optimizer convergence for each airfoil." },
              ],
            },
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            [
              "One-way coupling: running the models in sequence kept each evaluation fast enough for 10,000 samples and many optimizer runs. Aero-structural feedback is the next fidelity step.",
              "Finite differences: a forward-difference step of 1e-3 stepped over noise from table look-ups that would otherwise stall SQP.",
              "Active constraint: tip deflection, not stress, limited the span. The limit is reached near 3.45 m, so the 3.0 m baseline sits inside the feasible region.",
            ],
            { img: "morphing_kite_mdo/04_span_vs_deflection_constraint", cap: "Span sweep: deflection reaches its limit near 3.45 m." },
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Identified a predicted 12 kW, $3,000 design (NACA 6412, 14° angle of attack, 49.4 m tether): 9% more power and 39% lower cost than the 10.96 kW, $4,942 baseline.",
              "Elevation angle is the top power driver, followed by angle of attack.",
              "Simulated Annealing and SQP converged to optima within 0.1% of each other.",
              "Scaling the design variables cut SQP solve time ~6x (1.73 to 0.30 s).",
            ],
            { img: "morphing_kite_mdo/12_merged_pareto_front", cap: "Merged power-cost Pareto front across the three airfoils." },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "The Pareto front gives a designer clear choices instead of one answer. Next steps would be a dynamic figure-eight flight path, control, and higher-fidelity CFD and FEA.",
          ],
        },
      ],
    },
    {
      id: "lid-driven-cavity",
      code: "PRJ-09",
      title: "Lid-Driven Cavity Flow Simulation",
      org: "Computational Fluid Dynamics Course Project, IIT Roorkee",
      dates: "Jan 2025 to May 2025",
      location: "Roorkee, India",
      tags: ["Thermal/CFD"],
      role: "Solver development and parametric studies",
      summary:
        "Wrote a 2D CFD solver from scratch in Python for lid-driven cavity flow and mapped its stability and run-time limits.",
      inShort:
        "I wrote a vorticity-stream function CFD solver in Python, derived its wall conditions by hand, and mapped how lid speed and grid size change stability and run time.",
      readouts: [],
      tools: ["Python", "NumPy", "Vorticity-stream function", "SOR solver", "Finite differences"],
      sections: [
        {
          h: "Project Context",
          body: [
            "The lid-driven cavity is a classic CFD test case: a square box of fluid whose top wall slides sideways, driving a large recirculating vortex. This CFD course project at IIT Roorkee (Jan to May 2025) built a solver for it from scratch.",
          ],
        },
        {
          h: "Engineering Problem",
          body: [
            "The class's baseline code lost lid velocity over time, which gave unphysical results. The solver needed correct wall conditions, and its limits on speed and grid size needed mapping.",
          ],
        },
        {
          h: "Approach & Methodology",
          body: [
            [
              "Wrote a vorticity-stream function solver in Python for a 1 m x 1 m cavity on a 50 x 50 grid.",
              "Used successive over-relaxation (SOR) for the stream function step and central differences for vorticity transport.",
              "Derived the wall conditions by hand and updated the wall values of stream function, vorticity and velocity separately from the interior, which fixed the lost-lid-velocity problem.",
              "Swept lid velocity from 1 to 20 m/s and compared grid sizes.",
            ],
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            "Faster lids and finer grids both demand smaller time steps. Above 20 m/s the Courant number exceeds 1 and the explicit scheme goes unstable, so that set the practical speed limit. Finer grids resolve the corner eddies but cost run time steeply.",
            {
              imgs: [
                { img: "lid_driven_cavity/06_runtime_vs_lid_velocity", cap: "Run time grows roughly linearly with lid velocity." },
                { img: "lid_driven_cavity/09_runtime_vs_cells", cap: "Run time grows steeply with the number of cells." },
              ],
            },
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Stable solutions from 1 to 20 m/s, with the CFL limit (Courant number above 1) capping stable runs at 20 m/s.",
              "Run time grows linearly with lid velocity and steeply with mesh size, as finer grids resolve the corner eddies.",
            ],
            {
              imgs: [
                { img: "lid_driven_cavity/02_lid_1ms", cap: "Streamlines at a lid velocity of 1 m/s." },
                { img: "lid_driven_cavity/05_lid_20ms", cap: "Streamlines at 20 m/s, the stable limit." },
              ],
            },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "Writing a solver from scratch showed how much depends on boundary conditions: the bug in the baseline code was entirely in how the walls were updated.",
          ],
        },
      ],
    },
    {
      id: "airfoil-study",
      coverAI: "Illustration of an airfoil with flow streamlines",
      code: "PRJ-10",
      title: "Airfoil Angle of Attack and Shape Study",
      org: "Compressible Flow Course Project, IIT Roorkee",
      dates: "Jan 2024 to Apr 2024",
      location: "Roorkee, India",
      tags: ["Aerodynamics", "Thermal/CFD"],
      role: "CFD setup, parametric sweeps and post-processing",
      summary:
        "Studied in ANSYS Fluent how angle of attack, thickness and chord change lift and drag on three airfoils, plus a Mach 2 shock case.",
      inShort:
        "I swept three airfoils from 0° to 40° at Mach 0.5 in Fluent, located stall near 20°, measured how thickness and chord change lift and drag, and captured the shock pattern at Mach 2.",
      readouts: [],
      tools: ["ANSYS Fluent", "k-omega SST turbulence model", "Inflation-layer meshing", "Compressible flow"],
      sections: [
        {
          h: "Project Context",
          body: [
            "This Compressible Flow course project at IIT Roorkee (Jan to Apr 2024) studied how airfoil shape and angle of attack change aerodynamic forces at high subsonic speed, and what changes once the flow goes supersonic.",
          ],
        },
        {
          h: "Engineering Problem",
          body: [
            "How do angle of attack, thickness and chord affect lift and drag on the Selig S1223, NACA 0010-34 and NACA 64012 airfoils at Mach 0.5, and how does the flow around a symmetric airfoil change at Mach 2?",
          ],
        },
        {
          h: "Approach & Methodology",
          body: [
            [
              "ANSYS Fluent with the k-omega SST turbulence model at Mach 0.5 (166 m/s at 285 K).",
              "Meshed with a 0.12 mm first cell and 8 inflation layers to resolve the boundary layer.",
              "Swept 0° to 40° in 1° steps (41 cases per airfoil), with residuals converged to 1e-3.",
              "Varied NACA 0010-34 thickness from 50% to 150% and chord from 0.5 to 1 m.",
              "Simulated Mach 2 flow over NACA 0010-34 at 0° angle of attack.",
            ],
            {
              imgs: [
                { img: "airfoil_study/01_airfoil_3d_model", cap: "Airfoil model." },
                { img: "airfoil_study/02_mesh", cap: "Mesh with refinement around the airfoil." },
              ],
            },
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            "1° steps cost more runs but were needed to pin down where stall begins. A fine first cell and inflation layers raise cell count, but separation, and so stall, depends on resolving the boundary layer.",
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Located stall near 20° angle of attack, where lift drops sharply after rising steadily.",
              "Lift and drag both rise with thickness.",
              "At Mach 2, captured the bow shock: across it Mach number and stagnation pressure fall, stagnation temperature holds, and static temperature, pressure and density rise.",
            ],
            {
              imgs: [
                { img: "airfoil_study/06_naca64012_lift_drag_vs_aoa", cap: "NACA 64012: lift and drag against angle of attack, with the drop at stall." },
                { img: "airfoil_study/08_lift_vs_thickness", cap: "NACA 0010-34: lift rises with thickness." },
              ],
            },
            { img: "airfoil_study/10_mach2_contour_a", cap: "Mach 2: Mach number contour showing the bow shock ahead of the airfoil." },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "The study built a practical feel for compressible CFD setup: how mesh, step size and turbulence model choices decide whether stall and shocks are captured at all.",
          ],
        },
      ],
    },
    {
      id: "hydrogen-tank",
      code: "PRJ-11",
      title: "Design of Hydrogen ICE Fuel Tank",
      org: "Prof. Akshay Dvivedi, IIT Roorkee",
      dates: "Aug 2023 to Nov 2023",
      location: "Roorkee, India",
      tags: ["Structures/FEA", "Design & Mechanisms"],
      role: "Tank sizing, hand calculations and material selection",
      summary:
        "Sized a 350 bar hydrogen tank for 400 km of range and chose a carbon fiber design over steel and titanium using the team's FEA and a decision matrix.",
      inShort:
        "I sized a 350 bar hydrogen tank for a 400 km range from a Simulink drive-cycle model, compared steel, titanium and carbon fiber designs in the team's FEA, and selected a 5-layer carbon fiber laminate.",
      readouts: [{ value: "FOS ~1.375", label: "chosen carbon fiber tank (steel design: 0.72, fails)" }],
      detailReadouts: [
        { value: "9.75 kg", label: "hydrogen for 400 km (~401 L at 350 bar)" },
        { value: "FOS ~1.375", label: "chosen carbon fiber tank (steel design: 0.72, fails)" },
      ],
      tools: ["Simulink", "ANSYS Mechanical", "ANSYS ACP", "Hand calculations", "Decision matrix"],
      sections: [
        {
          h: "Project Context",
          body: [
            "Hydrogen internal combustion engines need compact, safe, high-pressure fuel storage. This project at IIT Roorkee (Aug to Nov 2023) designed a tank for a passenger car, using BMW i3 vehicle parameters on the UDDS city drive cycle.",
          ],
        },
        {
          h: "Engineering Problem",
          body: [
            "How much hydrogen does 400 km of range need, and how do you hold it at 350 bar safely without a heavy tank?",
            { img: "hydrogen_tank/02_tank_drawing", cap: "Tank drawing: cylindrical shell with hemispherical heads." },
          ],
        },
        {
          h: "Approach & Methodology",
          body: [
            [
              "Built a Simulink vehicle model on the UDDS cycle to find the energy, and so the hydrogen, needed for 400 km.",
              "Sized the tank volume at 350 bar using the Van der Waals equation.",
              "Calculated wall thickness by hand for a steel tank (52 mm shell, 24 mm heads).",
              "Compared steel, titanium and carbon fiber designs in the team's static FEA. The carbon layup was 5 layers of 230 GSM woven fabric at 0/90° over a 2 mm polyethylene core, built in ANSYS ACP.",
            ],
            {
              imgs: [
                { img: "hydrogen_tank/04_simulink_vehicle_model", cap: "Simulink vehicle model driven by the UDDS cycle." },
                { img: "hydrogen_tank/03_udds_drive_cycle", cap: "UDDS drive cycle: vehicle speed over time." },
              ],
            },
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            "Titanium had the highest safety factor but carbon fiber was far lighter, so the choice came down to a weighted decision matrix that balanced mass against safety. A mesh convergence study made sure the FEA safety factors could be trusted before comparing materials.",
            { img: "hydrogen_tank/06_mesh_convergence", cap: "Mesh convergence: the safety factor settles as elements are added." },
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "400 km needs 9.75 kg of hydrogen, about 401 L at 350 bar.",
              "The steel design failed in FEA (FOS 0.72), titanium reached ~2.67 and the carbon fiber laminate ~1.375.",
              "Selected the 5-layer carbon fiber laminate by decision matrix.",
            ],
            { img: "hydrogen_tank/07_fea_result", cap: "Static FEA safety factor plot on the tank." },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "The project connected a vehicle-level requirement (range) to component design (wall and layup), and showed that the strongest material isn't always the best choice once mass enters the decision.",
          ],
        },
      ],
    },
    {
      id: "crash-test",
      code: "PRJ-12",
      title: "Crash Test Analysis",
      org: "Society of Automotive Engineers (SAE), IIT Roorkee",
      dates: "Dec 2022 to Feb 2023",
      location: "Roorkee, India",
      tags: ["Structures/FEA", "Design & Mechanisms"],
      role: "Frame design and impact FEA",
      summary:
        "Designed a rule-compliant Formula Student spaceframe and used frontal-impact FEA to cut 5 kg of tubing.",
      inShort:
        "I designed a Formula Student spaceframe in SolidWorks, ran a 21.87 kN frontal impact analysis in ANSYS, and used the stress and safety-factor maps to resize and remove tubes, saving 5 kg.",
      readouts: [{ value: "−5 kg", label: "frame mass, after FEA-based tube resizing" }],
      tools: ["SolidWorks", "ANSYS Mechanical", "Static structural FEA"],
      sections: [
        {
          h: "Project Context",
          body: [
            "The spaceframe is a Formula Student car's main structure. This project with SAE IIT Roorkee (Dec 2022 to Feb 2023) designed one and checked it for a frontal impact.",
          ],
        },
        {
          h: "Engineering Problem",
          body: ["The frame must follow the rulebook's geometry and survive a frontal impact, while staying as light as possible."],
        },
        {
          h: "Approach & Methodology",
          body: [
            [
              "Built the spaceframe in SolidWorks from sketch planes, triangulated to rulebook constraints.",
              "Ran ANSYS static structural analysis with the rear bulkhead fixed and 21.87 kN applied to the front bulkhead.",
              "Mapped deformation, von Mises stress and factor of safety across the frontal load paths.",
            ],
            {
              imgs: [
                { img: "crash_test/03_frame_model", cap: "Spaceframe model." },
                { img: "crash_test/05_frontal_load", cap: "Frontal load applied at the front bulkhead." },
              ],
            },
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            "Tubes with large safety factors are carrying mass, not load. Resizing or removing them saves weight, but only where the stress maps show the load path stays intact.",
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Mapped the high-stress regions along the frontal impact load paths.",
              "Cut 5 kg from the frame by resizing and removing redundant tubes based on the stress and safety-factor results.",
            ],
            {
              imgs: [
                { img: "crash_test/07_von_mises_stress", cap: "Von Mises stress under the frontal impact load." },
                { img: "crash_test/08_factor_of_safety", cap: "Factor of safety across the frame." },
              ],
            },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "My first full design-and-analysis loop on a vehicle structure: let FEA show where material is and isn't working, then design accordingly.",
          ],
        },
      ],
    },
    {
      id: "bulletproof-vest",
      ogImage: "bulletproof_vest/09_temperature_contour", // figure used for this page's link-preview image
      code: "PRJ-13",
      title: "Design and Analysis of a Bulletproof Vest",
      org: "Engineering Analysis and Design Course Project, IIT Roorkee",
      dates: "Aug 2022 to Nov 2022",
      location: "Roorkee, India",
      tags: ["Structures/FEA"],
      role: "Layup design, impact and thermal simulation",
      summary:
        "Compared four layered vest stack-ups in ANSYS Explicit Dynamics and picked the one that deformed least and ran coolest.",
      inShort:
        "I built four layered vest designs in SolidWorks and ANSYS ACP, simulated a bullet impact in Explicit Dynamics, and selected the graphene, boron carbide and Spectra stack-up with the least deformation.",
      readouts: [{ value: "0.105 mm", label: "inner-layer deformation, chosen stack-up (Kevlar-based: 0.195 mm)" }],
      detailReadouts: [
        { value: "0.105 mm", label: "inner-layer deformation, chosen stack-up (Kevlar-based: 0.195 mm)" },
        { value: "25.1°C", label: "average temperature, chosen stack-up (others: 32°C to 35°C)" },
      ],
      tools: ["SolidWorks", "ANSYS ACP", "ANSYS Workbench", "Explicit dynamics", "Steady-state thermal analysis"],
      sections: [
        {
          h: "Project Context",
          body: [
            "Body armor has to stop a bullet while keeping the wearer comfortable. This Engineering Analysis and Design course project at IIT Roorkee (Aug to Nov 2022) compared layered vest designs by simulation.",
          ],
        },
        {
          h: "Engineering Problem",
          body: ["Stop a 0.61 g bullet at 480 m/s with the least back-face deformation, while weighing mass and heat comfort."],
        },
        {
          h: "Approach & Methodology",
          body: [
            [
              "Built 4 layered designs in SolidWorks and ANSYS ACP from Kevlar, graphene, ceramics (boron carbide, silicon carbide) and Spectra.",
              "Simulated the impact in ANSYS Explicit Dynamics.",
              "Ran steady-state thermal analysis on each stack-up.",
            ],
            {
              imgs: [
                { img: "bulletproof_vest/04_layered_stack", cap: "Layered vest stack in the model." },
                { img: "bulletproof_vest/02_bullet_model", cap: "Bullet model used in the impact simulation." },
              ],
            },
          ],
        },
        {
          h: "Engineering Judgement & Tradeoffs",
          body: [
            "The chosen graphene stack-up is the heaviest option (70.1 g against 55.6 g for the lightest). It won on a points-based ranking across weight, impact and thermal criteria, because its deformation and temperature advantages outweighed the extra mass.",
          ],
        },
        {
          h: "Key Results",
          body: [
            [
              "Each stack-up absorbed ~65% of the bullet's energy.",
              "Selected the graphene, boron carbide and Spectra stack-up: least deformation, 0.105 mm vs 0.195 mm for the Kevlar-based design.",
              "It also ran coolest in steady-state thermal analysis: 25.1°C average vs 32°C to 35°C for the others.",
            ],
            { img: "bulletproof_vest/09_temperature_contour", cap: "Steady-state temperature contour on the vest." },
          ],
        },
        {
          h: "Outcomes & Takeaways",
          body: [
            "It showed how to compare materials on several criteria at once instead of simply picking the strongest layer.",
          ],
        },
      ],
    },
  ],

  /* ====================================================================== */
  leadership: {
    org: "IIT Roorkee Motorsports",
    role: "Team Captain",
    dates: "Mar 2024 to Apr 2025",
    location: "Roorkee, India",
    readouts: [
      { value: "110+", label: "engineers led" },
      { value: "$65,000+", label: "budget managed" },
    ],
    points: [
      "Led a cross-functional team of 110+ engineers to design, integrate and test a Formula Student electric race car.",
      "Directed planning, procurement and a $65,000+ budget, delivering a race-ready car on schedule and on budget.",
      "Settled a powertrain vs vehicle dynamics trade-off, picking 10-inch wheels over a second motor on cost and timing.",
      "Built the costed Bill of Materials (BOM) and cost models, and managed laser, waterjet and machining job shops.",
      "Secured sponsorships from partners including Tesla and Log9 by leading the team's marketing and sponsor outreach.",
    ],
    photos: [
      { img: "leadership/01_team_with_e18_car_2025", cap: "The team with the E18 car, 2025." },
      { img: "leadership/02_formula_student_uk_2023_silverstone_team", cap: "Formula Student UK 2023, Silverstone." },
      { img: "leadership/03_formula_student_uk_2023_all_teams", cap: "All teams at Formula Student UK 2023." },
      { img: "leadership/04_mathworks_modelling_award_celebration", cap: "Celebrating the MathWorks Modelling Award, Formula Bharat 2024." },
      { img: "leadership/05_mathworks_skidpad_simulation_challenge_2025_trophy", cap: "MathWorks Skidpad Simulation Challenge 2025 trophy." },
      { img: "leadership/06_with_design_judge", cap: "With a design judge at competition." },
    ],
  },

  education: [
    {
      school: "University of Michigan",
      logo: "01_logos/edu_umich",
      degree: "Master of Science in Engineering, Mechanical Engineering",
      dates: "Expected May 2027",
      location: "Ann Arbor, MI",
      readouts: [{ value: "4.0/4.0", label: "GPA" }],
      badges: ["Tau Beta Pi Engineering Honor Society"],
      coursework: ["Advanced Heat Transfer", "Finite Element Methods", "Structural Dynamics and Qualification", "Automotive Body Structures Design", "Multidisciplinary Design Optimization", "Fundamentals of Vehicle Dynamics", "Designing Quality (Six Sigma, Black Belt Trained)"],
    },
    {
      school: "Indian Institute of Technology Roorkee",
      logo: "01_logos/edu_iit_roorkee",
      degree: "Bachelor of Technology, Mechanical Engineering",
      dates: "May 2025",
      location: "Roorkee, India",
      readouts: [
        { value: "9.21/10", label: "GPA" },
        { value: "5/217", label: "Department rank" },
      ],
      badges: [],
      coursework: ["Manufacturing Technology", "Strength of Materials", "Heat and Mass Transfer", "Fluid Mechanics"],
    },
    {
      school: "Technical University of Munich",
      logo: "01_logos/edu_tu_munich",
      degree: "Study abroad semester",
      dates: "Apr 2024 to Sep 2024",
      location: "Munich, Germany",
      readouts: [],
      badges: [],
      coursework: ["Turbulent Flows", "Boundary Layer Theory", "Spacecraft Technology"],
    },
  ],

  honors: [
    {
      group: "Academic Recognition",
      items: [
        { title: "Tau Beta Pi Engineering Honor Society", where: "University of Michigan", year: "2026" },
        { title: "Ajit Singh Yadav Memorial Proficiency Prize for academic excellence in Mechanical Engineering", where: "IIT Roorkee", year: "2024" },
        { title: "Most Electrifying Presenter Award", where: "Uttarakhand Udyog Mahotsav", year: "2023" },
        { title: "JEE Advanced: All India Rank 2,887 of 141,699 candidates", where: "IIT entrance exam, India", year: "2021" },
        { title: "JEE Main: All India Rank 5,293 of ~939,000 candidates (top 0.6%)", where: "National engineering entrance exam, India", year: "2021" },
      ],
    },
    {
      group: "Formula Student",
      items: [
        { title: "1st Place, MathWorks Skidpad Simulation Challenge", where: "Formula Bharat", year: "2025" },
        { title: "1st Place, Vehicle Engineering Design (VED) among 52 teams", where: "Formula Bharat", year: "2024" },
        { title: "3rd Place, MathWorks Modelling", where: "Formula Bharat", year: "2024" },
        { title: "1st Place, Engineering Design (Asian teams) and Cost Event (Indian teams)", where: "Formula Student UK, Silverstone", year: "2023" },
        { title: "MathWorks Modelling Award", where: "Formula Bharat", year: "2023" },
        { title: "3rd Place, Concept Goals Management Report (national)", where: "Formula Bharat", year: "2023" },
      ],
    },
  ],

  /* Recommendations: real quotes only. Leave the list empty to hide the section and its nav link.
     Example: { quote: "...", name: "Jane Doe", title: "Senior Engineer, Company", relationship: "Managed Aditya at Company", link: "https://www.linkedin.com/in/..." } */
  recommendations: [
    {
      quote: "As the founder, I had the opportunity to work closely with Aditya during his internship tenure at DeployNXT. He contributed to deployable mechanism design, precision motion concepts, and manufacturable assemblies, showing strong initiative and attention to practical engineering details. He is dependable, able to work independently when needed, and consistently delivered thoughtful, well-structured work, we enjoyed working with him. He was receptive to feedback and showed steady growth throughout his time with the team. I believe he has strong potential as a Mechanical Design Engineer.",
      name: "Kunal Naik",
      title: "Co-Founder, DeployNXT",
      relationship: "Managed Aditya directly · LinkedIn recommendation, Feb 2026",
      link: "https://www.linkedin.com/in/kunalnaik0013/",
    },
  ],

  contact: {
    heading: "Hiring for design, CAE, thermal, CFD or analysis roles?",
    text: "I'm available for full-time roles after I graduate in May 2027. Email is the fastest way to reach me.",
    // Web3Forms access key (public by design). Leave empty ("") to hide the contact form.
    web3formsKey: "64df48db-756d-4794-93a3-3628e25adecc",
  },

  // GoatCounter site code (adityaphadnis.goatcounter.com). Leave empty ("") to turn visitor counting off.
  analytics: { goatcounter: "adityaphadnis" },

  skills: [
    {
      group: "Design & Simulation",
      items: ["SolidWorks", "Onshape", "ANSYS Workbench", "ANSYS Fluent", "ANSYS Icepak", "ANSYS Mechanical", "ANSYS ACP", "Abaqus", "Simulink", "XFLR5", "VSPAero"],
    },
    {
      group: "Fabrication",
      items: ["Composite manufacturing", "3D printing", "GD&T", "Engineering drawings", "DFM/DFA", "Laser cutting", "Epoxy adhesives", "Materials testing (UTM)"],
    },
    { group: "Programming", items: ["Python", "C++", "Fortran", "MATLAB", "NumPy"] },
  ],
};
