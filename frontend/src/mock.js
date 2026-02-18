// Mock data for Talk With Vijay website

export const mockVideos = [
  {
    id: 1,
    title: "क्या सरकारी नौकरी बेहतर है? | Public Opinion",
    thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
    category: "job",
    views: "125K",
    uploadDate: "2024-12-15",
    youtubeUrl: "https://youtube.com"
  },
  {
    id: 2,
    title: "Students की सबसे बड़ी परेशानी क्या है? | Street Interview",
    thumbnail: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
    category: "students",
    views: "89K",
    uploadDate: "2024-12-10",
    youtubeUrl: "https://youtube.com"
  },
  {
    id: 3,
    title: "शादी में सबसे मजेदार क्या होता है? | Funny Reactions",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    category: "funny",
    views: "210K",
    uploadDate: "2024-12-08",
    youtubeUrl: "https://youtube.com"
  },
  {
    id: 4,
    title: "Social Media की असलियत | Public Reactions",
    thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
    category: "social",
    views: "156K",
    uploadDate: "2024-12-05",
    youtubeUrl: "https://youtube.com"
  },
  {
    id: 5,
    title: "Engineering vs Medical - कौन बेहतर? | Student Views",
    thumbnail: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80",
    category: "students",
    views: "178K",
    uploadDate: "2024-12-01",
    youtubeUrl: "https://youtube.com"
  },
  {
    id: 6,
    title: "Job Interview की सच्चाई | Real Experiences",
    thumbnail: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80",
    category: "job",
    views: "143K",
    uploadDate: "2024-11-28",
    youtubeUrl: "https://youtube.com"
  },
  {
    id: 7,
    title: "College Life के मजेदार पल | Funny Stories",
    thumbnail: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80",
    category: "funny",
    views: "192K",
    uploadDate: "2024-11-25",
    youtubeUrl: "https://youtube.com"
  },
  {
    id: 8,
    title: "देश की सबसे बड़ी समस्या क्या है? | Public Opinion",
    thumbnail: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80",
    category: "social",
    views: "234K",
    uploadDate: "2024-11-20",
    youtubeUrl: "https://youtube.com"
  }
];

export const featuredVideos = mockVideos.slice(0, 3);
export const latestVideos = mockVideos.slice(0, 4);

export const categories = [
  { id: "all", label: "सभी", value: "all" },
  { id: "job", label: "नौकरी", value: "job" },
  { id: "students", label: "छात्र", value: "students" },
  { id: "funny", label: "मजेदार", value: "funny" },
  { id: "social", label: "सामाजिक", value: "social" }
];

export const testimonials = [
  {
    id: 1,
    name: "राहुल शर्मा",
    city: "दिल्ली",
    opinion: "बहुत अच्छा channel है! असली लोगों की असली बात सुनने को मिलती है।"
  },
  {
    id: 2,
    name: "प्रिया पटेल",
    city: "मुंबई",
    opinion: "Vijay bhai का content बहुत relatable है। हर video में कुछ नया सीखने को मिलता है।"
  },
  {
    id: 3,
    name: "अमित कुमार",
    city: "बेंगलुरु",
    opinion: "Public की राय जानना अच्छा लगता है। Keep making such content!"
  }
];

export const stats = [
  { label: "Videos", value: "200+", icon: "video" },
  { label: "Subscribers", value: "50K+", icon: "users" },
  { label: "Views", value: "5M+", icon: "eye" },
  { label: "Cities Covered", value: "25+", icon: "map" }
];
