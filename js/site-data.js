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
    villages: "Walpole St Andrew, Walpole St Peter, Walpole Cross Keys, and Walpole Highway"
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
      summary: "This independent resource brings together project timelines, planning process explanations, and downloadable parish and technical evidence for Walpole St Andrew, Walpole St Peter, Walpole Cross Keys, and Walpole Highway.",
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
  ]
};
