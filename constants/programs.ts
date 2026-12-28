import type { Tone } from "@/lib/tones";

export interface Program {
  id: string;
  title: string;
  /** One or two sentences for the home and about pages. */
  summary: string;
  description: string;
  activities: string[];
  tone: Tone;
  /** First photo leads; the second sits beside it on the programs page. */
  photos: { src: string; alt: string }[];
}

export const programs: Program[] = [
  {
    id: "holiday-camps",
    title: "Character & Charisma Camps",
    summary:
      "Our annual holiday camp for children aged 4-15 builds godly character and ethics through talks, Bible lessons, and creative activities.",
    description:
      "During school breaks, our holiday camps offer children an immersive experience combining faith education with outdoor adventures, arts, and team-building activities. These camps create lasting memories while nurturing children's spiritual growth.",
    activities: [
      "Daily Bible exploration and devotional time",
      "Outdoor adventures and nature exploration",
      "Team challenges and cooperative games",
      "Arts and crafts workshops",
      "Evening campfires with stories and reflection",
    ],
    tone: "red",
    photos: [
      { src: "/web/character-charisma/14.webp", alt: "Young campers holding balloons outside a classroom" },
      { src: "/web/character-charisma/7.webp", alt: "Children seated in a classroom during camp" },
    ],
  },
  {
    id: "game-outreach",
    title: "Monthly Game Outreach",
    summary:
      "On the first Sunday of every month, we host games and sports for local children, followed by a sharing of God's Word and an altar call.",
    description:
      "Our game outreach events use the universal language of play to teach important life values and biblical principles. These monthly gatherings are designed to be welcoming for all children, creating opportunities to build community and share faith in a relaxed environment.",
    activities: [
      "Team sports with embedded character lessons",
      "Strategy games that build critical thinking skills",
      "Cooperative challenges that teach teamwork",
      "Interactive digital games with positive messages",
      "Board game sessions that facilitate connection and conversation",
    ],
    tone: "green",
    photos: [
      { src: "/web/game-outreach/6.webp", alt: "Children gathered around a football at a game outreach" },
      { src: "/web/game-outreach/2.webp", alt: "A boy playing with a ball on a tall post while others watch" },
    ],
  },
  {
    id: "bible-clubs",
    title: "Weekly Bible Clubs",
    summary:
      "Our weekly Bible Club is a great way for children to learn about God's love and make new friends.",
    description:
      "Our Bible Clubs provide a fun, engaging environment where children learn biblical truths through stories, games, and creative activities. Meeting weekly, these clubs help children build a strong foundation of faith while developing meaningful friendships.",
    activities: [
      "Interactive Bible storytelling",
      "Character-building games and activities",
      "Songs and creative worship",
      "Craft projects that reinforce biblical lessons",
      "Small group discussions appropriate for different age groups",
    ],
    tone: "yellow",
    photos: [
      { src: "/web/game-outreach/bicycle.webp", alt: "A boy in a blue helmet riding a bicycle" },
      { src: "/web/hero-image.webp", alt: "A crowd of children laughing and waving at the camera" },
    ],
  },
  {
    id: "easter-outreach",
    title: "Easter Outreach",
    summary:
      "Worship, Bible lessons, games, and gift-giving on Easter Monday, with an altar call for children to decide for Christ.",
    description:
      "Our Easter programs celebrate the resurrection story through creative activities, community events, and special services. These outreach efforts help children understand the significance of Easter beyond cultural traditions, focusing on hope and new life.",
    activities: [
      "Interactive resurrection story experiences",
      "Family-friendly Easter services",
      "Art projects exploring themes of new life",
      "Easter-themed puppet shows and performances",
    ],
    tone: "sky",
    photos: [
      { src: "/web/easter-outreach/5.webp", alt: "Children queuing for a trampoline at the Easter outreach" },
      { src: "/web/easter-outreach/1.webp", alt: "Children dancing with a purple dinosaur mascot" },
    ],
  },
  {
    id: "christmas-outreach",
    title: "Christmas Outreach",
    summary:
      "Children celebrate the birth of Christ with worship, Bible lessons, games, and gift-giving.",
    description:
      "Our Christmas programs share the joy and true meaning of the season through festive events for children and families. From nativity plays to gift-giving initiatives, these celebrations create meaningful holiday traditions centered on the gift of Christ.",
    activities: [
      "Interactive nativity experiences",
      "Christmas caroling and music programs",
      "Gift-giving projects for children in need",
      "Christmas craft workshops",
      "Family-friendly Christmas services and pageants",
    ],
    tone: "blue",
    photos: [
      { src: "/web/christmas-outreach/2.webp", alt: "Children and Father Christmas around a cake" },
      { src: "/web/christmas-outreach/5.webp", alt: "Father Christmas with children at the outreach" },
    ],
  },
  {
    id: "bible-distribution",
    title: "Free Bible Distribution",
    summary:
      "We give children's Bibles and other resource materials to boys and girls.",
    description:
      "We give children's Bibles and other resource materials to boys and girls, so they can read God's Word for themselves.",
    activities: [],
    tone: "ink",
    photos: [
      { src: "/web/bible-distribution/2.webp", alt: "A girl in a pink dress holding up her new children's Bible" },
      { src: "/web/bible-distribution/1.webp", alt: "A boy holding his new picture Bible" },
    ],
  },
  {
    id: "training",
    title: "Training Programmes",
    summary:
      "Online and onsite training that equips children's teachers, caregivers, and parents to inspire and nurture young minds.",
    description:
      "At CCRM, we're passionate about equipping children's teachers, caregivers, and parents with the skills and knowledge needed to inspire and nurture young minds. Our comprehensive training programmes, offered both online and onsite, provide practical insights and expert guidance.",
    activities: [
      "Effective evangelism and discipleship strategies for children",
      "Creating engaging and interactive learning experiences",
      "Nurturing spiritual growth and development in children",
    ],
    tone: "red",
    photos: [
      { src: "/web/training/mum-train.webp", alt: "A CCRM trainer speaking at a training session" },
      { src: "/web/training/dad-train.webp", alt: "Two trainers presenting a Bible board game" },
    ],
  },
];
