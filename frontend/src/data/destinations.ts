export interface Destination {
  id: string;
  name: string;
  shortName: string;
  image: string;
  duration: string;
  rating: number;
  description: string;
  detailedDescription: string;
  highlights: string[];
  activities: string[];
  bestTimeToVisit: string;
  howToReach: string;
  gallery: string[];
  videoUrl: string;
  facts: {
    area: string;
    population: string;
    famousFor: string;
    climate: string;
    language: string;
  };
  itinerary: {
    day: number;
    title: string;
    activities: string[];
  }[];
  inclusions: string[];
  exclusions: string[];
}

export const destinations: Destination[] = [
  {
    id: 'havelock-island',
    name: 'Havelock Island (Swaraj Dweep)',
    shortName: 'Havelock Island',
    image: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752694843/616d2cfe68158194_7-1_du4i2m.png',
    //price: 'From ₹15,999',
    duration: '1-2 days',
    rating: 4.9,
    description: 'Famous for Radhanagar Beach, pristine waters, and world-class scuba diving.',
    detailedDescription: 'Havelock Island, officially known as Swaraj Dweep, is the crown jewel of the Andaman Islands. This tropical paradise is renowned for its pristine beaches, crystal-clear turquoise waters, and vibrant coral reefs. The island offers the perfect blend of relaxation and adventure, making it a must-visit destination for beach lovers, diving enthusiasts, and nature seekers.',
    highlights: [
      'Radhanagar Beach - Asia\'s Best Beach',
      'Elephant Beach - Perfect for Water Sports',
      'World-class Scuba Diving Sites',
      'Pristine Coral Reefs',
      'Sunset Point Views',
      'Mangrove Kayaking'
    ],
    activities: [
      'Scuba Diving',
      'Snorkeling',
      'Sea Walking',
      'Kayaking',
      'Jet Skiing',
      'Parasailing',
      'Beach Hopping',
      'Sunset Photography'
    ],
    bestTimeToVisit: 'October to May (Peak season: December to February)',
    howToReach: 'Ferry from Port Blair (2.5 hours) or helicopter service (20 minutes)',
    gallery: [
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752694843/616d2cfe68158194_7-1_du4i2m.png',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752694841/symphony-palms-beach_uxqfcj.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752694939/070623095401-1509546151_Underwater-Scuba-diver-explore-and-enjo_tnvzqx.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752694840/nemo-beach-havelock-island-andaman_cp92ba.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752694836/Havelock-Island_nrxdzs.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752694833/5fa3ffda84b6e181_geography_of_havelock_island_eybnct.jpg'
    ],
    videoUrl: 'https://www.youtube.com/embed/aq8UpXPo054?si=f07yG9xYiPNv3sRT&amp',
    facts: {
      area: '113.93 sq km',
      population: '5,354',
      famousFor: 'Radhanagar Beach, Scuba Diving, Coral Reefs',
      climate: 'Tropical Maritime',
      language: 'Hindi, English, Bengali, Tamil'
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Beach Exploration',
        activities: [
          'Arrival at Havelock Island via ferry',
          'Check-in to beach resort',
          'Visit Radhanagar Beach for sunset',
          'Welcome dinner at beachside restaurant'
        ]
      },
      {
        day: 2,
        title: 'Water Sports Adventure',
        activities: [
          'Early morning scuba diving session',
          'Breakfast at resort',
          'Elephant Beach water sports',
          'Snorkeling and sea walking',
          'Beach relaxation'
        ]
      },
      {
        day: 3,
        title: 'Island Exploration',
        activities: [
          'Mangrove kayaking tour',
          'Visit Kalapathar Beach',
          'Local village tour',
          'Sunset photography at Radhanagar',
          'Farewell dinner'
        ]
      },
      {
        day: 4,
        title: 'Departure',
        activities: [
          'Morning beach walk',
          'Check-out and souvenir shopping',
          'Departure via ferry to Port Blair'
        ]
      }
    ],
    inclusions: [
      'Accommodation in beach resort',
      'All meals (breakfast, lunch, dinner)',
      'Ferry transfers',
      'Scuba diving with equipment',
      'Water sports activities',
      'Professional guide',
      'All entry fees'
    ],
    exclusions: [
      'Airfare to/from Port Blair',
      'Personal expenses',
      'Alcoholic beverages',
      'Travel insurance',
      'Tips and gratuities'
    ]
  },
  {
    id: 'neil-island',
    name: 'Neil Island (Shaheed Dweep)',
    shortName: 'Neil Island',
    image: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752695426/636ab690-a610-4aab-acc3-0450bf2b6098_dam97p_vperfx.jpg',
    //price: 'From ₹12,999',
    duration: '1-2 days',
    rating: 4.8,
    description: 'Coral reefs, natural rock formations, and peaceful beaches perfect for relaxation.',
    detailedDescription: 'Neil Island, now officially called Shaheed Dweep, is a serene and picturesque island known for its laid-back atmosphere and natural beauty. This small island is perfect for those seeking tranquility away from crowds, featuring stunning coral reefs, unique rock formations, and some of the most peaceful beaches in the Andaman archipelago.',
    highlights: [
      'Natural Bridge Rock Formation',
      'Bharatpur Beach Coral Reefs',
      'Laxmanpur Beach Sunset',
      'Peaceful Island Atmosphere',
      'Coral Viewing at Low Tide',
      'Traditional Island Life'
    ],
    activities: [
      'Coral Viewing',
      'Snorkeling',
      'Beach Walking',
      'Cycling Around Island',
      'Photography',
      'Sunset Watching',
      'Local Village Tours',
      'Glass Bottom Boat Rides'
    ],
    bestTimeToVisit: 'November to April (Ideal for coral viewing)',
    howToReach: 'Ferry from Port Blair (1.5 hours) or from Havelock Island (1 hour)',
    gallery: [
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752695435/61cc2d135eb15159_shutterstock_1307839717_jdbr2m.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752695425/46671440364_0050af9222_b_ds8yej.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752695436/61c968f271c3b158_k3_vgi6c8.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752695437/WhatsApp-Image-2024-03-23-at-9.29.48-PM-1024x768_swu7gy.jpg'
    ],
    videoUrl: 'https://www.youtube.com/embed/No3aOPjgYRg?si=imfhZdVy7ly3P12O&amp',
    facts: {
      area: '18.9 sq km',
      population: '2,868',
      famousFor: 'Natural Bridge, Coral Reefs, Peaceful Beaches',
      climate: 'Tropical Maritime',
      language: 'Hindi, English, Bengali'
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Natural Bridge',
        activities: [
          'Arrival via ferry',
          'Check-in to eco-resort',
          'Visit Natural Bridge at low tide',
          'Sunset at Laxmanpur Beach'
        ]
      },
      {
        day: 2,
        title: 'Coral Exploration',
        activities: [
          'Early morning coral viewing at Bharatpur Beach',
          'Glass bottom boat ride',
          'Island cycling tour',
          'Local village interaction',
          'Beach relaxation'
        ]
      },
      {
        day: 3,
        title: 'Departure',
        activities: [
          'Morning beach walk',
          'Souvenir shopping',
          'Check-out and ferry departure'
        ]
      }
    ],
    inclusions: [
      'Eco-resort accommodation',
      'All meals',
      'Ferry transfers',
      'Bicycle rental',
      'Glass bottom boat ride',
      'Local guide',
      'Entry fees'
    ],
    exclusions: [
      'Airfare',
      'Personal expenses',
      'Travel insurance',
      'Tips'
    ]
  },
  {
    id: 'port-blair',
    name: 'Port Blair',
    shortName: 'Port Blair',
    image: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752768868/cellular-jail-port-blair-andaman-and-nicobar-islands-2-attr-hero_vcg59h.jpg',
    //price: 'From ₹8,999',
    duration: '2 days',
    rating: 4.6,
    description: 'Historic Cellular Jail, Corbyn\'s Cove Beach, and gateway to the islands.',
    detailedDescription: 'Port Blair, the capital city of the Andaman and Nicobar Islands, serves as the main gateway to this tropical paradise. Rich in history and culture, Port Blair offers a perfect blend of historical significance, natural beauty, and modern amenities. The city is home to the famous Cellular Jail, beautiful beaches, and serves as the starting point for most island adventures.',
    highlights: [
      'Cellular Jail National Memorial',
      'Light and Sound Show',
      'Corbyn\'s Cove Beach',
      'Anthropological Museum',
      'Chatham Saw Mill',
      'Ross Island Day Trip'
    ],
    activities: [
      'Historical Site Visits',
      'Museum Tours',
      'Beach Activities',
      'Island Hopping',
      'Cultural Shows',
      'Shopping',
      'Local Cuisine Tasting',
      'Photography'
    ],
    bestTimeToVisit: 'October to May (Pleasant weather for sightseeing)',
    howToReach: 'Direct flights from major Indian cities or ship from Chennai/Kolkata',
    gallery: [
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752768866/w600-h314-p-k-no-nu_sgm3v3.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752768941/munda-pahad-chidiya-tapu_dukq6c.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752824332/WhatsApp_Image_2025-07-17_at_9.47.36_PM_a2iu8p.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752768918/611b9ae21f417105_blog17_j17zrh.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752768866/w600-h314-p-k-no-nu_sgm3v3.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752768866/1200px-Front_View_of_Cellular_Jail_2C_Port_Blair_jwhfe0.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752768866/Cellular_Jail_Museum_4150202_elc0ru.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752768866/f4cqwljolfosa8eapzme_uetsgc.jpg'

    ],
    videoUrl: 'https://www.youtube.com/embed/1ThR9JmkFKM?si=q3N6-c2n2a1QY_nT&amp',
    facts: {
      area: '6.84 sq km',
      population: '140,572',
      famousFor: 'Cellular Jail, Historical Significance, Administrative Center',
      climate: 'Tropical Maritime',
      language: 'Hindi, English, Bengali, Tamil, Telugu'
    },
    itinerary: [
      {
        day: 1,
        title: 'Historical Port Blair',
        activities: [
          'Arrival and hotel check-in',
          'Visit Cellular Jail',
          'Light and Sound Show',
          'Corbyn\'s Cove Beach evening'
        ]
      },
      {
        day: 2,
        title: 'Museums & Departure',
        activities: [
          'Anthropological Museum visit',
          'Chatham Saw Mill tour',
          'Local market shopping',
          'Departure or onward journey'
        ]
      }
    ],
    inclusions: [
      'Hotel accommodation',
      'All meals',
      'Local sightseeing',
      'Entry fees',
      'Local guide',
      'Airport transfers'
    ],
    exclusions: [
      'Airfare',
      'Personal expenses',
      'Travel insurance',
      'Tips'
    ]
  },
  {
    id: 'ross-island',
    name: 'Ross Island',
    shortName: 'Ross Island',
    image: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752824879/Ross-Island-FT-1-930x620_q5bjht.jpg',
    //price: 'From ₹6,999',
    duration: '1 day',
    rating: 4.5,
    description: 'British colonial ruins, deer park, and panoramic views of the harbor.',
    detailedDescription: 'Ross Island, once the administrative headquarters of the British in the Andaman Islands, is now a fascinating historical site that tells the story of colonial India. The island features well-preserved ruins of British buildings, a small museum, and beautiful peacocks and deer roaming freely. It offers a unique glimpse into the past while providing stunning views of the surrounding waters.',
    highlights: [
      'British Colonial Ruins',
      'Chief Commissioner\'s House',
      'Government House Ruins',
      'Presbyterian Church',
      'Deer and Peacock Spotting',
      'Museum and Light Show'
    ],
    activities: [
      'Historical Exploration',
      'Photography',
      'Wildlife Spotting',
      'Museum Visit',
      'Ruins Walking Tour',
      'Scenic Views',
      'Light and Sound Show'
    ],
    bestTimeToVisit: 'October to March (Cool and pleasant)',
    howToReach: 'Short boat ride from Port Blair (20 minutes)',
    gallery: [
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752824878/5fc1de894fbff159_ross-island-port-blair-andaman_h8muhr.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752824884/DEERS_IN_ROSS_ISLAND_IN_ANDAMAN_AND_NICOBAR_ISLAND_f2glef.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752824878/Copy-of-Copy-of-Copy-of-1R6A1099-scaled-e1735714885168_m302qq.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752824876/mbsp9xeqatjjuuokafwr_kzuhkk.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752824877/Port-Blair-Cellular-Jail-1_xw7zdh.png',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752824884/2493px-Ross_Island_2C_Andamans_2C_Chital_deer_a2nvfe.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752824876/AVvXsEjZ_oTiED1DYMNFH_Vx9qqsl-i0uwjcQWUiUViqjKuiByuAP3y1A04T58JOL4fNyhb_2rR44dfNearnVopMo0VOD34aYrmyaJCK8EmKO5YJeACh3Bo_aafYTFEpsvEqWCraJ_8G7K8pobSS_j3t3xq.jpg'
    ],
    videoUrl: 'https://www.youtube.com/embed/N6EABIST-0o?si=JULQZF30b6gDiEh9',
    facts: {
      area: '1.24 sq km',
      population: 'Uninhabited (Historical Site)',
      famousFor: 'British Colonial History, Ruins, Wildlife',
      climate: 'Tropical Maritime',
      language: 'English, Hindi (Guide Languages)'
    },
    itinerary: [
      {
        day: 1,
        title: 'Ross Island Day Trip',
        activities: [
          'Morning boat ride from Port Blair',
          'Guided tour of colonial ruins',
          'Museum visit',
          'Wildlife photography',
          'Light and Sound Show',
          'Return to Port Blair'
        ]
      }
    ],
    inclusions: [
      'Boat transfers',
      'Entry fees',
      'Professional guide',
      'Light and Sound Show',
      'Refreshments'
    ],
    exclusions: [
      'Accommodation',
      'Meals',
      'Personal expenses',
      'Tips'
    ]
  },
  {
    id: 'baratang-island',
    name: 'Baratang Island',
    shortName: 'Baratang Island',
    image: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825353/Baratang-1_gn9e1n.png',
    //price: 'From ₹10,999',
    duration: '2 days',
    rating: 4.7,
    description: 'Limestone caves, mud volcanoes, and mangrove creeks adventure.',
    detailedDescription: 'Baratang Island offers one of the most unique and adventurous experiences in the Andaman Islands. Known for its limestone caves, active mud volcanoes, and dense mangrove forests, this island provides an exciting journey through diverse ecosystems. The trip involves traveling through tribal areas, boat rides through mangrove creeks, and exploring natural wonders that showcase the geological diversity of the Andaman archipelago.',
    highlights: [
      'Limestone Caves',
      'Mud Volcanoes',
      'Mangrove Creek Safari',
      'Tribal Reserve Journey',
      'Parrot Island',
      'Unique Geological Formations'
    ],
    activities: [
      'Cave Exploration',
      'Mangrove Boat Safari',
      'Mud Volcano Viewing',
      'Bird Watching',
      'Photography',
      'Nature Walks',
      'Tribal Area Transit',
      'Geological Study'
    ],
    bestTimeToVisit: 'November to April (Dry season for cave exploration)',
    howToReach: 'Road journey from Port Blair (100 km) followed by boat rides',
    gallery: [
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825344/lime-stone-caves_vgnk7v.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825343/0f3bf17458e49d0fda6e6bc524b6dcf8_gypxyp.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825345/Baratag-Island-Travel-Experience-1_weuitb.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825392/Notaprettypicture1_db4ypl.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825435/image_psnqbd.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825351/mud-volcano-at-baratang-islandandamanindia-B1XHHM_ekug3e.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825352/500px-Baratang_mud_volcano_uy4eon.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825344/500px-Baratang_Island_Middle_Strait_entry_point_2C_Andaman_Islands_2C_India_vrtd5n.jpg',
    
    ],
    videoUrl: 'https://www.youtube.com/embed/6tQ9OAiKNQY?si=0Ho2TnlelZzPo0Jl&amp',
    facts: {
      area: '238 sq km',
      population: '7,000 (approx)',
      famousFor: 'Limestone Caves, Mud Volcanoes, Mangroves',
      climate: 'Tropical with High Humidity',
      language: 'Hindi, English, Local Tribal Languages'
    },
    itinerary: [
      {
        day: 1,
        title: 'Journey to Baratang',
        activities: [
          'Early morning departure from Port Blair',
          'Journey through tribal reserve',
          'Mangrove creek boat safari',
          'Limestone caves exploration',
          'Overnight stay at eco-lodge'
        ]
      },
      {
        day: 2,
        title: 'Mud Volcanoes & Return',
        activities: [
          'Visit to mud volcanoes',
          'Parrot Island bird watching',
          'Local lunch',
          'Return journey to Port Blair'
        ]
      }
    ],
    inclusions: [
      'Transportation',
      'Boat rides',
      'Accommodation',
      'All meals',
      'Entry permits',
      'Professional guide',
      'Safety equipment'
    ],
    exclusions: [
      'Personal expenses',
      'Travel insurance',
      'Tips',
      'Additional activities'
    ]
  },
  {
    id: 'diglipur-north-andaman',
    name: 'Diglipur & North Andaman',
    shortName: 'Diglipur',
    image: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825839/602684bd036b2188_ross-smith-island_ga7ab0.jpg',
    //price: 'From ₹18,999',
    duration: '2-3 days',
    rating: 4.8,
    description: 'Turtle nesting beaches, Alfred Caves, and untouched natural beauty.',
    detailedDescription: 'Diglipur, located in North Andaman, represents the wild and untouched side of the Andaman Islands. This remote destination offers pristine beaches where sea turtles nest, mysterious caves, and lush tropical forests. It\'s perfect for adventure seekers and nature enthusiasts who want to experience the raw beauty of the islands away from tourist crowds.',
    highlights: [
      'Turtle Nesting at Kalipur Beach',
      'Alfred Caves Exploration',
      'Saddle Peak - Highest Point',
      'Ross & Smith Islands Twin Beaches',
      'Pristine Coral Reefs',
      'Untouched Natural Beauty'
    ],
    activities: [
      'Turtle Watching',
      'Cave Exploration',
      'Trekking to Saddle Peak',
      'Snorkeling',
      'Beach Camping',
      'Bird Watching',
      'Photography',
      'Island Hopping'
    ],
    bestTimeToVisit: 'December to March (Turtle nesting season)',
    howToReach: 'Road journey from Port Blair (280 km, 8-10 hours) or helicopter',
    gallery: [
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825839/roe-n-smith_ch0c6u.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825890/boat-ride-to-ross-and-smith_zupqzd.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825839/6036510e6f2f2186_turtle-nesting-in-diglipur_zvpmpw.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825889/inside-ross-and-smith-island-diglipur_l38bou.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825890/Ross-Smith-Island-image2-1024x683_j4n4p5.jpg',
      'https://res.cloudinary.com/dnkanjycm/image/upload/v1752825926/saddle-peak-andaman-tourism-entry-fee-timings-holidays-reviews-header_yk6grf.jpg'
    ],
    videoUrl: 'https://www.youtube.com/embed/SMvMGvEdzyc?si=Nf7ZuM3CqExAUAfj',
    facts: {
      area: '884 sq km',
      population: '42,000',
      famousFor: 'Turtle Nesting, Saddle Peak, Alfred Caves',
      climate: 'Tropical with Heavy Monsoons',
      language: 'Hindi, English, Bengali, Tamil'
    },
    itinerary: [
      {
        day: 1,
        title: 'Journey to Diglipur',
        activities: [
          'Early morning departure from Port Blair',
          'Scenic road journey through forests',
          'Arrival and check-in',
          'Evening at Kalipur Beach'
        ]
      },
      {
        day: 2,
        title: 'Turtle Beach & Caves',
        activities: [
          'Early morning turtle watching',
          'Alfred Caves exploration',
          'Local village visit',
          'Beach relaxation'
        ]
      },
      {
        day: 3,
        title: 'Saddle Peak Trek',
        activities: [
          'Trek to Saddle Peak (highest point)',
          'Panoramic views',
          'Forest exploration',
          'Photography session'
        ]
      },
      {
        day: 4,
        title: 'Ross & Smith Islands',
        activities: [
          'Boat trip to Ross & Smith Islands',
          'Twin beach experience',
          'Snorkeling',
          'Beach picnic'
        ]
      },
      {
        day: 5,
        title: 'Return Journey',
        activities: [
          'Morning leisure',
          'Check-out',
          'Return journey to Port Blair'
        ]
      }
    ],
    inclusions: [
      'Accommodation',
      'All meals',
      'Transportation',
      'Boat rides',
      'Trekking guide',
      'Entry fees',
      'Turtle watching permits'
    ],
    exclusions: [
      'Airfare',
      'Personal expenses',
      'Travel insurance',
      'Tips',
      'Additional activities'
    ]
  }
];