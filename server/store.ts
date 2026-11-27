import fs from 'node:fs/promises';
import path from 'node:path';
import type {
  ActivityLogEntry,
  CmsAdminData,
  CmsPublicData,
  CustomContentBlock,
  FounderProfile,
  JourneyDay,
  MediaAsset,
  NgoProfile,
  PageSection,
  ProjectDoc,
  SiteSettings,
  TeamMember,
} from '../src/types/cms.ts';

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  passwordSalt: string;
  recoveryHash: string;
  recoverySalt: string;
  createdAt: string;
}

export interface DatabaseSchema {
  adminUsers: AdminUserRecord[];
  siteSettings: SiteSettings;
  ngoProfile: NgoProfile;
  founderProfile: FounderProfile;
  pageSections: PageSection[];
  customBlocks: CustomContentBlock[];
  journeyDays: JourneyDay[];
  mediaAssets: MediaAsset[];
  teamMembers: TeamMember[];
  galleryCategories: string[];
  projectDoc: ProjectDoc;
  activityLog: ActivityLogEntry[];
}

const DATA_DIR = path.resolve('data');
const DB_FILE = path.join(DATA_DIR, 'cms-database.json');
export const UPLOADS_DIR = path.resolve('uploads');

const nowIso = () => new Date().toISOString();

function createInitialDatabase(): DatabaseSchema {
  const created = nowIso();
  return {
    adminUsers: [],
    siteSettings: {
      siteTitle: "People's Peace Foundation — A Journey of Service",
      siteTagline: 'BBA Community Service Field Project · Jabalpur',
      logoUrl: '/assets/aistudio/WhatsApp_Image_2026-11-14_at_11.16.16_PM_86f7a3d5.jpeg',
      faviconUrl: '',
      footerDescription:
        'A student field-project documentary journal recording seven days of learning, observation, and community service engagement in Jabalpur, Madhya Pradesh.',
      disclaimer:
        'Academic Project Disclaimer: This website is an educational BBA Community Service Field Project created by students for academic documentation. It does not claim official endorsement, representation, or ownership by People\'s Peace Foundation.',
      locationText: 'Jabalpur, Madhya Pradesh, India',
      contactEmail: 'soumkkhurasiya9300@gmail.com',
      contactPhone: '6263224740',
      contactAddress: 'Gohalpur, Jabalpur, Madhya Pradesh',
      socialLinks: {
        instagram: '',
        facebook: '',
        youtube: '',
        website: '',
      },
      seoTitle: "People's Peace Foundation — A Journey of Service",
      seoDescription:
        'BBA Community Service Field Project documenting animal welfare observations, field visits, and student reflections in Jabalpur, Madhya Pradesh.',
      copyrightText:
        '© 2026 BBA Community Service Field Project · Jabalpur, Madhya Pradesh.',
    },
    ngoProfile: {
      name: "People's Peace Foundation",
      establishedYear: '2014',
      establishedNote: 'Subject to confirmation with NGO records',
      location: 'Jabalpur, Madhya Pradesh',
      focusSummary: 'Animal Welfare and Community Support',
      introduction:
        "People's Peace Foundation is an animal-welfare organization based in Jabalpur, Madhya Pradesh. As part of our BBA Community Service Field Project, we spent seven days observing daily care routines, community outreach, and compassionate grassroots assistance.",
      missionStatement:
        'Understanding how steady compassion, local awareness, and shared civic responsibility sustain community animal welfare.',
      storyHeading: 'Where Compassion Began',
      storyContent:
        "The foundation's journey began with the founder's care for her own two dogs, one an Indie dog and the other a Saint Bernard. Her efforts gradually extended towards feeding and helping other animals in need.\n\nOver time, this personal act of compassion developed into broader involvement in animal welfare across Jabalpur.",
      storyNote:
        'Editorial summary prepared for academic documentation; wording remains editable and subject to final review.',
      environmentNote:
        'Observations of the daily shelter atmosphere, feeding spaces, and quiet care routines documented during our field visit (photographs to be uploaded by administrator).',
      heroImageId: 'media-about-care',
      storyImageId: 'media-ngo-story',
      areasOfWork: [
        {
          id: 'area-1',
          title: 'Animal Rescue and Assistance',
          description:
            'Responding to community calls regarding injured, distressed, or vulnerable street animals requiring timely help.',
          confirmed: true,
        },
        {
          id: 'area-2',
          title: 'Food and Shelter',
          description:
            'Regular feeding routines and safe resting spaces supporting recovery and day-to-day nourishment.',
          confirmed: true,
        },
        {
          id: 'area-3',
          title: 'Veterinary Support',
          description:
            'Coordinating basic medical attention, first-aid care, and veterinary consultation when required.',
          confirmed: true,
        },
        {
          id: 'area-4',
          title: 'Animal Care',
          description:
            'Patient daily monitoring, cleanliness, hydration, and gentle rehabilitation practices.',
          confirmed: true,
        },
        {
          id: 'area-5',
          title: 'Community Awareness',
          description:
            'Encouraging humane coexistence and neighborhood participation in caring for local animals.',
          confirmed: true,
        },
      ],
      workingProcess: [
        {
          id: 'step-1',
          step: 1,
          title: 'Identification of Animal in Need',
          description: 'Information received from local residents, volunteers, or direct field observation.',
        },
        {
          id: 'step-2',
          step: 2,
          title: 'Rescue or Assistance Arrangements',
          description: 'Coordinating safe handling, transport, or on-site support depending on urgency.',
        },
        {
          id: 'step-3',
          step: 3,
          title: 'Initial Assessment',
          description: 'Observing physical condition, hydration, injury severity, and immediate comfort needs.',
        },
        {
          id: 'step-4',
          step: 4,
          title: 'Veterinary Assistance When Required',
          description: 'Seeking professional medical care, dressing, or treatment guidance.',
        },
        {
          id: 'step-5',
          step: 5,
          title: 'Food, Shelter and Daily Care',
          description: 'Providing nutritious meals, clean water, and a calm space for rest and recovery.',
        },
        {
          id: 'step-6',
          step: 6,
          title: 'Ongoing Observation and Support',
          description: 'Continued follow-up until the animal stabilizes or safely returns to its surroundings.',
        },
      ],
      workingProcessDisclaimer:
        'Note: This sequence is a general description of the observed field process for academic study, not an official NGO standard operating procedure.',
      verifiedStats: [],
    },
    founderProfile: {
      name: 'Ms. Amarjeet Kaur',
      nameNote: 'Editable; confirm official spelling prior to final submission',
      role: 'Founder',
      imageId: 'media-founder-portrait',
      biography:
        'Founder of People\'s Peace Foundation in Jabalpur, Madhya Pradesh. Profile biography ready to be updated with verified details from field interviews.',
      motivation:
        'Inspired by everyday empathy—beginning with caring for her own Indie dog and Saint Bernard, and expanding outward to feed and assist vulnerable animals in the community.',
      contributions:
        'Leading grassroots animal-welfare coordination, daily care routines, and community sensitization efforts documented during the seven-day BBA field visit.',
    },
    pageSections: [
      {
        id: 'sec-hero',
        key: 'hero',
        label: 'Hero Section',
        kicker: 'Community Service Field Project',
        heading: "People's Peace Foundation",
        subheading: 'A Journey of Service, Compassion and Responsibility.',
        description:
          "A field-based learning experience exploring the importance of animal welfare, community participation, social responsibility, and compassionate action through our engagement with People's Peace Foundation in Jabalpur.",
        primaryButtonText: 'Explore Our Journey',
        primaryButtonLink: '/journey',
        secondaryButtonText: 'Discover the Foundation',
        secondaryButtonLink: '/about',
        imageId: 'media-hero-sanctuary',
        layout: 'default',
        isEnabled: true,
        displayOrder: 1,
      },
      {
        id: 'sec-intro',
        key: 'intro',
        label: 'NGO Introduction',
        kicker: 'Understanding the Foundation',
        heading: 'Compassion in Action',
        subheading: 'Understanding the Foundation Behind the Work.',
        description:
          "Our seven-day BBA field engagement introduced us to the grassroots realities of animal welfare in Jabalpur—observing how consistent everyday care bridges empathy and organized community action.",
        primaryButtonText: 'Read Foundation Story',
        primaryButtonLink: '/about',
        secondaryButtonText: '',
        secondaryButtonLink: '',
        imageId: 'media-about-care',
        layout: 'default',
        isEnabled: true,
        displayOrder: 2,
      },
      {
        id: 'sec-journey',
        key: 'journey',
        label: 'Our Journey (7 Days)',
        kicker: 'Field Journal',
        heading: 'Seven Days of Learning and Experience',
        subheading: 'Day-by-Day Chronicle',
        description:
          'Every day of our field project offered an opportunity to observe, understand, and learn from real-world community service activities.',
        primaryButtonText: 'View Full Timeline',
        primaryButtonLink: '/journey',
        secondaryButtonText: '',
        secondaryButtonLink: '',
        imageId: null,
        layout: 'default',
        isEnabled: true,
        displayOrder: 3,
      },
      {
        id: 'sec-featured',
        key: 'featured',
        label: 'Featured Memories',
        kicker: 'Visual Archive',
        heading: 'Moments That Tell Our Story',
        subheading: 'Editorial Highlights',
        description:
          'Selected visual frames from our field journal. Replace placeholder frames with verified field photographs in the Admin Media Manager.',
        primaryButtonText: 'Open Full Gallery',
        primaryButtonLink: '/gallery',
        secondaryButtonText: '',
        secondaryButtonLink: '',
        imageId: null,
        layout: 'featured',
        isEnabled: false,
        displayOrder: 4,
      },
      {
        id: 'sec-mission',
        key: 'mission',
        label: 'Mission & Activities',
        kicker: 'Observed Pillars',
        heading: 'Small Actions. Meaningful Change.',
        subheading: 'Community Welfare',
        description:
          'Understanding how compassion, responsibility, and consistent efforts contribute to community welfare.',
        primaryButtonText: 'Explore Areas of Work',
        primaryButtonLink: '/about',
        secondaryButtonText: '',
        secondaryButtonLink: '',
        imageId: null,
        layout: 'default',
        isEnabled: true,
        displayOrder: 5,
      },
      {
        id: 'sec-video',
        key: 'video',
        label: 'Video Documentary',
        kicker: 'Experiences in Motion',
        heading: 'Beyond Photographs — Experiences in Motion',
        subheading: 'Documentary Reels',
        description:
          'Field recordings, interviews, and reflections captured across seven days of service.',
        primaryButtonText: 'Watch in Gallery',
        primaryButtonLink: '/gallery?tab=videos',
        secondaryButtonText: '',
        secondaryButtonLink: '',
        imageId: 'media-doc-still',
        layout: 'default',
        isEnabled: true,
        displayOrder: 6,
      },
      {
        id: 'sec-closing',
        key: 'closing',
        label: 'Closing Statement',
        kicker: 'Project Reflection',
        heading:
          'A journey that taught us the meaning of responsibility, empathy and service.',
        subheading: 'Closing Reflection',
        description:
          'Real learning begins when we step beyond classrooms and understand the world around us.',
        primaryButtonText: 'Explore Our Experience',
        primaryButtonLink: '/project',
        secondaryButtonText: '',
        secondaryButtonLink: '',
        imageId: 'media-field-nature',
        layout: 'default',
        isEnabled: true,
        displayOrder: 7,
      },
    ],
    customBlocks: [],
    journeyDays: [
      {
        dayNumber: 1,
        slug: 'day-1',
        title: 'Understanding the Foundation',
        date: 'Date Pending (Editable)',
        location: 'Jabalpur, Madhya Pradesh',
        introduction:
          'Placeholder introduction: Orientation session to understand the background, purpose, and daily routine of the foundation.',
        experience:
          'Placeholder field narrative: Document your arrival, initial briefing, shelter layout observations, and conversations during Day 01 via the Admin Journey Manager.',
        imagePosition: 'right',
        galleryLayout: 'masonry',
        featuredImageId: 'media-day-1-visit',
        observations:
          "- Visited People's Peace Foundation and its animal-care facilities.\n- Observed rescued dogs and cows receiving food, shelter, and medical care.\n- Noticed that around 4–5 caregivers assist with daily feeding, cleaning, and medication.\n- Visited another shelter near Civil Lines Veterinary Hospital, managed by Mannu Panday.\n- Observed injured, disabled, blind, deaf, and critically ill dogs requiring special attention.\n- Noticed the use of Instagram for animal-welfare awareness and public communication.\n- Observed that both shelters depend heavily on personal financial contributions and support.",
        learnings:
          '- Animal welfare requires continuous care, patience, and responsibility.\n- Every rescued animal has different medical and nutritional needs.\n- Proper coordination between caregivers, volunteers, and shelter managers is essential.\n- Financial resources play a major role in maintaining daily NGO operations.\n- Social media can help spread awareness and encourage public participation.\n- Practical field visits provide a better understanding of how NGOs function.',
        managementConcepts:
          '- Human Resource Management: Allocation of caregivers for feeding, cleaning, and animal care.\n- Financial Management: Managing daily expenses through personal contributions and available resources.\n- Operational Management: Maintaining regular routines for food, shelter, hygiene, and medication.\n- Coordination: Cooperation between different shelters, volunteers, and management.\n- Communication Management: Using social media platforms to create awareness and reach people.\n- Resource Management: Proper utilisation of available manpower, medicines, food, and facilities.',
        reflection:
          'Add personal student reflection for Day 01 in the Admin Dashboard.',
        isPlaceholder: true,
        isPublished: true,
        updatedAt: created,
      },
      {
        dayNumber: 2,
        slug: 'day-2',
        title: 'The Founder and Her Vision',
        date: 'Date Pending (Editable)',
        location: 'Jabalpur, Madhya Pradesh',
        introduction:
          'Placeholder introduction: Learning about the founder’s personal motivation, early beginnings, and vision for animal welfare.',
        experience:
          'Placeholder field narrative: Record interview highlights, background stories, and daily operational values observed on Day 02.',
        imagePosition: 'left',
        galleryLayout: 'two-column',
        featuredImageId: 'media-day-2-vision',
        observations:
          "- Learned about the journey of founder Ms. Amarjeet Kaur and the establishment of People's Peace Foundation in 2014.\n- Discovered how her journey began with caring for her two dogs, Indie and Saint Bernard.\n- Observed how feeding one hungry stray dog gradually developed into a larger animal-welfare initiative.\n- Visited a property proposed for the development of an animal shelter.\n- Interacted with team members involved in different activities of the NGO.\n- Observed Prashant handling video creation and Shubham managing video editing.\n- Learned that the founder personally manages financial transactions and payments.\n- Discussed video promotion and future development plans for the NGO.",
        learnings:
          '- A social initiative can grow from a small act of kindness into an organised organisation.\n- Leadership requires dedication, responsibility, and long-term commitment.\n- Teamwork allows different activities to be managed more efficiently.\n- Digital media and video content play an important role in NGO promotion.\n- Financial planning is essential for managing daily operations and future expansion.\n- Proper planning is necessary before developing a new shelter facility.',
        managementConcepts:
          "- Leadership Management: The founder's personal involvement in guiding and managing NGO activities.\n- Human Resource Management: Distribution of responsibilities among team members according to their skills.\n- Financial Management: Direct handling of payments and financial responsibilities by the founder.\n- Project Management: Initial planning and discussion regarding the proposed animal shelter.\n- Digital Marketing: Use of video creation, editing, and social media for awareness and promotion.\n- Team Coordination: Collaboration between the founder, video creators, editors, and other contributors.",
        reflection:
          'Add personal student reflection for Day 02 in the Admin Dashboard.',
        isPlaceholder: true,
        isPublished: true,
        updatedAt: created,
      },
      {
        dayNumber: 3,
        slug: 'day-3',
        title: 'Field Visits and Community Challenges',
        date: 'Date Pending (Editable)',
        location: 'Jabalpur, Madhya Pradesh',
        introduction:
          'Placeholder introduction: Observing on-ground field conditions, neighborhood interactions, and practical rescue challenges.',
        experience:
          'Placeholder field narrative: Document field locations visited, community responses, and logistical realities observed on Day 03.',
        imagePosition: 'right',
        galleryLayout: 'featured',
        featuredImageId: 'media-day-3-profile',
        observations:
          '- Participated in field visits related to reported animal-welfare complaints.\n- Visited locations where concerns regarding animal cruelty had been reported by local residents.\n- Observed how the NGO responds to complaints received from the public.\n- Visited a shelter in the Bhang Talaiya area of Jabalpur following a complaint.\n- Understood the importance of collecting proper information and evidence before taking action.\n- Observed the challenges involved in investigating animal-welfare issues at different locations.\n- Learned how public complaints help NGOs identify animals requiring attention or assistance.',
        learnings:
          '- Every animal-cruelty complaint requires proper investigation and verification.\n- Public participation plays an important role in identifying animal-welfare problems.\n- Field visits help NGOs understand the actual situation beyond reported information.\n- Evidence and documentation are important when handling sensitive complaints.\n- Patience and responsible communication are necessary during investigations.\n- Animal-welfare organisations must remain alert and prepared to respond to complaints.',
        managementConcepts:
          '- Complaint Management: Receiving, understanding, and responding to animal-welfare complaints.\n- Field Operations: Conducting on-site visits to assess reported situations.\n- Decision-Making: Evaluating available information before deciding on further action.\n- Coordination Management: Working with local residents and team members during investigations.\n- Risk Management: Considering personal safety and potential challenges during field visits.\n- Documentation: Collecting relevant information and evidence for proper record-keeping.',
        reflection:
          'Add personal student reflection for Day 03 in the Admin Dashboard.',
        isPlaceholder: true,
        isPublished: true,
        updatedAt: created,
      },
      {
        dayNumber: 4,
        slug: 'day-4',
        title: 'Veterinary Awareness and Learning',
        date: 'Date Pending (Editable)',
        location: 'Jabalpur, Madhya Pradesh',
        introduction:
          'Placeholder introduction: Understanding basic animal health, nutrition, hygiene, and veterinary coordination.',
        experience:
          'Placeholder field narrative: Record care procedures, feeding schedules, and medical coordination observed during Day 04.',
        imagePosition: 'left',
        galleryLayout: 'portrait',
        featuredImageId: 'media-day-4-vet',
        observations:
          '- Attended an informative session with veterinary doctor Dr. Shashank Vishwakarma.\n- Learned about rabies, its causes, symptoms, and methods of transmission.\n- Understood the importance of immediate medical attention after an animal bite.\n- Observed and learned about basic first-aid materials used in animal care.\n- Gained knowledge about Parvovirus, particularly its impact on puppies and dogs.\n- Learned about different dog vaccines, including Puppy DP, 7-in-1, and 9-in-1.\n- Understood the importance of timely vaccination and preventive healthcare.\n- Participated in the session and received a certificate of participation.',
        learnings:
          '- Rabies is a serious viral disease that can affect both animals and humans.\n- Immediate wound washing and timely medical consultation are essential after an animal bite.\n- Parvovirus can be particularly dangerous for puppies.\n- Vaccination plays a major role in preventing serious infectious diseases.\n- Basic first-aid knowledge helps in responding to animal emergencies.\n- Regular veterinary check-ups are important for maintaining animal health.\n- Professional veterinary guidance is essential for safe and effective animal treatment.',
        managementConcepts:
          '- Healthcare Management: Understanding the importance of organised medical care for rescued animals.\n- Preventive Management: Using vaccination and regular health check-ups to prevent diseases.\n- Emergency Management: Understanding the importance of timely responses to animal-bite and medical emergencies.\n- Resource Management: Maintaining essential first-aid materials, medicines, and vaccines.\n- Expert Coordination: Working with qualified veterinary professionals for medical guidance.\n- Awareness Management: Educating volunteers and team members about animal diseases and preventive healthcare.',
        reflection:
          'Add personal student reflection for Day 04 in the Admin Dashboard.',
        isPlaceholder: true,
        isPublished: true,
        updatedAt: created,
      },
      {
        dayNumber: 5,
        slug: 'day-5',
        title: 'Animal Care, Feeding & Daily Shelter Management',
        date: 'Date Pending (Editable)',
        location: 'Jabalpur, Madhya Pradesh',
        introduction:
          'Placeholder introduction: Hands-on assistance with daily care routines and structured observation notes.',
        experience:
          'Placeholder field narrative: Document student participation, animal care tasks assisted, and team coordination on Day 05.',
        imagePosition: 'right',
        galleryLayout: 'masonry',
        featuredImageId: 'media-day-5-profile',
        observations:
          "- Understood the importance of maintaining a regular feeding schedule for rescued animals.\n- Identified the need for separate food arrangements according to animals' age, size, and health conditions.\n- Learned about maintaining cleanliness in feeding areas, resting spaces, and shelter surroundings.\n- Understood the importance of providing clean drinking water throughout the day.\n- Recognised that sick, injured, and recovering animals require additional care and attention.\n- Understood the role of caregivers in managing feeding, cleaning, and basic animal-care activities.\n- Identified the importance of monitoring animals' behaviour, appetite, and general health.",
        learnings:
          "- Proper nutrition and timely feeding are essential for animal health and recovery.\n- Different animals have different dietary and medical requirements.\n- Clean surroundings help reduce the risk of infections and diseases.\n- Regular observation helps identify changes in an animal's health.\n- Sick animals may require special diets, medication, and veterinary supervision.\n- Maintaining a consistent daily routine helps animals feel safe and comfortable.\n- Compassion, patience, and responsibility are essential qualities in animal care.",
        managementConcepts:
          "- Operational Management: Establishing daily schedules for feeding, cleaning, and animal care.\n- Resource Management: Managing food, drinking water, medicines, and cleaning materials efficiently.\n- Human Resource Management: Dividing responsibilities among caregivers and volunteers.\n- Health & Hygiene Management: Maintaining sanitation and reducing the risk of disease transmission.\n- Monitoring & Control: Regularly checking animals' food intake, behaviour, and health conditions.\n- Time Management: Ensuring that essential animal-care activities are completed on schedule.\n- Contingency Management: Making additional arrangements for injured, sick, or emergency cases.",
        reflection:
          'Add personal student reflection for Day 05 in the Admin Dashboard.',
        isPlaceholder: true,
        isPublished: true,
        updatedAt: created,
      },
      {
        dayNumber: 6,
        slug: 'day-6',
        title: 'Street Animal Vaccination & Preventive Healthcare',
        date: 'Date Pending (Editable)',
        location: 'Jabalpur, Madhya Pradesh',
        introduction:
          'Placeholder introduction: Interacting with residents and exploring awareness around compassionate coexistence.',
        experience:
          'Placeholder field narrative: Document outreach dialogues, public perceptions, and awareness efforts observed on Day 06.',
        imagePosition: 'left',
        galleryLayout: 'two-column',
        featuredImageId: 'media-day-6-profile',
        observations:
          '- Understood the need for regular vaccination of street dogs to prevent infectious diseases.\n- Identified rabies and canine parvovirus as important health concerns among dogs.\n- Studied the role of veterinary doctors in assessing animals before vaccination.\n- Understood how NGOs can identify unvaccinated street animals in different localities.\n- Recognised the importance of maintaining vaccination records and follow-up schedules.\n- Explored how awareness programmes can encourage responsible animal care.\n- Understood the need for proper vaccine storage and handling.',
        learnings:
          '- Vaccination is an essential part of preventive animal healthcare.\n- Rabies vaccination helps protect both animals and humans.\n- Puppies require special attention because they are vulnerable to infectious diseases.\n- Different vaccines provide protection against different diseases.\n- Veterinary guidance is necessary for selecting appropriate vaccines and schedules.\n- Proper documentation helps track vaccination history and future doses.\n- Community participation can improve the reach of animal-welfare initiatives.',
        managementConcepts:
          '- Programme Management: Planning and organising vaccination drives for street animals.\n- Healthcare Management: Coordinating with veterinary professionals for safe vaccination.\n- Resource Management: Arranging vaccines, medical supplies, and transportation.\n- Inventory Management: Maintaining proper vaccine storage and availability.\n- Record Management: Documenting vaccination dates, vaccine details, and follow-up requirements.\n- Human Resource Management: Assigning responsibilities to volunteers and caregivers.\n- Community Coordination: Creating awareness and encouraging public participation in vaccination initiatives.',
        reflection:
          'Add personal student reflection for Day 06 in the Admin Dashboard.',
        isPlaceholder: true,
        isPublished: true,
        updatedAt: created,
      },
      {
        dayNumber: 7,
        slug: 'day-7',
        title: 'Reflection and Learning',
        date: 'Date Pending (Editable)',
        location: 'Jabalpur, Madhya Pradesh',
        introduction:
          'Placeholder introduction: Concluding observations, gratitude, and synthesis of academic and personal takeaways.',
        experience:
          'Placeholder field narrative: Summarize the closing day interactions, final review with the foundation, and overall project reflection.',
        imagePosition: 'right',
        galleryLayout: 'full-width',
        featuredImageId: 'media-day-7-reflection',
        observations: 'Add verified Day 07 observations in the Admin Dashboard.',
        learnings: 'Add Day 07 student learnings in the Admin Dashboard.',
        managementConcepts:
          'Add holistic social responsibility & management synthesis.',
        reflection:
          'Add personal student reflection for Day 07 in the Admin Dashboard.',
        isPlaceholder: true,
        isPublished: true,
        updatedAt: created,
      },
    ],
    mediaAssets: [
      {
        id: 'media-day-1-visit',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-10-24_at_6.55.53_PM__1__8f2366e3.jpeg',
        mediaType: 'image',
        title: "Day 01 — Orientation at People's Peace Foundation",
        caption:
          "First-day field visit and orientation dialogue with Ms. Amarjeet Kaur at People's Peace Foundation, Jabalpur.",
        altText:
          "Day 01 orientation interaction with Ms. Amarjeet Kaur at People's Peace Foundation",
        description:
          "Verified Day 01 documentary photograph showing students meeting Ms. Amarjeet Kaur at the foundation.",
        category: 'Field Visits',
        journeyDay: 1,
        dateLabel: 'Day 01',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 42,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 1,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-2-vision',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-10-24_at_6.55.53_PM__3__a5ecc662.jpeg',
        mediaType: 'image',
        title: "Day 02 — The Founder's Vision & Field Interview",
        caption:
          "Documenting Ms. Amarjeet Kaur sharing the foundation's origin story and vision for animal welfare on Day 02.",
        altText:
          "Founder Ms. Amarjeet Kaur speaking during Day 02 documentary recording",
        description:
          "Verified Day 02 documentary photograph capturing the founder's interview in an outdoor setting.",
        category: 'Founder & Team',
        journeyDay: 2,
        dateLabel: 'Day 02',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 40,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 2,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-3-profile',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-14_at_10.08.55_PM_6715fa51.jpeg',
        mediaType: 'image',
        title: 'Day 03 — Media Interaction & Field Outreach',
        caption:
          "Ms. Amarjeet Kaur and the student team speaking with local media during Day 03 field outreach in Jabalpur.",
        altText:
          'Ms. Amarjeet Kaur and BBA students giving a field media interview on Day 03',
        description:
          'Verified Day 03 documentary profile photograph showing media interaction with the founder and student cohort.',
        category: 'Field Visits',
        journeyDay: 3,
        dateLabel: 'Day 03',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 28,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 3,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-3-field',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.04.24_PM_ee09489e.jpeg',
        mediaType: 'image',
        title: 'Day 03 — Student Team Field Visit',
        caption:
          'Student team during field visit outreach and community documentation in Jabalpur.',
        altText: 'Four BBA students standing together outdoors during a field visit',
        description:
          'Field documentation photograph showing students participating in the community outreach visit.',
        category: 'Field Visits',
        journeyDay: 3,
        dateLabel: 'Day 03',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'custom',
        focalX: 48,
        focalY: 36,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 3,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-3-shelter',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.04.27_PM_7bc4d8d1.jpeg',
        mediaType: 'image',
        title: 'Day 03 — Shelter Care Space',
        caption:
          'Three rescued dogs resting inside the foundation shelter room during Day 03 observation.',
        altText: 'Three dogs resting calmly on the shelter room floor',
        description:
          'Observation photograph from inside the foundation care room showing rescued dogs resting safely.',
        category: 'Animal Care',
        journeyDay: 3,
        dateLabel: 'Day 03',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'center',
        focalX: 52,
        focalY: 52,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 4,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-4-vet',
        filePath: '/assets/aistudio/image_b162d570.png',
        mediaType: 'image',
        title: 'Day 04 — Veterinary Clinic Visit',
        caption:
          'Entrance of the veterinary clinic visited while learning about medical care and treatment coordination.',
        altText: 'Entrance gate and door of the veterinary clinic',
        description:
          'Veterinary awareness visit photograph documenting external clinical support.',
        category: 'Field Visits',
        journeyDay: 4,
        dateLabel: 'Day 04',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'custom',
        focalX: 42,
        focalY: 54,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 5,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-4-crate',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.04.23_PM__1__19049f35.jpeg',
        mediaType: 'image',
        title: 'Day 04 — Recovery Crate Care',
        caption:
          'Young dog resting safely in a cushioned recovery crate during medical observation.',
        altText: 'Young brown dog inside a padded recovery cage at the shelter',
        description:
          'Medical observation photograph highlighting post-treatment rest and sheltered recovery.',
        category: 'Animal Care',
        journeyDay: 4,
        dateLabel: 'Day 04',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'center',
        focalX: 50,
        focalY: 46,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 6,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-5-care',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-13_at_5.05.24_PM__7__f0cd88ca.jpeg',
        mediaType: 'image',
        title: 'Day 05 — Friendly Shelter Companion',
        caption:
          'Alert and recovering Indie dog inside the shelter room during Day 05 care observation.',
        altText: 'Brown and white Indie dog sitting attentively inside the shelter',
        description:
          'Day 05 photograph showing daily shelter interaction and attentive care.',
        category: 'Animal Care',
        journeyDay: 5,
        dateLabel: 'Day 05',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'custom',
        focalX: 55,
        focalY: 45,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 7,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-5-rest',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-13_at_5.05.24_PM__9__fbc91f06.jpeg',
        mediaType: 'image',
        title: 'Day 05 — Quiet Bedding & Rest',
        caption:
          'Senior dog sleeping comfortably on folded cloth and jute bedding in a quiet shelter corner.',
        altText: 'Brown dog curled up sleeping on padded cloth and jute bedding',
        description:
          'Observation of sheltered resting arrangements provided for recovering dogs.',
        category: 'Animal Care',
        journeyDay: 5,
        dateLabel: 'Day 05',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'center',
        focalX: 48,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 8,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-6-shelter',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-13_at_5.05.24_PM__8__d2ad975e.jpeg',
        mediaType: 'image',
        title: 'Day 06 — Afternoon Shelter Care',
        caption:
          'Dogs resting calmly on cushioned mats inside the care room during afternoon routines.',
        altText: 'Dogs resting peacefully on cloth mats in the shelter corner',
        description:
          'Day 06 documentation of routine shelter upkeep and comfortable resting spaces.',
        category: 'NGO Activities',
        journeyDay: 6,
        dateLabel: 'Day 06',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'center',
        focalX: 48,
        focalY: 55,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 9,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-6-corner',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.04.21_PM_24e0afe4.jpeg',
        mediaType: 'image',
        title: 'Day 06 — Individual Care Corner',
        caption:
          'White-and-brown dog resting in a designated corner spot during rehabilitation.',
        altText: 'White and brown Indie dog resting beside a shelter corner',
        description:
          'Documenting calm shelter spaces allocated for dogs undergoing supervised recovery.',
        category: 'Animal Care',
        journeyDay: 6,
        dateLabel: 'Day 06',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'custom',
        focalX: 45,
        focalY: 62,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 10,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-7-reflection',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.04.23_PM_9ae549ab.jpeg',
        mediaType: 'image',
        title: 'Day 07 — Calm Recovery & Care',
        caption:
          'Rescued white dog resting peacefully on warm burlap bedding during our concluding visit.',
        altText: 'White dog resting quietly on a burlap mat inside the shelter',
        description:
          'Closing day photograph reflecting patient rehabilitation and consistent care.',
        category: 'Animal Care',
        journeyDay: 7,
        dateLabel: 'Day 07',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'custom',
        focalX: 40,
        focalY: 48,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 11,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-7-burlap',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.04.22_PM_2e3f01de.jpeg',
        mediaType: 'image',
        title: 'Day 07 — Peaceful Shelter Moment',
        caption:
          'Brown dog curled up on burlap bedding during final field reflections on Day 07.',
        altText: 'Brown dog curled up warmly on a burlap mat in the shelter',
        description:
          'Final day visual note capturing the quiet daily rhythm of the care room.',
        category: 'Project Moments',
        journeyDay: 7,
        dateLabel: 'Day 07',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'center',
        focalX: 45,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 12,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-hero-sanctuary',
        filePath: '/assets/images/hero_sanctuary_dog_1794568564238.jpg',
        mediaType: 'image',
        title: 'Quiet Courtyard Rest (Editorial Placeholder)',
        caption:
          'Illustrative editorial placeholder — replace with verified NGO field photograph via Admin Media Manager.',
        altText:
          'Indie dog resting peacefully in dappled sunlight in a quiet garden courtyard',
        description:
          'Illustrative atmosphere frame representing calm animal care. Upload real documentary photographs from Jabalpur in the Admin Dashboard.',
        category: 'Animal Care',
        journeyDay: null,
        dateLabel: 'Placeholder Frame',
        isPlaceholder: true,
        aspectRatio: '3:2',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 13,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-about-care',
        filePath: '/assets/images/about_compassion_care_1794568564671.jpg',
        mediaType: 'image',
        title: 'Daily Hydration & Care (Editorial Placeholder)',
        caption:
          'Illustrative editorial placeholder — replace with verified feeding or care photograph.',
        altText:
          'Hands placing an earthenware bowl of fresh water in a sunlit garden',
        description:
          'Illustrative documentary placeholder depicting everyday nourishment and care.',
        category: 'NGO Activities',
        journeyDay: null,
        dateLabel: 'Placeholder Frame',
        isPlaceholder: true,
        aspectRatio: '4:5',
        objectPosition: 'center',
        focalX: 50,
        focalY: 55,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 14,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-field-nature',
        filePath: '/assets/images/field_journal_nature_1794568563319.jpg',
        mediaType: 'image',
        title: 'Morning Field Route, Jabalpur (Editorial Placeholder)',
        caption:
          'Illustrative editorial placeholder — replace with verified field visit photograph.',
        altText: 'Quiet tree-lined pathway bathed in warm morning light',
        description:
          'Atmospheric field-study backdrop representing morning visits across Jabalpur.',
        category: 'Field Visits',
        journeyDay: null,
        dateLabel: 'Placeholder Frame',
        isPlaceholder: true,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 15,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-doc-still',
        filePath: '/assets/images/documentary_film_still_1794568564768.jpg',
        mediaType: 'image',
        title: 'Field Journal & Documentation (Editorial Placeholder)',
        caption:
          'Illustrative editorial placeholder — replace with student project documentation photograph.',
        altText:
          'Linen-bound field notebook and camera on a warm wooden desk beside leaves',
        description:
          'Illustrative frame representing the BBA student field journal and documentation process.',
        category: 'Project Moments',
        journeyDay: null,
        dateLabel: 'Placeholder Frame',
        isPlaceholder: true,
        aspectRatio: '1:1',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 16,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-video-doc-1',
        filePath: '',
        mediaType: 'video',
        videoSource: 'youtube',
        thumbnailPath:
          '/assets/images/documentary_film_still_1794568564768.jpg',
        duration: 'Pending Upload',
        title: 'Seven Days with People\'s Peace Foundation (Video Slot)',
        caption:
          'Add your YouTube URL, Google Drive embed link, or uploaded MP4 video in Admin → Video Gallery.',
        altText: 'Documentary video cover frame',
        description:
          'Primary documentary video slot reserved for student field recordings, interviews, and reflections from Jabalpur.',
        category: 'Project Moments',
        journeyDay: 1,
        dateLabel: 'Video Slot',
        isPlaceholder: true,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 5,
        isFeatured: true,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-student-soumy',
        filePath: '/assets/aistudio/soumy__88d1958f.jpeg',
        mediaType: 'image',
        title: 'Soumy Khurasiya — Student Portrait',
        caption: 'BBA Community Service Field Project submission portrait.',
        altText: 'Portrait of Soumy Khurasiya, St. Aloysius College, Jabalpur',
        description: 'Project submission portrait of Soumy Khurasiya.',
        category: 'Project Moments',
        journeyDay: null,
        dateLabel: 'Project Submission',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 42,
        objectFit: 'cover',
        zoom: 1.05,
        cornerRadius: 'rounded',
        displayOrder: 6,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-3-community-1',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-13_at_5.05.24_PM__2__40db927d.jpeg',
        mediaType: 'image',
        title: 'Day 03 — Community Dialogue in Neighborhood',
        caption:
          'Ms. Amarjeet Kaur and team engaging in open conversation with local residents during Day 03 field outreach.',
        altText:
          'Community members gathered in a neighborhood street speaking with Ms. Amarjeet Kaur and a reporter',
        description:
          'Day 03 field documentation capturing direct community dialogue on peaceful coexistence with street dogs.',
        category: 'Field Visits',
        journeyDay: 3,
        dateLabel: 'Day 03',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 42,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 17,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-3-shop',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-13_at_5.05.24_PM__4__6085fbea.jpeg',
        mediaType: 'image',
        title: 'Day 03 — Local Shopkeeper Interaction',
        caption:
          'Discussing neighborhood feeding practices and local concerns with a shopkeeper on Day 03.',
        altText:
          'Ms. Amarjeet Kaur and volunteers conversing with a neighborhood shopkeeper at the store counter',
        description:
          'Field outreach frame highlighting grassroots dialogue with local business owners.',
        category: 'Field Visits',
        journeyDay: 3,
        dateLabel: 'Day 03',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 42,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 18,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-3-dog-care',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-13_at_5.05.24_PM__6__d3fbaf37.jpeg',
        mediaType: 'image',
        title: 'Day 03 — Comforting a Street Dog',
        caption:
          'Ms. Amarjeet Kaur gently reassuring a vulnerable stray mother dog outside a residence during the visit.',
        altText:
          'Ms. Amarjeet Kaur petting and calming a brown stray dog outside a house',
        description:
          'Day 03 observation showing gentle handling and reassurance for a stressed neighborhood dog.',
        category: 'Animal Care',
        journeyDay: 3,
        dateLabel: 'Day 03',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'custom',
        focalX: 48,
        focalY: 38,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 19,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-3-community-2',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-13_at_5.05.24_PM_2f797981.jpeg',
        mediaType: 'image',
        title: 'Day 03 — Residents & Outreach Discussion',
        caption:
          'Listening to neighborhood perspectives and addressing challenges faced while caring for community animals.',
        altText:
          'Neighborhood residents and volunteers listening during community outreach in Jabalpur',
        description:
          'Second perspective of Day 03 field mediation with residents and local media.',
        category: 'Field Visits',
        journeyDay: 3,
        dateLabel: 'Day 03',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 42,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 20,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-3-video-1',
        filePath:
          '/assets/aistudio/WhatsApp_Video_2026-11-13_at_5.05.23_PM_4c79ce09.mp4',
        mediaType: 'video',
        videoSource: 'upload',
        thumbnailPath: '',
        duration: 'Field Clip',
        title: 'Day 03 — Resolving Feeding Concerns with Residents',
        caption:
          'On-ground clip capturing Ms. Amarjeet Kaur and student volunteers calming a street disagreement about feeding stray dogs.',
        altText: 'Field visit video of neighborhood dialogue in Jabalpur',
        description:
          'Recorded during Day 03 community visit illustrating practical mediation challenges in residential lanes.',
        category: 'Field Visits',
        journeyDay: 3,
        dateLabel: 'Day 03',
        isPlaceholder: false,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 21,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-3-video-2',
        filePath:
          '/assets/aistudio/WhatsApp_Video_2026-11-13_at_5.05.24_PM__1__beac84de.mp4',
        mediaType: 'video',
        videoSource: 'upload',
        thumbnailPath: '',
        duration: 'Field Clip',
        title: 'Day 03 — Caring for a Street Dog Outside a Home',
        caption:
          'Ms. Amarjeet Kaur comforting an anxious stray mother dog while speaking gently with nearby residents.',
        altText: 'Video of founder comforting a street dog during Day 03 outreach',
        description:
          'Short documentary clip demonstrating compassionate on-site animal handling.',
        category: 'Animal Care',
        journeyDay: 3,
        dateLabel: 'Day 03',
        isPlaceholder: false,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 22,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-3-video-3',
        filePath:
          '/assets/aistudio/WhatsApp_Video_2026-11-13_at_5.05.24_PM__2__e0bcfa8a.mp4',
        mediaType: 'video',
        videoSource: 'upload',
        thumbnailPath: '',
        duration: 'Field Clip',
        title: 'Day 03 — Community Response & Media Documentation',
        caption:
          'Observing neighborhood reactions and local media coverage while addressing street dog welfare concerns.',
        altText: 'Video documenting community interaction and local press on Day 03',
        description:
          'Field documentation showing real-world communication between residents, media, and animal caregivers.',
        category: 'Field Visits',
        journeyDay: 3,
        dateLabel: 'Day 03',
        isPlaceholder: false,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 23,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-3-video-4',
        filePath:
          '/assets/aistudio/WhatsApp_Video_2026-11-13_at_5.05.24_PM_74f464c0.mp4',
        mediaType: 'video',
        videoSource: 'upload',
        thumbnailPath: '',
        duration: 'Field Clip',
        title: 'Day 03 — Neighborhood Shop & Street Interaction',
        caption:
          'Dialogue outside a neighborhood kirana shop capturing community attitudes and conflict resolution.',
        altText: 'Video of street discussion outside a local kirana shop on Day 03',
        description:
          'Day 03 field clip showing challenges faced while advocating humane treatment of street animals.',
        category: 'Field Visits',
        journeyDay: 3,
        dateLabel: 'Day 03',
        isPlaceholder: false,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 24,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-founder-portrait',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.56.51_PM_1ad0ec10.jpeg',
        mediaType: 'image',
        title: 'Ms. Amarjeet Kaur — Founder Portrait',
        caption:
          "Ms. Amarjeet Kaur, founder of People's Peace Foundation, holding a rescued dog in Jabalpur.",
        altText:
          'Founder Ms. Amarjeet Kaur smiling while holding a dog wearing an orange sweater',
        description:
          "Portrait of founder Ms. Amarjeet Kaur featured in the foundation's profile and visual gallery.",
        category: 'Founder & Team',
        journeyDay: null,
        dateLabel: 'Founder Portrait',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 42,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 25,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-ngo-story',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-10-29_at_4.16.21_PM_9988cf35.jpeg',
        mediaType: 'image',
        title: "People's Peace Foundation — Story & Identity",
        caption:
          "Ms. Amarjeet Kaur alongside the People's Peace Foundation lotus emblem keychain during our engagement in Jabalpur.",
        altText:
          "Ms. Amarjeet Kaur smiling with a People's Peace Foundation lotus emblem keychain in the foreground",
        description:
          "Documentary image representing the origin and personal commitment behind People's Peace Foundation.",
        category: 'Founder & Team',
        journeyDay: null,
        dateLabel: 'Foundation Story',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 40,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 26,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-5-profile',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.56.52_PM_ab8ad81c.jpeg',
        mediaType: 'image',
        title: 'Day 05 — Outdoor Animal Feeding & Care',
        caption:
          'Ms. Amarjeet Kaur feeding bananas to cattle and monkeys during outdoor animal-care outreach on Day 05.',
        altText:
          'Ms. Amarjeet Kaur feeding bananas to a cow and monkeys beside trees and a parked car',
        description:
          'Day 05 profile photograph documenting compassionate outdoor feeding and animal care.',
        category: 'Animal Care',
        journeyDay: 5,
        dateLabel: 'Day 05',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'custom',
        focalX: 52,
        focalY: 60,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 27,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-5-feeding-dogs',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.56.52_PM__1__a4286b27.jpeg',
        mediaType: 'image',
        title: 'Day 05 — Evening Feeding Routine for Street Dogs',
        caption:
          'Volunteer serving dry kibble into clean bowls for neighborhood dogs during the evening feeding round.',
        altText:
          'Volunteer bending down to fill bowls with dry dog food for three brown Indie dogs at night',
        description:
          'Day 05 field feeding observation showing organized evening food distribution for street dogs.',
        category: 'Animal Care',
        journeyDay: 5,
        dateLabel: 'Day 05',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 60,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 28,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-5-feeding-cows',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.56.52_PM__2__a466054a.jpeg',
        mediaType: 'image',
        title: 'Day 05 — Shelter Fodder & Cattle Feeding Care',
        caption:
          'Rescued cows eating fresh fodder from separate tubs inside the sheltered courtyard on Day 05.',
        altText:
          'Two cows eating fodder from blue and red feeding tubs under a sheltered courtyard',
        description:
          'Day 05 shelter feeding observation highlighting individual feeding tubs and clean resting space.',
        category: 'Animal Care',
        journeyDay: 5,
        dateLabel: 'Day 05',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 55,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 29,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-5-shelter-cow',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-15_at_10.32.14_AM_64212949.jpeg',
        mediaType: 'image',
        title: 'Day 05 — Cow Feeding Inside the Shelter',
        caption:
          'Rescued cow eating fresh fodder from a red tub while dogs rest calmly nearby on a cot.',
        altText:
          'Brown cow eating fodder from a red tub inside the shelter courtyard with dogs resting behind',
        description:
          'Day 05 shelter feeding scene showing peaceful coexistence between cattle and rescued dogs.',
        category: 'Animal Care',
        journeyDay: 5,
        dateLabel: 'Day 05',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 52,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 30,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-5-night-dog',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-15_at_10.32.14_AM__1__1a4e663a.jpeg',
        mediaType: 'image',
        title: 'Day 05 — Night Feeding Care for Community Dog',
        caption:
          'A collared community dog beside its feeding bowl during the late-evening care round.',
        altText:
          'Brown and white street dog standing beside a feeding bowl at night under street lighting',
        description:
          'Day 05 evening outreach frame capturing attentive night feeding for neighborhood dogs.',
        category: 'Animal Care',
        journeyDay: 5,
        dateLabel: 'Day 05',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'custom',
        focalX: 52,
        focalY: 58,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 31,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-5-cow-closeup',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-15_at_10.32.15_AM_99b509b9.jpeg',
        mediaType: 'image',
        title: 'Day 05 — Gentle Shelter Cow After Fodder Meal',
        caption:
          'Close moment with a calm shelter cow immediately after its morning fodder feeding.',
        altText:
          'Close-up of a brown shelter cow with dry fodder on its nose looking toward the camera',
        description:
          'Day 05 shelter portrait highlighting trust and comfort during daily feeding routines.',
        category: 'Animal Care',
        journeyDay: 5,
        dateLabel: 'Day 05',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 32,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-5-video-1',
        filePath:
          '/assets/aistudio/WhatsApp_Video_2026-11-14_at_11.33.34_PM_1eeb0d37.mp4',
        mediaType: 'video',
        videoSource: 'upload',
        thumbnailPath: '',
        duration: 'Field Clip',
        title: 'Day 05 — Evening & Daytime Feeding for Street Dogs',
        caption:
          'Field reel showing volunteers serving clean bowls of food to neighborhood dogs across evening and daytime rounds.',
        altText:
          'Video of street dogs eating from clean bowls at night and during the day',
        description:
          'Day 05 feeding reel capturing regular meal routines for community dogs.',
        category: 'Animal Care',
        journeyDay: 5,
        dateLabel: 'Day 05',
        isPlaceholder: false,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 33,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-5-video-2',
        filePath:
          '/assets/aistudio/WhatsApp_Video_2026-11-14_at_11.33.40_PM_f4215826.mp4',
        mediaType: 'video',
        videoSource: 'upload',
        thumbnailPath: '',
        duration: 'Field Clip',
        title: 'Day 05 — Shelter Cattle Feeding Routine',
        caption:
          'Rescued cows eating fresh fodder from separate feeding tubs inside the shelter courtyard.',
        altText:
          'Video of shelter cows eating fodder from red and orange tubs',
        description:
          'Day 05 shelter documentation of organized fodder feeding for rescued cattle.',
        category: 'Animal Care',
        journeyDay: 5,
        dateLabel: 'Day 05',
        isPlaceholder: false,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 34,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-5-video-3',
        filePath:
          '/assets/aistudio/WhatsApp_Video_2026-11-14_at_11.34.37_PM_7b68e3b5.mp4',
        mediaType: 'video',
        videoSource: 'upload',
        thumbnailPath: '',
        duration: 'Field Clip',
        title: 'Day 05 — Courtyard Fodder & Animal Care',
        caption:
          'Morning courtyard routine with multiple cows receiving separate bowls of fresh fodder.',
        altText:
          'Video of cows eating fodder from orange and red bowls in the courtyard',
        description:
          'Day 05 clip illustrating calm shelter feeding management and individual portions.',
        category: 'Animal Care',
        journeyDay: 5,
        dateLabel: 'Day 05',
        isPlaceholder: false,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 35,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-5-video-4',
        filePath:
          '/assets/aistudio/WhatsApp_Video_2026-11-14_at_11.34.40_PM_7c13d515.mp4',
        mediaType: 'video',
        videoSource: 'upload',
        thumbnailPath: '',
        duration: 'Field Clip',
        title: 'Day 05 — Community Dog & Cattle Feeding Round',
        caption:
          'Daily community feeding round providing meals in clean bowls for street dogs and cows.',
        altText:
          'Video of community street dogs and cows eating from feeding bowls',
        description:
          'Day 05 field video showing coordinated daily feeding across streets and shelter spaces.',
        category: 'Animal Care',
        journeyDay: 5,
        dateLabel: 'Day 05',
        isPlaceholder: false,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 36,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-6-profile',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-15_at_10.32.13_AM_3b315ce0.jpeg',
        mediaType: 'image',
        title: 'Day 06 — Street Animal Vaccination Camp',
        caption:
          'Ms. Amarjeet Kaur, veterinary doctors, and volunteers preparing vaccines and medical supplies at the field vaccination setup.',
        altText:
          'Ms. Amarjeet Kaur seated beside veterinary doctors and volunteers at an outdoor vaccination table with vaccine cooler box',
        description:
          'Day 06 profile photograph capturing the street animal vaccination camp setup.',
        category: 'Animal Care',
        journeyDay: 6,
        dateLabel: 'Day 06',
        isPlaceholder: false,
        aspectRatio: '3:2',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 54,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 37,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-6-dog-vaccination',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-15_at_10.32.13_AM__1__70df4413.jpeg',
        mediaType: 'image',
        title: 'Day 06 — On-Site Street Dog Vaccination',
        caption:
          'Veterinary doctors wearing gloves administering a vaccine to a neighborhood dog safely supported by a volunteer.',
        altText:
          'Veterinary doctors and volunteers vaccinating a calm brown street dog outdoors',
        description:
          'Day 06 documentation of hands-on street animal vaccination and gentle handling.',
        category: 'Animal Care',
        journeyDay: 6,
        dateLabel: 'Day 06',
        isPlaceholder: false,
        aspectRatio: '1:1',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 48,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 38,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-6-puppy-care',
        filePath:
          '/assets/aistudio/WhatsApp_Image_2026-11-15_at_10.32.14_AM__2__73b4cb62.jpeg',
        mediaType: 'image',
        title: 'Day 06 — Puppy Assessment & Preventive Care',
        caption:
          'Caregivers gently holding two young puppies for veterinary check-up and preventive vaccination.',
        altText:
          'Volunteer and caregiver holding two puppies face to face during a vaccination camp',
        description:
          'Day 06 field photograph showing compassionate handling of vulnerable puppies during preventive healthcare.',
        category: 'Animal Care',
        journeyDay: 6,
        dateLabel: 'Day 06',
        isPlaceholder: false,
        aspectRatio: '4:5',
        objectPosition: 'custom',
        focalX: 50,
        focalY: 42,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 39,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-6-video-1',
        filePath:
          '/assets/aistudio/WhatsApp_Video_2026-11-14_at_11.34.38_PM_5cf3c89e.mp4',
        mediaType: 'video',
        videoSource: 'upload',
        thumbnailPath: '',
        duration: 'Field Clip',
        title: 'Day 06 — Free Rabies Vaccination Camp at Narmada Avenue',
        caption:
          'Ms. Amarjeet Kaur and veterinary doctors administering free anti-rabies vaccinations to street dogs and puppies at Narmada Avenue, Jabalpur.',
        altText:
          'Video of free rabies vaccination camp for street dogs in Jabalpur',
        description:
          'Day 06 field documentation showing safe restraint and anti-rabies vaccination of community dogs.',
        category: 'Animal Care',
        journeyDay: 6,
        dateLabel: 'Day 06',
        isPlaceholder: false,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 40,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-6-video-2',
        filePath:
          '/assets/aistudio/WhatsApp_Video_2026-11-14_at_11.34.38_PM__1__e2e6fe49.mp4',
        mediaType: 'video',
        videoSource: 'upload',
        thumbnailPath: '',
        duration: 'Field Clip',
        title: 'Day 06 — Collaborative Anti-Rabies Vaccination Drive',
        caption:
          'Joint community vaccination drive in collaboration with People\'s Peace Foundation toward a rabies-free neighborhood.',
        altText:
          'Video documenting collaborative rabies vaccination drive for street dogs',
        description:
          'Day 06 reel capturing teamwork between volunteers, residents, and veterinary staff during street dog vaccination.',
        category: 'Animal Care',
        journeyDay: 6,
        dateLabel: 'Day 06',
        isPlaceholder: false,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 41,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-6-video-3',
        filePath:
          '/assets/aistudio/WhatsApp_Video_2026-11-14_at_11.34.39_PM_ff9a0376.mp4',
        mediaType: 'video',
        videoSource: 'upload',
        thumbnailPath: '',
        duration: 'Field Clip',
        title: 'Day 06 — Street Dog & Puppy Vaccination Camp',
        caption:
          'Field camp scenes of veterinary professionals and volunteers examining and vaccinating neighborhood dogs and puppies.',
        altText:
          'Video of veterinary doctors and volunteers vaccinating stray dogs outdoors',
        description:
          'Day 06 video highlighting calm pre-vaccination assessment, gentle handling, and preventive care.',
        category: 'Animal Care',
        journeyDay: 6,
        dateLabel: 'Day 06',
        isPlaceholder: false,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 42,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
      {
        id: 'media-day-6-video-4',
        filePath:
          '/assets/aistudio/WhatsApp_Video_2026-11-14_at_11.34.40_PM__1__0756b33c.mp4',
        mediaType: 'video',
        videoSource: 'upload',
        thumbnailPath: '',
        duration: 'Field Clip',
        title: 'Day 06 — Evening Rabies Vaccination & Care Drive',
        caption:
          'Preparing vaccine vials and syringes before vaccinating and feeding community dogs across Jabalpur neighborhoods.',
        altText:
          'Video of evening rabies vaccination drive showing vaccine preparation and dog vaccination',
        description:
          'Day 06 field clip showing proper vaccine handling, dosage preparation, and evening immunization rounds.',
        category: 'Animal Care',
        journeyDay: 6,
        dateLabel: 'Day 06',
        isPlaceholder: false,
        aspectRatio: '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: 43,
        isFeatured: false,
        isPublished: true,
        createdAt: created,
      },
    ],
    teamMembers: [
      {
        id: 'team-founder',
        name: 'Ms. Amarjeet Kaur',
        designation: 'Founder (confirm official spelling in Admin)',
        group: 'founder',
        bio: 'Initiated compassionate animal-welfare efforts after caring for her own Indie dog and Saint Bernard, gradually extending feeding and assistance to animals across Jabalpur.',
        responsibility: 'Founder & Primary Care Coordinator',
        imageId: null,
        displayOrder: 1,
        isPublished: true,
      },
      {
        id: 'team-ngo-sm-1',
        name: 'Team Member 01 (Name Editable in Admin)',
        designation: 'Social Media Manager & Editing',
        group: 'ngo',
        bio: 'Handles social media communication, reels creation, and photo/video editing to document foundation awareness campaigns. Upload portrait and update member details in Admin → Team Management.',
        responsibility: 'Social Media Manager & Editing (Member 1 of 2)',
        imageId: null,
        displayOrder: 2,
        isPublished: true,
      },
      {
        id: 'team-ngo-sm-2',
        name: 'Team Member 02 (Name Editable in Admin)',
        designation: 'Social Media Manager & Editing',
        group: 'ngo',
        bio: 'Supports social media scheduling, visual post editing, and community outreach storytelling for the foundation. Upload portrait and update member details in Admin → Team Management.',
        responsibility: 'Social Media Manager & Editing (Member 2 of 2)',
        imageId: null,
        displayOrder: 3,
        isPublished: true,
      },
      {
        id: 'team-ngo-digital-1',
        name: 'Team Member 03 (Name Editable in Admin)',
        designation: 'Digital, Software & Ad Management',
        group: 'ngo',
        bio: 'Manages digital workflows, software tools, and awareness advertisement coordination for foundation initiatives. Upload portrait and update member details in Admin → Team Management.',
        responsibility: 'Digital, Software & Ad Management (Member 1 of 2)',
        imageId: null,
        displayOrder: 4,
        isPublished: true,
      },
      {
        id: 'team-ngo-digital-2',
        name: 'Team Member 04 (Name Editable in Admin)',
        designation: 'Digital, Software & Ad Management',
        group: 'ngo',
        bio: 'Supports online ad management, digital outreach tracking, and technical software systems. Upload portrait and update member details in Admin → Team Management.',
        responsibility: 'Digital, Software & Ad Management (Member 2 of 2)',
        imageId: null,
        displayOrder: 5,
        isPublished: true,
      },
      {
        id: 'team-ngo-medical-1',
        name: 'Team Member 05 (Name Editable in Admin)',
        designation: 'Medical Care of Animals',
        group: 'ngo',
        bio: 'Oversees day-to-day animal health monitoring, first-aid assistance, medication routines, and veterinary care coordination. Upload portrait and update member details in Admin → Team Management.',
        responsibility: 'Medical Care of Animals',
        imageId: null,
        displayOrder: 6,
        isPublished: true,
      },
      {
        id: 'team-ngo-reporting-1',
        name: 'Team Member 06 (Name Editable in Admin)',
        designation: 'Reporting, Content & Publication Manager',
        group: 'ngo',
        bio: 'Coordinates field reporting, written documentation, content preparation, and publication handling for foundation records. Upload portrait and update member details in Admin → Team Management.',
        responsibility: 'Reporting, Content & Publication Handler / Manager',
        imageId: null,
        displayOrder: 7,
        isPublished: true,
      },
    ],
    galleryCategories: [
      'NGO Activities',
      'Founder & Team',
      'Animal Care',
      'Field Visits',
      'Project Moments',
    ],
    projectDoc: {
      collegeName: 'ST ALLOYCIOUS COLLEGE JABALPUR',
      courseName: 'Bachelor of Business Administration (BBA)',
      studentNames: 'SOUMY KHURASIYA',
      studentImageId: 'media-student-soumy',
      facultyCoordinator: 'Faculty Coordinator Name (Editable in Admin)',
      projectDuration: '7 Days Field Study (Dates Editable in Admin)',
      submissionDate: 'Academic Year 2026 (Editable in Admin)',
      sections: [
        {
          id: 'doc-1',
          key: 'introduction',
          number: '01',
          title: 'Project Introduction',
          content:
            "This community service field project documents a seven-day observational study conducted in association with People's Peace Foundation in Jabalpur, Madhya Pradesh. It bridges classroom management concepts with real-world social responsibility.",
          isPublished: true,
        },
        {
          id: 'doc-2',
          key: 'purpose',
          number: '02',
          title: 'Purpose of Community Service',
          content:
            'To cultivate empathy, civic awareness, and practical understanding of grassroots social sector operations beyond textbook theory.',
          isPublished: true,
        },
        {
          id: 'doc-3',
          key: 'objectives',
          number: '03',
          title: 'Objectives',
          content:
            '1. To understand the daily functioning and resource coordination of a local animal-welfare NGO.\n2. To observe community participation and challenges in urban animal care.\n3. To apply BBA management concepts such as planning, coordination, and communication in a non-profit setting.',
          isPublished: true,
        },
        {
          id: 'doc-4',
          key: 'scope',
          number: '04',
          title: 'Project Scope',
          content:
            'Editable placeholder: Define the geographic boundaries (Jabalpur), duration (seven days), and observational focus of the BBA field study.',
          isPublished: true,
        },
        {
          id: 'doc-5',
          key: 'methodology',
          number: '05',
          title: 'Methodology',
          content:
            'Qualitative field observation, structured daily journals, informal conversations with caregivers, and visual documentation (photographs and video notes).',
          isPublished: true,
        },
        {
          id: 'doc-6',
          key: 'approach',
          number: '06',
          title: 'Field Visit Approach',
          content:
            'Editable placeholder: Describe daily reporting times, ethical observation guidelines, and respectful non-intrusive documentation around animals.',
          isPublished: true,
        },
        {
          id: 'doc-7',
          key: 'activities',
          number: '07',
          title: 'Activities & Observations',
          content:
            'Editable placeholder: Summarize key feeding, cleaning, veterinary coordination, and community interaction observations recorded across Days 1–7.',
          isPublished: true,
        },
        {
          id: 'doc-8',
          key: 'outcomes',
          number: '08',
          title: 'Learning Outcomes',
          content:
            'Editable placeholder: Detail personal growth, empathy development, and practical insights gained by the student team.',
          isPublished: true,
        },
        {
          id: 'doc-9',
          key: 'management',
          number: '09',
          title: 'Management Concepts Applied',
          content:
            'Editable placeholder: Connect field observations to resource allocation, volunteer coordination, stakeholder trust, crisis response, and operational consistency.',
          isPublished: true,
        },
        {
          id: 'doc-10',
          key: 'challenges',
          number: '10',
          title: 'Challenges Faced',
          content:
            'Editable placeholder: Document genuine logistical, financial, awareness, or emotional challenges observed during the field study.',
          isPublished: true,
        },
        {
          id: 'doc-11',
          key: 'conclusion',
          number: '11',
          title: 'Conclusion',
          content:
            'Editable placeholder: Synthesize the seven-day experience into a thoughtful concluding statement on compassion, civic duty, and sustainable service.',
          isPublished: true,
        },
        {
          id: 'doc-12',
          key: 'acknowledgement',
          number: '12',
          title: 'Acknowledgement',
          content:
            "Editable placeholder: Express gratitude to Ms. Amarjeet Kaur, People's Peace Foundation, faculty mentors, and college administration for enabling this learning journey.",
          isPublished: true,
        },
      ],
    },
    activityLog: [
      {
        id: 'log-init',
        action: 'Workspace Initialized',
        detail: 'Default editorial structure and placeholder slots created.',
        timestamp: created,
      },
    ],
  };
}

let cachedDb: DatabaseSchema | null = null;
let writeQueue: Promise<void> = Promise.resolve();

export async function ensureStorageReady(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

export async function readDb(): Promise<DatabaseSchema> {
  if (cachedDb) return cachedDb;
  await ensureStorageReady();
  try {
    const raw = await fs.readFile(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw) as DatabaseSchema;
    const defaults = createInitialDatabase();
    let changed = false;

    const soumyAsset = defaults.mediaAssets.find((m) => m.id === 'media-student-soumy');
    if (soumyAsset) {
      const existingSoumy = parsed.mediaAssets.find((m) => m.id === 'media-student-soumy');
      if (!existingSoumy) {
        parsed.mediaAssets.push(soumyAsset);
        changed = true;
      } else if (existingSoumy.filePath === '/assets/aistudio/SOUMY_PROFESNAL_b2481359.jpeg') {
        existingSoumy.filePath = soumyAsset.filePath;
        existingSoumy.focalX = soumyAsset.focalX;
        existingSoumy.focalY = soumyAsset.focalY;
        existingSoumy.zoom = soumyAsset.zoom;
        changed = true;
      }
    }

    const oldColleges = new Set(['XYZ College / Institute Name (Editable in Admin)']);
    const oldNames = new Set([
      'XYZ Student Name (Editable in Admin)',
      'Student Team Members (Editable in Admin)',
    ]);
    const nextCollege =
      !parsed.projectDoc?.collegeName || oldColleges.has(parsed.projectDoc.collegeName)
        ? defaults.projectDoc.collegeName
        : parsed.projectDoc.collegeName;
    const nextStudent =
      !parsed.projectDoc?.studentNames || oldNames.has(parsed.projectDoc.studentNames)
        ? defaults.projectDoc.studentNames
        : parsed.projectDoc.studentNames;
    const nextImg =
      parsed.projectDoc?.studentImageId ?? defaults.projectDoc.studentImageId;

    if (
      nextCollege !== parsed.projectDoc?.collegeName ||
      nextStudent !== parsed.projectDoc?.studentNames ||
      nextImg !== parsed.projectDoc?.studentImageId
    ) {
      changed = true;
    }

    parsed.projectDoc = {
      ...defaults.projectDoc,
      ...parsed.projectDoc,
      collegeName: nextCollege,
      studentNames: nextStudent,
      studentImageId: nextImg,
    };

    if (parsed.siteSettings) {
      if (
        !parsed.siteSettings.contactEmail ||
        parsed.siteSettings.contactEmail === 'contact@example.org'
      ) {
        parsed.siteSettings.contactEmail = defaults.siteSettings.contactEmail;
        changed = true;
      }
      if (
        !parsed.siteSettings.contactPhone ||
        parsed.siteSettings.contactPhone === '+91 00000 00000'
      ) {
        parsed.siteSettings.contactPhone = defaults.siteSettings.contactPhone;
        changed = true;
      }
      if (
        !parsed.siteSettings.contactAddress ||
        parsed.siteSettings.contactAddress ===
          'XYZ Nagar, Jabalpur, Madhya Pradesh (Editable)'
      ) {
        parsed.siteSettings.contactAddress = defaults.siteSettings.contactAddress;
        changed = true;
      }
      if (!parsed.siteSettings.logoUrl) {
        parsed.siteSettings.logoUrl = defaults.siteSettings.logoUrl;
        changed = true;
      }
    }

    const existingTeam = Array.isArray(parsed.teamMembers) ? parsed.teamMembers : [];
    if (!existingTeam.some((member) => member.group === 'ngo')) {
      const defaultNgoMembers = defaults.teamMembers.filter((m) => m.group === 'ngo');
      parsed.teamMembers = [...existingTeam, ...defaultNgoMembers];
      changed = true;
    }

    for (const dayMediaId of [
      'media-day-1-visit',
      'media-day-2-vision',
      'media-day-3-profile',
    ]) {
      const defaultDayAsset = defaults.mediaAssets.find((m) => m.id === dayMediaId);
      if (
        defaultDayAsset &&
        !parsed.mediaAssets.some((m) => m.id === dayMediaId)
      ) {
        parsed.mediaAssets.unshift(defaultDayAsset);
        changed = true;
      }
    }

    const newFieldMediaIds = [
      'media-day-3-field',
      'media-day-3-shelter',
      'media-day-4-vet',
      'media-day-4-crate',
      'media-day-5-care',
      'media-day-5-rest',
      'media-day-6-shelter',
      'media-day-6-corner',
      'media-day-7-reflection',
      'media-day-7-burlap',
      'media-day-3-community-1',
      'media-day-3-shop',
      'media-day-3-dog-care',
      'media-day-3-community-2',
      'media-day-3-video-1',
      'media-day-3-video-2',
      'media-day-3-video-3',
      'media-day-3-video-4',
      'media-founder-portrait',
      'media-ngo-story',
      'media-day-5-profile',
      'media-day-5-feeding-dogs',
      'media-day-5-feeding-cows',
      'media-day-5-shelter-cow',
      'media-day-5-night-dog',
      'media-day-5-cow-closeup',
      'media-day-5-video-1',
      'media-day-5-video-2',
      'media-day-5-video-3',
      'media-day-5-video-4',
      'media-day-6-profile',
      'media-day-6-dog-vaccination',
      'media-day-6-puppy-care',
      'media-day-6-video-1',
      'media-day-6-video-2',
      'media-day-6-video-3',
      'media-day-6-video-4',
    ];
    const hasNewFieldGallery = parsed.mediaAssets.some(
      (m) => m.id === 'media-day-3-field'
    );

    for (const fieldId of newFieldMediaIds) {
      const defaultFieldAsset = defaults.mediaAssets.find((m) => m.id === fieldId);
      if (
        defaultFieldAsset &&
        !parsed.mediaAssets.some((m) => m.id === fieldId)
      ) {
        parsed.mediaAssets.push(defaultFieldAsset);
        changed = true;
      }
    }

    if (!hasNewFieldGallery && Array.isArray(parsed.pageSections)) {
      const featuredSec = parsed.pageSections.find((s) => s.key === 'featured');
      if (featuredSec && featuredSec.isEnabled) {
        featuredSec.isEnabled = false;
        changed = true;
      }
    }

    for (const placeholderId of [
      'media-hero-sanctuary',
      'media-about-care',
      'media-field-nature',
      'media-doc-still',
    ]) {
      const ph = parsed.mediaAssets.find((m) => m.id === placeholderId);
      if (ph && ph.isPlaceholder) {
        if (ph.journeyDay !== null) {
          ph.journeyDay = null;
          changed = true;
        }
        if (ph.isFeatured) {
          ph.isFeatured = false;
          changed = true;
        }
      }
    }

    if (Array.isArray(parsed.journeyDays)) {
      const day1 = parsed.journeyDays.find((d) => d.dayNumber === 1);
      if (day1) {
        if (!day1.featuredImageId || day1.featuredImageId === 'media-hero-sanctuary') {
          day1.featuredImageId = 'media-day-1-visit';
          changed = true;
        }
        if (
          !day1.observations ||
          day1.observations === 'Add verified Day 01 observations in the Admin Dashboard.'
        ) {
          day1.observations = defaults.journeyDays[0].observations;
          changed = true;
        }
        if (
          !day1.learnings ||
          day1.learnings === 'Add Day 01 student learnings in the Admin Dashboard.'
        ) {
          day1.learnings = defaults.journeyDays[0].learnings;
          changed = true;
        }
        if (
          !day1.managementConcepts ||
          day1.managementConcepts ===
            'Add observed organizational & resource management concepts.'
        ) {
          day1.managementConcepts = defaults.journeyDays[0].managementConcepts;
          changed = true;
        }
      }
      const day2 = parsed.journeyDays.find((d) => d.dayNumber === 2);
      if (day2) {
        if (!day2.featuredImageId || day2.featuredImageId === 'media-about-care') {
          day2.featuredImageId = 'media-day-2-vision';
          changed = true;
        }
        if (
          !day2.observations ||
          day2.observations === 'Add verified Day 02 observations in the Admin Dashboard.'
        ) {
          day2.observations = defaults.journeyDays[1].observations;
          changed = true;
        }
        if (
          !day2.learnings ||
          day2.learnings === 'Add Day 02 student learnings in the Admin Dashboard.'
        ) {
          day2.learnings = defaults.journeyDays[1].learnings;
          changed = true;
        }
        if (
          !day2.managementConcepts ||
          day2.managementConcepts === 'Add leadership & vision insights observed.'
        ) {
          day2.managementConcepts = defaults.journeyDays[1].managementConcepts;
          changed = true;
        }
      }
      const day3 = parsed.journeyDays.find((d) => d.dayNumber === 3);
      if (day3) {
        if (
          !day3.featuredImageId ||
          day3.featuredImageId === 'media-field-nature' ||
          day3.featuredImageId === 'media-day-3-field'
        ) {
          day3.featuredImageId = 'media-day-3-profile';
          changed = true;
        }
        if (
          !day3.observations ||
          day3.observations === 'Add verified Day 03 observations in the Admin Dashboard.'
        ) {
          day3.observations = defaults.journeyDays[2].observations;
          changed = true;
        }
        if (
          !day3.learnings ||
          day3.learnings === 'Add Day 03 student learnings in the Admin Dashboard.'
        ) {
          day3.learnings = defaults.journeyDays[2].learnings;
          changed = true;
        }
        if (
          !day3.managementConcepts ||
          day3.managementConcepts ===
            'Add crisis response & stakeholder coordination insights.'
        ) {
          day3.managementConcepts = defaults.journeyDays[2].managementConcepts;
          changed = true;
        }
      }
      const day4 = parsed.journeyDays.find((d) => d.dayNumber === 4);
      if (day4) {
        if (!day4.featuredImageId || day4.featuredImageId === 'media-doc-still') {
          day4.featuredImageId = 'media-day-4-vet';
          changed = true;
        }
        if (
          !day4.observations ||
          day4.observations === 'Add verified Day 04 observations in the Admin Dashboard.'
        ) {
          day4.observations = defaults.journeyDays[3].observations;
          changed = true;
        }
        if (
          !day4.learnings ||
          day4.learnings === 'Add Day 04 student learnings in the Admin Dashboard.'
        ) {
          day4.learnings = defaults.journeyDays[3].learnings;
          changed = true;
        }
        if (
          !day4.managementConcepts ||
          day4.managementConcepts ===
            'Add process discipline & inventory care notes.'
        ) {
          day4.managementConcepts = defaults.journeyDays[3].managementConcepts;
          changed = true;
        }
      }
      const day5 = parsed.journeyDays.find((d) => d.dayNumber === 5);
      if (day5) {
        if (
          !day5.featuredImageId ||
          day5.featuredImageId === 'media-hero-sanctuary' ||
          day5.featuredImageId === 'media-day-5-care'
        ) {
          day5.featuredImageId = 'media-day-5-profile';
          changed = true;
        }
        if (!day5.title || day5.title === 'Field Experience and Observation') {
          day5.title = defaults.journeyDays[4].title;
          changed = true;
        }
        if (
          !day5.observations ||
          day5.observations === 'Add verified Day 05 observations in the Admin Dashboard.'
        ) {
          day5.observations = defaults.journeyDays[4].observations;
          changed = true;
        }
        if (
          !day5.learnings ||
          day5.learnings === 'Add Day 05 student learnings in the Admin Dashboard.'
        ) {
          day5.learnings = defaults.journeyDays[4].learnings;
          changed = true;
        }
        if (
          !day5.managementConcepts ||
          day5.managementConcepts ===
            'Add teamwork & operational delegation insights.'
        ) {
          day5.managementConcepts = defaults.journeyDays[4].managementConcepts;
          changed = true;
        }
      }
      const day6 = parsed.journeyDays.find((d) => d.dayNumber === 6);
      if (day6) {
        if (
          !day6.featuredImageId ||
          day6.featuredImageId === 'media-about-care' ||
          day6.featuredImageId === 'media-day-6-shelter'
        ) {
          day6.featuredImageId = 'media-day-6-profile';
          changed = true;
        }
        if (!day6.title || day6.title === 'Community Engagement') {
          day6.title = defaults.journeyDays[5].title;
          changed = true;
        }
        if (
          !day6.observations ||
          day6.observations === 'Add verified Day 06 observations in the Admin Dashboard.'
        ) {
          day6.observations = defaults.journeyDays[5].observations;
          changed = true;
        }
        if (
          !day6.learnings ||
          day6.learnings === 'Add Day 06 student learnings in the Admin Dashboard.'
        ) {
          day6.learnings = defaults.journeyDays[5].learnings;
          changed = true;
        }
        if (
          !day6.managementConcepts ||
          day6.managementConcepts === 'Add community communication & empathy insights.'
        ) {
          day6.managementConcepts = defaults.journeyDays[5].managementConcepts;
          changed = true;
        }
      }
      const day7 = parsed.journeyDays.find((d) => d.dayNumber === 7);
      if (day7 && (!day7.featuredImageId || day7.featuredImageId === 'media-field-nature')) {
        day7.featuredImageId = 'media-day-7-reflection';
        changed = true;
      }
    }

    if (parsed.founderProfile && !parsed.founderProfile.imageId) {
      parsed.founderProfile.imageId = 'media-founder-portrait';
      changed = true;
    }

    if (
      parsed.ngoProfile &&
      (!parsed.ngoProfile.storyImageId ||
        parsed.ngoProfile.storyImageId === 'media-hero-sanctuary')
    ) {
      parsed.ngoProfile.storyImageId = 'media-ngo-story';
      changed = true;
    }

    for (const m of parsed.mediaAssets) {
      if (m.filePath?.startsWith('/src/assets/images/')) {
        m.filePath = m.filePath.replace('/src/assets/images/', '/assets/images/');
        changed = true;
      }
      if (m.thumbnailPath?.startsWith('/src/assets/images/')) {
        m.thumbnailPath = m.thumbnailPath.replace('/src/assets/images/', '/assets/images/');
        changed = true;
      }
    }

    cachedDb = parsed;
    if (changed) {
      await saveDb(cachedDb);
    }
    return cachedDb;
  } catch {
    cachedDb = createInitialDatabase();
    await saveDb(cachedDb);
    return cachedDb;
  }
}

export async function writeStaticBootstrapFiles(db: DatabaseSchema): Promise<void> {
  const payload = JSON.stringify(buildPublicData(db));
  const publicBootstrap = path.resolve('public/bootstrap.json');
  const bundledDir = path.resolve('src/data');
  const bundledBootstrap = path.join(bundledDir, 'staticBootstrap.json');
  await fs.mkdir(path.dirname(publicBootstrap), { recursive: true });
  await fs.mkdir(bundledDir, { recursive: true });
  await fs.writeFile(publicBootstrap, payload, 'utf8');
  await fs.writeFile(bundledBootstrap, payload, 'utf8');
}

export async function saveDb(nextDb: DatabaseSchema): Promise<void> {
  cachedDb = nextDb;
  writeQueue = writeQueue.then(async () => {
    await ensureStorageReady();
    const tmpFile = `${DB_FILE}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(nextDb, null, 2), 'utf8');
    await fs.rename(tmpFile, DB_FILE);
    await writeStaticBootstrapFiles(nextDb);
  });
  await writeQueue;
}

export function appendLog(db: DatabaseSchema, action: string, detail: string) {
  db.activityLog.unshift({
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    action,
    detail,
    timestamp: nowIso(),
  });
  if (db.activityLog.length > 40) {
    db.activityLog = db.activityLog.slice(0, 40);
  }
}

export function buildPublicData(db: DatabaseSchema): CmsPublicData {
  return {
    siteSettings: db.siteSettings,
    ngoProfile: db.ngoProfile,
    founderProfile: db.founderProfile,
    pageSections: [...db.pageSections]
      .filter((s) => s.isEnabled)
      .sort((a, b) => a.displayOrder - b.displayOrder),
    customBlocks: [...db.customBlocks]
      .filter((b) => b.isPublished)
      .sort((a, b) => a.displayOrder - b.displayOrder),
    journeyDays: [...db.journeyDays]
      .filter((d) => d.isPublished)
      .sort((a, b) => a.dayNumber - b.dayNumber),
    mediaAssets: [...db.mediaAssets]
      .filter((m) => m.isPublished)
      .sort((a, b) => a.displayOrder - b.displayOrder),
    teamMembers: [...db.teamMembers]
      .filter((t) => t.isPublished)
      .sort((a, b) => a.displayOrder - b.displayOrder),
    galleryCategories: db.galleryCategories,
    projectDoc: {
      ...db.projectDoc,
      sections: db.projectDoc.sections.filter((s) => s.isPublished),
    },
  };
}

export function buildAdminData(db: DatabaseSchema): CmsAdminData {
  const photos = db.mediaAssets.filter((m) => m.mediaType === 'image');
  const videos = db.mediaAssets.filter((m) => m.mediaType === 'video');
  return {
    siteSettings: db.siteSettings,
    ngoProfile: db.ngoProfile,
    founderProfile: db.founderProfile,
    pageSections: [...db.pageSections].sort(
      (a, b) => a.displayOrder - b.displayOrder
    ),
    customBlocks: [...db.customBlocks].sort(
      (a, b) => a.displayOrder - b.displayOrder
    ),
    journeyDays: [...db.journeyDays].sort((a, b) => a.dayNumber - b.dayNumber),
    mediaAssets: [...db.mediaAssets].sort(
      (a, b) => a.displayOrder - b.displayOrder
    ),
    teamMembers: [...db.teamMembers].sort(
      (a, b) => a.displayOrder - b.displayOrder
    ),
    galleryCategories: db.galleryCategories,
    projectDoc: db.projectDoc,
    activityLog: db.activityLog,
    stats: {
      totalPhotos: photos.length,
      totalVideos: videos.length,
      publishedDays: db.journeyDays.filter((d) => d.isPublished).length,
      draftDays: db.journeyDays.filter((d) => !d.isPublished).length,
      teamCount: db.teamMembers.length,
      publishedMedia: db.mediaAssets.filter((m) => m.isPublished).length,
      draftMedia: db.mediaAssets.filter((m) => !m.isPublished).length,
    },
  };
}
