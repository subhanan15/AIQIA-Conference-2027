/* ==========================================================================
   IEEE AIQIA 2027 settings. Edit this file to change facts used across the site:
   dates, links, contact details, partner logos and the menu.
   A link left empty ("") shows as "coming soon" instead of a broken button.
   ========================================================================== */
window.AIQIA = {
  shortName: "IEEE AIQIA 2027",
  fullName: "First International Conference on Artificial Intelligence & Quantum: Innovations and Applications",
  headerName: "IEEE International Conference on Artificial Intelligence & Quantum: Innovations and Applications", // beside the logo in the header
  /* Theme. "themeLine" is the short line used as the headline; "theme" is the full official theme. */
  themeLine: "Many states. One family.",
  theme: "Intelligence Beyond Boundaries: AI, Quantum and Digital Innovation for Vasudhaiva Kutumbakam",

  dates: "24–25 September 2027",
  startsAt: "2027-09-24T09:00:00+05:30", // countdown target, India time
  headerVenue: "Symbiosis International University, Hyderabad Campus", // under the name in the header
  place: "SIT Hyderabad and online",
  venue: "Symbiosis Institute of Technology (SIT), Hyderabad",
  address: "Symbiosis Institute of Technology, Hyderabad Campus, Modallaguda, Nandigama, Rangareddy, Telangana, India", // TODO: verify

  /* Links. TODO: fill in the empty ones when they are ready. */
  links: {
    submit: "https://cmt3.research.microsoft.com/AIQIA2027/Submission/Index", // Microsoft CMT. Keep "/Index": the address without it gives an error
    register: "",     // registration portal
    brochure: "",     // add the PDF to assets/docs/, then write "assets/docs/your-file.pdf"
    reviewerForm: "", // "Call for Reviewers" form
    mailingList: "https://forms.gle/ZpF471WNtqPgsEfL8" // "Join our mailing list": the Google Form link now, the IEEE list later
  },

  /* Conference email: footer, contact page and form, visa letter request. The phone is the Program Chair's. */
  email: "ieeeaiqia2027@sithyd.siu.edu.in",
  phone: "+91-7093319953",

  /* Only the accounts you fill in are shown. */
  socials: { LinkedIn: "", X: "", YouTube: "", Instagram: "" },

  /* Links in the thin strip at the top, the same on every IEEE conference site. */
  ieeeLinks: [
    { label: "IEEE.org", href: "https://www.ieee.org/" },
    { label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/Xplore/home.jsp" },
    { label: "IEEE Standards", href: "https://standards.ieee.org/" },
    { label: "IEEE Spectrum", href: "https://spectrum.ieee.org/" },
    { label: "More Sites", href: "https://www.ieee.org/sitemap.html" }
  ],

  /* Policy links in the footer, the same on every IEEE conference site. */
  policyLinks: [
    { label: "Accessibility", href: "https://www.ieee.org/accessibility_statement.html" },
    { label: "Nondiscrimination Policy", href: "https://www.ieee.org/about/corporate/governance/p9-26.html" },
    { label: "IEEE Ethics Reporting", href: "http://www.ieee-ethics-reporting.org" },
    { label: "IEEE Privacy Policy", href: "https://www.ieee.org/security-privacy.html" },
    { label: "Terms", href: "https://www.ieee.org/about/help/site-terms-conditions.html" }
  ],

  /* News on the home page, newest first. The first three are shown. "href" is optional. */
  news: [
    { date: "Open now", text: "Submit your paper on Microsoft CMT by 30 May 2027.", href: "instructions-for-authors.html#submission" },
    { date: "29 October 2026", text: "The Call for Papers is out, with five tracks.", href: "call-for-papers.html" },
    { date: "Travelling to India?", text: "Check the visa rules early and plan your letter request.", href: "visa.html" }
  ],

  /* Keynote speakers. The section on the home page stays hidden until there is at least one.
     { name: "", role: "", org: "", talk: "", photo: "assets/img/speakers/name.jpg" } */
  speakers: [],

  /* Logos in the header, left to right. "height" is in pixels and keeps them visually balanced. */
  partners: [
    { name: "IEEE", url: "https://www.ieee.org/", logo: "assets/img/partners/ieee.png", height: 28 },
    { name: "IEEE Technology and Engineering Management Society", url: "https://www.ieee-tems.org/", logo: "assets/img/partners/ieee-tems.png", height: 44 },
    { name: "Symbiosis Institute of Technology, Hyderabad", url: "https://sithyd.edu.in/", logo: "assets/img/partners/symbiosis.png", height: 62 },
    { name: "IEEE Hyderabad Section", url: "https://ieeehyd.org/", logo: "assets/img/partners/ieee-hyderabad-section.png", height: 27 }
  ],

  /* Important dates. Shown on the home page and on important-dates.html.
     "on" is the last valid day (YYYY-MM-DD); it decides what is marked as next. */
  importantDates: [
    { id: "call",       label: "Call for Papers",               text: "29 October 2026",         on: "2026-10-29", home: false },
    { id: "submission", label: "Paper Submission",              text: "30 May 2027",             on: "2027-05-30", home: true },
    { id: "acceptance", label: "Acceptance",                    text: "30 June 2027",            on: "2027-06-30", home: true },
    { id: "earlybird",  label: "Early Bird Registration",       text: "5 July 2027",             on: "2027-07-05", home: true },
    { id: "camera",     label: "Camera Ready Paper Submission", text: "30 July 2027",            on: "2027-07-30", home: true },
    { id: "author",     label: "Author Registration",           text: "30 July 2027",            on: "2027-07-30", home: true },
    { id: "conference", label: "Conference",                    text: "24–25 September 2027",    on: "2027-09-25", home: true, main: true }
  ],

  /* Menu. Also builds the breadcrumbs, the side menu on inner pages and the sitemap. */
  nav: [
    { label: "Home", href: "index.html" },
    { label: "About", href: "about.html" },
    { label: "Authors", children: [
      { label: "Call for Papers", href: "call-for-papers.html" },
      { label: "Important Dates", href: "important-dates.html" },
      { label: "Instructions for Authors", href: "instructions-for-authors.html" },
      { label: "Review Manuscripts", href: "review-manuscripts.html" },
      { label: "Camera Ready", href: "camera-ready.html" }
    ] },
    { label: "Program", href: "programs.html" },
    { label: "Committee", href: "committee.html" },
    { label: "Registration", href: "registration.html" },
    { label: "Attend", children: [
      { label: "Venue Information", href: "venue.html" },
      { label: "Hotel Information", href: "hotels.html" },
      { label: "Local Attractions", href: "places.html" },
      { label: "Visa Information", href: "visa.html" },
      { label: "Visa Letter Request", href: "visa-request.html" },
      { label: "Questions and Answers", href: "faq.html" }
    ] },
    { label: "Sponsorship", href: "sponsorship.html" },
    { label: "Contact", href: "contact-us.html" }
  ]
};
