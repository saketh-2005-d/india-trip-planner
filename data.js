// Trip data organized by budget ranges (in INR)
const tripsData = [
  // Budget: ₹15,000 - ₹50,000
  {
    id: 1,
    name: "Goa Beach Escape",
    region: "Goa",
    minBudget: 15000,
    maxBudget: 50000,
    duration: "3-5 days",
    description:
      "Relax on beautiful beaches, enjoy water sports, and experience Goan nightlife and cuisine.",
    emoji: "🏖️",
    image:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop",
    pricePerDay: 5000,
    bestFor: ["Beach lovers", "Budget travelers", "Backpackers"],
    highlights: ["Beach hopping", "Watersports", "Shack dining", "Night clubs"],
    types: ["beach", "adventure"],
  },
  {
    id: 2,
    name: "Rajasthan Heritage Tour",
    region: "Rajasthan",
    minBudget: 20000,
    maxBudget: 60000,
    duration: "5-7 days",
    description:
      "Explore magnificent forts, palaces, and immerse yourself in royal Rajasthani culture.",
    emoji: "🏰",
    image:
      "https://images.unsplash.com/photo-1527004760902-dada64aebf73?w=600&h=400&fit=crop",
    pricePerDay: 6000,
    bestFor: ["History buffs", "Photographers", "Culture enthusiasts"],
    highlights: [
      "Taj Mahal",
      "Forts & palaces",
      "Camel safaris",
      "Folk performances",
    ],
    types: ["cultural", "adventure"],
  },
  {
    id: 3,
    name: "Kerala Backwater Tour",
    region: "Kerala",
    minBudget: 18000,
    maxBudget: 55000,
    duration: "4-6 days",
    description:
      "Cruise through scenic backwaters, lush plantations, and relax in tropical paradise.",
    emoji: "🌴",
    image:
      "https://images.unsplash.com/photo-1604255209033-192f4ee4b99a?w=600&h=400&fit=crop",
    pricePerDay: 5500,
    bestFor: ["Nature lovers", "Couples", "Relaxation seekers"],
    highlights: [
      "Houseboat cruises",
      "Spice plantations",
      "Ayurvedic treatments",
      "Beach resorts",
    ],
    types: ["beach", "spiritual"],
  },
  {
    id: 4,
    name: "Jaipur & Pink City",
    region: "Rajasthan",
    minBudget: 12000,
    maxBudget: 40000,
    duration: "3-4 days",
    description:
      "Experience the pink city's architecture, markets, and royal heritage sites.",
    emoji: "🏛️",
    image:
      "https://images.unsplash.com/photo-1512207736139-c3b76357f07f?w=600&h=400&fit=crop",
    pricePerDay: 4500,
    bestFor: ["Culture lovers", "Solo travelers", "Photography enthusiasts"],
    highlights: ["Hawa Mahal", "City Palace", "Jantar Mantar", "Local bazaars"],
    types: ["cultural"],
  },

  // Budget: ₹50,000 - ₹1,50,000
  {
    id: 5,
    name: "Himalayan Adventure Trek",
    region: "Himalayas",
    minBudget: 50000,
    maxBudget: 150000,
    duration: "7-10 days",
    description:
      "Trek through snow-capped mountains, meet local tribes, and experience mountain serenity.",
    emoji: "⛰️",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    pricePerDay: 9000,
    bestFor: ["Adventure seekers", "Trekkers", "Nature photographers"],
    highlights: [
      "Mountain trekking",
      "Snow peaks",
      "Alpine lakes",
      "Local monasteries",
    ],
    types: ["mountain", "adventure"],
  },
  {
    id: 6,
    name: "Golden Triangle + Varanasi",
    region: "North India",
    minBudget: 40000,
    maxBudget: 130000,
    duration: "8-10 days",
    description:
      "Visit Delhi, Agra, Jaipur, and experience spiritual awakening in Varanasi on the Ganges.",
    emoji: "✨",
    image:
      "https://images.unsplash.com/photo-1568394694282-94631d5a1e56?w=600&h=400&fit=crop",
    pricePerDay: 8000,
    bestFor: ["Spiritual seekers", "Cultural explorers", "Families"],
    highlights: [
      "Taj Mahal",
      "Hawa Mahal",
      "Ganges Aarti",
      "Historic monuments",
    ],
    types: ["cultural", "spiritual"],
  },
  {
    id: 7,
    name: "South India Cultural Journey",
    region: "South India",
    minBudget: 45000,
    maxBudget: 140000,
    duration: "8-10 days",
    description:
      "Explore ancient temples, backwaters, coffee plantations, and vibrant southern culture.",
    emoji: "🛕",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    pricePerDay: 8500,
    bestFor: ["Temple lovers", "Culture enthusiasts", "Food lovers"],
    highlights: [
      "Temple architecture",
      "Backwater tours",
      "Coffee estates",
      "Spice markets",
    ],
    types: ["cultural", "spiritual"],
  },
  {
    id: 8,
    name: "Ladakh High altitude Adventure",
    region: "Ladakh",
    minBudget: 60000,
    maxBudget: 180000,
    duration: "8-10 days",
    description:
      "Ride motorcycles through high-altitude deserts, visit monasteries, and explore pristine landscapes.",
    emoji: "🏔️",
    image:
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=600&h=400&fit=crop",
    pricePerDay: 12000,
    bestFor: ["Adventure riders", "Nature explorers", "Monks enthusiasts"],
    highlights: [
      "Motorcycle tours",
      "Monasteries",
      "High passes",
      "Buddhist culture",
    ],
    types: ["adventure", "mountain", "spiritual"],
  },

  // Budget: ₹1,50,000 - ₹3,00,000
  {
    id: 9,
    name: "Northeast India Explorer",
    region: "Northeast",
    minBudget: 100000,
    maxBudget: 250000,
    duration: "10-12 days",
    description:
      "Discover Meghalaya living root bridges, Assam tea gardens, and pristine natural beauty.",
    emoji: "🌿",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    pricePerDay: 12000,
    bestFor: ["Nature explorers", "Adventure travelers", "Photographers"],
    highlights: [
      "Living root bridges",
      "Tea gardens",
      "Waterfalls",
      "Wildlife sanctuaries",
    ],
    types: ["adventure", "mountain"],
  },
  {
    id: 10,
    name: "Luxury Palace Hotels & Spas",
    region: "Rajasthan & Goa",
    minBudget: 150000,
    maxBudget: 400000,
    duration: "7-10 days",
    description:
      "Stay in heritage palace hotels, enjoy Ayurvedic spa treatments, and experience royal hospitality.",
    emoji: "👑",
    image:
      "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=600&h=400&fit=crop",
    pricePerDay: 20000,
    bestFor: ["Luxury seekers", "Honeymooners", "Corporate groups"],
    highlights: [
      "Palace hotels",
      "Spa treatments",
      "Fine dining",
      "Personal guides",
    ],
    types: ["cultural", "beach"],
  },
  {
    id: 11,
    name: "Spiritual Pilgrimage Tour",
    region: "Pan-India",
    minBudget: 80000,
    maxBudget: 200000,
    duration: "10-14 days",
    description:
      "Visit sacred pilgrimage sites across India including Varanasi, Rishikesh, and Shirdi.",
    emoji: "🙏",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    pricePerDay: 10000,
    bestFor: ["Pilgrims", "Spiritual seekers", "Families"],
    highlights: [
      "Sacred temples",
      "Yoga retreats",
      "River Ghat visits",
      "Spiritual centers",
    ],
    types: ["spiritual", "cultural"],
  },
  {
    id: 12,
    name: "Complete India Tour",
    region: "Pan-India",
    minBudget: 200000,
    maxBudget: 500000,
    duration: "18-21 days",
    description:
      "Experience the complete diversity of India visiting north, south, east, and western regions.",
    emoji: "🇮🇳",
    image:
      "https://images.unsplash.com/photo-1512207736139-c3b76357f07f?w=600&h=400&fit=crop",
    pricePerDay: 15000,
    bestFor: ["First-time visitors", "Culture explorers", "All travelers"],
    highlights: [
      "Taj Mahal",
      "Temple tours",
      "Beach resorts",
      "Mountain treks",
    ],
    types: ["cultural", "adventure", "beach", "mountain", "spiritual"],
  },
];

// Quick weekend trips (1-3 days)
const quickTripsData = [
  {
    id: 1,
    name: "Shimla Getaway",
    duration: "2 days",
    price: "₹8,000",
    description: "Hill station escape with mountains and monasteries",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    region: "Himachal Pradesh",
    highlights: ["Mountain views", "Toy train ride", "Mall Road shopping"],
  },
  {
    id: 2,
    name: "Munnar Tea Gardens",
    duration: "2 days",
    price: "₹7,500",
    description: "Fresh air and green tea plantations",
    image:
      "https://images.unsplash.com/photo-1505254720207-46c784b7bc0a?w=400&h=300&fit=crop",
    region: "Kerala",
    highlights: ["Tea estate tours", "Viewpoints", "Waterfall walks"],
  },
  {
    id: 3,
    name: "Rishikesh Yoga Retreat",
    duration: "3 days",
    price: "₹9,000",
    description: "Yoga, meditation and spiritual awakening",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop",
    region: "Uttarakhand",
    highlights: ["Yoga classes", "Meditation", "Ganga walks"],
  },
  {
    id: 4,
    name: "Coorg Coffee Country",
    duration: "2 days",
    price: "₹6,500",
    description: "Coffee plantations and misty valleys",
    image:
      "https://images.unsplash.com/photo-1578594635092-5b5ef2c3d05e?w=400&h=300&fit=crop",
    region: "Karnataka",
    highlights: ["Coffee tasting", "Plantation walks", "Abbey Falls"],
  },
  {
    id: 5,
    name: "Pushkar Fair Tour",
    duration: "2 days",
    price: "₹5,500",
    description: "Camel fair and desert culture",
    image:
      "https://images.unsplash.com/photo-1524850011238-e3d235e8d3f3?w=400&h=300&fit=crop",
    region: "Rajasthan",
    highlights: ["Camel fair", "Temple visits", "Desert safari"],
  },
  {
    id: 6,
    name: "Alleppey Backwaters",
    duration: "2 days",
    price: "₹7,000",
    description: "Houseboat cruise through serene backwaters",
    image:
      "https://images.unsplash.com/photo-1604255209033-192f4ee4b99a?w=400&h=300&fit=crop",
    region: "Kerala",
    highlights: ["Houseboat ride", "Sunset views", "Village tours"],
  },
  {
    id: 7,
    name: "Nainital Lake Escape",
    duration: "2 days",
    price: "₹6,000",
    description: "Beautiful lake surrounded by mountains",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    region: "Uttarakhand",
    highlights: ["Boat rides", "Lake walks", "Mall Road"],
  },
  {
    id: 8,
    name: "Ooty Tea Estates",
    duration: "2 days",
    price: "₹7,500",
    description: "Mountain town with gardens and views",
    image:
      "https://images.unsplash.com/photo-1521786356543-f06691c4c600?w=400&h=300&fit=crop",
    region: "Tamil Nadu",
    highlights: ["Botanical gardens", "Toy train", "Viewpoint hikes"],
  },
  {
    id: 9,
    name: "Hampi Ancient Ruins",
    duration: "2 days",
    price: "₹5,000",
    description: "UNESCO heritage site with ancient temples",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    region: "Karnataka",
    highlights: ["Temple exploration", "Rock formations", "River views"],
  },
  {
    id: 10,
    name: "Lonavala Weekend Getaway",
    duration: "1 day",
    price: "₹3,500",
    description: "Waterfall hikes and monsoon mist",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    region: "Maharashtra",
    highlights: ["Waterfall hikes", "Sunset views", "Forts visit"],
  },
];

const destinationsData = [
  {
    name: "Jaipur",
    emoji: "🏛️",
    rating: 4.7,
    reviews: 3200,
    price: "Budget-Friendly",
    highlights: ["Hawa Mahal", "City Palace", "Bazaars", "Jantar Mantar"],
    description: "The Pink City of royal heritage",
  },
  {
    name: "Agra",
    emoji: "✨",
    rating: 4.9,
    reviews: 5000,
    price: "Budget-Friendly",
    highlights: ["Taj Mahal", "Agra Fort", "Taj Nature Walk", "Photography"],
    description: "Home to the Taj Mahal",
  },
  {
    name: "Varanasi",
    emoji: "🙏",
    rating: 4.6,
    reviews: 2800,
    price: "Budget-Friendly",
    highlights: ["Ganges Aarti", "Ghats", "Boat rides", "Temples"],
    description: "The spiritual capital of India",
  },
  {
    name: "Goa",
    emoji: "🏖️",
    rating: 4.5,
    reviews: 4200,
    price: "Budget-Friendly",
    highlights: ["Beaches", "Watersports", "Nightlife", "Shacks"],
    description: "Tropical beaches and Goan charm",
  },
  {
    name: "Kerala Backwaters",
    emoji: "🌴",
    rating: 4.8,
    reviews: 3500,
    price: "Mid-range",
    highlights: ["Houseboat cruises", "Spices", "Ayurveda", "Nature"],
    description: "God's Own Country",
  },
  {
    name: "Rajasthan Forts",
    emoji: "🏰",
    rating: 4.7,
    reviews: 2800,
    price: "Budget-Friendly",
    highlights: ["Forts", "Palaces", "Camel safaris", "Deserts"],
    description: "Land of kings and palaces",
  },
  {
    name: "Himalayas",
    emoji: "⛰️",
    rating: 4.8,
    reviews: 3000,
    price: "Mid-range",
    highlights: ["Trekking", "Snow peaks", "Monasteries", "Hiking"],
    description: "Mountain adventure destination",
  },
  {
    name: "Manali",
    emoji: "❄️",
    rating: 4.6,
    reviews: 2500,
    price: "Mid-range",
    highlights: ["Hill station", "Adventure sports", "Nature", "Shopping"],
    description: "Adventure and nature lover's paradise",
  },
  {
    name: "Rishikesh",
    emoji: "🧘",
    rating: 4.5,
    reviews: 2200,
    price: "Budget-Friendly",
    highlights: ["Yoga", "Meditation", "Ganga", "Ashrams"],
    description: "Yoga capital of India",
  },
  {
    name: "Delhi",
    emoji: "🏛️",
    rating: 4.4,
    reviews: 3800,
    price: "Mid-range",
    highlights: ["Monuments", "Museums", "Food", "Culture"],
    description: "The vibrant capital city",
  },
  {
    name: "Banaras",
    emoji: "🛕",
    rating: 4.6,
    reviews: 2600,
    price: "Budget-Friendly",
    highlights: ["Ancient temples", "Silk", "Rituals", "Spirituality"],
    description: "Sacred ancient city",
  },
  {
    name: "Udaipur",
    emoji: "💎",
    rating: 4.7,
    reviews: 2400,
    price: "Mid-range",
    highlights: ["Lake Palace", "City Palace", "Boat rides", "Romance"],
    description: "City of lakes and palaces",
  },
];

// Featured destinations for homepage
const featuredDestinations = [
  {
    name: "Agra",
    emoji: "✨",
    price: "₹4,000-8,000/day",
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=300&fit=crop",
    description: "Visit the magnificent Taj Mahal",
  },
  {
    name: "Jaipur",
    emoji: "🏛️",
    price: "₹3,500-7,000/day",
    image:
      "https://images.unsplash.com/photo-1512207736139-c3b76357f07f?w=400&h=300&fit=crop",
    description: "The Pink City with royal heritage",
  },
  {
    name: "Goa",
    emoji: "🏖️",
    price: "₹3,000-6,000/day",
    image:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop",
    description: "Beautiful beaches and tropical vibes",
  },
  {
    name: "Kerala",
    emoji: "🌴",
    price: "₹4,000-8,000/day",
    image:
      "https://images.unsplash.com/photo-1604255209033-192f4ee4b99a?w=400&h=300&fit=crop",
    description: "Backwaters and spice plantations",
  },
  {
    name: "Manali",
    emoji: "⛰️",
    price: "₹4,500-9,000/day",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    description: "Mountain adventure and trekking",
  },
  {
    name: "Varanasi",
    emoji: "🙏",
    price: "₹2,500-5,000/day",
    image:
      "https://images.unsplash.com/photo-1568394694282-94631d5a1e56?w=400&h=300&fit=crop",
    description: "Spiritual awakening on the Ganges",
  },
];
