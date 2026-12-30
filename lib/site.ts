import type { StaticImageData } from 'next/image';
import cnTower from '@/assets/images/cn-tower.webp';
import operaHouse from '@/assets/images/opera-house.webp';
import bigBen from '@/assets/images/big-ben.webp';
import goldenGate from '@/assets/images/golden-gate.webp';
import skyTower from '@/assets/images/sky-tower.webp';
import eiffelTower from '@/assets/images/eiffel-tower.webp';

/** Everything the client may want to change lives in this file. */
export const site = {
  name: 'Ariraj Consultancy',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.arirajconsultancy.com',
  description:
    'Student visas, immigration and PR, visitor visas, passport service and English coaching from one office in Alkapuri, Vadodara.',
  phone: { label: '+91 86719 69686', href: 'tel:+918671969686' },
  whatsapp: { label: '+91 99795 49958', number: '919979549958' },
  email: 'inquiry@arirajconsultancy.com',
  partnersEmail: 'partners@arirajconsultancy.com',
  address: '204, Harmony Complex, Nutan Bharat Society, opp. M.K. High School, Alkapuri, Vadodara 390006',
  mapQuery: 'Ariraj Consultancy, Harmony Complex, Nutan Bharat Society, Alkapuri, Vadodara',
};

export const whatsappLink = (message: string) =>
  `https://api.whatsapp.com/send?phone=${site.whatsapp.number}&text=${encodeURIComponent(message)}`;

export const directionsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

export const nav = [
  { label: 'Study abroad', href: '/#destinations' },
  { label: 'Visas', href: '/#services' },
  { label: 'Coaching', href: '/#coaching' },
  { label: 'How it works', href: '/#process' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/about#visit' },
];

export type Destination = {
  code: string;
  name: string;
  services: string;
  image: StaticImageData;
  alt: string;
  wide?: boolean;
  line: string;
  /** Set this once the country has its own page. */
  page?: string;
};

export const destinations: Destination[] = [
  { code: 'CAN', name: 'Canada', services: 'Study, PR, Visit', image: cnTower, alt: 'CN Tower, Toronto', line: 'One-year certificates to PhDs, plus Express Entry and provincial PR routes.', page: '/study-in-canada' },
  { code: 'AUS', name: 'Australia', services: 'Study, PR, Visit', image: operaHouse, alt: 'Sydney Opera House', wide: true, line: 'Admissions, PR and visitor visas, with IELTS and PTE coaching to match.' },
  { code: 'GBR', name: 'United Kingdom', services: 'Study, PR, Visit', image: bigBen, alt: 'Big Ben, London', line: 'University admissions, immigration and visits, with UKVI coaching in-house.' },
  { code: 'USA', name: 'United States', services: 'Study, PR, Visit', image: goldenGate, alt: 'Golden Gate Bridge, San Francisco', wide: true, line: 'University admissions, immigration and visitor visas, with TOEFL coaching in-house.' },
  { code: 'NZL', name: 'New Zealand', services: 'Study, PR, Visit', image: skyTower, alt: 'Sky Tower, Auckland', line: 'Study, immigration and visitor visas, from the first eligibility check to filing.' },
  { code: 'EUR', name: 'Europe', services: 'Study', image: eiffelTower, alt: 'Eiffel Tower, Paris', line: 'University admissions across Europe, with English coaching before you apply.' },
];

export const purposes = ['Study', 'Immigration / PR', 'Visit', 'Coaching', 'Passport'];

export const steps = [
  { title: 'Check you qualify', text: 'We look at your profile against the admission and visa rules first.' },
  { title: 'Know your documents', text: 'A clear list of what’s needed, and the format each one has to be in.' },
  { title: 'Gather them together', text: 'We guide you through collecting everything as per the guidelines.' },
  { title: 'Keep a plan B', text: 'If another visa or country suits you better, we show you the option.' },
  { title: 'File the application', text: 'We prepare it, submit it to the right authority and keep you updated.' },
  { title: 'Practise the interview', text: 'One-on-one preparation, so you walk in knowing what to expect.' },
];

/**
 * Student videos. The section on Home stays hidden while this list is empty.
 * Put files in /public/videos and add: { src: '/videos/name.mp4', poster: '/videos/name.jpg', title: 'Student name, Canada' }
 */
export const studentVideos: { src: string; poster?: string; title: string }[] = [];

export type Level = {
  name: string;
  band: number;
  big: string;
  sub: string;
  items: { title: string; text: string }[];
};

/** From the client's old website. Ask the client to confirm these before launch. */
export const canadaLevels: Level[] = [
  { name: 'Diploma', band: 6, big: '6.0 bands', sub: 'or the equivalent PTE Academic score', items: [
    { title: '12th standard, above 50%', text: 'For diplomas and advanced diplomas.' },
    { title: '12 years of schooling', text: 'Colleges in Quebec usually ask for 13.' },
    { title: 'Maths in 12th, for some courses', text: 'Certain science, technology and business programs need it.' } ] },
  { name: 'Bachelor’s', band: 6, big: '6.0 bands', sub: 'or the equivalent PTE Academic score', items: [
    { title: '12th standard, 70% or more', text: 'Aggregate marks for most bachelor’s degrees.' },
    { title: '12 years of schooling', text: 'Universities in Quebec ask for 13, though a strong record can still be considered.' },
    { title: 'Maths in 12th, for some courses', text: 'Certain science, technology and business programs need it.' } ] },
  { name: 'PG diploma', band: 6.5, big: '6.5 bands', sub: 'or the equivalent PTE Academic score', items: [
    { title: 'A finished degree', text: 'Post-graduate diplomas and certificates follow your bachelor’s.' },
    { title: 'One or two years', text: 'The usual length of a post-graduate diploma or certificate.' } ] },
  { name: 'Master’s', band: 7, big: '7.0 bands', sub: 'or the equivalent PTE score, where accepted', items: [
    { title: '16 years of education', text: 'A four-year degree like B.E. or B.Tech., or one more year after a three-year bachelor’s.' },
    { title: 'Work experience, sometimes', text: 'Some universities ask for it for an MBA or a master’s in IT.' } ] },
  { name: 'PhD', band: 0, big: 'Ask us', sub: 'Each university sets its own English score', items: [
    { title: 'A master’s in the same subject', text: 'Most universities ask for this. A few consider you without one in exceptional cases.' },
    { title: 'Four to seven years', text: 'The usual length of a Canadian doctorate.' } ] },
];

export const canadaCourses = [
  { name: 'Certificate', min: 1, max: 1, label: '1 year' },
  { name: 'Diploma', min: 2, max: 2, label: '2 years' },
  { name: 'Advanced diploma', min: 3, max: 3, label: '3 years' },
  { name: 'Fast-track diploma', min: 1, max: 2, label: '1 to 2 yrs' },
  { name: 'PG diploma or certificate', min: 1, max: 2, label: '1 to 2 yrs' },
  { name: 'Master’s degree', min: 1, max: 2, label: '1 to 2 yrs' },
  { name: 'M.Phil.', min: 2, max: 2, label: '2 years' },
  { name: 'PhD', min: 4, max: 7, label: '4 to 7 years' },
];

export const canadaFields = ['Software', 'Telecommunications', 'Aerospace engineering', 'Urban transport', 'Biotechnology', 'Environment', 'Mining technology'];
