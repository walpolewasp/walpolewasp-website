# How to Update This Website (Non-Programmer Guide)

This website is built so that **almost all everyday updates happen in a single file**: `js/site-data.js`. You do not need to learn HTML or install any special software to update consultation deadlines, add a new energy project, post a news update, or publish a PDF report.

---

## Before You Start (30-Second Safety Habit)

1. **Make a quick backup copy** of `js/site-data.js` before editing (right-click the file, choose **Copy**, then **Paste** in the same folder so you always have a backup copy if you accidentally delete a comma or quote mark).
2. **Open `js/site-data.js` with a plain text editor** such as Windows **Notepad**, Mac **TextEdit** (in Plain Text mode), or **Visual Studio Code**. *(Do not use Microsoft Word, as it adds curly quote marks that stop the file from working.)*
3. **Keep punctuation intact:** Every piece of text sits inside straight double quotes (`"like this"`), and items in a list are separated by commas (`,`).
4. **Test after saving:** Save the file, then double-click `index.html` (or refresh your browser) to check that your changes look right before uploading to your web host.

---

## (a) Changing a Consultation Deadline

Updating a project's deadline in `js/site-data.js` automatically updates **both** the Projects & Deadlines Tracker (`projects.html`) and—if the project's status is `"Active Consultation"`—the pinned alert strip at the top of the Homepage (`index.html`).

1. Open `js/site-data.js`.
2. Scroll to section `1. TRACKED INFRASTRUCTURE PROJECTS & CONSULTATION DEADLINES` and find the project you want to update (for example, `Grimsby to Walpole` or `Longmarsh Green Energy Project`).
3. Edit these lines inside that project's block:

```javascript
status: "Active Consultation",
statusDisplay: "Active Consultation",
stage: "Statutory Consultation (Stage 2)",
nextDeadline: "15 October 2026 (23:59)",
deadlineUrgency: "urgent",
officialUrl: "https://national-infrastructure-consenting.planninginspectorate.gov.uk/...",
```

### What each setting does:
- **`status`**: Must be one of these exact four values so the filter buttons work:
  - `"Active Consultation"` — Automatically pins the project to the urgent alert strip at the top of the Homepage.
  - `"Pre-Application"` — Shows under the Pre-Application filter.
  - `"Examination"` — Shows under the Examination filter.
  - `"Decided"` — Shows under the Decided / Withdrawn filter.
- **`deadlineUrgency`**:
  - `"urgent"` — Highlighted with a crimson deadline badge.
  - `"amber"` — Highlighted with an amber badge.
  - `"none"` — Plain text (good for withdrawn projects or open-ended stages).
- **`officialUrl`**: Paste the full official web address starting with `https://`. If you leave it empty (`""`), the site safely displays `[INSERT OFFICIAL LINK]` instead of a broken link.

4. Save `js/site-data.js` and refresh your browser to check the Homepage and Projects Tracker.

---

## (b) Adding a New Project (or Marking One Withdrawn)

### To add a new project:
1. Open `js/site-data.js` and find `projects: [`.
2. Copy the template block below and paste it just **above** the closing `],` at the end of the `projects` list (make sure there is a comma `,` after the closing `}` of the previous project!).

```javascript
    {
      id: "short-unique-name",
      name: "Full Name of the Proposal",
      developer: "Developer Company Name",
      regime: "NSIP / DCO (Planning Act 2008)",
      status: "Pre-Application",
      statusDisplay: "Pre-Application",
      stage: "Early Scoping / Non-Statutory Consultation",
      nextDeadline: "TBC — Check Official Portal",
      deadlineUrgency: "amber",
      pinsReference: "EN010000",
      impacts: [
        "First key local impact on the Walpole parishes",
        "Second key local impact (e.g. Grade 1 farmland or Flood Zone 3)",
        "Third key local impact (e.g. rural lane HGV traffic)"
      ],
      officialUrl: "https://example.gov.uk/official-project-page",
      officialLinkLabel: "Official Project Page",
      includeInBuilder: true
    },
```

3. Replace the example wording inside the quotes with the verified details.
4. Because `includeInBuilder` is set to `true`, the new project will **automatically appear as a tick-box option in Step 1 of the Interactive Objection Outline Builder** as well as in the Projects Tracker!

### To mark a project as Withdrawn:
Change these four lines on that project:
```javascript
status: "Decided",
statusDisplay: "Withdrawn",
nextDeadline: "No action required (Withdrawn)",
includeInBuilder: false
```
Setting `includeInBuilder: false` removes it from the Objection Builder so residents do not waste time writing objections to a withdrawn proposal.

---

## (c) Adding a PDF to the Evidence Library

1. **Name your PDF cleanly:** Use lowercase letters, numbers, and hyphens with **no spaces** (for example: `walpole-st-peter-parish-response-2026.pdf`).
2. **Copy the PDF into the `documents` folder** inside this website folder (right next to `sample-parish-submission-placeholder.pdf`).
3. Open `js/site-data.js` and scroll to section `3. EVIDENCE & DOCUMENT LIBRARY`.
4. Copy and paste this template at the **top** of the `documents: [` list (so the newest document appears first):

```javascript
    {
      id: "walpole-parish-response-2026",
      title: "Walpole St Peter Parish Council Statutory Consultation Response",
      category: "Parish Submissions",
      date: "14 October 2026",
      author: "Walpole St Peter Parish Council",
      project: "Grimsby to Walpole",
      summary: "Formal parish response setting out local evidence on Grade 1 agricultural land, Flood Zone 3 drainage, and rural lane HGV access.",
      filePath: "documents/walpole-st-peter-parish-response-2026.pdf",
      fileSize: "PDF (1.2 MB)"
    },
```

5. Check that `category` matches one of the five exact filter button names:
   - `"Council Responses"`
   - `"Parish Submissions"`
   - `"Technical Reports"`
   - `"Cumulative Maps"`
   - `"MP Correspondence"`
6. Check that `filePath` starts with `documents/` followed by the **exact** file name (including `.pdf`).
7. Save `js/site-data.js`, open `evidence.html`, and click **Download PDF** to test that it opens cleanly.

---

## (d) Pasting in a MailerLite or Brevo Signup Form

> **Important UK GDPR Rule:** Never try to hand-code a signup form that saves residents' email addresses into a file on your web server. Always use a trusted, UK GDPR-compliant newsletter service such as **MailerLite** or **Brevo** (both offer free starter tiers, automatic double opt-in confirmation, consent logs, and one-click unsubscribe links).

1. Log into your **MailerLite** or **Brevo** account and create an **Embedded Signup Form**:
   - Turn on **Double Opt-In** (recommended for UK GDPR / PECR).
   - Include a clear consent statement linking to your Privacy Notice (`privacy.html`).
   - Copy the **HTML Embed Code** provided by MailerLite or Brevo.
2. Open `contact.html` in your plain text editor.
3. Press **Ctrl+F** (Windows) or **Cmd+F** (Mac) and search for:
   ```html
   <!-- EMBED MAILERLITE OR BREVO SIGNUP FORM HERE -->
   ```
4. Delete the placeholder text inside `<div class="embed-placeholder"> ... </div>` and paste the MailerLite or Brevo embed code in its place.
5. Save `contact.html` and open it in your browser to test signing up with your own email address.
6. Finally, open `privacy.html` and replace `[COMPLETE BEFORE LAUNCH]` with the name of the provider you chose (e.g. MailerLite or Brevo) and your group's Data Controller contact details.

---

## Pre-Launch Checklist

Before uploading the website publicly, search your files for these three markers and replace every one with verified details:

- `[VERIFY` — Check all consultation dates, planning stages, PINS reference numbers, and developer details in `js/site-data.js` and `how-to-object.html`.
- `[INSERT OFFICIAL LINK]` — Add verified `https://` URLs to `officialUrl` in `js/site-data.js`.
- `[COMPLETE BEFORE LAUNCH]` — Complete your group's Data Controller details, hosting provider, and email provider in `privacy.html`.
