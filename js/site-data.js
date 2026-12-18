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
      officialUrl: "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN0210003/register/register-have-your-say",
      officialLinkLabel: "Planning Inspectorate (Have your say)",
      relatedLinks: [
        {
          url: "evidence.html#egl-impact-briefing",
          label: "View our EGL 3 & 4 Impact Briefing Infographic"
        }
      ],
      includeInBuilder: true
    },
    {
      id: "longmarsh-green-energy",
      name: "Longmarsh Green Energy Project",
      developer: "Evolution Power Limited Norfolk",
      regime: "NSIP / DCO (Planning Act 2008)",
      status: "Pre-Application",
      statusDisplay: "Pre-Application (S35 Direction Granted)",
      stage: "Pre-Application / EIA Scoping — Data centre S35 DCO Direction granted 2 December 2026",
      nextDeadline: "[VERIFY DATE]",
      deadlineUrgency: "amber",
      pinsReference: "EN0110048",
      statusUpdate: {
        heading: "2 December 2026 Update — Section 35 (S35) Direction",
        text: "On 2 December 2026, the Secretary of State for Housing, Communities and Local Government accepted the developer's application to have the proposed 1GW data centre element of the Longmarsh project considered under the Development Consent Order (DCO / NSIP) process, issuing an official decision letter and accompanying Section 35(1) Direction."
      },
      impacts: [
        "Additional NSIP adding to cumulative infrastructure convergence around Walpole",
        "Potential loss of Grade 1 / Grade 2 productive Fenland farmland [VERIFY]",
        "Cumulative impacts on local flood drainage, rural lanes, and open Fenland landscape",
        "Further grid connection works centred on the Walpole hub [VERIFY FROM SCOPING REPORT]"
      ],
      officialUrl: "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN0110048",
      officialLinkLabel: "PINS Project Page (EN0110048)",
      relatedLinks: [
        {
          url: "documents/DCO%20Decision%20Letter%20S35%2002-12-26.pdf",
          label: "Official S35 Acceptance / Decision Letter (2 Dec 2026, PDF)",
          newTab: true
        },
        {
          url: "documents/Longmarsh%20S35%20Direction%20-%20Datacentre%20Only.pdf",
          label: "Section 35(1) Direction — Data Centre Campus (2 Dec 2026, PDF)",
          newTab: true
        },
        {
          url: "evidence.html#data-centres-briefing",
          label: "Explore our Data Centres Audio Overview, Infographic & Briefing Note"
        },
        {
          url: "submissions.html#walpole-parish-council-longmarsh-scoping",
          label: "Read Walpole Parish Council's EIA Scoping Response"
        }
      ],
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
      date: "2 December 2026",
      category: "Longmarsh Update",
      title: "Longmarsh data centre granted Section 35 (S35) DCO Direction",
      summary: "On 2 December 2026, the Secretary of State accepted Evolution Power Limited Norfolk's application for the proposed 1GW data centre element of the Longmarsh project to be considered under the national Development Consent Order (DCO / NSIP) process via an official decision letter and Section 35(1) Direction.",
      linkUrl: "projects.html",
      linkText: "Read the S35 documents on Projects Tracker"
    },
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
      id: "walpole-parish-council-longmarsh-scoping-pdf",
      title: "Walpole Parish Council Response: Longmarsh Green Energy EIA Scoping Consultation (EN0110048)",
      category: "Parish Submissions",
      date: "Response to 23 October 2026 PINS Consultation",
      author: "Walpole Parish Council",
      project: "Longmarsh Green Energy Project (EN0110048)",
      summary: "Formal Environmental Statement Scoping Consultation Response submitted by Walpole Parish Council setting out 13 key assessment areas including landscape and visual impact, noise, ecology, flood risk and data centre water consumption, traffic, cumulative impacts, productive agricultural land loss, and BESS fire safety.",
      filePath: "documents/EN0110048-000015-Walpole%20Parish%20Council%20Redacted.pdf",
      fileSize: "PDF (166 KB)"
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
        },
        {
          title: "SNORE (Suffolk & Norfolk Oppose Renewable Eyesores)",
          description: "Guides and information on large-scale solar, wind, and pylon proposals across Suffolk and Norfolk.",
          url: "https://www.snore.community/"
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
    "id":  "wasp-hoc-committee-data-centres-evidence",
    "title":  "WASP Written Evidence: House of Commons Committee on Draft NPS for Data Centres",
    "projectName":  "Scrutiny of the Draft National Policy Statement for Data Centres (HC 867)",
    "authorityProcess":  "House of Commons Select Committee — Draft National Policy Statement for Data Centres",
    "submissionType":  "Parliamentary Committee Written Evidence",
    "date":  "18 December 2026",
    "submittedBy":  "Walpole Alliance for Sensible Planning (WASP)",
    "submittedByBadge":  "Submitted by: WASP",
    "readButtonLabel":  "Read Full Submission",
    "hideButtonLabel":  "Hide Full Submission",
    "documentHeader":  "HOUSE OF COMMONS — NATIONAL POLICY STATEMENT FOR DATA CENTRES COMMITTEE (HC 867)",
    "documentSubheader":  "Written Evidence: Scrutiny of the Draft National Policy Statement for Data Centres — Integrating Oral Evidence (7 \u0026 14 December 2026), Regulatory Data, and Statutory Assessments",
    "summary":  "Formal parliamentary written evidence submitted to the House of Commons National Policy Statement for Data Centres Committee (HC 867), integrating oral evidence from 7 and 14 December 2026 (Q1–Q194), Ofgem\u0027s 76 GW queue figures, Environment Agency water-data gaps, HRA/AoS defects, and seven recommended amendments (R1–R7) before designation.",
    "sections":  [
                     {
                         "heading":  "Executive Summary",
                         "blocks":  [
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Spatial blindness and latency: The Draft NPS-DC grants a consent presumption across England outside the Green Belt (paras 48, 70, 349) without separating latency-sensitive cloud and AI inference (80–90% of AI energy) from latency-tolerant training, risking speculative, stranded rural campuses.",
                                                          "Flawed 100 MW IT-load metric: Rated IT load omits cooling and auxiliary power (30%+ extra at PUE 1.3), ignores split-phase aggregation, and conflicts with Ofgem\u0027s 40 MW trigger and modular inference models (HC 867, Q15, Q38, Q176–Q177).",
                                                          "Grid-queue, bill, and gas loopholes: Ofgem reported nearly 76 GW in the GB queue (mostly \"powered land developers\" post-2030) and conceded shallow transmission charging currently socialises wider reinforcement onto consumers (Q51, Q78). Designation must await the Behind-the-Meter (BtM) framework.",
                                                          "Environmental and water-data deficits: The Environment Agency holds water data for only one-third of ~300 UK data centres and lacks peak-day visibility (Q107, Q137–Q140); AWS and Digital Infrastructure Ireland confirmed heat reuse fails without a nearby heat network (Q169–Q171); and BIST\u0027s HRA refused to exclude European/Ramsar sites.",
                                                          "Statutory local benefits and AI safety: Permanent jobs average ~55 per site while the Covenant remains voluntary. The NPS must codify Local Benefit Plans, decommissioning bonds, and high-density AI/BESS safety controls."
                                                      ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "Introduction and Standing",
                         "blocks":  [
                                        {
                                            "type":  "paragraph",
                                            "text":  "1. This submission examines the Draft National Policy Statement for Data Centres (Draft NPS-DC, October 2026), its Appraisal of Sustainability (AoS), and its Habitats Regulations Assessment (HRA), integrating the Committee\u0027s oral evidence of 7 and 14 December 2026 (HC 867, Q1–Q194). The national need for resilient digital infrastructure is recognised. This evidence identifies structural gaps requiring correction before designation to prevent uncoordinated rural industrialisation—illustrated in West Norfolk, where multiple Nationally Significant Infrastructure Projects (NSIPs) and a proposed 1 GW rural data centre converge on the Walpole 400 kV Grid Supply Point."
                                        }
                                    ]
                     },
                     {
                         "heading":  "1. National Need, Spatial Strategy, and the NSIP Framework",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Addressing Inquiry Question 1 (1a: 100 MW threshold; 1b: technological flexibility)"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "2. Workload differentiation and the latency paradox: Paragraph 48 applies the Draft NPS-DC nationwide without site allocation, creating a presumption of consent outside the Green Belt (paras 70, 106, 349). The AoS (s. 5.3.11) explicitly concedes the policy is site-agnostic and omits user proximity. Technical and market evidence confirms why treating all large data centres uniformly distorts siting:"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Mission-critical public cloud: EY-Parthenon (Hyperscale v Hyperlocal, Feb 2026, pp. 6, 17, s. 3D) confirms public cloud runs solely in \"hyperscale infill sites\" within established regions requiring Availability Zones (AZs) 10–60 km apart, within 100 km of users, and parent-child links under 10 km. Microsoft Azure (pp. 1–2) confirms equivalent 100 km AZ boundaries; National Grid DSO (Data Centre Impact Study, Nov 2025) reports 95% of London demand requires AZ interconnectivity.",
                                                          "AI inference versus training: National Grid DSO and Savills (UK Data Centres: Building Capacity, 2026, pp. 4, 12) show AI inference accounts for 80–90% of AI energy, requires low-latency urban/regional proximity, and deploys in modular 5–20 MW tranches. Frontier training accounts for only 10–20%, is cyclical, and is latency-tolerant.",
                                                          "Stranded-asset risk: Savills warns the UK risks overbuilding speculative training campuses \"on paper\" while actual demand is modular inference. EY-Parthenon (p. 46) warns remote AI training sites carry high financial risk because they cannot be repurposed for public cloud if AI demand softens."
                                                      ]
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "3. Urban grid saturation versus AI Growth Zones: Rural gigawatt proposals stem from urban grid exhaustion, not user demand. London holds 1,637 MW (91%) of the UK\u0027s 1,803 MW live capacity (Savills). Data centres absorbed West London\u0027s spare grid headroom for the decade, delaying housing connections until 2035 (GLA West London Update, Nov 2022; CBP 10315, s. 4.4). With urban waits reaching 2038, developers target rural 400 kV substations. Yet Government separately designates five AI Growth Zones (AIGZs) with grid acceleration and £14–£24/MWh discounts (Draft NPS-DC, para. 58; DSIT Delivering AI Growth Zones, pp. 6–9). Leaving NSIPs open nationwide without a mandatory brownfield- and AIGZ-first sequential test undermines Government spatial strategy."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "4. Defects in the 100 MW IT-load threshold (Q1a): The indicative 100 MW rated IT-load threshold (paras 24–28) exhibits three defects confirmed in oral evidence. First, IT load omits cooling and auxiliary power: at PUE 1.3 (para. 148), a 100 MW IT site draws at least 130 MW (and a 1 GW site carries over 300 MW of unreported parasitic demand). Matthew Evans (techUK, Q15) noted ambiguity between IT load and grid connection, plus undefined sub-100 MW discretion (paras 25–26). Secondly, Mark Lee (CEO, Deep Green, Q176–Q177) challenged using raw power to define national significance: \"just being large does not make something nationally significant. It is much more about what the actual use case of the data centre is.\" Thirdly, Blake Stephenson MP (Q38) warned splitting projects across NSIP and TCPA routes obscures cumulative impacts (illustrated by three Hertsmere proposals totalling 50 hectares against a 10-hectare local need; Hansard, 2 Dec 2026). The threshold should become a statutory dual metric—100 MW total electrical input (plus IT load), aggregated across linked or shared-substation phases—with 500 MW+ AI training NSIPs directed to AIGZs."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "5. Technological flexibility (Q1b): Mark Lee observed five years is \"a really, really long time in tech\" and backed flexible reviews enabling stricter targets (Q189–Q191). Urban liquid-cooled sites already beat the NPS baseline: Deep Green\u0027s consented 5.6 MW central Bradford site targets a PUE below 1.1 in a Clean Air Zone (Q187–Q188). The NPS should mandate three-to-five-year reviews tightening PUE and water benchmarks."
                                        }
                                    ]
                     },
                     {
                         "heading":  "2. Energy System Security, Resilience, and Affordability",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Addressing Inquiry Question 2 (2a: demand/costs; 2b: resource competition; 2c: cumulative grid impacts)"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "6. Speculative queues and grid-readiness gates (Q2a): On 7 December, Akshay Kaul (Ofgem) updated July 2026 Curate figures (73 GW across 315 projects, including 9 GW switched from batteries), reporting just under 76 GW in the GB queue (58 GW transmission, 17.5 GW distribution) against 45 GW peak demand, with just over 8 GW scheduled by 2030 (Q51). Mr Kaul stated \"most of the queue beyond 2030 is essentially powered land developers\" (Q51); Prof. Aoife Foley corroborated speculative queueing on 14 December, citing the Bank of England asking: \"Do you have a tenant for your data centre?\" Yet paragraph 190 permits DCO applications without a secured grid connection, assessing only \"likelihood\". Steve Smith (National Grid, Q64) confirmed \"the gold standard will be to say, \u0027I have a connection offer from a network operator.\u0027\" Paragraph 190 must mandate a Gate 2 offer and offtaker proof aligned with Ofgem\u0027s Curate fees (£300,000–£700,000/MW; decision due Q1 2027; Q52–Q54)."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "7. Consumer bill exposure and shallow charging (Q2a): UK industrial power costs are four times US levels; even with AIGZ discounts, a 500 MW UK site faces a £780–£800 million annual bill versus £219 million in the United States and £215 million in the Nordics (CBP 10315, s. 4.3). While National Grid suggested connecting 10 GW \"in the right places in the right way\" with flexibility could cut bills (Steve Smith, Q47–Q49), Akshay Kaul (Ofgem, Q78) conceded: \"I do not think we can presume that no changes are required to the charging regime to give effect to the covenant... At the moment, the connection boundary, at the transmission level in particular, is quite shallow. They pay the costs that are involved in directly connecting them to the grid, but any of the wider reinforcement tends to be socialised across all consumers.\" Paragraph 193 merely asks Ministers to \"have regard to\" bill impacts; full user-pays reinforcement reform is essential before consenting major loads (para. 185)."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "8. Locational alignment and cumulative network planning (Q2b–c): Energy witnesses agreed the NPS lacks spatial discipline. Claire Dykta (NESO) noted \"some data centres need latency, but not all\" and urged alignment across connections, strategic plans, and planning to give communities certainty (Q55, Q84). Akshay Kaul (Q86) stated: \"I think the NPS could give a stronger encouragement to projects to locate closer to areas of surplus clean power,\" while Steve Smith (Q87) confirmed growing operator flexibility. Ireland\u0027s experience—detailed by Maurice Mortell (Digital Infrastructure Ireland, Q162–Q163), where metro grid exhaustion caused a four-year de facto moratorium followed by the LEAP strategy directing capacity to green energy parks—shows the cost of reactive siting."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "9. Unpublished BtM gas rules and intermittent co-location (Q2a–b): Paragraphs 157–162 permit \"exceptionally strategic\" sites to deploy temporary Behind-the-Meter (BtM) power under an unpublished framework leaving \"temporary\" and \"exceptionally strategic\" undefined. Niamh Gallagher (AWS, Q193) acknowledged interim gas may be needed and \"we cannot guarantee clean power 24/7 at present,\" Mr Kaul flagged bridging gas as a core carbon risk (Q90), and Prof. Foley urged metering to prevent renewable gaming (Q146). Meanwhile, paragraph 191 rewards renewable co-location despite AoS s. 5.3.12.2 warning intermittent solar/wind cannot serve as a sole 24/7 source; Longmarsh\u0027s solar array would supply only ~20% of demand (Hansard, 2 Dec 2026). Paragraph 191 must require 8,760-hour matched modelling, and the BtM framework must be published before designation."
                                        }
                                    ]
                     },
                     {
                         "heading":  "3. Environmental Safeguards: Heat, Biodiversity, Water, Land, and Cumulative Impacts",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Addressing Inquiry Question 3 (sub-questions 3a–3e)"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "10. Waste heat reuse requires urban/industrial proximity (Q3a): Paragraph 155 excuses waste-heat reuse where applicants declare it \"not feasible\". On 14 December, Niamh Gallagher (AWS, Q169–Q170) admitted that beyond an on-site heat exchanger, \"there needs to be an obvious offtaker and a district heating network on to which they can go.\" Maurice Mortell (Q171) confirmed heat co-location must be planned at initial siting, not retrofitted onto isolated 100–200 MW campuses. Conversely, Mark Lee (Deep Green, Q166, Q187–Q188) demonstrated working urban heat reuse in Manchester and Bradford. Absent heat offtake from remote rural siting should carry negative weight."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "11. Biodiversity and BIST\u0027s refusal to exclude European/Ramsar sites (Q3b): The HRA (Executive Summary) confirms Likely Significant Effects on European (SAC/SPA) and Ramsar sites cannot be excluded, and AoS s. 7.2.3 records an \"uncertain cumulative effect\" on biodiversity. Critically, in the HRA Mitigation Table (re paras 214–224), SLR Consulting recommended prohibiting data centres inside listed or proposed European or Ramsar sites, yet BIST replied: \"Agreed (minus the point on sites located within listed or proposed European or Ramsar sites).\" Because data centres are footloose—and HRA s. 3.2.2 admits \"our understanding of the potential environmental impacts is still emerging\"—refusing spatial exclusion breaches the precautionary principle."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "12. Water stress, missing peak-day data, and mandatory metering (Q3c): Against a projected 5 billion litre/day UK water deficit by 2050–2055 (AoS) and 14 million litre/day hot-day demand (CBP 10315, s. 5), Richard Thompson (Environment Agency) testified on 14 December that: 39 million people are under hosepipe bans after three droughts in five years (Q95, Q141); the EA has only \"a couple of individuals\" covering data centres (Q110); 2025–2030 Water Resources Management Plans omitted systematic growth (Q116–Q118); and the EA holds water data for roughly one-third of ~300 UK data centres (Q137–Q138). He confirmed annual and peak-day reporting is \"one of our biggest challenges\" and backed mandatory publication (Q107, Q139–Q140). Prof. Foley noted the NPS lacks any quantitative water metric—citing Spain\u0027s 0.2 litres/kWh limit—and urged mandatory metering (Q143). By contrast, Deep Green\u0027s closed-loop Bradford site uses under 100,000 litres/year (less than a three-bedroom house; Q187–Q188). Paragraphs 136 and 419–421 must mandate metering, peak-day reporting, a water-intensity cap, and a ban on open-loop evaporative cooling in Areas of Serious Water Stress."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "13. BMV farmland, Green Belt consistency, and AoS gaps (Q3d): Despite paragraph 349 excluding the Green Belt from the consent presumption, Ministers overturned Green Belt refusals in 2025 for 96 MW (Hertfordshire) and 90 MW (Buckinghamshire) schemes (National Grid DSO, p. 10). Best and Most Versatile (BMV) farmland (Grades 1–3a) carries no consent exception despite England\u0027s farmland shrinking by up to 30% by 2050 (AoS). BIST omitted AoS s. 5.3.8.4\u0027s recommendations to replace \"should\" with \"shall\" on BMV protection and assess wider farm viability (paras 359, 376), while AoS s. 6.5.1 fails under the SEA Regulations 2004 to appraise brownfield- and AIGZ-restricted alternatives."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "14. Cumulative rural saturation, noise, and backup generators (Q3e): Prof. Foley advised rural impacts (birds, run-off, effluent, noise) require regional assessment, warning weak guidance has \"backfired badly in the US\" (Q94, Q153). Split NSIP/TCPA consenting masks cumulative overload at rural hubs such as Walpole GSP (400 kV lines, converter stations, solar, BESS, and a 1 GW data centre). Paragraph 388 wrongly prioritises consent over continuous 24/7 noise in quiet rural areas, while paragraphs 200–204 defer standby diesel/HVO generator NOx and particulate emissions (over 1 GW of backup engines on a 1 GW campus; AoS s. 5.3.7) to post-consent permitting."
                                        }
                                    ]
                     },
                     {
                         "heading":  "4. Host Communities, Local Benefits, Jobs, and Consultation",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Addressing Inquiry Question 4 (sub-questions 4a–4d)"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "15. Spatial equity, modest permanent jobs, and decommissioning (Q4a, Q4c): Rural parishes bear permanent visual intrusion, HGV traffic, continuous hum, and farmland loss while digital value accrues elsewhere (Hansard, 2 Dec 2026). Permanent jobs average ~55 per site (CBP 10315, s. 1.4; Hansard), business rates bypass host parishes under HM Treasury pooling, and paragraph 395 concedes concurrent schemes cause construction labour shortages. Omitting time-limited consents and ring-fenced decommissioning security bonds also risks permanent rural industrialisation after 40–60 year solar leases expire or hardware becomes obsolete."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "16. Statutory Local Benefit Plans (Q4b): The Data Centre Covenant (para. 59) is voluntary unless developers seek grid acceleration. Sam Robinson (Social Market Foundation, Q37) stressed Local Benefit Plans must be \"enforceable and... have teeth,\" while Sunny Hundal (Q106) warned discounting data centre electricity without cutting household bills \"would generate a backlash.\" All five Covenant tests—including index-linked, parish-ring-fenced Section 106 Local Benefit Plans—must become binding DCO Requirements."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "17. Consultation completeness (Q4d): Consulting on the Draft NPS-DC while the BtM framework (para. 159) remains unpublished and Ofgem\u0027s Curate decision is pending (Q1 2027; Q53) denies Parliament sight of decisive rules. Designation should be paused until both instruments are integrated."
                                        }
                                    ]
                     },
                     {
                         "heading":  "5. Growth, National Resilience, and Technical Security",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Addressing Inquiry Question 5 (sub-questions 5a–5b)"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "18. Omitted AI electrical, fire, BESS, and cyber-physical hazards (Q5a–b): Section 6 omits engineering hazards of high-density AI infrastructure documented by UL Solutions (Emerging Risks in AI Datacentres, pp. 1–2). AI racks at 50–120 kW (National Grid DSO) introduce: thermal-electrical feedback loops and harmonic instability; 800 V DC arc-flash fault propagation; dielectric-fluid degradation and impaired aspirating smoke detection; cascading BESS thermal runaway, toxic fire plumes, and firewater contamination (requiring UL 9540 / UL 9540A compliance, NFCC guidance, and sealed firewater retention); and DCIM cyber-physical vulnerabilities. Section 6 must embed these criteria with mandatory HSE, UKHSA, and Fire and Rescue Service consultation."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "19. Flood Zone 3 resilience and Rochdale Envelope discipline (Q5a–b): Two drafting loopholes weaken resilience. First, paragraphs 309–315 allow Flood Zone 3 consent over Environment Agency or Lead Local Flood Authority objections; CNI compute halls, 400 kV substations, and BESS must be excluded from the consent presumption in Flood Zones 2–3 unless a regional Sequential Test (ignoring flood defences) proves zero Flood Zone 1 alternatives exist. Secondly, paragraph 120 must prohibit \"binary optionality\" Rochdale Envelope applications (proposing a 1 GW data centre while reserving the option to substitute solar PV if no tenant materialises)."
                                        }
                                    ]
                     },
                     {
                         "heading":  "6. Summary of Recommended Amendments",
                         "blocks":  [
                                        {
                                            "type":  "table",
                                            "headers":  [
                                                            "Ref",
                                                            "Recommendation",
                                                            "Clauses",
                                                            "Action Required Before Designation"
                                                        ],
                                            "rows":  [
                                                         [
                                                             "R1",
                                                             "4-Tier Spatial Hierarchy",
                                                             "Paras 48, 107",
                                                             "Prioritise (1) urban AZ infill/brownfield, (2) AIGZs/clusters with heat networks, (3) other brownfield, (4) rural/BMV last resort; mandate workload disclosure."
                                                         ],
                                                         [
                                                             "R2",
                                                             "Dual Statutory Threshold",
                                                             "Paras 24–28, 108",
                                                             "Set statutory 100 MW total electrical input (plus IT load), aggregated across linked/shared-substation phases; direct 500 MW+ AI training to AIGZs."
                                                         ],
                                                         [
                                                             "R3",
                                                             "Grid, BtM \u0026 Charging",
                                                             "Paras 159–162, 189–193",
                                                             "Pause designation pending BtM framework and Ofgem Curate; require Gate 2 offers, 8,760-hour renewable matching, and user-pays reinforcement."
                                                         ],
                                                         [
                                                             "R4",
                                                             "Water \u0026 Heat Reuse",
                                                             "Paras 136, 155, 417–426",
                                                             "Mandate metered annual/peak-day EA reporting, WUE cap (e.g., 0.2 L/kWh), ban evaporative cooling in water-stressed areas; penalise absent heat offtake."
                                                         ],
                                                         [
                                                             "R5",
                                                             "Habitats, BMV, Flood \u0026 Noise",
                                                             "Paras 214–224, 309–315, 359, 376, 388",
                                                             "Exclude European/Ramsar sites; adopt AoS BMV \u0027shall\u0027 wording and farm viability tests; exclude Flood Zones 2–3 CNI; remove para. 388 override."
                                                         ],
                                                         [
                                                             "R6",
                                                             "Statutory Covenant \u0026 Bonds",
                                                             "Paras 59, 396–399",
                                                             "Codify all five Covenant tests—including parish-ring-fenced S106 Local Benefit Plans—and greenfield decommissioning bonds as DCO Requirements."
                                                         ],
                                                         [
                                                             "R7",
                                                             "AI/BESS Safety \u0026 Rochdale",
                                                             "Para. 120 \u0026 Section 6",
                                                             "Embed AI/BESS safety (UL 9540A, HSE, UKHSA, FRS) and prohibit binary data-centre-or-solar Rochdale applications."
                                                         ]
                                                     ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "Principal Cited Sources",
                         "blocks":  [
                                        {
                                            "type":  "ordered",
                                            "items":  [
                                                          "BIST, Draft NPS for Data Centres (Oct 2026); SLR Consulting, AoS (Rev. 7) \u0026 HRA (Rev. 6, 27 Oct 2026).",
                                                          "House of Commons NPS for Data Centres Committee (HC 867), Oral Evidence: 7 Dec 2026 (Q1–Q91) and 14 Dec 2026 (Q92–Q194).",
                                                          "HoC Library CBP 10315 (23 Nov 2026); Hansard Data Centres in Rural Areas (2 Dec 2026); DSIT AI Growth Zones; Data Centre Covenant (Oct 2026).",
                                                          "Ofgem Curate (Jul 2026); National Grid DSO (Nov 2025); GLA (Nov 2022); Savills (2026); EY-Parthenon (Feb 2026); Microsoft Azure; UL Solutions."
                                                      ]
                                        }
                                    ]
                     }
                 ],
    "closing":  {
                    "signOff":  [
                                    "Yours faithfully,",
                                    "Dr Steven Jones",
                                    "Walpole, West Norfolk"
                                ]
                },
    "declaration":  {
                        "heading":  "Declaration on the Use of Generative AI Tools",
                        "paragraphs":  [
                                           "In accordance with the Committee\u0027s submission instructions, I declare that generative AI tools (Google Gemini and Gemini Notebook) were used to assist in synthesising, cross-referencing, structuring, and drafting a substantial proportion of this written evidence from a curated library of primary government, parliamentary, regulatory, and market sources. All scope selection, analytical judgements, and policy recommendations are my own; all cited quotations, paragraph references, oral evidence question numbers, and statistics have been verified against the primary sources, and I accept full responsibility for the accuracy and content of this submission."
                                       ]
                    }
},
{
    "id":  "wasp-draft-nps-data-centres-response",
    "title":  "WASP Response: Draft National Policy Statement for Data Centres Consultation",
    "projectName":  "Draft National Policy Statement for Data Centres (October 2026)",
    "authorityProcess":  "Department for Business, Innovation, Science and Trade — National Policy Statement Consultation",
    "submissionType":  "National Policy Consultation Response",
    "date":  "18 December 2026",
    "submittedBy":  "Walpole Alliance for Sensible Planning (WASP)",
    "submittedByBadge":  "Submitted by: WASP",
    "readButtonLabel":  "Read Full Submission",
    "hideButtonLabel":  "Hide Full Submission",
    "documentHeader":  "FORMAL PUBLIC CONSULTATION RESPONSE — PLANNING ACT 2008",
    "documentSubheader":  "Draft National Policy Statement for Data Centres (October 2026) — Evidence-Based Submission to the Department for Business, Innovation, Science and Trade (BIST)",
    "summary":  "Evidence-based consultation response submitted on behalf of the Walpole Alliance for Sensible Planning (WASP) addressing Questions 1–14 of the Draft National Policy Statement for Data Centres (October 2026), its Appraisal of Sustainability (AoS), and its Habitats Regulations Assessment (HRA), grounded in 16 cited official, parliamentary, regulatory, and market sources.",
    "officialUrl":  "https://www.gov.uk/government/consultations/draft-national-policy-statement-for-data-centres",
    "officialLinkLabel":  "GOV.UK Consultation Page (closes 8 January 2027)",
    "sections":  [
                     {
                         "heading":  "Statement of Standing and Purpose",
                         "blocks":  [
                                        {
                                            "type":  "paragraph",
                                            "text":  "This response is submitted in relation to the public consultation on the Draft National Policy Statement for Data Centres (Draft NPS-DC, October 2026), its accompanying Appraisal of Sustainability (AoS), and its Habitats Regulations Assessment (HRA)."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "The national economic and resilience case for modern digital infrastructure in the United Kingdom is recognised in principle. Accordingly, this submission does not oppose data centre development per se. Rather, it presents an evidence-based critique of structural omissions in the Draft NPS-DC, drawing on official government publications, parliamentary scrutiny, Ofgem consultation data, electricity network studies, and commercial market research. In its current form, the Draft NPS-DC fails to distinguish between materially different compute workloads, fails to reconcile its non-site-specific presumption of consent with the Government\u0027s own AI Growth Zone (AIGZ) strategy, leaves acute grid, water, safety, and land-use loopholes unresolved, and relies on voluntary community commitments that lack statutory enforceability."
                                        }
                                    ]
                     },
                     {
                         "heading":  "Executive Summary of Consultation Positions (Questions 6–14)",
                         "blocks":  [
                                        {
                                            "type":  "table",
                                            "headers":  [
                                                            "Q#",
                                                            "Consultation Topic",
                                                            "Position",
                                                            "Key Evidence-Based Recommendation"
                                                        ],
                                            "rows":  [
                                                         [
                                                             "Q6",
                                                             "Framework Appropriateness",
                                                             "Disagree",
                                                             "Mandate workload classification (cloud infill, inference, AI training) and a binding brownfield-first / AIGZ-first sequential hierarchy."
                                                         ],
                                                         [
                                                             "Q7",
                                                             "Water, Energy, Jobs \u0026 Communities",
                                                             "Disagree",
                                                             "Replace voluntary Data Centre Covenant pledges with enforceable DCO Requirements on bills, water reporting, and S106 Local Benefit Plans."
                                                         ],
                                                         [
                                                             "Q8",
                                                             "Presumption of Consent Exceptions",
                                                             "Disagree",
                                                             "Extend exceptions to BMV Grades 1–3a farmland, Flood Zones 2–3 CNI sites, water-stressed catchments, and saturated rural grid nodes."
                                                         ],
                                                         [
                                                             "Q9",
                                                             "Threshold Unit of Measure",
                                                             "Disagree",
                                                             "Adopt a dual statutory metric: Total Contracted Electrical Input Capacity (MW/MVA) plus Rated IT Load, aggregated across linked phases."
                                                         ],
                                                         [
                                                             "Q10",
                                                             "100 MW Threshold",
                                                             "Disagree",
                                                             "Set a statutory 100 MW total electrical demand threshold; restrict 500 MW+ AI training NSIPs to AIGZs/industrial clusters; close split-consenting."
                                                         ],
                                                         [
                                                             "Q11",
                                                             "Energy \u0026 Water Expectations",
                                                             "Disagree",
                                                             "Publish the BtM framework before designation; require Gate 2 grid offers, 8,760-hour renewable matching, and dry/closed-loop cooling in water-stressed areas."
                                                         ],
                                                         [
                                                             "Q12",
                                                             "Unaddressed Material Impacts",
                                                             "Seven Gaps",
                                                             "Embed AI/BESS safety (UL 9540A), regional cumulative limits, decommissioning bonds, BMV farm viability, low-frequency noise caps, and backup generator modelling."
                                                         ],
                                                         [
                                                             "Q13",
                                                             "AoS \u0026 HRA Critique",
                                                             "Deficient",
                                                             "Reverse BIST\u0027s refusal to exclude European/Ramsar sites; adopt AoS BMV \u0027shall\u0027 wording; appraise AIGZ/brownfield spatial alternatives under SEA Regulations."
                                                         ],
                                                         [
                                                             "Q14",
                                                             "Further Structural Revisions",
                                                             "Four Actions",
                                                             "Insert a 4-tier spatial hierarchy; pause designation pending BtM and Ofgem Curate finalisation; codify the Covenant; prohibit binary Rochdale optionality."
                                                         ]
                                                     ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "Part 1: Respondent Information (Questions 1–5)",
                         "blocks":  [
                                        {
                                            "type":  "table",
                                            "headers":  [
                                                            "Question",
                                                            "Consultation Prompt",
                                                            "Response"
                                                        ],
                                            "rows":  [
                                                         [
                                                             "Question 1",
                                                             "Are you responding as an individual or on behalf of an organisation?",
                                                             "[On behalf of an organisation]"
                                                         ],
                                                         [
                                                             "Question 2",
                                                             "If responding on behalf of an organisation, which of the following best describes your organisation?",
                                                             "[Community organisation]"
                                                         ],
                                                         [
                                                             "Question 3",
                                                             "If responding on behalf of an organisation, please provide the organisation\u0027s name.",
                                                             "Walpole Alliance for Sensible Planning (WASP)"
                                                         ],
                                                         [
                                                             "Question 4",
                                                             "Where are you, as an individual or organisation, based geographically in the UK?",
                                                             "East of England (West Norfolk)"
                                                         ],
                                                         [
                                                             "Question 5",
                                                             "What is your area of interest within the National Policy Statement (NPS)?",
                                                             "Site selection and workload-to-location alignment (specifically network latency versus rural siting); electricity grid capacity, speculative connection queues, and behind-the-meter generation; cumulative rural infrastructure saturation; protection of Best and Most Versatile (BMV) agricultural land and water-stressed catchments; technical safety risks of high-density AI and battery storage installations; and statutory enforceability of local community benefits."
                                                         ]
                                                     ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "Question 6",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Do you agree that the NPS provides a clear and appropriate framework for assessing applications for nationally significant data centres? If you do not agree, please explain why."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Response: No. I do not agree."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "The Draft NPS-DC fails to provide a coherent spatial or technical framework because it treats all facilities of 100 MW or above as a single, uniform asset class and applies a blanket presumption in favour of consent across all of England outside the Green Belt (Draft NPS-DC, paras 48, 70, 104, 106, 349). Four fundamental flaws undermine the policy as drafted:"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "1. Failure to distinguish compute workloads and the latency paradox: Paragraph 48 states that the NPS \"does not identify specific sites for consideration, with this document applying to all locations within England.\" The accompanying AoS (Section 5.3.11) explicitly concedes that the Draft NPS-DC is site-agnostic and that, although some data processing functions operate more effectively close to end users, this is not addressed in the policy. Independent technical and commercial evidence demonstrates why this omission is critical:"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Mission-critical public cloud and Availability Zones (AZs): EY-Parthenon (Hyperscale v Hyperlocal, February 2026, pp. 6, 17, s. 3D) confirms that mission-critical public cloud runs only in \"hyperscale infill sites\" within established cloud regions requiring two or more Availability Zones separated by 10–60 km, located within less than 100 km of end users, with parent-child links under 10 km. Microsoft Azure technical documentation (pp. 1–2) similarly defines Availability Zones as physically separate facilities typically within 100 km of each other to maintain low-latency connectivity. National Grid DSO (Data Centre Impact Study, November 2025) reports that 95% of London end-user demand comes from cloud customers requiring interconnectivity within pre-defined AZs.",
                                                          "AI inference versus AI training: National Grid DSO and Savills (UK Data Centres: Building Capacity, 2026, pp. 4, 12) establish that AI inference accounts for 80–90% of AI computing energy use, scales steadily with real-world economic adoption, requires low-latency proximity to population and commercial centres, and can be delivered in modular 5–20 MW tranches or campus retrofits. Conversely, frontier AI model training accounts for only 10–20% of AI energy use, is lumpy and cyclical, and is latency-tolerant.",
                                                          "Risk of stranded rural assets: Savills warns that the UK risks overbuilding speculative AI training campuses \"on paper\" while actual long-term demand is driven by urban and regional inference. EY-Parthenon (p. 46) explicitly warns that facilities built outside established Availability Zones for AI training carry high financial risk because they cannot be repurposed for public cloud if AI demand softens. A national policy that grants a presumption of consent to isolated rural gigawatt campuses without verifying workload suitability actively encourages speculative, potentially stranded industrial development in the countryside."
                                                      ]
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "2. \"Power-first\" siting distortion driven by urban grid exhaustion and speculative land banking: Rural hyperscale proposals are not emerging because rural locations are technically optimal for UK compute consumers. Rather, they are a symptom of urban grid saturation and connection-queue arbitrage. Savills records that London accounts for 1,637 MW (approximately 91%) of the UK\u0027s 1,803 MW live capacity in 2026. As documented by the Greater London Authority (West London Electricity Capacity Constraints Update, November 2022) and House of Commons Library Research Briefing CBP 10315 (s. 4.4), data centres absorbed West London\u0027s spare grid capacity for the remainder of the decade, delaying housing connections in Hillingdon, Hounslow, and Ealing until 2035. Faced with urban grid waits extending to 2038, \"powered land\" developers have targeted rural 400 kV transmission substations and flat agricultural land. Ofgem\u0027s Curate consultation (July 2026, Table 1, ch. 2 para. 9) confirms that 315 data centre projects have requested 72,978 MW (nearly 73 GW) of grid capacity against a 45 GW GB peak demand, including 9 GW of schemes that simply switched from battery storage to data centres. Consenting rural NSIPs ahead of grid-queue reform institutionalises speculative land banking."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "3. Contradiction between designated AI Growth Zones and ad-hoc rural NSIPs: Under the AI Opportunities Action Plan, the Government has designated five AI Growth Zones (AIGZs) capable of hosting 500 MW+ campuses with coordinated grid acceleration, specialist planning support, and targeted electricity discounts of £14–£24/MWh (Draft NPS-DC, para. 58; DSIT Delivering AI Growth Zones, pp. 6–9). Nevertheless, because paragraph 48 leaves the NSIP route open across all of England, uncoordinated rural proposals outside AIGZs (such as the proposed 1 GW Longmarsh scheme across nearly 2,000 hectares of prime farmland in West Norfolk, raised in Westminster Hall on 2 December 2026) can bypass local democratic control without demonstrating why designated AIGZs or brownfield industrial sites cannot accommodate them."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "4. Absence of a mandatory brownfield-first sequential test: Unlike other land-intensive development regimes, the Draft NPS-DC contains no binding sequential test requiring developers to exhaust brownfield, formerly industrial, or AIGZ sites before proposing greenfield agricultural land."
                                        },
                                        {
                                            "type":  "callout",
                                            "heading":  "Required Amendment (Question 6)",
                                            "paragraphs":  [
                                                               "Introduce a binding spatial and technical gateway requiring applicants to specify their primary compute workload (public cloud infill, edge/inference, or AI training), justify site selection against a mandatory brownfield-first and AIGZ-first sequential hierarchy, and provide auditable evidence of a credible compute offtaker aligned with Ofgem\u0027s proposed Curate milestones."
                                                           ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "Question 7",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Do you agree that the NPS succeeds in its intention to promote responsible water and energy use, support British jobs and contribute positively to local communities? Please explain your answer."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Response: No. I do not agree."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Across each of these three objectives, the Draft NPS-DC relies on aspirational phrasing (\"should\", \"encouraged\", \"where practical\") and a non-binding Data Centre Covenant rather than enforceable statutory obligations:"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Energy use and electricity bills: House of Commons Library Briefing CBP 10315 (Summary and s. 4.3) confirms that UK industrial electricity costs are four times higher than in the United States. Industry estimates from Kao Data place the annual electricity bill for a 500 MW UK facility at approximately £900 million, falling only to £780–£800 million even with proposed AIGZ discounts (compared with £700 million in France, £438 million in Spain, £219 million in the United States, and £215 million in the Nordics). Both the Draft NPS-DC (para. 185) and the Commons Library (s. 4.3) warn that rapid data centre growth risks placing upward pressure on consumer bills, noting that under current charging arrangements, large new connections can pass network costs onto domestic and business billpayers (with campaigner estimates cited in CBP 10315 fn 166 suggesting up to 77,000 households could be pushed into fuel poverty). Paragraph 193 merely states that the Secretary of State \"should have regard to\" whether an applicant has a credible plan to avoid increasing bills. This falls far short of a binding \"user pays\" rule.",
                                                          "Water use: The Environment Agency projects a UK water deficit of 5 billion litres per day by 2050–2055 (AoS Report, Baseline Table), while WaterUK estimates peak hot-day data centre demand at 14 million litres per day when public networks are most stressed (CBP 10315, Summary and s. 5). Despite this, UK data centres are under no statutory duty to report water consumption, and 2025 Water Resources Management Plans do not fully incorporate their projected demand (CBP 10315, s. 5). Draft NPS-DC paragraph 136 states only that applicants \"should ensure\" an agreed annual reporting plan exists, and paragraph 421 permits water-intensive cooling where an applicant simply \"explains the reasons\" for not adopting waterless alternatives.",
                                                          "British jobs and positive local community contribution: Operational data centres are heavily automated. House of Commons Library Briefing CBP 10315 (s. 1.4) confirms that permanent operational employment is modest (\"a few tens to a few hundreds\"), and parliamentary evidence on 2 December 2026 cited a UK average of around 55 permanent jobs per site. Meanwhile, Draft NPS-DC paragraph 395 itself acknowledges that simultaneous major projects can cause local construction labour shortages. Crucially, the Data Centre Covenant (para. 59) is voluntary unless a developer seeks enhanced government grid support. In oral evidence to the National Policy Statement for Data Centres Committee on 7 December 2026 (HC 867, Q37), the Social Market Foundation stressed that Local Benefit Plans must be \"enforceable and... have teeth\". Similarly, waste-heat reuse (para. 155) has succeeded only in dense urban settings with existing or planned district heat pipework (such as Old Park Royal, serving more than 10,000 homes and 250,000 square metres of commercial space; National Grid DSO; Savills). In sparse rural parishes lacking heat networks, heat reuse is commercially unproven and offers no practical local benefit."
                                                      ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "Question 8",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Do you agree with the 3 exceptions to the presumption of consent in the NPS? If you do not agree, please explain why."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Response: No. I do not agree."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "While the three stated exceptions (unmitigated impacts on habitats sites; unacceptable residual risk to human health, public safety, defence, irreplaceable habitats, or flood and coastal erosion; and development in the Green Belt) are necessary as a minimum baseline, they are insufficient in scope and undermined by inconsistent application:"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "1. Green Belt protection in policy versus practice: Paragraph 349 states that the presumption of consent does not apply in the Green Belt. However, National Grid DSO (p. 10) records that in May and July 2025 the Secretary of State overturned local council refusals on Green Belt grounds to approve a 96 MW site in Hertfordshire and a 90 MW site in Buckinghamshire. Unless \"very special circumstances\" (para. 374) explicitly exclude commercial speed-to-power convenience, the Green Belt exception risks becoming nominal."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "2. Three critical omissions that must be added as explicit exceptions to the presumption of consent:"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Best and Most Versatile (BMV) agricultural land (Grades 1, 2, and 3a): England\u0027s farmland is projected to shrink by up to 30% by 2050, and arable soils have already lost 40–60% of their organic carbon (AoS Report, Baseline Table). Permanent industrial sealing of Grade 1 and Grade 2 farmland in core food-producing regions such as the East of England should carry no presumption in favour of consent.",
                                                          "Flood Zones 2 and 3 for Critical National Infrastructure: Although the second exception mentions unacceptable flood risk, paragraphs 309–315 still allow consent over Environment Agency or Lead Local Flood Authority objections if \"all reasonable steps\" have been taken. Siting CNI compute halls, 400 kV substations, and battery storage in tidal or fluvial Flood Zone 3 when Flood Zone 1 land exists elsewhere is incompatible with national resilience and should be excluded from the presumption of consent unless a rigorous, regional Sequential Test (ignoring the presence of flood defences) proves zero viable Flood Zone 1 alternatives exist.",
                                                          "Severely water-stressed catchments and cumulatively saturated rural infrastructure nodes: Where local electricity substations, water catchments, or rural parishes already host multiple consented or pre-application NSIPs, no presumption of consent should apply until a cumulative carrying-capacity assessment is completed."
                                                      ]
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "3. Conflict with paragraph 388 (continuous noise): Paragraph 388 states that, despite data centre noise being continuous and significant, the balance between noise emission and national benefits will be given overall priority and the presumption of consent will apply once mitigation is considered. Subordinating continuous 24/7 industrial noise in quiet rural environments to a default presumption of consent weakens the human health and amenity safeguard in the second exception."
                                        }
                                    ]
                     },
                     {
                         "heading":  "Question 9",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Do you agree that rated IT load is the right unit of measure for the indicative threshold from which data centres can be considered for the Nationally Significant Infrastructure Project (NSIP) consenting process? If you do not agree, please provide an alternative unit of measure and explain why this is preferred."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Response: No. I do not agree."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Using rated IT load capacity (defined at paragraph 27 as the maximum electrical power available solely for IT equipment) as a standalone metric is technically incomplete and creates scope for regulatory arbitrage:"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Omission of parasitic and total facility load: Rated IT load excludes cooling plant, power distribution losses, uninterruptible power supplies (UPS), security systems, and auxiliary loads. Even at the Draft NPS-DC\u0027s target Power Usage Effectiveness (PUE) of 1.3 (para. 148), a 100 MW IT-load facility requires at least 130 MW of total electrical power (and higher during peak summer cooling loads). For a 1 GW IT-load proposal, the unreported parasitic load alone exceeds 300 MW. It is the total electrical demand and physical plant footprint (not IT load alone) that governs grid reinforcement, transformer and substation sizing, cooling water draw, waste heat rejection, standby generator emissions, and noise.",
                                                          "Regulatory ambiguity: In oral evidence on 7 December 2026 (HC 867, Q15), TechUK explicitly flagged ambiguity around whether 100 MW refers solely to IT load or to total campus grid connection.",
                                                          "Risk of \"salami-slicing\" and split consenting: Measuring IT load on an individual building or phase basis allows developers to divide large campuses into sequential sub-100 MW phases under the Town and Country Planning Act 1990 (TCPA), bypassing NSIP cumulative scrutiny (a vulnerability highlighted by Blake Stephenson MP at HC 867, Q38, and illustrated by three separate proposals totalling 50 hectares in Hertsmere against a 10-hectare local need assessment; Hansard, 2 December 2026)."
                                                      ]
                                        },
                                        {
                                            "type":  "callout",
                                            "heading":  "Preferred Alternative Unit of Measure (Question 9)",
                                            "paragraphs":  [
                                                               "Adopt a dual statutory metric comprising: (1) Total Contracted Grid Connection / Peak Electrical Input Capacity (MW / MVA), inclusive of all cooling, UPS, auxiliary loads, and co-located behind-the-meter generation, paired with (2) Rated IT Load Capacity (MW), aggregated across all contiguous or functionally linked phases within a single catchment or shared substation connection. This aligns directly with electricity network operator planning (NESO/DNO) and Ofgem\u0027s connection reforms."
                                                           ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "Question 10",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Do you agree that 100 megawatt (MW) of rated IT load is an appropriate threshold? If you do not agree, please provide an alternative threshold and explain why this is preferred."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Response: No. I do not agree with an indicative, discretionary 100 MW IT-load threshold as currently drafted."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Three structural inconsistencies undermine the proposed threshold:"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "1. Misalignment with electricity grid impact thresholds: Ofgem\u0027s Curate consultation (July 2026) sets its grid-reform trigger at 40 MW at transmission (and at distribution where subject to Transmission Entry Assessment), recognising that facilities well below 100 MW impose nationally significant transmission and queue-management impacts."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "2. Misalignment with market demand: Savills (2026, pp. 4, 12) demonstrates that real-world UK AI inference growth is predominantly modular (5–20 MW tranches), whereas 100 MW+ and 500 MW+ applications dominate the speculative queue (93.2% of Ofgem\u0027s 73 GW queue sits in the 100–500 MW and 500+ MW bands; Ofgem Table 1). Setting an open-ended 100 MW+ NSIP gateway anywhere in England incentivises developers to oversize speculative rural schemes specifically to qualify for ministerial determination and bypass local councils."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "3. Undefined ministerial discretion below 100 MW: Paragraphs 25–26 preserve open-ended discretion for the Secretary of State to direct sub-100 MW schemes into the NSIP regime in \"exceptional circumstances\" without defining what constitutes exceptional circumstances (criticised by TechUK at HC 867, Q15). This creates uncertainty for Local Planning Authorities and communities alike."
                                        },
                                        {
                                            "type":  "callout",
                                            "heading":  "Preferred Alternative Threshold (Question 10)",
                                            "paragraphs":  [
                                                               "Replace the indicative threshold with a clear statutory threshold based on 100 MW total facility electrical demand (approximately 75–80 MW IT load at PUE 1.3) coupled with two mandatory safeguards:",
                                                               "•  Restrict automatic NSIP eligibility for 500 MW+ latency-tolerant AI training campuses to designated AI Growth Zones or allocated industrial clusters.",
                                                               "•  Remove arbitrary sub-threshold ministerial call-in for standard commercial data centres, while requiring mandatory cumulative aggregation where multiple TCPA and NSIP data centre applications share the same Grid Supply Point or local authority area."
                                                           ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "Question 11",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Do you agree that the expectations in the NPS related to energy and water usage are appropriate and proportionate? If you do not agree, please explain why."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Response: No. I do not agree."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "The energy and water provisions contain four serious policy loopholes:"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "1. Unpublished Behind-the-Meter (BtM) framework and temporary fossil generation (paras 157–162): Paragraphs 159 and 162 permit \"exceptionally strategic\" data centres to deploy temporary behind-the-meter power ahead of a grid connection, yet admit that the governing framework has not yet been published. Neither \"temporary\" nor \"exceptionally strategic\" is defined. With grid connection quotes extending to 2037–2040, developers are already proposing on-site gas turbines (CBP 10315, fn 145; Hansard, 2 December 2026). Parliament should not designate an NPS that references an unseen, unconsulted fossil-generation derogation."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "2. Misleading positive weighting for intermittent renewable co-location (para. 191): Paragraph 191 grants positive planning weight to schemes demonstrating reduced grid demand via renewable sources. However, the AoS (Section 5.3.12.2) explicitly warns that intermittent wind and solar \"may not be suitable as the sole source of energy for data centres, as these sources can be intermittent and data centres require a continuous energy supply.\" Parliamentary evidence on 2 December 2026 noted that the linked solar array at Longmarsh would supply only around 20% of the data centre\u0027s electricity demand; the remaining approximately 80% must be imported continuously from the national grid. Positive weight under paragraph 191 must be strictly conditional on auditable 8,760-hour hourly-matched generation and storage modelling, not headline installed solar megawatts."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "3. Permitting DCO applications without confirmed grid connections (para. 190): Paragraph 190 allows applicants to seek development consent without a secured grid connection, requiring the Secretary of State merely to assess \"likelihood\". This directly conflicts with Ofgem\u0027s Curate reforms (which introduce £23.8m–£71.3m commitment fees per 100 MW and anchor-customer milestones to purge speculative applications). Requiring a Gate 2 grid offer and anchor-customer commitment prior to DCO acceptance would prevent the planning system from being clogged by speculative land-banking schemes."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "4. Weak, non-mandatory water and waste-heat rules (paras 136, 155, 417–426):"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Water: Annual public water and energy reporting (para. 136) must be mandatory (\"shall\", secured by DCO Requirement), not discretionary (\"should\"). In Environment Agency designated Areas of Serious Water Stress (including the East of England), open-loop evaporative cooling (consuming 0.8–2.1 litres/kWh for indirect evaporative systems; CBP 10315, s. 5) should be prohibited outright, with closed-loop waterless or dry-cooling systems mandated as baseline, and all schemes fully accounted for in statutory Water Resources Management Plans.",
                                                          "Waste heat: Paragraph 155 allows an applicant to discard gigawatt-scale waste heat simply by explaining why reuse is \"not feasible\". In remote rural locations, infeasibility is a self-created consequence of poor site selection. Inability to connect to an existing or planned district heat network or industrial heat offtaker should carry negative weight in the planning balance, not be excused as a routine formality."
                                                      ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "Question 12",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Are there any material planning, environmental, infrastructure, or community impacts that you believe are not sufficiently addressed by the assessment criteria in the NPS? Please provide details."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Response: Yes. Seven material impacts are either omitted or inadequately addressed in the Draft NPS-DC."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "1. Emerging technical safety and fire hazards of high-density AI and BESS infrastructure: The Draft NPS-DC treats data centres as conventional commercial warehouses and completely omits the distinct safety risks documented by UL Solutions (Emerging Risks in AI Datacentres, pp. 1–2). AI racks operate at 50–120 kW per rack (National Grid DSO), introducing: (a) thermal-electrical feedback loops and transient harmonic instability from rapid GPU load swings; (b) 800 V DC and higher-voltage arc-flash and fault propagation across dense racks; (c) chemical degradation and flammability risks in immersion-cooling dielectric fluids alongside impaired aspirating smoke detection; (d) cascading thermal runaway and toxic fire-plume and firewater-runoff hazards from co-located Battery Energy Storage Systems (requiring mandatory compliance with UL 9540 / UL 9540A, NFCC guidance, and sealed firewater retention); and (e) cyber-physical vulnerabilities in Data Centre Infrastructure Management (DCIM) systems. These risks must be embedded as mandatory pre-application assessment criteria in Section 6, with statutory consultation of the Health and Safety Executive (HSE), UK Health Security Agency (UKHSA), and local Fire and Rescue Services."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "2. Cumulative rural infrastructure saturation and fragmented NSIP/TCPA governance: Paragraphs 107 and 121 encourage infrastructure clustering while leaving cumulative assessment to project-level EIAs. In practice, rural transmission nodes (such as the Walpole 400 kV Grid Supply Point in West Norfolk) face simultaneous convergence of 400 kV overhead lines, HVDC converter stations, multi-thousand-acre solar farms, BESS compounds, and gigawatt data centre proposals. Splitting consenting between the Secretary of State (NSIP) and Local Planning Authorities (TCPA) obscures cumulative impacts on rural highways, drainage, landscape character, and NHS and local services (HC 867, Q38). The NPS must mandate a regional cumulative carrying-capacity threshold overseen jointly by PINS, NESO, and Local Planning Authorities."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "3. Asymmetrical decommissioning and permanent rural industrialisation: The Draft NPS-DC contains no requirement for a time-limited consent, mandatory decommissioning plan, or ring-fenced financial decommissioning security bond. Where data centres are co-located with nominally temporary 40–60 year solar farms, developers can seek permanent retention of the industrial data halls, substations, and cable corridors long after renewable generation ceases or server architecture becomes obsolete (EY-Parthenon, p. 46). Mandatory restoration and financial security bonds must be required for all greenfield rural consents."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "4. Best and Most Versatile (BMV) agricultural land and wider farm viability: Paragraphs 359 and 376 use permissive wording (\"should\") and consider only the direct footprint of a site. As the AoS itself recommends (s. 5.3.8.4), policy wording must be strengthened to mandatory \"shall\" and must require assessment of the loss of BMV land on the viability of wider agricultural enterprises and regional food security."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "5. Continuous low-frequency operational noise in quiet rural valleys and flat terrain: Testing noise solely at site boundaries fails to capture low-frequency tonal hum from 24/7 cooling chillers, fans, and transformers travelling across flat Fenland or rural valleys (highlighted in the 2 December 2026 Westminster Hall debate, e.g., Saunderton). The NPS should mandate stringent night-time background-referenced decibel caps at residential receptors and full acoustic enclosures for plant, removing the priority given to consent over continuous noise in paragraph 388."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "6. Backup diesel and HVO generator fleets: A 1 GW data centre requires more than 1 GW of standby electrical generation (typically diesel or HVO engines). Even during routine testing and grid disturbances, these fleets represent major point sources of nitrogen oxides (NOx) and particulates (AoS, s. 5.3.7). The NPS must require full worst-case air-quality and acoustic modelling of standby generator fleets before DCO determination rather than deferring emissions control entirely to post-consent environmental permitting (paras 200–204)."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "7. Statutory Local Benefit Plans and business-rate leakage: Headline claims regarding business rates do not translate into direct compensation for host rural parishes under HM Treasury pooling rules. Local Benefit Plans (Covenant Test 2) must be elevated from voluntary goodwill into legally binding Section 106 obligations or DCO Requirements, index-linked to installed megawatt capacity and ring-fenced for directly affected host parishes."
                                        }
                                    ]
                     },
                     {
                         "heading":  "Question 13",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Do you have any comments on the Appraisal of Sustainability (AoS) or the Habitats Regulation Assessment (HRA)? Please specify the relevant pages/sections."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Response: Yes. Both statutory assessments expose serious legal and evidential vulnerabilities in the Draft NPS-DC."
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "Comments on the Appraisal of Sustainability (AoS Report, October 2026)"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Section 5.3.11 (Site-agnostic policy and proximity to end users): The AoS explicitly acknowledges that the Draft NPS-DC is site-agnostic and does not address the fact that many data processing functions operate more effectively close to end users. Despite this admission, Section 5.3.11.3 assigns a \"minor positive effect\" without evaluating the economic, latency, energy-loss, waste-heat, or stranded-asset consequences of siting hyperscale facilities in remote rural areas.",
                                                          "Section 6.5.1 (Reasonable alternatives and threshold appraisal): The AoS concedes that its strategic-level appraisal is \"limited with regards to making granular comparisons\". Under the Environmental Assessment of Plans and Programmes Regulations 2004 (SEA Regulations), the AoS fails to appraise the most obvious reasonable spatial alternatives: (a) restricting NSIP eligibility to designated AI Growth Zones and brownfield / previously developed land, and (b) applying differentiated thresholds and spatial rules for urban/edge inference versus rural AI training.",
                                                          "Section 5.3.8 \u0026 Section 5.3.8.4 (Soils and BMV agricultural land): The AoS records a permanent, irreversible minor negative effect against Objective 8 and explicitly recommends strengthening the Draft NPS-DC by: (i) replacing \"should\" with \"shall\" to guarantee BMV protection, and (ii) requiring the Secretary of State to assess the impact of BMV loss on the viability of wider agricultural production. Neither recommendation has been adopted in Draft NPS-DC paragraphs 359 or 376.",
                                                          "Section 5.3.12.2 (Intermittent renewables): The AoS rightly warns that intermittent solar and wind may not be suitable as a sole energy source for 24/7 data centres. This finding is not carried through into Draft NPS-DC paragraph 191, which still awards positive weighting to renewable co-location without requiring hourly-matched baseload proof.",
                                                          "Section 7.2.1 \u0026 Section 7.2.3 (Cumulative greenhouse gas and biodiversity effects): The AoS records a potential negative cumulative effect on GHG emissions (Objective 1) and an \"uncertain cumulative effect\" on biodiversity and European/Ramsar sites (Objective 3), acknowledging that habitat fragmentation depends on clustering and that project-level compensatory measures (IROPI Test 3) cannot be assessed at plan stage. Deferring cumulative thresholds to individual project EIAs leaves no strategic ceiling on regional saturation."
                                                      ]
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "Comments on the Habitats Regulations Assessment (HRA Report, October 2026)"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Executive Summary \u0026 Stage 3 Derogations / Compensatory Measures: The HRA concludes that Likely Significant Effects (LSEs) on European Sites (SACs/SPAs) and Ramsar sites across England, Wales, Scotland, and transboundary waters cannot be objectively excluded due to the site-agnostic nature of the Draft NPS-DC. It further admits that compensatory measures cannot be considered in detail at plan stage and warns that project-level HRAs must not rely on the plan-level IROPI case.",
                                                          "BIST Rejection of Spatial Exclusion from European and Ramsar Sites (Mitigation Recommendations \u0026 BIST Response Table, re Draft NPS-DC paras 214–224): Crucially, SLR Consulting recommended inserting explicit wording into the Draft NPS-DC stating that \"data centre proposals and associated infrastructure will not be located within a listed or proposed European or Ramsar site.\" BIST\u0027s recorded response was: \"Agreed (minus the point on sites located within listed or proposed European or Ramsar sites).\" Unlike fixed-resource energy infrastructure (such as offshore wind landfalls or tidal projects), data centres are footloose built structures. Refusing to rule out siting data centres directly inside internationally protected European and Ramsar sites is wholly unjustifiable and must be reversed prior to designation.",
                                                          "Section 3.2.2 (Potential Impacts – emerging evidence base): The HRA candidly states that \"Data centres are a relatively new development type, and as such, our understanding of the potential environmental impacts is still emerging.\" Proceeding with a national presumption in favour of consent while acknowledging an incomplete environmental evidence base contravenes the precautionary principle."
                                                      ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "Question 14",
                         "blocks":  [
                                        {
                                            "type":  "prompt",
                                            "text":  "Are there any other comments you would like to make in relation to any aspect of this NPS? Please specify the relevant sections/paragraphs."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Response: Yes. Four final structural revisions are essential before the Draft NPS-DC is laid before Parliament for designation."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "1. Insert a Mandatory Sequential Spatial Hierarchy (Section 3, para. 48 \u0026 Section 5, para. 107): Amend paragraph 48 so that the NPS is no longer spatially blind. Establish a four-tier sequential test:"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Tier 1: Urban infill and brownfield sites within established Availability Zones (for latency-sensitive cloud and AI inference).",
                                                          "Tier 2: Designated AI Growth Zones and industrial decarbonisation clusters with available grid headroom and district heat networks (for 500 MW+ AI training).",
                                                          "Tier 3: Other previously developed or contaminated industrial land outside protected areas.",
                                                          "Tier 4: Rural greenfield and BMV agricultural land, permitted only where an applicant proves, with independent verification, that Tiers 1–3 are technically and commercially unavailable and that cumulative local carrying capacity is not breached."
                                                      ]
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "2. Pause Designation Pending Publication of the BtM Framework and Finalisation of Ofgem\u0027s Curate Reforms (Section 5, paras 159–162 \u0026 189–193): It is procedurally improper to consult on an NPS that delegates decisive carbon and grid-security rules to an unpublished \"temporary BtM power\" framework (para. 159) while Ofgem\u0027s Curate reforms remain unfinalised. Both instruments must be published, consulted upon, and fully integrated into the NPS text before designation."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "3. Place the Data Centre Covenant on a Statutory Footing (Section 3, para. 59 \u0026 Section 6, paras 396–399): Incorporate all five tests of the Data Centre Covenant (specifically protection of consumer electricity bills, mandatory annual water and energy reporting, enforceable PUE and heat-reuse standards, and legally binding Section 106 Local Benefit Plans) directly into the NPS as mandatory DCO Requirements rather than voluntary pledges."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "4. Close the Rochdale Envelope \"Binary Optionality\" Loophole (Section 5, para. 120): Paragraph 120 rightly confirms that mitigation relied upon to avoid significant adverse effects cannot be deferred post-application. It should be strengthened to prohibit developers from submitting speculative \"binary optionality\" applications (for example, proposing a 1 GW rural data centre while reserving the option to substitute additional solar PV arrays on the same land if no compute tenant materialises). A project without a confirmed operational typology and defined building, cooling, and backup-power envelopes is not ready for NSIP examination."
                                        }
                                    ]
                     },
                     {
                         "heading":  "Schedule of Cited Policy, Parliamentary, Regulatory, and Technical Sources",
                         "blocks":  [
                                        {
                                            "type":  "ordered",
                                            "items":  [
                                                          "Department for Business, Innovation, Science and Trade (BIST), Draft National Policy Statement for Data Centres (Initial Proposal), October 2026.",
                                                          "SLR Consulting for BIST, National Policy Statement for Data Centres: Appraisal of Sustainability (AoS) Report (Rev. 7), 27 October 2026.",
                                                          "SLR Consulting for BIST, National Policy Statement for Data Centres: Habitats Regulations Assessment (HRA) (Rev. 6), 27 October 2026.",
                                                          "Department for Science, Innovation and Technology (DSIT), Delivering AI Growth Zones (Policy Paper).",
                                                          "HM Government, The Data Centre Covenant, published October 2026 (GOV.UK).",
                                                          "House of Commons Library, Data centres: planning policy, sustainability, and resilience, Research Briefing CBP 10315, 23 November 2026.",
                                                          "House of Commons National Policy Statement for Data Centres Committee, Oral Evidence: Scrutiny of the draft National Policy Statement for Data Centres, HC 867 (Q1–Q46), 7 December 2026.",
                                                          "House of Commons Hansard, Westminster Hall Debate: Data Centres in Rural Areas, 2 December 2026.",
                                                          "Ofgem, Curate – Demand Connections Reform: Consultation Document, 29 July 2026.",
                                                          "Regen and National Grid Electricity Distribution (National Grid DSO), Data Centre Impact Study, November 2025.",
                                                          "Greater London Authority (GLA), West London Electricity Capacity Constraints Update, November 2022.",
                                                          "Savills Research, Spotlight: UK Data Centres – Building Capacity (H1 2026), 2026.",
                                                          "EY-Parthenon, Hyperscale meets hyperlocal: Value maximization in the data centre boom (Data Centre Asset Class Study), February 2026.",
                                                          "Microsoft Learn, What Are Azure Availability Zones?, Microsoft Azure Technical Documentation.",
                                                          "UL Solutions, Emerging Risks in AI Datacentres.",
                                                          "Bluefield, The future of data centres: co-locating with solar energy projects."
                                                      ]
                                        }
                                    ]
                     }
                 ],
    "closing":  {
                    "signOff":  [
                                    "Yours faithfully,",
                                    "On behalf of Walpole Alliance for Sensible Planning (WASP)",
                                    "Walpole, West Norfolk"
                                ]
                }
},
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
    },
    {
      id: "walpole-parish-council-longmarsh-scoping",
      title: "Walpole Parish Council Response: Longmarsh Green Energy EIA Scoping Consultation",
      projectName: "Longmarsh Green Energy",
      projectReference: "EN0110048",
      submissionType: "EIA Scoping Consultation Response",
      date: "Response to 23 October 2026 PINS Letter",
      submittedBy: "Walpole Parish Council",
      submittedByBadge: "Official Parish Council Submission",
      badgeVariant: "amber",
      readButtonLabel: "Read Full Response",
      hideButtonLabel: "Hide Full Response",
      pdfUrl: "documents/EN0110048-000015-Walpole%20Parish%20Council%20Redacted.pdf",
      pdfLabel: "Download Original PDF (166 KB)",
      documentHeader:
        "Re: EN0110048 LONGMARSH GREEN ENERGY – EIA SCOPING AND CONSULTATION AND REGULATION 11 NOTIFICATION",
      documentSubheader:
        "WALPOLE PARISH COUNCIL – FORMAL ENVIRONMENTAL STATEMENT SCOPING CONSULTATION RESPONSE",
      summary:
        "Formal Environmental Statement Scoping Consultation Response submitted by Walpole Parish Council (official Parish Council document, published by PINS as EN0110048-000015) requesting comprehensive assessment across 13 topics including landscape and visual impact, noise, ecology, flood risk and data centre water scarcity, rural traffic, cumulative effects, Grade 1/2 agricultural land loss, holistic data centre and BESS safety, and reasonable site alternatives.",
      officialUrl:
        "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN0110048",
      officialLinkLabel: "Planning Inspectorate Project Page (EN0110048)",
      introParagraphs: [
        "On behalf of Walpole Parish Council, I am writing in response to the Planning Inspectorate’s letter dated 23 October 2026 concerning the Environmental Impact Assessment scoping consultation for the proposed Longmarsh Green Energy development by EPL Norfolk Limited.",
        "The Parish Council wishes to register its concerns regarding the potential environmental, landscape, agricultural, infrastructure, and community impacts of this proposal. We request that the Planning Inspectorate ensures that the Environmental Statement provides a comprehensive, transparent and evidence-based assessment of all potentially significant impacts arising from the development, including its associated infrastructure and cumulative impacts. Walpole Parish Council are under pressure from National Grid developments and this is having a serious impact on our agricultural land and residents who are seeing a loss in the values of their homes. Concerns already raised with our M.P James Wild including the loss of food production.",
        "The Parish Council recognises the importance of assessing the proposal thoroughly at this stage and asks that the following matters are expressly addressed in the Scoping Opinion."
      ],
      sections: [
        {
          heading: "1. Landscape character and visual impact",
          paragraphs: [
            "The applicant should provide a thorough assessment of the effects of the development on the rural character and landscape of the surrounding area. This should include views from residential properties, public rights of way, local roads and other sensitive locations.",
            "The assessment should consider all associated infrastructure, including substations, buildings, battery storage facilities, electrical connections, security fencing and lighting. Verified photomontages and visualisations should be provided from representative viewpoints, including views at night where lighting may affect residential amenity or the rural landscape."
          ]
        },
        {
          heading: "2. Residential amenity, noise and vibration",
          paragraphs: [
            "The Environmental Statement should assess noise and vibration arising from construction, operation, and subsequent decommissioning. This should include construction machinery, heavy goods vehicles, battery installations, cooling equipment, transformers, substations, standby generators and other operational plant, where applicable. Particular attention should be given to night-time noise, low-frequency and tonal noise, sleep disturbance and the combined effects of multiple noise sources. The assessment should identify nearby sensitive receptors and set out specific, enforceable mitigation measures where required."
          ]
        },
        {
          heading: "3. Ecology, wildlife and biodiversity",
          paragraphs: [
            "The applicant should undertake appropriate ecological surveys to establish the existing environmental conditions and identify protected species, priority habitats, breeding and wintering birds, bats and other relevant wildlife. The assessment should consider habitat loss, fragmentation, disturbance, impacts on wildlife corridors and effects on designated sites. Surveys should be undertaken at appropriate times of year and be sufficiently comprehensive to support reliable conclusions. The Council requests that the Environmental Statement clearly explains how biodiversity impacts will be avoided, minimised and, where necessary, compensated for, with details of monitoring and long-term management."
          ]
        },
        {
          heading: "4. Flood risk, drainage and water resources",
          paragraphs: [
            "The applicant should provide a comprehensive assessment of flood risk, surface-water drainage, groundwater and water quality. This should consider existing drainage conditions, local watercourses, extreme rainfall events and the effects of climate change.",
            "The assessment should examine whether site preparation, construction, changes in land management and associated infrastructure could increase surface-water runoff or affect neighbouring properties, agricultural land or watercourses. The Parish Council requests that the applicant demonstrate how any flood risk will be managed and how an increase in flood risk elsewhere will be avoided. The assessment should also address local water supply capacity issues given the high water consumption by data centres and the existing and projected national water scarcity."
          ]
        },
        {
          heading: "5. Traffic, access and highway safety",
          paragraphs: [
            "The Environmental Statement should identify the proposed construction access arrangements and traffic routes and assess their suitability for the anticipated volume and type of traffic. This should include heavy goods vehicles, abnormal loads, workforce movements and deliveries of plant and equipment. The assessment should consider road safety, congestion, the suitability of rural roads and junctions, pedestrian and cyclist safety, damage to road surfaces, dust and noise. A detailed construction traffic management plan should be provided, including proposed routes, working hours, delivery arrangements and measures to minimise disruption to local communities."
          ]
        },
        {
          heading: "6. Cumulative environmental effects",
          paragraphs: [
            "The applicant should assess the combined effects of the proposed development alongside other relevant existing, approved and reasonably foreseeable developments and infrastructure projects of scale. This should include cumulative impacts on landscape character, residential amenity, agricultural capacity, ecology, water resources, drainage, traffic and local infrastructure. The assessment should not consider individual elements of the proposal in isolation where their combined effects could be significant. The geographical scope and assumptions used for the cumulative assessment should be clearly explained and justified."
          ]
        },
        {
          heading: "7. Agricultural land and soil quality",
          paragraphs: [
            "The applicant should clearly identify and quantify the productive agricultural land and soil resources that would be affected by the development, including the quality of the agricultural land and its existing use. It should quantify the annual agricultural tonnage outputs of the land that would be lost to agriculture if the development were to proceed, the cost and viability of alternative supply routes, and their national strategic impact. The assessment should also address soil compaction, soil removal, drainage changes, construction impacts and the potential permanent loss of productive agricultural land, where relevant. It should also explain how soil resources will be protected during construction and how land will be restored following decommissioning."
          ]
        },
        {
          heading: "8. Air quality, dust and construction disturbance",
          paragraphs: [
            "The Environmental Statement should assess dust, particulate matter and exhaust emissions associated with construction and construction traffic. It should identify sensitive receptors and explain how dust and air-quality impacts will be controlled and monitored. The assessment should also consider the combined effects of construction noise, dust, traffic and other disturbances on residents and local businesses."
          ]
        },
        {
          heading: "9. Data centre, battery storage and associated infrastructure",
          paragraphs: [
            "The Parish Council expects the Environmental Statement to assess the entire proposed development as an integrated holistic project, including solar generation, gross and net energy consumption, water consumption, battery energy storage, the data centre and all associated electrical and supporting infrastructure, insofar as these form part of the proposal. The assessment should assess the capacity and suitability of the wider infrastructural framework into which the proposed development would have to be accommodated and integrated. The assessment should consider the combined demands and effects of these components, including operational noise, lighting, cooling equipment, standby generators, heat rejection, traffic, water consumption and any other relevant environmental effects. For battery storage, the applicant should assess credible accident and emergency scenarios, including fire, smoke, contaminated firefighting water and risks to nearby receptors, together with proposed prevention, containment and emergency-response arrangements."
          ]
        },
        {
          heading: "10. Alternatives and mitigation",
          paragraphs: [
            "The applicant should provide a clear explanation of the reasonable alternatives considered, including alternative layouts, locations and infrastructure arrangements where relevant. The Environmental Statement should explain how environmental constraints and local impacts have informed the selection and design of the proposal and how significant adverse effects will be avoided or reduced. The Parish Council would expect the Environmental Statement to contain an options analysis that would clearly demonstrate that there is no other reasonably available/located alternative site/s and that the applicant’s chosen site is the most sustainable, environmentally friendly, least harmful and policy compliant option available. Any mitigation measures relied upon should be specific, practical, deliverable and capable of being secured and monitored. The Parish Council asks that potentially significant effects are not excluded from assessment merely because mitigation may be considered at a later stage."
          ]
        },
        {
          heading: "11. Decommissioning and restoration",
          paragraphs: [
            "The assessment should address the environmental effects of decommissioning and the eventual restoration of the site. This should include the removal of infrastructure, waste management, protection of soil and water resources, restoration of agricultural land where applicable, and the long-term management of the site. The applicant should explain how restoration obligations will be secured and how compliance will be monitored."
          ]
        },
        {
          heading: "12. Local knowledge, engagement, and meaningful consultation",
          paragraphs: [
            "The Parish Council requests that the applicant takes proper account of relevant local knowledge and information about the proposed development sites and their surrounding areas. This should include local environmental sensitivities, drainage concerns, road conditions, residential receptors, public rights of way, landscape views and other relevant community interests. The applicant should engage meaningfully with the Borough Council, Parish Councils, and local residents groups as further information and detailed proposals become available. The Parish Council also expects that relevant consultation responses and local evidence are demonstrably taken into account when finalising the Environmental Statement."
          ]
        },
        {
          heading: "13. Baseline information, assessment uncertainty and monitoring",
          paragraphs: [
            "The Environmental Statement should be based on reliable, up-to-date baseline information and appropriate survey work. Where information may be incomplete, where assumptions have been made or where uncertainty remains, these limitations should be clearly identified and justified. The applicant should explain how uncertainty will be addressed and should not defer the assessment of potentially significant effects where sufficient information can reasonably be obtained before submission of the application.",
            "Proposed monitoring arrangements should be proportionate to the identified risks and should explain how non-compliance or unexpected adverse effects will be addressed."
          ]
        }
      ],
      closing: {
        heading: "Conclusion & Reservation of Position",
        paragraphs: [
          "Walpole Parish Council requests that the Planning Inspectorate ensures that these issues are expressly considered in the Scoping Opinion and that the applicant is required to provide sufficient information in the Environmental Statement to allow the likely significant effects of the proposed development to be properly assessed.",
          "The Parish Council is particularly concerned that the full development and associated infrastructure impacts, costs, and on-costs are assessed together, that cumulative effects are not overlooked, and that the potential consequences for local residents, rural roads, landscape character, biodiversity, energy consumption, agricultural land usage, and water resource capacity are fully investigated. The Council considers it essential that the Environmental Statement provides a robust basis for understanding the scale and significance of the potential impacts and the effectiveness of any proposed mitigation.",
          "This representation concerns the scope and content of the Environmental Statement at the current pre-application stage. The Parish Council reserves its position on the merits of the final development proposal and its right to submit further representations when the detailed application and supporting documents become available.",
          "Please acknowledge receipt of this representation and ensure that it is taken into account when preparing the Scoping Opinion for the proposed Longmarsh Green Energy development, reference EN0110048."
        ],
        signOff: [
          "Yours faithfully,",
          "Parish Clerk",
          "For and on behalf of Walpole Council"
        ]
      }
    }
  ],

  /* ------------------------------------------------------------------------
     6. FEATURED BRIEFING PACKS (SHOWN ON evidence.html)
     ------------------------------------------------------------------------
     Includes audio overview, clickable infographic, and full expandable
     evidence briefing note with Print / Save as PDF support.
  */
  briefingPacks: [
{
    "id":  "data-centres-briefing",
    "title":  "UK Data Centres: Regulatory, Planning, Technical, and Commercial Context",
    "subtitle":  "Neutral Evidence-Led Briefing for the Stop Longmarsh Campaign and WASP Website",
    "scope":  "Prepared by an independent UK planning and energy analyst using solely the 15 selected policy, parliamentary, regulatory, and market sources. Every factual claim is cited to source, section, or page; gaps in the selected material are marked [Not in sources].",
    "date":  "17 December 2026",
    "badgeLabel":  "Evidence Briefing Pack",
    "sourcesSummary":  "15 verified policy, parliamentary, regulatory \u0026 market sources",
    "relatedConsultationUrl":  "https://www.gov.uk/government/consultations/draft-national-policy-statement-for-data-centres",
    "relatedConsultationLabel":  "Draft NPS for Data Centres Consultation (closes 8 January 2027)",
    "relatedResponse":  {
                              "heading":  "WASP Official Submissions on Data Centres (18 December 2026)",
                              "summary":  "Read our formal evidence-based submissions on the Draft National Policy Statement for Data Centres — both our written evidence to the House of Commons Select Committee (HC 867) and our consultation response to the Department for Business, Innovation, Science and Trade (BIST).",
                              "links":  [
                                            {
                                                "label":  "Read House of Commons Committee Written Evidence",
                                                "url":  "submissions.html#wasp-hoc-committee-data-centres-evidence",
                                                "primary":  true
                                            },
                                            {
                                                "label":  "Read Draft NPS Consultation Response",
                                                "url":  "submissions.html#wasp-draft-nps-data-centres-response",
                                                "primary":  false
                                            }
                                        ]
                          },
    "officialDocuments":  {
                              "heading":  "Local Case Reference: Longmarsh Section 35 (S35) Direction (2 December 2026)",
                              "summary":  "On 2 December 2026, the Secretary of State accepted Evolution Power Limited Norfolk's application for the proposed 1GW Longmarsh data centre campus (EN0110048) to enter the national Development Consent Order (DCO / NSIP) process.",
                              "links":  [
                                            {
                                                "label":  "MHCLG S35 Decision Letter (2 Dec 2026, PDF · 182 KB)",
                                                "url":  "documents/DCO%20Decision%20Letter%20S35%2002-12-26.pdf"
                                            },
                                            {
                                                "label":  "Section 35(1) Direction — Data Centre Only (2 Dec 2026, PDF · 263 KB)",
                                                "url":  "documents/Longmarsh%20S35%20Direction%20-%20Datacentre%20Only.pdf"
                                            }
                                        ]
                          },
    "audio":  {
                  "title":  "The UK Data Centre Land Grab (Audio Overview)",
                  "description":  "Listen directly on this page to a plain-English audio overview examining why major UK data centre proposals are targeting rural areas like West Norfolk, how the 100 MW NSIP planning route works, and what the grid, farmland, water, and employment evidence shows.",
                  "src":  "documents/The_UK_Data_Centre_Land_Grab%2017-12-26.wav",
                  "mimeType":  "audio/wav",
                  "fileSize":  "WAV Audio (5.3 MB)"
              },
    "infographic":  {
                        "title":  "UK Data Centre Expansion: Policy Claims vs. Rural Realities",
                        "description":  "A visual one-page summary comparing centralised 100 MW+ NSIP planning rules, the 73 GW grid connection queue against 45 GW peak demand, 20% solar power share, average permanent jobs (~55 per site), and the voluntary Data Centre Covenant. Click the image to open full size in a new tab.",
                        "src":  "images/uk-data-centre-expansion-analysis-17-12-26.png",
                        "alt":  "Infographic titled UK Data Centre Expansion: Policy Claims vs. Rural Realities comparing centralised 100 MW+ NSIP planning, no brownfield-first rule, 55 average permanent jobs per site, 73 GW grid queue versus 45 GW peak demand, 20% intermittent solar share, and the voluntary Data Centre Covenant."
                    },
    "noteSummary":  "An independent, evidence-led briefing across 8 structured sections covering the 100 MW NSIP threshold, Draft NPS-DC and Appraisal of Sustainability gaps, AI Growth Zones vs. ad-hoc rural NSIPs, the voluntary Data Centre Covenant, London saturation and AI inference vs. training economics, Ofgem\u0027s \u0027Curate\u0027 grid queue reforms, water and farmland impacts, a Policy Narrative vs. Evidence synthesis table, plain-English glossary, and all 15 source references.",
    "sections":  [
                     {
                         "heading":  "1. Executive Summary",
                         "blocks":  [
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Planning centralisation and the 100 MW threshold: Since September 2024, UK data centres have been designated as Critical National Infrastructure (CNI). From January 2026, regulations under section 35 of the Planning Act 2008 allow data centres—with an indicative minimum threshold of 100 MW rated IT load capacity—to opt into the Nationally Significant Infrastructure Project (NSIP) regime in England, shifting decision-making from local planning authorities to the Secretary of State (Draft NPS-DC, paras 7–8, 20–27, 61–64).",
                                                          "Non-site-specific national policy: The Draft National Policy Statement for Data Centres (Draft NPS-DC, October 2026) applies across all of England without identifying specific sites, establishing a presumption in favour of consent outside the Green Belt (Draft NPS-DC, paras 48, 70, 349). Its accompanying Appraisal of Sustainability (AoS) notes that strategic threshold assessments cannot make granular site comparisons and that cumulative impacts on habitats and communities depend on the location and timing of individual schemes (AoS Report, s.6.5.1, s.7.2.3).",
                                                          "Two-track geography (AI Growth Zones vs. ad-hoc rural NSIPs): Government policy designates five AI Growth Zones (AIGZs) eligible for accelerated grid connections, specialist planning support, and electricity bill discounts of £14–£24/MWh from April 2027 (DSIT Delivering AI Growth Zones, pp. 6–9). However, because the Draft NPS-DC is open to applications anywhere in England, large ad-hoc rural schemes outside AIGZs—such as Longmarsh in Norfolk and Southfleet in Kent—can also seek national Development Consent Order (DCO) approval (Hansard, Data Centres in Rural Areas, 2 Dec 2026).",
                                                          "Voluntary commitments under the Data Centre Covenant: Published in October 2026 amid local opposition, the Data Centre Covenant sets five tests covering fair energy costs, Local Benefit Plans, environmental reporting and heat reuse, local jobs, and security. Compliance is voluntary unless developers seek enhanced government support for grid access, and MPs and committee witnesses have questioned whether local benefit commitments are legally enforceable (HoC Briefing CBP 10315, Summary; Committee Minutes, Q37; Hansard, 2 Dec 2026).",
                                                          "London saturation and the training-versus-inference split: London accounts for 1,637 MW (around 91%) of the UK’s 1,803 MW live capacity in 2026, with West London grid capacity largely exhausted until the mid-2030s (Savills Report; GLA West London Update, Nov 2022). Savills warns the UK risks overbuilding speculative AI training campuses \"on paper\" while actual long-term demand is driven by smaller, modular AI inference deployments (5–20 MW) located near population and business centres (Savills Report, pp. 4, 12).",
                                                          "Infill hyperscale economics vs. UK power costs: EY-Parthenon analysis shows that mission-critical public cloud workloads require \"infill\" hyperscale sites near existing Availability Zones to meet strict latency limits, rather than remote greenfield locations (EY-Parthenon, pp. 6, 17, s.3D). Meanwhile, UK industrial electricity costs are four times higher than in the United States, leaving even discounted AIGZ sites uncompetitive on power price against US, Nordic, and European hubs (HoC Briefing CBP 10315, Summary \u0026 s.4.3).",
                                                          "Speculative grid queue reform: Ofgem’s July 2026 consultation records 315 data centre projects requesting nearly 73 GW of grid capacity—far exceeding Great Britain’s 45 GW peak electricity demand—including 9 GW of projects that switched from battery storage to data centres (Ofgem Consultation, Table 1, ch. 2 para. 9). Ofgem’s \"Curate\" reforms propose commitment fees (£23.8m–£71.3m per 100 MW) and strict readiness milestones to remove speculative \"powered land banking\" from the queue (Ofgem Consultation, Summary \u0026 paras 30–36).",
                                                          "Limits of solar co-location: While industry commentary from Bluefield promotes co-locating data centres with solar farms for cost and carbon benefits, it does not address Battery Energy Storage Systems (BESS) ([Not in sources] within Bluefield). Government sustainability assessments note that intermittent renewables cannot serve as a sole power source for 24/7 data centres (AoS Report, s.5.3.12.2), and parliamentary evidence indicates Longmarsh’s linked solar array would supply only 20% of its demand (Hansard, 2 Dec 2026)."
                                                      ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "2. Regulatory \u0026 Planning Framework",
                         "blocks":  [
                                        {
                                            "type":  "subheading",
                                            "text":  "2.1 Critical National Infrastructure (CNI) and the NSIP Regime (100 MW Threshold)"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "In September 2024, the UK Government designated data centres as Critical National Infrastructure (CNI) under the communications sector, enabling closer security coordination with the National Cyber Security Centre (NCSC) and complementing proposals to bring data centres within the Network and Information Systems (NIS) Regulations via the Cyber Security and Resilience Bill (Draft NPS-DC, paras 61–64; AoS Report, s.1)."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "To accelerate consenting for large facilities in England, the Infrastructure Planning (Business or Commercial Projects) (Amendment) Regulations 2026 took effect in January 2026, amending the 2013 Regulations so that data centres can be directed into the Nationally Significant Infrastructure Project (NSIP) regime under section 35 of the Planning Act 2008 (Draft NPS-DC, paras 20–23). Under this route, applications are examined by the Planning Inspectorate and decided by the relevant Secretary of State via a Development Consent Order (DCO), bypassing standard Town and Country Planning Act 1990 (TCPA) determination by Local Planning Authorities (LPAs) (Draft NPS-DC, paras 7–8, 24)."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "The Draft NPS-DC sets an indicative minimum threshold of 100 MW of rated IT load capacity—defined as the maximum electrical power available for IT equipment—for a project to be considered nationally significant (Draft NPS-DC, paras 24, 27). However, the threshold is indicative rather than statutory: the Secretary of State retains discretion to direct projects below 100 MW into the NSIP regime in \"exceptional circumstances\" where detailed reasons are provided (Draft NPS-DC, paras 25–26; HoC Briefing CBP 10315, s.3.2). Alongside this, the December 2024 update to the National Planning Policy Framework (NPPF) requires LPAs in England to identify suitable data centre locations in local plans and give significant weight to demonstrated need (National Grid DSO Study, p. 11; HoC Briefing CBP 10315, Summary)."
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "2.2 Draft NPS-DC and Appraisal of Sustainability: The Non-Site-Specific Gap"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Published for consultation on 28 October 2026 (HoC Briefing CBP 10315, p. 9 fn 15), the Draft NPS-DC establishes a presumption in favour of consent for qualifying projects outside the Green Belt, provided adverse impacts are avoided, mitigated, or compensated (Draft NPS-DC, paras 70, 349, 388, 397). Crucially, the policy is not spatially targeted: paragraph 48 explicitly states that \"The NPS does not identify specific sites for consideration, with this document applying to all locations within England\" (Draft NPS-DC, para. 48). (Note: While the policy is non-site-specific in this sense, the exact phrase \"site-agnostic\" is [Not in sources].)"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "The accompanying Appraisal of Sustainability (AoS), prepared by SLR Consulting for the Department for Business, Innovation, Science and Trade (BIST) to fulfil Strategic Environmental Assessment (SEA) Regulations 2004 and Planning Act 2008 duties, evaluates the \u003e=100 MW threshold against sustainability objectives (AoS Report, s.1.2, s.6.5). Because the Draft NPS-DC sets no spatial allocation, the AoS identifies four structural assessment gaps:"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Strategic-level limitation: The AoS states that its appraisal of thresholds is conducted at a strategic level and is \"limited with regards to making granular comparisons\" between locations (AoS Report, s.6.5.1).",
                                                          "Uncertain cumulative and habitat impacts: The AoS records an \"uncertain cumulative effect\" on biodiversity (AoS Objective 3), noting that while 10% Biodiversity Net Gain (BNG) is required for NSIPs from 2 November 2026, the NPS-DC could allow harm to European and Ramsar sites and that project-level compensatory measures (IROPI Test 3) cannot be assessed at the policy stage (AoS Report, s.7.2.3; Draft NPS-DC, para. 129).",
                                                          "Rural landscape and noise risks: The AoS notes that data centres can alter the visual character of rural and protected landscapes and generate continuous operational noise from chillers, HVAC, fans, and standby diesel generators, while requiring applicants to assess cumulative effects through project-level Environmental Impact Assessments (EIA) (AoS Report, Baseline Table, s.5.3.5, s.7.2).",
                                                          "Green Belt protection in theory vs. practice: Although the Draft NPS-DC states the presumption of consent does not apply in the Green Belt (para. 349), the National Grid DSO study notes that in May and July 2025 the Secretary of State overturned local rejections on Green Belt grounds to approve a 96 MW site in Hertfordshire and a 90 MW site in Buckinghamshire (National Grid DSO Study, p. 10)."
                                                      ]
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "2.3 AI Growth Zones vs. Ad-Hoc Rural NSIPs"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Under the AI Opportunities Action Plan, the Government has designated five AI Growth Zones (AIGZs)—sites capable of supporting facilities over 500 MW—at Culham (Oxfordshire), the North East Combined Authority (Blyth and Cobalt Park), North Wales (Anglesey and Trawsfynydd), South Wales (Newport to Bridgend), and Lanarkshire (Scotland) (Draft NPS-DC, para. 58; HoC Briefing CBP 10315, Summary). Projects inside AIGZs receive targeted state support:"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Grid and energy incentives: Access to the Connections Accelerator Service, options to self-build high-voltage lines and substations, and targeted electricity bill discounts from April 2027 (subject to legislation) of up to £24/MWh in Scotland, £16/MWh in Cumbria, and £14/MWh in the North East for a 500 MW facility, with a 2030 review point (DSIT Delivering AI Growth Zones, pp. 6–7).",
                                                          "Planning intervention: A £4.5 million national team of planning experts supporting LPAs, safeguarding powers to protect land, and updated Consultation Directions enabling ministerial call-in (DSIT Delivering AI Growth Zones, pp. 8–9)."
                                                      ]
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "By contrast, because the Draft NPS-DC applies to all of England without restricting NSIP eligibility to AIGZs (Draft NPS-DC, para. 48), developers can bring forward ad-hoc rural NSIPs outside designated zones. During the 2 December 2026 parliamentary debate, MPs highlighted large rural schemes proposed outside AIGZs—including the nearly 2,000-hectare Longmarsh proposal on Grade 1 and Grade 2 farmland in South West Norfolk, and a 145-acre campus on Green Belt farmland at Southfleet, Kent—arguing that the absence of a spatial strategy or mandatory brownfield-first test shifts large-scale industrial land use into rural areas without coordinated infrastructure planning (Hansard, 2 Dec 2026)."
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "2.4 The Data Centre Covenant"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Published in October 2026 at Budget 2026 amid rising local opposition and calls for a moratorium, the Data Centre Covenant sets five tests for new developments (Draft NPS-DC, para. 59; HoC Briefing CBP 10315, Summary \u0026 s.2.4):"
                                        },
                                        {
                                            "type":  "ordered",
                                            "items":  [
                                                          "Lower electricity bills: Paying a fair share of energy and system costs without pushing up bills for households and businesses, while supporting grid flexibility and clean power.",
                                                          "Local community investment: Agreeing a Local Benefit Plan developed with the community and linked to project size (e.g., funding local transport, parks, or town centres).",
                                                          "High environmental standards: Protecting nature, minimising water use, publishing annual energy and water consumption reports, and capturing waste heat for nearby homes, schools, or hospitals where practical.",
                                                          "Jobs, skills, and reindustrialisation: Creating local jobs, funded apprenticeships, and training, and prioritising UK suppliers and AI hardware.",
                                                          "National security: Providing reliable compute for public services such as the NHS and enhancing cyber and hybrid resilience with national technical authorities."
                                                      ]
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "The Covenant is voluntary (HoC Briefing CBP 10315, Summary). However, \"strategic\" data centres that meet its tests qualify for government support to reserve, reallocate, or accelerate pre-2030 grid connections using powers under the Planning and Infrastructure Act (GOV.UK The Data Centre Covenant). \"Exceptionally strategic\" projects may also be permitted to use temporary on-site generation (such as gas turbines) while awaiting a grid connection, subject to a separate framework yet to be published (HoC Briefing CBP 10315, Summary; GOV.UK The Data Centre Covenant; Hansard, 2 Dec 2026)."
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "2.5 December 2026 Parliamentary Scrutiny (Committee and Hansard)"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Two parliamentary proceedings in early December 2026 examined the Draft NPS-DC and rural impacts:"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "National Policy Statement for Data Centres Committee (7 December 2026, HC 867): A cross-party panel drawn from seven Select Committees, chaired by Toby Perkins MP, took oral evidence from Matthew Evans (TechUK), Sam Robinson (Social Market Foundation), and Steen Stewart (Crown Hosting Framework Authority), with written evidence open until 21 December 2026 (Committee Minutes, Q1). Evans noted an \"asterisk\" around the 100 MW threshold regarding what constitutes \"exceptional\" sub-100 MW reasons and whether 100 MW measures IT load or total campus grid connection (Q15). Both Evans and Robinson agreed that grid connection queue constraints—not planning—are the \"No. 1 barrier\" to reaching the 6 GW by 2030 forecast (Q24). Evans observed that some developers may still choose the local TCPA route for predictability and \"social licence\" (Q25, Q36), while Robinson stressed that Local Benefit Plans must be \"enforceable and... have teeth\" (Q37). Blake Stephenson MP warned that splitting applications between national (NSIP) and local (LPA) consenting routes could result in cumulative local impacts being inadequately assessed (Q38).",
                                                          "Westminster Hall Debate: Data Centres in Rural Areas (2 December 2026): Secured by Terry Jermy MP (South West Norfolk), the debate featured cross-party concerns over rural schemes including Longmarsh (Tilney St Lawrence / Fincham / Barton Bendish), Graven Hill (435 MW consented via a 2023 Class B8 warehouse permission), Southfleet (Kent), Wapseys Wood (300 MW on a former landfill with proposed temporary gas generation), Hertsmere (three sites totalling 50 ha against a 10 ha local assessment), Keswick (Norfolk), and Saunderton (valley noise carry) (Hansard, 2 Dec 2026). MPs criticised the loss of Grade 1 and Grade 2 farmland and lack of a mandatory brownfield-first test (Terry Jermy MP, James Wild MP, Samantha Niblett MP, Jim Shannon MP); cooling water demand in drought-stressed eastern England (Terry Jermy MP, Adam Dance MP, Victoria Collins MP); temporary gas plants bridging grid delays to 2040 and speculative grid requests reaching 125 GW by July 2026 (Sarah Green MP, Claire Young MP, Adrian Ramsay MP); modest permanent employment averaging around 55 jobs per site (Victoria Collins MP); and the voluntary nature of the Covenant, prompting calls for statutory community royalties and a national moratorium (Victoria Collins MP, Richard Burgon MP, Adrian Ramsay MP). Responding for the Government, Minister Blair McDougall (BIST) confirmed the Draft NPS-DC consultation is live, reiterated that the presumption of consent excludes the Green Belt (save in very exceptional circumstances), and stated that the Covenant sets policy expectations in return for grid support (Hansard, 2 Dec 2026)."
                                                      ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "3. Commercial \u0026 Market Dynamics",
                         "blocks":  [
                                        {
                                            "type":  "subheading",
                                            "text":  "3.1 London’s Market Share and West London Saturation"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "UK live data centre capacity stands at 1,803 MW in 2026 according to Savills (and approximately 2 GW overall according to the House of Commons Library). Capacity remains heavily concentrated in London and the surrounding corridor:"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Dominant share: Savills reports that London accounts for 1,637 MW—around 91% of UK live capacity in 2026 (up from 79% in 2006), and more than 80% of overall UK supply. DSIT’s 2024 colocation estimate similarly shows London holding 1,048 MW of IT power capacity, with Europe’s largest cluster in Slough (30–35 data centres) and Greater Manchester a distant second at 24 MW (HoC Briefing CBP 10315, s.1.3).",
                                                          "Tightening availability: Savills records UK vacancy falling from 29% in 2006 to 8% in Q1 2026 (and 7% in London), with 2025 take-up reaching a record 217 MW and 96% of the ~66 MW completing in 2026 already pre-sold (Savills Report).",
                                                          "Grid exhaustion: In West London, spare grid capacity has been absorbed by data centre projects \"for the remainder of the decade,\" with housing developers in Hillingdon, Ealing, and Hounslow previously told not to expect new grid connections until 2035 (HoC Briefing CBP 10315, s.4.4, citing GLA West London Update). Savills projects London stock to reach ~2,679 MW by 2030, though multi-year waits for firm power are pushing some operators to explore regional markets."
                                                      ]
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "3.2 \"Training on Paper, Inference in Reality\" (Savills)"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Savills’ 2026 UK market report questions whether the market is \"overbuilding AI training capacity on paper while underestimating the longer-term, more distributed growth of inference-driven data centres\" (Savills Report, p. 4). Frontier model training requires 50–200 MW+ grid connections, is \"lumpy\" and cyclical around new model generations, and is heavily concentrated in the United States, narrowing the addressable UK market beyond a small number of flagship builds. By contrast, AI inference—running trained models for businesses and consumers—scales steadily with economy-wide adoption, requires low latency and proximity to users, and can be deployed in modular 5–20 MW tranches or through retrofits of existing campuses across London and regional hubs (Midlands, North West, Scotland). Savills concludes that modular inference build-out is better aligned with the UK’s constrained grid and planning environment than speculative ultra-large training campuses."
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "3.3 Infill Hyperscale Economics (EY-Parthenon)"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "EY-Parthenon’s February 2026 asset class study (Hyperscale v Hyperlocal) reinforces this locational distinction by separating hyperscale infill sites from regional facilities. It states that \"mission-critical public cloud runs only in hyperscale infill sites\", whereas AI training and batch processing can run in regional facilities (EY-Parthenon, pp. 6, 17). Cloud regions require two or more Availability Zones separated by 10–60 km for fault tolerance, within \u003c100 km of end-users for low latency, and with parent-child links under \u003c10 km (EY-Parthenon, s.3D). EY compares infill data centres to prime urban logistics hubs: severe land and power constraints in established zones (such as West London, where near-term land is \"completely planned\") create a seller’s market with high barriers to entry and expected returns at a positive spread above logistics real estate (EY-Parthenon, p. 48)."
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "3.4 UK Power Costs"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "High industrial electricity prices are a major commercial constraint on UK competitiveness. Research by the Social Market Foundation cited in the House of Commons Research Briefing finds that powering a data centre in the UK is more expensive than in comparable European markets and four times more expensive than in the United States (HoC Briefing CBP 10315, Summary). Industry evidence from Kao Data estimates the annual electricity bill for a 500 MW data centre in the UK at ~£900 million; even with proposed AIGZ discounts (£14–£24/MWh), the annual bill falls only to ~£780–£800 million, compared with £700 million in France, £438 million in Spain, £219 million in the United States, and £215 million in the Nordics (HoC Briefing CBP 10315, s.4.3). Under current charging arrangements, large new data centres can also increase electricity network costs for domestic and business consumers unless costs are recovered from developers (HoC Briefing CBP 10315, s.4.3)."
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "3.5 Ofgem \"Curate\" Reforms and the Speculative Queue"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Ofgem’s July 2026 consultation (Data Centre Grid Connection Reforms) documents a rapid surge in speculative grid connection applications driven by \"powered land banking\"—securing planning and grid offers to capture land-value uplift rather than to build operational facilities. Ofgem’s Table 1 records 315 data centre projects in the queue totalling 72,978 MW (~73 GW)—93.2% of which is in the 100–500 MW (50.2%) and 500+ MW (43.0%) bands. At an average capex of £9.5 million per MW, this pipeline implies £693 billion of capital expenditure (~23% of 2025 UK GDP), against a 2025/26 peak GB electricity demand of 45 GW. Between May 2024 and August 2025, at least 9 GW of projects modified their connection requests from \"battery\" storage to data centres (Ofgem Consultation, ch. 2, para. 9)."
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Applying to data centres \u003e=40 MW at transmission (and distribution where subject to Transmission Entry Assessment), Ofgem’s \"Curate\" package proposes two mechanisms from Gate 2 offer acceptance to energisation: (1) a data centre commitment fee of £237,500 to £712,500 per MW (2.5%–7.5% of benchmark capex, requiring £23.8 million to £71.3 million for a 100 MW project), forfeited if the project terminates, reduces capacity, or switches away from data centre use; and (2) queue management milestones requiring evidence of a credible compute offtaker (\"anchor customer\"), long-lead electrical equipment procurement, financial backing, and technical capability (Ofgem Consultation, Summary \u0026 paras 30–36)."
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "3.6 Solar and BESS Co-Location (Bluefield and Cross-Source Evidence)"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "An investment insight from Bluefield (The future of data centres: co-locating with solar energy projects) advocates pairing data centres with solar farms to reduce carbon intensity, stabilise electricity costs, enhance energy security, and meet European and UK regulatory standards, citing Ark Data Centres’ use of renewables including solar across six UK sites. However, Bluefield does not cover Battery Energy Storage Systems (BESS) ([Not in sources] in Bluefield), nor does it evaluate land-take or intermittency constraints. Cross-referencing the other selected sources highlights three practical limitations: (1) the AoS Report notes that intermittent renewables such as wind and solar \"may not be suitable as the sole source of energy for data centres, as these sources can be intermittent and data centres require a continuous energy supply\" (AoS Report, s.5.3.12.2); (2) parliamentary evidence indicates Longmarsh’s linked ground-mounted solar farm would meet only 20% of the facility’s overall electricity demand (Hansard, 2 Dec 2026); and (3) the House of Commons Research Briefing cites evidence that on-site storage at scale would require at least an additional 200 acres, while grid delays have prompted some developers to turn to on-site gas turbines instead (HoC Briefing CBP 10315, s.4.2, s.4.5)."
                                        }
                                    ]
                     },
                     {
                         "heading":  "4. Technical, Latency \u0026 Rural Siting",
                         "blocks":  [
                                        {
                                            "type":  "subheading",
                                            "text":  "4.1 Workload Geography: Latency-Sensitive Cloud \u0026 Inference vs. Latency-Tolerant AI Training"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "The 15 sources draw a clear technical distinction between workloads that must sit close to users and existing hubs, and those that can be sited remotely:"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Mission-critical public cloud and Availability Zones (AZs): EY-Parthenon states that \"mission-critical public cloud runs only in hyperscale infill sites\" within established cloud regions (EY-Parthenon, pp. 6, 17). Microsoft Azure defines an Availability Zone as one or more physically separate data centres with independent power, cooling, and networking, typically separated by several kilometres and usually within 100 km of each other to provide low-latency connectivity while isolating local outages (Microsoft Azure, pp. 1–2). EY-Parthenon’s architecture criteria specify AZ separations of 10–60 km, end-user distances of \u003c100 km, and parent-child links of \u003c10 km (EY-Parthenon, s.3D). In London, 95% of end-user demand comes from cloud customers requiring interconnectivity within pre-defined AZs (National Grid DSO Study).",
                                                          "AI inference: Both EY-Parthenon and Savills note that AI inference (running trained models for day-to-day business and consumer queries) requires low-latency proximity to users and scalable deployment in established cloud regions or regional clusters such as the Midlands, North West, and Scotland (EY-Parthenon, s.1; Savills, p. 12). Savills adds that inference can be rolled out in modular 5–20 MW tranches or retrofits of existing campuses, while National Grid DSO notes that inference accounts for 80–90% of all AI computing energy use and produces variable, peaky daytime demand profiles (Savills, p. 12; National Grid DSO Study).",
                                                          "AI training: By contrast, AI model training accounts for 10–20% of AI energy use, has flat load curves with rapid millisecond-scale ramp-ups and ramp-downs, and is far less latency-sensitive (National Grid DSO Study; HoC Briefing CBP 10315, s.1.4). Consequently, training workloads can locate in remote or regional sites where large, cost-effective power connections are available (EY-Parthenon, s.1; Savills). However, EY-Parthenon warns that data centres built outside established AZs for AI workloads face higher financial risk because they \"cannot be repurposed for public cloud as they will not meet the design considerations\" if AI demand softens (EY-Parthenon, p. 46)."
                                                      ]
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "4.2 Urban Grid Exhaustion and Rural \"Power-First\" Siting"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "Capacity saturation in traditional urban clusters is a primary driver of rural siting proposals. In November 2022, the Greater London Authority (GLA) reported that affordable housing developers in Hillingdon, Hounslow, and Ealing were quoted electricity connection dates into the 2030s (up to 2035) because new data centre projects had absorbed spare grid capacity in West London \"for the remainder of the decade,\" directly threatening 25% of new homes up to 2029 across the three boroughs (GLA West London Update, Nov 2022; HoC Briefing CBP 10315, s.4.4). Because West London land is \"completely planned\" and firm grid connections face multi-year waits—with one UK developer quoted a connection date of 2038—operators and \"powered land\" developers increasingly prioritise speed to power over urban proximity (EY-Parthenon, p. 48; Savills; HoC Briefing CBP 10315, s.4.4; Ofgem Consultation, para. 12). TechUK confirmed in parliamentary evidence that power availability and customer demand are the two greatest determinants of UK siting (Committee Minutes, Q18)."
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "4.3 Rack Density, Cooling Technologies, and Backup Generation"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Rising rack density: National Grid DSO reports that AI servers operate at 50–120 kW per rack, above traditional cloud and IT servers (30–85 kW per rack), with hyperscale data centres projected to shift from 40% AI servers in 2023 to 65% by 2030 (National Grid DSO Study).",
                                                          "Water vs. liquid cooling: Cooling methods involve a direct trade-off between water use and electricity consumption (National Grid DSO Study). Traditional indirect evaporative cooling uses 0.8–2.1 litres/kWh and direct evaporative cooling uses 0.02–0.7 litres/kWh (HoC Briefing CBP 10315, s.5). Air and free cooling reduce water reliance but consume more electricity or depend on cooler ambient air, whereas liquid cooling (direct-to-chip or immersion) uses water or dielectric fluids in closed loops to handle high-density GPU heat, reducing evaporative water draw and enabling higher-grade heat recovery (Savills; National Grid DSO Study).",
                                                          "Diesel and HVO backup: Data centres require uninterrupted power supply (UPS) and on-site standby generators—typically diesel, though Hydrotreated Vegetable Oil (HVO) is increasingly used as a lower-CO2 alternative (AoS Report, s.5.3.7; National Grid DSO Study). Even when used only for testing and outages, diesel generators are point sources of nitrogen oxides (NOx) and fine particulate matter, creating acute air quality and noise risks (AoS Report, Baseline Table, s.5.3.7)."
                                                      ]
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "4.4 Emerging Safety and BESS Risks in AI Infrastructure (UL Solutions)"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "UL Solutions highlights that high-density AI infrastructure introduces interdependent electrical, thermal, fire, and cyber-physical risks that traditional standards were not designed to address (UL Emerging Risks, pp. 1–2):"
                                        },
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Thermal–electrical feedback and dynamic loads: Rapidly fluctuating GPU loads cause transient voltage instability and harmonic distortion; if cooling degrades, rising temperatures increase electrical resistance, generating additional heat in a self-reinforcing cycle (UL Emerging Risks).",
                                                          "Higher-voltage DC and fault propagation: Emerging 800 V DC and higher-voltage distribution architectures behave differently from AC systems during arc-flash or short-circuit events, creating unresolved risks of fault propagation across tightly packed racks (UL Emerging Risks).",
                                                          "Dielectric fluid and detection challenges: Immersion-cooling dielectric fluids can undergo chemical or flammability changes over prolonged exposure to electronics, while altered airflow in liquid-cooled halls can impede traditional aspirating smoke detection (UL Emerging Risks).",
                                                          "BESS thermal runaway: Where rack-level or room-level Battery Energy Storage Systems (BESS) are integrated into dense facilities, systems tested under UL 9540 and UL 9540A (for thermal runaway fire propagation) must be evaluated alongside upstream/downstream electrical protection, ventilation, and emergency response to prevent cascading failures (UL Emerging Risks).",
                                                          "Cyber-physical risks: Heavy reliance on interconnected Data Centre Infrastructure Management (DCIM) and building management systems creates cyber-physical vulnerabilities where digital compromises can affect physical power and cooling safety (UL Emerging Risks)."
                                                      ]
                                        },
                                        {
                                            "type":  "subheading",
                                            "text":  "4.5 Rural Waste-Heat Limits"
                                        },
                                        {
                                            "type":  "paragraph",
                                            "text":  "The Data Centre Covenant encourages developers to capture waste heat for nearby homes, schools, hospitals, or businesses \"wherever practical\" (Draft NPS-DC, para. 59). Savills notes that air-cooled output temperatures (15–35°C) require heat pumps to lift heat to 70–80°C for space heating, whereas liquid-to-liquid systems yield higher temperatures (30–60°C), improving recovery economics (Savills). However, successful UK schemes—such as the Green Heat Network Fund project in Old Park Royal (supplying \u003e10,000 homes and 250,000 m2 of commercial space) and City of London zoning—rely on dense urban heat demand and co-located heat network pipework (National Grid DSO Study; Savills). Specific technical or economic feasibility thresholds for exporting waste heat in sparse rural locations are [Not in sources], though Savills notes delivery depends on local network build-out and offtake agreements."
                                        }
                                    ]
                     },
                     {
                         "heading":  "5. Social \u0026 Rural Impact",
                         "blocks":  [
                                        {
                                            "type":  "bullets",
                                            "items":  [
                                                          "Spatial equity: In West London, grid saturation from data centres has delayed affordable housing in boroughs where 50% of the population is BAME and poverty rates (24–30%) exceed the UK average (22%), disproportionately affecting protected groups (GLA West London Update, Nov 2022). Conversely, in rural areas, MPs argue that communities bear the land, landscape, noise, and grid-competition costs of large-scale facilities while economic and digital benefits flow elsewhere (Hansard, 2 Dec 2026).",
                                                          "Cumulative saturation: The AoS identifies potential negative cumulative effects on greenhouse gas emissions (AoS Objective 1) and uncertain cumulative effects on biodiversity and European/Ramsar sites (Objective 3), noting that habitat fragmentation and local disturbance depend on the clustering of schemes (AoS Report, s.7.2.1, s.7.2.3). In Parliament, MPs cited acute local clustering—such as three schemes totalling 50 hectares in Hertsmere against a local need assessment of 10 hectares—and warned that splitting applications between national (NSIP) and local (TCPA) consenting routes risks obscuring cumulative impacts (Committee Minutes, Q38; Hansard, 2 Dec 2026).",
                                                          "BMV farmland and food security: England’s farmland is projected to shrink by up to 30% by 2050 for woodland, renewables, and development, while arable soils have already lost 40–60% of their organic carbon (AoS Report, Baseline Table). The AoS scores the Draft NPS-DC as having a minor negative permanent/irreversible effect on soil and land (Objective 8) and recommends replacing \"should\" with \"shall\" to protect Best and Most Versatile (BMV) agricultural land (Grades 1, 2, and 3a) and assess wider farm viability impacts (AoS Report, s.5.3.8). In the 2 December 2026 debate, MPs highlighted that proposals such as Longmarsh sit on Grade 1 and Grade 2 farmland in eastern England’s core vegetable-growing region without a mandatory brownfield-first test (Hansard, 2 Dec 2026).",
                                                          "Water stress: The Environment Agency projects a UK daily water deficit of 5 billion litres by 2050/2055 (AoS Report, Baseline Table). While data centres currently use less than 1% of non-domestic water, WaterUK estimates an average peak demand of 14 million litres per day on the hottest days when networks are already stretched (HoC Briefing CBP 10315, Summary \u0026 s.5). Currently, UK data centres are not required to report water consumption, and 2025 Water Resource Management Plans do not fully account for their future demand (AoS Report, Baseline Table; HoC Briefing CBP 10315, s.5).",
                                                          "Temporary vs. permanent jobs: Data centres are highly automated: the Commons Library notes they create relatively modest permanent employment (\"a few tens to a few hundreds\"), and MPs cited a UK average of around 55 permanent jobs per site (HoC Briefing CBP 10315, s.1.4; Hansard, 2 Dec 2026). While construction creates temporary roles, the Draft NPS-DC acknowledges that simultaneous major projects in a region can trigger local construction labour shortages (Draft NPS-DC, para. 395).",
                                                          "Consumer bill pressure: Both the Draft NPS-DC and AoS warn that rapid data centre growth risks placing upward pressure on electricity prices, and the Commons Library confirms that under current charging arrangements, large new data centres can increase electricity network costs for domestic and business consumers (AoS Report, s.5.3.8; Draft NPS-DC, para. 185; HoC Briefing CBP 10315, s.4.3). The Commons Library also cites campaigner estimates (Global Action Plan) that data centre growth could push 77,000 British households into fuel poverty (HoC Briefing CBP 10315, fn 166).",
                                                          "Social licence: Savills and TechUK both identify the \"social licence to operate\" as a decisive factor in planning risk, noting that local opposition rises when communities view data centres as opaque, resource-intensive assets with few local jobs (Savills; Committee Minutes, Q42–Q43). Committee witnesses stressed that Local Benefit Plans under the Data Centre Covenant must be enforceable and \"have teeth\" to maintain public confidence (Committee Minutes, Q37)."
                                                      ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "6. Synthesis Table: Narrative vs. Evidence vs. Policy Gaps",
                         "blocks":  [
                                        {
                                            "type":  "paragraph",
                                            "text":  "The table below contrasts the headline government and industry case for rapid data centre expansion against the empirical evidence and unresolved policy gaps identified across the 15 selected sources."
                                        },
                                        {
                                            "type":  "table",
                                            "headers":  [
                                                            "Theme",
                                                            "Government / Industry Narrative",
                                                            "Source Evidence",
                                                            "Identified Policy Gaps"
                                                        ],
                                            "rows":  [
                                                         [
                                                             "1. National Need \u0026 Siting",
                                                             "Data centres are CNI vital for growth (£55bn–£140bn AI GDP potential by 2030) and digital sovereignty; NSIP status accelerates delivery (Draft NPS-DC, paras 68–73).",
                                                             "91% of live capacity (1,637 MW) is in London; West London grid saturation is pushing speculative proposals into rural areas (Savills; GLA Update).",
                                                             "Draft NPS-DC is non-site-specific across England (para. 48) and lacks a mandatory brownfield-first test or spatial cap outside AI Growth Zones."
                                                         ],
                                                         [
                                                             "2. AI Demand Profile",
                                                             "At least 6 GW of AI-capable capacity is needed by 2030 (3x current 2 GW), justifying 100 MW+ mega-campuses (HoC Briefing, s.2.2).",
                                                             "Savills warns the UK risks overbuilding speculative training sites \"on paper\" while real demand is modular inference (5–20 MW) near cities (Savills, p. 4).",
                                                             "No policy mechanism distinguishes latency-tolerant training from infill cloud/inference or prevents speculative \"stranded\" rural assets (EY-Parthenon, p. 46)."
                                                         ],
                                                         [
                                                             "3. Grid Queue \u0026 Energy Costs",
                                                             "AIGZs and grid reforms will unlock clean power and growth; data centres must not raise consumer bills (Draft NPS-DC, para. 185; DSIT AIGZs).",
                                                             "315 projects seek 73 GW (vs. 45 GW GB peak); UK power costs 4x US levels; current rules can pass network costs to consumers (Ofgem; HoC Briefing).",
                                                             "Ofgem’s \"Curate\" commitment fees are still at consultation stage; AIGZ bill discounts still leave UK power uncompetitive vs. US/Nordics (HoC Briefing, s.4.3)."
                                                         ],
                                                         [
                                                             "4. Temporary Fossil Power",
                                                             "Behind-the-meter (BtM) generation is only a transitional measure for \"exceptionally strategic\" sites awaiting grid connection (AoS, s.5.3.1).",
                                                             "Multi-year grid delays (to 2037–2040) are driving developers to propose on-site gas turbines (HoC Briefing, fn 145; Hansard, 2 Dec 2026).",
                                                             "\"Temporary\" and \"exceptionally strategic\" remain undefined; the separate BtM governance framework is not yet published (AoS, s.5.3.1; Hansard)."
                                                         ],
                                                         [
                                                             "5. Water \u0026 Cooling",
                                                             "Modern closed-loop and air/liquid cooling minimise water use; current sector share is \u003c1% of non-domestic use (HoC Briefing, Summary).",
                                                             "UK faces a 5bn L/day water deficit by 2050/55; peak demand hits 14m L/day on hot days; EA warns AI could raise demand (AoS; HoC Briefing).",
                                                             "Water consumption reporting is not mandatory, and 2025 Water Resource Management Plans omit data centre demand (AoS; HoC Briefing, s.5)."
                                                         ],
                                                         [
                                                             "6. Land, Food \u0026 Biodiversity",
                                                             "Presumption of consent excludes the Green Belt, and 10% BNG plus EIA mitigation protect nature and BMV land (Draft NPS-DC, paras 130, 349).",
                                                             "AoS finds permanent minor negative BMV soil impacts and uncertain cumulative effects on European/Ramsar sites; Green Belt refusals overturned (AoS; NG DSO).",
                                                             "Draft NPS-DC uses \"should\" rather than \"shall\" on BMV land and omits wider farm viability tests (AoS, s.5.3.8); cumulative NSIP+TCPA tracking is weak."
                                                         ],
                                                         [
                                                             "7. Community Benefit \u0026 Jobs",
                                                             "Data centres drive high-skilled jobs, apprenticeships, waste-heat reuse, and Local Benefit Plans under the Covenant (Draft NPS-DC, para. 59).",
                                                             "Permanent jobs average ~55 per site (HoC Briefing, s.1.4; Hansard); urban heat networks work in dense cities (Old Park Royal), not proven in sparse rural areas (NG DSO).",
                                                             "The Data Centre Covenant is voluntary; Committee witnesses warned Local Benefit Plans lack statutory enforceability (\"teeth\") (Committee Minutes, Q37)."
                                                         ]
                                                     ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "7. Plain-English Glossary",
                         "blocks":  [
                                        {
                                            "type":  "ordered",
                                            "items":  [
                                                          "Critical National Infrastructure (CNI): Sectors and assets designated by the UK Government (including data centres since September 2024) as essential to national security, public safety, and economic functioning, triggering closer cyber and physical resilience oversight (Draft NPS-DC, paras 61–64; HoC Briefing CBP 10315, Summary).",
                                                          "Nationally Significant Infrastructure Project (NSIP) \u0026 Development Consent Order (DCO): A centralised planning regime under the Planning Act 2008 where major projects (such as data centres with an indicative minimum of 100 MW IT load) bypass local council decisions and are determined by the Secretary of State via a DCO (Draft NPS-DC, paras 8, 13, 24).",
                                                          "AI Growth Zones (AIGZs): Five government-designated regions (Culham, North East England, North Wales, South Wales, and Lanarkshire) targeted for 500 MW+ AI campuses, receiving accelerated grid access, specialist planning support, and proposed electricity discounts (Draft NPS-DC, para. 58; HoC Briefing CBP 10315, Summary).",
                                                          "Availability Zone (AZ): One or more physically separate data centres within a cloud region—typically 10–60 km apart and within 100 km of end users—with independent power, cooling, and networking so services keep running if one site fails (Microsoft Azure, pp. 1–2; EY-Parthenon, s.3D).",
                                                          "AI Training vs. AI Inference: Training is the compute-intensive, latency-tolerant process of building AI models (10–20% of AI energy use); inference is the day-to-day running of trained models for users (80–90% of AI energy use), which requires low latency and proximity to population centres (EY-Parthenon, s.1; National Grid DSO Study; Savills).",
                                                          "Best and Most Versatile (BMV) Land: England’s highest-quality agricultural land (Grades 1, 2, and 3a), which national policy seeks to protect from irreversible loss unless clearly justified (AoS Report, s.5.3.8; Hansard, 2 Dec 2026).",
                                                          "Power Usage Effectiveness (PUE): A standard measure of data centre energy efficiency calculated as total facility energy divided by IT equipment energy; a PUE of 1.0 represents ideal efficiency, while the 2023 global average was 1.56 (AoS Report, s.5.3.1; HoC Briefing CBP 10315, s.4.5).",
                                                          "Ofgem \"Curate\" Package: Proposed July 2026 grid-connection reforms for data centres \u003e=40 MW introducing refundable/forfeitable commitment fees (£237,500–£712,500 per MW) and binding customer/offtaker milestones to remove speculative \"powered land banking\" projects from the connection queue (Ofgem Consultation, Summary \u0026 paras 30–36)."
                                                      ]
                                        }
                                    ]
                     },
                     {
                         "heading":  "8. Full List of References",
                         "blocks":  [
                                        {
                                            "type":  "paragraph",
                                            "text":  "This briefing is grounded exclusively in the 15 selected policy, parliamentary, regulatory, and market sources listed below. Where a specific topic or metric is absent from these documents, it is marked as [Not in sources]."
                                        },
                                        {
                                            "type":  "ordered",
                                            "items":  [
                                                          "Draft National Policy Statement for Data Centres (Draft NPS-DC). Department for Business, Innovation, Science and Trade (BIST) / UK Government, consultation published 28 October 2026 (PDF).",
                                                          "Data Centres: Appraisal of Sustainability (AoS) Report. SLR Consulting for the Department for Business, Innovation, Science and Trade (BIST), October 2026 (PDF).",
                                                          "Delivering AI Growth Zones. Department for Science, Innovation and Technology (DSIT), UK Government policy paper (PDF).",
                                                          "The Data Centre Covenant. UK Government (GOV.UK), published October 2026 (Budget 2026) (Webpage).",
                                                          "Data Centres (House of Commons Library Research Briefing CBP 10315). House of Commons Library, 23 November 2026 (PDF).",
                                                          "Minutes of Evidence: National Policy Statement for Data Centres Committee (HC 867). House of Commons cross-party committee oral evidence session (Q1–Q43), 7 December 2026 (PDF).",
                                                          "Data Centres in Rural Areas (Westminster Hall Debate). House of Commons Hansard, 2 December 2026 (Text transcript).",
                                                          "Data Centre Grid Connection Reforms: Consultation Document (\"Curate\" Package). Ofgem, 29 July 2026 (PDF).",
                                                          "Data Centre Impact Study (November 2026). Regen and National Grid Electricity Distribution (National Grid DSO), November 2026 (PDF).",
                                                          "West London Electricity Constraints Update. Greater London Authority (GLA), November 2022 (PDF).",
                                                          "UK Data Centres: Building Capacity (2026). Savills Research, 2026 (PDF).",
                                                          "Hyperscale v Hyperlocal: Data Centre Asset Class Study. EY-Parthenon, February 2026 (PDF).",
                                                          "Data Centre Availability Zones. Microsoft Azure technical documentation (PDF).",
                                                          "Emerging Risks in AI Datacentres. UL Solutions (PDF).",
                                                          "The Future of Data Centres: Co-locating with Solar Energy Projects. Bluefield (Webpage)."
                                                      ]
                                        }
                                    ]
                     }
                 ]
}
  ]
};
