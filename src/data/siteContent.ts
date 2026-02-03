interface TeamMember {
  name: string;
  position: string;
  bio: string;
  image: string;
  specialties: string[];
  education: string[];
  barAdmissions: string[];
}

interface PracticeArea {
  title: string;
  description: string;
  services: string[];
  icon: string;
}

interface ContactInfo {
  address: {
    street: string;
    suite: string;
    city: string;
    state: string;
    zip: string;
  };
  phones: string[];
  messaging: string;
  fax: string;
  emails: string[];
  hours: {
    weekday: string;
    weekend: string;
  };
}

interface SiteContent {
  firm: {
    name: string;
    tagline: string;
    description: string;
    founded: number;
    values: Array<{
      title: string;
      description: string;
    }>;
  };
  practiceAreas: PracticeArea[];
  team: TeamMember[];
  contact: ContactInfo;
}

const siteContent: SiteContent = {
  firm: {
    name: "Law Firm Template",
    tagline: "Dedicated to Excellence in Legal Representation",
    description: "A premier law firm dedicated to providing exceptional legal services with integrity and professionalism.",
    founded: 1995,
    values: [
      {
        title: "Integrity",
        description: "We maintain the highest ethical standards in all our dealings."
      },
      {
        title: "Excellence",
        description: "We strive for excellence in every aspect of our practice."
      },
      {
        title: "Client Focus",
        description: "Our clients' needs and objectives are our top priority."
      },
      {
        title: "Innovation",
        description: "We embrace innovative approaches to legal challenges."
      }
    ]
  },
  practiceAreas: [
    {
      title: "Family Law",
      description: "Comprehensive family law services including divorce, child custody, and support matters.",
      services: [
        "Divorce and Separation",
        "Child Custody and Support",
        "Alimony and Spousal Support",
        "Prenuptial Agreements",
      ],
      icon: "family"
    },
    {
      title: "Criminal Defense",
      description: "Aggressive defense representation for all types of criminal charges.",
      services: [
        "DUI/DWI Defense",
        "Drug Crimes",
        "White Collar Crimes",
        "Traffic Violations",
      ],
      icon: "gavel"
    },
    {
      title: "Personal Injury",
      description: "Dedicated representation for victims of accidents and injuries.",
      services: [
        "Car Accidents",
        "Slip and Fall",
        "Medical Malpractice",
        "Workplace Injuries",
      ],
      icon: "balance"
    },
    {
      title: "Estate Planning",
      description: "Comprehensive estate planning and probate services.",
      services: [
        "Wills and Trusts",
        "Power of Attorney",
        "Estate Administration",
        "Probate Litigation",
      ],
      icon: "document"
    }
  ],
  team: [
    {
      name: "Ava Patel",
      position: "Senior Partner",
      bio: "With more than 30 years of legal experience, Ava Patel is a local-born and raised attorney who has dedicated her career to serving our community. As a child support attorney for 20 years, she has handled countless cases where she's woken up in the middle of the night to help families in crisis. Ava's deep roots in the community and unwavering commitment to her clients have made her a trusted advocate for families throughout the region. Beyond her legal practice, Ava has served as a scout leader for both baseball and golf, mentoring young people and giving back to the community that has given her so much. Her unique combination of legal expertise and community involvement makes her exceptionally qualified to understand and address the needs of local families.",
      image: "/images/attorney-diverse-1.jpg",
      specialties: ["Child Support", "Family Law", "Criminal Defense", "Domestic Relations"],
      education: [
        "J.D., University of North Carolina School of Law",
        "B.A., Political Science, University of North Carolina"
      ],
      barAdmissions: [
        "North Carolina State Bar",
        "U.S. District Court, Eastern District of North Carolina"
      ]
    },
    {
      name: "Maya Lee",
      position: "Associate Attorney",
      bio: "Maya Lee brings fresh perspectives and innovative solutions to complex legal challenges, with a focus on family law and criminal defense.",
      image: "/images/attorney-diverse-2.jpg",
      specialties: ["Family Law", "Criminal Defense"],
      education: [
        "J.D., Law School",
        "B.A., University"
      ],
      barAdmissions: [
        "State Bar"
      ]
    },
    {
      name: "Sophia Martinez",
      position: "Associate Attorney",
      bio: "Sophia Martinez specializes in estate planning and probate matters, helping families secure their futures with compassion and expertise.",
      image: "/images/attorney-diverse-3.jpg",
      specialties: ["Estate Planning", "Probate"],
      education: [
        "J.D., Law School",
        "B.A., University"
      ],
      barAdmissions: [
        "State Bar"
      ]
    }
  ],
  contact: {
    address: {
      street: "201 Court Street",
      suite: "",
      city: "Louisburg",
      state: "NC",
      zip: "27596"
    },
    phones: ["9194966562"],
    messaging: "9197279018",
    fax: "9197291502",
    emails: ["julie.taglaw@gmail.com", "tagardnerjr@gmail.com"],
    hours: {
      weekday: "Monday - Thursday: 9:00 AM - 5:00 PM",
      weekend: "Friday - Sunday: Closed"
    }
  }
};

export default siteContent;