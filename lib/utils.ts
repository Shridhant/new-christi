import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_CIRC = [0.76, 0, 0.24, 1] as const;
export const SCHOOL_NAME = "Christina Memorial Higher Secondary School";
export const CAMPUS_IMAGE_URL =
  "https://files.yappe.in/place/full/christina-memorial-hr-sec-school-7731447.webp";
export const STUDENTS_IMAGE_URL =
  "https://morungexpress.com/sites/default/files/field/image/AWARDEE.jpg";

export const STATS = [
  { value: 449, suffix: "+", label: "Students Enrolled" },
  { value: 13, suffix: "+", label: "Dedicated Faculty" },
  { value: 1998, suffix: "", label: "Year Founded" },
  { value: 27, suffix: "+", label: "Years of Excellence" },
];

export const PILLARS = [
  {
    id: "academics",
    label: "Academics",
    title: "Academic Excellence",
    description:
      "Christina Memorial Higher Secondary School takes pride in delivering high-quality education that nurtures intellectual curiosity, critical thinking, and confidence. Our academic program is designed to challenge and support students while helping them grow into capable, thoughtful learners ready for the future.",
    image: STUDENTS_IMAGE_URL,
    alt: "Students engaged in class",
  },
  {
    id: "school-life",
    label: "School Life",
    title: "Vibrant School Life",
    description:
      "School life at Christina Memorial Higher Secondary School is built around a caring and vibrant community where students are encouraged to explore their interests, develop confidence, and grow in character alongside their studies.",
    image: CAMPUS_IMAGE_URL,
    alt: "School campus and student life",
  },
  {
    id: "sports",
    label: "Sports",
    title: "Sports & Life Skills",
    description:
      "Sports and co-curricular activities play an important role in student development at Christina Memorial Higher Secondary School. Through teamwork, discipline, and participation, students build resilience and life skills that complement classroom learning.",
    image: STUDENTS_IMAGE_URL,
    alt: "Students participating in activities",
  },
];

export const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Registration",
    description:
      "Registration is only through Admission Forms available at the school office from 8:30 AM to 2:30 PM, Monday to Friday. Please check with the school office regarding Saturday operations.",
  },
  {
    step: "02",
    title: "Submission of Admission Form and Documents",
    description:
      "Please refer to the Checklist of Documents attached with the Admission Form and submit all documents within the due date stated. Admission forms are processed on a first-come, first-served basis, so early submission is advised.",
  },
  {
    step: "03",
    title: "Entrance Test & Interaction",
    description:
      "Preschool & LKG applicants attend an interaction with both parents. UKG to Class 8 applicants sit a written test in English Grammar and Mathematics (paper based at the applicant's current class level), followed by an interaction assessing etiquette, communication, and critical thinking. Parents of eligible applicants are invited for an interaction with a head of school.",
  },
  {
    step: "04",
    title: "Offer of Admission",
    description:
      "An offer of admission is given to selected applicants and must be confirmed with full payment of the Admission Fee within 3 working days. Parents must accept the terms and conditions of admission. The school reserves the right to offer the seat to the next candidate if payment is not received within the stated time.",
  },
];

export const GALLERY_IMAGES = [
  {
    src: "/gallery/christina-gallery-1.jpg",
    full: "/gallery/christina-gallery-1.jpg",
    alt: "Children at Christina Memorial Higher Secondary School during an outdoor activity",
  },
  {
    src: "/gallery/christina-gallery-2.jpg",
    full: "/gallery/christina-gallery-2.jpg",
    alt: "Students posing together on the school field",
  },
  {
    src: "/gallery/christina-gallery-3.jpg",
    full: "/gallery/christina-gallery-3.jpg",
    alt: "Students playing in the school courtyard",
  },
  {
    src: "/gallery/christina-gallery-4.jpg",
    full: "/gallery/christina-gallery-4.jpg",
    alt: "Young students smiling with balloons on campus",
  },
  {
    src: "/gallery/christina-gallery-5.jpg",
    full: "/gallery/christina-gallery-5.jpg",
    alt: "Students celebrating together under the covered assembly area",
  },
  {
    src: "/gallery/christina-gallery-6.jpg",
    full: "/gallery/christina-gallery-6.jpg",
    alt: "Students lined up on the field for a race activity",
  },
];

export const LOGO_URL = "/christina-memorial-logo.png";
