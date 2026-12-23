import {
  EXPANDED_DESTINATIONS,
  INTERNATIONAL_SPECIAL_DESTINATIONS,
  MUMBAI_DESTINATIONS,
} from './expandedDestinations.js';
import { WORLD_WONDERS } from './worldWonders.js';

// Single source of truth for DreamMap destinations, attractions, local food,
// experiences, and curated accommodation references (no fake availability or bookings).

export const TRAVEL_INTERESTS = [
  "Adventure",
  "Nature",
  "Beaches",
  "Historical places",
  "Religious places",
  "Shopping",
  "Food",
  "Photography",
  "Wildlife",
  "Relaxation",
  "Family activities",
  "Cultural experiences"
];

export const TRAVEL_STYLES = [
  "Balanced Explorer",
  "Relaxed & Slow",
  "Fast-Paced Sightseeing",
  "Cultural & Heritage",
  "Luxury & Comfort",
  "Backpacker & Budget"
];

export const TRANSPORT_PREFERENCES = [
  "Private Car / Cab",
  "Public Transit & Metro",
  "Rental Scooter / Bike",
  "Walking & Local Rickshaw",
  "Mixed (Flight + Local Cab)",
  "Rail & Intercity Coach"
];

export const ACCOMMODATION_TYPES = [
  "Boutique Hotel",
  "Heritage Stay",
  "Resort & Spa",
  "City Business Hotel",
  "Guesthouse / Homestay",
  "Luxury Hotel",
  "Alpine Chalet / Lodge"
];

export const PRICE_RANGES = [
  "Budget (Under ₹3,000 / $40 per night)",
  "Mid-range (₹3,000–₹8,000 / $40–$100 per night)",
  "Upscale (₹8,000–₹18,000 / $100–$220 per night)",
  "Luxury (₹18,000+ / $220+ per night)"
];

export const STARTING_CITIES = [
  {
    "name": "Bengaluru, India",
    "lat": 12.9716,
    "lng": 77.5946
  },
  {
    "name": "Hyderabad, India",
    "lat": 17.385,
    "lng": 78.4867
  },
  {
    "name": "Mumbai, India",
    "lat": 19.076,
    "lng": 72.8777
  },
  {
    "name": "New Delhi, India",
    "lat": 28.6139,
    "lng": 77.209
  },
  {
    "name": "Chennai, India",
    "lat": 13.0827,
    "lng": 80.2707
  },
  {
    "name": "Pune, India",
    "lat": 18.5204,
    "lng": 73.8567
  },
  {
    "name": "Kolkata, India",
    "lat": 22.5726,
    "lng": 88.3639
  },
  {
    "name": "London, UK",
    "lat": 51.5072,
    "lng": -0.1276
  },
  {
    "name": "New York, USA",
    "lat": 40.7128,
    "lng": -74.006
  },
  {
    "name": "Paris, France",
    "lat": 48.8566,
    "lng": 2.3522
  },
  {
    "name": "Tokyo, Japan",
    "lat": 35.6762,
    "lng": 139.6503
  },
  {
    "name": "Singapore",
    "lat": 1.3521,
    "lng": 103.8198
  },
  {
    "name": "Dubai, UAE",
    "lat": 25.2048,
    "lng": 55.2708
  },
  {
    "name": "Sydney, Australia",
    "lat": -33.8688,
    "lng": 151.2093
  }
];

export const CORE_DESTINATIONS = [
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1626014303757-6366ef55c4ab?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Banjara Hills / Jubilee Hills Central",
      "lat": 17.4156,
      "lng": 78.4347
    },
    "localFoods": [
      {
        "name": "Hyderabadi Dum Biryani",
        "note": "Slow-cooked saffron basmati & spiced meat at iconic Deccani kitchens"
      },
      {
        "name": "Irani Chai & Osmania Biscuits",
        "note": "Served at heritage cafés near Charminar and Nampally"
      },
      {
        "name": "Haleem & Double Ka Meetha",
        "note": "Rich slow-pounded wheat delicacy and saffron bread pudding"
      }
    ],
    "localExperiences": [
      "Early morning heritage walk from Charminar through Laad Bazaar",
      "Sunset sound & light show overlooking Golconda Fort",
      "Evening boat ride across Hussain Sagar Lake to the Buddha statue"
    ],
    "travelTips": [
      "Start Old City sightseeing (Charminar & Chowmahalla) before 9:30 AM to beat traffic and heat.",
      "Chowmahalla Palace and Salar Jung Museum are closed on Fridays."
    ],
    "accommodations": [
      {
        "name": "Taj Falaknuma Palace",
        "type": "Luxury Hotel",
        "area": "Falaknuma, Old City Ridge",
        "priceRange": "Luxury (₹18,000+ / $220+ per night)",
        "lat": 17.3314,
        "lng": 78.4675,
        "website": "https://www.tajhotels.com/en-in/hotels/taj-falaknuma-palace-hyderabad",
        "sourceLabel": "Official Hotel Website",
        "note": "1894 Nizam palace overlooking the city."
      },
      {
        "name": "Park Hyatt Hyderabad",
        "type": "Luxury Hotel",
        "area": "Banjara Hills Road No. 2",
        "priceRange": "Upscale (₹8,000–₹18,000 / $100–$220 per night)",
        "lat": 17.4239,
        "lng": 78.4278,
        "website": "https://www.hyatt.com/en-US/hotel/india/park-hyatt-hyderabad/hydph",
        "sourceLabel": "Official Hotel Website",
        "note": "Central location bridging Old City monuments and Jubilee Hills dining."
      }
    ],
    "id": "hyderabad",
    "name": "Hyderabad",
    "city": "Hyderabad",
    "state": "Telangana",
    "country": "India",
    "region": "South Asia",
    "category": "Heritage & Culinary",
    "coordinates": {
      "lat": 17.385,
      "lng": 78.4867
    },
    "tagline": "City of Pearls, Nizami Palaces & Legendary Biryani",
    "description": "Where 400-year-old Qutb Shahi monuments and bustling pearl bazaars meet lakeside promenades and one of India’s richest culinary traditions.",
    "bestTimeToVisit": "October to March",
    "currency": "INR (₹)",
    "language": "Telugu, Hindi, Urdu, English",
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Hyderabadi_Chicken_Biryani.jpg/1920px-Hyderabadi_Chicken_Biryani.jpg",
    "attractions": [
      {
        "id": "hyd-charminar",
        "name": "Charminar",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Religious places",
          "Shopping"
        ],
        "description": "Iconic 1591 four-minaret monument at the heart of Hyderabad’s Old City.",
        "durationMinutes": 75,
        "openingHours": "09:30 AM – 05:30 PM",
        "lat": 17.3616,
        "lng": 78.4747,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Charminar_Hyderabad_1.jpg/960px-Charminar_Hyderabad_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "hyd-laad-bazaar",
        "name": "Laad Bazaar (Choodi Bazaar)",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography",
          "Food",
          "Cultural experiences"
        ],
        "description": "Historic bangle, pearl, and bridal market lane stretching west from Charminar.",
        "durationMinutes": 60,
        "openingHours": "10:30 AM – 09:30 PM",
        "lat": 17.3614,
        "lng": 78.4721,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Laad_Bazaar.jpg/960px-Laad_Bazaar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "hyd-chowmahalla",
        "name": "Chowmahalla Palace",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Cultural experiences"
        ],
        "description": "Restored 18th-century seat of the Asaf Jahi Nizams featuring the Khilwat Mubarak.",
        "durationMinutes": 90,
        "openingHours": "10:00 AM – 05:00 PM (Closed Fridays)",
        "lat": 17.3578,
        "lng": 78.4716,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Chowmahalla_Palace_01.jpg/960px-Chowmahalla_Palace_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "hyd-salarjung",
        "name": "Salar Jung Museum",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Family activities",
          "Cultural experiences"
        ],
        "description": "One of India’s largest museums housing rare manuscripts, jade, and the Veiled Rebecca.",
        "durationMinutes": 120,
        "openingHours": "10:00 AM – 05:00 PM (Closed Fridays)",
        "lat": 17.3714,
        "lng": 78.4804,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Salar_Jung_Museum%2C_Hyderabad%2C_India.jpg/960px-Salar_Jung_Museum%2C_Hyderabad%2C_India.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "hyd-golconda",
        "name": "Golconda Fort",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Adventure",
          "Photography"
        ],
        "description": "Sprawling hilltop citadel famous for acoustic architecture and sunset views.",
        "durationMinutes": 150,
        "openingHours": "09:00 AM – 05:30 PM",
        "lat": 17.3833,
        "lng": 78.4011,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Golconda_Fort_005.jpg/960px-Golconda_Fort_005.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "hyd-hussain-sagar",
        "name": "Hussain Sagar & Necklace Road",
        "category": "Nature",
        "interests": [
          "Nature",
          "Relaxation",
          "Family activities",
          "Photography"
        ],
        "description": "Heart-shaped lakefront promenade with ferry rides to the monolithic Buddha statue.",
        "durationMinutes": 90,
        "openingHours": "08:00 AM – 09:00 PM",
        "lat": 17.4239,
        "lng": 78.4738,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Aerial_view_of_Hussain_Sagar_from_Bansalipet.jpg/960px-Aerial_view_of_Hussain_Sagar_from_Bansalipet.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-14158562",
        "name": "Sanjeevaiah Park",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography"
        ],
        "description": "Sanjeevaiah Park is a public greenspace and park in the heart of Hyderabad, in Telangana, India. Built on 92 acres (37 ha) along the banks of Hussain Sagar lake, the park is named after Damodaram Sanjivayya, an erstwhile Chief Minister of Andhra Pradesh.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 17.385044,
        "lng": 78.486671,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Tabebuia_aurea_in_Hyderabad_W_IMG_7091.jpg/960px-Tabebuia_aurea_in_Hyderabad_W_IMG_7091.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Sanjeevaiah_Park"
      },
      {
        "id": "wiki-19883245",
        "name": "British Residency, Hyderabad",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Koti Residency or British Residency or \"Hyderabad Residency\" is an opulent mansion built by James Achilles Kirkpatrick in the princely state of Hyderabad. Kirkpatrick was British Resident of Hyderabad between 1798 and 1805.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 17.3837248,
        "lng": 78.4847522,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/British_Residency_of_Hyderabad_3.jpg/960px-British_Residency_of_Hyderabad_3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/British_Residency,_Hyderabad"
      },
      {
        "id": "wiki-5703242",
        "name": "Koti, Hyderabad",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Koti (or Kothi) is a locality in the city of Hyderabad, Telangana, India. It is one of the best-known commercial old suburbs of Hyderabad.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 17.38564,
        "lng": 78.48371,
        "image": "https://upload.wikimedia.org/wikipedia/commons/5/51/AndhraBankKoti.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Koti,_Hyderabad"
      },
      {
        "id": "wiki-3447610",
        "name": "Osmania Medical College",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Osmania Medical College is a Government  Medical College in Hyderabad, Telangana, India. It was founded in 1846 by the 5th Nizam of Hyderabad and Berar, Afzal ud Dowla, Asaf Jah V. The college was originally affiliated to Osmania University system, now it is affiliated to the Kaloji Narayana Rao University of Health Sciences, and the Osmania General Hospital.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 17.382147222222223,
        "lng": 78.48454722222222,
        "image": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Osmania_Medical_College_Image.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Osmania_Medical_College"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Vijayawada Central",
      "lat": 16.5062,
      "lng": 80.648
    },
    "localFoods": [
      {
        "name": "Pesarattu & Upma",
        "note": "Crisp green-gram dosa served with ginger chutney"
      },
      {
        "name": "Gongura Pachadi & Andhra Meals",
        "note": "Tangy sorrel-leaf pickle with traditional banana-leaf thali"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Vijayawada’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [
      {
        "name": "Novotel Vijayawada Varun",
        "type": "City Business Hotel",
        "area": "Bharathi Nagar",
        "priceRange": "Mid-range (₹3,000–₹8,000 / $40–$100 per night)",
        "lat": 16.5034,
        "lng": 80.6626,
        "website": "https://all.accor.com",
        "sourceLabel": "Official Hotel Website",
        "note": "Central city hotel with easy access to Prakasam Barrage."
      }
    ],
    "id": "vijayawada",
    "name": "Vijayawada",
    "city": "Vijayawada",
    "state": "Andhra Pradesh",
    "country": "India",
    "region": "South Asia",
    "category": "Temples & Riverfront",
    "coordinates": {
      "lat": 16.5062,
      "lng": 80.648
    },
    "tagline": "Krishna Riverfront, Indrakeeladri Hill & Undavalli Caves",
    "description": "A vibrant riverfront city anchored by the Krishna River, ancient rock-cut Buddhist caves, and the revered Kanaka Durga Temple.",
    "bestTimeToVisit": "October to February",
    "currency": "INR (₹)",
    "language": "Telugu, English, Hindi",
    "heroImage": "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "vij-kanaka-durga",
        "name": "Kanaka Durga Temple",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Cultural experiences",
          "Photography"
        ],
        "description": "Hilltop temple on Indrakeeladri overlooking the Krishna River.",
        "durationMinutes": 90,
        "openingHours": "04:00 AM – 09:00 PM",
        "lat": 16.5152,
        "lng": 80.6054,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Prakasham_Barriage%2C_Vijayawada.jpg/960px-Prakasham_Barriage%2C_Vijayawada.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "vij-prakasam",
        "name": "Prakasam Barrage",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography",
          "Relaxation"
        ],
        "description": "1.2 km bridge and reservoir across the Krishna River, illuminated at dusk.",
        "durationMinutes": 60,
        "openingHours": "Open 24 hours",
        "lat": 16.5067,
        "lng": 80.605,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Prakasam_Barrage_from_Vijayawada_to_Guntur_2_%28November_2018%29.jpg/960px-Prakasam_Barrage_from_Vijayawada_to_Guntur_2_%28November_2018%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "vij-undavalli",
        "name": "Undavalli Caves",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Cultural experiences"
        ],
        "description": "4th–5th century monolithic sandstone rock-cut caves with reclining Vishnu.",
        "durationMinutes": 75,
        "openingHours": "09:00 AM – 05:30 PM",
        "lat": 16.4969,
        "lng": 80.5818,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Undavalli_Caves%2C_Vijayawada%2C_Guntur%2C_Andhra_Pradesh%2C_India_%282018%29_1.jpg/960px-Undavalli_Caves%2C_Vijayawada%2C_Guntur%2C_Andhra_Pradesh%2C_India_%282018%29_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "vij-bhavani",
        "name": "Bhavani Island (Krishna River)",
        "category": "Nature",
        "interests": [
          "Nature",
          "Family activities",
          "Adventure",
          "Relaxation"
        ],
        "description": "133-acre river island accessible by boat with gardens and water sports.",
        "durationMinutes": 120,
        "openingHours": "09:30 AM – 05:30 PM",
        "lat": 16.5194,
        "lng": 80.5867,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Prakasham_Barriage%2C_Vijayawada.jpg/960px-Prakasham_Barriage%2C_Vijayawada.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "vij-kondapalli",
        "name": "Kondapalli Fort & Toy Village",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Shopping",
          "Cultural experiences"
        ],
        "description": "14th-century hill fort famous for traditional wooden Kondapalli toys.",
        "durationMinutes": 120,
        "openingHours": "10:00 AM – 05:00 PM",
        "lat": 16.6213,
        "lng": 80.5318,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Kondapalli_killa_18.jpg/960px-Kondapalli_killa_18.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "vij-gandhi-hill",
        "name": "Gandhi Hill & Victoria Jubilee Museum",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Historical places",
          "Family activities"
        ],
        "description": "Hilltop memorial stupa and archaeological museum with Amaravati sculptures.",
        "durationMinutes": 90,
        "openingHours": "10:30 AM – 05:00 PM",
        "lat": 16.5186,
        "lng": 80.6194,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Prakasham_Barriage%2C_Vijayawada.jpg/960px-Prakasham_Barriage%2C_Vijayawada.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-41278684",
        "name": "Mogalrajapuram Caves",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "The Mogalrajapuram Caves are five rock-cut cave temple groups located in different parts of Vijayawada, Andhra Pradesh, India. Dedicated to Shiva, they were excavated during the Eastern Chalukya reign or the Vishnukundins reign.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 16.50611111111111,
        "lng": 80.64694444444446,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Moghalrajpuram_Caves_01.jpg/960px-Moghalrajpuram_Caves_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Mogalrajapuram_Caves"
      },
      {
        "id": "wiki-44268485",
        "name": "Andhra Pradesh Capital Region",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Andhra Pradesh Capital Region (ISO: Āndhra Pradēś Rājadhāni Prāntaṁ) is the metropolitan area of the capital city of Andhra Pradesh in India. The region is spread across the districts of Krishna, Guntur, Palnadu, NTR, Bapatla and Eluru.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 16.508333333333333,
        "lng": 80.64166666666668,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Andhra_Pradesh_Capital_Region.jpg/960px-Andhra_Pradesh_Capital_Region.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Andhra_Pradesh_Capital_Region"
      },
      {
        "id": "wiki-72141573",
        "name": "Bhavanipuram",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Vijayawada.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 16.511,
        "lng": 80.64,
        "image": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Bhavani_Puram.webp?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Bhavanipuram"
      },
      {
        "id": "wiki-48825226",
        "name": "Indira Gandhi Stadium (Vijayawada)",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Indira Gandhi Stadium (formerly Municipal Stadium) is located in Vijayawada city of the Indian state of Andhra Pradesh. The stadium has hosted a solitary ODI between India and West Indies on Sunday, 24 November 2002.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 16.505,
        "lng": 80.63805555555557,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Aerial_view_of_Indira_Gandhi_Stadium_during_35th_Vijayawada_Book_Festival.jpg/960px-Aerial_view_of_Indira_Gandhi_Stadium_during_35th_Vijayawada_Book_Festival.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Indira_Gandhi_Stadium_(Vijayawada)"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Guntur Central",
      "lat": 16.3067,
      "lng": 80.4365
    },
    "localFoods": [
      {
        "name": "Guntur & Amaravati Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Guntur’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "guntur",
    "name": "Guntur & Amaravati",
    "city": "Guntur",
    "state": "Andhra Pradesh",
    "country": "India",
    "region": "South Asia",
    "category": "Heritage & Buddhist Sites",
    "coordinates": {
      "lat": 16.3067,
      "lng": 80.4365
    },
    "tagline": "Ancient Amaravati Stupa, Kondaveedu Fort & Spice Capital",
    "description": "Known for its fiery chillies, centuries-old Amaravati Buddhist heritage, and hilltop Kondaveedu ruins.",
    "bestTimeToVisit": "November to February",
    "currency": "INR (₹)",
    "language": "Telugu, English",
    "heroImage": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Andhra_Chillies.jpg",
    "attractions": [
      {
        "id": "gun-amaravati",
        "name": "Amaravati Stupa & Museum",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Cultural experiences",
          "Religious places"
        ],
        "description": "2,000-year-old Mahachaitya Buddhist stupa site along the Krishna River.",
        "durationMinutes": 90,
        "openingHours": "09:00 AM – 05:00 PM",
        "lat": 16.573,
        "lng": 80.3575,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Sri_Amaralingeswara_Swamy_temple_%26_Chariot.jpg/960px-Sri_Amaralingeswara_Swamy_temple_%26_Chariot.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "gun-kondaveedu",
        "name": "Kondaveedu Fort",
        "category": "Adventure",
        "interests": [
          "Adventure",
          "Historical places",
          "Nature"
        ],
        "description": "14th-century Reddy dynasty hill fort with panoramic valley trails.",
        "durationMinutes": 120,
        "openingHours": "06:00 AM – 06:00 PM",
        "lat": 16.2594,
        "lng": 80.2602,
        "image": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Kondavid-drug._Signed_%27W.R.%27.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      },
      {
        "id": "gun-mangalagiri",
        "name": "Mangalagiri Panakala Narasimha Temple",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Cultural experiences"
        ],
        "description": "Ancient hilltop Vishnu shrine famed for its jaggery-water offering.",
        "durationMinutes": 90,
        "openingHours": "06:00 AM – 08:00 PM",
        "lat": 16.4307,
        "lng": 80.5681,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Diguva_mangalagiri_temple_guntur_dist_AP.jpg/960px-Diguva_mangalagiri_temple_guntur_dist_AP.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "gun-uppalapadu",
        "name": "Uppalapadu Bird Sanctuary",
        "category": "Wildlife",
        "interests": [
          "Wildlife",
          "Nature",
          "Photography"
        ],
        "description": "Wetland habitat attracting migratory painted storks and spot-billed pelicans.",
        "durationMinutes": 75,
        "openingHours": "06:00 AM – 06:00 PM",
        "lat": 16.2839,
        "lng": 80.4912,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Heronry_at_Uppalpadu%2C_AP_W_IMG_2791.jpg/960px-Heronry_at_Uppalpadu%2C_AP_W_IMG_2791.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "gun-suryalanka",
        "name": "Suryalanka Beach (Bapatla)",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Relaxation",
          "Family activities"
        ],
        "description": "Wide golden Bay of Bengal shoreline ideal for sunrise walks.",
        "durationMinutes": 120,
        "openingHours": "Open 24 hours",
        "lat": 15.8396,
        "lng": 80.5067,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/GunturCollage06022017.jpg/960px-GunturCollage06022017.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-60592028",
        "name": "Guntur West mandal",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Guntur.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 16.3008,
        "lng": 80.4428,
        "image": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Guntur_mandal_in_Guntur_district.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Guntur_West_mandal"
      },
      {
        "id": "wiki-60592059",
        "name": "Guntur East mandal",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Guntur.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 16.3008,
        "lng": 80.4428,
        "image": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Guntur_mandal_in_Guntur_district.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Guntur_East_mandal"
      },
      {
        "id": "wiki-14523820",
        "name": "Guntur railway division",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Photography"
        ],
        "description": "Guntur railway division is one of the four divisions of the South Coast Railway zone (SCoR) of Indian Railways. The division was sanctioned in 1995–96 and was fully operational on 1 April 2003, with its headquarters at Guntur.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 16.301111111111112,
        "lng": 80.44333333333334,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Rail_Vikas_Bhavan%2C_Guntur.jpg/960px-Rail_Vikas_Bhavan%2C_Guntur.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Guntur_railway_division"
      },
      {
        "id": "wiki-7005033",
        "name": "Guntur Medical College",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Guntur Medical College is a medical college in Guntur, India. It offers graduate and undergraduate courses in medical sciences.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 16.297866666666668,
        "lng": 80.43782777777778,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Guntur_Medical_College_3.jpg/960px-Guntur_Medical_College_3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Guntur_Medical_College"
      },
      {
        "id": "wiki-4844705",
        "name": "Hindu College, Guntur",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Hindu College (Guntur) was founded in 1930. It is located in Guntur City, India.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 16.2966,
        "lng": 80.4425,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Hindu_college_in_Guntur.jpg/960px-Hindu_college_in_Guntur.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Hindu_College,_Guntur"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Visakhapatnam Central",
      "lat": 17.6868,
      "lng": 83.2185
    },
    "localFoods": [
      {
        "name": "Visakhapatnam Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Visakhapatnam’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [
      {
        "name": "Novotel Visakhapatnam Varun Beach",
        "type": "Resort & Spa",
        "area": "Beach Road, RK Beach",
        "priceRange": "Upscale (₹8,000–₹18,000 / $100–$220 per night)",
        "lat": 17.7107,
        "lng": 83.3168,
        "website": "https://all.accor.com",
        "sourceLabel": "Official Hotel Website",
        "note": "Oceanfront rooms right on RK Beach Road."
      }
    ],
    "id": "visakhapatnam",
    "name": "Visakhapatnam",
    "city": "Visakhapatnam",
    "state": "Andhra Pradesh",
    "country": "India",
    "region": "South Asia",
    "category": "Beaches & Coastal",
    "coordinates": {
      "lat": 17.6868,
      "lng": 83.2185
    },
    "tagline": "Bay of Bengal Coastline, Submarine Museum & Kailasagiri Hills",
    "description": "Coastal port city framed by the Eastern Ghats and golden Bay of Bengal beaches.",
    "bestTimeToVisit": "October to March",
    "currency": "INR (₹)",
    "language": "Telugu, English, Hindi",
    "heroImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "viz-rk-beach",
        "name": "RK Beach & INS Kursura Submarine Museum",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Family activities",
          "Historical places"
        ],
        "description": "Decommissioned Indian Navy submarine museum set along Ramakrishna Beach.",
        "durationMinutes": 120,
        "openingHours": "02:00 PM – 08:30 PM (Closed Mondays)",
        "lat": 17.7172,
        "lng": 83.33,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/RK_Beach_Night.jpg/960px-RK_Beach_Night.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "viz-kailasagiri",
        "name": "Kailasagiri Hilltop Park",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography",
          "Family activities"
        ],
        "description": "Scenic hilltop park with ropeway views over the Bay of Bengal.",
        "durationMinutes": 90,
        "openingHours": "08:00 AM – 08:00 PM",
        "lat": 17.7492,
        "lng": 83.3423,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/What_is_Shipyard.jpg/960px-What_is_Shipyard.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "viz-rushikonda",
        "name": "Rushikonda Beach",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Adventure",
          "Relaxation"
        ],
        "description": "Blue-Flag certified golden beach known for kayaking and coastal breezes.",
        "durationMinutes": 120,
        "openingHours": "06:00 AM – 07:00 PM",
        "lat": 17.7825,
        "lng": 83.3853,
        "image": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Incu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      },
      {
        "id": "viz-simhachalam",
        "name": "Simhachalam Varaha Lakshmi Narasimha Temple",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Historical places",
          "Cultural experiences"
        ],
        "description": "11th-century Kalinga-style hilltop stone temple.",
        "durationMinutes": 90,
        "openingHours": "07:00 AM – 04:00 PM, 06:00 PM – 09:00 PM",
        "lat": 17.7664,
        "lng": 83.2505,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Simhachalam_temple_from_a_hilltop.jpg/960px-Simhachalam_temple_from_a_hilltop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "viz-thotlakonda",
        "name": "Thotlakonda Buddhist Complex & Bheemili",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Nature"
        ],
        "description": "Ancient cliff-top Buddhist monastery ruins overlooking the sea.",
        "durationMinutes": 90,
        "openingHours": "09:00 AM – 05:30 PM",
        "lat": 17.8261,
        "lng": 83.4094,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/What_is_Shipyard.jpg/960px-What_is_Shipyard.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "viz-tu142",
        "name": "TU-142 Aircraft Museum",
        "category": "Family activities",
        "interests": [
          "Family activities",
          "Historical places"
        ],
        "description": "Walk-through maritime reconnaissance aircraft museum opposite RK Beach.",
        "durationMinutes": 60,
        "openingHours": "02:00 PM – 08:30 PM",
        "lat": 17.718,
        "lng": 83.3315,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Tupolev_Tu-95_%286906568850%29.jpg/960px-Tupolev_Tu-95_%286906568850%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-46934141",
        "name": "Visakhapatnam Swarna Jayanti Express",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Photography"
        ],
        "description": "The 12803 / 12804 Visakhapatnam Swarna Jayanti Express is a \"Superfast Express\" train linking Visakhapatnam and the Hazrat Nizamuddin near New Delhi, India.\nThe express is organized by the South Coast Railways Waltair Division.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 17.688333333333333,
        "lng": 83.21861111111112,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Visakhapatnam_Swarna_Jayanti_Express_on_board.jpg/960px-Visakhapatnam_Swarna_Jayanti_Express_on_board.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Visakhapatnam_Swarna_Jayanti_Express"
      },
      {
        "id": "wiki-37904097",
        "name": "Gajuwaka Assembly constituency",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Gajuwaka Assembly constituency is a constituency in Visakhapatnam district of Andhra Pradesh that elects representatives to the Andhra Pradesh Legislative Assembly in India. It is one of the seven assembly segments of Visakhapatnam Lok Sabha constituency.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 17.69,
        "lng": 83.21,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Legislative_Assembly_constituencies_of_Andhra_Pradesh_%2825-Gajuwaka_highlighted%29.png/960px-Legislative_Assembly_constituencies_of_Andhra_Pradesh_%2825-Gajuwaka_highlighted%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Gajuwaka_Assembly_constituency"
      },
      {
        "id": "wiki-37904094",
        "name": "Visakhapatnam West Assembly constituency",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Visakhapatnam West Assembly constituency is a constituency in Visakhapatnam district of Andhra Pradesh that elects representatives to the Andhra Pradesh Legislative Assembly in India. It is one of the seven assembly segments of Visakhapatnam Lok Sabha constituency.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 17.7,
        "lng": 83.23,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Legislative_Assembly_constituencies_of_Andhra_Pradesh_%2824-Visakhapatnam_West_highlighted%29.png/960px-Legislative_Assembly_constituencies_of_Andhra_Pradesh_%2824-Visakhapatnam_West_highlighted%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Visakhapatnam_West_Assembly_constituency"
      },
      {
        "id": "wiki-43191899",
        "name": "Sriharipuram",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Sriharipuram is a neighbourhood in the city of Visakhapatnam, India. The neighbourhood is considered as the major residential area in the district.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 17.688546,
        "lng": 83.236599,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Sriharipuram.jpg/960px-Sriharipuram.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Sriharipuram"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Araku Central",
      "lat": 18.3273,
      "lng": 82.8775
    },
    "localFoods": [
      {
        "name": "Araku Valley Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Araku’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "araku-valley",
    "name": "Araku Valley",
    "city": "Araku",
    "state": "Andhra Pradesh",
    "country": "India",
    "region": "South Asia",
    "category": "Hills & Nature",
    "coordinates": {
      "lat": 18.3273,
      "lng": 82.8775
    },
    "tagline": "Tribal Coffee Estates, Borra Caves & Eastern Ghats Mist",
    "description": "Highland valley famed for organic Arabica coffee, limestone Borra Caves, and misty waterfall valleys.",
    "bestTimeToVisit": "October to March",
    "currency": "INR (₹)",
    "language": "Telugu, English",
    "heroImage": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "ara-borra",
        "name": "Borra Caves",
        "category": "Nature",
        "interests": [
          "Nature",
          "Adventure",
          "Photography"
        ],
        "description": "Million-year-old karst limestone caves illuminated in natural formations.",
        "durationMinutes": 90,
        "openingHours": "10:00 AM – 05:00 PM",
        "lat": 18.2806,
        "lng": 83.0389,
        "image": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Araku-valley.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      },
      {
        "id": "ara-coffee",
        "name": "Araku Coffee Museum & Padmapuram Gardens",
        "category": "Food",
        "interests": [
          "Food",
          "Nature",
          "Relaxation"
        ],
        "description": "Single-origin Eastern Ghats coffee tasting and botanical treehouse gardens.",
        "durationMinutes": 90,
        "openingHours": "09:00 AM – 06:00 PM",
        "lat": 18.3335,
        "lng": 82.8755,
        "image": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Araku-valley.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      },
      {
        "id": "ara-katiki",
        "name": "Katiki Waterfalls",
        "category": "Nature",
        "interests": [
          "Nature",
          "Adventure",
          "Photography"
        ],
        "description": "50-foot forest cascade fed by the Gosthani River near Borra Caves.",
        "durationMinutes": 120,
        "openingHours": "07:00 AM – 05:00 PM",
        "lat": 18.2735,
        "lng": 83.0211,
        "image": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Araku-valley.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      },
      {
        "id": "ara-tribal-museum",
        "name": "Araku Tribal Museum",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Historical places",
          "Shopping"
        ],
        "description": "Showcases Eastern Ghats indigenous crafts, Dhimsa dance heritage, and tools.",
        "durationMinutes": 60,
        "openingHours": "10:00 AM – 06:00 PM",
        "lat": 18.3282,
        "lng": 82.8768,
        "image": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Araku-valley.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      },
      {
        "id": "ara-galikonda",
        "name": "Galikonda Viewpoint & Ananthagiri Coffee Estates",
        "category": "Photography",
        "interests": [
          "Photography",
          "Nature",
          "Relaxation"
        ],
        "description": "Highest peak in the Visakhapatnam hills with panoramic mist valleys.",
        "durationMinutes": 75,
        "openingHours": "Open 24 hours",
        "lat": 18.2704,
        "lng": 82.9901,
        "image": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"
      },
      {
        "id": "wiki-37904116",
        "name": "Araku Valley Assembly constituency",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography"
        ],
        "description": "Araku Valley is a Scheduled Tribe reserved constituency in Alluri Sitharama Raju district of Andhra Pradesh that elects representatives to the Andhra Pradesh Legislative Assembly in India. It is one of the seven assembly segments of Araku Lok Sabha constituency.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 18.33,
        "lng": 82.88,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Legislative_Assembly_constituencies_of_Andhra_Pradesh_%2828-Araku_Valley_highlighted%29.png/960px-Legislative_Assembly_constituencies_of_Andhra_Pradesh_%2828-Araku_Valley_highlighted%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Araku_Valley_Assembly_constituency"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Tirupati Central",
      "lat": 13.6288,
      "lng": 79.4192
    },
    "localFoods": [
      {
        "name": "Tirupati Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Tirupati’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "tirupati",
    "name": "Tirupati",
    "city": "Tirupati",
    "state": "Andhra Pradesh",
    "country": "India",
    "region": "South Asia",
    "category": "Temples & Sacred Hills",
    "coordinates": {
      "lat": 13.6288,
      "lng": 79.4192
    },
    "tagline": "Tirumala Seven Hills, Sri Venkateswara Temple & Talakona Falls",
    "description": "One of India’s most revered pilgrimage centres nestled beneath the Seshachalam hills.",
    "bestTimeToVisit": "September to March",
    "currency": "INR (₹)",
    "language": "Telugu, Tamil, English",
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Tirumala_090615.jpg/1920px-Tirumala_090615.jpg",
    "attractions": [
      {
        "id": "tir-venkateswara",
        "name": "Tirumala Sri Venkateswara Temple",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Cultural experiences"
        ],
        "description": "Sacred hilltop Dravidian temple atop the seven Seshachalam peaks.",
        "durationMinutes": 180,
        "openingHours": "02:30 AM – 11:30 PM",
        "lat": 13.6833,
        "lng": 79.3472,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Tirumala_090615.jpg/1920px-Tirumala_090615.jpg"
      },
      {
        "id": "tir-kapila",
        "name": "Kapila Theertham & Chandragiri Fort",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Nature",
          "Religious places"
        ],
        "description": "Foot-of-the-hills waterfall shrine and 11th-century Vijayanagara fort.",
        "durationMinutes": 120,
        "openingHours": "06:00 AM – 06:00 PM",
        "lat": 13.6531,
        "lng": 79.4234,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Tirumala_090615.jpg/960px-Tirumala_090615.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "tir-silathoranam",
        "name": "Silathoranam Natural Rock Arch",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography",
          "Historical places"
        ],
        "description": "Rare pre-Cambrian natural stone arch formation in Tirumala.",
        "durationMinutes": 60,
        "openingHours": "06:00 AM – 06:00 PM",
        "lat": 13.6889,
        "lng": 79.3422,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Tirumala_View_from_srivari_padalu.jpg/960px-Tirumala_View_from_srivari_padalu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "tir-talakona",
        "name": "Talakona Waterfalls & Sri Venkateswara National Park",
        "category": "Wildlife",
        "interests": [
          "Wildlife",
          "Nature",
          "Adventure"
        ],
        "description": "270-foot forest waterfall inside the Seshachalam biosphere.",
        "durationMinutes": 150,
        "openingHours": "07:00 AM – 05:00 PM",
        "lat": 13.8126,
        "lng": 79.1981,
        "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80"
      },
      {
        "id": "tir-padmavathi",
        "name": "Sri Padmavathi Ammavari Temple, Tiruchanur",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Cultural experiences"
        ],
        "description": "Sacred temple tank and shrine at the foothills of Tirupati.",
        "durationMinutes": 75,
        "openingHours": "05:00 AM – 09:30 PM",
        "lat": 13.6069,
        "lng": 79.4508,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Padmavathi_Ammavari_Temple.JPG/960px-Padmavathi_Ammavari_Temple.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-37940016",
        "name": "Tirupati Assembly constituency",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Tirupati Assembly constituency is a constituency \nin Tirupati district of Andhra Pradesh that elects representatives to the Andhra Pradesh Legislative Assembly in India. It is one of the seven assembly segments of Tirupati Lok Sabha constituency.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 13.63,
        "lng": 79.42,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Legislative_Assembly_constituencies_of_Andhra_Pradesh_%28167-Tirupati_highlighted%29.png/960px-Legislative_Assembly_constituencies_of_Andhra_Pradesh_%28167-Tirupati_highlighted%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Tirupati_Assembly_constituency"
      },
      {
        "id": "wiki-69891764",
        "name": "Tirupati district",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Tirupati.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 13.632,
        "lng": 79.423,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Venkateshwara_Tirupati_Temple.jpg/960px-Venkateshwara_Tirupati_Temple.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Tirupati_district"
      },
      {
        "id": "wiki-21578349",
        "name": "Gajulamandyam",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Gajulamandyam is a neighbourhood and suburb of Tirupati. It is located in Tirupati district of the Indian state of Andhra Pradesh.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 13.65,
        "lng": 79.42,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Gajulamandyam_village_view_from_west.jpg/960px-Gajulamandyam_village_view_from_west.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Gajulamandyam"
      },
      {
        "id": "wiki-35860451",
        "name": "Tirupati Ganga Jatara",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography"
        ],
        "description": "Tirupati Gangamma Jatara is the annual folk festival of Tirupati, India. It is a week long event which falls between the first and second weeks of May every year.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 13.65,
        "lng": 79.42,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Tirupati_gangamma_Temple.jpg/960px-Tirupati_gangamma_Temple.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Tirupati_Ganga_Jatara"
      },
      {
        "id": "wiki-35657587",
        "name": "Alipiri",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "Alipiri Padala Mandapam or Alipiri is the place at the foot of seven hills in Tirupati, near the Tirumala Venkateswara Temple, in the state of Andhra Pradesh, India. It is a neighbourhood of Tirupati city.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 13.647072222222222,
        "lng": 79.40591666666667,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Tirupati_001.jpg/960px-Tirupati_001.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Alipiri"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Chennai Central",
      "lat": 13.0827,
      "lng": 80.2707
    },
    "localFoods": [
      {
        "name": "Chennai Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Chennai’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "chennai",
    "name": "Chennai",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "country": "India",
    "region": "South Asia",
    "category": "Coast & Heritage",
    "coordinates": {
      "lat": 13.0827,
      "lng": 80.2707
    },
    "tagline": "Marina Coast, Mylapore Gopurams & Filter Coffee Culture",
    "description": "Carnatic music halls, centuries-old Dravidian temples, colonial forts, and bustling coastal promenades.",
    "bestTimeToVisit": "November to February",
    "currency": "INR (₹)",
    "language": "Tamil, English",
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Fort_St._George%2C_Chennai_2.jpg/1920px-Fort_St._George%2C_Chennai_2.jpg",
    "attractions": [
      {
        "id": "che-kapaleeshwarar",
        "name": "Kapaleeshwarar Temple, Mylapore",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Cultural experiences",
          "Photography"
        ],
        "description": "Vibrant 7th-century Dravidian temple tank and towering gopuram.",
        "durationMinutes": 75,
        "openingHours": "05:30 AM – 12:00 PM, 04:00 PM – 09:00 PM",
        "lat": 13.0338,
        "lng": 80.2699,
        "image": "https://upload.wikimedia.org/wikipedia/commons/9/99/Kapaleeswarar1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      },
      {
        "id": "che-marina",
        "name": "Marina Beach & Santhome Basilica",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Relaxation",
          "Food"
        ],
        "description": "Iconic sunrise shoreline paired with historic neo-Gothic Santhome.",
        "durationMinutes": 90,
        "openingHours": "Open 24 hours",
        "lat": 13.05,
        "lng": 80.2824,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Chennai_-_bird%27s-eye_view.jpg/960px-Chennai_-_bird%27s-eye_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "che-fort-george",
        "name": "Fort St. George & Government Museum",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Cultural experiences"
        ],
        "description": "1644 coastal fortress and Chola bronze sculpture galleries in Egmore.",
        "durationMinutes": 120,
        "openingHours": "09:30 AM – 05:00 PM (Closed Fridays)",
        "lat": 13.0797,
        "lng": 80.2873,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Fort_St._George%2C_Chennai_2.jpg/960px-Fort_St._George%2C_Chennai_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "che-dakshinachitra",
        "name": "DakshinaChitra Heritage Village & ECR",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Family activities",
          "Shopping"
        ],
        "description": "Living museum of South Indian architecture, crafts, and folk arts.",
        "durationMinutes": 120,
        "openingHours": "10:00 AM – 06:00 PM (Closed Tuesdays)",
        "lat": 12.8231,
        "lng": 80.2449,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Anna_university_01.jpg/960px-Anna_university_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "che-besant-nagar",
        "name": "Elliot’s Beach (Besant Nagar) & Mylapore Filter Coffee",
        "category": "Food",
        "interests": [
          "Food",
          "Beaches",
          "Relaxation"
        ],
        "description": "Breezy coastal promenade lined with seaside cafés and classic tiffin spots.",
        "durationMinutes": 90,
        "openingHours": "Open 24 hours",
        "lat": 12.9991,
        "lng": 80.2724,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Chennai_-_bird%27s-eye_view.jpg/960px-Chennai_-_bird%27s-eye_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-33070929",
        "name": "Mallikesvarar Temple",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "Mallikesvarar Temple (Tamil: மல்லிகேஸ்வரர் திருக்கோவில்) or Mallikarjunar Temple (Tamil: மல்லிகார்ஜுனர் திருக்கோவில்) is a Hindu temple situated in the neighbourhood of George Town in the city of Chennai, India. It is one of the first Hindu temples to be constructed in the British settlement of Madrasapatnam.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 13.08388888888889,
        "lng": 80.27,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Chennamaleeswarar_temple1.JPG/960px-Chennamaleeswarar_temple1.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Mallikesvarar_Temple"
      },
      {
        "id": "wiki-33070635",
        "name": "Chennakesava Perumal Temple",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "Chennakesava Perumal Temple is a Hindu temple situated in the Peddanaickenpettah, George Town neighbourhood of Chennai city, Tamil Nadu, India. It is dedicated to Chenna Kesava Perumal.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 13.08388888888889,
        "lng": 80.27,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Chenna_Kesava_Perumal_temple_precincts_with_mandapam_%28cropped%29.jpg/960px-Chenna_Kesava_Perumal_temple_precincts_with_mandapam_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Chennakesava_Perumal_Temple"
      },
      {
        "id": "wiki-2363401",
        "name": "Chennai district",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "Chennai district, also known as Madras district, It is one of the 38 districts in the state of Tamil Nadu, India. It is the smallest and the most densely populated district in the state.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 13.08388888888889,
        "lng": 80.27,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Chennai_-_bird%27s-eye_view.jpg/960px-Chennai_-_bird%27s-eye_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Chennai_district"
      },
      {
        "id": "wiki-14895162",
        "name": "Victoria Public Hall",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Victoria Public Hall, or the Town Hall, is a historical building in Chennai, named after Victoria, Empress of India. It is one of the finest examples of British architecture in Chennai and was built to commemorate the Golden Jubilee of Queen Victoria.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 13.08192,
        "lng": 80.2726,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Victoria_Public_Hall%2C_Chennai_2K22TNKAN_%281%29.jpg/960px-Victoria_Public_Hall%2C_Chennai_2K22TNKAN_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Victoria_Public_Hall"
      },
      {
        "id": "wiki-1122619",
        "name": "Madras Presidency",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "The Madras Presidency, officially designated as the Presidency of Fort St. George until 1937 and later known as the Madras Province, was an administrative subdivision of the Company Raj, British Raj and its successor, the Dominion of India.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 13.08,
        "lng": 80.27,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Blue_Ensign_of_the_Madras_Presidency.svg/960px-Blue_Ensign_of_the_Madras_Presidency.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Madras_Presidency"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Bengaluru Central",
      "lat": 12.9716,
      "lng": 77.5946
    },
    "localFoods": [
      {
        "name": "Bengaluru Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Bengaluru’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "bengaluru",
    "name": "Bengaluru",
    "city": "Bengaluru",
    "state": "Karnataka",
    "country": "India",
    "region": "South Asia",
    "category": "Gardens & Cafés",
    "coordinates": {
      "lat": 12.9716,
      "lng": 77.5946
    },
    "tagline": "Botanical Parks, Heritage Boulevards & Craft Coffee",
    "description": "India’s Garden City combining Victorian-era Lalbagh glasshouse, Cubbon Park, and lively Indiranagar cafés.",
    "bestTimeToVisit": "Year-round (best Oct–Feb)",
    "currency": "INR (₹)",
    "language": "Kannada, English, Hindi",
    "heroImage": "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "blr-lalbagh",
        "name": "Lalbagh Botanical Garden",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography",
          "Relaxation",
          "Family activities"
        ],
        "description": "240-acre botanical garden with 1889 Glass House and ancient banyan trees.",
        "durationMinutes": 90,
        "openingHours": "06:00 AM – 07:00 PM",
        "lat": 12.9507,
        "lng": 77.5848,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Glasshouse_and_fountain_at_lalbagh.jpg/960px-Glasshouse_and_fountain_at_lalbagh.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "blr-palace",
        "name": "Bangalore Palace & Cubbon Park",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Nature"
        ],
        "description": "Tudor-inspired royal palace and lush central heritage park.",
        "durationMinutes": 120,
        "openingHours": "10:00 AM – 05:30 PM",
        "lat": 12.9988,
        "lng": 77.5921,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Bangalore_Mysore_Maharaja_Palace.jpg/960px-Bangalore_Mysore_Maharaja_Palace.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "blr-vidhana",
        "name": "Vidhana Soudha & National Gallery of Modern Art",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography",
          "Historical places"
        ],
        "description": "Neo-Dravidian legislative landmark and heritage mansion art gallery.",
        "durationMinutes": 90,
        "openingHours": "10:00 AM – 05:00 PM",
        "lat": 12.9797,
        "lng": 77.5908,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Lighting_of_Vidhana_Soudha.jpg/960px-Lighting_of_Vidhana_Soudha.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "blr-vvpuram",
        "name": "VV Puram Food Street & Basavanagudi Bull Temple",
        "category": "Food",
        "interests": [
          "Food",
          "Cultural experiences",
          "Religious places"
        ],
        "description": "Iconic evening street-food lane and 16th-century Kempegowda granite Nandi.",
        "durationMinutes": 105,
        "openingHours": "06:00 PM – 10:30 PM (Food Street)",
        "lat": 12.9469,
        "lng": 77.5754,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Tindi_Beedi%2C_Bangalooru.JPG/960px-Tindi_Beedi%2C_Bangalooru.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "blr-bannerghatta",
        "name": "Bannerghatta Biological Park",
        "category": "Wildlife",
        "interests": [
          "Wildlife",
          "Family activities",
          "Nature"
        ],
        "description": "Butterfly conservatory and wildlife safari reserve south of the city.",
        "durationMinutes": 180,
        "openingHours": "09:30 AM – 05:00 PM (Closed Tuesdays)",
        "lat": 12.8005,
        "lng": 77.5777,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Lurking_tiger.jpg/960px-Lurking_tiger.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-45398767",
        "name": "Kasturba Road",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "Kasturba Road, formerly Sidney Road is a street in Bangalore, the capital of Karnataka, India, which is connected to M G Road to the north and J C Road to the south. Some important landmarks situated along Kasturba Road are Sree Kanteerava Stadium, Kanteerava Indoor Stadium, Cubbon Park, Government Museum, Venkatappa Art Gallery, Visvesvaraya Industrial and Technological Museum and UB City.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.971907,
        "lng": 77.593679,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/The_Minister_for_Excise%2C_BWSSB_and_Information%2C_Govt._of_Karnataka%2C_Shri_Katta_Subramanya_Naidu_inaugurating_the_Photo_exhibition_of_the_award_winning_and_selected_photographs_of_%E2%80%98Spirit_of_Independent_India%E2%80%99_from_20th.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Kasturba_Road"
      },
      {
        "id": "wiki-17926903",
        "name": "UB City",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "UB City is a mixed-use high-rise complex in Bengaluru, India. It is a complex of 6 buildings with a total built up area of over 1.6 million sq ft.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.97175,
        "lng": 77.59583333333333,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/UBtowers.jpg/960px-UBtowers.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/UB_City"
      },
      {
        "id": "wiki-4037814",
        "name": "Sree Kanteerava Stadium",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Sree Kanteerava Outdoor Stadium, also known as Sampangi Outdoor Stadium, is a multi-purpose stadium in Bengaluru, India. It houses a running track, a volleyball court, and two outdoor rock climbing walls.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.9697,
        "lng": 77.5934,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Sree_Kanteerava_Stadium.jpg/960px-Sree_Kanteerava_Stadium.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Sree_Kanteerava_Stadium"
      },
      {
        "id": "wiki-50203806",
        "name": "Venkatappa Art Gallery",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "Venkatappa Art Gallery (VAG) is situated in Bangalore, India, in the vicinity of Cubbon Park and next to the Bangalore Museum as well as the  Visvesvaraya Industrial and Technological Museum. This art gallery showcases the artworks of artist K. Venkatappa.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.974154,
        "lng": 77.596148,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Venkatappa_Art_Gallery%2C_Bengaluru_%282026%29_05.jpg/960px-Venkatappa_Art_Gallery%2C_Bengaluru_%282026%29_05.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Venkatappa_Art_Gallery"
      },
      {
        "id": "wiki-40607742",
        "name": "Lavelle Road",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "Lavelle Road, officially Sri M.L. Subbaraju Road is an upmarket residential and commercial street in the city of Bangalore, Karnataka in India. It is an important connection between Mahatma Gandhi Square and Richmond Circle.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.9711522,
        "lng": 77.5978612,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Lavelle_Road%2C_Bengaluru_%282026%29_03.jpg/960px-Lavelle_Road%2C_Bengaluru_%282026%29_03.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Lavelle_Road"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Mysuru Central",
      "lat": 12.2958,
      "lng": 76.6394
    },
    "localFoods": [
      {
        "name": "Mysuru Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Mysuru’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "mysuru",
    "name": "Mysuru",
    "city": "Mysuru",
    "state": "Karnataka",
    "country": "India",
    "region": "South Asia",
    "category": "Palaces & Culture",
    "coordinates": {
      "lat": 12.2958,
      "lng": 76.6394
    },
    "tagline": "Illuminated Royal Palace, Chamundi Hill & Sandalwood Markets",
    "description": "Graceful former Wodeyar capital celebrated for Mysore Palace, silk weaving, and fragrant Devaraja Market.",
    "bestTimeToVisit": "October to March",
    "currency": "INR (₹)",
    "language": "Kannada, English",
    "heroImage": "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "mys-palace",
        "name": "Mysore Palace (Amba Vilas)",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Cultural experiences"
        ],
        "description": "Indo-Saracenic royal palace famous for stained glass and Sunday illuminations.",
        "durationMinutes": 120,
        "openingHours": "10:00 AM – 05:30 PM",
        "lat": 12.3052,
        "lng": 76.6552,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Mysuru_Montage.jpg/960px-Mysuru_Montage.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "mys-chamundi",
        "name": "Chamundi Hill & Nandi Statue",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Nature",
          "Photography"
        ],
        "description": "Hilltop temple and monolithic Nandi overlooking the city.",
        "durationMinutes": 90,
        "openingHours": "07:30 AM – 09:00 PM",
        "lat": 12.2724,
        "lng": 76.6708,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/J.C.Nagar_Welcome_Board_to_Chamundi_Hills.jpg/960px-J.C.Nagar_Welcome_Board_to_Chamundi_Hills.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "mys-brindavan",
        "name": "Brindavan Gardens & KRS Dam",
        "category": "Nature",
        "interests": [
          "Nature",
          "Family activities",
          "Relaxation"
        ],
        "description": "Symmetrical terraced gardens with illuminated evening musical fountains.",
        "durationMinutes": 120,
        "openingHours": "06:30 AM – 09:00 PM",
        "lat": 12.4217,
        "lng": 76.5728,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Krishna_raja_sagara_dam.JPG/960px-Krishna_raja_sagara_dam.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "mys-devaraja",
        "name": "Devaraja Market & St. Philomena’s Cathedral",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Food",
          "Photography"
        ],
        "description": "Bustling 19th-century market for Mysore Pak, jasmine, and sandalwood.",
        "durationMinutes": 90,
        "openingHours": "07:00 AM – 08:30 PM",
        "lat": 12.3105,
        "lng": 76.6512,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Office_of_Mysore_City_Corporation.JPG/960px-Office_of_Mysore_City_Corporation.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "mys-somnathpur",
        "name": "Chennakesava Temple (Somanathapura) & Karanji Lake",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Cultural experiences",
          "Nature"
        ],
        "description": "UNESCO-listed 13th-century Hoysala star-plan soapstone temple.",
        "durationMinutes": 120,
        "openingHours": "08:30 AM – 05:30 PM",
        "lat": 12.2756,
        "lng": 76.8825,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Le_temple_de_Chennakesava_%28Somanathapura%2C_Inde%29_%2814465165685%29.jpg/960px-Le_temple_de_Chennakesava_%28Somanathapura%2C_Inde%29_%2814465165685%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-50832343",
        "name": "Ballal Circle",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Ashoka Circle, officially known as Ashokapuram, is one of the major traffic junction in Mysore city, Karnataka state, India.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.2953,
        "lng": 76.64185,
        "image": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Ballal_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Ballal_Circle"
      },
      {
        "id": "wiki-51102000",
        "name": "Jayanagar, Mysore",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Jayanagar is a residential suburb in Mysore city of the state of Karnataka in India. It is 4 km from the Mysore city bus stand.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.292505,
        "lng": 76.63808,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Bedara_Kannappa_temple.jpg/960px-Bedara_Kannappa_temple.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Jayanagar,_Mysore"
      },
      {
        "id": "wiki-50519390",
        "name": "K. G. Koppal",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "Kannegowdanna Koppal, popularly known as K. G. Koppal, is a locality in Chamarajapuram, Mysore, Karnataka.  The locality is named after Kannegowda, a noted kushti wrestler at Mysore Palace.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.30034,
        "lng": 76.6408,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Temple_in_K.G.Koppal.jpg/960px-Temple_in_K.G.Koppal.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/K._G._Koppal"
      },
      {
        "id": "wiki-51505214",
        "name": "Hardwick High School and College",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Hardwick High School and College is an educational institute in Mysore. The school offers primary, higher primary, high school, and pre-university level education.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.3004,
        "lng": 76.6434,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Hardwick_College_%281%29.jpg/960px-Hardwick_College_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Hardwick_High_School_and_College"
      },
      {
        "id": "wiki-53386893",
        "name": "Krishnaraja Boulevard",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "Krishnaraja Boulevard is a significant street in Mysore, Karnataka, India.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.303079,
        "lng": 76.639511,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Oriental_Library%2C_Mysore%2C_India.jpg/960px-Oriental_Library%2C_Mysore%2C_India.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Krishnaraja_Boulevard"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Madikeri Central",
      "lat": 12.4244,
      "lng": 75.7382
    },
    "localFoods": [
      {
        "name": "Coorg (Kodagu) Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Madikeri’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "coorg",
    "name": "Coorg (Kodagu)",
    "city": "Madikeri",
    "state": "Karnataka",
    "country": "India",
    "region": "South Asia",
    "category": "Hills & Nature",
    "coordinates": {
      "lat": 12.4244,
      "lng": 75.7382
    },
    "tagline": "Misty Coffee Plantations, Abbey Falls & Western Ghats",
    "description": "Lush Kodagu highlands draped in shade-grown coffee, pepper vines, and rushing monsoon waterfalls.",
    "bestTimeToVisit": "October to March",
    "currency": "INR (₹)",
    "language": "Kodava, Kannada, English",
    "heroImage": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "coo-abbey",
        "name": "Abbey Falls & Raja’s Seat",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography",
          "Relaxation"
        ],
        "description": "Cascading waterfall inside a coffee estate and sunset valley overlook.",
        "durationMinutes": 120,
        "openingHours": "09:00 AM – 05:00 PM",
        "lat": 12.4586,
        "lng": 75.7166,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Raja%27s_Seat_View_Point.jpg/960px-Raja%27s_Seat_View_Point.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "coo-dubare",
        "name": "Dubare Elephant Camp & Cauvery River",
        "category": "Wildlife",
        "interests": [
          "Wildlife",
          "Family activities",
          "Nature"
        ],
        "description": "Riverside forest camp along the Cauvery with morning wildlife walks.",
        "durationMinutes": 120,
        "openingHours": "08:30 AM – 11:00 AM, 04:30 PM – 05:30 PM",
        "lat": 12.3694,
        "lng": 75.9022,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Tadiandamol_Valley%2C_Western_Ghats.jpg/960px-Tadiandamol_Valley%2C_Western_Ghats.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "coo-bylakuppe",
        "name": "Namdroling Monastery (Golden Temple), Bylakuppe",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Cultural experiences",
          "Photography"
        ],
        "description": "Serene Tibetan Buddhist monastery complex with golden Buddha statues.",
        "durationMinutes": 90,
        "openingHours": "09:00 AM – 06:00 PM",
        "lat": 12.4316,
        "lng": 75.9669,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Nisargadhama_Hanging_Bridge.jpg/960px-Nisargadhama_Hanging_Bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "coo-mandalpatti",
        "name": "Mandalpatti Peak & Madikeri Fort",
        "category": "Adventure",
        "interests": [
          "Adventure",
          "Photography",
          "Historical places"
        ],
        "description": "High-altitude misty ridge trail and 17th-century hill fort.",
        "durationMinutes": 150,
        "openingHours": "06:00 AM – 06:00 PM",
        "lat": 12.5484,
        "lng": 75.6987,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Tadiandamol_Valley%2C_Western_Ghats.jpg/960px-Tadiandamol_Valley%2C_Western_Ghats.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-33060140",
        "name": "Coorg State",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Coorg State was a Part-C state in India which existed from 1950 to 1956. When the Constitution of India came into force on 26 January 1950, most of the existing provinces were reconstituted into states.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.4208,
        "lng": 75.7397,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Coorg_in_India_%281951%29.svg/960px-Coorg_in_India_%281951%29.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Coorg_State"
      },
      {
        "id": "wiki-296630",
        "name": "Kodagu district",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Kodagu district (Kodava: [koɖɐɡɨ, -ʋɨ], also known by its former name Coorg, Kodava: koḍagï, koḍavï) is an administrative district in the Karnataka state of India. Before 1956, it was an administratively separate Coorg State at which point it was merged into an enlarged Mysore State.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.4208,
        "lng": 75.7397,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Tadiandamol_Valley%2C_Western_Ghats.jpg/960px-Tadiandamol_Valley%2C_Western_Ghats.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Kodagu_district"
      },
      {
        "id": "wiki-47575362",
        "name": "St. Mark's Church, Mercara",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "The St. Mark's Church, is located within the Mercara Fort, Coorg, India and was raised in 1859, by the officers and men of the East India Company.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.4203661,
        "lng": 75.7392854,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Government_museum%2C_Madikeri.jpg/960px-Government_museum%2C_Madikeri.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/St._Mark%27s_Church,_Mercara"
      },
      {
        "id": "wiki-66853455",
        "name": "Madikeri Assembly constituency",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Madikeri Assembly constituency is one of the 224 Legislative Assembly constituencies of Karnataka in India.\nIt is part of Kodagu district and is one among the two legislative assembly constituency from the district.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.43,
        "lng": 75.73,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/208-Madikeri_constituency.svg/960px-208-Madikeri_constituency.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Madikeri_Assembly_constituency"
      },
      {
        "id": "wiki-22993888",
        "name": "Raja's Seat",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Raja's Seat (Seat of the King) is a culturally significant site and tourist attraction in Madikeri of Coorg District. It is 270km away from Bangalore, the capital of Karnataka.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 12.414427777777778,
        "lng": 75.7369361111111,
        "image": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Raja_seat_madikeri.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Raja%27s_Seat"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Munnar Central",
      "lat": 10.0889,
      "lng": 77.0595
    },
    "localFoods": [
      {
        "name": "Munnar Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Munnar’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "munnar",
    "name": "Munnar",
    "city": "Munnar",
    "state": "Kerala",
    "country": "India",
    "region": "South Asia",
    "category": "Hills & Nature",
    "coordinates": {
      "lat": 10.0889,
      "lng": 77.0595
    },
    "tagline": "Emerald Tea Terraces, Misty Shola Peaks & Spice Trails",
    "description": "Rolling Western Ghats tea estates, cool mountain air, wildlife sanctuaries, and fragrant cardamom hills.",
    "bestTimeToVisit": "September to March",
    "currency": "INR (₹)",
    "language": "Malayalam, English, Tamil",
    "heroImage": "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "mun-eravikulam",
        "name": "Eravikulam National Park",
        "category": "Nature",
        "interests": [
          "Nature",
          "Wildlife",
          "Adventure",
          "Photography"
        ],
        "description": "High-altitude rolling grasslands home to the endangered Nilgiri Tahr.",
        "durationMinutes": 150,
        "openingHours": "07:30 AM – 04:00 PM",
        "lat": 10.1973,
        "lng": 77.0487,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Munnar_Overview.jpg/960px-Munnar_Overview.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "mun-tea-museum",
        "name": "Tata Tea Museum (Nallathanni)",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Food",
          "Family activities"
        ],
        "description": "Heritage tea-processing museum with live orthodox & CTC tea tastings.",
        "durationMinutes": 75,
        "openingHours": "09:00 AM – 04:00 PM (Closed Mondays)",
        "lat": 10.1004,
        "lng": 77.0531,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/TATA-CONSUMER-PRODUCTS_BLUE_LOGO_Feb_13.png/960px-TATA-CONSUMER-PRODUCTS_BLUE_LOGO_Feb_13.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "mun-mattupetty",
        "name": "Mattupetty Dam & Echo Point",
        "category": "Nature",
        "interests": [
          "Nature",
          "Relaxation",
          "Family activities"
        ],
        "description": "Shola-framed reservoir surrounded by eucalyptus groves and tea slopes.",
        "durationMinutes": 90,
        "openingHours": "09:30 AM – 05:00 PM",
        "lat": 10.1066,
        "lng": 77.1243,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Munnar_Overview.jpg/960px-Munnar_Overview.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "mun-top-station",
        "name": "Top Station Viewpoint & Kundala Lake",
        "category": "Photography",
        "interests": [
          "Photography",
          "Nature",
          "Adventure"
        ],
        "description": "1,700m ridge overlooking the Tamil Nadu valley and Western Ghats cloud line.",
        "durationMinutes": 120,
        "openingHours": "06:00 AM – 06:00 PM",
        "lat": 10.1252,
        "lng": 77.2454,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Statue_of_Kuruvan_%26_Kuruthi.jpg/960px-Statue_of_Kuruvan_%26_Kuruthi.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-76465139",
        "name": "Mount Carmel Church, Munnar",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "The Mount Carmel Basilica of Munnar is a Catholic basilica and pilgrimage centre in the plantation town of Munnar, in the southern Indian state of Kerala. The church is known for its wood-framed windows and a statue of Christ and the Virgin Mary.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 10.0881625,
        "lng": 77.0590323,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Munnar_Mount_Carmel_Church_-_%E0%B4%AE%E0%B5%82%E0%B4%A8%E0%B5%8D%E0%B4%A8%E0%B4%BE%E0%B5%BC_%E0%B4%AE%E0%B5%97%E0%B4%A3%E0%B5%8D%E0%B4%9F%E0%B5%8D_%E0%B4%95%E0%B4%BE%E0%B5%BC%E0%B4%AE%E0%B5%BD_%E0%B4%AA%E0%B4%B3%E0%B5%8D%E0%B4%B3%E0%B4%BF-3.JPG/960px-Munnar_Mount_Carmel_Church_-_%E0%B4%AE%E0%B5%82%E0%B4%A8%E0%B5%8D%E0%B4%A8%E0%B4%BE%E0%B5%BC_%E0%B4%AE%E0%B5%97%E0%B4%A3%E0%B5%8D%E0%B4%9F%E0%B5%8D_%E0%B4%95%E0%B4%BE%E0%B5%BC%E0%B4%AE%E0%B5%BD_%E0%B4%AA%E0%B4%B3%E0%B5%8D%E0%B4%B3%E0%B4%BF-3.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Mount_Carmel_Church,_Munnar"
      },
      {
        "id": "wiki-52563011",
        "name": "Subramanya Temple, Munnar",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "Sri Subramanya Temple is a Hindu temple located in Munnar in Idukki district in the Indian state of Kerala. Lord Muruga is the principal deity.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 10.089222222222222,
        "lng": 77.06094444444444,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Munnar_Temple_-_Om_Saravana_Bhavan_-_%E0%B4%AE%E0%B5%82%E0%B4%A8%E0%B5%8D%E0%B4%A8%E0%B4%BE%E0%B5%BC_-_%E0%B4%93%E0%B4%82_%E0%B4%B6%E0%B4%B0%E0%B4%B5%E0%B4%A3_%E0%B4%AD%E0%B4%B5%E0%B5%BB.JPG/960px-Munnar_Temple_-_Om_Saravana_Bhavan_-_%E0%B4%AE%E0%B5%82%E0%B4%A8%E0%B5%8D%E0%B4%A8%E0%B4%BE%E0%B5%BC_-_%E0%B4%93%E0%B4%82_%E0%B4%B6%E0%B4%B0%E0%B4%B5%E0%B4%A3_%E0%B4%AD%E0%B4%B5%E0%B5%BB.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Subramanya_Temple,_Munnar"
      },
      {
        "id": "wiki-84244611",
        "name": "CSI Christ Church, Munnar",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "CSI Christ Church is a historic church of Munnar in Idukki district in Indian state of Kerala. It is located in the Old Munnar area.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 10.08096,
        "lng": 77.06156,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Munnar_CSI_Christ_Church.jpg/960px-Munnar_CSI_Christ_Church.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/CSI_Christ_Church,_Munnar"
      },
      {
        "id": "wiki-68334065",
        "name": "R. A. Headworks",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "R. A. Headworks or Ramaswamy Aiyar Headworks is a masonry type weir situated in Munnar panchayath of Munnar village in Idukki district of Kerala,  India impounding mudirapuzha river. It is also called as Munnar Headworks.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 10.068083333333334,
        "lng": 77.0671111111111,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Ramaswamy_Aiyer_Headworks.jpg/960px-Ramaswamy_Aiyer_Headworks.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/R._A._Headworks"
      },
      {
        "id": "wiki-20642346",
        "name": "Kannan Devan Hills",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Kannan Devan Hills is a large village located in Devikulam Taluk of Idukki District in the Indian state of Kerala. It is situated near the state border of Tamil Nadu about 25 kilometres northeast of the district seat Painavu  and 8 kilometres north of the subdistrict seat Devikulam.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 10.05,
        "lng": 77.05,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Tea_plantations_at_Devikulam_in_2016.jpg/960px-Tea_plantations_at_Devikulam_in_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Kannan_Devan_Hills"
      },
      {
        "id": "wiki-20642408",
        "name": "Pallivasal",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Pallivasal  is a village in Idukki district in the southwestern Indian state of Kerala.\nThe first hydro-electric project in Kerala was established at Pallivasal during the reign of Maharajah Sree Chithira Thirunal Balarama Varma.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 10.05,
        "lng": 77.05,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Munnar_Tea_Plantations-WUS06964-Pano.jpg/960px-Munnar_Tea_Plantations-WUS06964-Pano.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Pallivasal"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Kochi Central",
      "lat": 9.9312,
      "lng": 76.2673
    },
    "localFoods": [
      {
        "name": "Kochi Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Kochi’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "kochi",
    "name": "Kochi",
    "city": "Kochi",
    "state": "Kerala",
    "country": "India",
    "region": "South Asia",
    "category": "Coast & Heritage",
    "coordinates": {
      "lat": 9.9312,
      "lng": 76.2673
    },
    "tagline": "Chinese Fishing Nets, Fort Kochi Art & Spice Warehouses",
    "description": "Historic Malabar spice port blending Portuguese churches, Dutch palaces, and contemporary art cafés.",
    "bestTimeToVisit": "October to March",
    "currency": "INR (₹)",
    "language": "Malayalam, English",
    "heroImage": "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "koc-fort",
        "name": "Fort Kochi & Chinese Fishing Nets",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Cultural experiences"
        ],
        "description": "Iconic cantilevered fishing nets along Vasco da Gama Square.",
        "durationMinutes": 90,
        "openingHours": "Open 24 hours",
        "lat": 9.9679,
        "lng": 76.2426,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Kochi_Skyline.jpg/960px-Kochi_Skyline.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "koc-jew-town",
        "name": "Mattancherry Palace & Jew Town",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Historical places",
          "Cultural experiences"
        ],
        "description": "16th-century mural palace and antique-lined spice market lane.",
        "durationMinutes": 90,
        "openingHours": "09:30 AM – 05:00 PM",
        "lat": 9.9584,
        "lng": 76.2594,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Jew_Street_Mattancherry%2C_Fort_Kochi%2C_Ernakulam%2C_Kerala%2C_India_IMG_20190526_150112.jpg/960px-Jew_Street_Mattancherry%2C_Fort_Kochi%2C_Ernakulam%2C_Kerala%2C_India_IMG_20190526_150112.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "koc-st-francis",
        "name": "St. Francis Church & Santa Cruz Basilica",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Historical places",
          "Photography"
        ],
        "description": "Oldest European church in India and grand Gothic-style basilica.",
        "durationMinutes": 75,
        "openingHours": "09:00 AM – 05:30 PM",
        "lat": 9.9665,
        "lng": 76.2419,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/St_Francis_Church_Fort_Kochi_DSC_1048.JPG/960px-St_Francis_Church_Fort_Kochi_DSC_1048.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "koc-marine-drive",
        "name": "Marine Drive & Kerala Folklore Museum",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Relaxation",
          "Family activities"
        ],
        "description": "Backwater promenade and three-storey museum of Malabar performing arts.",
        "durationMinutes": 120,
        "openingHours": "09:00 AM – 06:00 PM",
        "lat": 9.9772,
        "lng": 76.2768,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Musical-walkway.jpg/960px-Musical-walkway.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-17384428",
        "name": "Thoppumpady Harbour Bridge",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Photography"
        ],
        "description": "Thoppumpady Harbour Bridge, also known as Mattanchery Bridge or Thoppumpady Old Bridge, is a bridge in Thoppumpady, Kochi, Kerala, India. Earlier known as Cochin Harbour Bridge, it connects the Kochi's western mainland to Willingdon Island.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 9.9372,
        "lng": 76.2665,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Old_mattancherry_bridge.JPG/960px-Old_mattancherry_bridge.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Thoppumpady_Harbour_Bridge"
      },
      {
        "id": "wiki-81724037",
        "name": "Thoppumpady BOT Bridge",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Kochi.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 9.9372,
        "lng": 76.2665,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Mattancherry_BOT_Bridge.JPG/960px-Mattancherry_BOT_Bridge.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Thoppumpady_BOT_Bridge"
      },
      {
        "id": "wiki-31888572",
        "name": "St Louis Church, Mundamveli",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "St. Louis Church (Saantiyago Church) is located in Mundamveli, Kochi in the Indian state of Kerala.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 9.922602999999999,
        "lng": 76.262709,
        "image": "https://upload.wikimedia.org/wikipedia/commons/d/d3/St_Louis_Mundamveli.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/St_Louis_Church,_Mundamveli"
      },
      {
        "id": "wiki-5231936",
        "name": "Palluruthy",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Palluruthy is a region in the city of Kochi, in the state of Kerala, India. Palluruthy is part of the water bound West Kochi, lying westward to the Kochi mainland.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 9.921388888888888,
        "lng": 76.27388888888889,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Palluruthy_Kalathara_Backwater.jpg/960px-Palluruthy_Kalathara_Backwater.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Palluruthy"
      },
      {
        "id": "wiki-2685193",
        "name": "Willingdon Island",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "Willingdon Island is the largest artificial island in India, which forms part of the city of Kochi, in the state of Kerala. The island covers an area of 782.97 hectares (7.83 km2) between Fort Kochi and the Ernakulam mainland.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 9.95,
        "lng": 76.275,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Cochin_Port_Trust.jpg/960px-Cochin_Port_Trust.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Willingdon_Island"
      },
      {
        "id": "wiki-68977562",
        "name": "Kadavumbhagam Mattancherry Synagogue",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Kochi.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 9.953125,
        "lng": 76.2603797,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Museu_de_Israel_P1130210_%2824400166033%29.jpg/960px-Museu_de_Israel_P1130210_%2824400166033%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Kadavumbhagam_Mattancherry_Synagogue"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Jaipur Central",
      "lat": 26.9124,
      "lng": 75.7873
    },
    "localFoods": [
      {
        "name": "Jaipur Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Jaipur’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "jaipur",
    "name": "Jaipur",
    "city": "Jaipur",
    "state": "Rajasthan",
    "country": "India",
    "region": "South Asia",
    "category": "Palaces & Culture",
    "coordinates": {
      "lat": 26.9124,
      "lng": 75.7873
    },
    "tagline": "The Pink City of Rajput Forts, Stepwells & Artisan Bazaars",
    "description": "Terracotta-walled boulevards, hilltop Amber Fort, astronomical observatories, and vibrant textile markets.",
    "bestTimeToVisit": "November to February",
    "currency": "INR (₹)",
    "language": "Hindi, Rajasthani, English",
    "heroImage": "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "jai-hawa-mahal",
        "name": "Hawa Mahal",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "1799 five-storey sandstone palace with 953 intricate jharokha windows.",
        "durationMinutes": 60,
        "openingHours": "09:00 AM – 05:00 PM",
        "lat": 26.9239,
        "lng": 75.8267,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/960px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "jai-amber-fort",
        "name": "Amber Fort & Sheesh Mahal",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Adventure",
          "Photography"
        ],
        "description": "Majestic hilltop sandstone-and-marble fortress overlooking Maota Lake.",
        "durationMinutes": 150,
        "openingHours": "08:00 AM – 05:30 PM",
        "lat": 26.9855,
        "lng": 75.8513,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Amer_City.jpg/960px-Amer_City.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "jai-city-palace",
        "name": "City Palace & Jantar Mantar",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Cultural experiences",
          "Photography"
        ],
        "description": "Royal courtyard complex adjacent to the UNESCO astronomical observatory.",
        "durationMinutes": 120,
        "openingHours": "09:30 AM – 05:00 PM",
        "lat": 26.9258,
        "lng": 75.8237,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Rambagh_Palace_hotel_Jaipur_lobby_courtyard.jpg/960px-Rambagh_Palace_hotel_Jaipur_lobby_courtyard.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "jai-nahargarh",
        "name": "Nahargarh Fort & Jal Mahal",
        "category": "Adventure",
        "interests": [
          "Adventure",
          "Photography",
          "Relaxation"
        ],
        "description": "Aravalli ridge fort sunset overlook and 18th-century Water Palace.",
        "durationMinutes": 120,
        "openingHours": "10:00 AM – 05:30 PM",
        "lat": 26.9373,
        "lng": 75.8155,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Rajasthan-Jaipur-Jaigarh-Fort-compound-Apr-2004-00.JPG/960px-Rajasthan-Jaipur-Jaigarh-Fort-compound-Apr-2004-00.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "jai-johari",
        "name": "Johari & Bapu Bazaar",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Food",
          "Cultural experiences"
        ],
        "description": "Pink City markets for block-printed textiles, mojari shoes, and kachoris.",
        "durationMinutes": 90,
        "openingHours": "10:30 AM – 08:30 PM",
        "lat": 26.9196,
        "lng": 75.8266,
        "image": "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=900&q=80"
      },
      {
        "id": "wiki-66869887",
        "name": "Civil Lines Assembly constituency",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Jaipur.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 26.91,
        "lng": 75.78,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Assembly_constituencies_of_Rajasthan-51-Civil_Lines.svg/960px-Assembly_constituencies_of_Rajasthan-51-Civil_Lines.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Civil_Lines_Assembly_constituency"
      },
      {
        "id": "wiki-6974959",
        "name": "Jaipur Lok Sabha constituency",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Jaipur (Hindi pronunciation: [d͡ʒəj.pʊɾ]) is one of the 25 Lok Sabha (parliamentary) constituencies in the Indian state of Rajasthan. It comprises the city of Jaipur and parts of Sanganer tehsil, both in Jaipur district.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 26.9,
        "lng": 75.79,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Rajasthan_Wahlkreise_Lok_Sabha.svg/960px-Rajasthan_Wahlkreise_Lok_Sabha.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Jaipur_Lok_Sabha_constituency"
      },
      {
        "id": "wiki-73446748",
        "name": "Amrapali Museum",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "Landmark in Jaipur.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 26.91524,
        "lng": 75.80142,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/AMRAPALI_MUSEUM%2C_JAIPUR.jpg/960px-AMRAPALI_MUSEUM%2C_JAIPUR.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Amrapali_Museum"
      },
      {
        "id": "wiki-7417798",
        "name": "St Xavier's School, Jaipur",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "St Xavier's Senior Secondary School is a private Catholic secondary school located in Jaipur, in Rajasthan in north-western India. The school was established by the Jesuits in 1943 in this name.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 26.912446,
        "lng": 75.809467,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/St.Xaviersjaipur.jpg/960px-St.Xaviersjaipur.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/St_Xavier%27s_School,_Jaipur"
      },
      {
        "id": "wiki-27034417",
        "name": "Raj Mandir Cinema",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Raj Mandir Cinema is a movie theatre in Jaipur in Rajasthan state in India. Situated on the Bhagwan Das Road, near M.I. Road, the meringue-shaped auditorium opened in 1976, and over the years has seen many movie premieres of Hindi films, and has become a popular symbol of Jaipur.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 26.9154985,
        "lng": 75.8101639,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Jaipur_Raj_Mandir_Cinema_15-07-2022_%28img2%29.jpg/960px-Jaipur_Raj_Mandir_Cinema_15-07-2022_%28img2%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Raj_Mandir_Cinema"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Panaji Central",
      "lat": 15.4909,
      "lng": 73.8278
    },
    "localFoods": [
      {
        "name": "Goa Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Panaji’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "goa",
    "name": "Goa",
    "city": "Panaji",
    "state": "Goa",
    "country": "India",
    "region": "South Asia",
    "category": "Beaches & Coastal",
    "coordinates": {
      "lat": 15.4909,
      "lng": 73.8278
    },
    "tagline": "Sunlit Coves, Portuguese Latin Quarters & Spice Plantations",
    "description": "Golden Konkan beaches, pastel-painted Fontainhas lanes, UNESCO basilicas, and laid-back coastal dining.",
    "bestTimeToVisit": "November to February",
    "currency": "INR (₹)",
    "language": "Konkani, English, Hindi",
    "heroImage": "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "goa-fontainhas",
        "name": "Fontainhas Latin Quarter",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Food"
        ],
        "description": "Ochre and cobalt Portuguese-era lanes lined with heritage bakeries and galleries.",
        "durationMinutes": 90,
        "openingHours": "Open 24 hours",
        "lat": 15.4979,
        "lng": 73.8315,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Panaji_City.JPG/960px-Panaji_City.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "goa-palolem",
        "name": "Palolem Beach Crescent",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Relaxation",
          "Nature",
          "Family activities"
        ],
        "description": "Calm palm-fringed bay ideal for swimming, kayaking, and unhurried sunsets.",
        "durationMinutes": 150,
        "openingHours": "Open 24 hours",
        "lat": 15.01,
        "lng": 74.0232,
        "image": "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=900&q=80"
      },
      {
        "id": "goa-old-goa",
        "name": "Basilica of Bom Jesus & Se Cathedral",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Historical places",
          "Cultural experiences"
        ],
        "description": "UNESCO World Heritage Baroque churches set amid palm-shaded lawns.",
        "durationMinutes": 90,
        "openingHours": "09:00 AM – 06:30 PM",
        "lat": 15.5009,
        "lng": 73.9116,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/AMH-6577-KB_Bird%27s_eye_view_of_the_city_of_Goa.jpg/960px-AMH-6577-KB_Bird%27s_eye_view_of_the_city_of_Goa.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "goa-aguada",
        "name": "Fort Aguada & Chapora Cliff",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Beaches"
        ],
        "description": "1612 coastal fortress lighthouse and red-laterite Arabian Sea headland.",
        "durationMinutes": 120,
        "openingHours": "09:30 AM – 06:00 PM",
        "lat": 15.492,
        "lng": 73.7736,
        "image": "https://upload.wikimedia.org/wikipedia/commons/0/03/Cabo_Raj_Bhavan_in_Goa.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      },
      {
        "id": "goa-dudhsagar",
        "name": "Dudhsagar Falls & Spice Plantation",
        "category": "Nature",
        "interests": [
          "Nature",
          "Adventure",
          "Food"
        ],
        "description": "Four-tiered Western Ghats waterfall and organic Goan spice farm tour.",
        "durationMinutes": 180,
        "openingHours": "08:00 AM – 05:00 PM",
        "lat": 15.3144,
        "lng": 74.3143,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Doodhsagar_Fall.jpg/960px-Doodhsagar_Fall.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-38227037",
        "name": "Sunaparanta, Goa Centre for the Arts",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Sunaparanta, Goa Centre for the Arts is a cultural centre in Altinho, Panjim, Goa. Its official website describes it as a \"non-profit, process-based initiative to encourage creation, learning, understanding, appreciation and enjoyment of the visual arts through education and dialogue in Goa\".",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 15.493888888888888,
        "lng": 73.8275,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Sunaparanta%2C_Goa_Centre_for_the_Arts_09.JPG/960px-Sunaparanta%2C_Goa_Centre_for_the_Arts_09.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Sunaparanta,_Goa_Centre_for_the_Arts"
      },
      {
        "id": "wiki-1602954",
        "name": "North Goa district",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "North Goa district is one of the three districts that constitutes the state of Goa, India. The district has an area of 1,736 square kilometres (670 square miles), and is bounded by Kolhapur  and Sindhudurg districts of Maharashtra state to the north and by Belagavi district of Karnataka to the east, by South Goa district to the south, and by the Arabian Sea to the west.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 15.4938,
        "lng": 73.8245,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/North_Goa_district.png/960px-North_Goa_district.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/North_Goa_district"
      },
      {
        "id": "wiki-16708422",
        "name": "Fontainhas (quarter)",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "Fontainhas (Portuguese: Bairro das Fontainhas) is an old Latin quarter in Panjim, capital city of the state of Goa, India. It maintains its Portuguese influence, particularly through its architecture, which includes narrow and picturesque winding streets like those found in many European cities, old villas and buildings with projecting balconies painted in the traditional tones of pale yellow, green, or blue, and roofs made of red coloured tiles.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 15.496,
        "lng": 73.831,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Road_along_Vasco-da-gama_residence_in_Fontainhas%2C_Panaji.jpg/960px-Road_along_Vasco-da-gama_residence_in_Fontainhas%2C_Panaji.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Fontainhas_(quarter)"
      },
      {
        "id": "wiki-37938454",
        "name": "Krishnadas Shama Goa State Central Library",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Krishnadas Shama Goa State Central Library is the main library in the State of Goa, India. It is located in Panjim (Panaji) and its website claims that it is the first public library to be set up in India, in the early 1830s.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 15.494074,
        "lng": 73.833078,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/State_Central_Library_Goa_%28now%2C_the_Krishnadas_Shama_Central_Library%29_at_Panjim%2C_Goa%2C_India_01.jpg/960px-State_Central_Library_Goa_%28now%2C_the_Krishnadas_Shama_Central_Library%29_at_Panjim%2C_Goa%2C_India_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Krishnadas_Shama_Goa_State_Central_Library"
      },
      {
        "id": "wiki-34164043",
        "name": "18th June Road",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "18th June Road is one of the busiest streets in Panaji, Goa, India.  It is located in the heart of the city, and is a major shopping destination for the tourist folks.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 15.496459,
        "lng": 73.823586,
        "image": "https://upload.wikimedia.org/wikipedia/commons/a/a1/18th_june_Road.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/18th_June_Road"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Srinagar Central",
      "lat": 34.0837,
      "lng": 74.7973
    },
    "localFoods": [
      {
        "name": "Kashmir (Srinagar) Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Srinagar’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "kashmir",
    "name": "Kashmir (Srinagar)",
    "city": "Srinagar",
    "state": "Jammu & Kashmir",
    "country": "India",
    "region": "South Asia",
    "category": "Mountains & Lakes",
    "coordinates": {
      "lat": 34.0837,
      "lng": 74.7973
    },
    "tagline": "Dal Lake Shikaras, Mughal Gardens & Alpine Meadows",
    "description": "Mirror-still Dal Lake houseboats, saffron fields, Chinar-shaded gardens, and snow-dusted Himalayan peaks.",
    "bestTimeToVisit": "April to October (Snow Dec–Feb)",
    "currency": "INR (₹)",
    "language": "Kashmiri, Urdu, Hindi, English",
    "heroImage": "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "kas-dal",
        "name": "Dal Lake Shikara & Floating Market",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography",
          "Relaxation",
          "Cultural experiences"
        ],
        "description": "Iconic cedarwood boat glide past lotus gardens and heritage houseboats.",
        "durationMinutes": 120,
        "openingHours": "06:00 AM – 08:00 PM",
        "lat": 34.1106,
        "lng": 74.8683,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Dal_Lake_Hazratbal_Srinagar.jpg/960px-Dal_Lake_Hazratbal_Srinagar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "kas-gulmarg",
        "name": "Gulmarg Gondola & Apharwat Peak",
        "category": "Adventure",
        "interests": [
          "Adventure",
          "Nature",
          "Photography"
        ],
        "description": "One of the world’s highest cable cars ascending into alpine snowfields.",
        "durationMinutes": 180,
        "openingHours": "09:00 AM – 04:30 PM",
        "lat": 34.0484,
        "lng": 74.3805,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Red_and_Yellow_Tulips.JPG/960px-Red_and_Yellow_Tulips.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "kas-mughal-gardens",
        "name": "Shalimar Bagh & Nishat Bagh Mughal Gardens",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Nature",
          "Photography"
        ],
        "description": "Terraced 17th-century Persian-style Chinar gardens facing Dal Lake.",
        "durationMinutes": 120,
        "openingHours": "09:00 AM – 07:00 PM",
        "lat": 34.1492,
        "lng": 74.8728,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Shalimar_Bagh_1.jpg/960px-Shalimar_Bagh_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "kas-pahalgam",
        "name": "Pahalgam Betaab Valley & Lidder River",
        "category": "Nature",
        "interests": [
          "Nature",
          "Relaxation",
          "Family activities"
        ],
        "description": "Pine-clad Himalayan valley framed by glacial streams and meadows.",
        "durationMinutes": 180,
        "openingHours": "07:00 AM – 06:00 PM",
        "lat": 34.0226,
        "lng": 75.3496,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/LiddarRiverJhelum.jpeg/960px-LiddarRiverJhelum.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-45415852",
        "name": "SMHS Hospital",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography"
        ],
        "description": "Shri Maharaja Hari Singh Hospital, commonly known as SMHS Hospital or Hadwun Hospital (also spelled Hedwun Hospital), is a multi-disciplinary government hospital located in the Karan Nagar area of Srinagar, in the Indian union territory of Jammu and Kashmir. It is one of the largest tertiary care hospitals in the Kashmir Valley and is affiliated with the Government Medical College, Srinagar (GMC Srinagar).",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 34.08616,
        "lng": 74.79731,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/SMHS_Srinagar.jpg/960px-SMHS_Srinagar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/SMHS_Hospital"
      },
      {
        "id": "wiki-41931192",
        "name": "Government Medical College, Srinagar",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The Government Medical College, Srinagar (also known as GMC Srinagar) is a government medical college and hospital located in Srinagar, Jammu and Kashmir, India. It was established in 1959.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 34.0852,
        "lng": 74.7997,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/GMC_Srinagar.jpg/960px-GMC_Srinagar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Government_Medical_College,_Srinagar"
      },
      {
        "id": "wiki-69934823",
        "name": "Raghunath Temple, Srinagar",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "Landmark in Srinagar.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 34.08568,
        "lng": 74.80545,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Beyond_the_Pir_Panjal%3B_life_among_the_mountains_and_valleys_of_Kashmir_%281912%29_%2814593894699%29.jpg/960px-Beyond_the_Pir_Panjal%3B_life_among_the_mountains_and_valleys_of_Kashmir_%281912%29_%2814593894699%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Raghunath_Temple,_Srinagar"
      },
      {
        "id": "wiki-57959480",
        "name": "Habba Kadal",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Habba Kadal (Urdu pronunciation: [ɦəbbɑː kəd̪əl] ; Kashmiri pronunciation: [habɨ kəd̪ɨl]) is a wooden bridge located in the old city of Srinagar, in Jammu and Kashmir, India that crosses the Jhelum river. It was first built in 1551 by Sultan Habib Shah of the Shah Miri Dynasty and is one of the seven original bridges that have existed in the city for a long time.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 34.08195833333334,
        "lng": 74.80602777777777,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Srinagar_Ghats.jpg/960px-Srinagar_Ghats.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Habba_Kadal"
      },
      {
        "id": "wiki-47343355",
        "name": "Pathar Mosque",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "The Pathar Mosque, known locally as Naev Masheed (Kashmiri: / ˈnəw ˌməʃiːd̪ /), is a Mughal era stone mosque located in the old city of Srinagar, in the union territory of Jammu and Kashmir, India. It is located on the left bank of the River Jhelum, just opposite the shrine of Khanqah-e-Mu'alla.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 34.091944444444444,
        "lng": 74.80583333333333,
        "image": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Pathar_Masjid_in_Srinagar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Pathar_Mosque"
      },
      {
        "id": "wiki-45397096",
        "name": "Khanqah-e-Mu'alla",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "The Khanqah-e-Mu'alla, (commonly spelled as Khanqah-e-Moula and also known as Shah-e-Hamadan Mosque), is a khanqah (Sufi lodge) and mosque, located in the Old City of Srinagar, in the Indian-administered union territory of Jammu and Kashmir. Situated on the right bank of the river Jhelum between the Fateh Kadal and Zaina Kadal bridges, it was built in 1395, and was commissioned by Sultan Sikandar in memory of Mir Sayyid Ali Hamadani.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 34.091248,
        "lng": 74.807771,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Mausoleum_of_Shah_e_Hamadan_01.JPG/960px-Mausoleum_of_Shah_e_Hamadan_01.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Khanqah-e-Mu%27alla"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Interlaken Central",
      "lat": 46.6863,
      "lng": 7.8632
    },
    "localFoods": [
      {
        "name": "Switzerland (Interlaken & Zermatt) Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Interlaken’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [
      {
        "name": "Victoria-Jungfrau Grand Hotel & Spa",
        "type": "Luxury Hotel",
        "area": "Interlaken Central",
        "priceRange": "Luxury (₹18,000+ / $220+ per night)",
        "lat": 46.6868,
        "lng": 7.8576,
        "website": "https://www.victoria-jungfrau.ch",
        "sourceLabel": "Official Hotel Website",
        "note": "Historic alpine grand hotel facing the Jungfrau massif."
      }
    ],
    "id": "switzerland",
    "name": "Switzerland (Interlaken & Zermatt)",
    "city": "Interlaken",
    "state": "Bernese Oberland",
    "country": "Switzerland",
    "region": "Europe",
    "category": "Alps & Scenic Rail",
    "coordinates": {
      "lat": 46.6863,
      "lng": 7.8632
    },
    "tagline": "Swiss Alps, Turquoise Lakes & Glacier Express Peaks",
    "description": "Snow-crowned Jungfrau ridges, Lauterbrunnen valley waterfalls, car-free Zermatt, and precision alpine railways.",
    "bestTimeToVisit": "June–September & December–March",
    "currency": "CHF",
    "language": "German, French, Italian, English",
    "heroImage": "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "swi-jungfraujoch",
        "name": "Jungfraujoch – Top of Europe",
        "category": "Adventure",
        "interests": [
          "Adventure",
          "Nature",
          "Photography"
        ],
        "description": "3,454m high-alpine glacier saddle reached by cogwheel railway.",
        "durationMinutes": 240,
        "openingHours": "08:00 AM – 04:30 PM",
        "lat": 46.5475,
        "lng": 7.9851,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Sphinx_et_Jungfrau_-_img_06980.jpg/960px-Sphinx_et_Jungfrau_-_img_06980.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "swi-lauterbrunnen",
        "name": "Lauterbrunnen Valley & Staubbach Falls",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography",
          "Relaxation"
        ],
        "description": "Glacial U-shaped valley famed for 72 towering cliffside waterfalls.",
        "durationMinutes": 120,
        "openingHours": "Open 24 hours",
        "lat": 46.5935,
        "lng": 7.9091,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/1_lauterbrunnen_valley_wengen_2022.jpg/960px-1_lauterbrunnen_valley_wengen_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "swi-gornergrat",
        "name": "Zermatt & Gornergrat Matterhorn Railway",
        "category": "Adventure",
        "interests": [
          "Adventure",
          "Photography",
          "Nature"
        ],
        "description": "Open-air cogwheel train facing the iconic Matterhorn pyramid peak.",
        "durationMinutes": 180,
        "openingHours": "07:00 AM – 07:00 PM",
        "lat": 45.9835,
        "lng": 7.7851,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Treno_Gottardo_unterhalb_Biaschina_bei_Giornico.jpg/960px-Treno_Gottardo_unterhalb_Biaschina_bei_Giornico.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "swi-brienz",
        "name": "Lake Brienz Cruise & Harder Kulm",
        "category": "Relaxation",
        "interests": [
          "Relaxation",
          "Family activities",
          "Photography"
        ],
        "description": "Turquoise alpine lake steamer and funicular panorama above Interlaken.",
        "durationMinutes": 120,
        "openingHours": "09:00 AM – 06:00 PM",
        "lat": 46.6976,
        "lng": 7.8519,
        "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80"
      },
      {
        "id": "wiki-34674084",
        "name": "Interlaken Monastery",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "Landmark in Interlaken.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 46.686949,
        "lng": 7.8638,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/2011-07-21-Interlaken_%28Foto_Dietrich_Michael_Weidmann%29_047.JPG/960px-2011-07-21-Interlaken_%28Foto_Dietrich_Michael_Weidmann%29_047.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Interlaken_Monastery"
      },
      {
        "id": "wiki-998437",
        "name": "Interlaken District",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography"
        ],
        "description": "Interlaken is a district of the canton of Bern.\nFrom 1 January 2010, the district lost its administrative power while being replaced by the Interlaken-Oberhasli, whose administrative centre is Interlaken.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 46.6833,
        "lng": 7.86667,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Karte_Bezirk_Interlaken_2007.png/960px-Karte_Bezirk_Interlaken_2007.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Interlaken_District"
      },
      {
        "id": "wiki-665741",
        "name": "Bödeli",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography"
        ],
        "description": "Bödeli (lit.: the Swiss German diminutive term for ground) is the tongue of land  between Lake Thun and Lake Brienz in the Bernese Oberland of Switzerland. Lake Thun and Lake Brienz were not yet separate after the last ice age.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 46.684,
        "lng": 7.854,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/WasserwehrInterlaken.jpg/960px-WasserwehrInterlaken.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/B%C3%B6deli"
      },
      {
        "id": "wiki-37927065",
        "name": "Interlaken ship canal",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography"
        ],
        "description": "Landmark in Interlaken.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 46.6827,
        "lng": 7.8506,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Verts-bleus.jpg/960px-Verts-bleus.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Interlaken_ship_canal"
      },
      {
        "id": "wiki-5369166",
        "name": "Unterseen",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography"
        ],
        "description": "Unterseen (Swiss Standard German pronunciation: [ˈʊntərˌzeːən]) is a historic town and a municipality in the Interlaken-Oberhasli administrative district in the canton of Bern in Switzerland.\nUnterseen is a German calque of the latin name Interlaken (meaning \"between the lakes\"), and is located on the flat area on the eastern shore of Lake Thun between the two creek Lombach below the Chienberg to the north and the Aare to the south, which both flow into Lake Thun.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 46.68333333333333,
        "lng": 7.85,
        "image": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Unterseen.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Unterseen"
      },
      {
        "id": "wiki-576017",
        "name": "Harderbahn",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography"
        ],
        "description": "The Harderbahn (HB) is one of two funiculars that operate from the town of Interlaken. The Harderbahn leads to the western end of the Harder in the north of Interlaken across the river Aare, in Switzerland.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 46.6959,
        "lng": 7.8624,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Standseilbahn_Harder_Kulm.JPG/960px-Standseilbahn_Harder_Kulm.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Harderbahn"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Paris Central",
      "lat": 48.8566,
      "lng": 2.3522
    },
    "localFoods": [
      {
        "name": "Paris Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Paris’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "paris",
    "name": "Paris",
    "city": "Paris",
    "state": "Île-de-France",
    "country": "France",
    "region": "Europe",
    "category": "Art & Gastronomy",
    "coordinates": {
      "lat": 48.8566,
      "lng": 2.3522
    },
    "tagline": "Eiffel Tower, Seine Boulevards & World Museums",
    "description": "Haussmann architecture, sunlit Seine bookstalls, world-class art collections, and intimate bistro terraces.",
    "bestTimeToVisit": "April–June & September–October",
    "currency": "EUR (€)",
    "language": "French",
    "heroImage": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "par-eiffel",
        "name": "Eiffel Tower & Champ de Mars",
        "category": "Photography",
        "interests": [
          "Photography",
          "Family activities",
          "Relaxation"
        ],
        "description": "Paris’s wrought-iron emblem overlooking the Seine and Trocadéro gardens.",
        "durationMinutes": 120,
        "openingHours": "09:30 AM – 11:00 PM",
        "lat": 48.8584,
        "lng": 2.2945,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg/960px-Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "par-louvre",
        "name": "Louvre Museum & Tuileries",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Cultural experiences"
        ],
        "description": "Iconic glass pyramid and vast royal palace housing timeless masterworks.",
        "durationMinutes": 180,
        "openingHours": "09:00 AM – 06:00 PM (Closed Tuesdays)",
        "lat": 48.8606,
        "lng": 2.3376,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Louvre_Museum_Wikimedia_Commons.jpg/960px-Louvre_Museum_Wikimedia_Commons.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "par-orsay",
        "name": "Musée d’Orsay & Saint-Germain-des-Prés",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Food",
          "Historical places"
        ],
        "description": "Beaux-Arts railway station Impressionist museum and Left Bank cafés.",
        "durationMinutes": 120,
        "openingHours": "09:30 AM – 06:00 PM (Closed Mondays)",
        "lat": 48.86,
        "lng": 2.3266,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Mus%C3%A9e_d%27Orsay%2C_North-West_view%2C_Paris_7e_140402.jpg/960px-Mus%C3%A9e_d%27Orsay%2C_North-West_view%2C_Paris_7e_140402.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "par-montmartre",
        "name": "Montmartre & Sacré-Cœur Basilica",
        "category": "Photography",
        "interests": [
          "Photography",
          "Religious places",
          "Shopping"
        ],
        "description": "Hilltop artists’ quarter crowned by the white-domed basilica.",
        "durationMinutes": 120,
        "openingHours": "06:30 AM – 10:30 PM",
        "lat": 48.8867,
        "lng": 2.3431,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/View_from_Notre-Dame_de_Paris%2C_24_June_2014_004.jpg/960px-View_from_Notre-Dame_de_Paris%2C_24_June_2014_004.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-3374926",
        "name": "International Federation of Film Archives",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "The International Federation of Film Archives (French: Fédération internationale des archives du film, FIAF) is a film preservation organization founded in Paris in 1938 by the Cinémathèque Française, the Reichsfilmarchiv in Berlin, the British Film Institute and the Museum of Modern Art in New York City. As of March 2026, it consists of 186 member institutions in 80 countries.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 48.856614,
        "lng": 2.352222,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/FIAF_logo.svg/960px-FIAF_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/International_Federation_of_Film_Archives"
      },
      {
        "id": "wiki-74055454",
        "name": "2024 Summer Olympics opening ceremony",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Paris.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 48.85666666666667,
        "lng": 2.352222222222222,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/U_S_Olympic_Team_participates_in_2024_Opening_Ceremonies_in_Paris_%288554785%29.jpg/960px-U_S_Olympic_Team_participates_in_2024_Opening_Ceremonies_in_Paris_%288554785%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/2024_Summer_Olympics_opening_ceremony"
      },
      {
        "id": "wiki-66088132",
        "name": "Semaine sanglante",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Paris.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 48.8567,
        "lng": 2.3522,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Commune_de_Paris_25_mai_combat_%C3%A0_Saint-Antoine.jpg/960px-Commune_de_Paris_25_mai_combat_%C3%A0_Saint-Antoine.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Semaine_sanglante"
      },
      {
        "id": "wiki-59134",
        "name": "Paris Commune",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The Paris Commune (French: Commune de Paris, pronounced [kɔ.myn də pa.ʁi]) was a French revolutionary government that seized power in Paris on 18 March 1871 and controlled parts of the city until 28 May 1871. During the Franco-Prussian War of 1870–1871, the French National Guard had defended Paris, and working class radicalism grew among its soldiers.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 48.8567,
        "lng": 2.3522,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Barricade18March1871_%28cropped%29.jpg/960px-Barricade18March1871_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Paris_Commune"
      },
      {
        "id": "wiki-3359633",
        "name": "Timeline of Paris",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The following is a timeline of the history of the city of Paris, France.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 48.85666666666667,
        "lng": 2.3519444444444444,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Carte_de_France_divis%C3%A9e_suivant_les_quatre_d%C3%A9partements_de_Messieurs_les_secretaires_d%27Etat_-_par_Philippe_Buache_-_btv1b8593230j.jpg/960px-Carte_de_France_divis%C3%A9e_suivant_les_quatre_d%C3%A9partements_de_Messieurs_les_secretaires_d%27Etat_-_par_Philippe_Buache_-_btv1b8593230j.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Timeline_of_Paris"
      },
      {
        "id": "wiki-216066",
        "name": "Second French Empire",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The Second French Empire, officially the French Empire, was the government of France from 1852 to 1870. It was established on 2 December 1852 by Louis-Napoléon Bonaparte, President of France under the French Second Republic, who proclaimed himself Emperor of the French as Napoleon III. The period was one of significant achievements in infrastructure and economy, while France reasserted itself as a dominant power in Europe.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 48.85638888888889,
        "lng": 2.352222222222222,
        "image": "https://thumb.wikimedia.org/wikipedia/en/thumb/c/c3/Flag_of_France.svg/960px-Flag_of_France.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Second_French_Empire"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Tokyo Central",
      "lat": 35.6762,
      "lng": 139.6503
    },
    "localFoods": [
      {
        "name": "Tokyo & Mt. Fuji Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Tokyo’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "tokyo",
    "name": "Tokyo & Mt. Fuji",
    "city": "Tokyo",
    "state": "Kanto",
    "country": "Japan",
    "region": "East Asia",
    "category": "Metropolis & Peaks",
    "coordinates": {
      "lat": 35.6762,
      "lng": 139.6503
    },
    "tagline": "Mount Fuji Horizons, Shinto Shrines & Culinary Alleys",
    "description": "Neon-lit Shibuya crossings, tranquil Meiji forest shrines, Tsukiji street eats, and day views of Mount Fuji.",
    "bestTimeToVisit": "March–May & October–November",
    "currency": "JPY (¥)",
    "language": "Japanese",
    "heroImage": "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "tok-fuji",
        "name": "Mount Fuji & Lake Kawaguchiko",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography",
          "Adventure"
        ],
        "description": "Japan’s iconic volcanic peak reflected across the Fuji Five Lakes.",
        "durationMinutes": 240,
        "openingHours": "Open 24 hours",
        "lat": 35.5162,
        "lng": 138.7518,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg/960px-View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "tok-sensoji",
        "name": "Senso-ji Temple, Asakusa",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Cultural experiences",
          "Shopping"
        ],
        "description": "Tokyo’s oldest Buddhist temple approached via Nakamise craft street.",
        "durationMinutes": 90,
        "openingHours": "06:00 AM – 05:00 PM",
        "lat": 35.7148,
        "lng": 139.7967,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Day2-2_%2840909714314%29.jpg/960px-Day2-2_%2840909714314%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "tok-meiji",
        "name": "Meiji Jingu Shrine & Shibuya Crossing",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography",
          "Shopping"
        ],
        "description": "Forested Shinto sanctuary steps away from Shibuya’s iconic scramble.",
        "durationMinutes": 120,
        "openingHours": "Sunrise to Sunset",
        "lat": 35.6764,
        "lng": 139.6993,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Meiji_Jingu_2023-3.jpg/960px-Meiji_Jingu_2023-3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "tok-tsukiji",
        "name": "Tsukiji Outer Market & Ginza",
        "category": "Food",
        "interests": [
          "Food",
          "Shopping",
          "Cultural experiences"
        ],
        "description": "Bustling culinary lanes for fresh sushi, tamagoyaki, and matcha.",
        "durationMinutes": 105,
        "openingHours": "06:00 AM – 02:00 PM",
        "lat": 35.6655,
        "lng": 139.7707,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/2018_Tsukiji_fish_market.jpg/960px-2018_Tsukiji_fish_market.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-18168698",
        "name": "Takachiho University",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Takachiho University (高千穂大学, Takachiho daigaku) is a private university in Suginami, Tokyo, Japan, established in 1950. The predecessor of the school was founded in 1903.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 35.68038611111111,
        "lng": 139.64337777777777,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Takachiho_daigaku.jpg/960px-Takachiho_daigaku.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Takachiho_University"
      },
      {
        "id": "wiki-28794657",
        "name": "Central School for the Deaf",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Tokyo.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 35.669888888888885,
        "lng": 139.64097222222222,
        "image": "https://upload.wikimedia.org/wikipedia/commons/2/24/Tokyoschooloftheblindanddeaf-1900.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Central_School_for_the_Deaf"
      },
      {
        "id": "wiki-43627944",
        "name": "Ōmiya Hachimangū (Tokyo)",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Tokyo.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 35.6824,
        "lng": 139.6397,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/%E5%A4%A7%E5%AE%AE%E5%85%AB%E5%B9%A1%E5%AE%AE_Omiya_Hachiman_shrine_-_panoramio.jpg/960px-%E5%A4%A7%E5%AE%AE%E5%85%AB%E5%B9%A1%E5%AE%AE_Omiya_Hachiman_shrine_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/%C5%8Cmiya_Hachimang%C5%AB_(Tokyo)"
      },
      {
        "id": "wiki-8491544",
        "name": "Sasazuka",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Sasazuka (笹塚) is a district of Shibuya, Tokyo, Japan.\nAs of October 2020, the population of this district is 16,763.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 35.675,
        "lng": 139.66666666666666,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/%E7%AC%B9%E5%A1%9A-18.JPG/960px-%E7%AC%B9%E5%A1%9A-18.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Sasazuka"
      },
      {
        "id": "wiki-65756806",
        "name": "Minamidai",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Tokyo.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 35.683055555555555,
        "lng": 139.66722222222222,
        "image": "https://upload.wikimedia.org/wikipedia/commons/d/d1/The_Secondary_School_of_the_faculty_of_Education%2C_the_University_of_Tokyo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Minamidai"
      },
      {
        "id": "wiki-80835569",
        "name": "Zenpukuji River",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Tokyo.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 35.688,
        "lng": 139.66343,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Zenpakuji-river-sept26-2015.jpg/960px-Zenpakuji-river-sept26-2015.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Zenpukuji_River"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Kyoto Central",
      "lat": 35.0116,
      "lng": 135.7681
    },
    "localFoods": [
      {
        "name": "Kyoto Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Kyoto’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "kyoto",
    "name": "Kyoto",
    "city": "Kyoto",
    "state": "Kyoto Prefecture",
    "country": "Japan",
    "region": "East Asia",
    "category": "Temples & Craft",
    "coordinates": {
      "lat": 35.0116,
      "lng": 135.7681
    },
    "tagline": "Moss Gardens, Vermilion Torii Gates & Machiya Tea Houses",
    "description": "Japan’s cultural capital blends thousand-year-old Zen temples, bamboo groves, and refined kaiseki dining.",
    "bestTimeToVisit": "March–May & October–November",
    "currency": "JPY (¥)",
    "language": "Japanese",
    "heroImage": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "kyo-fushimi",
        "name": "Fushimi Inari Taisha",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography",
          "Nature"
        ],
        "description": "Mountain-side Shinto shrine famed for thousands of vermilion torii gates.",
        "durationMinutes": 120,
        "openingHours": "Open 24 hours",
        "lat": 34.9671,
        "lng": 135.7727,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Torii_path_with_lantern_at_Fushimi_Inari_Taisha_Shrine%2C_Kyoto%2C_Japan.jpg/960px-Torii_path_with_lantern_at_Fushimi_Inari_Taisha_Shrine%2C_Kyoto%2C_Japan.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "kyo-arashiyama",
        "name": "Arashiyama Bamboo Grove",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography",
          "Relaxation"
        ],
        "description": "Soaring green bamboo pathway beside Tenryu-ji Temple.",
        "durationMinutes": 105,
        "openingHours": "Open 24 hours",
        "lat": 35.0168,
        "lng": 135.6713,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Arashiyama%2C_Part_II_-_Arashiyama7534.jpg/960px-Arashiyama%2C_Part_II_-_Arashiyama7534.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "kyo-kiyomizu",
        "name": "Kiyomizu-dera & Gion Geisha District",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Cultural experiences",
          "Shopping"
        ],
        "description": "Wooden hillside temple stage and lantern-lit wooden machiya lanes.",
        "durationMinutes": 150,
        "openingHours": "06:00 AM – 06:00 PM",
        "lat": 34.9949,
        "lng": 135.785,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg/960px-Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "kyo-kinkakuji",
        "name": "Kinkaku-ji (Golden Pavilion) & Nishiki Market",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Food",
          "Photography"
        ],
        "description": "Gold-leaf Zen pavilion and five-block covered Kyoto food arcade.",
        "durationMinutes": 150,
        "openingHours": "09:00 AM – 05:00 PM",
        "lat": 35.0394,
        "lng": 135.7292,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Golden_Pavilion_Kinkaku-ji_water_mirror_2024.jpg/960px-Golden_Pavilion_Kinkaku-ji_water_mirror_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-189381",
        "name": "Hōgen rebellion",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The Hōgen rebellion (保元の乱, Hōgen no ran; July 28 – August 16, 1156) was a short civil war fought in order to resolve a dispute about Japanese Imperial succession.   The dispute was also about the degree of control exercised by the Fujiwara clan who had become hereditary Imperial regents during the Heian period.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 35.0117,
        "lng": 135.768,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/H%C5%8Dgen_no_ran.jpg/960px-H%C5%8Dgen_no_ran.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/H%C5%8Dgen_rebellion"
      },
      {
        "id": "wiki-2665916",
        "name": "Kyoto Shiyakusho-mae Station",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Kyoto Shiyakusho-mae Station (京都市役所前駅 Kyōto shiyakusho-mae eki) is a stop on the Tōzai Line of Kyoto Municipal Subway in Kyoto, Japan. It is in Nakagyō-ku.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 35.01111111111111,
        "lng": 135.7688888888889,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Kyoto-subway-T12-Kyoto-shiyakusho-mae-station-entrance-2-20111214-114808.jpg/960px-Kyoto-subway-T12-Kyoto-shiyakusho-mae-station-entrance-2-20111214-114808.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Kyoto_Shiyakusho-mae_Station"
      },
      {
        "id": "wiki-78584227",
        "name": "Kyoto City Fire Department",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Kyoto.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 35.01241666666667,
        "lng": 135.76836111111112,
        "image": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Kyoto_City_Fire_Department_logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Kyoto_City_Fire_Department"
      },
      {
        "id": "wiki-1255543",
        "name": "Honnō-ji",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "Honnō-ji (本能寺) is a temple of the Nichiren branch of Buddhism located in Kyoto, Japan.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 35.010294,
        "lng": 135.768281,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Honnoji5965.JPG/960px-Honnoji5965.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Honn%C5%8D-ji"
      },
      {
        "id": "wiki-15611060",
        "name": "Diocese of Kyoto (Catholic)",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "The Diocese of Kyoto (Latin: Dioecesis Kyotensis, Japanese: カトリック京都教区) is a diocese of the Latin Church of the Catholic Church located in the city of Kyoto in the ecclesiastical province of Roman Catholic Archdiocese of Osaka in Japan.\nOn June 17, 1937, Apostolic Prefecture of Kyoto was established from the territory of the Diocese of Osaka.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 35.00972222222222,
        "lng": 135.76916666666668,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Kyoto_catholic_cathedral.jpg/960px-Kyoto_catholic_cathedral.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Diocese_of_Kyoto_(Catholic)"
      },
      {
        "id": "wiki-50921429",
        "name": "St. Francis Xavier Cathedral, Kyoto",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "The Cathedral of St. Francis Xavier  (Japanese: 聖フランシスコ・デ・ザビエル司教座聖堂), also called Kawaramachi Church, is a parish of the Roman Rite of the Catholic Church in the city of Kyoto, and cathedral of the Roman Catholic Diocese of Kyoto in Japan.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 35.0097,
        "lng": 135.7694,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Kyoto_catholic_cathedral.jpg/960px-Kyoto_catholic_cathedral.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/St._Francis_Xavier_Cathedral,_Kyoto"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Fira Central",
      "lat": 36.3932,
      "lng": 25.4615
    },
    "localFoods": [
      {
        "name": "Santorini Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Fira’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "santorini",
    "name": "Santorini",
    "city": "Fira",
    "state": "South Aegean",
    "country": "Greece",
    "region": "Europe",
    "category": "Islands & Sunsets",
    "coordinates": {
      "lat": 36.3932,
      "lng": 25.4615
    },
    "tagline": "Whitewashed Caldera Cliffs, Blue Domes & Aegean Vineyards",
    "description": "Volcanic cliffs plunging into deep sapphire waters, cliffside footpaths, and volcanic-soil Assyrtiko wines.",
    "bestTimeToVisit": "May–June & September–October",
    "currency": "EUR (€)",
    "language": "Greek, English",
    "heroImage": "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "san-oia",
        "name": "Oia Cliffside & Blue Domes",
        "category": "Photography",
        "interests": [
          "Photography",
          "Relaxation",
          "Shopping"
        ],
        "description": "Iconic marble-paved village perched above the northern caldera rim.",
        "durationMinutes": 120,
        "openingHours": "Open 24 hours",
        "lat": 36.4618,
        "lng": 25.3753,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/2011_Dimos_Thiras.png/960px-2011_Dimos_Thiras.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "san-fira-trail",
        "name": "Fira to Imerovigli Caldera Trail & Skaros Rock",
        "category": "Adventure",
        "interests": [
          "Adventure",
          "Nature",
          "Photography"
        ],
        "description": "Panoramic volcanic cliff footpath linking whitewashed chapels.",
        "durationMinutes": 120,
        "openingHours": "Open 24 hours",
        "lat": 36.425,
        "lng": 25.427,
        "image": "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80"
      },
      {
        "id": "san-akrotiri",
        "name": "Akrotiri Archaeological Site & Red Beach",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Beaches",
          "Family activities"
        ],
        "description": "Preserved Bronze Age Minoan town and crimson volcanic cliffs.",
        "durationMinutes": 150,
        "openingHours": "08:00 AM – 08:00 PM",
        "lat": 36.3517,
        "lng": 25.4034,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Santorini_Fira3_tango7174.jpg/960px-Santorini_Fira3_tango7174.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-31538932",
        "name": "Santorini caldera",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Photography"
        ],
        "description": "The Santorini caldera is a large, mostly submerged volcanic caldera located in the southern Aegean Sea, 120 kilometers north of Crete in Greece. Visible above water is the circular Santorini island group, consisting of the main island of Santorini (known as Thera in antiquity), Therasia and Aspronisi at the periphery, and the Kameni islands at the center.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 36.39555555555555,
        "lng": 25.459166666666665,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Santorini_Caldera_ASTER.jpg/960px-Santorini_Caldera_ASTER.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Santorini_caldera"
      },
      {
        "id": "wiki-50407958",
        "name": "Episkopi Gonias",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Photography"
        ],
        "description": "Episkopi Gonias (Greek: Επισκοπή Γωνιάς) also Mesa Gonia (Greek: Μέσα Γωνιά) is a village and a community on the island of Santorini in Greece, located 6 km southeast of the capital Fira.\nThe village is built on the foothills of Profitis Ilias mountain and had 187 inhabitants according to the 2021 census.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 36.385,
        "lng": 25.459722222222222,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Episkopi_Gonias.jpg/960px-Episkopi_Gonias.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Episkopi_Gonias"
      },
      {
        "id": "wiki-21451969",
        "name": "Pyrgos Kallistis",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Photography"
        ],
        "description": "Pyrgos Kallistis (Greek: Πύργος Καλλίστης, lit. 'Beauty Tower') or simply Pyrgos (Greek: Πύργος, lit. 'Tower') is a village on the Aegean island of Santorini, Greece, in the Cyclades archipelago with a population of 1,078 according to the 2021 census. Pyrgos is part of the Municipality of Thira and is situated approximately 7 km away from the island's capital Fira.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 36.38305555555556,
        "lng": 25.449444444444445,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Pyrgos-Santorini.jpg/960px-Pyrgos-Santorini.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Pyrgos_Kallistis"
      },
      {
        "id": "wiki-9305336",
        "name": "Santorini International Airport",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Santorini International Airport (Greek: Διεθνής Αερολιμένας Σαντορίνης) (IATA: JTR, ICAO: LGSR) is an airport in Santorini, Greece, located north of the village of Kamari. The airport serves as both a military and a civil airport.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 36.40083333333333,
        "lng": 25.47833333333333,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Santorini_Airport_Building.jpg/960px-Santorini_Airport_Building.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Santorini_International_Airport"
      },
      {
        "id": "wiki-42504414",
        "name": "Panagia Episkopi",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "The Panagia Episkopi (Greek: Παναγία Επισκοπή) is a middle-Byzantine Greek Orthodox  former cathedral, now church, on the island of Santorini (Thira), in the Cyclades region of Greece. It is also called Panagia tis Episkopis (Παναγία της Επισκοπής) or Church of Episkopi Thiras (Ναός Επισκοπής Θήρας).",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 36.3775,
        "lng": 25.464166666666667,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Episkopi_Gonias_%282798407068%29.jpg/960px-Episkopi_Gonias_%282798407068%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Panagia_Episkopi"
      },
      {
        "id": "wiki-21451821",
        "name": "Kamari",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Photography"
        ],
        "description": "Kamari (Greek: Καμάρι) is a coastal village on the southeastern part of the Aegean island of Santorini, Greece, in the Cyclades archipelago with a population of 1,065 according to the 2021 census. It is part of the\nMunicipality of Thira and is situated approximately 8 km away from the island's capital Fira.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 36.376775,
        "lng": 25.481827777777777,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Santorini_kamari.jpg/960px-Santorini_kamari.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Kamari"
      },
      {
        "id": "wiki-10477812",
        "name": "Sea Diamond",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Sea Diamond was a cruise ship operated by Louis Hellenic Cruise Lines. She was built in 1984 by Valmet, Finland for Birka Line as Birka Princess.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 36.39472222222222,
        "lng": 25.430833333333336,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/The_Sky_Wonder_docked_next_to_the_Sea_Diamond_at_Rhodes%2C_Greece.jpg/960px-The_Sky_Wonder_docked_next_to_the_Sea_Diamond_at_Rhodes%2C_Greece.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Sea_Diamond"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Rome Central",
      "lat": 41.9028,
      "lng": 12.4964
    },
    "localFoods": [
      {
        "name": "Rome Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Rome’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "rome",
    "name": "Rome",
    "city": "Rome",
    "state": "Lazio",
    "country": "Italy",
    "region": "Europe",
    "category": "Ancient History & Food",
    "coordinates": {
      "lat": 41.9028,
      "lng": 12.4964
    },
    "tagline": "Colosseum, Trastevere Trattorias & Renaissance Piazzas",
    "description": "An open-air museum of Roman amphitheatres, Baroque fountains, Vatican treasures, and espresso bars.",
    "bestTimeToVisit": "April–June & September–October",
    "currency": "EUR (€)",
    "language": "Italian, English",
    "heroImage": "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "rom-colosseum",
        "name": "Colosseum & Roman Forum",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Cultural experiences"
        ],
        "description": "Monumental Flavian amphitheatre at the heart of ancient Rome.",
        "durationMinutes": 150,
        "openingHours": "08:30 AM – 07:00 PM",
        "lat": 41.8902,
        "lng": 12.4922,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/960px-Colosseo_2020.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "rom-trevi",
        "name": "Trevi Fountain & Pantheon",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Food"
        ],
        "description": "Baroque marble fountain and 2nd-century oculus dome.",
        "durationMinutes": 90,
        "openingHours": "Open 24 hours",
        "lat": 41.9009,
        "lng": 12.4833,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Trevi_Fountain_-_Roma.jpg/960px-Trevi_Fountain_-_Roma.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "rom-vatican",
        "name": "Vatican Museums & St. Peter’s Basilica",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Cultural experiences",
          "Historical places"
        ],
        "description": "Sistine Chapel frescoes and Michelangelo’s Renaissance basilica dome.",
        "durationMinutes": 180,
        "openingHours": "08:00 AM – 06:00 PM",
        "lat": 41.9022,
        "lng": 12.4539,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Flag_of_Vatican_City_%282023%E2%80%93present%29.svg/960px-Flag_of_Vatican_City_%282023%E2%80%93present%29.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "rom-trastevere",
        "name": "Trastevere Piazza & Piazza Navona",
        "category": "Food",
        "interests": [
          "Food",
          "Relaxation",
          "Shopping"
        ],
        "description": "Ivy-draped cobblestone alleys with classic cacio e pepe trattorias.",
        "durationMinutes": 120,
        "openingHours": "Open 24 hours",
        "lat": 41.8895,
        "lng": 12.4706,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Santa_Maria_in_Trastevere_fountain.jpg/960px-Santa_Maria_in_Trastevere_fountain.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-15294495",
        "name": "Piazza della Repubblica, Rome",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Piazza della Repubblica is a circular piazza in Rome, at the summit of the Viminal Hill, next to the Termini station.  On it is to be found Santa Maria degli Angeli e dei Martiri.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 41.902499999999996,
        "lng": 12.496388888888887,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Piazza_de_la_Republica_-_Roma_-_panoramio.jpg/960px-Piazza_de_la_Republica_-_Roma_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Piazza_della_Repubblica,_Rome"
      },
      {
        "id": "wiki-1389315",
        "name": "Santa Maria degli Angeli e dei Martiri",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "The Basilica of St. Mary of the Angels and of the Martyrs (Latin: Beatissimae Virginis et omnium Angelorum et Martyrum, Italian: Santa Maria degli Angeli e dei Martiri) is a Catholic titular minor basilica and former Carthusian conventual church in Rome constructed in the ruined frigidarium and tepidarium of the Roman Baths of Diocletian in the Piazza della Repubblica.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 41.903055555555554,
        "lng": 12.496944444444443,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Santa_Maria_degli_Angeli_%28Rome%29_-_Facade.jpg/960px-Santa_Maria_degli_Angeli_%28Rome%29_-_Facade.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Santa_Maria_degli_Angeli_e_dei_Martiri"
      },
      {
        "id": "wiki-10625149",
        "name": "Repubblica – Teatro dell'Opera (Rome Metro)",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Repubblica–Teatro dell'Opera is an underground station on Line A of the Rome Metro. The station was inaugurated in 1980 and takes its name from the Piazza della Repubblica underneath which it lies.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 41.902499999999996,
        "lng": 12.495555555555555,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Repubblica_Metro_A_Station_in_2021.01.jpg/960px-Repubblica_Metro_A_Station_in_2021.01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Repubblica_%E2%80%93_Teatro_dell%27Opera_(Rome_Metro)"
      },
      {
        "id": "wiki-951133",
        "name": "Baths of Diocletian",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The Baths of Diocletian (Latin: Thermae Diocletiani, Italian: Terme di Diocleziano) were public baths in ancient Rome. Named after emperor Diocletian and built from AD 298 to 306, they were the largest of the imperial baths.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 41.903,
        "lng": 12.498,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Baths_of_Diocletian-Antmoose1.jpg/960px-Baths_of_Diocletian-Antmoose1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Baths_of_Diocletian"
      },
      {
        "id": "wiki-3116215",
        "name": "San Bernardo alle Terme",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "San Bernardo alle Terme is a Baroque style, Catholic abbatial church located on Via Torino 94 in the rione Castro Pretorio of Rome, Italy. It is administered by the Cistercians.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 41.9036,
        "lng": 12.4944,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/San_Bernardo_alle_Terme_%28Rome%29_-_Front.jpg/960px-San_Bernardo_alle_Terme_%28Rome%29_-_Front.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/San_Bernardo_alle_Terme"
      },
      {
        "id": "wiki-1974508",
        "name": "Brioni (brand)",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Brioni is an Italian menswear luxury fashion house based in Rome and specialised in sartorial ready-to-wear, leather goods, shoes, eyewear and fragrance, and provides a tailor-made service.\nBrioni was founded in Rome in 1945.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 41.9040134,
        "lng": 12.4943797,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Brioni_logo.svg/960px-Brioni_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Brioni_(brand)"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "London Central",
      "lat": 51.5072,
      "lng": -0.1276
    },
    "localFoods": [
      {
        "name": "London Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through London’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "london",
    "name": "London",
    "city": "London",
    "state": "England",
    "country": "United Kingdom",
    "region": "Europe",
    "category": "Culture & Landmarks",
    "coordinates": {
      "lat": 51.5072,
      "lng": -0.1276
    },
    "tagline": "Thames Bridges, Royal Parks, West End & Borough Market",
    "description": "Centuries of royal history paired with world-free museums, leafy Hyde Park, and global street food.",
    "bestTimeToVisit": "May to September",
    "currency": "GBP (£)",
    "language": "English",
    "heroImage": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "lon-tower",
        "name": "Tower Bridge & Tower of London",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Family activities"
        ],
        "description": "Iconic Victorian bascule bridge beside the riverside royal fortress.",
        "durationMinutes": 150,
        "openingHours": "09:00 AM – 05:30 PM",
        "lat": 51.5055,
        "lng": -0.0754,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Tower_Bridge_at_Dawn.jpg/960px-Tower_Bridge_at_Dawn.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "lon-british-museum",
        "name": "British Museum & Covent Garden",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Historical places",
          "Shopping"
        ],
        "description": "World human-history collection and vibrant West End piazza.",
        "durationMinutes": 150,
        "openingHours": "10:00 AM – 05:00 PM",
        "lat": 51.5194,
        "lng": -0.127,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/British_Museum_from_NE_2.JPG/960px-British_Museum_from_NE_2.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "lon-westminster",
        "name": "Big Ben, Westminster Abbey & Buckingham Palace",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Family activities"
        ],
        "description": "Royal ceremonial landmarks linked by St. James’s Park.",
        "durationMinutes": 120,
        "openingHours": "09:30 AM – 04:30 PM",
        "lat": 51.5007,
        "lng": -0.1246,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Trafalgar_Square%2C_London_-_geograph.org.uk_-_6357014.jpg/960px-Trafalgar_Square%2C_London_-_geograph.org.uk_-_6357014.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "lon-borough",
        "name": "Borough Market & South Bank Walk",
        "category": "Food",
        "interests": [
          "Food",
          "Relaxation",
          "Shopping"
        ],
        "description": "Historic London food market and riverside Tate Modern promenade.",
        "durationMinutes": 120,
        "openingHours": "10:00 AM – 05:00 PM",
        "lat": 51.5055,
        "lng": -0.091,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/London_2018_March_IMG_0663.jpg/960px-London_2018_March_IMG_0663.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-33109245",
        "name": "Equestrian statue of Charles I, Charing Cross",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The equestrian statue of Charles I at Charing Cross, London, England, is a work by the French sculptor Hubert Le Sueur, probably cast in 1633 during Charles’ lifetime. It is the oldest bronze statue in London and is considered the central point of the city.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 51.50734,
        "lng": -0.12768,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Equestrian_statue_of_Charles_I%2C_Charing_Cross%2C_2026.jpg/960px-Equestrian_statue_of_Charles_I%2C_Charing_Cross%2C_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Equestrian_statue_of_Charles_I,_Charing_Cross"
      },
      {
        "id": "wiki-20915928",
        "name": "Farmers Club",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The Farmers Club is a private members' club that was founded in 1842. It is located at 3 Whitehall Court in the Whitehall district of London, England.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 51.507083333333334,
        "lng": -0.12719444444444444,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Farmers_Club.JPG/960px-Farmers_Club.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Farmers_Club"
      },
      {
        "id": "wiki-4347521",
        "name": "Greater London Built-up Area",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The Greater London Built-up Area, or Greater London Urban Area, is a conurbation in south-east England that constitutes the continuous urban sprawl of London, and includes surrounding adjacent urban towns as defined by the Office for National Statistics. It is the largest urban area in the United Kingdom with a population of 9,787,426 in 2011.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 51.5075,
        "lng": -0.1275,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/GreaterLondonBUA2011.png/960px-GreaterLondonBUA2011.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Greater_London_Built-up_Area"
      },
      {
        "id": "wiki-424305",
        "name": "Central London",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Central London is the innermost part of London, in England, spanning the City of London and several boroughs. Over time, a number of definitions have been used to define the scope of Central London for statistics, urban planning and local government.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 51.5075,
        "lng": -0.1275,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Open_street_map_central_london.svg/960px-Open_street_map_central_london.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Central_London"
      },
      {
        "id": "wiki-10596520",
        "name": "Drummonds Bank",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Messrs. Drummond, Bankers is a formerly independent private bank in the United Kingdom that is now part of NatWest Group.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 51.5069,
        "lng": -0.1278,
        "image": "https://upload.wikimedia.org/wikipedia/commons/e/e1/49-50_Trafalgar_Square_%28geograph_5371754%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Drummonds_Bank"
      },
      {
        "id": "wiki-84221192",
        "name": "Parliament Street from Trafalgar Square",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "Landmark in London.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 51.507503,
        "lng": -0.128014,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/View_of_Whitehall_from_Trafalgar_Square_which_is_blurred_with_pedestrian_and_carriage_traffic%2C_London%2C_1839.jpg/960px-View_of_Whitehall_from_Trafalgar_Square_which_is_blurred_with_pedestrian_and_carriage_traffic%2C_London%2C_1839.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Parliament_Street_from_Trafalgar_Square"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "New York Central",
      "lat": 40.7128,
      "lng": -74.006
    },
    "localFoods": [
      {
        "name": "New York City Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through New York’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "new-york",
    "name": "New York City",
    "city": "New York",
    "state": "New York",
    "country": "United States",
    "region": "North America",
    "category": "Metropolis & Arts",
    "coordinates": {
      "lat": 40.7128,
      "lng": -74.006
    },
    "tagline": "Central Park, Skyline Observatories & Neighbourhood Dining",
    "description": "Five boroughs of iconic skylines, Broadway theatres, museum miles, and waterfront bridges.",
    "bestTimeToVisit": "April–June & September–November",
    "currency": "USD ($)",
    "language": "English",
    "heroImage": "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "nyc-central-park",
        "name": "Central Park & The Met",
        "category": "Nature",
        "interests": [
          "Nature",
          "Cultural experiences",
          "Family activities"
        ],
        "description": "843-acre urban sanctuary bordering the Metropolitan Museum of Art.",
        "durationMinutes": 180,
        "openingHours": "06:00 AM – 01:00 AM",
        "lat": 40.7829,
        "lng": -73.9654,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Global_Citizen_Festival_Central_Park_New_York_City_from_NYonAir_%2815351915006%29.jpg/960px-Global_Citizen_Festival_Central_Park_New_York_City_from_NYonAir_%2815351915006%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "nyc-brooklyn-bridge",
        "name": "Brooklyn Bridge & DUMBO Waterfront",
        "category": "Photography",
        "interests": [
          "Photography",
          "Relaxation",
          "Food"
        ],
        "description": "1883 suspension bridge walk overlooking Lower Manhattan’s skyline.",
        "durationMinutes": 120,
        "openingHours": "Open 24 hours",
        "lat": 40.7061,
        "lng": -73.9969,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Brooklyn_skyline.jpg/960px-Brooklyn_skyline.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "nyc-liberty",
        "name": "Statue of Liberty & Ellis Island",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Family activities",
          "Photography"
        ],
        "description": "Harbour ferry to New York’s iconic copper monument and museum.",
        "durationMinutes": 180,
        "openingHours": "09:00 AM – 05:00 PM",
        "lat": 40.6892,
        "lng": -74.0445,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Front_view_of_Statue_of_Liberty_%28cropped%29.jpg/960px-Front_view_of_Statue_of_Liberty_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "nyc-high-line",
        "name": "The High Line, Chelsea Market & Times Square",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Food",
          "Cultural experiences"
        ],
        "description": "Elevated rail-line park leading to Chelsea’s indoor food hall.",
        "durationMinutes": 150,
        "openingHours": "07:00 AM – 10:00 PM",
        "lat": 40.748,
        "lng": -74.0048,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/High_Line_Park%2C_Section_1a.jpg/960px-High_Line_Park%2C_Section_1a.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-645042",
        "name": "New York City",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "New York, often called New York City (NYC), is the most populous city in the United States.  It is located at the southern tip of New York State on New York Harbor, one of the world's largest natural harbors.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 40.7128,
        "lng": -74.0061,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg/960px-View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/New_York_City"
      },
      {
        "id": "wiki-45470",
        "name": "Manhattan",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "Manhattan is the most densely populated and geographically smallest of the five boroughs of New York City. Manhattan is coextensive with New York County, which is the smallest county by area in the U.S. state of New York, and one of the smallest in the United States.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 40.7127,
        "lng": -74.0059,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg/960px-View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Manhattan"
      },
      {
        "id": "wiki-25294936",
        "name": "Rogers Peet Building",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The Rogers Peet Building is an eight-story building in the Civic Center and Tribeca neighborhoods of Manhattan in New York City. Built between 1898 and 1899, it replaced a five-story structure that was home to the Rogers Peet clothing store between 1863 and 1898, when the original structure burned down.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 40.713,
        "lng": -74.006,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Rogers_Peet_Building_%2855312936587%29.jpg/960px-Rogers_Peet_Building_%2855312936587%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Rogers_Peet_Building"
      },
      {
        "id": "wiki-728705",
        "name": "City Hall station (IRT Lexington Avenue Line)",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography"
        ],
        "description": "The City Hall station, also known as City Hall Loop station, is a closed station on the IRT Lexington Avenue Line of the New York City Subway. It is located under City Hall Park, next to New York City Hall, in the Civic Center neighborhood of Manhattan in New York City.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 40.7126,
        "lng": -74.0067,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/City_Hall_Station_%2832200%29.jpg/960px-City_Hall_Station_%2832200%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/City_Hall_station_(IRT_Lexington_Avenue_Line)"
      },
      {
        "id": "wiki-7547059",
        "name": "Tweed Courthouse",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "The Tweed Courthouse (also known as the Old New York County Courthouse) is a historic courthouse building at 52 Chambers Street in the Civic Center of Manhattan in New York City, New York, U.S. It was built in the Italianate style with Romanesque Revival interiors. William M. \"Boss\" Tweed—the corrupt leader of Tammany Hall, a political machine that controlled the New York state and city governments when the courthouse was built—oversaw the building's erection.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 40.71333333333334,
        "lng": -74.00555555555556,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Tweed_Courthouse_%2855313845566%29.jpg/960px-Tweed_Courthouse_%2855313845566%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Tweed_Courthouse"
      },
      {
        "id": "wiki-43441947",
        "name": "Statue of Horace Greeley (City Hall Park)",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography"
        ],
        "description": "An outdoor bronze sculpture of Horace Greeley by artist John Quincy Adams Ward and architect Richard Morris Hunt is located in City Hall Park in Manhattan, New York. Cast in 1890, the seated statue is set on a Quincy granite pedestal.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 40.712944444444446,
        "lng": -74.00488888888889,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Greeley_in_rain_City_Hall_jeh.jpg/960px-Greeley_in_rain_City_Hall_jeh.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Statue_of_Horace_Greeley_(City_Hall_Park)"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Ubud Central",
      "lat": -8.5069,
      "lng": 115.2625
    },
    "localFoods": [
      {
        "name": "Bali (Ubud & Uluwatu) Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Ubud’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "bali",
    "name": "Bali (Ubud & Uluwatu)",
    "city": "Ubud",
    "state": "Bali",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "category": "Islands & Wellness",
    "coordinates": {
      "lat": -8.5069,
      "lng": 115.2625
    },
    "tagline": "Emerald Rice Terraces, Cliff Temples & Coral Coves",
    "description": "Spiritual Hindu water temples, Tegallalang rice paddies, surf breaks, and serene jungle retreats.",
    "bestTimeToVisit": "April to October",
    "currency": "IDR (Rp)",
    "language": "Balinese, Indonesian, English",
    "heroImage": "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "bal-tegallalang",
        "name": "Tegallalang Rice Terraces",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography",
          "Relaxation"
        ],
        "description": "Lush tiered subak-irrigated rice paddies north of Ubud.",
        "durationMinutes": 90,
        "openingHours": "07:00 AM – 06:00 PM",
        "lat": -8.4312,
        "lng": 115.2793,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Pura_Taman_Saraswati.JPG/960px-Pura_Taman_Saraswati.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "bal-uluwatu",
        "name": "Uluwatu Cliff Temple & Kecak Sunset",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Cultural experiences",
          "Photography"
        ],
        "description": "Sea-cliff Hindu temple perched 70m above crashing Indian Ocean waves.",
        "durationMinutes": 120,
        "openingHours": "07:00 AM – 07:00 PM",
        "lat": -8.8291,
        "lng": 115.0849,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Bali_in_Indonesia_%28special_marker%29.svg/960px-Bali_in_Indonesia_%28special_marker%29.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "bal-monkey-forest",
        "name": "Sacred Monkey Forest Sanctuary & Ubud Market",
        "category": "Wildlife",
        "interests": [
          "Wildlife",
          "Nature",
          "Shopping"
        ],
        "description": "Mossy banyan temple reserve and artisan craft market in central Ubud.",
        "durationMinutes": 120,
        "openingHours": "09:00 AM – 06:00 PM",
        "lat": -8.5194,
        "lng": 115.2606,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Ubud_%2849818456887%29.jpg/960px-Ubud_%2849818456887%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-45195931",
        "name": "Ubud Palace",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "The Ubud Palace, officially Puri Saren Agung, is a historical building complex situated in Ubud, Gianyar Regency of Bali, Indonesia.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -8.5068,
        "lng": 115.2626,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Ubud_Palace_%282022%29.jpg/960px-Ubud_Palace_%282022%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Ubud_Palace"
      },
      {
        "id": "wiki-55862932",
        "name": "Pura Taman Saraswati",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Ubud.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -8.505951,
        "lng": 115.261492,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Pura_Taman_Saraswati_%282022%29_01.jpg/960px-Pura_Taman_Saraswati_%282022%29_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Pura_Taman_Saraswati"
      },
      {
        "id": "wiki-20780015",
        "name": "Puri Lukisan Museum",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "The Puri Lukisan Ratna Wartha Museum (Indonesian: Museum Puri Lukisan Ratna Warna; Balinese script: ᬫᬸᬲᬾᬬᬸᬫ᭄ᬧᬸᬭᬶᬮᬸᬓᬶᬲᬦ᭄ᬭᬢ᭄ᬦᬯᬃᬡ) is an art museum in Ubud, Bali, Indonesia, specializing in traditional and modern Balinese painting and wood carving. The museum is located in Ubud, Bali, Indonesia.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -8.505097222222222,
        "lng": 115.26027777777777,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Puri_Lukisan_Museum4.JPG/960px-Puri_Lukisan_Museum4.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Puri_Lukisan_Museum"
      },
      {
        "id": "wiki-20934048",
        "name": "Padangtegal",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "Padangtegal is a village in Ubud, Bali, Indonesia.\nIt is the home to the Ubud Monkey Forest\nwhich contains the Pura Dalem Agung Padangtegal temple as well as a \"Holy Spring\" bathing temple and another temple used for cremation ceremonies.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -8.513919444444445,
        "lng": 115.26398888888889,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Ubud_200507-1.jpg/960px-Ubud_200507-1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Padangtegal"
      },
      {
        "id": "wiki-20910617",
        "name": "Blanco Renaissance Museum",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "The Blanco Renaissance Museum is a museum located in Ubud on Bali, Indonesia that opened December 28, 1998. It's devoted to the art of the painter Antonio Blanco.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -8.5058,
        "lng": 115.2543,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Antonio_Blanco_le_mus%C3%A9e.JPG/960px-Antonio_Blanco_le_mus%C3%A9e.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Blanco_Renaissance_Museum"
      },
      {
        "id": "wiki-20910671",
        "name": "Agung Rai Museum of Art",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "The Agung Rai Museum of Art (ARMA) is an art museum in Ubud, Bali, Indonesia. The museum was founded by Agung Rai and opened in 1996.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -8.5184,
        "lng": 115.2621,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/AgungRaiMuseum.JPG/960px-AgungRaiMuseum.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Agung_Rai_Museum_of_Art"
      },
      {
        "id": "wiki-16178435",
        "name": "Ubud Monkey Forest",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Mandala Suci Wenara Wana, also known as Ubud Monkey Forest, is a sanctuary located in Padangtegal, Ubud, Bali, Indonesia. As of 2023, about 1,260 Balinese long-tailed macaque monkeys lived in the Ubud Monkey Forest.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -8.518822222222221,
        "lng": 115.25838333333333,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Monkey_Forest.jpg/960px-Monkey_Forest.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Ubud_Monkey_Forest"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Dubai Central",
      "lat": 25.2048,
      "lng": 55.2708
    },
    "localFoods": [
      {
        "name": "Dubai Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Dubai’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "dubai",
    "name": "Dubai",
    "city": "Dubai",
    "state": "Dubai",
    "country": "United Arab Emirates",
    "region": "Middle East",
    "category": "Architecture & Desert",
    "coordinates": {
      "lat": 25.2048,
      "lng": 55.2708
    },
    "tagline": "Futuristic Skylines, Al Fahidi Creek & Golden Dunes",
    "description": "Record-breaking architecture alongside historic abra-crossed creeks and Arabian desert conservation reserves.",
    "bestTimeToVisit": "November to March",
    "currency": "AED",
    "language": "Arabic, English",
    "heroImage": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "dub-burj",
        "name": "Burj Khalifa & Dubai Fountain",
        "category": "Photography",
        "interests": [
          "Photography",
          "Shopping",
          "Family activities"
        ],
        "description": "World’s tallest tower overlooking Downtown Dubai’s waterfront.",
        "durationMinutes": 120,
        "openingHours": "08:30 AM – 11:00 PM",
        "lat": 25.1972,
        "lng": 55.2744,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg/960px-Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "dub-fahidi",
        "name": "Al Fahidi Historical Neighbourhood & Dubai Creek Abra",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Cultural experiences",
          "Shopping"
        ],
        "description": "Wind-tower heritage quarter and wooden boat crossing to the Gold Souk.",
        "durationMinutes": 120,
        "openingHours": "09:00 AM – 08:00 PM",
        "lat": 25.2636,
        "lng": 55.2972,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Al_Bastakiya_of_Dubai.jpg/960px-Al_Bastakiya_of_Dubai.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "dub-palm",
        "name": "Palm Jumeirah & Museum of the Future",
        "category": "Adventure",
        "interests": [
          "Adventure",
          "Family activities",
          "Photography"
        ],
        "description": "Iconic crescent boardwalk and futuristic calligraphic exhibition hall.",
        "durationMinutes": 150,
        "openingHours": "10:00 AM – 07:30 PM",
        "lat": 25.1124,
        "lng": 55.139,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Dubai_Palm_Islands_from_the_air.jpg/960px-Dubai_Palm_Islands_from_the_air.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-71979583",
        "name": "Dusit Thani Dubai",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Dubai.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 25.20611111111111,
        "lng": 55.272777777777776,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Dusit_Thani_Dubai_-_panoramio.jpg/960px-Dusit_Thani_Dubai_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Dusit_Thani_Dubai"
      },
      {
        "id": "wiki-38069929",
        "name": "Burj Khalifa/Dubai Mall (Dubai Metro)",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "Burj Khalifa/Dubai Mall (Arabic: برج خليفة / دبي مول; Arabic pronunciation: [burdʒ xaˈliːfa duˈbajː mawl]) is a rapid transit station on the Red Line of the Dubai Metro in Dubai. It is one of the busiest stations of the Dubai Metro, with over 3.180 million passengers in 2011.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 25.20138888888889,
        "lng": 55.269444444444446,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Burj_Khalifa_-_Dubai_Mall_Metro_Station_-_panoramio.jpg/960px-Burj_Khalifa_-_Dubai_Mall_Metro_Station_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Burj_Khalifa/Dubai_Mall_(Dubai_Metro)"
      },
      {
        "id": "wiki-31583154",
        "name": "Central Park Towers",
        "category": "Nature",
        "interests": [
          "Nature",
          "Photography"
        ],
        "description": "Central Park Towers is a complex of two towers in Dubai International Financial Centre (DIFC) in Dubai, United Arab Emirates. The complex comprises the Office Tower which is 45 floors and 219.9 m (721 ft) tall, and the Residential Tower which is 47 floors and 243 m (797 ft) tall.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 25.20666,
        "lng": 55.27536,
        "image": "https://upload.wikimedia.org/wikipedia/en/4/47/Central_Park_Towers_Dubai_20241101.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Central_Park_Towers"
      },
      {
        "id": "wiki-60769898",
        "name": "Coca-Cola Arena",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Coca-Cola Arena is a multi-purpose arena located in the City Walk area in Dubai, United Arab Emirates. The venue was opened on June 6, 2019.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 25.20375,
        "lng": 55.26569444444444,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Coca-Cola_Arena_-_15_Nov_2019_.jpg/960px-Coca-Cola_Arena_-_15_Nov_2019_.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Coca-Cola_Arena"
      },
      {
        "id": "wiki-14626506",
        "name": "Al Hekma Tower",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The Al Hekma Tower, measuring 283m (928 ft) in height, is the tallest building that CSCEC has built to date in the UAE, along Sheikh Zayed Road in Dubai, United Arab Emirates.\nAl Hekma Tower literally translates into \"The Wisdom Tower\".",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 25.199158587431697,
        "lng": 55.26828299072191,
        "image": "https://upload.wikimedia.org/wikipedia/en/1/19/Al_Hekma_Tower.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Al_Hekma_Tower"
      },
      {
        "id": "wiki-37506191",
        "name": "Kempinski The Boulevard Dubai",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Kempinski The Boulevard Dubai, previously known as The Address Boulevard, is a 73-storey 370 m (1,214 ft) hotel in Downtown Dubai in Dubai, United Arab Emirates. It has 198 five-star hotel rooms and suites.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 25.2009,
        "lng": 55.2762,
        "image": "https://upload.wikimedia.org/wikipedia/en/2/2a/The_Address_Boulevard.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Kempinski_The_Boulevard_Dubai"
      },
      {
        "id": "wiki-23824484",
        "name": "Burj Vista",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The Burj Vista also known as The Grand Boulevard Tower is a twin-tower skyscraper complex in Dubai, United Arab Emirates consisting of a 66-story tower and 20-story tower. Both towers are residential and consist of 520 and 120 apartments respectively.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 25.19844,
        "lng": 55.27076,
        "image": "https://thumb.wikimedia.org/wikipedia/en/thumb/f/f7/Burj_Vista_20241101.jpg/960px-Burj_Vista_20241101.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Burj_Vista"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Singapore Central",
      "lat": 1.3521,
      "lng": 103.8198
    },
    "localFoods": [
      {
        "name": "Singapore Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Singapore’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "singapore",
    "name": "Singapore",
    "city": "Singapore",
    "state": "Central Region",
    "country": "Singapore",
    "region": "Southeast Asia",
    "category": "Garden City & Food",
    "coordinates": {
      "lat": 1.3521,
      "lng": 103.8198
    },
    "tagline": "Supertree Groves, Hawker Heritage & Marina Bay",
    "description": "Biophilic architecture, UNESCO hawker centres, Peranakan shophouses, and island resorts.",
    "bestTimeToVisit": "February to April",
    "currency": "SGD ($)",
    "language": "English, Mandarin, Malay, Tamil",
    "heroImage": "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "sin-gardens",
        "name": "Gardens by the Bay",
        "category": "Nature",
        "interests": [
          "Nature",
          "Family activities",
          "Photography"
        ],
        "description": "Cooled Cloud Forest dome and illuminated Supertree Grove.",
        "durationMinutes": 150,
        "openingHours": "05:00 AM – 02:00 AM",
        "lat": 1.2816,
        "lng": 103.8636,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Marina_Bay_Singapore-3499.jpg/960px-Marina_Bay_Singapore-3499.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "sin-marina-bay",
        "name": "Marina Bay Sands SkyPark & Merlion Park",
        "category": "Photography",
        "interests": [
          "Photography",
          "Relaxation",
          "Shopping"
        ],
        "description": "Waterfront promenade connecting the Merlion to ArtScience Museum.",
        "durationMinutes": 120,
        "openingHours": "10:00 AM – 10:00 PM",
        "lat": 1.2834,
        "lng": 103.8607,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Marina_Bay_Sands_%28I%29.jpg/960px-Marina_Bay_Sands_%28I%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "sin-chinatown",
        "name": "Chinatown Maxwell Hawker Centre & Kampong Glam",
        "category": "Food",
        "interests": [
          "Food",
          "Cultural experiences",
          "Shopping"
        ],
        "description": "UNESCO-listed hawker stalls and colourful Peranakan & Arab Street lanes.",
        "durationMinutes": 120,
        "openingHours": "08:00 AM – 10:00 PM",
        "lat": 1.2804,
        "lng": 103.8448,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/TE18_Maxwell_MRT_Exit_1_%28nearing_completion%29_20220223_181604.jpg/960px-TE18_Maxwell_MRT_Exit_1_%28nearing_completion%29_20220223_181604.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-8648029",
        "name": "Syonan Shrine",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "Syonan Jinja (昭南神社, Shōnan Jinja; lit. \"Shōnan Shrine\") was a Shinto shrine at MacRitchie Reservoir, Singapore.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 1.3482222222222222,
        "lng": 103.81380555555555,
        "image": "https://upload.wikimedia.org/wikipedia/commons/8/80/Shinto_shrine_in_Shonan_%28Singapore%29_-_194210.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Syonan_Shrine"
      },
      {
        "id": "wiki-36861499",
        "name": "Upper Thomson MRT station",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Photography"
        ],
        "description": "Upper Thomson MRT station is an underground Mass Rapid Transit (MRT) station on the Thomson–East Coast Line (TEL) in Thomson, Singapore. As the name suggests, it is located along Upper Thomson Road.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 1.3541666666666667,
        "lng": 103.83333333333333,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/TE8_Upper_Thomson_MRT_platforms_20210727_140845.jpg/960px-TE8_Upper_Thomson_MRT_platforms_20210727_140845.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Upper_Thomson_MRT_station"
      },
      {
        "id": "wiki-1545565",
        "name": "MacRitchie Reservoir",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "MacRitchie Reservoir is Singapore's oldest reservoir and was the first water supply system implemented in Singapore. The reservoir was mostly completed in 1867 by impounding water with an earth embankment, and was then known as the Impounding Reservoir.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 1.343611111111111,
        "lng": 103.83111111111111,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Info_Board_MacRitchie_Reservoir_Singapore_Feb23_D72_25337.jpg/960px-Info_Board_MacRitchie_Reservoir_Singapore_Feb23_D72_25337.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/MacRitchie_Reservoir"
      },
      {
        "id": "wiki-76544491",
        "name": "Bukit Brown Cemetery",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Singapore.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 1.3361,
        "lng": 103.823,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Main_gate_of_Bukit_Brown_Cemetery%2C_Singapore_-_20130728-03.JPG/960px-Main_gate_of_Bukit_Brown_Cemetery%2C_Singapore_-_20130728-03.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Bukit_Brown_Cemetery"
      },
      {
        "id": "wiki-6698180",
        "name": "Lower Peirce Reservoir",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The Lower Peirce Reservoir (Chinese: 贝雅士蓄水池下段 Malay: Takungan Air Lower Peirce) is one of the oldest reservoirs in Singapore.  It is located near MacRitchie Reservoir and Upper Peirce Reservoir.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 1.3694444444444445,
        "lng": 103.82333333333332,
        "image": "https://upload.wikimedia.org/wikipedia/commons/6/6e/LowerPeirceReservoir-200803.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Lower_Peirce_Reservoir"
      },
      {
        "id": "wiki-1451441",
        "name": "Kong Meng San Phor Kark See Monastery",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "The Kong Meng San Phor Kark See Monastery (KMSPKS), more popularly known as Bright Hill Temple, (simplified Chinese: 光明山普觉禅寺; traditional Chinese: 光明山普覺禪寺; pinyin: Guāngmíng Shān Pǔjué Chán Sì; Pe̍h-ōe-jī: Kong-bîng-san-phóo-kak-sī), is a Buddhist temple and monastery located along 88 Bright Hill Road in Bishan, Singapore.\nIt was built in 1921 by Venerable Zhuan Dao to propagate Buddhism and provide lodging for monks.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 1.3614000000000002,
        "lng": 103.836,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Kong_Meng_San_Phor_Kark_See_Temple_45.JPG/960px-Kong_Meng_San_Phor_Kark_See_Temple_45.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Kong_Meng_San_Phor_Kark_See_Monastery"
      },
      {
        "id": "wiki-36861497",
        "name": "Bright Hill MRT station",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Photography"
        ],
        "description": "Bright Hill MRT station is an underground Mass Rapid Transit station on the Thomson–East Coast Line (TEL). Situated along Sin Ming Avenue in western Bishan, Singapore, it serves various residential estates around the station.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 1.363888888888889,
        "lng": 103.83472222222221,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/TE7_Bright_Hill_MRT_Platforms_20210820_104726.jpg/960px-TE7_Bright_Hill_MRT_Platforms_20210820_104726.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Bright_Hill_MRT_station"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Sydney Central",
      "lat": -33.8688,
      "lng": 151.2093
    },
    "localFoods": [
      {
        "name": "Sydney Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Sydney’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "sydney",
    "name": "Sydney",
    "city": "Sydney",
    "state": "New South Wales",
    "country": "Australia",
    "region": "Oceania",
    "category": "Harbour & Beaches",
    "coordinates": {
      "lat": -33.8688,
      "lng": 151.2093
    },
    "tagline": "Harbour Sailboats, Opera House & Bondi Coastal Walk",
    "description": "Sun-drenched harbour coves, sandstone coastal cliffs, and vibrant Pacific dining.",
    "bestTimeToVisit": "September–November & March–May",
    "currency": "AUD ($)",
    "language": "English",
    "heroImage": "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "syd-opera",
        "name": "Sydney Opera House & Circular Quay",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography",
          "Food"
        ],
        "description": "Jørn Utzon’s harbourfront sails overlooking Sydney Harbour Bridge.",
        "durationMinutes": 120,
        "openingHours": "09:00 AM – 08:30 PM",
        "lat": -33.8568,
        "lng": 151.2153,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Sydney_opera_house_side_view.jpg/960px-Sydney_opera_house_side_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "syd-bondi",
        "name": "Bondi to Coogee Coastal Walk",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Adventure",
          "Nature"
        ],
        "description": "6 km ocean-cliff trail past Bondi Icebergs, Tamarama, and Bronte.",
        "durationMinutes": 150,
        "openingHours": "Open 24 hours",
        "lat": -33.8915,
        "lng": 151.2767,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/%281%29Coogee_Beach_001.jpg/960px-%281%29Coogee_Beach_001.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "syd-rocks",
        "name": "The Rocks & Royal Botanic Garden",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Relaxation",
          "Family activities"
        ],
        "description": "Sandstone colonial laneways and harbourside Mrs Macquarie’s Point.",
        "durationMinutes": 120,
        "openingHours": "07:00 AM – 08:00 PM",
        "lat": -33.8599,
        "lng": 151.209,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Sydney_%28AU%29%2C_The_Rocks_--_2019_--_2133.jpg/960px-Sydney_%28AU%29%2C_The_Rocks_--_2019_--_2133.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-74632751",
        "name": "Culwulla Chambers",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Sydney.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.869166666666665,
        "lng": 151.20916666666665,
        "image": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Sydney_Tower_sky.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Culwulla_Chambers"
      },
      {
        "id": "wiki-52502414",
        "name": "Glasshouse (Sydney)",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "Glasshouse (previously known as Stockland Glasshouse, Glasshouse Shopping Centre and Glasshouse on the Mall)  is an office and retail building in the Sydney central business district. It is located on the corner of King Street and Pitt Street Mall, adjacent to Westfield Sydney and is opposite MidCity, The Strand Arcade and Sydney Arcade.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.869099,
        "lng": 151.208886,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Pitt_Street_Mall%2C_Sydney_04.jpeg/960px-Pitt_Street_Mall%2C_Sydney_04.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Glasshouse_(Sydney)"
      },
      {
        "id": "wiki-59423380",
        "name": "Kings Hotel",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "Kings Hotel is a heritage-listed former pub and now commercial premises located at 138–140 Pitt Street, in the Sydney central business district, New South Wales, Australia. It was built from 1879.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.8688,
        "lng": 151.2085,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Kings_Hotel%2C_Sydney.jpg/960px-Kings_Hotel%2C_Sydney.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Kings_Hotel"
      },
      {
        "id": "wiki-59479111",
        "name": "Trust Building",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Sydney.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.8693,
        "lng": 151.2099,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Castlereagh_and_King_Street.jpg/960px-Castlereagh_and_King_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Trust_Building"
      },
      {
        "id": "wiki-59469753",
        "name": "Grahame's Corner",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Sydney.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.8691,
        "lng": 151.2085,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Grahame%27s_Corner%2C_142-144_Pitt_Street%2C_Sydney.jpg/960px-Grahame%27s_Corner%2C_142-144_Pitt_Street%2C_Sydney.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Grahame%27s_Corner"
      },
      {
        "id": "wiki-59469615",
        "name": "The Sydney Club",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Sydney.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.8683,
        "lng": 151.2086,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/The_Sydney_Club%2C_122_Pitt_Street.jpg/960px-The_Sydney_Club%2C_122_Pitt_Street.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/The_Sydney_Club"
      },
      {
        "id": "wiki-707670",
        "name": "25 Martin Place",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "25 Martin Place is a skyscraper in Sydney, Australia. It was originally named the MLC Centre for around 45 years, after the building owner MLC Limited, and is still commonly referred to by that name.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.868019,
        "lng": 151.20932400000004,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Mlc_center_syd.jpg/960px-Mlc_center_syd.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/25_Martin_Place"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Cape Town Central",
      "lat": -33.9249,
      "lng": 18.4241
    },
    "localFoods": [
      {
        "name": "Cape Town Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Cape Town’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "cape-town",
    "name": "Cape Town",
    "city": "Cape Town",
    "state": "Western Cape",
    "country": "South Africa",
    "region": "Africa",
    "category": "Mountains & Coast",
    "coordinates": {
      "lat": -33.9249,
      "lng": 18.4241
    },
    "tagline": "Table Mountain, Cape Peninsula & Penguin Coves",
    "description": "Dramatic flat-topped mountain vistas meeting Atlantic and Indian Ocean beaches and Kirstenbosch gardens.",
    "bestTimeToVisit": "November to April",
    "currency": "ZAR (R)",
    "language": "English, Afrikaans, Xhosa",
    "heroImage": "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "cap-table",
        "name": "Table Mountain Aerial Cableway",
        "category": "Adventure",
        "interests": [
          "Adventure",
          "Nature",
          "Photography"
        ],
        "description": "360-degree rotating cable car to the iconic sandstone summit.",
        "durationMinutes": 150,
        "openingHours": "08:30 AM – 06:00 PM",
        "lat": -33.9628,
        "lng": 18.4098,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Table_Mountain_DanieVDM.jpg/960px-Table_Mountain_DanieVDM.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "cap-boulders",
        "name": "Boulders Beach Penguin Colony & Cape Point",
        "category": "Wildlife",
        "interests": [
          "Wildlife",
          "Beaches",
          "Nature"
        ],
        "description": "Granite boulder cove home to African penguins and dramatic sea cliffs.",
        "durationMinutes": 180,
        "openingHours": "08:00 AM – 05:00 PM",
        "lat": -34.1973,
        "lng": 18.4512,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Wikimania_2018%2C_Cape_Town_%28_1050602%29%2C_crop.jpg/960px-Wikimania_2018%2C_Cape_Town_%28_1050602%29%2C_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "cap-waterfront",
        "name": "V&A Waterfront & Kirstenbosch Botanical Garden",
        "category": "Nature",
        "interests": [
          "Nature",
          "Shopping",
          "Food"
        ],
        "description": "Harbour craft markets and canopy walkway on Table Mountain’s eastern slope.",
        "durationMinutes": 150,
        "openingHours": "08:00 AM – 07:00 PM",
        "lat": -33.9036,
        "lng": 18.4205,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Camps_bay_%2853460319478%29_%28cropped%29.jpg/960px-Camps_bay_%2853460319478%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-3357946",
        "name": "Cape Town City Hall",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "Cape Town City Hall is a large Edwardian building, built in 1905, and located in Cape Town's city centre. It is located on the Grand Parade, to the west of the Castle, and is built from honey-coloured oolitic limestone, imported from Bath in England.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.92527777777777,
        "lng": 18.42388888888889,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Ayuntamiento%2C_Ciudad_del_Cabo%2C_Sud%C3%A1frica%2C_2018-07-19%2C_DD_08.jpg/960px-Ayuntamiento%2C_Ciudad_del_Cabo%2C_Sud%C3%A1frica%2C_2018-07-19%2C_DD_08.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Cape_Town_City_Hall"
      },
      {
        "id": "wiki-28005233",
        "name": "Fort of Good Hope",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "The Fort of Good Hope (Dutch: Ford de Goede Hoop) was the first military building to be erected in what is now Cape Town.  It was built in 1652, and was in use until 1674 when it was superseded by the Castle of Good Hope.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.924166666666665,
        "lng": 18.424166666666668,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Castle_of_Good_Hope_-_model.jpg/960px-Castle_of_Good_Hope_-_model.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Fort_of_Good_Hope"
      },
      {
        "id": "wiki-21310376",
        "name": "Redoubt Duijnhoop",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "The Redoubt Duijnhoop was a square demi-bastioned clay and timber Redoubt built fort constructed at the mouth of the Salt River, leading into Table Bay, South Africa in January–February 1654. It formed part of the defences of the Vereenigde Oost-Indische Compagnie 'VOC' replenishment station, which had been established under Jan van Riebeeck in 1652.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.925,
        "lng": 18.425,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/AMH-2544-NA_Ground_plan_of_the_Duynhoop_redoubt.jpg/960px-AMH-2544-NA_Ground_plan_of_the_Duynhoop_redoubt.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Redoubt_Duijnhoop"
      },
      {
        "id": "wiki-30176568",
        "name": "Mutual Heights",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Mutual Heights, formerly called the Mutual Building (Afrikaans: Mutual Gebou), is a skyscraper in Cape Town CBD, in the city of Cape Town, South Africa. It was built as the headquarters of the South African Mutual Life Assurance Society (now Old Mutual), and currently serves as a residential tower.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.924166666666665,
        "lng": 18.422222222222224,
        "image": "https://upload.wikimedia.org/wikipedia/commons/9/95/Mutual_Building_Cape_Town_000r.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Mutual_Heights"
      },
      {
        "id": "wiki-79570387",
        "name": "Standard Bank Building (Cape Town)",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Cape Town.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.92338888888889,
        "lng": 18.422191666666667,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Old_Standard_Bank_head_quarters_2.JPG/960px-Old_Standard_Bank_head_quarters_2.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Standard_Bank_Building_(Cape_Town)"
      },
      {
        "id": "wiki-46416525",
        "name": "Statue of Jan Hendrik Hofmeyr",
        "category": "Religious places",
        "interests": [
          "Religious places",
          "Photography"
        ],
        "description": "The statue of Jan Hendrik Hofmeyr in Church Square, Cape Town, is a sculpture of the South African journalist and politician Jan Hendrik Hofmeyr, affectionately known as \"Onze Jan\" (Our Jan). The statue was sculptured by Anton van Wouw.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.92514,
        "lng": 18.42139,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Hendrik_Hofmeyr.JPG/960px-Hendrik_Hofmeyr.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Statue_of_Jan_Hendrik_Hofmeyr"
      },
      {
        "id": "wiki-61223916",
        "name": "Golden Acre (Cape Town)",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Cape Town.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": -33.9227486,
        "lng": 18.4231529,
        "image": "https://thumb.wikimedia.org/wikipedia/en/thumb/f/f2/Golden_Acre_Logo.png/960px-Golden_Acre_Logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Golden_Acre_(Cape_Town)"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Reykjavik Central",
      "lat": 64.1466,
      "lng": -21.9426
    },
    "localFoods": [
      {
        "name": "Reykjavik & Golden Circle Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Reykjavik’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "reykjavik",
    "name": "Iceland (Reykjavik & Golden Circle)",
    "city": "Reykjavik",
    "state": "Capital Region",
    "country": "Iceland",
    "region": "Europe",
    "category": "Glaciers & Aurora",
    "coordinates": {
      "lat": 64.1466,
      "lng": -21.9426
    },
    "tagline": "Geothermal Lagoons, Gullfoss Falls & Northern Lights",
    "description": "Volcanic black-sand coastlines, tectonic rift valleys, and steaming geothermal springs.",
    "bestTimeToVisit": "June–August (Midnight Sun) & September–March (Aurora)",
    "currency": "ISK",
    "language": "Icelandic, English",
    "heroImage": "https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "rey-gullfoss",
        "name": "Gullfoss & Geysir Geothermal Area",
        "category": "Nature",
        "interests": [
          "Nature",
          "Adventure",
          "Photography"
        ],
        "description": "Two-tiered glacial canyon waterfall and erupting Strokkur geyser.",
        "durationMinutes": 150,
        "openingHours": "Open 24 hours",
        "lat": 64.3271,
        "lng": -20.1199,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Gullfoss_from_the_Air_%28cropped%29.jpg/960px-Gullfoss_from_the_Air_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "rey-hallgrimskirkja",
        "name": "Hallgrímskirkja & Sun Voyager Waterfront",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography",
          "Shopping"
        ],
        "description": "Basalt-inspired Reykjavik landmark and Atlantic harbour sculpture.",
        "durationMinutes": 90,
        "openingHours": "09:00 AM – 05:00 PM",
        "lat": 64.1417,
        "lng": -21.9266,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Hallgrimskirkja_mai_2026.jpg/960px-Hallgrimskirkja_mai_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "rey-blue-lagoon",
        "name": "Blue Lagoon Geothermal Spa & Þingvellir Rift",
        "category": "Relaxation",
        "interests": [
          "Relaxation",
          "Nature",
          "Photography"
        ],
        "description": "Silica-rich lava-field thermal waters and UNESCO tectonic rift valley.",
        "durationMinutes": 180,
        "openingHours": "08:00 AM – 10:00 PM",
        "lat": 63.8804,
        "lng": -22.4495,
        "image": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/00/Blue_Lagoon_Main_Building.JPG/960px-Blue_Lagoon_Main_Building.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-25798",
        "name": "Reykjavík",
        "category": "Beaches",
        "interests": [
          "Beaches",
          "Photography"
        ],
        "description": "Reykjavík is the capital and largest city of Iceland. It is located on the southern shore of the Faxaflói bay in southwest Iceland and has a latitude of 64°08′ N, making it the world's northernmost capital of a sovereign state.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 64.14583333333334,
        "lng": -21.9425,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg/960px-Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Reykjav%C3%ADk"
      },
      {
        "id": "wiki-8806712",
        "name": "The Settlement Exhibition",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "The Settlement Exhibition Reykjavík 871±2  (Icelandic: Landnámssýningin) is an exhibit run the Reykjavík City Museum in Reykjavík, Iceland. It displays the ruins of one of the first known Viking houses in Iceland in its original location, as well as findings from other excavations in the city center.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 64.147512,
        "lng": -21.942814,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Settlement_exhibition_in_Reykjav%C3%ADk.jpg/960px-Settlement_exhibition_in_Reykjav%C3%ADk.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/The_Settlement_Exhibition"
      },
      {
        "id": "wiki-75596823",
        "name": "Iceland Parliament Hotel",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Reykjavik.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 64.14666666666668,
        "lng": -21.940277777777776,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Iceland_Parliament_Hotel.jpg/960px-Iceland_Parliament_Hotel.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Iceland_Parliament_Hotel"
      },
      {
        "id": "wiki-118477",
        "name": "Althing",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The Alþingi (Icelandic: [ˈalˌθiɲcɪ]; Icelandic for 'general meeting', anglicised as Althing or Althingi) is the national legislature of Iceland, which is also known in the English language as the Icelandic Parliament or as the Parliament of Iceland. Established in 930, it is the oldest legislature in the world.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 64.14666666666668,
        "lng": -21.940277777777776,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Althing_Logo.svg/960px-Althing_Logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Althing"
      },
      {
        "id": "wiki-962324",
        "name": "Alþingishúsið",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Alþingishúsið (Icelandic pronunciation: [ˈalˌθiɲcɪsˌhuːsɪθ], The Parliament House) is a classical 19th-century structure which stands by Austurvöllur in central Reykjavík, Iceland. It houses Alþingi, the Icelandic parliament.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 64.14666666666668,
        "lng": -21.940277777777776,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Al%C3%BEingish%C3%BAsi%C3%B0.jpg/960px-Al%C3%BEingish%C3%BAsi%C3%B0.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Al%C3%BEingish%C3%BAsi%C3%B0"
      },
      {
        "id": "wiki-76126753",
        "name": "Jørgen Jørgensen's Revolution",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Reykjavik.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 64.14666666666668,
        "lng": -21.94,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Reykjavik_1820.jpg/960px-Reykjavik_1820.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/J%C3%B8rgen_J%C3%B8rgensen%27s_Revolution"
      },
      {
        "id": "wiki-21294300",
        "name": "Austurvöllur",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "Austurvöllur (Icelandic pronunciation: [ˈœystʏrˌvœtlʏr̥]) is a public square in Reykjavík, Iceland. The square is a popular gathering place for the citizens of Reykjavík, and especially during good weather due to the prevalence of cafés on Vallarstræti and Pósthússtræti.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 64.1472,
        "lng": -21.9398,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Austurv%C3%B6llur_2023.jpg/960px-Austurv%C3%B6llur_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Austurv%C3%B6llur"
      }
    ]
  },
  {
    "galleryImages": [
      "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1800&q=80"
    ],
    "defaultStayHub": {
      "name": "Cairo Central",
      "lat": 30.0444,
      "lng": 31.2357
    },
    "localFoods": [
      {
        "name": "Cairo & Giza Regional Cuisine",
        "note": "Authentic local specialties from neighbourhood kitchens"
      }
    ],
    "localExperiences": [
      "Guided walking tour through Cairo’s historic quarter",
      "Golden-hour viewpoint and local market visit"
    ],
    "travelTips": [
      "Start major sightseeing early in the morning to avoid peak crowds."
    ],
    "accommodations": [],
    "id": "cairo",
    "name": "Cairo & Giza",
    "city": "Cairo",
    "state": "Cairo Governorate",
    "country": "Egypt",
    "region": "Africa & Middle East",
    "category": "Ancient Wonders",
    "coordinates": {
      "lat": 30.0444,
      "lng": 31.2357
    },
    "tagline": "Great Pyramids of Giza, Nile Feluccas & Khan el-Khalili",
    "description": "Five millennia of pharaonic monuments beside bustling medieval bazaars and the Nile.",
    "bestTimeToVisit": "October to April",
    "currency": "EGP",
    "language": "Arabic, English",
    "heroImage": "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1800&q=80",
    "attractions": [
      {
        "id": "cai-pyramids",
        "name": "Pyramids of Giza & Great Sphinx",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography",
          "Cultural experiences"
        ],
        "description": "Last surviving Wonder of the Ancient World on the Giza Plateau.",
        "durationMinutes": 180,
        "openingHours": "08:00 AM – 05:00 PM",
        "lat": 29.9792,
        "lng": 31.1342,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Entrance_Grand_Egyptian_museum.jpg/960px-Entrance_Grand_Egyptian_museum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "cai-museum",
        "name": "Grand Egyptian Museum & Egyptian Museum Tahrir",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Historical places",
          "Family activities"
        ],
        "description": "Priceless pharaonic collections and Tutankhamun’s royal treasures.",
        "durationMinutes": 150,
        "openingHours": "09:00 AM – 05:00 PM",
        "lat": 30.0478,
        "lng": 31.2336,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/1897_bis_1902_wurde_das_%C3%84gyptische_Museum_in_Kairo_gebaut._04.jpg/960px-1897_bis_1902_wurde_das_%C3%84gyptische_Museum_in_Kairo_gebaut._04.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "cai-khalili",
        "name": "Khan el-Khalili Bazaar & Citadel of Saladin",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Food",
          "Historical places"
        ],
        "description": "14th-century lantern-lit spice souk and hilltop Muhammad Ali Mosque.",
        "durationMinutes": 150,
        "openingHours": "09:30 AM – 11:00 PM",
        "lat": 30.0477,
        "lng": 31.2623,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Turkey_%2868742801%29.jpeg/960px-Turkey_%2868742801%29.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "id": "wiki-67308553",
        "name": "Pharaohs' Golden Parade",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Landmark in Cairo.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 30.044444444444448,
        "lng": 31.235833333333336,
        "image": "https://upload.wikimedia.org/wikipedia/commons/0/03/Pharaohs_Golden_Parade.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
        "website": "https://en.wikipedia.org/wiki/Pharaohs%27_Golden_Parade"
      },
      {
        "id": "wiki-18816231",
        "name": "Tahrir Square",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "Tahrir Square (Arabic: ميدان التحرير, romanized: Maydān at-Taḥrīr, Egyptian Arabic pronunciation: [meˈdæːn ettæħˈɾiːɾ]; English: \"Liberation Square\"), also known as Martyr Square, is a public town square in downtown Cairo, Egypt. The square has been the location and focus for political demonstrations.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 30.044444444444448,
        "lng": 31.235833333333336,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/TahrirSQ-2020%281%29.jpg/960px-TahrirSQ-2020%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Tahrir_Square"
      },
      {
        "id": "wiki-30625300",
        "name": "2011 Egyptian revolution",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "The 2011 Egyptian revolution, also known as the 25 January Revolution (Arabic: ثورة ٢٥ يناير, romanized: Thawrat khamsa wa-ʿišrūn yanāyir), began on 25 January 2011 and spread across Egypt. The date was set by various youth groups to coincide with National Police Day as a statement against increasing police brutality during the later years of Hosni Mubarak's presidency.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 30.044444444444448,
        "lng": 31.235555555555557,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Tahrir_Square_during_8_February_2011.jpg/960px-Tahrir_Square_during_8_February_2011.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/2011_Egyptian_revolution"
      },
      {
        "id": "wiki-39859815",
        "name": "June 2013 Egyptian protests",
        "category": "Cultural experiences",
        "interests": [
          "Cultural experiences",
          "Photography"
        ],
        "description": "Protests occurred in Egypt on 30 June 2013, marking the one-year anniversary of Mohamed Morsi's presidency. The events ended with the  2013 Egyptian coup d'état after mass protests demanding the immediate resignation of the president.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 30.044444444444448,
        "lng": 31.235555555555557,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Wikimedia_2016_-30.jpg/960px-Wikimedia_2016_-30.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/June_2013_Egyptian_protests"
      },
      {
        "id": "wiki-6329247",
        "name": "Headquarters of the Arab League",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "The Headquarters of the Arab League is located in Tahrir Square and near the downtown business district of Cairo, Egypt. The headquarters building has views of the Nile River  and Qasr al-Nil Bridge just to the west.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 30.04416666666667,
        "lng": 31.234722222222224,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Arab_Leage_HQ_977.PNG/960px-Arab_Leage_HQ_977.PNG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Headquarters_of_the_Arab_League"
      },
      {
        "id": "wiki-26637706",
        "name": "The Mogamma",
        "category": "Shopping",
        "interests": [
          "Shopping",
          "Photography"
        ],
        "description": "Mogamma el Tahrir (Arabic: مجمع التحرير English translation: Tahrir Complex ) is a government building in Cairo, Egypt. The Mogamma was the result of a series of master plans for Esamailiyya Square (now Tahrir Square), which used to be occupied by the British barracks.",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 30.04310538888889,
        "lng": 31.234994444444446,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Modan_Tahrir_%282005-05-343%29.jpg/960px-Modan_Tahrir_%282005-05-343%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/The_Mogamma"
      },
      {
        "id": "wiki-18380544",
        "name": "Khairy Pasha Palace",
        "category": "Historical places",
        "interests": [
          "Historical places",
          "Photography"
        ],
        "description": "Khairy Pasha Palace is a neo-Mamluk building and former palace of Khairy Pasha, located on 113 Qasr El Eyni Street, in Tahrir Square, Cairo. It served as the American University in Cairo's  Tahrir Square campus (AUC Downtown) since 1920 until 2008 when the new campus was inaugurated in New Cairo (AUC New Cairo).",
        "durationMinutes": 90,
        "openingHours": "Check local hours",
        "lat": 30.04277777777778,
        "lng": 31.237222222222222,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/American_University_in_Cairo.JPG/960px-American_University_in_Cairo.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        "website": "https://en.wikipedia.org/wiki/Khairy_Pasha_Palace"
      }
    ]
  }
];

const mumbaiGateway = MUMBAI_DESTINATIONS[0];
const mumbaiCityDestination = {
  id: 'mumbai',
  name: 'Mumbai',
  city: 'Mumbai',
  state: 'Maharashtra',
  country: 'India',
  region: 'South Asia',
  section: 'india-core',
  category: 'Metropolis & Coast',
  coordinates: { lat: 18.922, lng: 72.8347 },
  tagline: 'Gateway of India, Marine Drive, Elephanta Caves & Coastal Heritage',
  description:
    'India’s financial and cinema capital uniting Victorian Gothic heritage, Arabian Sea promenades, rock-cut island caves, and vibrant street food.',
  bestTimeToVisit: 'November to February',
  currency: 'INR (₹)',
  language: 'Marathi, Hindi, English',
  heroImage: mumbaiGateway?.heroImage || 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1800&q=80',
  galleryImages: [mumbaiGateway?.heroImage].filter(Boolean),
  defaultStayHub: { name: 'Colaba / Marine Drive', lat: 18.928, lng: 72.832 },
  localFoods: [
    { name: 'Vada Pav & Pav Bhaji', note: 'Iconic Mumbai street food at Chowpatty and Juhu Beach' },
    { name: 'Irani Chai & Bun Maska', note: 'Served at heritage South Mumbai Irani cafés' },
  ],
  localExperiences: [
    'Sunset walk along Marine Drive Queen’s Necklace',
    'Ferry from Gateway of India to UNESCO Elephanta Caves',
  ],
  travelTips: ['Use the Mumbai Suburban Railway or Metro for long north–south hops; Colaba & Fort are best explored on foot.'],
  accommodations: [],
  attractions: MUMBAI_DESTINATIONS.map((m) => ({
    id: m.id,
    name: m.name,
    category: m.category,
    interests: [m.category, 'Photography', 'Cultural experiences'],
    description: m.description,
    durationMinutes: 90,
    openingHours: m.bestTimeToVisit,
    lat: m.coordinates.lat,
    lng: m.coordinates.lng,
    image: m.heroImage,
  })),
};

const existingIds = new Set(CORE_DESTINATIONS.map((d) => d.id));
export const DESTINATIONS = [
  ...CORE_DESTINATIONS.map((d) => ({ section: d.country === 'India' ? 'india-core' : 'international-core', ...d })),
  mumbaiCityDestination,
  ...WORLD_WONDERS,
  ...INTERNATIONAL_SPECIAL_DESTINATIONS,
  ...EXPANDED_DESTINATIONS.filter((d) => !existingIds.has(d.id) && d.id !== 'mumbai' && d.section !== 'international-special'),
];

export function getDestinationById(id) {
  return DESTINATIONS.find((d) => d.id === id) || null;
}
