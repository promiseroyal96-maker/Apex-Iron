import { Trainer, Service, ClassScheduleItem, PricingPlan, Testimonial, BlogPost, FAQItem } from './types';

export const GYM_NAME = 'APEX IRON';
export const GYM_TAGLINE = 'Transform Your Body. Transform Your Life.';
export const GYM_PHONE = '+1 (800) 555-0199';
export const GYM_EMAIL = 'membership@apexiron.com';
export const GYM_ADDRESS = '100 Olympic Boulevard, Suite 500, Los Angeles, CA 90015';

export const STATS = [
  { value: '15,000+', label: 'Active Members' },
  { value: '45+', label: 'Certified Elite Trainers' },
  { value: '12+', label: 'Years of Experience' },
  { value: '98.7%', label: 'Success Guarantee' },
];

export const SERVICES: Service[] = [
  {
    id: 'pt',
    name: 'Personal Training',
    icon: 'UserCheck',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2000&auto=format&fit=crop',
    description: 'Work 1-on-1 with elite coaches to design a highly personalized exercise program tailored to your body mechanics and personal fitness aspirations.',
    benefits: [
      'Customized workout and cardio regimes',
      'Continuous metabolic and biomechanics assessments',
      'Advanced structural posture correction',
      'Flexible, highly structured training schedule',
    ],
    duration: '60 Minute Sessions',
  },
  {
    id: 'weight-loss',
    name: 'Weight Loss Programs',
    icon: 'Flame',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2000&auto=format&fit=crop',
    description: 'A scientifically backed, results-oriented pathway designed to torch fat, ramp up cardiovascular endurance, and accelerate your metabolic rate.',
    benefits: [
      'Thermogenic high-intensity workouts',
      'Weekly body composition tracking (InBody scan)',
      'Complete caloric intake optimization plan',
      'Ongoing accountability and mindset support',
    ],
    duration: '8 & 12 Week Cycles',
  },
  {
    id: 'muscle-building',
    name: 'Muscle Building & Hypertrophy',
    icon: 'Dumbbell',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2000&auto=format&fit=crop',
    description: 'Unleash your true strength. Focus purely on mechanical tension, progressive overload, and hypertrophy principles to pack on lean muscle mass.',
    benefits: [
      'Heavy compound lifting fundamentals',
      'Myofibrillar hypertrophy specialized splits',
      'Optimal pre and post-workout nutritional mapping',
      'Access to state-of-the-art heavy lifting zones',
    ],
    duration: 'Ongoing Advanced Program',
  },
  {
    id: 'crossfit',
    name: 'CrossFit & MetCon',
    icon: 'Zap',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2000&auto=format&fit=crop',
    description: 'High-intensity, constantly varied functional movements. Combine Olympic lifting, gymnastics, and extreme metabolic conditioning into one killer workout.',
    benefits: [
      'Elite community environment & motivation',
      'WOD (Workout of the Day) varied programming',
      'Development of explosive power and agility',
      'Led by certified Level-2 CrossFit instructors',
    ],
    duration: '45-60 Minute WODs',
  },
  {
    id: 'strength',
    name: 'Strength & Powerlifting',
    icon: 'Shield',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=2000&auto=format&fit=crop',
    description: 'Master the big three: Squat, Bench Press, and Deadlift. Build absolute maximum neurological strength under optimal supervision.',
    benefits: [
      'Technique analysis using high-speed camera review',
      'RPE (Rate of Perceived Exertion) structured protocols',
      'Periodized strength peaks for competitions',
      'Specialized powerlifting bars, plates, and platforms',
    ],
    duration: '60 Minute Sessions',
  },
  {
    id: 'yoga',
    name: 'Yoga & Recovery',
    icon: 'Compass',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000&auto=format&fit=crop',
    description: 'Restore alignment, expand flexibility, and reduce mental stress. Connect movement and breath to heal your central nervous system and muscles.',
    benefits: [
      'Vinyasa Flow, Hatha, and Yin Yoga choices',
      'Myofascial release & athletic mobility routines',
      'Breathing exercises (Pranayama) for stress relief',
      'Premium mats and luxury dynamic studio heating',
    ],
    duration: '45-75 Minute Classes',
  },
  {
    id: 'nutrition',
    name: 'Nutrition Coaching',
    icon: 'Apple',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2000&auto=format&fit=crop',
    description: 'Unlock your physique results in the kitchen. Get custom macronutrient split guidelines, supplement guidance, and real-world habit tracking.',
    benefits: [
      'Custom macro and calorie calculator dashboards',
      'Comprehensive dietary allergy/intolerance adjustments',
      'Incentive-based healthy habit triggers',
      'Weekly online consultation with a registered dietitian',
    ],
    duration: 'Monthly Subscriptions',
  },
];

export const CLASS_SCHEDULE: ClassScheduleItem[] = [
  // Monday
  { id: 'm1', className: 'Apex CrossFit', trainerName: 'Damien Thorne', time: '06:00 AM - 07:00 AM', day: 'Monday', type: 'CrossFit', room: 'Arena Box', durationMinutes: 60 },
  { id: 'm2', className: 'Power Hypertrophy', trainerName: 'Marcus Vance', time: '08:30 AM - 09:30 AM', day: 'Monday', type: 'Strength', room: 'Iron Room', durationMinutes: 60 },
  { id: 'm3', className: 'Metabolic Conditioning', trainerName: 'Elena Rostova', time: '11:00 AM - 12:00 PM', day: 'Monday', type: 'Cardio', room: 'Dynamic Turf', durationMinutes: 60 },
  { id: 'm4', className: 'Power Yoga Flow', trainerName: 'Sarah Jenkins', time: '05:30 PM - 06:45 PM', day: 'Monday', type: 'Mind & Body', room: 'Zen Studio', durationMinutes: 75 },
  { id: 'm5', className: 'Barbell Strength Club', trainerName: 'Damien Thorne', time: '07:00 PM - 08:00 PM', day: 'Monday', type: 'Group Fitness', room: 'Iron Room', durationMinutes: 60 },

  // Tuesday
  { id: 't1', className: 'Athletic HIIT', trainerName: 'Elena Rostova', time: '07:00 AM - 08:00 AM', day: 'Tuesday', type: 'Cardio', room: 'Dynamic Turf', durationMinutes: 60 },
  { id: 't2', className: 'Elite Powerlifting', trainerName: 'Marcus Vance', time: '09:00 AM - 10:30 AM', day: 'Tuesday', type: 'Strength', room: 'Power Cage Zone', durationMinutes: 90 },
  { id: 't3', className: 'Ashtanga Alignment', trainerName: 'Sarah Jenkins', time: '12:00 PM - 01:00 PM', day: 'Tuesday', type: 'Mind & Body', room: 'Zen Studio', durationMinutes: 60 },
  { id: 't4', className: 'CrossFit WOD', trainerName: 'Damien Thorne', time: '06:00 PM - 07:00 PM', day: 'Tuesday', type: 'CrossFit', room: 'Arena Box', durationMinutes: 60 },

  // Wednesday
  { id: 'w1', className: 'Apex CrossFit', trainerName: 'Damien Thorne', time: '06:00 AM - 07:00 AM', day: 'Wednesday', type: 'CrossFit', room: 'Arena Box', durationMinutes: 60 },
  { id: 'w2', className: 'Glute & Leg Hypertrophy', trainerName: 'Elena Rostova', time: '08:30 AM - 09:30 AM', day: 'Wednesday', type: 'Strength', room: 'Iron Room', durationMinutes: 60 },
  { id: 'w3', className: 'Vinyasa Flow Yoga', trainerName: 'Sarah Jenkins', time: '12:00 PM - 01:00 PM', day: 'Wednesday', type: 'Mind & Body', room: 'Zen Studio', durationMinutes: 60 },
  { id: 'w4', className: 'Iron Core Circuit', trainerName: 'Marcus Vance', time: '05:30 PM - 06:30 PM', day: 'Wednesday', type: 'Group Fitness', room: 'Dynamic Turf', durationMinutes: 60 },
  { id: 'w5', className: 'Olympic Lifting 101', trainerName: 'Damien Thorne', time: '07:00 PM - 08:30 PM', day: 'Wednesday', type: 'Strength', room: 'Arena Box', durationMinutes: 90 },

  // Thursday
  { id: 'th1', className: 'Zone 2 Cardio Fit', trainerName: 'Elena Rostova', time: '07:00 AM - 08:00 AM', day: 'Thursday', type: 'Cardio', room: 'Cardio Loft', durationMinutes: 60 },
  { id: 'th2', className: 'Bench & Upper Strength', trainerName: 'Marcus Vance', time: '10:00 AM - 11:00 AM', day: 'Thursday', type: 'Strength', room: 'Iron Room', durationMinutes: 60 },
  { id: 'th3', className: 'Mindful Yin Yoga', trainerName: 'Sarah Jenkins', time: '04:30 PM - 05:45 PM', day: 'Thursday', type: 'Mind & Body', room: 'Zen Studio', durationMinutes: 75 },
  { id: 'th4', className: 'Apex CrossFit WOD', trainerName: 'Damien Thorne', time: '06:00 PM - 07:00 PM', day: 'Thursday', type: 'CrossFit', room: 'Arena Box', durationMinutes: 60 },

  // Friday
  { id: 'f1', className: 'Apex CrossFit', trainerName: 'Damien Thorne', time: '06:00 AM - 07:00 AM', day: 'Friday', type: 'CrossFit', room: 'Arena Box', durationMinutes: 60 },
  { id: 'f2', className: 'Total Body Shred', trainerName: 'Elena Rostova', time: '09:00 AM - 10:00 AM', day: 'Friday', type: 'Group Fitness', room: 'Dynamic Turf', durationMinutes: 60 },
  { id: 'f3', className: 'Pranayama & Restore', trainerName: 'Sarah Jenkins', time: '12:00 PM - 01:00 PM', day: 'Friday', type: 'Mind & Body', room: 'Zen Studio', durationMinutes: 60 },
  { id: 'f4', className: 'Heavy Metal Deadlift Club', trainerName: 'Marcus Vance', time: '06:00 PM - 07:30 PM', day: 'Friday', type: 'Strength', room: 'Iron Room', durationMinutes: 90 },

  // Saturday
  { id: 'sa1', className: 'Weekend Warrior WOD', trainerName: 'Damien Thorne', time: '08:30 AM - 10:00 AM', day: 'Saturday', type: 'CrossFit', room: 'Arena Box', durationMinutes: 90 },
  { id: 'sa2', className: 'Power Hour Full Body', trainerName: 'Marcus Vance', time: '10:30 AM - 11:30 AM', day: 'Saturday', type: 'Strength', room: 'Iron Room', durationMinutes: 60 },
  { id: 'sa3', className: 'Decompression Hatha', trainerName: 'Sarah Jenkins', time: '04:00 PM - 05:15 PM', day: 'Saturday', type: 'Mind & Body', room: 'Zen Studio', durationMinutes: 75 },

  // Sunday
  { id: 'su1', className: 'Active Recovery Flow', trainerName: 'Sarah Jenkins', time: '09:00 AM - 10:15 AM', day: 'Sunday', type: 'Mind & Body', room: 'Zen Studio', durationMinutes: 75 },
  { id: 'su2', className: 'Sunday Strength Blast', trainerName: 'Elena Rostova', time: '11:00 AM - 12:00 PM', day: 'Sunday', type: 'Group Fitness', room: 'Dynamic Turf', durationMinutes: 60 },
];

export const TRAINERS: Trainer[] = [
  {
    id: 'marcus',
    name: 'Marcus Vance',
    specialty: 'Powerlifting & Strength',
    role: 'Head Strength Coach',
    bio: 'Marcus has over 15 years coaching professional powerlifters and athletes. He believes that baseline absolute strength is the root of all athletic performance.',
    experienceYears: 15,
    photo: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?q=80&w=1000&auto=format&fit=crop',
    certifications: ['USAPL Senior Coach', 'CSCS *D', 'USAW Olympic Weightlifting Coach', 'B.S. Exercise Physiology'],
    socials: {
      instagram: 'https://instagram.com',
      twitter: 'https://twitter.com',
      youtube: 'https://youtube.com',
    },
  },
  {
    id: 'elena',
    name: 'Elena Rostova',
    specialty: 'Athletics & Body Transformation',
    role: 'Lead Conditioning Coach',
    bio: 'Elena is a former competitive track and field athlete specializing in extreme fat loss, thermogenic metabolic design, and long-term habits.',
    experienceYears: 9,
    photo: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=1000&auto=format&fit=crop',
    certifications: ['NASM-PES Expert', 'ACE Certified Personal Trainer', 'FMS Level 2 Specialist', 'Precision Nutrition L1'],
    socials: {
      instagram: 'https://instagram.com',
      facebook: 'https://facebook.com',
    },
  },
  {
    id: 'damien',
    name: 'Damien Thorne',
    specialty: 'CrossFit & Olympic Lifting',
    role: 'CrossFit Coordinator',
    bio: 'Damien is a three-time CrossFit Games regional competitor with an obsession for high-intensity biomechanical excellence and structural work.',
    experienceYears: 11,
    photo: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1000&auto=format&fit=crop',
    certifications: ['CrossFit Level-3 Coach', 'USAW Senior Coach', 'NASM Corrective Exercise', 'M.S. Kinesiology'],
    socials: {
      instagram: 'https://instagram.com',
      youtube: 'https://youtube.com',
    },
  },
  {
    id: 'sarah',
    name: 'Sarah Jenkins',
    specialty: 'Yoga & Holistic Nutrition',
    role: 'Mindfulness & Nutrition Lead',
    bio: 'Sarah combines metabolic biochemistry with mindful yoga alignment to heal stress, cure athletic imbalances, and perfect physical performance.',
    experienceYears: 8,
    photo: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1000&auto=format&fit=crop',
    certifications: ['RYT-500 Certified Yoga Instructor', 'Registered Holistic Nutritionist (RHN)', 'FST Fascial Stretch Therapist'],
    socials: {
      instagram: 'https://instagram.com',
      twitter: 'https://twitter.com',
    },
  },
];

export const MEMBERSHIP_PLANS = (cycle: 'monthly' | 'annually'): PricingPlan[] => [
  {
    id: 'monthly',
    name: 'Iron Access',
    price: cycle === 'annually' ? 79 : 99,
    actualPrice: cycle === 'annually' ? 79 * 12 : 99,
    period: cycle === 'annually' ? 'billed annually' : 'month',
    billingCycle: cycle === 'annually' ? 'annually' : 'monthly',
    features: [
      'Unlimited access to all Apex gym weights and machines',
      'Fully equipped premium locker rooms & showers',
      'Complimentary initial 1-on-1 Fitness Assessment',
      'Free high-speed fiber Wi-Fi & parking access',
      '2 Guest passes per month',
    ],
    popular: false,
    isVip: false,
    discountText: cycle === 'annually' ? 'Save 20%' : undefined,
  },
  {
    id: 'quarterly',
    name: 'Apex Elite',
    price: cycle === 'annually' ? 119 : 149,
    actualPrice: cycle === 'annually' ? 119 * 12 : 149,
    period: cycle === 'annually' ? 'billed annually' : 'month',
    billingCycle: cycle === 'annually' ? 'annually' : 'monthly',
    features: [
      'All Iron Access benefits included',
      'Access to all premium Group Classes & Yoga Studios',
      'Custom online nutrition template setup',
      'Monthly structural body composition (InBody) analysis',
      '1 Complimentary 1-on-1 personal training session/mo',
      '4 Guest passes per month',
    ],
    popular: true,
    isVip: false,
    discountText: cycle === 'annually' ? 'Save 20%' : undefined,
  },
  {
    id: 'vip',
    name: 'Black Diamond VIP',
    price: cycle === 'annually' ? 239 : 299,
    actualPrice: cycle === 'annually' ? 239 * 12 : 299,
    period: cycle === 'annually' ? 'billed annually' : 'month',
    billingCycle: cycle === 'annually' ? 'annually' : 'monthly',
    features: [
      'All Apex Elite benefits included',
      'Unlimited elite Personal Training (2 sessions per week)',
      '1-on-1 weekly dietitian check-ins & customized food delivery discount',
      'Private keycard lounge and priority sauna access',
      'Complimentary gym laundry service & apparel kit',
      'Hyperbaric oxygen therapy & massage chair recovery',
      'Unlimited guest passes (1 per visit)',
    ],
    popular: false,
    isVip: true,
    discountText: cycle === 'annually' ? 'Save 20% + Swag Kit' : undefined,
  },
];

export const GALLERY = [
  {
    id: 'g1',
    title: 'Main Weight Lifting Arena',
    category: 'Facilities',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop',
    featured: true,
  },
  {
    id: 'g2',
    title: 'Olympic Platforms and Bumper Plates',
    category: 'Equipment',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=2000&auto=format&fit=crop',
    featured: false,
  },
  {
    id: 'g3',
    title: 'CrossFit WOD & Turf Session',
    category: 'Classes',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2000&auto=format&fit=crop',
    featured: false,
  },
  {
    id: 'g4',
    title: 'Elite Cardio Loft & Sled Drills',
    category: 'Facilities',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2000&auto=format&fit=crop',
    featured: true,
  },
  {
    id: 'g5',
    title: 'Advanced Heavy Dumbbell Racks',
    category: 'Equipment',
    image: 'https://images.unsplash.com/photo-1637666062717-1c6bcab4a4ed?q=80&w=2000&auto=format&fit=crop',
    featured: false,
  },
  {
    id: 'g6',
    title: 'Heated Yoga Studio & Recovery',
    category: 'Classes',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000&auto=format&fit=crop',
    featured: false,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'David Reynolds',
    role: 'Member since 2024',
    rating: 5,
    comment: 'Apex Iron has completely restructured my perspective on fitness. The powerlifting coaching under Marcus boosted my compound totals by 160 lbs in just 6 months. Absolute world class equipment.',
    photo: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?q=80&w=1000&auto=format&fit=crop',
    beforeImage: 'https://images.unsplash.com/photo-1505230895246-764734020ebd?q=80&w=1000&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop',
    hasSuccessStory: true,
    successMetric: 'Squat & Deadlift +160 lbs',
  },
  {
    id: 't2',
    name: 'Melissa Vance',
    role: 'Corporate Executive',
    rating: 5,
    comment: 'The elite VIP membership is worth every single dollar. I get custom organic meal plan consultations, top-notch personal training twice a week, and laundry service that saves me hours of work.',
    photo: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=1000&auto=format&fit=crop',
    beforeImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1000&auto=format&fit=crop',
    hasSuccessStory: true,
    successMetric: 'Body Fat Reduced by 14%',
  },
  {
    id: 't3',
    name: 'Robert Chen',
    role: 'CrossFit Enthusiast',
    rating: 5,
    comment: 'The CrossFit coaches here are level 3 certified, extremely attentive, and push you to the limit while prioritizing strict structural safety. The community energy is unmatched.',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop',
    hasSuccessStory: false,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Science of Progressive Overload: Build Muscle Safely',
    excerpt: 'Understand how micro-loading, frequency control, and muscle tension drive true biological hypertrophy without leading to injuries.',
    content: `Building real, long-lasting muscle mass isn't about lifting random heavy weights every session. It's about Progressive Overload.

At its core, progressive overload is the continuous, calculated increase in the stress placed upon the skeletal muscle system during training. When you lift a weight, you cause microscopic damage to your muscle fibers. Your body heals these fibers to make them stronger and thicker—but only if you give them a reason to adapt.

### The Key Methods of Progressive Overload:
1. **Increase Resistance (Weight):** The most obvious method. If you benched 135 lbs last week for 8 reps, try 140 lbs this week.
2. **Increase Volume (Sets/Reps):** If you can't increase the weight, increase the reps. 3 sets of 10 at 135 lbs is more total volume than 3 sets of 8.
3. **Enhance Range of Motion (ROM):** Performing a full-depth squat versus a half-squat places significantly higher tension on the quadriceps and glutes.
4. **Decrease Rest Intervals:** Rest 90 seconds instead of 120 seconds. This increases metabolic stress on the muscle.

At Apex Iron, our coaches map out periodized sheets for every personal training client. This tracks RPE (Rate of Perceived Exertion) to make sure overload remains consistent, structural, and sustainable.`,
    author: 'Marcus Vance',
    date: 'July 10, 2026',
    readTime: '5 Min Read',
    category: 'Workout Guides',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=2000&auto=format&fit=crop',
    likes: 342,
  },
  {
    id: 'b2',
    title: 'Mastering Macro Splits: Nutrition Guide for Gym Starters',
    excerpt: 'Ditch the crash diets. Learn how to calculate your specific protein, carb, and fat distribution to fuels elite performance and shred fat.',
    content: `You can train like a beast, but if your nutrition is suboptimal, your results will suffer. "Macros" (short for macronutrients) are the nutritional building blocks that make up your daily caloric intake. They consist of Protein, Carbohydrates, and Fats.

### Protein: The Repair Specialist
Protein is responsible for rebuilding the muscle fibers damaged during heavy workouts.
* **Caloric Value:** 4 Calories per gram.
* **Daily Target:** Aim for 0.8g to 1.2g of protein per pound of lean body weight if your goal is lean muscle synthesis.
* **Sources:** Chicken breasts, turkey, eggs, wild salmon, grass-fed beef, tofu, and whey isolate.

### Carbohydrates: The High-Octane Fuel
Carbs are stored in your muscles as glycogen. Glycogen is the primary anaerobic fuel source used during heavy squats, deadlifts, and high-intensity HIIT sprints.
* **Caloric Value:** 4 Calories per gram.
* **Daily Target:** 35% - 50% of your total calories depending on energy expenditure.
* **Sources:** Sweet potatoes, brown rice, oats, quinoa, and berries.

### Healthy Fats: The Hormone Optimizer
Fats are critical for supporting brain function, maintaining structural joint lubrication, and regulating essential muscle-building hormones like testosterone.
* **Caloric Value:** 9 Calories per gram.
* **Daily Target:** 20% - 30% of your daily intake.
* **Sources:** Avocados, whole eggs, almonds, walnuts, olive oil, and organic peanut butter.

Ditch the calorie-crashing diets and align your targets scientifically. Book a session with Sarah Jenkins, our Registered Nutritionist, to construct a bespoke macro plan.`,
    author: 'Sarah Jenkins',
    date: 'July 05, 2026',
    readTime: '7 Min Read',
    category: 'Nutrition',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2000&auto=format&fit=crop',
    likes: 218,
  },
  {
    id: 'b3',
    title: 'The Central Nervous System (CNS) & Active Recovery',
    excerpt: 'Overtraining is real. Discover how cold plunges, active yoga, and dynamic stretching recharge your nervous system and joint health.',
    content: `Muscles do not grow while you are training; they grow while you are sleeping. In fact, chronic high-intensity lifting without periodized recovery leads to Central Nervous System (CNS) fatigue.

### What is CNS Fatigue?
When you perform heavy lifts (above 85% of your 1-Rep Max) or do high-intensity CrossFit workouts, your brain has to send massive electrical impulses to recruit motor units. Over time, the receptor sites become temporarily desensitized. This leads to diminished strength, loss of focus, poor sleep quality, and a higher injury rate.

### Essential Recovery Tools for Elite Performance:
1. **Contrast Therapy:** Alternate between 15 minutes in our dynamic sauna and 3 minutes in our 45°F cold plunge pool to flush cellular metabolic waste.
2. **Active Mobility:** Instead of taking a complete couch day, do 45 minutes of gentle Vinyasa Flow or passive Yin Yoga to expand joint range of motion and bring fresh oxygenated blood to recovering tissues.
3. **Uncompromised Sleep:** Aim for at least 8 hours of sleep. Deep sleep triggers massive surges of natural Growth Hormone.

Recovery isn't laziness; it is an active physical strategy. Prioritize it just as highly as your heavy compound lifts.`,
    author: 'Elena Rostova',
    date: 'June 28, 2026',
    readTime: '6 Min Read',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000&auto=format&fit=crop',
    likes: 195,
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    question: 'How do I schedule a session with a Personal Trainer?',
    answer: 'You can easily book or modify personal coaching sessions directly in our gym app or by speaking with the reception desk. Alternatively, you can use the interactive booking form on our website or click "Book a Free Trial" on our home screen to set up your initial assessment.',
    category: 'Training',
  },
  {
    id: 'f2',
    question: 'Are group classes included in the standard membership?',
    answer: 'The "Apex Elite" and "Black Diamond VIP" tiers include unrestricted, unlimited access to all group classes, including CrossFit, Power Yoga, and HIIT. The basic "Iron Access" plan grants access to weights and machines, with group classes available as individual drop-ins ($15/class).',
    category: 'Membership',
  },
  {
    id: 'f3',
    question: 'Is there a minimum contract length for membership accounts?',
    answer: 'We prioritize flexibility. Our monthly memberships run on a month-to-month rolling cycle with no exit fees (requires 10 days notice before the next billing date). Choosing our annual memberships provides a massive 20% discount but commits to a 12-month period.',
    category: 'Membership',
  },
  {
    id: 'f4',
    question: 'What amenities are available in the premium locker rooms?',
    answer: 'Our luxury facilities offer code-locked private lockers, keyless access, executive rainfall showers, dry cedar wood saunas, Dyson blow dryers, organic skin/haircare products, and complimentary eucalyptus cooling towels.',
    category: 'Facilities',
  },
  {
    id: 'f5',
    question: 'Do you offer nutritional counseling or diet templates?',
    answer: 'Yes! Our Registered Dietitian, Sarah Jenkins, offers customized macro splits, weekly check-ins, and body composition updates. This is included fully in our VIP tier and available as an add-on to any other plan.',
    category: 'Training',
  },
];
