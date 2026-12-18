/* ==========================================================================
   Walpole Alliance For Sensible Planning — Client-Side Scripts
   Pure vanilla JavaScript. Runs 100% inside the visitor's browser.
   No data is ever sent to any external server.
   ========================================================================== */

(function () {
  "use strict";

  var data = window.WASP_DATA || {
    campaign: { name: "Walpole Alliance For Sensible Planning", email: "info@walpolewasp.org.uk" },
    projects: [],
    updates: [],
    documents: [],
    usefulLinks: [],
    submissions: [],
    briefingPacks: []
  };

  /* ------------------------------------------------------------------------
     Utility helpers
  ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isSafeExternalUrl(url) {
    if (!url || typeof url !== "string") return false;
    return /^https?:\/\//i.test(url.trim());
  }

  function renderOfficialLink(project) {
    if (isSafeExternalUrl(project.officialUrl)) {
      var label = project.officialLinkLabel || "Official Project Page";
      return (
        '<a href="' +
        escapeHtml(project.officialUrl.trim()) +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(label) +
        " &#8599;</a>"
      );
    }
    return '<span class="placeholder-tag">[INSERT OFFICIAL LINK]</span>';
  }

  function getStatusBadgeClass(project) {
    if (project.status === "Active Consultation") return "badge badge--urgent";
    if (project.status === "Examination") return "badge badge--amber";
    if (project.status === "Pre-Application") return "badge badge--primary";
    return "badge badge--neutral";
  }

  function getDeadlineBadgeHtml(project) {
    var text = escapeHtml(project.nextDeadline || "[VERIFY DATE]");
    if (project.deadlineUrgency === "urgent") {
      return '<span class="badge badge--urgent">' + text + "</span>";
    }
    if (project.deadlineUrgency === "amber") {
      return '<span class="badge badge--amber">' + text + "</span>";
    }
    return "<span>" + text + "</span>";
  }

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Toggle
  ------------------------------------------------------------------------ */
  function initNavigation() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });
  }

  /* ------------------------------------------------------------------------
     2. Homepage: Pinned Active Consultation Deadlines Strip & Latest Updates
  ------------------------------------------------------------------------ */
  function initHomepage() {
    var stripContainer = document.getElementById("deadline-strip-content");
    var stripEl = document.getElementById("deadline-strip");
    if (stripContainer && stripEl) {
      var activeProjects = data.projects.filter(function (p) {
        return p.status === "Active Consultation";
      });

      if (activeProjects.length > 0) {
        stripEl.classList.add("deadline-strip--urgent");
        var itemsHtml = activeProjects
          .map(function (p) {
            var displayTitle = p.name || "";
            var hasVerifiedRef =
              p.showRefInBanner !== false &&
              p.pinsReference &&
              p.pinsReference.indexOf("[VERIFY") === -1;
            if (hasVerifiedRef && displayTitle.indexOf(p.pinsReference) === -1) {
              if (displayTitle.slice(-1) === ")") {
                displayTitle =
                  displayTitle.slice(0, -1) + ", Ref: " + p.pinsReference + ")";
              } else {
                displayTitle = displayTitle + " (Ref: " + p.pinsReference + ")";
              }
            }

            var summaryPrefix = p.bannerSummary
              ? escapeHtml(p.bannerSummary) + " "
              : "";

            var officialLinkHtml = isSafeExternalUrl(p.officialUrl)
              ? ' &mdash; <a class="deadline-strip__link" href="' +
                escapeHtml(p.officialUrl.trim()) +
                '" target="_blank" rel="noopener noreferrer">' +
                escapeHtml(
                  p.bannerLinkLabel || p.officialLinkLabel || "Official portal"
                ) +
                " &#8599;</a>"
              : "";

            return (
              "<li><strong>" +
              escapeHtml(displayTitle) +
              ":</strong> " +
              summaryPrefix +
              '<span class="deadline-strip__date">' +
              escapeHtml(p.nextDeadline) +
              "</span>" +
              officialLinkHtml +
              "</li>"
            );
          })
          .join("");
        stripContainer.innerHTML =
          '<p class="deadline-strip__heading">' +
          '<span class="badge badge--urgent">Active Consultation</span>' +
          "<span>Upcoming Deadline(s):</span></p>" +
          '<ul class="deadline-strip__list">' +
          itemsHtml +
          "</ul>" +
          '<a class="deadline-strip__link" href="projects.html">Check all deadlines &rarr;</a>';
      } else {
        stripEl.classList.remove("deadline-strip--urgent");
        stripContainer.innerHTML =
          '<p class="deadline-strip__heading">' +
          '<span class="badge badge--amber">Monitoring Active</span>' +
          "<span>No statutory consultation deadlines currently open — check the tracker for pre-application windows.</span></p>" +
          '<a class="deadline-strip__link" href="projects.html">View Projects Tracker &rarr;</a>';
      }
    }

    var updatesGrid = document.getElementById("latest-updates-list");
    if (updatesGrid) {
      if (!data.updates || data.updates.length === 0) {
        updatesGrid.innerHTML =
          '<div class="card"><p class="text-muted">No updates posted yet. Add entries in <code>js/site-data.js</code>.</p></div>';
      } else {
        updatesGrid.innerHTML = data.updates
          .map(function (u) {
            var linkHtml = u.linkUrl
              ? '<div class="card__footer"><a href="' +
                escapeHtml(u.linkUrl) +
                '">' +
                escapeHtml(u.linkText || "Read more") +
                " &rarr;</a></div>"
              : "";
            return (
              '<article class="card">' +
              '<div class="card__meta">' +
              '<span class="badge badge--neutral">' +
              escapeHtml(u.category || "Update") +
              "</span> &middot; " +
              escapeHtml(u.date || "[VERIFY DATE]") +
              "</div>" +
              "<h3>" +
              escapeHtml(u.title) +
              "</h3>" +
              "<p>" +
              escapeHtml(u.summary) +
              "</p>" +
              linkHtml +
              "</article>"
            );
          })
          .join("");
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. Projects & Deadlines Tracker (projects.html)
  ------------------------------------------------------------------------ */
  function initProjectsPage() {
    var tableBody = document.getElementById("projects-table-body");
    var cardsContainer = document.getElementById("projects-cards-container");
    var emptyState = document.getElementById("projects-empty-state");
    var countLabel = document.getElementById("projects-result-count");
    if (!tableBody || !cardsContainer) return;

    var currentFilter = "All";
    var currentView = "table"; // "table" or "cards" on desktop

    var filterButtons = document.querySelectorAll("[data-status-filter]");
    var tableWrap = document.getElementById("projects-table-wrap");
    var viewButtons = document.querySelectorAll("[data-view-mode]");

    function renderProjects() {
      var filtered = data.projects.filter(function (p) {
        if (currentFilter === "All") return true;
        return p.status === currentFilter;
      });

      if (countLabel) {
        countLabel.textContent =
          "Showing " +
          filtered.length +
          " of " +
          data.projects.length +
          " tracked proposal" +
          (data.projects.length === 1 ? "" : "s");
      }

      if (filtered.length === 0) {
        tableBody.innerHTML = "";
        cardsContainer.innerHTML = "";
        if (emptyState) emptyState.classList.remove("is-hidden");
        return;
      }

      if (emptyState) emptyState.classList.add("is-hidden");

      function renderProjectStatusUpdate(p) {
        if (!p.statusUpdate || !p.statusUpdate.text) return "";
        return (
          '<div class="project-status-update">' +
          (p.statusUpdate.heading
            ? "<strong>" + escapeHtml(p.statusUpdate.heading) + ":</strong> "
            : "") +
          escapeHtml(p.statusUpdate.text) +
          "</div>"
        );
      }

      function renderProjectRelatedLinks(p) {
        var links = [];
        if (p.relatedLinks && p.relatedLinks.length > 0) {
          links = p.relatedLinks;
        } else if (p.briefingUrl) {
          links = [
            {
              url: p.briefingUrl,
              label: p.briefingLabel || "Explore our Briefing Pack"
            }
          ];
        }
        if (links.length === 0) return "";
        return (
          '<div class="project-briefing-links">' +
          links
            .map(function (lnk) {
              var isNewTab = lnk.newTab === true;
              var attrs = isNewTab
                ? ' target="_blank" rel="noopener noreferrer"'
                : "";
              var arrow = isNewTab ? " &#8599;" : " &rarr;";
              var modifier = isNewTab ? " project-briefing-callout--doc" : "";
              return (
                '<div class="project-briefing-callout' +
                modifier +
                '"><a href="' +
                escapeHtml(lnk.url) +
                '"' +
                attrs +
                ">" +
                escapeHtml(lnk.label) +
                arrow +
                "</a></div>"
              );
            })
            .join("") +
          "</div>"
        );
      }

      // Render Desktop Table rows
      tableBody.innerHTML = filtered
        .map(function (p) {
          var impactsHtml = (p.impacts || [])
            .map(function (item) {
              return "<li>" + escapeHtml(item) + "</li>";
            })
            .join("");

          var statusUpdateHtml = renderProjectStatusUpdate(p);
          var briefingCalloutHtml = renderProjectRelatedLinks(p);

          return (
            "<tr>" +
            "<td>" +
            '<div class="project-name">' +
            escapeHtml(p.name) +
            "</div>" +
            '<div class="small-text text-muted">Ref: ' +
            escapeHtml(p.pinsReference || "[VERIFY REF]") +
            "</div>" +
            "</td>" +
            "<td>" +
            escapeHtml(p.developer) +
            "</td>" +
            "<td>" +
            escapeHtml(p.regime) +
            "</td>" +
            "<td>" +
            '<div style="margin-bottom:0.4rem;"><span class="' +
            getStatusBadgeClass(p) +
            '">' +
            escapeHtml(p.statusDisplay || p.status) +
            "</span></div>" +
            '<div class="small-text">' +
            escapeHtml(p.stage) +
            "</div>" +
            "</td>" +
            "<td>" +
            getDeadlineBadgeHtml(p) +
            "</td>" +
            "<td>" +
            statusUpdateHtml +
            '<ul class="impact-list">' +
            impactsHtml +
            "</ul>" +
            briefingCalloutHtml +
            "</td>" +
            "<td>" +
            renderOfficialLink(p) +
            "</td>" +
            "</tr>"
          );
        })
        .join("");

      // Render Card View
      cardsContainer.innerHTML = filtered
        .map(function (p) {
          var impactsHtml = (p.impacts || [])
            .map(function (item) {
              return "<li>" + escapeHtml(item) + "</li>";
            })
            .join("");

          var statusUpdateHtml = renderProjectStatusUpdate(p);
          var briefingCalloutHtml = renderProjectRelatedLinks(p);

          return (
            '<article class="card">' +
            '<div class="project-card__header">' +
            '<h2 style="font-size:1.15rem;margin-bottom:0;">' +
            escapeHtml(p.name) +
            "</h2>" +
            '<span class="' +
            getStatusBadgeClass(p) +
            '">' +
            escapeHtml(p.statusDisplay || p.status) +
            "</span>" +
            "</div>" +
            '<dl class="project-meta-grid">' +
            "<div><dt>Developer</dt><dd>" +
            escapeHtml(p.developer) +
            "</dd></div>" +
            "<div><dt>Planning Regime</dt><dd>" +
            escapeHtml(p.regime) +
            "</dd></div>" +
            "<div><dt>Current Stage</dt><dd>" +
            escapeHtml(p.stage) +
            "</dd></div>" +
            "<div><dt>Next Deadline</dt><dd>" +
            getDeadlineBadgeHtml(p) +
            "</dd></div>" +
            "<div><dt>Reference</dt><dd>" +
            escapeHtml(p.pinsReference || "[VERIFY REF]") +
            "</dd></div>" +
            "<div><dt>Official Link</dt><dd>" +
            renderOfficialLink(p) +
            "</dd></div>" +
            "</dl>" +
            statusUpdateHtml +
            '<h3 style="font-size:0.95rem;">Key Local Impacts</h3>' +
            '<ul class="impact-list">' +
            impactsHtml +
            "</ul>" +
            briefingCalloutHtml +
            "</article>"
          );
        })
        .join("");
    }

    function applyDesktopView() {
      if (!tableWrap) return;
      if (currentView === "table") {
        tableWrap.classList.remove("is-hidden");
        cardsContainer.classList.add("is-hidden");
      } else {
        tableWrap.classList.add("is-hidden");
        cardsContainer.classList.remove("is-hidden");
      }
    }

    // Update counts on filter pills
    filterButtons.forEach(function (btn) {
      var status = btn.getAttribute("data-status-filter");
      var count =
        status === "All"
          ? data.projects.length
          : data.projects.filter(function (p) {
              return p.status === status;
            }).length;
      var countSpan = btn.querySelector(".filter-count");
      if (countSpan) countSpan.textContent = "(" + count + ")";

      btn.addEventListener("click", function () {
        currentFilter = status;
        filterButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderProjects();
      });
    });

    viewButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentView = btn.getAttribute("data-view-mode");
        viewButtons.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        applyDesktopView();
      });
    });

    applyDesktopView();
    renderProjects();
  }

  /* ------------------------------------------------------------------------
     4. How to Object Tabs (how-to-object.html)
  ------------------------------------------------------------------------ */
  function initObjectTabs() {
    var tabButtons = document.querySelectorAll('[role="tab"]');
    if (!tabButtons.length) return;

    function activateTab(selectedBtn) {
      tabButtons.forEach(function (btn) {
        var isSelected = btn === selectedBtn;
        btn.setAttribute("aria-selected", String(isSelected));
        btn.setAttribute("tabindex", isSelected ? "0" : "-1");
        var panelId = btn.getAttribute("aria-controls");
        var panel = document.getElementById(panelId);
        if (panel) {
          panel.classList.toggle("is-hidden", !isSelected);
        }
      });
    }

    tabButtons.forEach(function (btn, index) {
      btn.addEventListener("click", function () {
        activateTab(btn);
      });

      btn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          var dir = e.key === "ArrowRight" ? 1 : -1;
          var nextIndex = (index + dir + tabButtons.length) % tabButtons.length;
          tabButtons[nextIndex].focus();
          activateTab(tabButtons[nextIndex]);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Interactive Objection Outline Builder (objection-builder.html)
        100% browser-side. Zero network transmission.
  ------------------------------------------------------------------------ */
  var PLANNING_GROUNDS = [
    {
      id: "farmland",
      title: "Loss of Grade 1 Best & Most Versatile (BMV) arable farmland",
      shortDesc: "Permanent or long-term loss of nationally scarce Fenland food-producing land.",
      paragraph:
        "Loss of Grade 1 Best & Most Versatile (BMV) Arable Farmland:\n" +
        "The Walpole parishes sit on some of the highest-quality Grade 1 agricultural land in England. National planning policy directs developers to protect the Best and Most Versatile farmland and prioritise poorer-quality or brownfield sites. Converting productive Fenland soils to substations, converter stations, cable corridors, or energy generation compounds risks permanent damage to soil structure, agricultural drainage, and UK food security. [PERSONALISE: Add any direct knowledge of local crops, soil quality, or farm holdings affected.]"
    },
    {
      id: "flooding",
      title: "Flood Zone 3 / Fenland drainage risk",
      shortDesc: "Impermeable hardstanding, culvert works, and strain on Internal Drainage Board systems.",
      paragraph:
        "Flood Zone 3 & Fenland Drainage Risk:\n" +
        "The Walpole area lies within low-lying Flood Zone 3 Fenland that depends on finely balanced Internal Drainage Board (IDB) dykes, pumping stations, and permeable soils. Extensive impermeable concrete bases, haul roads, and construction compounds increase surface-water run-off and flood risk to surrounding homes and farmland, while heavy trenching risks disrupting historic land drainage. [PERSONALISE: Mention any local dykes, roadside ditches, or flooding events you have witnessed near your lane or property.]"
    },
    {
      id: "traffic",
      title: "Cumulative HGV construction traffic on narrow rural lanes",
      shortDesc: "Overlapping abnormal loads and HGV movements on unclassified Fenland roads.",
      paragraph:
        "Cumulative HGV Construction Traffic & Highway Safety:\n" +
        "Local lanes across Walpole St Andrew, Walpole St Peter, Walpole Cross Keys, Walpole Highway, Walton Highway, West Walton, and Walsoken are narrow, bordered by deep drainage dykes, and frequently used by agricultural machinery, school buses, cyclists, and pedestrians without pavements. Multiple overlapping energy projects using the same rural road network for HGVs and abnormal indivisible loads pose severe highway safety, verge collapse, and congestion risks. [PERSONALISE: Name the specific roads, junctions, or daily journeys you use.]"
    },
    {
      id: "landscape",
      title: "Landscape, visual & heritage asset impact",
      shortDesc: "Industrial scale in flat open Fenland views and harm to historic churches and settlements.",
      paragraph:
        "Landscape, Visual & Heritage Asset Impact:\n" +
        "The flat, open character of the West Norfolk Fens means tall pylons, 400kV substation gantries, and large converter-station buildings are visible for miles across the landscape. The cumulative industrialisation around Walpole would dominate rural views and harm the setting of nearby heritage assets, including historic Fenland churches and listed buildings. [PERSONALISE: Describe the specific views, footpaths, or historic buildings affected from your village or home.]"
    },
    {
      id: "amenity",
      title: "Residential amenity, noise & health",
      shortDesc: "Operational hum, lighting, and multi-year construction disruption for nearby residents.",
      paragraph:
        "Residential Amenity, Noise, Lighting & Wellbeing:\n" +
        "Residents face years of overlapping construction noise, vibration, dust, and security lighting, followed by permanent operational impacts such as low-frequency transformer or converter hum and visual intrusion close to homes. Any assessment must consider the combined effect of all converging proposals rather than viewing each scheme in isolation. [PERSONALISE: Note how close your home is and how noise, lighting, or construction hours would affect your household.]"
    },
    {
      id: "alternatives",
      title: "Lack of coordinated offshore / brownfield alternatives",
      shortDesc: "Failure to coordinate offshore grid links and avoid concentrating everything on one rural hub.",
      paragraph:
        "Inadequate Consideration of Coordinated Offshore & Brownfield Alternatives:\n" +
        "Concentrating multiple national grid connections and energy schemes onto a single rural Fenland substation hub imposes an unfair cumulative burden on the Walpole communities. Before sacrificing Grade 1 farmland and rural settlements, developers and government bodies must rigorously evaluate coordinated offshore transmission networks and brownfield industrial connection points closer to major demand centres. [PERSONALISE: State clearly what alternative approach or independent cumulative assessment you want examined.]"
    }
  ];

  function initObjectionBuilder() {
    var projectsListEl = document.getElementById("builder-projects-list");
    var groundsListEl = document.getElementById("builder-grounds-list");
    var outputEl = document.getElementById("builder-output");
    if (!projectsListEl || !groundsListEl || !outputEl) return;

    var villageEl = document.getElementById("prompt-village");
    var propertyEl = document.getElementById("prompt-property");
    var localEl = document.getElementById("prompt-local");
    var askEl = document.getElementById("prompt-ask");
    var generateBtn = document.getElementById("btn-generate-outline");
    var copyBtn = document.getElementById("btn-copy-outline");
    var printBtn = document.getElementById("btn-print-outline");
    var resetBtn = document.getElementById("btn-reset-builder");
    var feedbackEl = document.getElementById("copy-feedback");
    var printBodyEl = document.getElementById("print-document-body");

    // Populate Step 1 projects from WASP_DATA (excluding withdrawn schemes)
    var eligibleProjects = data.projects.filter(function (p) {
      return p.includeInBuilder !== false;
    });

    projectsListEl.innerHTML =
      eligibleProjects
        .map(function (p) {
          return (
            '<label class="checkbox-card">' +
            '<input type="checkbox" name="builder-project" value="' +
            escapeHtml(p.name) +
            '">' +
            "<span>" +
            '<span class="checkbox-card__title">' +
            escapeHtml(p.name) +
            "</span>" +
            '<span class="checkbox-card__desc">' +
            escapeHtml(p.regime) +
            " &middot; " +
            escapeHtml(p.statusDisplay || p.status) +
            "</span>" +
            "</span>" +
            "</label>"
          );
        })
        .join("") +
      '<label class="checkbox-card">' +
      '<input type="checkbox" name="builder-project" value="Cumulative impact of multiple energy proposals converging on Walpole">' +
      "<span>" +
      '<span class="checkbox-card__title">Cumulative impact of converging Walpole energy proposals</span>' +
      '<span class="checkbox-card__desc">Select if commenting on the combined effect of multiple schemes in the Walpole area.</span>' +
      "</span>" +
      "</label>";

    // Populate Step 2 material planning grounds
    groundsListEl.innerHTML = PLANNING_GROUNDS.map(function (g) {
      return (
        '<label class="checkbox-card">' +
        '<input type="checkbox" name="builder-ground" value="' +
        escapeHtml(g.id) +
        '">' +
        "<span>" +
        '<span class="checkbox-card__title">' +
        escapeHtml(g.title) +
        "</span>" +
        '<span class="checkbox-card__desc">' +
        escapeHtml(g.shortDesc) +
        "</span>" +
        "</span>" +
        "</label>"
      );
    }).join("");

    function buildOutlineText() {
      var selectedProjects = Array.prototype.slice
        .call(document.querySelectorAll('input[name="builder-project"]:checked'))
        .map(function (cb) {
          return cb.value;
        });

      var selectedGroundIds = Array.prototype.slice
        .call(document.querySelectorAll('input[name="builder-ground"]:checked'))
        .map(function (cb) {
          return cb.value;
        });

      var village = villageEl ? villageEl.value.trim() : "";
      var propertyNotes = propertyEl ? propertyEl.value.trim() : "";
      var localNotes = localEl ? localEl.value.trim() : "";
      var askNotes = askEl ? askEl.value.trim() : "";

      var lines = [];
      lines.push("DRAFT REPRESENTATION / CONSULTATION RESPONSE OUTLINE");
      lines.push("====================================================");
      lines.push("Note: Please review and rewrite every section in your own words before submitting.");
      lines.push("");
      lines.push("Date: [INSERT DATE]");
      lines.push("From: [INSERT YOUR NAME & FULL POSTAL ADDRESS]");
      if (village) {
        lines.push("Parish / Village: " + village);
      } else {
        lines.push("Parish / Village: [INSERT YOUR VILLAGE / PARISH]");
      }
      lines.push("Official Case Reference: [VERIFY & INSERT OFFICIAL PINS OR COUNCIL REF]");
      lines.push("");

      lines.push("1. PROPOSAL(S) COMMENTED ON");
      lines.push("---------------------------");
      if (selectedProjects.length > 0) {
        selectedProjects.forEach(function (name) {
          lines.push("- " + name);
        });
      } else {
        lines.push("- [Select one or more proposals in Step 1 above, or type the project name here]");
      }
      lines.push("");

      lines.push("2. MY LOCAL CONNECTION & SPECIFIC IMPACTS");
      lines.push("-----------------------------------------");
      if (village) {
        lines.push("I live / work in " + village + " and am writing to record my material planning concerns regarding the proposal(s) listed above.");
      } else {
        lines.push("I am a local resident / stakeholder in the Walpole area of West Norfolk and am writing to record my material planning concerns regarding the proposal(s) listed above.");
      }
      if (propertyNotes) {
        lines.push("");
        lines.push("Direct impact on my property, road, or daily travel:");
        lines.push(propertyNotes);
      } else {
        lines.push("");
        lines.push("[In your own words, explain how far you live from the site, which roads you use daily, and how the proposal directly affects your home or household.]");
      }
      if (localNotes) {
        lines.push("");
        lines.push("Specific local business, farming, heritage, or environmental knowledge:");
        lines.push(localNotes);
      }
      lines.push("");

      lines.push("3. MATERIAL PLANNING GROUNDS FOR OBJECTION");
      lines.push("------------------------------------------");
      if (selectedGroundIds.length > 0) {
        selectedGroundIds.forEach(function (id, idx) {
          var ground = PLANNING_GROUNDS.find(function (g) {
            return g.id === id;
          });
          if (ground) {
            lines.push((idx + 1) + ") " + ground.paragraph);
            lines.push("");
          }
        });
      } else {
        lines.push("[Tick one or more material planning grounds in Step 2 above to add structured prompts here.]");
        lines.push("");
      }

      lines.push("4. REQUESTED ACTION / CONCLUSION");
      lines.push("--------------------------------");
      if (askNotes) {
        lines.push(askNotes);
      } else {
        lines.push(
          "For the reasons outlined above, I object to the current proposal(s) and request that the cumulative impacts on the Walpole parishes be fully assessed alongside coordinated offshore and brownfield alternatives before any consent is considered."
        );
      }
      lines.push("");
      lines.push("Yours faithfully,");
      lines.push("[YOUR NAME]");

      var text = lines.join("\n");
      outputEl.value = text;
      if (printBodyEl) {
        printBodyEl.textContent = text;
      }
      if (feedbackEl) {
        feedbackEl.textContent = "";
      }
    }

    // Live-update outline when checkboxes change or when Generate button is clicked
    projectsListEl.addEventListener("change", buildOutlineText);
    groundsListEl.addEventListener("change", buildOutlineText);
    if (villageEl) villageEl.addEventListener("change", buildOutlineText);
    if (propertyEl) propertyEl.addEventListener("input", buildOutlineText);
    if (localEl) localEl.addEventListener("input", buildOutlineText);
    if (askEl) askEl.addEventListener("input", buildOutlineText);

    if (generateBtn) {
      generateBtn.addEventListener("click", function () {
        buildOutlineText();
        if (feedbackEl) {
          feedbackEl.textContent = "Outline updated. Please review and personalise each paragraph below.";
        }
        outputEl.focus();
      });
    }

    // Keep print container synced if user edits the textarea manually
    outputEl.addEventListener("input", function () {
      if (printBodyEl) {
        printBodyEl.textContent = outputEl.value;
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = outputEl.value;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(text)
            .then(function () {
              if (feedbackEl) {
                feedbackEl.textContent = "Outline copied to your clipboard. Paste it into your document or consultation form and personalise before sending.";
              }
            })
            .catch(function () {
              outputEl.select();
              document.execCommand("copy");
              if (feedbackEl) {
                feedbackEl.textContent = "Outline copied to your clipboard.";
              }
            });
        } else {
          outputEl.select();
          document.execCommand("copy");
          if (feedbackEl) {
            feedbackEl.textContent = "Outline copied to your clipboard.";
          }
        }
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", function () {
        if (printBodyEl) {
          printBodyEl.textContent = outputEl.value;
        }
        window.print();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        document.querySelectorAll('input[name="builder-project"], input[name="builder-ground"]').forEach(function (cb) {
          cb.checked = false;
        });
        if (villageEl) villageEl.value = "";
        if (propertyEl) propertyEl.value = "";
        if (localEl) localEl.value = "";
        if (askEl) askEl.value = "";
        buildOutlineText();
        if (feedbackEl) {
          feedbackEl.textContent = "Form cleared.";
        }
      });
    }

    // Initial outline template on page load
    buildOutlineText();
  }

  /* ------------------------------------------------------------------------
     6. Evidence & Document Library (evidence.html)
  ------------------------------------------------------------------------ */
  function initEvidencePage() {
    var listEl = document.getElementById("evidence-list");
    var searchInput = document.getElementById("evidence-search");
    var countEl = document.getElementById("evidence-count");
    var emptyEl = document.getElementById("evidence-empty");
    if (!listEl) return;

    var currentCategory = "All";
    var searchQuery = "";
    var categoryButtons = document.querySelectorAll("[data-doc-category]");

    function renderDocuments() {
      var query = searchQuery.toLowerCase().trim();
      var filtered = (data.documents || []).filter(function (doc) {
        var matchesCat = currentCategory === "All" || doc.category === currentCategory;
        if (!matchesCat) return false;
        if (!query) return true;
        var haystack = [doc.title, doc.category, doc.author, doc.project, doc.summary, doc.date]
          .join(" ")
          .toLowerCase();
        return haystack.indexOf(query) !== -1;
      });

      if (countEl) {
        countEl.textContent =
          "Showing " +
          filtered.length +
          " of " +
          data.documents.length +
          " document" +
          (data.documents.length === 1 ? "" : "s");
      }

      if (filtered.length === 0) {
        listEl.innerHTML = "";
        if (emptyEl) emptyEl.classList.remove("is-hidden");
        return;
      }

      if (emptyEl) emptyEl.classList.add("is-hidden");

      listEl.innerHTML = filtered
        .map(function (doc) {
          var actionHtml;
          if (doc.filePath && doc.filePath.trim() !== "") {
            actionHtml =
              '<a class="btn btn--primary btn--small" href="' +
              escapeHtml(doc.filePath.trim()) +
              '" download>' +
              "Download PDF" +
              "</a>" +
              '<a class="small-text" href="' +
              escapeHtml(doc.filePath.trim()) +
              '" target="_blank" rel="noopener noreferrer">Open in browser &#8599;</a>' +
              '<span class="small-text text-muted">' +
              escapeHtml(doc.fileSize || "PDF") +
              "</span>";
          } else {
            actionHtml =
              '<span class="badge badge--amber">PDF Pending Upload</span>' +
              '<span class="small-text text-muted">Add file to /documents</span>';
          }

          return (
            '<article class="evidence-item">' +
            '<div class="evidence-item__body">' +
            '<div class="evidence-item__tags">' +
            '<span class="badge badge--primary">' +
            escapeHtml(doc.category) +
            "</span>" +
            '<span class="small-text text-muted">' +
            escapeHtml(doc.date || "[VERIFY DATE]") +
            "</span>" +
            "</div>" +
            "<h3>" +
            escapeHtml(doc.title) +
            "</h3>" +
            '<p class="small-text text-muted" style="margin-bottom:0.5rem;"><strong>Source:</strong> ' +
            escapeHtml(doc.author || "[VERIFY SOURCE]") +
            " &middot; <strong>Related Scheme:</strong> " +
            escapeHtml(doc.project || "General") +
            "</p>" +
            '<p style="margin-bottom:0;">' +
            escapeHtml(doc.summary) +
            "</p>" +
            "</div>" +
            '<div class="evidence-item__action">' +
            actionHtml +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    categoryButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentCategory = btn.getAttribute("data-doc-category");
        categoryButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderDocuments();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        searchQuery = e.target.value || "";
        renderDocuments();
      });
    }

    renderDocuments();
  }

  /* ------------------------------------------------------------------------
     7. Useful Links Section (index.html & evidence.html)
  ------------------------------------------------------------------------ */
  function initUsefulLinks() {
    var containers = document.querySelectorAll("[data-useful-links-grid]");
    if (!containers.length || !data.usefulLinks || data.usefulLinks.length === 0) {
      return;
    }

    var cardsHtml = data.usefulLinks
      .map(function (group) {
        var itemsHtml = (group.items || [])
          .map(function (item) {
            var titleHtml = isSafeExternalUrl(item.url)
              ? '<a class="useful-links-list__title" href="' +
                escapeHtml(item.url.trim()) +
                '" target="_blank" rel="noopener noreferrer">' +
                escapeHtml(item.title) +
                " &#8599;</a>"
              : '<span class="useful-links-list__title">' +
                escapeHtml(item.title) +
                "</span>";
            var descHtml = item.description
              ? '<span class="useful-links-list__desc">' +
                escapeHtml(item.description) +
                "</span>"
              : "";
            return "<li>" + titleHtml + descHtml + "</li>";
          })
          .join("");

        var eyebrowHtml = group.eyebrow
          ? '<span class="eyebrow">' + escapeHtml(group.eyebrow) + "</span>"
          : "";

        return (
          '<article class="card card--action">' +
          eyebrowHtml +
          "<h3>" +
          escapeHtml(group.heading) +
          "</h3>" +
          '<ul class="useful-links-list">' +
          itemsHtml +
          "</ul>" +
          "</article>"
        );
      })
      .join("");

    containers.forEach(function (container) {
      container.innerHTML = cardsHtml;
    });
  }

  /* ------------------------------------------------------------------------
     8. WASP Official Submissions Page (submissions.html)
  ------------------------------------------------------------------------ */
  function initSubmissionsPage() {
    var listEl = document.getElementById("submissions-list");
    if (!listEl) return;

    var countEl = document.getElementById("submissions-count");
    var printDocEl = document.getElementById("submission-print-document");
    var submissions = data.submissions || [];

    if (countEl) {
      countEl.textContent =
        "Showing " +
        submissions.length +
        " official submission" +
        (submissions.length === 1 ? "" : "s");
    }

    if (submissions.length === 0) {
      listEl.innerHTML =
        '<div class="card"><p class="text-muted" style="margin-bottom:0;">No official submissions have been published yet. Add entries under <code>submissions</code> in <code>js/site-data.js</code>.</p></div>';
      return;
    }

    function formatSubmissionListItem(text) {
      var str = String(text || "");
      var colonIdx = str.indexOf(":");
      if (colonIdx > 0 && colonIdx <= 75) {
        var prefix = str.slice(0, colonIdx);
        if (prefix.indexOf("http") === -1 && prefix.indexOf(".") === -1) {
          return (
            "<strong>" +
            escapeHtml(prefix) +
            ":</strong>" +
            escapeHtml(str.slice(colonIdx + 1))
          );
        }
      }
      return escapeHtml(str);
    }

    function renderSubmissionBlocksHtml(blocks) {
      return (blocks || [])
        .map(function (block) {
          if (block.type === "prompt") {
            return (
              '<p class="submission-prompt">' +
              escapeHtml(block.text) +
              "</p>"
            );
          }
          if (block.type === "subheading") {
            return (
              '<h4 class="briefing-subheading">' +
              escapeHtml(block.text) +
              "</h4>"
            );
          }
          if (block.type === "paragraph") {
            return "<p>" + escapeHtml(block.text) + "</p>";
          }
          if (block.type === "bullets") {
            var items = (block.items || [])
              .map(function (item) {
                return "<li>" + formatSubmissionListItem(item) + "</li>";
              })
              .join("");
            return '<ul class="briefing-list">' + items + "</ul>";
          }
          if (block.type === "ordered") {
            var oItems = (block.items || [])
              .map(function (item) {
                return "<li>" + escapeHtml(item) + "</li>";
              })
              .join("");
            return '<ol class="briefing-list">' + oItems + "</ol>";
          }
          if (block.type === "callout") {
            var cParas = (block.paragraphs || [])
              .map(function (p) {
                return "<p>" + escapeHtml(p) + "</p>";
              })
              .join("");
            return (
              '<div class="submission-callout">' +
              (block.heading
                ? "<h4>" + escapeHtml(block.heading) + "</h4>"
                : "") +
              cParas +
              "</div>"
            );
          }
          if (block.type === "table") {
            var headCells = (block.headers || [])
              .map(function (h) {
                return '<th scope="col">' + escapeHtml(h) + "</th>";
              })
              .join("");
            var bodyRows = (block.rows || [])
              .map(function (row) {
                var cells = (row || [])
                  .map(function (c, cIdx) {
                    if (cIdx === 0) {
                      return "<td><strong>" + escapeHtml(c) + "</strong></td>";
                    }
                    return "<td>" + escapeHtml(c) + "</td>";
                  })
                  .join("");
                return "<tr>" + cells + "</tr>";
              })
              .join("");
            return (
              '<div class="table-wrap briefing-table-wrap">' +
              '<table class="data-table briefing-table">' +
              "<thead><tr>" +
              headCells +
              "</tr></thead>" +
              "<tbody>" +
              bodyRows +
              "</tbody>" +
              "</table></div>"
            );
          }
          return "";
        })
        .join("");
    }

    function renderSubmissionSectionsHtml(sub) {
      var introHtml = "";
      if (sub.introParagraphs && sub.introParagraphs.length > 0) {
        introHtml =
          '<div class="submission-intro">' +
          sub.introParagraphs
            .map(function (para) {
              return "<p>" + escapeHtml(para) + "</p>";
            })
            .join("") +
          "</div>";
      }

      var sectionsHtml = (sub.sections || [])
        .map(function (sec) {
          var innerHtml = "";
          if (sec.blocks && sec.blocks.length > 0) {
            innerHtml = renderSubmissionBlocksHtml(sec.blocks);
          } else {
            innerHtml = (sec.paragraphs || [])
              .map(function (para) {
                return "<p>" + escapeHtml(para) + "</p>";
              })
              .join("");
          }
          return (
            '<div class="submission-section">' +
            "<h3>" +
            escapeHtml(sec.heading) +
            "</h3>" +
            innerHtml +
            "</div>"
          );
        })
        .join("");

      var closingHtml = "";
      if (sub.closing) {
        var closingParas = (sub.closing.paragraphs || [])
          .map(function (para) {
            return "<p>" + escapeHtml(para) + "</p>";
          })
          .join("");
        var signOffHtml =
          sub.closing.signOff && sub.closing.signOff.length > 0
            ? '<p class="submission-signoff">' +
              sub.closing.signOff.map(escapeHtml).join("<br>") +
              "</p>"
            : "";
        closingHtml =
          '<div class="submission-closing">' +
          (sub.closing.heading
            ? "<h3>" + escapeHtml(sub.closing.heading) + "</h3>"
            : "") +
          closingParas +
          signOffHtml +
          "</div>";
      }

      var declarationHtml = "";
      if (sub.declaration && sub.declaration.heading) {
        var declParas = (sub.declaration.paragraphs || [])
          .map(function (para) {
            return "<p>" + escapeHtml(para) + "</p>";
          })
          .join("");
        declarationHtml =
          '<div class="submission-declaration">' +
          "<h3>" +
          escapeHtml(sub.declaration.heading) +
          "</h3>" +
          declParas +
          "</div>";
      }

      return introHtml + sectionsHtml + closingHtml + declarationHtml;
    }

    function populatePrintDocument(sub) {
      if (!printDocEl) return;
      var headerRefPart = sub.projectReference
        ? " &middot; Ref: " + escapeHtml(sub.projectReference)
        : "";
      var metaRefRow = sub.authorityProcess
        ? "<br><strong>Authority / Process:</strong> " +
          escapeHtml(sub.authorityProcess)
        : "";
      var metaProjectRow = sub.projectReference
        ? "<br><strong>Project:</strong> " +
          escapeHtml(sub.projectName || sub.title) +
          " (" +
          escapeHtml(sub.projectReference) +
          ")"
        : "";

      printDocEl.innerHTML =
        '<div class="print-document__header">' +
        "<strong>" +
        escapeHtml(sub.submittedBy || data.campaign.name) +
        "</strong> &middot; " +
        escapeHtml(sub.submissionType || "Official Submission") +
        headerRefPart +
        " &middot; " +
        escapeHtml(sub.date || "") +
        "</div>" +
        '<div class="print-submission-body">' +
        "<h1>" +
        escapeHtml(sub.title) +
        "</h1>" +
        '<p class="print-submission-meta"><strong>Submitted by:</strong> ' +
        escapeHtml(sub.submittedBy || data.campaign.name) +
        metaRefRow +
        metaProjectRow +
        "<br><strong>Submission Type:</strong> " +
        escapeHtml(sub.submissionType || "") +
        "<br><strong>Date:</strong> " +
        escapeHtml(sub.date || "") +
        "</p>" +
        renderSubmissionSectionsHtml(sub) +
        "</div>";
    }

    listEl.innerHTML = submissions
      .map(function (sub, idx) {
        var bodyId = "submission-body-" + idx;
        var readLabel = sub.readButtonLabel || "Read Full Submission";
        var hideLabel = sub.hideButtonLabel || "Hide Full Submission";
        var submitterBadgeClass =
          sub.badgeVariant === "amber" ? "badge badge--amber" : "badge badge--primary";
        var submitterBadgeText =
          sub.submittedByBadge ||
          "Submitted by: " + (sub.submittedBy || data.campaign.name);
        var cardModifier =
          sub.badgeVariant === "amber" ? " submission-card--parish" : "";
        var hasRichBlocks = (sub.sections || []).some(function (s) {
          return s.blocks && s.blocks.length > 0;
        });
        var bodyClass = hasRichBlocks
          ? "submission-body briefing-body is-hidden"
          : "submission-body is-hidden";

        var refBadgeHtml = sub.projectReference
          ? '<span class="badge badge--neutral">Ref: ' +
            escapeHtml(sub.projectReference) +
            "</span>"
          : "";

        var authorityOrRefMetaHtml = "";
        if (sub.authorityProcess) {
          authorityOrRefMetaHtml +=
            "<div><dt>Authority / Process</dt><dd>" +
            escapeHtml(sub.authorityProcess) +
            "</dd></div>";
        }
        if (sub.projectReference) {
          authorityOrRefMetaHtml +=
            "<div><dt>Project Reference</dt><dd>" +
            escapeHtml(sub.projectReference) +
            "</dd></div>";
        }

        var portalLinkHtml = isSafeExternalUrl(sub.officialUrl)
          ? '<div><dt>Official Portal</dt><dd><a href="' +
            escapeHtml(sub.officialUrl.trim()) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(sub.officialLinkLabel || "Official Project Page") +
            " &#8599;</a></dd></div>"
          : "";

        var downloadPdfBtnHtml =
          sub.pdfUrl && sub.pdfUrl.trim() !== ""
            ? '<a class="btn btn--secondary" href="' +
              escapeHtml(sub.pdfUrl.trim()) +
              '" download>' +
              escapeHtml(sub.pdfLabel || "Download Original PDF") +
              "</a>"
            : "";

        var downloadPdfSmallBtnHtml =
          sub.pdfUrl && sub.pdfUrl.trim() !== ""
            ? '<a class="btn btn--secondary btn--small" href="' +
              escapeHtml(sub.pdfUrl.trim()) +
              '" download>' +
              escapeHtml(sub.pdfLabel || "Download Original PDF") +
              "</a>"
            : "";

        var docSubheaderHtml = sub.documentSubheader
          ? "<p><strong>" + escapeHtml(sub.documentSubheader) + "</strong></p>"
          : "";

        var docHeaderMetaLine =
          "<p><strong>Submitted by:</strong> " +
          escapeHtml(sub.submittedBy || data.campaign.name) +
          (sub.projectReference
            ? " &middot; <strong>Project:</strong> " +
              escapeHtml(sub.projectName || sub.title) +
              " (" +
              escapeHtml(sub.projectReference) +
              ")"
            : sub.authorityProcess
              ? " &middot; <strong>Authority / Process:</strong> " +
                escapeHtml(sub.authorityProcess)
              : "") +
          "</p>";

        return (
          '<article class="card submission-card' +
          cardModifier +
          '" id="' +
          escapeHtml(sub.id || "submission-" + idx) +
          '">' +
          '<div class="submission-card__tags">' +
          '<span class="' +
          submitterBadgeClass +
          '">' +
          escapeHtml(submitterBadgeText) +
          "</span>" +
          '<span class="badge badge--neutral">' +
          escapeHtml(sub.submissionType || "Official Submission") +
          "</span>" +
          refBadgeHtml +
          '<span class="small-text text-muted">' +
          escapeHtml(sub.date || "") +
          "</span>" +
          "</div>" +
          '<h2 class="submission-card__title">' +
          escapeHtml(sub.title) +
          "</h2>" +
          '<dl class="project-meta-grid submission-meta">' +
          "<div><dt>Submitted By</dt><dd><strong>" +
          escapeHtml(sub.submittedBy || data.campaign.name) +
          "</strong></dd></div>" +
          authorityOrRefMetaHtml +
          "<div><dt>Submission Type</dt><dd>" +
          escapeHtml(sub.submissionType || "") +
          "</dd></div>" +
          "<div><dt>Date</dt><dd>" +
          escapeHtml(sub.date || "") +
          "</dd></div>" +
          portalLinkHtml +
          "</dl>" +
          (sub.summary
            ? '<p class="submission-card__summary">' +
              escapeHtml(sub.summary) +
              "</p>"
            : "") +
          '<div class="submission-card__actions no-print">' +
          '<button type="button" class="btn btn--primary" data-toggle-submission="' +
          idx +
          '" aria-expanded="false" aria-controls="' +
          bodyId +
          '">' +
          escapeHtml(readLabel) +
          "</button>" +
          downloadPdfBtnHtml +
          '<button type="button" class="btn btn--secondary" data-print-submission="' +
          idx +
          '">Print / Save as PDF</button>' +
          "</div>" +
          '<div class="' +
          bodyClass +
          '" id="' +
          bodyId +
          '">' +
          '<div class="submission-document-header">' +
          "<p><strong>" +
          escapeHtml(
            sub.documentHeader ||
              (sub.submissionType || "Official Submission") +
                " on behalf of " +
                (sub.submittedBy || data.campaign.name)
          ) +
          "</strong></p>" +
          docSubheaderHtml +
          docHeaderMetaLine +
          "</div>" +
          renderSubmissionSectionsHtml(sub) +
          '<div class="submission-body__footer no-print">' +
          '<button type="button" class="btn btn--ghost btn--small" data-toggle-submission="' +
          idx +
          '" aria-expanded="true" aria-controls="' +
          bodyId +
          '">' +
          escapeHtml(hideLabel) +
          "</button>" +
          downloadPdfSmallBtnHtml +
          '<button type="button" class="btn btn--secondary btn--small" data-print-submission="' +
          idx +
          '">Print / Save as PDF</button>' +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    // Default print document to the first submission so browser Ctrl+P works cleanly too
    populatePrintDocument(submissions[0]);

    listEl.addEventListener("click", function (e) {
      var toggleBtn = e.target.closest("[data-toggle-submission]");
      if (toggleBtn) {
        var idx = parseInt(toggleBtn.getAttribute("data-toggle-submission"), 10);
        var bodyEl = document.getElementById("submission-body-" + idx);
        if (!bodyEl) return;
        var subItem = submissions[idx] || {};
        var isNowOpen = bodyEl.classList.contains("is-hidden");
        bodyEl.classList.toggle("is-hidden", !isNowOpen);

        var card = bodyEl.closest(".submission-card");
        if (card) {
          var topToggle = card.querySelector(
            '.submission-card__actions [data-toggle-submission="' + idx + '"]'
          );
          if (topToggle) {
            topToggle.setAttribute("aria-expanded", String(isNowOpen));
            topToggle.textContent = isNowOpen
              ? subItem.hideButtonLabel || "Hide Full Submission"
              : subItem.readButtonLabel || "Read Full Submission";
          }
        }
        if (isNowOpen) {
          populatePrintDocument(submissions[idx]);
        }
        return;
      }

      var printBtn = e.target.closest("[data-print-submission]");
      if (printBtn) {
        var printIdx = parseInt(
          printBtn.getAttribute("data-print-submission"),
          10
        );
        var sub = submissions[printIdx];
        if (!sub) return;
        populatePrintDocument(sub);
        window.print();
      }
    });

    // If navigated with a hash matching a submission id, auto-expand it
    if (window.location.hash) {
      var targetId = window.location.hash.slice(1);
      var matchIdx = submissions.findIndex(function (s) {
        return s.id === targetId;
      });
      if (matchIdx !== -1) {
        var matchToggle = listEl.querySelector(
          '.submission-card__actions [data-toggle-submission="' + matchIdx + '"]'
        );
        if (matchToggle) matchToggle.click();
      }
    }
  }

  /* ------------------------------------------------------------------------
     9. Briefing Packs on Evidence Library (evidence.html#data-centres-briefing)
  ------------------------------------------------------------------------ */
  function initBriefingPacks() {
    var container = document.getElementById("briefing-packs-container");
    if (!container) return;

    var printDocEl = document.getElementById("briefing-print-document");
    var packs = data.briefingPacks || [];
    if (packs.length === 0) {
      container.innerHTML = "";
      return;
    }

    function formatListItemText(text) {
      var str = String(text || "");
      var colonIdx = str.indexOf(":");
      if (colonIdx > 0 && colonIdx <= 70) {
        var prefix = str.slice(0, colonIdx);
        if (prefix.indexOf("http") === -1 && prefix.indexOf(".") === -1) {
          return (
            "<strong>" +
            escapeHtml(prefix) +
            ":</strong>" +
            escapeHtml(str.slice(colonIdx + 1))
          );
        }
      }
      return escapeHtml(str);
    }

    function renderBriefingSectionsHtml(pack) {
      return (pack.sections || [])
        .map(function (sec) {
          var blocksHtml = (sec.blocks || [])
            .map(function (block) {
              if (block.type === "subheading") {
                return (
                  '<h4 class="briefing-subheading">' +
                  escapeHtml(block.text) +
                  "</h4>"
                );
              }
              if (block.type === "paragraph") {
                return "<p>" + escapeHtml(block.text) + "</p>";
              }
              if (block.type === "bullets") {
                var items = (block.items || [])
                  .map(function (item) {
                    return "<li>" + formatListItemText(item) + "</li>";
                  })
                  .join("");
                return '<ul class="briefing-list">' + items + "</ul>";
              }
              if (block.type === "ordered") {
                var oItems = (block.items || [])
                  .map(function (item) {
                    return "<li>" + formatListItemText(item) + "</li>";
                  })
                  .join("");
                return '<ol class="briefing-list">' + oItems + "</ol>";
              }
              if (block.type === "table") {
                var headCells = (block.headers || [])
                  .map(function (h) {
                    return '<th scope="col">' + escapeHtml(h) + "</th>";
                  })
                  .join("");
                var bodyRows = (block.rows || [])
                  .map(function (row) {
                    var cells = (row || [])
                      .map(function (c, cIdx) {
                        if (cIdx === 0) {
                          return "<td><strong>" + escapeHtml(c) + "</strong></td>";
                        }
                        return "<td>" + escapeHtml(c) + "</td>";
                      })
                      .join("");
                    return "<tr>" + cells + "</tr>";
                  })
                  .join("");
                return (
                  '<div class="table-wrap briefing-table-wrap">' +
                  '<table class="data-table briefing-table">' +
                  "<thead><tr>" +
                  headCells +
                  "</tr></thead>" +
                  "<tbody>" +
                  bodyRows +
                  "</tbody>" +
                  "</table></div>"
                );
              }
              return "";
            })
            .join("");

          return (
            '<div class="submission-section briefing-section">' +
            "<h3>" +
            escapeHtml(sec.heading) +
            "</h3>" +
            blocksHtml +
            "</div>"
          );
        })
        .join("");
    }

    function populateBriefingPrintDocument(pack) {
      if (!printDocEl) return;
      printDocEl.innerHTML =
        '<div class="print-document__header">' +
        "<strong>" +
        escapeHtml(data.campaign.name) +
        "</strong> &middot; " +
        escapeHtml(pack.badgeLabel || "Evidence Briefing") +
        " &middot; " +
        escapeHtml(pack.date || "") +
        "</div>" +
        '<div class="print-submission-body">' +
        "<h1>" +
        escapeHtml(pack.title) +
        "</h1>" +
        '<p class="print-submission-meta"><strong>Subtitle:</strong> ' +
        escapeHtml(pack.subtitle || "") +
        "<br><strong>Date:</strong> " +
        escapeHtml(pack.date || "") +
        "<br><strong>Scope &amp; Methodology:</strong> " +
        escapeHtml(pack.scope || "") +
        "</p>" +
        renderBriefingSectionsHtml(pack) +
        "</div>";
    }

    container.innerHTML = packs
      .map(function (pack, idx) {
        var bodyId = "briefing-note-body-" + idx;
        var audioHtml = "";
        if (pack.audio && pack.audio.src) {
          audioHtml =
            '<article class="card card--action briefing-audio-card">' +
            '<span class="eyebrow">Audio Overview &middot; ' +
            escapeHtml(pack.audio.fileSize || "Audio") +
            "</span>" +
            "<h3>" +
            escapeHtml(pack.audio.title) +
            "</h3>" +
            "<p>" +
            escapeHtml(pack.audio.description) +
            "</p>" +
            '<audio class="briefing-audio-player" controls preload="metadata">' +
            '<source src="' +
            escapeHtml(pack.audio.src) +
            '" type="' +
            escapeHtml(pack.audio.mimeType || "audio/wav") +
            '">' +
            'Your browser does not support embedded audio. <a href="' +
            escapeHtml(pack.audio.src) +
            '" download>Download the audio overview</a>.' +
            "</audio>" +
            "</article>";
        }

        var infographicHtml = "";
        if (pack.infographic && pack.infographic.src) {
          infographicHtml =
            '<article class="card card--action briefing-infographic-card">' +
            '<span class="eyebrow">Visual Infographic &middot; Click Image to Zoom</span>' +
            "<h3>" +
            escapeHtml(pack.infographic.title) +
            "</h3>" +
            "<p>" +
            escapeHtml(pack.infographic.description) +
            "</p>" +
            '<figure class="briefing-infographic-figure">' +
            '<a class="briefing-infographic-link" href="' +
            escapeHtml(pack.infographic.src) +
            '" target="_blank" rel="noopener noreferrer" title="Open full-size infographic in a new tab">' +
            '<img src="' +
            escapeHtml(pack.infographic.src) +
            '" alt="' +
            escapeHtml(pack.infographic.alt || pack.infographic.title) +
            '" loading="lazy">' +
            "</a>" +
            '<figcaption class="briefing-infographic-caption">' +
            '<span class="small-text text-muted">Click the infographic to open the full-resolution image in a new tab and zoom in.</span>' +
            '<a class="btn btn--secondary btn--small" href="' +
            escapeHtml(pack.infographic.src) +
            '" target="_blank" rel="noopener noreferrer">Open Full-Size Image &#8599;</a>' +
            "</figcaption>" +
            "</figure>" +
            "</article>";
        }

        var consultationMetaHtml = isSafeExternalUrl(pack.relatedConsultationUrl)
          ? '<div><dt>Related Consultation</dt><dd><a href="' +
            escapeHtml(pack.relatedConsultationUrl.trim()) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(
              pack.relatedConsultationLabel || "Official GOV.UK Consultation"
            ) +
            " &#8599;</a></dd></div>"
          : "";

        var noteHtml =
          '<article class="card submission-card briefing-note-card">' +
          '<div class="submission-card__tags">' +
          '<span class="badge badge--primary">' +
          escapeHtml(pack.badgeLabel || "Evidence Briefing") +
          "</span>" +
          '<span class="badge badge--neutral">15 Verified Sources</span>' +
          '<span class="small-text text-muted">' +
          escapeHtml(pack.date || "") +
          "</span>" +
          "</div>" +
          '<h3 class="submission-card__title">' +
          escapeHtml(pack.title) +
          "</h3>" +
          '<dl class="project-meta-grid submission-meta">' +
          "<div><dt>Prepared For</dt><dd>" +
          escapeHtml(pack.subtitle || "") +
          "</dd></div>" +
          "<div><dt>Evidence Base</dt><dd>" +
          escapeHtml(pack.sourcesSummary || "") +
          "</dd></div>" +
          "<div><dt>Date</dt><dd>" +
          escapeHtml(pack.date || "") +
          "</dd></div>" +
          consultationMetaHtml +
          "</dl>" +
          (pack.noteSummary
            ? '<p class="submission-card__summary">' +
              escapeHtml(pack.noteSummary) +
              "</p>"
            : "") +
          '<div class="submission-card__actions no-print">' +
          '<button type="button" class="btn btn--primary" data-toggle-briefing="' +
          idx +
          '" aria-expanded="false" aria-controls="' +
          bodyId +
          '">Read Full Briefing Note</button>' +
          '<button type="button" class="btn btn--secondary" data-print-briefing="' +
          idx +
          '">Print / Save as PDF</button>' +
          "</div>" +
          '<div class="submission-body briefing-body is-hidden" id="' +
          bodyId +
          '">' +
          '<div class="submission-document-header">' +
          "<p><strong>" +
          escapeHtml(pack.title) +
          "</strong></p>" +
          "<p>" +
          escapeHtml(pack.subtitle || "") +
          "</p>" +
          '<p class="small-text" style="margin-top:0.4rem;"><strong>Scope &amp; Methodology:</strong> ' +
          escapeHtml(pack.scope || "") +
          "</p>" +
          "</div>" +
          renderBriefingSectionsHtml(pack) +
          '<div class="submission-body__footer no-print">' +
          '<button type="button" class="btn btn--ghost btn--small" data-toggle-briefing="' +
          idx +
          '" aria-expanded="true" aria-controls="' +
          bodyId +
          '">Hide Full Briefing Note</button>' +
          '<button type="button" class="btn btn--secondary btn--small" data-print-briefing="' +
          idx +
          '">Print / Save as PDF</button>' +
          "</div>" +
          "</div>" +
          "</article>";

        var relatedResponseHtml = "";
        if (pack.relatedResponse) {
          var respLinks = [];
          if (
            pack.relatedResponse.links &&
            pack.relatedResponse.links.length > 0
          ) {
            respLinks = pack.relatedResponse.links;
          } else if (pack.relatedResponse.url) {
            respLinks = [
              {
                label:
                  pack.relatedResponse.label || "Read WASP's Official Submission",
                url: pack.relatedResponse.url,
                primary: true
              }
            ];
          }
          if (respLinks.length > 0) {
            var respBtnsHtml = respLinks
              .map(function (lnk, lIdx) {
                var btnClass =
                  lnk.primary === true || (lnk.primary === undefined && lIdx === 0)
                    ? "btn btn--primary btn--small"
                    : "btn btn--secondary btn--small";
                return (
                  '<a class="' +
                  btnClass +
                  '" href="' +
                  escapeHtml(lnk.url) +
                  '">' +
                  escapeHtml(lnk.label) +
                  " &rarr;</a>"
                );
              })
              .join("");

            relatedResponseHtml =
              '<div class="callout briefing-official-docs no-print">' +
              "<h3>" +
              escapeHtml(
                pack.relatedResponse.heading ||
                  "WASP Official Consultation Response"
              ) +
              "</h3>" +
              (pack.relatedResponse.summary
                ? "<p>" + escapeHtml(pack.relatedResponse.summary) + "</p>"
                : "") +
              '<div class="briefing-official-docs__actions">' +
              respBtnsHtml +
              "</div>" +
              "</div>";
          }
        }

        var officialDocsHtml = "";
        if (
          pack.officialDocuments &&
          pack.officialDocuments.links &&
          pack.officialDocuments.links.length > 0
        ) {
          var docLinksHtml = pack.officialDocuments.links
            .map(function (docLink) {
              return (
                '<a class="btn btn--secondary btn--small" href="' +
                escapeHtml(docLink.url) +
                '" target="_blank" rel="noopener noreferrer">' +
                escapeHtml(docLink.label) +
                " &#8599;</a>"
              );
            })
            .join("");

          officialDocsHtml =
            '<div class="callout callout--amber briefing-official-docs no-print">' +
            "<h3>" +
            escapeHtml(pack.officialDocuments.heading || "Official Case Documents") +
            "</h3>" +
            (pack.officialDocuments.summary
              ? "<p>" + escapeHtml(pack.officialDocuments.summary) + "</p>"
              : "") +
            '<div class="briefing-official-docs__actions">' +
            docLinksHtml +
            "</div>" +
            "</div>";
        }

        return (
          '<div class="briefing-pack-stack">' +
          audioHtml +
          infographicHtml +
          noteHtml +
          relatedResponseHtml +
          officialDocsHtml +
          "</div>"
        );
      })
      .join("");

    populateBriefingPrintDocument(packs[0]);

    container.addEventListener("click", function (e) {
      var toggleBtn = e.target.closest("[data-toggle-briefing]");
      if (toggleBtn) {
        var idx = parseInt(toggleBtn.getAttribute("data-toggle-briefing"), 10);
        var bodyEl = document.getElementById("briefing-note-body-" + idx);
        if (!bodyEl) return;
        var isNowOpen = bodyEl.classList.contains("is-hidden");
        bodyEl.classList.toggle("is-hidden", !isNowOpen);

        var card = bodyEl.closest(".briefing-note-card");
        if (card) {
          var topToggle = card.querySelector(
            '.submission-card__actions [data-toggle-briefing="' + idx + '"]'
          );
          if (topToggle) {
            topToggle.setAttribute("aria-expanded", String(isNowOpen));
            topToggle.textContent = isNowOpen
              ? "Hide Full Briefing Note"
              : "Read Full Briefing Note";
          }
        }
        if (isNowOpen) {
          populateBriefingPrintDocument(packs[idx]);
        }
        return;
      }

      var printBtn = e.target.closest("[data-print-briefing]");
      if (printBtn) {
        var printIdx = parseInt(
          printBtn.getAttribute("data-print-briefing"),
          10
        );
        var pack = packs[printIdx];
        if (!pack) return;
        populateBriefingPrintDocument(pack);
        window.print();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialise everything on DOM ready
  ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initNavigation();
    initHomepage();
    initProjectsPage();
    initObjectTabs();
    initObjectionBuilder();
    initEvidencePage();
    initUsefulLinks();
    initSubmissionsPage();
    initBriefingPacks();
  });
})();
