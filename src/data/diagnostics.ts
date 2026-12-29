export type ServiceCategory =
  | 'MRI Scan'
  | 'CT Scan'
  | 'Specialized Scans'
  | 'Ultrasound'
  | 'Digital X-Ray'
  | 'Cardiac & Neuro'
  | 'Pathology & Blood'
  | 'Home Visit & Care';

export interface DiagnosticItem {
  id: string;
  name: string;
  category: ServiceCategory;
  price: number;
  priceLabel?: string;
  turnaround: string;
  preparation: string;
  homeAvailable: boolean;
  popular?: boolean;
  note?: string;
}

export interface FeaturedCategory {
  id: string;
  category: ServiceCategory;
  title: string;
  startingPrice: string;
  summary: string;
  highlights: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
}

export const CONTACT = {
  brandName: 'Delhi Advance MRI Centre',
  shortBrand: 'Delhi Advance MRI',
  doctorName: 'Dr. Arun Yadav',
  phoneDisplay: '8882863432',
  phoneFormatted: '+91 8882863432',
  phoneTel: 'tel:+918882863432',
  whatsappNumber: '918882863432',
  facebookUrl:
    'https://www.facebook.com/delhiadvancemricentre?rdid=33NelSFNP1G8Gkb3&share_url=https%253A%252F%252Fwww.facebook.com%252Fshare%252F1Duoz6Hjk6%252F#',
  handle: 'delhi_advance_mri_centre',
  hours: 'Open 7 Days · 7:00 AM – 10:00 PM',
  baseAddress:
    'Rohini (Sectors 8, 9, 10, 11 & 16), Prashant Vihar & Pitampura, North-West Delhi — Delhi NCR',
  addressNote:
    'Home visits & partner diagnostic centres across North-West Delhi. Exact nearest centre address is shared on WhatsApp at booking.',
  regionSummary: 'North-West Delhi · Kirari to Rohini & Delhi NCR',
};

export const IMAGES = {
  heroMri: '/src/assets/images/hero_mri_scanner_1798542313090.jpg',
  mriCard: '/src/assets/images/mri_card_patient_scan_1798542851107.jpg',
  doctorPortrait: '/src/assets/images/doctor_arun_portrait_1798542313443.jpg',
  ctSuite: '/src/assets/images/ct_scan_suite_1798542315059.jpg',
  ultrasound: '/src/assets/images/ultrasound_diagnostic_1798542315580.jpg',
  xray: '/src/assets/images/digital_xray_room_1798542316083.jpg',
  homeVisit: '/src/assets/images/home_blood_collection_1798542316333.jpg',
};

export const SERVICE_AREAS: { name: string; zone: string; eta: string }[] = [
  { name: 'Rohini Sector 8', zone: 'Rohini', eta: 'Same-day slot & visit' },
  { name: 'Rohini Sector 9', zone: 'Rohini', eta: 'Same-day slot & visit' },
  { name: 'Rohini Sector 10', zone: 'Rohini', eta: 'Same-day slot & visit' },
  { name: 'Rohini Sector 11', zone: 'Rohini', eta: 'Same-day slot & visit' },
  { name: 'Rohini Sector 16', zone: 'Rohini', eta: 'Same-day slot & visit' },
  { name: 'Prashant Vihar', zone: 'Rohini', eta: 'Same-day slot & visit' },
  { name: 'Pitampura', zone: 'North-West', eta: 'Same-day slot & visit' },
  { name: 'Budh Vihar', zone: 'Rohini Ext.', eta: 'Home visit available' },
  { name: 'Mangolpuri', zone: 'Outer Delhi', eta: 'Home visit available' },
  { name: 'Kirari', zone: 'Outer Delhi', eta: 'Home visit available' },
  { name: 'Begampur', zone: 'North-West', eta: 'Home visit available' },
  { name: 'Narela', zone: 'North Delhi', eta: 'Partner slot & visit' },
  { name: 'Kanjhawala', zone: 'North-West', eta: 'Home visit available' },
  { name: 'Mundka', zone: 'West Delhi', eta: 'Partner slot & visit' },
  { name: 'Delhi NCR', zone: 'Regional', eta: 'Call to confirm slot' },
];

export const ALL_18_SERVICES: {
  number: string;
  name: string;
  category: ServiceCategory;
  searchHint?: string;
}[] = [
  { number: '01', name: 'MRI Scan – All Parts & Whole Body MRI', category: 'MRI Scan' },
  { number: '02', name: 'CT Scan – All Types of CT Scan', category: 'CT Scan' },
  { number: '03', name: 'PET-CT Scan / PET Scan', category: 'Specialized Scans', searchHint: 'PET' },
  { number: '04', name: 'Ultrasound (USG)', category: 'Ultrasound' },
  { number: '05', name: 'Colour Doppler', category: 'Ultrasound', searchHint: 'Doppler' },
  { number: '06', name: 'Digital X-Ray', category: 'Digital X-Ray' },
  { number: '07', name: 'Mammography', category: 'Specialized Scans', searchHint: 'Mammography' },
  { number: '08', name: 'DEXA Scan / Bone Densitometry', category: 'Specialized Scans', searchHint: 'DEXA' },
  { number: '09', name: 'ECG', category: 'Cardiac & Neuro', searchHint: 'ECG' },
  { number: '10', name: '2D Echo', category: 'Cardiac & Neuro', searchHint: 'Echo' },
  { number: '11', name: 'TMT (Treadmill Test)', category: 'Cardiac & Neuro', searchHint: 'TMT' },
  { number: '12', name: 'EEG', category: 'Cardiac & Neuro', searchHint: 'EEG' },
  { number: '13', name: 'NCV Test', category: 'Cardiac & Neuro', searchHint: 'NCV' },
  { number: '14', name: 'EMG Test', category: 'Cardiac & Neuro', searchHint: 'EMG' },
  { number: '15', name: 'DTPA Scan', category: 'Specialized Scans', searchHint: 'DTPA' },
  { number: '16', name: 'Blood Tests & Pathology', category: 'Pathology & Blood' },
  { number: '17', name: 'Complete Health Checkup Packages', category: 'Pathology & Blood', searchHint: 'Full Body' },
  { number: '18', name: 'Home Blood Sample Collection', category: 'Home Visit & Care', searchHint: 'Sample' },
];

export const FEATURED_CATEGORIES: FeaturedCategory[] = [
  {
    id: 'mri',
    category: 'MRI Scan',
    title: 'MRI Scan Imaging',
    startingPrice: 'From ₹2,999',
    summary:
      'High-clarity brain, spine, joint, abdomen, contrast, and whole-body MRI scans arranged at trusted Delhi centres with priority scheduling and zero long queues.',
    highlights: 'All Parts & Whole Body · Same-day report',
    image: IMAGES.mriCard,
    imageAlt:
      'Radiology specialist reviewing crisp MRI brain and spine scans at a modern workstation',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'ct',
    category: 'CT Scan',
    title: 'Multi-Slice CT & Specialized Scans',
    startingPrice: 'From ₹1,799',
    summary:
      'All types of NCCT and CECT scans plus PET-CT, DTPA Scan, Mammography, and DEXA Bone Densitometry through our partner diagnostic centres.',
    highlights: 'CT, PET-CT, DTPA, Mammography & DEXA',
    image: IMAGES.ctSuite,
    imageAlt: 'Spotless multi-slice CT scan radiology room with white scanner gantry',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'ultrasound',
    category: 'Ultrasound',
    title: 'Ultrasound & Colour Doppler',
    startingPrice: 'From ₹599',
    summary:
      'Whole abdomen, pelvis, KUB, pregnancy anomaly scans, and vascular Colour Doppler examinations conducted with gentle care and quick reporting.',
    highlights: 'Abdomen, Pregnancy & Colour Doppler',
    image: IMAGES.ultrasound,
    imageAlt: 'Clean modern ultrasound diagnostic console next to examination couch',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'xray',
    category: 'Digital X-Ray',
    title: 'Digital X-Ray, Cardiac & Neuro',
    startingPrice: 'From ₹249',
    summary:
      'Digital and portable X-Ray alongside ECG, 2D Echo, TMT, EEG, NCV, and EMG testing coordinated with fast reporting across Delhi NCR.',
    highlights: 'X-Ray · ECG · 2D Echo · TMT · EEG · NCV · EMG',
    image: IMAGES.xray,
    imageAlt: 'Bright modern digital X-ray diagnostic room with overhead imaging arm',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'home-visit',
    category: 'Pathology & Blood',
    title: 'Blood Tests & Home Visits',
    startingPrice: 'From ₹199',
    summary:
      'Dr. Arun Yadav personally coordinates home visits for patient checks, blood sample collection, and complete full-body health checkup packages.',
    highlights: 'All blood tests · Home sample pickup · Free above ₹999',
    image: IMAGES.homeVisit,
    imageAlt: 'Doctor reviewing diagnostic clipboard with a senior patient at home',
    aspectClass: 'aspect-[4/3]',
  },
];

export const ALL_CATEGORIES: ('All' | ServiceCategory)[] = [
  'All',
  'MRI Scan',
  'CT Scan',
  'Specialized Scans',
  'Ultrasound',
  'Digital X-Ray',
  'Cardiac & Neuro',
  'Pathology & Blood',
  'Home Visit & Care',
];

export const DIAGNOSTIC_ITEMS: DiagnosticItem[] = [
  // MRI Scan
  {
    id: 'mri-brain-plain',
    name: 'MRI Brain (Plain)',
    category: 'MRI Scan',
    price: 2999,
    turnaround: 'Same day',
    preparation: 'Remove metallic items & jewellery before scan',
    homeAvailable: false,
    popular: true,
    note: 'Starting rate',
  },
  {
    id: 'mri-cervical-spine',
    name: 'MRI Cervical Spine',
    category: 'MRI Scan',
    price: 2999,
    turnaround: 'Same day',
    preparation: 'No fasting needed; carry prior X-ray if available',
    homeAvailable: false,
    popular: true,
  },
  {
    id: 'mri-ls-spine',
    name: 'MRI Lumbar Spine (LS Spine)',
    category: 'MRI Scan',
    price: 2999,
    turnaround: 'Same day',
    preparation: 'Wear comfortable cotton clothing without metal zips',
    homeAvailable: false,
    popular: true,
  },
  {
    id: 'mri-dorsal-spine',
    name: 'MRI Dorsal Spine',
    category: 'MRI Scan',
    price: 2999,
    turnaround: 'Same day',
    preparation: 'No special fasting required',
    homeAvailable: false,
  },
  {
    id: 'mri-knee-single',
    name: 'MRI Knee Joint (Single)',
    category: 'MRI Scan',
    price: 3499,
    turnaround: 'Same day',
    preparation: 'Bring doctor prescription & previous injury notes',
    homeAvailable: false,
    popular: true,
  },
  {
    id: 'mri-shoulder',
    name: 'MRI Shoulder Joint (Single)',
    category: 'MRI Scan',
    price: 3999,
    turnaround: 'Same day',
    preparation: 'Inform about any surgical implants beforehand',
    homeAvailable: false,
  },
  {
    id: 'mri-brain-contrast',
    name: 'MRI Brain with Contrast / Angio',
    category: 'MRI Scan',
    price: 4999,
    turnaround: 'Same day',
    preparation: '4 hours fasting & recent serum creatinine report',
    homeAvailable: false,
  },
  {
    id: 'mri-whole-spine',
    name: 'MRI Whole Spine Screening',
    category: 'MRI Scan',
    price: 5499,
    turnaround: 'Same day',
    preparation: 'Allow 40–50 minutes at imaging suite',
    homeAvailable: false,
  },
  {
    id: 'mri-abdomen-pelvis',
    name: 'MRI Pelvis / Upper Abdomen',
    category: 'MRI Scan',
    price: 5999,
    turnaround: 'Same day',
    preparation: '4–6 hours fasting recommended',
    homeAvailable: false,
  },
  {
    id: 'mri-whole-body',
    name: 'Whole Body MRI Screening',
    category: 'MRI Scan',
    price: 9999,
    priceLabel: 'Call for Quote',
    turnaround: 'Same day / Next day',
    preparation: 'Full-body preventive & oncology screening; prior slot required',
    homeAvailable: false,
  },

  // CT Scan
  {
    id: 'ct-ncct-head',
    name: 'NCCT Head / Brain',
    category: 'CT Scan',
    price: 1799,
    turnaround: 'Same day',
    preparation: 'No fasting required; quick 10-minute scan',
    homeAvailable: false,
    popular: true,
    note: 'Starting rate',
  },
  {
    id: 'ct-ncct-pns',
    name: 'NCCT PNS (Paranasal Sinuses)',
    category: 'CT Scan',
    price: 1999,
    turnaround: 'Same day',
    preparation: 'No special preparation needed',
    homeAvailable: false,
  },
  {
    id: 'ct-hrct-chest',
    name: 'HRCT Chest (High Resolution)',
    category: 'CT Scan',
    price: 2499,
    turnaround: 'Same day',
    preparation: 'No fasting required; carry prior chest X-ray',
    homeAvailable: false,
    popular: true,
  },
  {
    id: 'ct-ncct-kub',
    name: 'NCCT KUB (Kidney Stone)',
    category: 'CT Scan',
    price: 2799,
    turnaround: 'Same day',
    preparation: 'Drink plain water before arrival if advised',
    homeAvailable: false,
    popular: true,
  },
  {
    id: 'ct-spine-joint',
    name: 'CT Spine / Joint (Single Region)',
    category: 'CT Scan',
    price: 2999,
    turnaround: 'Same day',
    preparation: 'No fasting required',
    homeAvailable: false,
  },
  {
    id: 'ct-cect-abdomen',
    name: 'CECT Whole Abdomen (Contrast)',
    category: 'CT Scan',
    price: 3999,
    turnaround: 'Same day',
    preparation: '6 hours fasting & serum creatinine report',
    homeAvailable: false,
  },

  // Specialized Scans (PET-CT, Mammography, DEXA, DTPA)
  {
    id: 'spec-pet-ct',
    name: 'PET-CT Scan / Whole Body PET Scan',
    category: 'Specialized Scans',
    price: 11999,
    priceLabel: 'From ₹11,999',
    turnaround: 'Same day / Next day',
    preparation: '6 hours fasting & recent blood sugar report; prior booking essential',
    homeAvailable: false,
    popular: true,
  },
  {
    id: 'spec-dtpa',
    name: 'DTPA Scan (Renal Nuclear Scan)',
    category: 'Specialized Scans',
    price: 3999,
    priceLabel: 'From ₹3,999',
    turnaround: 'Same day / Next day',
    preparation: 'Stay well hydrated; carry prior KFT & ultrasound reports',
    homeAvailable: false,
  },
  {
    id: 'spec-mammography',
    name: 'Digital Mammography (Both Breasts)',
    category: 'Specialized Scans',
    price: 1499,
    priceLabel: 'From ₹1,499',
    turnaround: 'Same day',
    preparation: 'Avoid deodorant/talcum powder on the day of examination',
    homeAvailable: false,
  },
  {
    id: 'spec-dexa',
    name: 'DEXA Scan / Bone Densitometry',
    category: 'Specialized Scans',
    price: 1799,
    priceLabel: 'From ₹1,799',
    turnaround: 'Same day',
    preparation: 'Skip calcium supplements 24 hours prior to scan',
    homeAvailable: false,
  },

  // Ultrasound & Colour Doppler
  {
    id: 'usg-pelvis',
    name: 'Ultrasound Lower Abdomen / Pelvis',
    category: 'Ultrasound',
    price: 599,
    turnaround: 'Same day',
    preparation: 'Full bladder required (drink 4–5 glasses water)',
    homeAvailable: false,
  },
  {
    id: 'usg-kub',
    name: 'Ultrasound KUB (Kidney & Bladder)',
    category: 'Ultrasound',
    price: 599,
    turnaround: 'Same day',
    preparation: 'Full bladder required before scan',
    homeAvailable: false,
  },
  {
    id: 'usg-whole-abdomen',
    name: 'Ultrasound Whole Abdomen',
    category: 'Ultrasound',
    price: 699,
    turnaround: 'Same day',
    preparation: '6 hours fasting with moderately full bladder',
    homeAvailable: false,
    popular: true,
  },
  {
    id: 'usg-pregnancy-basic',
    name: 'Obstetric / Pregnancy Ultrasound (Level 1)',
    category: 'Ultrasound',
    price: 799,
    turnaround: 'Same day',
    preparation: 'Carry ID proof, prescription & ANC card (Form F)',
    homeAvailable: false,
  },
  {
    id: 'usg-tvs-small-parts',
    name: 'TVS / Thyroid / Breast / Scrotum USG',
    category: 'Ultrasound',
    price: 999,
    turnaround: 'Same day',
    preparation: 'Follow specific doctor instruction on call',
    homeAvailable: false,
  },
  {
    id: 'usg-doppler',
    name: 'Colour Doppler (Limb / Carotid / Renal)',
    category: 'Ultrasound',
    price: 1499,
    turnaround: 'Same day',
    preparation: 'No special fasting needed',
    homeAvailable: false,
    popular: true,
  },
  {
    id: 'usg-level-2',
    name: 'Level II Anomaly Scan (Pregnancy)',
    category: 'Ultrasound',
    price: 1799,
    turnaround: 'Same day',
    preparation: 'Prior appointment required; bring ID & prescription',
    homeAvailable: false,
  },

  // Digital X-Ray
  {
    id: 'xray-chest',
    name: 'Digital X-Ray Chest (PA View)',
    category: 'Digital X-Ray',
    price: 299,
    turnaround: 'Same day',
    preparation: 'No preparation required',
    homeAvailable: false,
    popular: true,
  },
  {
    id: 'xray-joint',
    name: 'Digital X-Ray Knee / Shoulder / Limb',
    category: 'Digital X-Ray',
    price: 349,
    turnaround: 'Same day',
    preparation: 'Single view; dual view available on call',
    homeAvailable: false,
  },
  {
    id: 'xray-spine',
    name: 'Digital X-Ray Spine (AP / Lateral)',
    category: 'Digital X-Ray',
    price: 399,
    turnaround: 'Same day',
    preparation: 'Remove belt or metallic buttons',
    homeAvailable: false,
  },
  {
    id: 'xray-kub',
    name: 'Digital X-Ray KUB / Pelvis',
    category: 'Digital X-Ray',
    price: 399,
    turnaround: 'Same day',
    preparation: 'No fasting required',
    homeAvailable: false,
  },
  {
    id: 'xray-portable-home',
    name: 'Portable X-Ray at Home (Bedside)',
    category: 'Digital X-Ray',
    price: 999,
    turnaround: 'Same day',
    preparation: 'Ideal for senior citizens & post-surgery patients',
    homeAvailable: true,
  },

  // Cardiac & Neuro Tests (ECG, 2D Echo, TMT, EEG, NCV, EMG)
  {
    id: 'cardio-ecg',
    name: 'ECG (Electrocardiogram)',
    category: 'Cardiac & Neuro',
    price: 249,
    priceLabel: 'From ₹249',
    turnaround: 'Same day',
    preparation: 'Centre & bedside home ECG option available',
    homeAvailable: true,
    popular: true,
  },
  {
    id: 'cardio-2d-echo',
    name: '2D Echo (Echocardiography)',
    category: 'Cardiac & Neuro',
    price: 1499,
    priceLabel: 'From ₹1,499',
    turnaround: 'Same day',
    preparation: 'No fasting needed; carry previous ECG if available',
    homeAvailable: false,
    popular: true,
  },
  {
    id: 'cardio-tmt',
    name: 'TMT (Treadmill Stress Test)',
    category: 'Cardiac & Neuro',
    price: 1499,
    priceLabel: 'From ₹1,499',
    turnaround: 'Same day',
    preparation: 'Wear walking shoes & light cotton clothes; 2–3 hrs light gap after meal',
    homeAvailable: false,
  },
  {
    id: 'neuro-eeg',
    name: 'EEG (Electroencephalogram)',
    category: 'Cardiac & Neuro',
    price: 1499,
    priceLabel: 'From ₹1,499',
    turnaround: 'Same day',
    preparation: 'Clean dry hair without oil/gel before recording',
    homeAvailable: false,
  },
  {
    id: 'neuro-ncv',
    name: 'NCV Test (Nerve Conduction Velocity)',
    category: 'Cardiac & Neuro',
    price: 1499,
    priceLabel: 'From ₹1,499',
    turnaround: 'Same day',
    preparation: 'Avoid applying lotion or oil to arms/legs before test',
    homeAvailable: false,
  },
  {
    id: 'neuro-emg',
    name: 'EMG Test (Electromyography)',
    category: 'Cardiac & Neuro',
    price: 1999,
    priceLabel: 'From ₹1,999',
    turnaround: 'Same day',
    preparation: 'Carry doctor prescription & inform if taking blood thinners',
    homeAvailable: false,
  },

  // Pathology & Blood
  {
    id: 'lab-cbc',
    name: 'CBC (Complete Blood Count)',
    category: 'Pathology & Blood',
    price: 249,
    turnaround: 'Same day',
    preparation: 'No fasting required',
    homeAvailable: true,
  },
  {
    id: 'lab-hba1c',
    name: 'HbA1c (3-Month Diabetes Average)',
    category: 'Pathology & Blood',
    price: 399,
    turnaround: 'Same day',
    preparation: 'No fasting required',
    homeAvailable: true,
  },
  {
    id: 'lab-thyroid',
    name: 'Thyroid Profile (T3, T4, TSH)',
    category: 'Pathology & Blood',
    price: 399,
    turnaround: 'Same day',
    preparation: 'Morning sample preferred before medication',
    homeAvailable: true,
    popular: true,
  },
  {
    id: 'lab-lft',
    name: 'Liver Function Test (LFT)',
    category: 'Pathology & Blood',
    price: 449,
    turnaround: 'Same day',
    preparation: '8–10 hours fasting preferred',
    homeAvailable: true,
  },
  {
    id: 'lab-kft',
    name: 'Kidney Function Test (KFT)',
    category: 'Pathology & Blood',
    price: 449,
    turnaround: 'Same day',
    preparation: 'Required before most contrast MRI/CT scans',
    homeAvailable: true,
  },
  {
    id: 'lab-lipid',
    name: 'Lipid Profile (Cholesterol Panel)',
    category: 'Pathology & Blood',
    price: 499,
    turnaround: 'Same day',
    preparation: '10–12 hours overnight fasting required',
    homeAvailable: true,
  },
  {
    id: 'lab-fever',
    name: 'Fever Profile (Dengue, Malaria, Typhoid, CBC)',
    category: 'Pathology & Blood',
    price: 699,
    turnaround: 'Same day',
    preparation: 'No fasting needed; urgent home pickup available',
    homeAvailable: true,
  },
  {
    id: 'lab-vit-combo',
    name: 'Vitamin D & Vitamin B12 Combo',
    category: 'Pathology & Blood',
    price: 999,
    turnaround: 'Same day',
    preparation: 'No strict fasting required',
    homeAvailable: true,
    popular: true,
  },
  {
    id: 'lab-full-basic',
    name: 'Complete Health Checkup Package (60+ Tests)',
    category: 'Pathology & Blood',
    price: 999,
    turnaround: 'Same day',
    preparation: '10–12 hours fasting · Free home pickup included',
    homeAvailable: true,
    popular: true,
  },
  {
    id: 'lab-full-master',
    name: 'Master Full Body Package (85+ Tests + Vit D & B12)',
    category: 'Pathology & Blood',
    price: 1999,
    turnaround: 'Same day',
    preparation: '10–12 hours fasting · Free home pickup included',
    homeAvailable: true,
  },

  // Home Visit & Care
  {
    id: 'care-home-doctor',
    name: 'Dr. Arun Yadav Home Visit & Assessment',
    category: 'Home Visit & Care',
    price: 499,
    turnaround: 'On-call visit',
    preparation: 'Direct bedside check, vitals & diagnostic guidance',
    homeAvailable: true,
    popular: true,
  },
  {
    id: 'care-home-sample',
    name: 'Home Blood Sample Collection',
    category: 'Home Visit & Care',
    price: 199,
    priceLabel: '₹199 (Free ₹999+)',
    turnaround: 'Same day',
    preparation: 'Sterile single-use collection kits across covered areas',
    homeAvailable: true,
  },
  {
    id: 'care-priority-coord',
    name: 'MRI / CT / PET-CT Slot Booking & Coordination',
    category: 'Home Visit & Care',
    price: 0,
    priceLabel: 'Complimentary',
    turnaround: 'Immediate',
    preparation: 'Direct call confirmation with best affordable partner rate',
    homeAvailable: true,
  },
  {
    id: 'care-report-review',
    name: 'Report Explanation on Call / WhatsApp',
    category: 'Home Visit & Care',
    price: 0,
    priceLabel: 'Included',
    turnaround: 'Same day',
    preparation: 'Plain-language walkthrough of your scan or blood report',
    homeAvailable: true,
  },
];

export const CARE_STEPS = [
  {
    number: '01.',
    title: 'Call or send prescription',
    description:
      'Dial 8882863432 or share a photo of your doctor’s slip on WhatsApp. Tell us your area and preferred timing.',
  },
  {
    number: '02.',
    title: 'Doctor visit or priority slot',
    description:
      'For home visits and blood tests, Dr. Arun Yadav comes directly to your doorstep. For MRI, CT, PET-CT, Ultrasound, Echo, or X-Ray, we lock an immediate affordable slot.',
  },
  {
    number: '03.',
    title: 'Comfortable testing, zero rush',
    description:
      'All tests are carried out with hygienic protocols, clear instructions, and personal guidance — especially supportive for elderly patients.',
  },
  {
    number: '04.',
    title: 'Same-day digital report',
    description:
      'Receive verified PDF reports directly on WhatsApp along with printed film/report options and guidance on what the results show.',
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
