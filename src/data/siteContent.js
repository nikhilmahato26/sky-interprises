import keralaBackwaters from "../assets/packages/kerala-backwaters.jpg";
import rajasthanUdaipurCityPalace from "../assets/packages/rajasthan-udaipur-city-palace.jpg";
import baliUluwatuTemple from "../assets/packages/bali-uluwatu-temple.jpg";
import maldivesResortIsland from "../assets/packages/maldives-resort-island.jpg";
import thailandGrandPalaceBangkok from "../assets/packages/thailand-grand-palace-bangkok.jpg";
import kashmirDalLake from "../assets/packages/kashmir-dal-lake.jpg";
import shimlaKufri from "../assets/packages/shimla-kufri.jpg";
import andamanRadhanagarBeach from "../assets/packages/andaman-radhanagar-beach.jpg";

export const brand = {
  name: "Sky Enterprises Tours & Travels",
  tagline: "Dream • Explore • Discover",
  subTagline: "Your Journey, Our Expertise",
  phone: "+91-9779997909",
  phone2: "+91-8929999949",
  whatsapp: "919779997909",
  email: "info@skyenterprisess.in",
  email2: "sky.enterprises2208@gmail.com",
  address: `Head Office : Plot No 1353, JLPL Industrial Park, Sector 82, Mohali | Branch Office : Office No. 321, Block - D, Chandigarh City Centre, VIP Road, Zirakpur`,
  offices: [
    { label: "Head Office :", address: "Plot No 1353, JLPL Industrial Park, Sector 82, Mohali" },
    { label: "Branch Office :", address: "Office No. 321, Block - D, Chandigarh City Centre, VIP Road, Zirakpur" },
  ],
  gst: "",
  socialLinks: {
    instagram: "#",
    facebook: "#",
    youtube: "#",
  },
};

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Packages", href: "#packages" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  badge: "One Stop Solution for All Your Travel Needs",
  heading: "Your Journey,",
  headingAccent: "Our Expertise",
  subheading:
    "From domestic tours and international holidays to flights, hotels, visas, and cab transfers — we craft seamless journeys and unforgettable memories.",
  ctas: [
    { label: "Explore Packages", href: "#packages", variant: "primary" },
    { label: "Talk to Expert", href: "#contact", variant: "outline" },
  ],
  stats: [
    { value: "5000+", label: "Happy Travellers" },
    { value: "200+", label: "Destinations" },
    { value: "12+", label: "Years Experience" },
    { value: "98%", label: "Satisfaction Rate" },
  ],
};

export const holidayPackages = [
  {
    id: "pkg-1",
    category: "Domestic",
    badge: "Popular",
    destination: "Himachal Getaways",
    duration: "4 Nights / 5 Days",
    image: shimlaKufri,
    highlights: ["Shimla Mall Road", "Kufri Excursion", "Manali Snowfields", "Toy Train Views"],
    description: "Explore the best of Himachal Pradesh — pine forests, snow-capped peaks, and charming hill stations await.",
  },
  {
    id: "pkg-2",
    category: "Domestic",
    badge: "Best Seller",
    destination: "Kashmir Paradise",
    duration: "5 Nights / 6 Days",
    image: kashmirDalLake,
    highlights: ["Dal Lake Shikara Ride", "Gulmarg Gondola", "Pahalgam Valley", "Mughal Gardens"],
    description: "Discover the crown jewel of India — serene lakes, snow-capped mountains, and unforgettable valley views.",
  },
  {
    id: "pkg-3",
    category: "Domestic",
    badge: "Trending",
    destination: "Kerala Backwaters",
    duration: "5 Nights / 6 Days",
    image: keralaBackwaters,
    highlights: ["Houseboat Stay", "Alleppey Backwaters", "Munnar Hills", "Ayurvedic Spa"],
    description: "Drift through emerald backwaters on a luxury houseboat and unwind among misty hill stations.",
  },
  {
    id: "pkg-4",
    category: "Domestic",
    badge: "Heritage",
    destination: "Rajasthan Heritage",
    duration: "6 Nights / 7 Days",
    image: rajasthanUdaipurCityPalace,
    highlights: ["Heritage Hotel Stay", "Jaipur & Udaipur", "Desert Safari", "Cultural Shows"],
    description: "Palaces, forts, and desert dunes — experience the royal grandeur of Rajasthan.",
  },
  {
    id: "pkg-5",
    category: "Domestic",
    badge: "Adventure",
    destination: "Andaman Escape",
    duration: "5 Nights / 6 Days",
    image: andamanRadhanagarBeach,
    highlights: ["Havelock Island", "Radhanagar Beach", "Cellular Jail", "Snorkelling"],
    description: "Crystal-clear waters, island hopping, and tropical beaches in the Andaman paradise.",
  },
  {
    id: "pkg-6",
    category: "Domestic",
    badge: "Quick Trip",
    destination: "Weekend Getaways",
    duration: "1 Night / 2 Days",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    highlights: ["Quick Escapes", "Hill Stations", "Nature Retreats", "Customised Itinerary"],
    description: "Short and refreshing weekend breaks to nearby hill stations, nature retreats, and scenic destinations.",
  },
  {
    id: "pkg-7",
    category: "International",
    badge: "Hot Deal",
    destination: "Bali Bliss",
    duration: "5 Nights / 6 Days",
    image: baliUluwatuTemple,
    highlights: ["5-Star Resort", "Temple Tours", "Rice Terrace Treks", "Cooking Class"],
    description: "Gods, temples, and terraced rice fields — Bali is a feast for all the senses.",
  },
  {
    id: "pkg-8",
    category: "International",
    badge: "Trending",
    destination: "Dubai Delight",
    duration: "5 Nights / 6 Days",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80",
    highlights: ["Burj Khalifa Visit", "Desert Safari", "Dubai Mall & Fountain", "Dhow Cruise"],
    description: "Glittering skyscrapers, golden deserts, and luxury malls — Dubai is the ultimate modern escape.",
  },
  {
    id: "pkg-9",
    category: "International",
    badge: "Premium",
    destination: "Singapore Explorer",
    duration: "4 Nights / 5 Days",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&q=80",
    highlights: ["Gardens by the Bay", "Sentosa Island", "Universal Studios", "Marina Bay Sands"],
    description: "A gleaming city-state where futuristic architecture, multicultural food, and world-class attractions meet.",
  },
  {
    id: "pkg-10",
    category: "International",
    badge: "Luxury",
    destination: "Europe Discovery",
    duration: "9 Nights / 10 Days",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&q=80",
    highlights: ["Iconic Landmarks", "Multiple Countries", "Scenic Train Journeys", "Guided Tours"],
    description: "From the Eiffel Tower to the Swiss Alps — Europe's finest cities, landscapes, and cultures in one grand tour.",
  },
  {
    id: "pkg-11",
    category: "International",
    badge: "Best Seller",
    destination: "Thailand Tropical Escape",
    duration: "6 Nights / 7 Days",
    image: thailandGrandPalaceBangkok,
    highlights: ["Bangkok & Phuket", "Island Hopping", "Thai Massage", "Street Food Tour"],
    description: "Temples, islands, and street food — Thailand offers endless adventure and great value for every traveller.",
  },
  {
    id: "pkg-12",
    category: "International",
    badge: "Honeymoon",
    destination: "Maldives Honeymoon",
    duration: "4 Nights / 5 Days",
    image: maldivesResortIsland,
    highlights: ["Overwater Villa", "Private Beach", "Snorkelling", "All Inclusive"],
    description: "Turquoise lagoons, coral reefs, and overwater villas — the ultimate romantic island paradise.",
  },
];

export const hotelPackages = [
  {
    id: "hotel-1",
    name: "The Leela Palace",
    location: "Udaipur, Rajasthan",
    stars: 5,
    category: "Luxury",
    pricePerNight: "Rs18,000",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
    amenities: ["Infinity Pool", "Spa", "Fine Dining", "Lake View", "Concierge"],
    description: "A palace-turned-luxury hotel overlooking Lake Pichola with unmatched grandeur.",
  },
  {
    id: "hotel-2",
    name: "ITC Grand Bharat",
    location: "Delhi NCR",
    stars: 5,
    category: "Heritage",
    pricePerNight: "Rs22,000",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80",
    amenities: ["Golf Course", "3 Pools", "Kaya Kalp Spa", "Multiple Restaurants", "Butler"],
    description: "Set on 300 acres, this retreat blends modern luxury with India's rich heritage.",
  },
  {
    id: "hotel-3",
    name: "Zuri White Sands",
    location: "South Goa",
    stars: 5,
    category: "Beach Resort",
    pricePerNight: "Rs12,500",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80",
    amenities: ["Beachfront", "Water Sports", "Pool Bar", "Spa", "Live Music"],
    description: "Nestled between Varca and Cavelossim beaches — the essence of Goan luxury.",
  },
  {
    id: "hotel-4",
    name: "Taj Coral Reef",
    location: "Maldives",
    stars: 5,
    category: "Overwater Villa",
    pricePerNight: "Rs45,000",
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=600&q=80",
    amenities: ["Glass Floor Villa", "Private Pool", "Snorkelling", "Diving", "Private Butler"],
    description: "Overwater bungalows above one of the most pristine coral reefs in the Indian Ocean.",
  },
  {
    id: "hotel-5",
    name: "The Kumarakom Lake Resort",
    location: "Kerala",
    stars: 5,
    category: "Heritage Lake",
    pricePerNight: "Rs14,000",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80",
    amenities: ["Private Jetty", "Ayurveda Centre", "Backwater Views", "Infinity Pool", "Cooking Classes"],
    description: "A heritage property with thatched villas floating above Vembanad Lake.",
  },
  {
    id: "hotel-6",
    name: "Anantara Bophut",
    location: "Koh Samui, Thailand",
    stars: 5,
    category: "Island Resort",
    pricePerNight: "Rs20,000",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80",
    amenities: ["Private Pool Villas", "Thai Cooking", "Spa", "Water Sports", "Beach Club"],
    description: "A north-shore sanctuary with traditional Thai architecture and contemporary luxury.",
  },
];

export const services = [
  {
    id: "svc-1",
    icon: "FaPlane",
    title: "Flight Booking",
    description:
      "Domestic and international flight tickets across all major airlines — best fares, instant booking, and hassle-free travel.",
  },
  {
    id: "svc-2",
    icon: "FaHotel",
    title: "Hotel Bookings",
    description:
      "Domestic and international hotel bookings from budget stays to premium resorts with reliable end-to-end support.",
  },
  {
    id: "svc-3",
    icon: "FaPassport",
    title: "Visa Assistance",
    description:
      "End-to-end visa application support with documentation guidance, appointment booking, and smooth processing.",
  },
  {
    id: "svc-4",
    icon: "FaRoute",
    title: "Tour Packages",
    description:
      "Handpicked domestic and international holiday packages including weekend getaways and exclusive honeymoon packages.",
  },
  {
    id: "svc-5",
    icon: "FaCarSide",
    title: "Airport Transfers & Cabs",
    description:
      "Comfortable airport transfers, local cab services, and outstation rides for smooth and reliable door-to-door travel.",
  },
  {
    id: "svc-6",
    icon: "FaShieldAlt",
    title: "Travel Insurance & Forex",
    description:
      "Comprehensive travel insurance coverage and forex assistance for safe, worry-free international travel.",
  },
  {
    id: "svc-7",
    icon: "FaUsers",
    title: "MICE & Corporate Travel",
    description:
      "Complete corporate travel management, group tours, cruise bookings, and MICE event planning with end-to-end coordination.",
  },
];

export const testimonials = [
  {
    id: "t-1",
    name: "Priya Sharma",
    location: "Delhi",
    rating: 5,
    avatar: "PS",
    package: "Maldives Honeymoon Package",
    review:
      "Sky Enterprises made our honeymoon absolutely magical. Every detail was taken care of, from airport pickup to the surprise villa decoration. Highly recommend!",
  },
  {
    id: "t-2",
    name: "Rajesh Kumar",
    location: "Delhi",
    rating: 5,
    avatar: "RK",
    package: "Rajasthan Heritage Tour",
    review:
      "Traveling with my family of 8 to Rajasthan was smooth and comfortable. The team arranged heritage stays and handled every detail beautifully.",
  },
  {
    id: "t-3",
    name: "Ananya Singh",
    location: "Mumbai",
    rating: 5,
    avatar: "AS",
    package: "Kerala Backwaters",
    review:
      "The houseboat stay on the Kerala backwaters was a dream come true. The itinerary was perfectly paced and everything was coordinated seamlessly.",
  },
  {
    id: "t-4",
    name: "Vikram Agarwal",
    location: "Bangalore",
    rating: 5,
    avatar: "VA",
    package: "Bali Bliss Package",
    review:
      "Worth every rupee. The Bali trip exceeded our expectations, and the team stayed responsive on WhatsApp throughout. Sky Enterprises is truly reliable.",
  },
];

export const faqs = [
  {
    id: "faq-1",
    question: "How do I book a holiday package with Sky Enterprises?",
    answer:
      "Simply fill out our enquiry form, call us directly, or message us on WhatsApp. Our travel experts will get back to you quickly and help create the right itinerary.",
  },
  {
    id: "faq-2",
    question: "Do you offer customised tour packages?",
    answer:
      "Yes. All our packages can be customised for dates, duration, hotels, inclusions, and special requests based on your budget and preferences.",
  },
  {
    id: "faq-3",
    question: "What is the payment process?",
    answer:
      "We accept UPI, net banking, credit cards, debit cards, and bank transfers. Advance payment is required to confirm bookings, with the balance due before departure.",
  },
  {
    id: "faq-4",
    question: "Do you assist with visa applications?",
    answer:
      "Yes. We provide visa application support for many international destinations and help with documents, appointments, and submission guidance.",
  },
  {
    id: "faq-5",
    question: "Do you provide hotel, flight, and cab booking separately?",
    answer:
      "Yes. You can book domestic or international hotels, flights, visa services, cab transfers, travel insurance, forex, or complete holiday packages with us separately as needed.",
  },
  {
    id: "faq-6",
    question: "Do you organise group tours and corporate travel?",
    answer:
      "Yes. We handle group tours, family vacations, MICE events, corporate travel, and cruise bookings with complete end-to-end coordination.",
  },
];

export const contactInfo = {
  phone: "+91-9779997909",
  phone2: "+91-8929999949",
  whatsapp: "919779997909",
  whatsappMessage: "Hello! I'm interested in booking a holiday package with Sky Enterprises Tours & Travels. Please help me.",
  email: "info@skyenterprisess.in",
  email2: "sky.enterprises2208@gmail.com",
  emailSubject: "Holiday Package Enquiry - Sky Enterprises Tours & Travels",
  address: "123, MG Road, Delhi, India\nPlot No 1353, JLPL Industrial Park, Sector 82, Mohali\nBranch Office\nOffice No. 321, Block - D, Chandigarh City Centre, VIP Road, Zirakpur",
  hours: "Mon-Sat: 9:30 AM - 7:00 PM | Sun: 10:00 AM - 4:00 PM",
  mapUrl: "https://maps.google.com/?q=30.638210,76.819466",
};
