import {
  BookOpen,
  Facebook,
  FileText,
  Gamepad,
  Mail,
  PhoneCallIcon,
  Video,
} from "lucide-react";
import fleshandspirit from "@/public/games/flesh-and-spirit.jpg";
import overcomers from "@/public/games/overcomers.jpg";
import lovecity from "@/public/games/lovecity.jpg";
import cardgames from "@/public/games/card-games.jpg";
import gospelTract from "@/public/resources/gospel-tracts.jpg";
import visualAids from "@/public/resources/training-kits.jpg";
import holySpiritFlashcards from "@/public/resources/holy-spirit-flashcards.jpg";
import holySpiritManual from "@/public/resources/holy-spirit-manual.jpg";
import salvationFlashcards from "@/public/resources/salvation-flashcards.jpg";
import salvationManual from "@/public/resources/salvation-manual.jpg";


export const footerLinks = [
  {
    name: "About Us",
    url: "/about",
  },
  {
    name: "Contact Us",
    url: "/contact",
  },
  {
    name: "Newsletter",
    url: "/newsletter",
  },
];

export const socialLinks = [
  {
    icon: <Facebook color="white" />,
    url: "https://www.facebook.com/share/1JUd8RDpPk/",
  },
  {
    icon: <Mail color="white" />,
    url: "mailto:ccrmjuly2022@gmail.com",
  },
  {
    icon: <PhoneCallIcon color="white" />,
    url: "07043454841",
  },
];

export const navLinks = [
  {
    name: "About Us",
    // url: "/about",
    dropdown: [
      { name: "How it all began", url: "/about#begining" },
      { name: "The President's Blessing", url: "/about#blessing" },
      { name: "Our Vision & Mission", url: "/about#vision" },
    ],
  },
  {
    name: "Programs",
    // url: "/programs",
    dropdown: [
      { name: "Children Program", url: "/programs#children" },
      { name: "Community Outreach", url: "/programs#easter-outreach" },
    ],
  },
  { name: "Newsletter", url: "/newsletter" },
  { name: "Resources", url: "/resources" },
];

export const involvementWays = [
  {
    title: "Volunteering",
    description:
      "Serve as a volunteer in our programmes or offer professional services",
  },
  {
    title: "Prayer Partner",
    description:
      "Join our weekly WhatsApp prayer meetings on Mondays (18:00 WAT)",
  },
  {
    title: "Financial Partner",
    description: "Provide regular financial support for our ministry work",
  },
  {
    title: "Donor",
    description: "Donate materials, gift items, equipment, properties, etc.",
  },
  {
    title: "Invitation",
    description: "Invite us to reach children in your community",
  },
  {
    title: "Patron",
    description: "Serve as a patron of CCRM on recommendation",
  },
];

export const needs = [
  "Intercessors",
  "Volunteers",
  "CCRM offices/accommodation",
  "Office equipment and accessories",
  "A bus",
  "Game and sports equipment",
  "Gadgets and tools for recreational and resource centres",
  "Play fields to host games and sports outreaches",
  "Financial support",
];

export const aims = [
  "Communicate God's Word in creative and fun ways to children",
  "Create, publish, and distribute resource materials for children",
  "Provide resource and recreational centres for children, parents, and children's ministers",
  "Distribute children's Bibles and other resource materials",
  "Teach children God's Word for life transformation using resource materials",
  "Win children to Christ through evangelistic and educational programmes",
  "Focus on developing godly character alongside spiritual gifts and talents",
  "Provide counselling and training for parents and children's ministers",
  "Establish a children's discipleship programme/junior Bible school",
  "Offer practical aid (charity, scholarships) to children and those in need",
];

export const resourceCategories = [
  {
    title: "Curriculum Materials",
    description:
      "Comprehensive, age-appropriate Bible study materials for different contexts",
    icon: <BookOpen className="h-7 w-7" />,
    tone: "sky" as const,
  },
  {
    title: "Activity Guides",
    description:
      "Creative activities, games, and crafts that reinforce biblical lessons",
    icon: <FileText className="h-7 w-7" />,
    tone: "green" as const,
  },
  {
    title: "Visual Resources",
    description:
      "Videos, presentations, and visual aids to enhance children's learning",
    icon: <Video className="h-7 w-7" />,
    tone: "blue" as const,
  },
  {
    title: "Bible Games",
    description:
      "Godly games that teach children about biblical truths and character-building",
    icon: <Gamepad className="h-7 w-7" />,
    tone: "red" as const,
  },
];

export const featuredResources = [
  {
    title: "Flesh & Spirit",
    description: {
      title: "Build godly character and live a Spirit-filled life! This game:",
      body: [
        "Challenges you to make wise choices and develop Christ-like character",
        "Encourages Spirit-led living, helping you overcome the flesh",
        "Fosters a deeper understanding of spiritual growth and maturity",
      ],
    },
    type: "Bible Board Game",
    image: fleshandspirit,
  },
  {
    title: "Overcomers",
    description: {
      title: "Join the battle for spiritual victory! Players will discover:",
      body: [
        "How to conquer sin and Satan's stronghold",
        "7 powerful principles for victorious Christian living",
        "Soul-winning adventure",
      ],
    },
    type: "Bible Board Game",
    image: overcomers,
  },
  {
    title: "Love City",
    description: {
      title:
        "Live out your faith in a city that needs love! This game encourages:",
      body: [
        "Practical Christian living: visit the sick, help the poor, and give to God",
        "Selfless acts of kindness: experience the joy of serving others",
        "Sharing Christ's love with those around you",
      ],
    },
    type: "Bible Board Game",
    image: lovecity,
  },
  {
    title: "Card Games",
    description: {
      title:
        "Equip for Battle, Empower for Evangelism. Get ready to engage in epic spiritual battles and emerge victorious for Christ! Our card games are designed to:",
      body: [
        "Equip you with powerful strategies to overcome temptations and spiritual attacks from the kingdom of darkness",
        "Empower you with God's armour and mighty power to withstand the enemy's assaults",
        "Sharpen your evangelism skills with effective soul-winning strategies",
      ],
    },
    type: "Bible Card Games",
    image: cardgames,
  },

  {
    title: "Children's Gospel Tract",
    description: {
      title:
        "A child-friendly gospel presentation designed to clearly communicate salvation.",
      body: [
        "Simple and engaging message of new life in Christ",
        "Colorful illustrations for easy understanding",
      ],
    },
    type: "Gospel Tracts",
    isNewRelease: true,
    image: gospelTract,
  },

  {
    title: "Visual Aids Training Kit",
    description: {
      title:
        "A complete visual teaching toolkit to enhance children's ministry lessons.",
      body: [
        "Illustrated teaching aids and activity sheets",
        "Structured lesson guidance for teachers",
      ],
    },
    type: "Training Material",
    isNewRelease: true,
    image: visualAids,
  },

  {
    title: "Holy Spirit Lesson Flashcards",
    description: {
      title:
        "Engaging flashcards designed to teach children about the Holy Spirit.",
      body: [
        "Biblical truths made simple and memorable",
        "Perfect for classroom and outreach settings",
      ],
    },
    type: "Flashcards",
    isNewRelease: true,
    image: holySpiritFlashcards,
  },

  {
    title: "Holy Spirit Lesson Teacher's Manual",
    description: {
      title:
        "A comprehensive guide to teaching children about the Holy Spirit.",
      body: [
        "Structured lesson plans and teaching notes",
        "Scripture references and practical applications",
      ],
    },
    type: "Teacher's Manual",
    isNewRelease: true,
    image: holySpiritManual,
  },

  {
    title: "Salvation & Discipleship Flashcards",
    description: {
      title:
        "Visual flashcards that explain salvation and foundational discipleship truths.",
      body: [
        "Clear gospel teaching for young learners",
        "Great for Bible clubs and outreach",
      ],
    },
    type: "Flashcards",
    isNewRelease: true,
    image: salvationFlashcards,
  },

  {
    title: "Salvation & Discipleship Lessons - Teacher's Manual",
    description: {
      title:
        "A structured curriculum for teaching salvation and discipleship principles.",
      body: [
        "Step-by-step lesson breakdown",
        "Practical tools for effective children's ministry",
      ],
    },
    type: "Teacher's Manual",
    isNewRelease: true,
    image: salvationManual,
  },

];
