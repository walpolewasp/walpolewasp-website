/* ==========================================================================
   WALPOLE ALLIANCE FOR SENSIBLE PLANNING — CENTRAL CONTENT FILE
   ==========================================================================
   HOW TO USE THIS FILE:
   All editable content for the website lives here so you do not need to edit
   individual HTML pages when dates change or new documents are published.

   IMPORTANT EDITING RULES:
   1. Keep quotes ("...") and commas (,) intact.
   2. Replace every [VERIFY ...] and [INSERT OFFICIAL LINK] placeholder before
      publishing live updates.
   3. See HOW_TO_UPDATE.md for step-by-step instructions with examples.
   ========================================================================== */

window.WASP_DATA = {
  campaign: {
    name: "Walpole Alliance For Sensible Planning",
    shortName: "WASP",
    email: "info@walpolewasp.org.uk",
    villages: "Walpole St Andrew, Walpole St Peter, Walpole Cross Keys, Walpole Highway, Walton Highway, West Walton, and Walsoken"
  },

  /* ------------------------------------------------------------------------
     1. TRACKED INFRASTRUCTURE PROJECTS & CONSULTATION DEADLINES
     ------------------------------------------------------------------------
     Status options (use exact wording so the filter buttons work):
       - "Active Consultation"  -> Automatically pinned to the Homepage alert strip!
       - "Pre-Application"
       - "Examination"
       - "Decided"              -> Use for decided or withdrawn proposals

     Tips:
     - Set deadlineUrgency to "urgent" (crimson badge), "amber" (amber badge),
       or "none" (standard text).
     - Leave officialUrl as "" until you have verified the live official URL.
       When left blank, the site safely shows [INSERT OFFICIAL LINK] instead of
       a broken link.
     - Set includeInBuilder to true to show the project in Step 1 of the
       Interactive Objection Outline Builder (set false for withdrawn projects).
  */
  projects: [
    {
      id: "nps-data-centres",
      name: "UK Government Consultation: Draft National Policy Statement for Data Centres",
      developer: "Department for Business, Innovation, Science and Trade",
      regime: "UK Government National Policy Consultation",
      status: "Active Consultation",
      statusDisplay: "Active Consultation",
      stage: "Open Public Consultation",
      nextDeadline: "8 January 2027 at 11:59pm",
      bannerSummary: "Department for Business, Innovation, Science and Trade consultation closes",
      bannerLinkLabel: "Respond on GOV.UK",
      deadlineUrgency: "urgent",
      pinsReference: "GOV.UK Consultation",
      showRefInBanner: false,
      impacts: [
        "Sets national planning policy for large-scale data centres across England, including rural and Fenland sites",
        "Directly relevant to local proposals combining data centres with energy and grid infrastructure (such as Longmarsh)",
        "Opportunity for residents and parish councils to comment on site selection, Grade 1 farmland protection, and cumulative impacts"
      ],
      officialUrl: "https://www.gov.uk/government/consultations/draft-national-policy-statement-for-data-centres",
      officialLinkLabel: "GOV.UK Consultation Page",
      includeInBuilder: true
    },
    {
      id: "grimsby-to-walpole",
      name: "National Grid: Grimsby to Walpole (400kV Overhead Line & Walpole B Substation)",
      developer: "National Grid Electricity Transmission",
      regime: "NSIP / DCO (Planning Act 2008)",
      status: "Pre-Application",
      statusDisplay: "Pre-Application",
      stage: "Statutory / Pre-Application Consultation [VERIFY CURRENT STAGE]",
      nextDeadline: "[VERIFY DATE — e.g. 30 September YYYY]",
      deadlineUrgency: "amber",
      pinsReference: "EN020036",
      impacts: [
        "New 400kV Walpole B substation footprint and converging overhead pylon corridors",
        "Loss of Grade 1 Best & Most Versatile (BMV) Fenland arable farmland",
        "Flood Zone 3 land drainage and Internal Drainage Board (IDB) capacity pressures",
        "Cumulative HGV construction traffic on narrow rural parish lanes"
      ],
      officialUrl: "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN020036",
      officialLinkLabel: "PINS Project Page (EN020036)",
      includeInBuilder: true
    },
    {
      id: "eastern-green-links-3-4",
      name: "Eastern Green Link 3 & 4 (EGL 3 / EGL 4)",
      developer: "National Grid Electricity Transmission & Joint Venture Partners [VERIFY DETAILS]",
      regime: "NSIP / DCO (Planning Act 2008)",
      status: "Active Consultation",
      statusDisplay: "Active Registration",
      stage: "Registration open to \"Have your say\" (Relevant Representations)",
      nextDeadline: "24 January 2027 at 23:59",
      bannerSummary: "Registration to \"Have your say\" is now open until",
      bannerLinkLabel: "Register at planninginspectorate.gov.uk",
      deadlineUrgency: "urgent",
      pinsReference: "EN0210003",
      impacts: [
        "Large-scale HVDC converter station structures near the Walpole substation hub",
        "Underground cable corridor trenching across high-grade agricultural soils",
        "Cumulative construction traffic, noise, and visual impact alongside Grimsby to Walpole",
        "Surface water run-off and Fenland drainage network impacts"
      ],
      officialUrl: "https://planninginspectorate.gov.uk",
      officialLinkLabel: "Planning Inspectorate (Have your say)",
      includeInBuilder: true
    },
    {
      id: "longmarsh-green-energy",
      name: "Longmarsh Green Energy Project",
      developer: "[VERIFY DEVELOPER NAME]",
      regime: "NSIP / DCO (Planning Act 2008)",
      status: "Pre-Application",
      statusDisplay: "Pre-Application (Early Stage)",
      stage: "Early Pre-Application / EIA Scoping [VERIFY CURRENT STAGE]",
      nextDeadline: "[VERIFY DATE]",
      deadlineUrgency: "amber",
      pinsReference: "EN0110048",
      impacts: [
        "Additional NSIP adding to cumulative infrastructure convergence around Walpole",
        "Potential loss of Grade 1 / Grade 2 productive Fenland farmland [VERIFY]",
        "Cumulative impacts on local flood drainage, rural lanes, and open Fenland landscape",
        "Further grid connection works centred on the Walpole hub [VERIFY FROM SCOPING REPORT]"
      ],
      officialUrl: "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN0110048",
      officialLinkLabel: "PINS Project Page (EN0110048)",
      includeInBuilder: true
    },
    {
      id: "local-solar-bess",
      name: "Local Grid-Connected Solar & Battery Energy Storage (BESS) Proposals",
      developer: "Various Developers [VERIFY INDIVIDUAL APPLICANTS]",
      regime: "Local TCPA (Borough Council of King's Lynn & West Norfolk)",
      status: "Pre-Application",
      statusDisplay: "Pre-Application / Local Applications",
      stage: "Local Planning Applications & Screening [VERIFY INDIVIDUAL APPLICATIONS]",
      nextDeadline: "[VERIFY DATE — Check BCKLWN Planning Portal]",
      deadlineUrgency: "none",
      pinsReference: "[VERIFY BCKLWN REF]",
      impacts: [
        "Cumulative industrial spread around existing and proposed Walpole substation sites",
        "Loss of productive farmland and impact on rural character of Walpole parishes",
        "Battery fire-water drainage, residential noise, and HGV access on unclassified roads"
      ],
      officialUrl: "",
      officialLinkLabel: "BCKLWN Planning Portal",
      includeInBuilder: true
    },
    {
      id: "walpole-flexible-gas",
      name: "Walpole Flexible Gas Generation",
      developer: "[VERIFY FORMER APPLICANT]",
      regime: "Withdrawn Proposal [VERIFY PREVIOUS REGIME]",
      status: "Decided",
      statusDisplay: "Withdrawn",
      stage: "Withdrawn — Proposal no longer proceeding",
      nextDeadline: "No action required (Withdrawn)",
      deadlineUrgency: "none",
      pinsReference: "[VERIFY ARCHIVE REF]",
      impacts: [
        "Retained for local planning archive clarity only.",
        "This proposal has been withdrawn; residents do not need to submit objections."
      ],
      officialUrl: "",
      officialLinkLabel: "Archive Reference",
      includeInBuilder: false
    }
  ],

  /* ------------------------------------------------------------------------
     2. LATEST LOCAL UPDATES (SHOWN ON THE HOMEPAGE)
     ------------------------------------------------------------------------
     Add your newest update at the TOP of this list so it appears first.
  */
  updates: [
    {
      date: "[VERIFY DATE]",
      category: "Tracker Update",
      title: "Longmarsh Green Energy Project added; Walpole Flexible Gas Generation marked withdrawn",
      summary: "Our Projects & Deadlines Tracker has been updated to reflect that the Walpole Flexible Gas Generation proposal has been withdrawn, while the early-stage Longmarsh Green Energy Project NSIP has been added for community monitoring.",
      linkUrl: "projects.html",
      linkText: "View the Projects Tracker"
    },
    {
      date: "[VERIFY DATE]",
      category: "Resident Guidance",
      title: "Preparing individual, locally specific consultation responses",
      summary: "Planning Inspectors and developers give substantially more weight to concise, locally specific submissions than to identical copy-and-paste letters. Use our step-by-step guide and browser-only Objection Outline Builder to organise your own points.",
      linkUrl: "objection-builder.html",
      linkText: "Open the Objection Outline Builder"
    },
    {
      date: "[VERIFY DATE]",
      category: "Community Hub",
      title: "Central evidence hub launched for the Walpole parishes",
      summary: "This independent resource brings together project timelines, planning process explanations, and downloadable parish and technical evidence for Walpole St Andrew, Walpole St Peter, Walpole Cross Keys, Walpole Highway, Walton Highway, West Walton, and Walsoken.",
      linkUrl: "evidence.html",
      linkText: "Browse the Evidence Library"
    }
  ],

  /* ------------------------------------------------------------------------
     3. EVIDENCE & DOCUMENT LIBRARY (SHOWN ON evidence.html)
     ------------------------------------------------------------------------
     Category options (must match filter buttons exactly):
       - "Council Responses"
       - "Parish Submissions"
       - "Technical Reports"
       - "Cumulative Maps"
       - "MP Correspondence"

     How to link a PDF:
     1. Place your PDF file inside the /documents folder (avoid spaces in the
        file name, e.g. walpole-parish-response-2026.pdf).
     2. Set filePath to "documents/your-file-name.pdf".
     3. Leave filePath as "" if the document is a placeholder waiting for upload.
  */
  documents: [
    {
      id: "sample-parish-submission",
      title: "Sample Parish Consultation Submission (Placeholder PDF)",
      category: "Parish Submissions",
      date: "[VERIFY DATE]",
      author: "Walpole Parish Working Group (Sample Template)",
      project: "Grimsby to Walpole / Cumulative Hub",
      summary: "Sample placeholder PDF stored in /documents demonstrating how parish submissions, technical briefs, and letters download directly from the Evidence Library. Replace this entry once your first verified PDF is uploaded.",
      filePath: "documents/sample-parish-submission-placeholder.pdf",
      fileSize: "PDF (Sample)"
    },
    {
      id: "placeholder-council-response",
      title: "Borough & County Council Consultation Response [UPLOAD PDF]",
      category: "Council Responses",
      date: "[VERIFY DATE]",
      author: "Borough Council of King's Lynn & West Norfolk / Norfolk County Council [VERIFY]",
      project: "Grimsby to Walpole & Eastern Green Links 3 & 4",
      summary: "Placeholder entry for formal local authority consultation responses, Local Impact Reports (LIRs), or statements on Grade 1 farmland and highway impacts.",
      filePath: "",
      fileSize: "Pending upload"
    },
    {
      id: "placeholder-technical-drainage",
      title: "Fenland Flood Zone 3 & Agricultural Land Classification Briefing [UPLOAD PDF]",
      category: "Technical Reports",
      date: "[VERIFY DATE]",
      author: "Independent / Local Technical Evidence [VERIFY]",
      project: "Cumulative Walpole Substation Hub",
      summary: "Placeholder entry for Internal Drainage Board (IDB) comments, Flood Zone 3 surface water evidence, or Grade 1 Best & Most Versatile (BMV) soil surveys.",
      filePath: "",
      fileSize: "Pending upload"
    },
    {
      id: "placeholder-cumulative-map",
      title: "Cumulative Infrastructure Footprint Map — Walpole Parishes [UPLOAD PDF]",
      category: "Cumulative Maps",
      date: "[VERIFY DATE]",
      author: "Walpole Alliance For Sensible Planning [VERIFY]",
      project: "All Converging Projects (including Longmarsh Green Energy Project)",
      summary: "Placeholder entry for an overlay map illustrating the combined footprint of converging substations, converter stations, overhead lines, cable corridors, and local proposals around Walpole.",
      filePath: "",
      fileSize: "Pending upload"
    },
    {
      id: "placeholder-mp-correspondence",
      title: "Correspondence with Local MP & Government Ministers [UPLOAD PDF]",
      category: "MP Correspondence",
      date: "[VERIFY DATE]",
      author: "Constituency MP / DESNZ [VERIFY]",
      project: "Cumulative Walpole Infrastructure",
      summary: "Placeholder entry for published letters to and from the local Member of Parliament and the Department for Energy Security and Net Zero regarding offshore coordination and cumulative impacts.",
      filePath: "",
      fileSize: "Pending upload"
    }
  ],

  /* ------------------------------------------------------------------------
     4. USEFUL LINKS (SHOWN ON index.html AND evidence.html)
     ------------------------------------------------------------------------
     Grouped into Official Planning Inspectorate Pages and Partner Campaigns.
     All links automatically open in a new tab.
  */
  usefulLinks: [
    {
      id: "official-pins",
      eyebrow: "Statutory Portals",
      heading: "Official Planning Inspectorate (NSIP) Pages",
      items: [
        {
          title: "Eastern Green Link 3 & 4 (Ref: EN0210003)",
          description: "Pre-examination — registration closes 24 January 2027",
          url: "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN0210003"
        },
        {
          title: "Grimsby to Walpole (Ref: EN020036)",
          description: "Pre-application",
          url: "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN020036"
        },
        {
          title: "Longmarsh Green Energy (Ref: EN0110048)",
          description: "Pre-application",
          url: "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN0110048"
        }
      ]
    },
    {
      id: "partner-campaigns",
      eyebrow: "Community Network",
      heading: "Partner & Local Campaigns",
      items: [
        {
          title: "Stop Longmarsh",
          description: "Campaign opposing the Longmarsh data centre and solar farm",
          url: "https://www.stoplongmarsh.com/"
        },
        {
          title: "Lincolnshire Against Needless Destruction (LAND)",
          description: "Local partner campaign group",
          url: "https://www.lincsland.co.uk/"
        }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     5. WASP OFFICIAL SUBMISSIONS (SHOWN ON submissions.html)
     ------------------------------------------------------------------------
     Add your newest submission at the TOP of this list so it appears first.
     Each entry renders as a card with "Read Full Submission" and
     "Print / Save as PDF" buttons.
  */
  submissions: [
    {
      id: "egl-3-4-relevant-representation-dec-2026",
      title: "Relevant Representation: Eastern Green Link 3 & Eastern Green Link 4",
      projectName: "Eastern Green Link 3 and Eastern Green Link 4",
      projectReference: "EN0210003",
      submissionType: "Planning Inspectorate Relevant Representation",
      date: "December 2026",
      submittedBy: "Walpole Alliance for Sensible Planning (WASP)",
      documentHeader:
        "Relevant Representation on behalf of Walpole Alliance for Sensible Planning (WASP)",
      summary:
        "Objective, evidence-based Relevant Representation submitted on behalf of the Walpole parishes examining permanent land-take, uncoordinated cumulative NSIP impacts, 6-year construction traffic disruption, Fenland visual harm, Grade 1–3a farmland loss, residential amenity and uncompensated blight, and unresolved host authority concerns.",
      officialUrl:
        "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN0210003",
      officialLinkLabel: "Planning Inspectorate Project Page (EN0210003)",
      sections: [
        {
          heading: "1. Standing and Purpose",
          paragraphs: [
            "This Relevant Representation is submitted on behalf of the Walpole Alliance for Sensible Planning (WASP), a community group representing residents of the Walpole parishes. WASP does not oppose national electricity transmission reinforcement in principle. Rather, this submission sets out an objective, evidence-based commentary on the environmental, social, and cumulative impacts of Eastern Green Link 3 (EGL 3) and Eastern Green Link 4 (EGL 4) on the rural Fenland community of Walpole, particularly when viewed alongside multiple other Nationally Significant Infrastructure Projects (NSIPs) and energy schemes converging on the same locality."
          ]
        },
        {
          heading: "2. Scale of Permanent Infrastructure and Understated Land-Take",
          paragraphs: [
            "The proposals introduce industrial-scale permanent infrastructure into an open rural parish. Each of the two proposed Converter Stations (Ingleborough and Walton Highway) has a finished platform footprint of 350 m by 250 m (8.8 ha), buildings up to 30 m high (excluding unspecified aerials, lightning protection, and fall arrest equipment), and security fencing up to 3 m backed by electric fencing reaching 4.6 m, separated by a minimum of 890 m (Doc 6.1.1.4 Rev B, paras 4.3.6-4.3.13, Table 4-4). The proposed Walpole B Substation occupies a 793 m by 196 m platform of 15.5 ha (up to approximately 16.1 ha functional footprint; inconsistently cited as 14.6 ha in Doc 7.1.6, Table BCKLWN 13.1), with gantries up to 16 m, main plant up to 13.5 m, and 4.0 m electric fencing, accompanied by a 56 m by 52 m Cable Sealing End Compound (CSEC) and six new steel lattice pylons up to 58.3 m high on the 4ZM overhead line (Doc 6.1.1.4 Rev B, paras 4.3.88-4.3.121, Table 4-8). Crucially, these headline platform figures exclude permanent access roads, UKPN substations, drainage basins, earthworks, and peripheral landscaping, obscuring the true permanent footprint in Walpole."
          ]
        },
        {
          heading: "3. Uncoordinated NSIPs and Cumulative Overload",
          paragraphs: [
            "WASP's primary concern is the fragmented, uncoordinated consenting of major energy projects converging on Walpole. Walpole B Substation and associated 4ZM works are dual-consented across both this DCO and the separate Grimsby to Walpole DCO (EN020036, expected in 2027), while the Grimsby to Walpole 400 kV overhead line sits outside this application (Doc 6.1.1.4 Rev B, paras 4.3.85-4.3.87). The Applicant's cumulative long list scopes in Grimsby to Walpole (DCO14), Medworth EfW (DCO9), and eight local solar and BESS developments within 0.5 km or inside the Order Limits (SHDC6, SHDC8, KLWN14, KLWN15, KLWN17, KLWN35, KLWN37, KLWN57), while scoping out ten further Walpole-area energy projects largely on the assumption that they will finish before 2028 (Doc 6.2.4.27.A, Table 4.27.A-1; Doc 6.1.4.2 Rev B, Table 27-7). Despite these exclusions and acknowledged data gaps, including insufficient ecological data for four pre-application NSIPs (DCO14, DCO39, DCO8, DCO65) and multiple local schemes (Doc 6.1.4.2 Rev B, paras 27.5.4-27.5.6), the Environmental Statement still concedes significant adverse cumulative effects at Walpole on cultural heritage (medieval moated site NHLE 1493528), landscape and visual amenity (Terrington St John LCT and Visual Receptor Groups AJ, AK, AN, and AO), Best and Most Versatile (BMV) agricultural land (Major adverse), and socio-economic amenity affecting private houses on West Drove North, Public Rights of Way (PRoWs), and tourist accommodation (Doc 6.1.4.2 Rev B, paras 27.5.9-27.5.28). WASP questions whether sequential, overlapping DCOs satisfy NPS EN-1 and EN-5 holistic coordination requirements and requests that cumulative coordination at Walpole be designated a Principal Issue for an Issue Specific Hearing."
          ]
        },
        {
          heading: "4. Prolonged Construction and Rural Traffic Disruption",
          paragraphs: [
            "Concurrent construction of Walpole B Substation and both Converter Stations spans approximately 6 years (2028-2033, with traffic assessed across 2028-2034), while underground cable pulls are staggered by up to 6 months across up to 5 years per section (Doc 7.4 Rev B, paras 2.1.1-2.2.5; Doc 6.1.1.4 Rev B, para 4.4.1; Doc 6.1.2.7 Rev B, para 12.9.2). No legally binding maximum cap on construction duration is committed; the 6-year period is merely an indicative EIA assumption (Doc 6.1.1.4 Rev B, paras 4.4.3-4.4.5). Construction requires up to 19 Abnormal Indivisible Load transformer deliveries into Walpole (plus up to 520 project-wide cable drum deliveries) and results in significant (Moderate to Large adverse) driver delay explicitly affecting Link 35 (Lynn Road) and Link 35A(1) (West Drove North), highway severance and pedestrian delay on up to 26 links cumulatively, non-motorised user amenity harm on up to 30 links cumulatively, peak congestion at A47 roundabouts (Junctions 5, 9, and 10), and temporary closure of Mill Lane ORPA with no diversion (Doc 6.1.2.7 Rev B, paras 12.10.12-12.11.29, Tables 12-21 and 12-24; Doc 6.1.2.10, Table 15-46). Furthermore, peak daily HGV and LGV figures and peak durations for specific Walpole rural lanes are omitted from Chapter 12 itself, hindering local scrutiny."
          ]
        },
        {
          heading: "5. Industrialisation of Fenland Vistas and Unenforceable Design Principles",
          paragraphs: [
            "Both The Fens NCA 46 and Terrington St John LCT are classified as High daytime sensitivity (Doc 6.1.2.3 Rev B, Table 8-12). Significant (Major or Moderate adverse) visual effects occur across six Walpole Visual Receptor Groups (AI, AJ, AK, AM, AN, AO) during construction and persist at Operation Year 15 across four groups (AJ, AK, AN, AO), as 30 m converter halls, 16 m substation gantries, and 58.3 m pylons remain visible above 3 m bunds and semi-mature planting; further screening relies on an unsecured Voluntary Off-site Planting Scheme (Doc 6.1.2.3 Rev B, Section 8.12, Tables 8-13 and 8-15). Construction night-time lighting causes Major (significant) visual effects for homes on West Drove North and Mill Road and Moderate (significant) winter effects on Terrington St John LCT, yet operational night-time effects are scoped out despite exterior illuminance requirements of 6.0 lux average at Walpole B and Policy 7 (Dark Skies) of the Walpoles Neighbourhood Plan (Doc 6.1.2.3 Rev B, Tables 8-11 and 8-14; Doc 6.1.1.4 Rev B, para 4.3.97; Doc 5.2 Rev B, para 5.5.19). In the Walpole Design Principles Statement (Doc 5.7), most narrative and overarching principles are non-binding guidance only. Even within the DCO-secured tables (Tables 3-1, 3-2, and 4-1), principles GE.1 and SGE.1 subordinate design to programme and budget, GE.3 and SGE.3 permit deviation upon providing a rationale, and screening commitments rely heavily on qualified wording such as \"aim to\", \"where feasible\", \"where practicable\", and \"subject to availability\"."
          ]
        },
        {
          heading: "6. Loss of Productive Agricultural Land",
          paragraphs: [
            "Permanent Walpole infrastructure removes 33.64 ha of BMV farmland (0.19 ha Grade 1, 4.81 ha Grade 2, and 28.65 ha Grade 3a), assessed as Major adverse (significant), alongside Moderate adverse (significant) temporary loss of Grades 1 and 2 (Doc 6.1.2.6 Rev B, Tables 11-19 and 11-20). This calculation excludes permanent environmental mitigation land at Walpole (capped at 11 ha for water vole mitigation and 40 ha for bird mitigation, whose ALC grades are not specified) (Doc 6.1.2.6 Rev B, para 11.9.5; Doc 4.1 Rev B, para 4.1.18). Conversely, farm holding severance and field drainage disruption are rated Negligible to Minor (not significant) in reliance on financial compensation and an unspecified post-reinstatement soil aftercare duration (Doc 6.1.2.6 Rev B, paras 11.10.5, 11.10.22-11.10.26)."
          ]
        },
        {
          heading: "7. Social Impacts, Residential Amenity, Wellbeing, and Uncompensated Blight",
          paragraphs: [
            "Hundreds of homes lie within 500 m of the Order Limits (including approximately 260 in Walton Highway, 177 on School Road, 37 on West Drove North, 38 on French's Road, and Gypsy and Traveller pitches at Blunts Drove), yet Chapter 15 identifies significant construction amenity effects for only 13 properties on West Drove North (compared with 14 referenced cumulatively in Chapter 27) and omits any assessment of property marketability or blight (Doc 6.1.2.10, Tables 15-12 and 15-45; Doc 6.1.4.2 Rev B, para 27.5.27). Construction also causes significant amenity harm to Strattons Farm Campsite, proxy traffic-noise impacts on Kenilworth Garden Guesthouse (2029-2031), significant amenity impacts on Mill Lane, Low Lane, Jubilee Path, and Salts Lane, and a peak workforce accommodation shortfall of 7,146 bedspaces per month (Doc 6.1.2.10, Tables 15-48 and 15-50; Doc 5.2 Rev B, paras 6.14.25 and 6.14.34). Despite conceding prolonged construction noise, highway severance, PRoW closure, and permanent Year 15 visual harm, Chapter 16 downgrades all physical and mental health impacts to Not Significant on the grounds that impacts are transient, affect a minority, or will be mitigated through \"habituation\" (Doc 6.1.2.11 Rev B, paras 16.10.17-16.10.60). Under the Statement of Reasons (Doc 4.1 Rev B, paras 5.5.1, 5.6.3-5.6.4, Appendix B para B.1.15), statutory remedies outside the Order Limits are restricted to narrow post-operational claims (such as Part 1 of the Land Compensation Act 1973 for physical factors, excluding general inconvenience or highway proximity), leaving neighbouring Walpole homeowners exposed to years of uncompensated blight and inability to sell."
          ]
        },
        {
          heading: "8. Unresolved Host Authority Concerns and Pre-Examination Accessibility",
          paragraphs: [
            "Both Norfolk County Council (Doc 7.1.2) and the Borough Council of King's Lynn and West Norfolk (Doc 7.1.6) maintain substantial unresolved (\"Still Under Discussion\") concerns at Walpole, including their shared preference for Option B co-location over Option A (NCC 5.8, 13.6; BCKLWN 3.1, 4.3), the proximity of Walpole B Substation to Walton Highway homes (NCC 13.5, 14.3-14.4; BCKLWN 13.8), converter station scale (NCC 13.1; BCKLWN 13.1), cumulative traffic and BMV loss, and fire-safety risks. Public scrutiny during this Relevant Representation period has also been constrained by the Applicant's responses in Doc 8.1 (8 December 2026): declining to enlarge small viewpoint inset maps in ES Figures 8-8 to 8-89, declining to clarify DCO Schedule 3 discharging authorities, and deferring sheet numbering on location insets for key onshore figure sets (including Chapters 8, 12, 15, and 27) until after the Relevant Representation deadline. WASP reserves the right to expand upon all of these matters in Written Representations and at Examination hearings."
          ]
        }
      ],
      declaration: {
        heading: "Declaration of AI Use",
        paragraphs: [
          "In accordance with Planning Inspectorate guidance on the use of artificial intelligence in casework evidence, AI tools (Google Gemini Notebook and Gemini Neon) were used to assist in locating, extracting, and cross-referencing factual information from the Applicant's published DCO documents and to help structure and distil paragraphs 1 to 8 above. All document references, figures, and factual statements have been independently checked against the published application documents, and Walpole Alliance for Sensible Planning takes full responsibility for the accuracy and content of this representation."
        ]
      }
    }
  ]
};
