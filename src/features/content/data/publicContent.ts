export type PublicEvent = {
  id: number;
  title: string;
  date: string;
  day: string;
  month: string;
  time: string;
  venue: string;
  category: string;
  description: string;
  status: "upcoming" | "past";
  image: string;
};
export type GalleryItem = {
  id: number;
  title: string;
  album: string;
  category: string;
  type: "photo" | "video";
  image: string;
  date: string;
};
export const publicEvents: PublicEvent[] = [
  {
    id: 1,
    title: "Vadodara Community Milan",
    date: "8 December 2026",
    day: "08",
    month: "DEC",
    time: "4:00 PM – 8:00 PM",
    venue: "Akota Community Hall, Vadodara",
    category: "Social",
    description:
      "An evening for families to meet, celebrate achievements and welcome new members.",
    status: "upcoming",
    image: "/images/events/vadodara-community-milan.png",
  },
  {
    id: 2,
    title: "Youth Career & Mentorship Day",
    date: "14 December 2026",
    day: "14",
    month: "DEC",
    time: "10:00 AM – 1:00 PM",
    venue: "Sayajigunj, Vadodara",
    category: "Educational",
    description:
      "Career guidance and practical sessions for students and young professionals.",
    status: "upcoming",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 7,
    title: "Ahir Premier League Cricket",
    date: "14 December 2026",
    day: "14",
    month: "DEC",
    time: "7:00 AM – 6:00 PM",
    venue: "Sama Sports Complex, Vadodara",
    category: "Sports",
    description:
      "A full-day community cricket tournament bringing Ahir teams and families together.",
    status: "upcoming",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Family Heritage Workshop",
    date: "22 December 2026",
    day: "22",
    month: "DEC",
    time: "3:00 PM – 6:00 PM",
    venue: "Gotri Community Centre",
    category: "Cultural",
    description:
      "Preserve old photographs, family stories and heritage for future generations.",
    status: "upcoming",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Janmashtami Celebration",
    date: "18 August 2026",
    day: "18",
    month: "AUG",
    time: "6:00 PM – 10:00 PM",
    venue: "Karelibaug, Vadodara",
    category: "Religious",
    description: "Bhajan, cultural performances and prasad with the community.",
    status: "past",
    image:
      "https://images.unsplash.com/photo-1604608672516-f1b9b1d37076?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Community Sports Festival",
    date: "12 July 2026",
    day: "12",
    month: "JUL",
    time: "7:00 AM – 1:00 PM",
    venue: "Sama Sports Complex",
    category: "Sports",
    description: "Cricket, volleyball and family games for every generation.",
    status: "past",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    title: "Health Awareness Camp",
    date: "24 May 2026",
    day: "24",
    month: "MAY",
    time: "9:00 AM – 2:00 PM",
    venue: "Manjalpur, Vadodara",
    category: "Social",
    description: "Free basic health checks and wellness guidance.",
    status: "past",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
  },
];
export const galleryItems: GalleryItem[] = [
  {
    id: 7,
    title: "Community Milan organising team",
    album: "Community Milan 2026",
    category: "Community",
    type: "photo",
    date: "08 Dec 2026",
    image: "/images/gallery/community-milan-team.png",
  },
  {
    id: 8,
    title: "Community aarti ceremony",
    album: "Community Milan 2026",
    category: "Cultural",
    type: "photo",
    date: "08 Dec 2026",
    image: "/images/gallery/community-aarti.png",
  },
  {
    id: 9,
    title: "Honoured guests at Community Milan",
    album: "Community Milan 2026",
    category: "Community",
    type: "photo",
    date: "08 Dec 2026",
    image: "/images/gallery/community-milan-guests.png",
  },
  {
    id: 10,
    title: "Cultural felicitation ceremony",
    album: "Community Milan 2026",
    category: "Cultural",
    type: "photo",
    date: "08 Dec 2026",
    image: "/images/gallery/cultural-felicitation.png",
  },
  {
    id: 11,
    title: "Community welcome and appreciation",
    album: "Community Milan 2026",
    category: "Community",
    type: "photo",
    date: "08 Dec 2026",
    image: "/images/gallery/community-welcome.png",
  },
  {
    id: 12,
    title: "Ahir Premier League champions",
    album: "Ahir Premier League",
    category: "Sports",
    type: "photo",
    date: "14 Dec 2026",
    image: "/images/gallery/apl-champions.png",
  },
  {
    id: 13,
    title: "Festive community gathering",
    album: "Cultural Celebrations",
    category: "Cultural",
    type: "photo",
    date: "18 Aug 2026",
    image: "/images/gallery/festive-community-gathering.png",
  },
  {
    id: 14,
    title: "Community organisers together",
    album: "Community Milan 2026",
    category: "Community",
    type: "photo",
    date: "08 Dec 2026",
    image: "/images/gallery/community-organisers.png",
  },
  {
    id: 15,
    title: "Ahir Premier League finalists",
    album: "Ahir Premier League",
    category: "Sports",
    type: "photo",
    date: "14 Dec 2026",
    image: "/images/gallery/apl-runners-up.png",
  },
  {
    id: 16,
    title: "Ahir Premier League winning team",
    album: "Ahir Premier League",
    category: "Sports",
    type: "photo",
    date: "14 Dec 2026",
    image: "/images/gallery/apl-winning-team.png",
  },
  {
    id: 17,
    title: "Student achievement honour",
    album: "Student Achievements",
    category: "Education",
    type: "photo",
    date: "08 Dec 2026",
    image: "/images/gallery/student-achievement-honour.png",
  },
  {
    id: 18,
    title: "Young achievers felicitation",
    album: "Student Achievements",
    category: "Education",
    type: "photo",
    date: "08 Dec 2026",
    image: "/images/gallery/young-achievers-felicitation.png",
  },
  {
    id: 19,
    title: "Children’s cultural recognition",
    album: "Student Achievements",
    category: "Cultural",
    type: "photo",
    date: "08 Dec 2026",
    image: "/images/gallery/childrens-cultural-recognition.png",
  },
];
export const leaders = [
  {
    initials: "PA",
    name: "Prabhulal Ahir",
    role: "President",
    area: "Vadodara",
    color: "#d8e1ce",
  },
  {
    initials: "HA",
    name: "Hitesh Ahir",
    role: "Vice President",
    area: "Alkapuri",
    color: "#f1d1bd",
  },
  {
    initials: "DA",
    name: "Dinesh Ahir",
    role: "Secretary",
    area: "Gotri",
    color: "#cbdde2",
  },
  {
    initials: "NA",
    name: "Neelam Ahir",
    role: "Women & Youth Lead",
    area: "Karelibaug",
    color: "#e5d6ad",
  },
];
