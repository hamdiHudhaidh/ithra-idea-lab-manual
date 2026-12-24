/* Ithra Idea Lab — Interactive Manual (wireframe)
   Content extracted from idea-lab-policy-manual.docx.
   Anything the manual does not state is written as NS ("[Not specified in manual]"). */
(function () {
  const NS = "[Not specified in manual]";

  const doc = {
    title: "Idea Lab Policy Manual",
    org: "King Abdulaziz Center for World Culture",
    unit: "Creativity Innovation Unit",
    year: "2026",
    processNumber: "Unit Name - XX (Sequence order of the process)",
    revision: "01",
    issueDate: "21 December 2026",
    effectiveDate: "",
    status: "Draft",
    footer: "2026 Saudi Aramco | Company General Use",
    approvalSheet: [
      { role: "Prepared by", by: "Owner Organization Employee" },
      { role: "Reviewed by", by: "Owner Organization Supervisor" },
      { role: "Reviewed by", by: "Operational Excellence Supervisor" },
      { role: "Recommended by", by: "Owner Division Manger" },
      { role: "Approved by", by: "Owner Department Director" },
    ],
    processOwner: "Processes Owner: (Name of the unit responsible for developing, implementing this process).",
    processOwnerExample: "Example: Training & Development Unit / Change Enablement Team",
    contents: [
      "Policy Purpose", "Policy Statement", "Mission, Vision, History, Strategy", "Policies",
      "Responsibilities - Ownership and Attribution", "Programs", "Forms & Documentation",
      "Intellectual Property (IP) & Legal Policy", "Responsibilities", "Areas Covered by This Policy",
    ],
  };

  const purpose = "The purpose of this manual is to establish a unified framework for the Idea Lab initiatives at Ithra. It defines the guidelines, legal frameworks, and operational standards for all creative programs, including Ithra Design Week, Idea Lab Societies, Workshops, and Community Projects. This manual ensures alignment with Ithra’s strategic vision to be the leading regional hub for design, creativity, and innovation.";
  const statement = "Ithra is committed to enabling creativity seekers to experiment and transform ideas into impactful applications across design fields. This policy mandates that all Idea Lab activities adhere to principles of interdisciplinary collaboration, experimental innovation, and sustainability. It governs the intellectual property rights, partnership structures, and programmatic execution of all Idea Lab outputs, ensuring that talent development and creative production are supported by robust facilities, knowledge resources, and strategic partnerships.";

  /* ---------------- Page 1: roles ---------------- */
  const roles = [
    {
      id: "role-new-member", title: "New Team Member",
      summary: "Understand the Idea Lab, its rules and the spaces.",
      checklist: [
        "Read the Policy Manual Purpose and Statement (sections 1–2).",
        "Learn the Mission, Vision, History and Strategic Objectives (section 3).",
        "Review the Overall Guidelines (section 4).",
        "Get to know the Knowledge Tower spaces on Levels 4–7 (section 10).",
        "Read the Code of Conduct (section 6).",
      ],
      rules: [
        "New employees must be provided this document as an entry-level reference to understand the rules and regulations. They can use this report as a means of support to guide them on what steps to take and to identify all required training.",
        "Information will be shared with the entire team as a reference to protocol and procedures within the Idea Lab.",
      ],
      jumps: [["identity", "Identity & Strategy"], ["floor-map", "Knowledge Tower Floor Map"], ["partnerships", "Code of Conduct"], ["governance", "Governance & Onboarding"]],
    },
    {
      id: "role-running", title: "Running a Program",
      summary: "Eligibility, lead times, forms and documentation.",
      checklist: [
        "Confirm participant eligibility and registration for the program (Attendance & Participation Policy).",
        "Request catering a maximum of 5 days prior to the program; signed off by the running supervisor (7.4).",
        "If extra assistance is needed, request volunteers a minimum of 5 days prior to the start date, by email to the volunteers team (7.6).",
        "Arrange gate passes for videographers, photographers and anyone entering with equipment (7.5).",
        "Collect the Program Prior Entry Consent Form (Form 05) from participants (7.6.3, 5.3).",
        "Keep registration logs, attendance sheets and outcome submissions (Documentation & Tracking).",
        "Maintain collection records for items entering the Idea Lab Collection (7.1–7.3).",
      ],
      rules: [
        "All participants must register via the official Idea Lab database/application form prior to the event.",
        "Participants must sign and submit the digital IP/Legal Agreement and Participant Agreement before the start of any Challenge, Workshop, or Residency.",
      ],
      jumps: [["programs", "Programs & Eligibility"], ["operations", "Operations & Forms Timeline"], ["floor-map", "Floor Map"]],
    },
    {
      id: "role-partner", title: "Partner / Designer",
      summary: "Partnership tiers, credit and rights.",
      checklist: [
        "Identify the partnership tier: Knowledge Partner, Execution Partner or Sponsor.",
        "Credit Ithra / Idea Lab on developed content (Ithra logo).",
        "Understand who owns the IP of the design vs the product/outcome.",
        "Agree commercial product pricing points with Ithra (designers).",
        "Engage with Ithra social media/PR when showcasing commercially (production partners).",
      ],
      rules: [
        "All participants that develop content will obtain full ownership of their property but will be required to credit Idea Lab through their content.",
        "Designers own the IP of the design. Production Partner owns the IP of the product/outcome.",
      ],
      jumps: [["partnerships", "Partnership Tiers"], ["ip-ownership", "Rights Matrix"]],
    },
    {
      id: "role-legal", title: "IP & Legal Check",
      summary: "Ownership, attribution, consent and communications approval.",
      checklist: [
        "Check ownership: individual projects vs workshop projects (5.2).",
        "Confirm credit and attribution using the Ithra logo (5.2).",
        "Confirm the Program Prior Entry Consent Form is filled for photos and information (5.3).",
        "Get Ithra Communication Division approval before content creation or media agreements (5.3).",
        "Review the rights matrix: Aramco/Ithra, Designer, Production Partner (8.1–8.3).",
        "Check documentation requirements before, during and after (8.4).",
      ],
      rules: [
        "The Idea Lab will not own the intellectual rights of any participating idea, or any idea developed during the program by an individual participant or a group of participants.",
        "The Idea Lab will follow Saudi Ministry of Commerce and Industry intellectual property laws and regulations, as Saudi Arabia is a member of the World Intellectual Property Organization.",
      ],
      jumps: [["ip-ownership", "IP, Ownership & Governance"], ["operations", "Form 05 Consent"]],
    },
  ];

  /* ---------------- Page 2: identity ---------------- */
  const identity = {
    mission: "Enable creativity seekers to experiment and transform ideas into impactful applications across design fields, by activating creativity and pursuing innovation.",
    vision: "To be the leading regional creative house to cultivate innovative thinking by exploring imaginatively, experimenting playfully, and producing collaboratively.",
    history: "The Idea Lab is a component of The King Abdulaziz Center for World Culture (Ithra), a project by Saudi Aramco to serve the advancement of the public. Ithra opened its doors in 2018, with the Idea Lab serving as its center for applied creativity and innovation. The Idea Lab focuses on interdisciplinary collaboration, cross-cultural engagement, and actionable solutions to real-world problems.",
    priority: "The Idea Lab aims to be a Hub for Creatives and Designers and a Destination for Local and International Creatives.",
    objectives: [
      {
        id: "obj-1", title: "Strategic Objective 1: Develop Local Sector & Talent",
        actions: ["Provide facilities/fabrication tools for ideation.", "Provide knowledge for ideation/production.", "Highlight design’s role across sectors.", "Facilitate opportunities to empower talent."],
        proof: ["Immersive Lab, Materials Library, The Factory.", "Machines, Idea Lab Venues.", "Workshops, Societies, Creative Solutions Residency.", "Challenges, School Visits, Ithra Design Week.", "Public Experiences & Tours."],
      },
      {
        id: "obj-2", title: "Strategic Objective 2: Enable Creative Content Creation & Production",
        actions: ["Provide access to knowledge/production resources.", "Incubate ideas into tangible outcomes.", "Provide funds for individuals.", "Create collaborations/partnerships for entities."],
        proof: [
          "Individuals: Immersive Lab, Materials Library, The Factory, Machines, Challenges (Knowledge Partners), Workshops, Ithra Design Week, Immersive Lab, Societies Projects.",
          "Entities: Creative Solutions, Ithra Design Week Challenges, Societies Projects, Co-developers (RCU, SDF, Mazaj, Ing, Waraq).",
        ],
      },
    ],
    guidelines: [
      "Contribute to a better understanding of Saudi innovation and creativity by developing high-quality, culturally appropriate in-house publishing programs.",
      "Make Idea Lab-generated content available for use in external content that supports the Center’s Vision and Mission.",
      "Collaborate with aligned organizations that produce content equivalent to the ideals and goals of the Idea Lab.",
      "Make content available to local and international audiences through a range of distribution and marketing platforms.",
      "Share content through multiple outlets and deliverables to reach a wide range of individuals.",
      "Support the use of Center products and resources for outside content with reference to copyright, confidentiality, and conservation restrictions.",
      "Utilize the Idea Lab’s accessibility to networks, facilities, and equipment to support the needs of the community and demographic.",
      "Promote the Idea Lab space as a hub for the demographic to use with the support of the team and connections to professionals.",
      "Comply with relevant national and international copyright and intellectual property requirements.",
      "Ensure that all documentation is stored and maintained for the purpose of future accession and relevance.",
      "Maintain a collection of educational objects, materials, and programs that deliver quality learning experiences to a wide set of individuals in various fields.",
      "Not own the intellectual rights of any participating idea, or any idea developed during the program by an individual participant or a group of participants.",
      "Follow Saudi Ministry of Commerce and Industry intellectual property laws and regulations, as Saudi Arabia is a member of the World Intellectual Property Organization.",
      "Reflect the Center’s Mission and Vision and contribute to the achievement of Idea Lab objectives.",
      "Deliver quality programs to support the growth and learning within the community.",
      "Promote awareness of the Idea Lab and support for its programming.",
      "Support a culture of authorship within the Idea Lab.",
      "Provide a space for connecting individuals with professionals and supporting their ideas, needs, and creations with educational experiences.",
      "Maintain records for all programs, participants, and individual/workshop content development that has been pursued within the Idea Lab.",
      "Use documentation to monitor all progress and production within the Idea Lab for future use and policy purposes.",
    ],
  };

  /* ---------------- Page 3: floor map ---------------- */
  const spaces = [
    { id: "material-library", level: 4, name: "Material Library", age: "10+", capacity: "25 - 30", hours: "", manual: "",
      purpose: "This exhibition celebrates the limitless potential of materials, emphasizing their influence on design, technology, and sustainability. A curated library to explore material samples that transcends disciplines, and witness their implementation in market ready products, 'Material Explorations' aims to inspire, educate, and deepen the visitors understanding of the profound processes within material science and creation." },
    { id: "storage-room", level: 4, name: "Storage Room", age: "-", capacity: "-", hours: "", manual: "", purpose: "" },
    { id: "red-room", level: 4, name: "Red Room", age: "16+", capacity: "25 - 30", hours: "", manual: "-",
      purpose: "Idea Lab’s Makerspace provides an exciting collection of fabrication tools and machines that help build and prototype your ideas." },
    { id: "office-area", level: 4, name: "Office Area", age: "16+", capacity: "", hours: "", manual: "-", purpose: "" },
    { id: "show-tank", level: 5, name: "Show Tank Exhibition", age: "10+", capacity: "40 – 50", hours: "", manual: "Idea Lab Collection -Assets",
      purpose: "A curated selection of designs that narrate the story of creativity and innovation. The collection represents diverse creative approaches in their conception, development, production, construction, social impact, and usage. Highlighting various aspects of design such as industrial, fashion, graphic, materials and architectural design. It serves as a comprehensive resource that showcases the evolution, diversity, and cultural significance of design, that supports our programs.",
      extra: { label: "Permanent Exhibition (from the lab): Idea Lab Collection, Societies outcomes, Tanween Challenges and CS outcomes",
        text: "This exhibition takes visitors through the journey of the design process from ideation, to initial designs and prototypes, passing through the challenges of implementation, and culminating in final products. It spotlights diverse techniques—from intricate folding to the eco-conscious realm of upcycling. Featuring outcomes from our Idea labs’ society members, Tanween Challenges program, the immersive of Creative Solution and design collection." } },
    { id: "immersive-lab", level: 5, name: "Immersive Lab", age: "13+", capacity: "30", hours: "", manual: "Immersive Lab manual",
      purpose: "The Immersive Lab is a digital fabrication space to inspire and engage creatives, develop ideas and prototypes, promote, demo and showcase innovative immersive content." },
    { id: "think-tank", level: 6, name: "Think Tank", age: "16+", capacity: "30 – 40", hours: "", manual: "-",
      purpose: "The Think Tank is where brainstorming begins. Here is where ideas are discussed, debated, and collaborated upon to further develop into fine-tuned project concepts." },
    { id: "printing-house", level: 7, name: "Printing House", age: "10+", capacity: "20", hours: "", manual: "Printing House manual", purpose: "" },
  ];

  /* ---------------- Page 4: programs ---------------- */
  // ageGroups / audiences are tags derived only from the eligibility table in the manual.
  const programs = [
    { id: "p-societies", num: "6.1", name: "Idea Lab Societies",
      desc: "A vibrant hub bringing together professionals, emerging creatives, enthusiasts, and students. Societies serve as platforms to inspire, engage, co-develop projects, and celebrate talent.",
      list: ["Architecture", "Graphic Design", "Immersive Design", "Product design"], listLabel: "Disciplinary tracks",
      eligibility: ["(Ages 16+).", "Professionals, Emerging Creatives, Enthusiasts, and Students.", "Participants must commit to a specific disciplinary track (Architecture, Graphic Design, Immersive Design, product design) and attend regular meet-ups."],
      ageGroups: ["16"], audiences: ["professionals", "emerging", "enthusiasts", "students"] },
    { id: "p-workshops", num: "6.2", name: "Idea Lab Workshops",
      desc: "A series of hands-on workshops aimed at stimulating creativity through the process of making, exploring new design theories and practices.",
      eligibility: ["Ithra Societies members.", "Youth (Ages 16+).", "School Visits (Ages 13+).", "University Students.", "Corporate (Entry-Mid Level for design; High-Level for non-design strategy).", "Mass Public (Demo Sessions only, 15–40 mins).", "Priority is given to Societies members and registered students."],
      ageGroups: ["13", "16"], audiences: ["societies", "youth", "schools", "students", "corporate", "public"] },
    { id: "p-idw", num: "6.3", name: "Ithra Design Week",
      desc: "Ithra Design Week is the King Abdulaziz Center for World Culture (Ithra) annual celebration of design, creativity, and innovation, and a leading regional hub for design practices from Ithra and beyond. The program celebrates creativity and innovation across industries.",
      list: ["Keynote Addresses", "Talks", "Panels", "Exhibitions", "Networking", "Live Demonstrations", "Workshops", "Masterclasses", "Mega Challenge", "Installations", "Food Experiences", "Live Performances"], listLabel: "Program components",
      eligibility: ["All ages (Ages 3+).", "Professionals, Students & Emerging Creatives, Amateur Enthusiasts, Sponsors & Partners."],
      ageGroups: ["3", "13", "16"], audiences: ["professionals", "students", "emerging", "enthusiasts", "sponsors"] },
    { id: "p-challenges", num: "6.4", name: "Ithra Design Week Challenges",
      desc: "Ithra design week challenges are a 6-day design hackathon that offers a unique opportunity for designers across all disciplines to tackle real-world problems.",
      list: ["Urban Spaces Design Challenge", "Product Design Challenge", "Visual Communication Design Challenge", "Global Impact Challenge"], listLabel: "Challenges",
      eligibility: ["(Ages 16+).", "Students (Undergraduate/Graduate).", "Emerging Creatives.", "Enthusiasts (Non-professionals with strong concepts).", "Practitioners (Established designers).", "Teams are encouraged to be interdisciplinary to meet evaluation criteria. Group Leaders may be Heads of Studios, SMEs, or Faculty."],
      ageGroups: ["16"], audiences: ["students", "emerging", "enthusiasts", "practitioners"] },
    { id: "p-immersive", num: "6.5", name: "Immersive Lab (Residency & Immersive)",
      desc: "A 6-month immersive design residency that pushes the boundaries of creative expression through immersive technologies such as VR, AR, and MR.",
      eligibilityLabel: "Eligibility listed in the manual as “Immersive Sessions”",
      eligibility: ["(Ages 13+).", "(Formerly Creative Solutions Residency)", "Creatives with experience in digital storytelling, VR/AR/MR.", "Portfolio review required. Commitment to a 6-month cycle and ability to use XR tools."],
      ageGroups: ["13", "16"], audiences: ["xr"] },
    { id: "p-factory", num: "6.6", name: "The Factory & Materials Library",
      desc: "Interactive workspace for plastic recycling and sustainable sub-materials. The Materials Library is a curated collection of samples for exploration and experimentation.",
      eligibility: [], ageGroups: [], audiences: [] },
    { id: "p-community", num: "6.7", name: "Community-Driven Projects",
      desc: "Collaborative initiatives involving specific communities to create and engage with artistic endeavors.",
      sub: { title: "Outreach Programs", text: "A channel for engaging with core stakeholders beyond Ithra, including universities, industry events, and international partners." },
      eligibility: [], ageGroups: [], audiences: [] },
  ];

  const ageFilters = [
    { id: "3", label: "Ages 3+ (all ages)" },
    { id: "13", label: "Ages 13+" },
    { id: "16", label: "Ages 16+" },
    { id: "ns", label: "Not specified in manual" },
  ];
  const audienceFilters = [
    { id: "societies", label: "Societies members" },
    { id: "youth", label: "Youth" },
    { id: "schools", label: "School visits" },
    { id: "students", label: "Students" },
    { id: "corporate", label: "Corporate" },
    { id: "public", label: "Mass public" },
    { id: "professionals", label: "Professionals" },
    { id: "emerging", label: "Emerging creatives" },
    { id: "enthusiasts", label: "Enthusiasts" },
    { id: "practitioners", label: "Practitioners" },
    { id: "sponsors", label: "Sponsors & partners" },
    { id: "xr", label: "XR / digital storytelling creatives" },
    { id: "ns", label: "Not specified in manual" },
  ];

  const attendance = {
    intro: "This policy governs eligibility, registration, and conduct for all Idea Lab programs, including Workshops, Challenges, Societies, and Exhibitions.",
    general: [
      { t: "Registration", d: "All participants must register via the official Idea Lab database/application form prior to the event." },
      { t: "Agreements", d: "Participants must sign and submit the digital IP/Legal Agreement and Participant Agreement before the start of any Challenge, Workshop, or Residency." },
      { t: "Credit", d: "Participants must acknowledge Ithra and the Idea Lab Design Week in all public outputs related to their participation." },
    ],
    tracking: [
      { t: "Registration Log", d: "Collect Name, Email, Affiliation, Discipline, and Portfolio Link." },
      { t: "Attendance Sheet", d: "Sign-in/Sign-out sheets for all workshops, challenges, and societies meetings." },
      { t: "Outcome Submission", d: "Participants must submit final designs/prototypes via the designated platform and provide High-Res Sketches/Photos for the Idea Lab Collection." },
    ],
  };

  const partners = [
    { id: "pt-knowledge", name: "Knowledge Partner (SMEs/Experts)", fields: [
      ["Value", "Ability to develop educational programs, deliver knowledge, innovate, and execute."],
      ["Contribution", "Minimum 10,000 SAR (or equivalent expertise)."]] },
    { id: "pt-execution", name: "Execution Partner", fields: [
      ["Value", "Ability to execute and commit."],
      ["Requirement", "Willingness to innovate and go beyond the challenge."]] },
    { id: "pt-sponsor", name: "Sponsors", fields: [
      ["Role", "Financial support for exhibition, development, and awards."]] },
  ];

  const conduct = [
    { id: "cc-punctuality", name: "Punctuality", text: "Participants are expected to arrive on time." },
    { id: "cc-noshow", name: "No-Show Policy", text: "Repeated no-shows without prior notice may result in disqualification from future Challenges or exclusive Workshops." },
    { id: "cc-safety", name: "Safety", text: "Users of Makerspaces (Fab Lab, The Factory) must complete mandatory safety inductions before operating machinery." },
    { id: "cc-professionalism", name: "Professionalism", text: "All interactions must adhere to Ithra’s code of conduct, emphasizing Collaboration and Quality." },
  ];

  /* ---------------- Page 5: operations ---------------- */
  const timeline = [
    { phase: "Before", when: "≥ 5 days before start", items: [
      { id: "op-volunteers", title: "Volunteers Request", ref: "7.6", lead: "Minimum of 5 days prior to start date",
        party: "Request sent via email to the volunteers team",
        rule: "If a program requires extra assistance, volunteers must be requested for a minimum of 5 days prior to start date.",
        fields: ["Number of volunteers", "Date of program", "Location", "Duration of program", "Title of program"] },
      { id: "op-catering", title: "Catering Form", ref: "7.4", lead: "Maximum of 5 days prior to program",
        party: "Idea Lab team requests; all requests must be signed off by the running supervisor before submission",
        rule: "Idea Lab team must request catering a maximum of 5 days prior to program. All requests must be signed off by running supervisor before submission.",
        fields: ["Type of food", "Number of participants", "Date of program", "Location", "Title of program"] },
      { id: "op-gatepass", title: "Gate Pass", ref: "7.5", lead: NS,
        party: "Idea Lab employee fills out the form (in Google Drive) and forwards it to the Command team",
        rule: "Gate passes are required for visitors that fall under the following: Videographer; Photographer; Entering with equipment (speakers, cameras, etc.).",
        fields: ["Car information (color, license plate, etc.)", "Name of person arriving", "List of materials they will bring", "Program name", "Date of entry"] },
      { id: "op-consent", title: "Form 05: Program Prior Entry Consent Form", ref: "7.6.3 · 5.3", lead: "Before entry (prior entry)",
        party: "Filled out by all Idea Lab participants",
        rule: "A “Program Prior Entry Consent Form” is required to be filled out by all Idea Lab participants for the usage of photos and information.",
        fields: [], note: "The manual names Form 05 but does not list its fields." },
      { id: "op-registration", title: "Registration & Agreements", ref: "Attendance & Participation Policy · A", lead: "Prior to the event / before the start",
        party: "All participants",
        rule: "All participants must register via the official Idea Lab database/application form prior to the event. Participants must sign and submit the digital IP/Legal Agreement and Participant Agreement before the start of any Challenge, Workshop, or Residency.",
        fields: ["Registration Log: Name, Email, Affiliation, Discipline, and Portfolio Link"] },
      { id: "op-doc-before", title: "Documentation: Before", ref: "8.4", lead: "Before",
        party: NS, rule: "Templates for briefs, partner info, application forms, database building, and signed agreements.", fields: [] },
    ] },
    { phase: "During", when: "Program dates", items: [
      { id: "op-attendance", title: "Attendance Sheet", ref: "Documentation & Tracking · C", lead: "During workshops, challenges and societies meetings",
        party: NS, rule: "Sign-in/Sign-out sheets for all workshops, challenges, and societies meetings.", fields: [] },
      { id: "op-safety", title: "Safety Induction (Makerspaces)", ref: "Code of Conduct · D", lead: "Before operating machinery",
        party: "Users of Makerspaces (Fab Lab, The Factory)", rule: "Users of Makerspaces (Fab Lab, The Factory) must complete mandatory safety inductions before operating machinery.", fields: [] },
      { id: "op-doc-during", title: "Documentation: During", ref: "8.4", lead: "During",
        party: NS, rule: "Coverage (interviews, photos, videos), professional documentary filming, sketch scanning.", fields: [] },
    ] },
    { phase: "After", when: "After the program", items: [
      { id: "op-outcome", title: "Outcome Submission", ref: "Documentation & Tracking · C", lead: "After / on completion",
        party: "Participants", rule: "Participants must submit final designs/prototypes via the designated platform and provide High-Res Sketches/Photos for the Idea Lab Collection.", fields: [] },
      { id: "op-collection", title: "Collection Records", ref: "7.1–7.3", lead: "Ongoing records",
        party: "The institution’s staff (7.1); Idea Lab is responsible for accession records (7.2)",
        rule: "Show Tank Exhibition - Idea Lab Collection - Assets: The institutions’ staff will create and maintain documentation for all collections. These records are to establish legal title and ownership to collections, identify collections objects and their provenance, and track the location of collections objects. Idea Lab is responsible for creating and maintaining records of accessions, deaccessions. Accessions will be recorded in a permanent register including loans, objects, and catalog records.",
        fields: [] },
      { id: "op-doc-after", title: "Documentation: After", ref: "8.4", lead: "After",
        party: NS, rule: "Full cycle documentation, case studies, press kits.", fields: [] },
    ] },
  ];

  const collectionChecklist = [
    { id: "cr-name", text: "Object Name" },
    { id: "cr-title", text: "Title (if applicable)" },
    { id: "cr-desc", text: "Identifying description of object" },
    { id: "cr-number", text: "Assigned number" },
    { id: "cr-marks", text: "Other identifying marks" },
    { id: "cr-legal", text: "Legal status of object" },
    { id: "cr-condition", text: "Condition of object" },
    { id: "cr-location", text: "Location of object" },
  ];

  /* ---------------- Page 6: IP & governance ---------------- */
  const rights = [
    { id: "rights-ithra", column: "Aramco / Ithra", ref: "8.1", items: [
      { id: "r-i1", text: "Ithra holds the license to showcase products/outcomes in events, media, and exhibitions." },
      { id: "r-i2", text: "Ithra has the right to commercially use the product/outcome." },
      { id: "r-i3", text: "Ithra must inform designers/production partners in case of producing inspired products." },
      { id: "r-i4", text: "Designers must be credited at all times." },
    ] },
    { id: "rights-designers", column: "Designers", ref: "8.2", items: [
      { id: "r-d1", text: "Designers own the IP of the design." },
      { id: "r-d2", text: "Designers must inform Ithra of participation/progress and credit Ithra." },
      { id: "r-d3", text: "Commercial product pricing points must be agreed upon between designers and Ithra." },
    ] },
    { id: "rights-production", column: "Production Partners", ref: "8.3", items: [
      { id: "r-p1", text: "Production Partner owns the IP of the product/outcome." },
      { id: "r-p2", text: "Installations: Ithra has the license to showcase for a specified period; ownership transforms to the partner after." },
      { id: "r-p3", text: "Partners must engage with Ithra social media/PR when showcasing commercially." },
    ] },
  ];

  const ownership = [
    { id: "own-general", title: "Ownership (5.1)", text: "Any content editor, author, Idea Lab team member, or mentor cannot claim intellectual property or copyrights of a project that is developed by one or a group of participants in an Idea Lab program." },
    { id: "own-credit", title: "Credit and Attribution (5.2)", text: "All participants that develop content will obtain full ownership of their property but will be required to credit Idea Lab through their content. Idea Lab is to be credited by publishing the Ithra logo on developed content, to symbolize contribution to the process of the project’s development." },
    { id: "own-individual", title: "Individual Projects", text: "Participants’ individual projects are self-developed content in which the ideation and creation of the project had started and was pursued by the individual.",
      points: [["Developed by", "The individual participant (ideation and creation started and pursued by the individual)"], ["Ownership", "Participants obtain full ownership of their property (5.2)"], ["Credit", "Required to credit Idea Lab by publishing the Ithra logo on developed content"]] },
    { id: "own-workshop", title: "Workshop Projects", text: "Participants’ workshop projects are content developed outside of Ithra but are to be owned by Idea Lab and delivered under the name and ownership of Idea Lab and Ithra. This project is considered to have full ownership of Idea Lab with credited collaboration by the developing individual or company.",
      points: [["Developed", "Content developed outside of Ithra"], ["Ownership", "Full ownership of Idea Lab; delivered under the name and ownership of Idea Lab and Ithra"], ["Credit", "Credited collaboration by the developing individual or company"]] },
  ];

  const external = [
    { id: "ext-collab", text: "Collaborate with outside publishing houses and external authors in the production of contents related to Idea Lab and Center content." },
    { id: "ext-acquire", text: "External contents will be acquired through authorized independent researchers, commissioned content by the Center, coordinated events (e.g., conferences), and partnerships with other publishers and/or institutions." },
    { id: "ext-use", text: "Use of Idea Lab and Center content and collections for external contents is authorized only if the Center is the copyright holder or if there are no restrictions regarding intellectual property rights." },
  ];

  const audienceCats = [
    { id: "aud-general", title: "General Audience", text: "Contents that will engage a wide range of readers with Idea Lab and the Center, exhibitions, and programming. Target audiences may include adults or youth focus (e.g., books relating to creative thinking for youth)." },
    { id: "aud-visitors", title: "Center Visitors", text: "Contents that enhance visitor experiences and enjoyment by providing interpretation and guidance for Center exhibitions, programs, and products (e.g., tour guides, catalogues)." },
    { id: "aud-corporate", title: "Corporate and Government Audience", text: "Contents that meet governmental and legislative requirements that aim to support transparency and best practices for corporate audiences (e.g., Saudi Aramco managers)." },
  ];

  const standards = [
    { id: "std-comply", text: "Ensure that all contents affiliated with the Center comply with relevant local and international copyright and intellectual property legislation and all other laws relating to content." },
    { id: "std-ack", text: "Require that publishers give explicit written acknowledgement of the collection, program, or project from which material was obtained. Publishers must cite the Center and any other copyright holders in the content." },
    { id: "std-copy", text: "Require that publishers provide the Center with one copy of any content that uses Center content, and any other proof of appropriate citation, as necessary." },
  ];

  const commsChecklist = [
    { id: "cm-consent", text: "Program Prior Entry Consent Form filled by all participants", detail: "A “Program Prior Entry Consent Form” is required to be filled out by all Idea Lab participants for the usage of photos and information.", ref: "5.3" },
    { id: "cm-approval", text: "Approval from the Ithra Communication Division", detail: "Idea Lab must seek approval by the Ithra Communication Division prior to any content creation or making agreements towards media posts with other companies, brands, organizations, or products.", ref: "5.3" },
    { id: "cm-refs", text: "References and accreditation approved by the Communication Department", detail: "All references and accreditation must be approved by the Communication Department and use the Ithra logo as identification of participation.", ref: "5.3" },
    { id: "cm-logo", text: "Ithra logo used for credit", detail: "Idea Lab is to be credited by publishing the Ithra logo on developed content, to symbolize contribution to the process of the project’s development.", ref: "5.2" },
    { id: "cm-participant", text: "Participants credit Ithra in public outputs", detail: "Participants must acknowledge Ithra and the Idea Lab Design Week in all public outputs related to their participation.", ref: "Attendance & Participation Policy · A" },
    { id: "cm-designer", text: "Designers credited at all times", detail: "Designers must be credited at all times.", ref: "8.1" },
  ];

  const governance = [
    { id: "gov-qa", title: "Monitoring & Annual Review", text: "The Quality Assurance office will monitor adherence to this policy. The Idea Lab Team Leader (or a delegation assigned by the Team Leader) will review this policy annually and revise it as appropriate.", ref: "9" },
    { id: "gov-cycle", title: "Review Cycle", text: "The report (Policy Manual) will be reviewed and updated every 1–2 years.", ref: "Report Updates" },
    { id: "gov-sharing", title: "Sharing", text: "Information will be shared with the entire team as a reference to protocol and procedures within the Idea Lab.", ref: "Report Updates" },
    { id: "gov-new", title: "New Employees (Onboarding)", text: "New employees must be provided this document as an entry-level reference to understand the rules and regulations. They can use this report as a means of support to guide them on what steps to take and to identify all required training.", ref: "Report Updates" },
    { id: "gov-validity", title: "Validity", text: "The information is valid and effective. Any major changes will be monitored and adapted.", ref: "Report Updates" },
  ];

  window.IL_DATA = { NS, doc, purpose, statement, roles, identity, spaces, programs, ageFilters, audienceFilters,
    attendance, partners, conduct, timeline, collectionChecklist, rights, ownership, external, audienceCats,
    standards, commsChecklist, governance };
})();
