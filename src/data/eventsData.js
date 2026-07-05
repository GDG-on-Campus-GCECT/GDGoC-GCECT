// A centralized list of all your event data.
// Using "YYYY-MM-DD" format for dates makes them easy to parse.
import IntroductoryEvent from "../assets/images/events/intro.webp";
import CloudStudyJam from "../assets/images/events/cloud.webp";
import Hacktoberfest from "../assets/images/events/hacktoberfest.webp";
import GeminiHackDay from "../assets/images/events/hackday.webp";
import Github from "../assets/images/events/github.webp";
import IDC from "../assets/images/events/IDC.webp";
import Gemma from "../assets/images/events/Gemma.webp";

const allEvents = [
  {
    id: 1,
    image: IntroductoryEvent,
    title:
      "Know Your Leads: New Kickoff (Ground Zero) + Google Ambassador Program",
    description:
      "This event is your gateway to understand who to approach for guidance, whether you're a beginner or a seasoned coder. It will introduce you to the Mentors of each domain—people you can reach out to for guidance, project collaboration, or mentorship throughout the session.",
    date: "2025-09-18",
    link: "https://gdg.community.dev/events/details/google-gdg-on-campus-government-college-of-engineering-and-ceramic-technology-kolkata-india-presents-know-your-leads-new-kickoff-ground-zero-google-ambassador-program/",
  },
  {
    id: 2,
    image: CloudStudyJam,
    title: "Cloud Kickoff: Pre-Study Jam Warm-Up",
    description:
      "Join us on **23rd September at 8:00 PM** for a virtual workshop on Google Cloud. We'll introduce the upcoming **Cloud Study Jam (Oct 1-31)**, share tips to set up your Google Cloud profile and earn skill badges, discuss strategies to complete labs effectively, and answer your questions live. Whether you're a beginner or already exploring the cloud, this session is the perfect warm-up before the official jam begins.",
    date: "2025-09-23",
    link: "https://gdg.community.dev/events/details/google-gdg-on-campus-government-college-of-engineering-and-ceramic-technology-kolkata-india-presents-cloud-kickoff-pre-study-jam-warm-up/",
  },
  {
    id: 3,
    image: Hacktoberfest,
    title: "Hacktoberfest Kickstart 2025: Fork, Push & Repeat",
    description:
      "Hacktoberfest 2025 is here, and we're bringing the open-source spirit to GCECT! Join us for a session hosted by Google Developer Groups on Campus - GCECT, where we'll introduce Hacktoberfest 2025, explain how to participate, and guide you in making your first open-source contribution. We'll also review the progress of our Cloud Study Jam participants, highlight key milestones, share troubleshooting tips, and help beginners understand Git, GitHub, and open collaboration. Active contributors may even receive special recognition. Whether you're refining your open-source skills or exploring Google Cloud, this meetup is the perfect place to learn, share, and grow with the community.",
    date: "2025-10-18",
    link: "https://gdg.community.dev/events/details/google-gdg-on-campus-government-college-of-engineering-and-ceramic-technology-kolkata-india-presents-hacktoberfest-kickstart-2025-fork-push-amp-repeat/",
  },
  {
    id: 4,
    image: GeminiHackDay,
    title: "Gemini HackDays 2025 GCECT",
    description: "A 5-hour celebration of innovation powered by **MLH and Google Gemini!** Join the brightest minds at GCECT to brainstorm, build prototypes, and showcase tech solutions. Whether you're creating web apps, data tools, or innovative designs, this hack day is your chance to learn, experiment, and collaborate with like-minded innovators in a fast-paced, friendly environment.",
    date: "2025-11-03",
    link: "https://forms.gle/SfAdwwijWiaJSebe8 ",
  },
  {
    id: 5,
    image: Github,
    title: 'GitHub Profile Setup and Achievements',
    description: "Ready to dive into tech collaboration and version control? Join us for a high-energy session split into two parts: **GitHub 101** - Learn the essentials of version control, create your first repository, make commits, and understand branches and Pull Requests. **Study Jams Success Party** - Celebrate our Google Cloud Study Jam finishers with badge distribution, networking, and refreshments. Perfect for kickstarting your tech skills and celebrating with the community!",
    date: "2025-11-01",
    link: "https://gdg.community.dev/events/details/google-gdg-on-campus-government-college-of-engineering-and-ceramic-technology-kolkata-india-presents-github-profile-setup-and-achievements/",
  },
  {
    id: 6,
    image: IDC,
    title: "Community Setup - IDC Kolkata x GDGoC GCECT",
    description:
      "IDC Kolkata and GDG GCECT proudly come together to host the **Opening Ceremony of the IDC Kolkata Chapter** on 15th November at the GCECT campus. This landmark collaboration brings an exciting blend of innovation, technology, and community spirit.\n\nJoin us for:\n\n- **Inaugural Session** – Official launch of the IDC Kolkata Chapter with insights into its vision and opportunities.\n- **Speaker Sessions** – Industry experts sharing real-world knowledge, career guidance, and the latest tech trends.\n- **Data Science Conference** – Focused exploration into data science practices, challenges, and industry applications.\n- **Hands-on Activities & Demos** – Practical experience with modern tools, workflows, and problem-solving.\n\n📍 Venue: GCECT Campus — Auditorium, Government College of Engineering and Ceramic Technology\n⏰ Time: 11:30 AM – 4:00 PM",
    date: "2025-11-15",
    link: "https://gdg.community.dev/events/details/google-gdg-on-campus-government-college-of-engineering-and-ceramic-technology-kolkata-india-presents-community-setup-idc-kolkata-x-gdgo-c-gcect/",
  },
  {
    id: 7,
    image: Gemma,
    title: "Gemma for Bharat: A Kaggle Hackathon",
    description:
      "**Gemma for Bharat** is an open AI hackathon hosted by GDG on Campus JIS University, co-hosted by GDG on Campus GCECT, GDG on Campus NIT, GDG on Campus GNIT, and GDG on Campus UEM, with ML Kolkata as our judging partner.\n\nBring a real problem. Build a real solution. You have **9 days** to build with Gemma, Google DeepMind's family of open-weight models.\n\n**Project Tracks:**\n- Scripture and Philosophy Engine\n- Indian Language and Script Bridge\n- Indian Sign Language and Accessibility Vision\n- Bharat Data-to-Insight Pipeline\n\n**Timeline:**\n- Build Period: Jul 4 – Jul 13\n- Submission Deadline: Jul 13, 10:00 AM IST\n- Live Finals: Jul 14, 6:00 PM IST\n\n**Prizes:** GDG Swags, certificates, books, stickers for top teams.",
    date: "2026-07-14",
    link: "https://www.kaggle.com/competitions/gemma-for-bharat-gd-go-c-jis-university-2026",
  },
];

/**
 * Sorts events by date, from most recent to oldest.
 * @param {Array} events - The array of event objects to sort.
 * @returns {Array} The sorted array of events.
 */
const sortByDate = (events) => {
  return events.sort((a, b) => new Date(b.date) - new Date(a.date));
};

/**
 * Gets all upcoming events.
 * An event is considered "upcoming" if its date is today or in the future.
 * @returns {Array} A sorted array of upcoming event objects.
 */
export const getUpcomingEvents = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Set time to the beginning of the day for accurate comparison

  const upcoming = allEvents.filter((event) => {
    const eventDate = new Date(event.date);
    return eventDate >= today;
  });

  return sortByDate(upcoming).reverse(); // Show closest upcoming event first
};

/**
 * Gets all past events.
 * An event is considered "past" if its date is before today.
 * @returns {Array} A sorted array of past event objects.
 */
export const getPastEvents = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const past = allEvents.filter((event) => {
    const eventDate = new Date(event.date);
    return eventDate < today;
  });

  return sortByDate(past); // Show most recent past event first
};
