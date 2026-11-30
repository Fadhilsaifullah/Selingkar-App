import {
  Coffee,
  Dices,
  UtensilsCrossed,
  Volleyball,
} from "lucide-react";

import type { ActivityCategory, ActivityListing } from "@/types/activity";
import type { User, UserProfile } from "@/types/user";

// Prototype-only demo credentials. Used for sign-in checks in code and never written to storage.
export const DEMO_CREDENTIALS: ReadonlyArray<{
  label: string;
  email: string;
  password: string;
  userId: string;
}> = [
  {
    label: "User account",
    email: "user@selingkar.demo",
    password: "demo123",
    userId: "usr-demo-user",
  },
  {
    label: "Admin account",
    email: "admin@selingkar.demo",
    password: "demo123",
    userId: "usr-demo-admin",
  },
];

export const SEED_USERS: User[] = [
  {
    id: "usr-demo-user",
    email: "user@selingkar.demo",
    role: "user",
    status: "ACTIVE",
    onboardingStatus: "COMPLETED",
    createdAt: "2026-10-01T08:00:00.000Z",
  },
  {
    id: "usr-demo-admin",
    email: "admin@selingkar.demo",
    role: "admin",
    status: "ACTIVE",
    onboardingStatus: "COMPLETED",
    createdAt: "2026-10-01T08:00:00.000Z",
  },
];

export const SEED_PROFILES: UserProfile[] = [
  {
    userId: "usr-demo-user",
    fullName: "Raka Pratama",
    avatarInitials: "RP",
    dateOfBirth: "2002-04-15",
    gender: "male",
    area: "Sukolilo",
    interests: ["Padel", "Coffee", "Street food"],
    introduction:
      "Weekend padel player who loves finding new coffee spots around Surabaya.",
  },
  {
    userId: "usr-demo-admin",
    fullName: "SELINGKAR Admin",
    avatarInitials: "SA",
    dateOfBirth: null,
    gender: null,
    area: null,
    interests: [],
    introduction: "Operations administrator for the SELINGKAR demo.",
  },
];

export const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  {
    id: "padel",
    name: "Padel",
    description:
      "Doubles rallies on the court. Great for active, competitive groups.",
    icon: Volleyball,
    gradient: "from-violet-500 to-purple-700",
  },
  {
    id: "billiard",
    name: "Billiard",
    description:
      "Relaxed table games with friendly rivalry and easy conversation.",
    icon: Dices,
    gradient: "from-purple-600 to-indigo-800",
  },
  {
    id: "ngopi-nongkrong",
    name: "Ngopi & Nongkrong",
    description:
      "Unhurried coffee and conversation to get to know your group.",
    icon: Coffee,
    gradient: "from-amber-500 to-purple-600",
  },
  {
    id: "kulineran",
    name: "Kulineran",
    description:
      "Explore Surabaya's local food scene together, one stop at a time.",
    icon: UtensilsCrossed,
    gradient: "from-rose-500 to-purple-600",
  },
];

export const SURABAYA_AREAS = [
  "Sukolilo",
  "Mulyorejo",
  "Gubeng",
  "Tegalsari",
  "Wonokromo",
  "Rungkut",
  "Surabaya Barat",
] as const;

export const ACTIVITY_INTERESTS = [
  "Padel",
  "Billiard",
  "Coffee",
  "Street food",
  "Local cuisine",
  "Casual hangout",
] as const;

// Demo activity listings. Venues and schedules are fictional demonstration data.
export const SEED_ACTIVITIES: ActivityListing[] = [
  {
    id: "act-padel-01",
    title: "Evening Padel Doubles",
    categoryId: "padel",
    description:
      "Friendly doubles matches for intermediate players. Bring your own racket or rent at the venue.",
    area: "Sukolilo",
    location: "Demo Padel Court, Sukolilo",
    schedule: "Saturday, 17:00 - 19:00",
    estimatedBudget: 75000,
    groupCapacity: 4,
    currentParticipants: 2,
    status: "FILLING",
    notes: "Wear non-marking shoes. Water provided.",
  },
  {
    id: "act-padel-02",
    title: "Sunday Morning Padel Rally",
    categoryId: "padel",
    description:
      "Casual rally session for all skill levels. Perfect for beginners who want to learn the game.",
    area: "Rungkut",
    location: "Demo Sports Center, Rungkut",
    schedule: "Sunday, 08:00 - 10:00",
    estimatedBudget: 60000,
    groupCapacity: 6,
    currentParticipants: 3,
    status: "FILLING",
    notes: "Racket rental available for Rp20.000.",
  },
  {
    id: "act-billiard-01",
    title: "Weeknight Billiard Meetup",
    categoryId: "billiard",
    description:
      "Relaxed billiard games with rotating partners. No experience needed, just come and play.",
    area: "Gubeng",
    location: "Demo Billiard Lounge, Gubeng",
    schedule: "Friday, 19:00 - 21:00",
    estimatedBudget: 50000,
    groupCapacity: 5,
    currentParticipants: 1,
    status: "OPEN",
    notes: null,
  },
  {
    id: "act-billiard-02",
    title: "Saturday Billiard Tournament",
    categoryId: "billiard",
    description:
      "Mini tournament format with small prizes. Sign up solo and get matched with a partner.",
    area: "Tegalsari",
    location: "Demo Pool Hall, Tegalsari",
    schedule: "Saturday, 14:00 - 17:00",
    estimatedBudget: 85000,
    groupCapacity: 6,
    currentParticipants: 6,
    status: "FULL",
    notes: "Tournament bracket provided on arrival.",
  },
  {
    id: "act-ngopi-01",
    title: "Morning Coffee Hop",
    categoryId: "ngopi-nongkrong",
    description:
      "Visit two specialty coffee shops in one morning. Great for slow conversations and new friendships.",
    area: "Mulyorejo",
    location: "Demo Coffee District, Mulyorejo",
    schedule: "Saturday, 09:00 - 12:00",
    estimatedBudget: 40000,
    groupCapacity: 4,
    currentParticipants: 0,
    status: "OPEN",
    notes: "Budget covers coffee at both stops.",
  },
  {
    id: "act-ngopi-02",
    title: "Sunset Nongkrong Session",
    categoryId: "ngopi-nongkrong",
    description:
      "Chill evening hangout at a rooftop cafe. Talk, laugh, and unwind after a long week.",
    area: "Surabaya Barat",
    location: "Demo Rooftop Cafe, Surabaya Barat",
    schedule: "Friday, 16:30 - 18:30",
    estimatedBudget: 35000,
    groupCapacity: 5,
    currentParticipants: 2,
    status: "FILLING",
    notes: "Outdoor seating, weather permitting.",
  },
  {
    id: "act-ngopi-03",
    title: "Study Break Coffee Circle",
    categoryId: "ngopi-nongkrong",
    description:
      "Take a break from studying with a casual coffee circle. Bring your notes or just yourself.",
    area: "Sukolilo",
    location: "Demo Campus Cafe, Sukolilo",
    schedule: "Wednesday, 15:00 - 17:00",
    estimatedBudget: 25000,
    groupCapacity: 4,
    currentParticipants: 1,
    status: "OPEN",
    notes: "Student discount available.",
  },
  {
    id: "act-kuliner-01",
    title: "Sate & Seafood Food Tour",
    categoryId: "kulineran",
    description:
      "Explore Surabaya's famous sate and seafood spots. Three stops, lots of sharing, lots of flavor.",
    area: "Wonokromo",
    location: "Demo Food Street, Wonokromo",
    schedule: "Saturday, 18:00 - 21:00",
    estimatedBudget: 80000,
    groupCapacity: 6,
    currentParticipants: 4,
    status: "FILLING",
    notes: "Come hungry. Vegetarian options limited.",
  },
  {
    id: "act-kuliner-02",
    title: "Late Night Street Food Run",
    categoryId: "kulineran",
    description:
      "Hit the best late-night food stalls in town. From meatballs to desserts, a full culinary adventure.",
    area: "Gubeng",
    location: "Demo Night Market, Gubeng",
    schedule: "Friday, 21:00 - 23:00",
    estimatedBudget: 55000,
    groupCapacity: 5,
    currentParticipants: 0,
    status: "OPEN",
    notes: "Bring cash, stalls do not accept cards.",
  },
  {
    id: "act-kuliner-03",
    title: "Brunch & Local Delicacies",
    categoryId: "kulineran",
    description:
      "Weekend brunch featuring East Javanese specialties. A relaxed food experience for food lovers.",
    area: "Tegalsari",
    location: "Demo Brunch Spot, Tegalsari",
    schedule: "Sunday, 10:00 - 12:30",
    estimatedBudget: 65000,
    groupCapacity: 4,
    currentParticipants: 2,
    status: "FILLING",
    notes: null,
  },
];
