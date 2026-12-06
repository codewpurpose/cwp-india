export const FAQS = [
  {
    q: "Is CWP India really free?",
    a: "Yes. Every workshop, event, and resource costs nothing. A family's budget should never decide who gets to learn how to code.",
  },
  {
    q: "Who runs CWP India?",
    a: "Students. CWP India is the India chapter of CodeWithPurpose, a student-run nonprofit recognised by the U.S. House of Representatives for leadership and service.",
  },
  {
    q: "Do I need to know how to code to join?",
    a: "No. Our workshops are beginner-friendly with no prerequisites. You can start from absolute zero.",
  },
  {
    q: "Where do the courses come from?",
    a: "Courses come from CodeWithPurpose's global platform — Python for Complete Beginners, Vibecoding 101, and more. CWP India adds live workshops, events, community projects, and mentorship on top.",
  },
  {
    q: "What topics do the workshops cover?",
    a: "AI/ML, mathematics, programming, robotics and electronics, and research / general STEM. We rotate topics and add new ones based on what students ask for.",
  },
  {
    q: "How do I join a local chapter?",
    a: "Open Chapters on the homepage to see which chapters are accepting members. If you do not see your city, ask the India team and share where you are based.",
  },
  {
    q: "How do I start a CWP India chapter?",
    a: "Use the Chapters section on our homepage to send the India team a chapter enquiry. Tell us your city, school or college, and what you would like to organise.",
  },
  {
    q: "How can I volunteer as a mentor or speaker?",
    a: "Go to the Join Us page at codewithpurpose.org/join and fill out the volunteer form. You can mentor, teach, or organise events.",
  },
  {
    q: "Where does CWP India operate?",
    a: "Across India — online for everyone, and offline in whatever cities we have active chapters and partners.",
  },
];

export const CONTACT_REASONS = [
  "Joining a CWP India chapter near me",
  "Starting a CWP India chapter at my school or college",
  "Hosting a workshop or event together",
  "Partnership with a STEM organisation",
  "Volunteering as a mentor or speaker",
  "Anything else",
];

export const ABOUT_TIMELINE = [
  {
    when: "The beginning",
    title: "Three students in California",
    description:
      "Shreyan, Bruhatt, and Samanyu started CodeWithPurpose to teach coding for free.",
  },
  {
    when: "Going global",
    title: "Students in more than 150 countries",
    description:
      "Students in more than 150 countries have used CodeWithPurpose. In March 2026, U.S. Representative Mark DeSaulnier recognised the organisation’s work.",
  },
  {
    when: "Today",
    title: "CWP India",
    description:
      "The India team runs free workshops and helps students start local chapters.",
  },
];

export const LEADERSHIP = [
  {
    name: "Manit Mishra",
    role: "Director, CWP India",
    photo: "/manit.jpg",
    linkedin: "https://www.linkedin.com/in/manit-mishra-39363a309/",
    instagram: "https://www.instagram.com/manit.polyy/",
    bio: "Manit leads CWP's initiatives across India — building technical programs, opening chapters, and creating room for students to learn by making real things. He's into systems, software, and the idea that students shouldn't have to wait for permission to start creating.",
  },
];

export const FOOTER_LEARN = [
  { label: "All Courses", href: "courses" as const },
  { label: "Python for Beginners", href: "python" as const },
  { label: "Vibecoding 101", href: "vibecoding" as const },
  { label: "Our Story", href: "about" as const },
];

export const FOOTER_INVOLVED = [
  { label: "Join or Start a Chapter", href: "chapters" as const },
  { label: "Volunteer", href: "join" as const },
  { label: "Donate", href: "donate" as const },
  { label: "Contact Us", href: "contact" as const },
];

export const FOOTER_RESOURCES = [
  { label: "Events", href: "workshops" as const },
  { label: "FAQ", href: "faq" as const },
  { label: "CodeWithPurpose Global", href: "home" as const },
];

/**
 * Shown under Past events only while the CMS has no past events of its own,
 * so it never sits above a newer event or repeats one editors have added.
 * Only facts already on the site: no date or venue is known yet.
 */
export const PAST_EVENT_FALLBACK = {
  title: "Dublin Hacx",
  city: "Dublin",
  kind: "Hackathon",
  description: "A Dublin hackathon sponsored by CodeWithPurpose.",
  image: "/workshops/dublin-hackathon.jpg",
  imageAlt: "Students working together at a hackathon in Dublin",
};
