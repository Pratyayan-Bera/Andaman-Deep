export interface Package {
  id: string;
  name: string;
  shortName: string;
  image: string;
  duration: string;
  rating: number;
  description: string;
  detailedDescription: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: {
    day: number;
    title: string;
    activities: string[];
  }[];
  gallery: string[];
  videoUrl: string;
  idealFor: string[];
  bestTimeToVisit: string;
  category: 'honeymoon' | 'family' | 'adventure' | 'luxury' | 'budget' | 'group';
}

export const packages: Package[] = [
  {
    id: 'romantic-honeymoon',
    name: 'Romantic Honeymoon Package',
    shortName: 'Honeymoon Package',
    image: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752923947/couple_vtrggr.jpg',
    duration: '4-5 days',
    rating: 4.9,
    description: 'Perfect romantic getaway with private beaches, candlelight dinners, and luxury accommodations.',
    detailedDescription: 'Create unforgettable memories with your loved one in the pristine paradise of Andaman Islands. Our romantic honeymoon package is specially designed for couples seeking intimate moments, breathtaking sunsets, and luxurious experiences. From private beach dinners to couple spa sessions, every detail is crafted to celebrate your love.',
    highlights: [
      'Private Beach Candlelight Dinner',
      'Luxury Beach Resort Stay',
      'Couple Spa Sessions',
      'Sunset Cruise with Champagne',
      'Private Photography Session',
      'Romantic Room Decorations'
    ],
    inclusions: [
      'Luxury beach resort accommodation',
      'All meals with special romantic dinners',
      'Airport transfers in luxury vehicle',
      'Private sunset cruise',
      'Couple spa treatment',
      'Professional photography session',
      'Room decorations and welcome amenities',
      'All ferry transfers'
    ],
    exclusions: [
      'Airfare to/from Port Blair',
      'Personal expenses and shopping',
      'Alcoholic beverages',
      'Travel insurance',
      'Tips and gratuities'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Welcome',
        activities: [
          'Arrival at Port Blair airport',
          'Luxury transfer to beach resort',
          'Welcome drink and check-in',
          'Romantic room setup surprise',
          'Sunset viewing at Corbyn\'s Cove'
        ]
      },
      {
        day: 2,
        title: 'Havelock Romance',
        activities: [
          'Ferry to Havelock Island',
          'Check-in to luxury beach resort',
          'Private beach time at Radhanagar',
          'Candlelight dinner on the beach',
          'Stargazing session'
        ]
      },
      {
        day: 3,
        title: 'Adventure Together',
        activities: [
          'Couple scuba diving experience',
          'Elephant Beach water sports',
          'Couple spa treatment',
          'Sunset cruise with champagne',
          'Romantic dinner at resort'
        ]
      },
      {
        day: 4,
        title: 'Neil Island Serenity',
        activities: [
          'Ferry to Neil Island',
          'Natural Bridge exploration',
          'Coral viewing at Bharatpur Beach',
          'Private photography session',
          'Peaceful evening at resort'
        ]
      },
      {
        day: 5,
        title: 'Port Blair Memories',
        activities: [
          'Return to Port Blair',
          'Cellular Jail visit',
          'Shopping at Aberdeen Bazaar',
          'Farewell romantic dinner',
          'Memory book creation'
        ]
      },
      {
        day: 6,
        title: 'Departure',
        activities: [
          'Leisure morning',
          'Check-out and souvenir shopping',
          'Airport transfer',
          'Departure with beautiful memories'
        ]
      }
    ],
    gallery: [
      'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    idealFor: ['Newlyweds', 'Couples', 'Anniversary Celebrations'],
    bestTimeToVisit: 'October to March (Perfect weather for romance)',
    category: 'honeymoon'
  },
  {
    id: 'family-fun-package',
    name: 'Family Fun Adventure Package',
    shortName: 'Family Package',
    image: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752923927/family_fuywoo.jpg',
    duration: '7 days',
    rating: 4.8,
    description: 'Perfect family vacation with kid-friendly activities, safe water sports, and educational experiences.',
    detailedDescription: 'Designed for families seeking adventure and bonding time, this package offers a perfect blend of excitement and relaxation. With activities suitable for all ages, educational experiences, and safe environments, your family will create memories that last a lifetime while exploring the natural wonders of the Andaman Islands.',
    highlights: [
      'Glass Bottom Boat Rides',
      'Family-Friendly Beach Activities',
      'Educational Museum Visits',
      'Safe Snorkeling for Kids',
      'Interactive Marine Life Experience',
      'Family Photography Sessions'
    ],
    inclusions: [
      'Family-friendly accommodation',
      'All meals with kid-friendly options',
      'Airport and ferry transfers',
      'Glass bottom boat rides',
      'Safe water sports activities',
      'Educational tour guides',
      'Family photography session',
      'All entry fees and permits'
    ],
    exclusions: [
      'Airfare to/from Port Blair',
      'Personal expenses',
      'Extra meals and snacks',
      'Travel insurance',
      'Tips and gratuities'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Family Arrival',
        activities: [
          'Airport pickup and hotel check-in',
          'Welcome orientation for family',
          'Visit to Corbyn\'s Cove Beach',
          'Family dinner at local restaurant',
          'Early rest for kids'
        ]
      },
      {
        day: 2,
        title: 'Educational Port Blair',
        activities: [
          'Cellular Jail historical tour',
          'Anthropological Museum visit',
          'Chatham Saw Mill exploration',
          'Light and Sound Show',
          'Family time at hotel'
        ]
      },
      {
        day: 3,
        title: 'Havelock Family Fun',
        activities: [
          'Ferry to Havelock Island',
          'Beach resort check-in',
          'Radhanagar Beach family time',
          'Sand castle building competition',
          'Family barbecue dinner'
        ]
      },
      {
        day: 4,
        title: 'Water Adventures',
        activities: [
          'Glass bottom boat ride',
          'Safe snorkeling for family',
          'Elephant Beach activities',
          'Beach games and sports',
          'Family photography session'
        ]
      },
      {
        day: 5,
        title: 'Neil Island Discovery',
        activities: [
          'Ferry to Neil Island',
          'Natural Bridge exploration',
          'Coral viewing at low tide',
          'Cycling around the island',
          'Peaceful family evening'
        ]
      },
      {
        day: 6,
        title: 'Ross Island Adventure',
        activities: [
          'Return to Port Blair',
          'Ross Island historical tour',
          'Deer and peacock spotting',
          'Family picnic lunch',
          'Shopping for souvenirs'
        ]
      },
      {
        day: 7,
        title: 'Farewell',
        activities: [
          'Leisure morning with family',
          'Last-minute shopping',
          'Airport transfer',
          'Departure with family memories'
        ]
      }
    ],
    gallery: [
      'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    idealFor: ['Families with Children', 'Multi-Generation Groups', 'Educational Tours'],
    bestTimeToVisit: 'November to February (Best weather for family activities)',
    category: 'family'
  },
  // {
  //   id: 'adventure-seeker',
  //   name: 'Adventure Seeker Package',
  //   shortName: 'Adventure Package',
  //   image: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.pexels.com%2Fphoto%2Fexcited-multiethnic-friends-jumping-above-sandy-sea-beach-in-summer-4931333%2F&psig=AOvVaw0Ir-O7o6LmsXlR5H1NOft9&ust=1753009604900000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCKC7xubjyI4DFQAAAAAdAAAAABAS',
  //   duration: '8 days',
  //   rating: 4.9,
  //   description: 'Thrilling adventures including deep-sea diving, trekking, and extreme water sports.',
  //   detailedDescription: 'For adrenaline junkies and adventure enthusiasts, this package offers the most thrilling experiences the Andaman Islands have to offer. From deep-sea diving with sharks to trekking through dense forests, every day brings new challenges and unforgettable adventures in this tropical paradise.',
  //   highlights: [
  //     'Deep Sea Scuba Diving',
  //     'Parasailing and Jet Skiing',
  //     'Trekking to Saddle Peak',
  //     'Cave Exploration',
  //     'Night Diving Experience',
  //     'Mangrove Kayaking'
  //   ],
  //   inclusions: [
  //     'Adventure-focused accommodation',
  //     'All meals with energy-rich options',
  //     'Professional diving instructors',
  //     'All adventure equipment',
  //     'Safety gear and insurance',
  //     'Expert adventure guides',
  //     'Transportation for all activities',
  //     'Emergency medical support'
  //   ],
  //   exclusions: [
  //     'Airfare to/from Port Blair',
  //     'Personal adventure gear',
  //     'Alcoholic beverages',
  //     'Personal medical expenses',
  //     'Tips for instructors'
  //   ],
  //   itinerary: [
  //     {
  //       day: 1,
  //       title: 'Adventure Begins',
  //       activities: [
  //         'Arrival and adventure briefing',
  //         'Equipment fitting and safety training',
  //         'First scuba diving session',
  //         'Adventure group dinner',
  //         'Planning next day activities'
  //       ]
  //     },
  //     {
  //       day: 2,
  //       title: 'Havelock Thrills',
  //       activities: [
  //         'Ferry to Havelock Island',
  //         'Advanced scuba diving',
  //         'Parasailing over crystal waters',
  //         'Jet skiing adventure',
  //         'Night diving preparation'
  //       ]
  //     },
  //     {
  //       day: 3,
  //       title: 'Underwater Exploration',
  //       activities: [
  //         'Deep sea diving expedition',
  //         'Underwater photography',
  //         'Sea walking experience',
  //         'Night diving with marine life',
  //         'Adventure stories sharing'
  //       ]
  //     },
  //     {
  //       day: 4,
  //       title: 'Neil Island Adventures',
  //       activities: [
  //         'Ferry to Neil Island',
  //         'Snorkeling at coral gardens',
  //         'Kayaking through mangroves',
  //         'Rock climbing at Natural Bridge',
  //         'Camping under stars'
  //       ]
  //     },
  //     {
  //       day: 5,
  //       title: 'Baratang Expedition',
  //       activities: [
  //         'Journey to Baratang Island',
  //         'Limestone cave exploration',
  //         'Mud volcano trekking',
  //         'Mangrove creek adventure',
  //         'Jungle camping experience'
  //       ]
  //     },
  //     {
  //       day: 6,
  //       title: 'North Andaman Trek',
  //       activities: [
  //         'Travel to Diglipur',
  //         'Saddle Peak trekking',
  //         'Alfred Caves exploration',
  //         'Turtle beach adventure',
  //         'Mountain camping'
  //       ]
  //     },
  //     {
  //       day: 7,
  //       title: 'Final Adventures',
  //       activities: [
  //         'Ross & Smith Islands',
  //         'Twin beach exploration',
  //         'Final diving session',
  //         'Adventure certificate ceremony',
  //         'Return to Port Blair'
  //       ]
  //     },
  //     {
  //       day: 8,
  //       title: 'Adventure Ends',
  //       activities: [
  //         'Equipment return and check',
  //         'Adventure photo compilation',
  //         'Souvenir shopping',
  //         'Airport transfer and departure'
  //       ]
  //     }
  //   ],
  //   gallery: [
  //     'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=1200',
  //     'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=1200',
  //     'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=1200',
  //     'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1200',
  //     'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=1200'
  //   ],
  //   videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  //   idealFor: ['Adventure Enthusiasts', 'Thrill Seekers', 'Experienced Divers'],
  //   bestTimeToVisit: 'October to April (Best conditions for adventure activities)',
  //   category: 'adventure'
  // },
  {
    id: 'luxury-escape',
    name: 'Luxury Island Escape',
    shortName: 'Luxury Package',
    image: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752923927/luxury_upcxi2.jpg',
    duration: '5 days',
    rating: 5.0,
    description: 'Ultimate luxury experience with premium resorts, private transfers, and exclusive services.',
    detailedDescription: 'Indulge in the finest luxury the Andaman Islands have to offer. This exclusive package features premium accommodations, private services, gourmet dining, and personalized experiences. Every detail is meticulously planned to provide you with an unparalleled level of comfort and sophistication.',
    highlights: [
      'Premium Luxury Resort Stay',
      'Private Helicopter Transfers',
      'Personal Butler Service',
      'Exclusive Private Beaches',
      'Gourmet Dining Experiences',
      'Luxury Yacht Excursions'
    ],
    inclusions: [
      'Luxury resort accommodation',
      'Private helicopter transfers',
      'Personal butler and concierge',
      'All gourmet meals and beverages',
      'Private yacht excursions',
      'Exclusive spa treatments',
      'Private photography sessions',
      'Premium activity equipment'
    ],
    exclusions: [
      'International airfare',
      'Personal shopping expenses',
      'Additional spa treatments',
      'Premium alcoholic beverages',
      'Gratuities for staff'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Luxury Arrival',
        activities: [
          'VIP airport reception',
          'Private helicopter to resort',
          'Presidential suite check-in',
          'Welcome champagne and amenities',
          'Private beach dinner'
        ]
      },
      {
        day: 2,
        title: 'Exclusive Havelock',
        activities: [
          'Private yacht to Havelock',
          'Luxury beach resort check-in',
          'Exclusive beach access',
          'Premium spa treatment',
          'Gourmet sunset dinner'
        ]
      },
      {
        day: 3,
        title: 'Private Adventures',
        activities: [
          'Private diving instructor',
          'Exclusive underwater tour',
          'Luxury beach picnic',
          'Personal photography session',
          'Private cultural performance'
        ]
      },
      {
        day: 4,
        title: 'Yacht Excursion',
        activities: [
          'Private yacht day trip',
          'Exclusive island hopping',
          'Onboard gourmet lunch',
          'Premium water sports',
          'Sunset cocktails on yacht'
        ]
      },
      {
        day: 5,
        title: 'Luxury Departure',
        activities: [
          'Final spa treatment',
          'Luxury shopping assistance',
          'Private helicopter transfer',
          'VIP airport lounge access',
          'Departure with luxury amenities'
        ]
      }
    ],
    gallery: [
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    idealFor: ['Luxury Travelers', 'VIP Guests', 'Special Occasions'],
    bestTimeToVisit: 'Year-round (Luxury amenities available always)',
    category: 'luxury'
  },
  {
    id: 'budget-explorer',
    name: 'Budget Explorer Package',
    shortName: 'Budget Package',
    image: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752923928/friends_pxs3k1.jpg',
    duration: '5 days',
    rating: 4.6,
    description: 'Affordable island experience with essential activities and comfortable accommodations.',
    detailedDescription: 'Explore the beauty of Andaman Islands without breaking the bank. This budget-friendly package includes all essential experiences, comfortable accommodations, and popular activities at affordable prices. Perfect for students, backpackers, and budget-conscious travelers who want to experience the islands\' magic.',
    highlights: [
      'Comfortable Budget Accommodations',
      'Essential Island Experiences',
      'Group Activity Discounts',
      'Local Transportation',
      'Popular Beach Visits',
      'Cultural Experiences'
    ],
    inclusions: [
      'Budget hotel accommodation',
      'Daily breakfast and dinner',
      'Shared transportation',
      'Group activity sessions',
      'Basic snorkeling equipment',
      'Local guide services',
      'Ferry transfers',
      'Entry fees to attractions'
    ],
    exclusions: [
      'Airfare to/from Port Blair',
      'Lunch meals',
      'Personal expenses',
      'Premium activities',
      'Travel insurance'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Budget Arrival',
        activities: [
          'Airport pickup in shared transport',
          'Budget hotel check-in',
          'Orientation and group meeting',
          'Corbyn\'s Cove Beach visit',
          'Local dinner experience'
        ]
      },
      {
        day: 2,
        title: 'Port Blair Essentials',
        activities: [
          'Cellular Jail visit',
          'Light and Sound Show',
          'Local market exploration',
          'Budget-friendly lunch',
          'Ross Island day trip'
        ]
      },
      {
        day: 3,
        title: 'Havelock Budget Trip',
        activities: [
          'Economy ferry to Havelock',
          'Budget beach resort check-in',
          'Radhanagar Beach visit',
          'Group snorkeling session',
          'Beach camping option'
        ]
      },
      {
        day: 4,
        title: 'Island Activities',
        activities: [
          'Elephant Beach group trip',
          'Shared water sports activities',
          'Local lunch at beach shack',
          'Sunset viewing',
          'Group dinner and bonfire'
        ]
      },
      {
        day: 5,
        title: 'Budget Departure',
        activities: [
          'Morning beach walk',
          'Check-out and ferry return',
          'Last-minute shopping',
          'Airport transfer',
          'Departure with memories'
        ]
      }
    ],
    gallery: [
      'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    idealFor: ['Budget Travelers', 'Students', 'Backpackers', 'First-time Visitors'],
    bestTimeToVisit: 'November to March (Pleasant weather, good value)',
    category: 'budget'
  },
  // {
  //   id: 'group-celebration',
  //   name: 'Group Celebration Package',
  //   shortName: 'Group Package',
  //   image: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fstockcake.com%2Fi%2Fbeach-friends-gathering_1093162_73716&psig=AOvVaw0sHz3HnpLBY4gSEd24iGSq&ust=1753009734448000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCNDrx6TkyI4DFQAAAAAdAAAAABAc',
  //   duration: '6 days',
  //   rating: 4.8,
  //   description: 'Perfect for corporate groups, friends, and celebrations with group activities and discounts.',
  //   detailedDescription: 'Designed for groups looking to celebrate special occasions or corporate teams seeking bonding experiences. This package offers group-friendly accommodations, team activities, celebration arrangements, and special group discounts. Perfect for birthdays, anniversaries, corporate retreats, or friend reunions.',
  //   highlights: [
  //     'Group Accommodation Arrangements',
  //     'Team Building Activities',
  //     'Celebration Event Planning',
  //     'Group Photography Sessions',
  //     'Special Group Discounts',
  //     'Customizable Itineraries'
  //   ],
  //   inclusions: [
  //     'Group accommodation booking',
  //     'All meals with group dining',
  //     'Group transportation',
  //     'Team activity coordination',
  //     'Celebration arrangements',
  //     'Group photography session',
  //     'Event planning assistance',
  //     'Group leader support'
  //   ],
  //   exclusions: [
  //     'Individual airfare',
  //     'Personal expenses',
  //     'Extra celebration costs',
  //     'Premium alcoholic beverages',
  //     'Individual activity preferences'
  //   ],
  //   itinerary: [
  //     {
  //       day: 1,
  //       title: 'Group Arrival',
  //       activities: [
  //         'Group airport reception',
  //         'Coordinated hotel check-in',
  //         'Welcome group meeting',
  //         'Ice-breaking activities',
  //         'Group welcome dinner'
  //       ]
  //     },
  //     {
  //       day: 2,
  //       title: 'Team Building',
  //       activities: [
  //         'Group sightseeing tour',
  //         'Team building exercises',
  //         'Cellular Jail group visit',
  //         'Group photo sessions',
  //         'Evening celebration planning'
  //       ]
  //     },
  //     {
  //       day: 3,
  //       title: 'Havelock Group Fun',
  //       activities: [
  //         'Group ferry to Havelock',
  //         'Beach resort group check-in',
  //         'Group beach activities',
  //         'Team water sports',
  //         'Group barbecue dinner'
  //       ]
  //     },
  //     {
  //       day: 4,
  //       title: 'Celebration Day',
  //       activities: [
  //         'Special celebration setup',
  //         'Group adventure activities',
  //         'Celebration lunch/dinner',
  //         'Group entertainment',
  //         'Memory creation sessions'
  //       ]
  //     },
  //     {
  //       day: 5,
  //       title: 'Group Bonding',
  //       activities: [
  //         'Group island hopping',
  //         'Collaborative activities',
  //         'Group shopping time',
  //         'Farewell celebration',
  //         'Group photo compilation'
  //       ]
  //     },
  //     {
  //       day: 6,
  //       title: 'Group Departure',
  //       activities: [
  //         'Final group breakfast',
  //         'Memory sharing session',
  //         'Coordinated check-out',
  //         'Group airport transfer',
  //         'Farewell and departure'
  //       ]
  //     }
  //   ],
  //   gallery: [
  //     'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1200',
  //     'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1200',
  //     'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=1200',
  //     'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=1200'
  //   ],
  //   videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  //   idealFor: ['Corporate Groups', 'Friend Groups', 'Celebration Events', 'Team Retreats'],
  //   bestTimeToVisit: 'October to March (Best for group activities)',
  //   category: 'group'
  // }
];