
import { ExperienceItem, SkillItem, EducationItem } from './types';

export const RESUME_LINK = "https://drive.google.com/file/d/1X9m-5tFzMeRZ9WlvzJFYjbjNroDKAZQq/view?usp=sharing";

export const SOCIAL_LINKS = {
  github: "https://github.com/4m17-6up74",
  linkedin: "https://www.linkedin.com/in/amit-kumar-gupta-14313a38a",
  instagram: "https://www.instagram.com/__awara_boy_amit?igsh=MW5xcGticTVjejRhYQ=="
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Consultant",
    company: "OCUBE SERVICES",
    period: "09/2025 – Present",
    location: "Gurgaon",
    tasks: [
      "Personal loan process explanation",
      "Eligibility & documentation guidance",
      "End-to-end loan processing",
      "Inbound & outbound calls",
      "Consistently achieving monthly sales targets"
    ]
  },
  {
    role: "Sales Executive",
    company: "IMMERGIX (RG Consultancy Pvt. Ltd.)",
    period: "12/2024 – 08/2025",
    location: "Gurgaon",
    tasks: [
      "Credit card sales for multiple banks",
      "Lead generation & professional follow-ups",
      "Detailed feature explanation & deal closures"
    ]
  },
  {
    role: "Sales Executive",
    company: "Anshivaan Future Vision Pvt. Ltd.",
    period: "03/2024 – 11/2024",
    location: "Gurgaon",
    tasks: [
      "American Express credit card sales",
      "Cold calling high-potential leads",
      "Document verification and customer onboarding"
    ]
  }
];

export const SKILLS: SkillItem[] = [
  { name: "Cold Calling", level: 95, category: "Sales" },
  { name: "Inbound & Outbound Calls", level: 90, category: "Sales" },
  { name: "Lead Generation", level: 85, category: "Sales" },
  { name: "Customer Satisfaction", level: 95, category: "General" },
  { name: "Loan Processing", level: 88, category: "General" },
  { name: "Credit Card Sales", level: 92, category: "Sales" },
  { name: "Cybersecurity", level: 40, category: "Cyber" }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "BCA",
    institution: "Amity University Online",
    period: "2025 – Pursuing"
  },
  {
    degree: "12th Standard",
    institution: "Bihar Board",
    period: "2023 – 2025"
  },
  {
    degree: "10th Standard",
    institution: "Bihar Board",
    period: "2022 – 2023"
  }
];

export const CONTACT_INFO = {
  name: "Amit Kumar Gupta",
  email: "guptaamitkumar744@gmail.com",
  phone: "+91 7667254637",
  location: "Delhi / Gurgaon, India"
};
