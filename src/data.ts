import { Dentist, Service, BlogArticle } from './types';

export const DENTISTS: Dentist[] = [
  {
    id: 'dr-liuz-smith',
    name: 'Dr. Liuz Smith',
    role: 'Specialist Prosthodontist & Oral Surgeon',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlvLEYxzQl1JhZbAylbFSFr2fefgPepH0-qYk-1qHe2fild6d--Wrj4gpxHVlExehbJxwGgEgpFbuK8eFh-xysMvBBVH0j9ezREce9-ZwXGss-ihj8jiHqldFbYxZySSDoW9E-rCw3UCyA8tnC403PIn6X7vEhgxF11puMoMZ0pt9coB8I5Wkedc786nqzEVgjAHoVkdiu7HfWKj_x443jG-UA13Lhns01dN99Co6Rc3Ley4VUHN5XIG2Nw8MrtaFAn3_mwP67TY68',
    bio: 'Dr. Liuz Smith has over 14 years of specialized experience in dental implants, prosthetics, and advanced oral reconstruction. He is passionate about restoring both aesthetic brilliance and full functionality to his patients.',
    specialties: ['Dental Implants', 'Oral Surgery', 'Full Mouth Reconstruction'],
    rating: 4.9
  },
  {
    id: 'dr-koz-uron',
    name: 'Dr. Koz Uron',
    role: 'Cosmetic Dentist & Gold Invisalign Provider',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJnxUcc0gWq8EAG3XQnBmaYVIWXBWvtlB3rIzQVor8V_n5asbXOrgqwaHbsUJKOj4NjY4HT4LsJaOIHVNcyNFRvt_gCUk8ffJhfSem6ETC5JIGxlu7-6BFt_lhlOeNdL-J53vp0KAWDmx9MUo2-eBH65ZaYglo2ZeXMiwj1odOTyk-jOKGpAwqu4Vywvx7VOYGDbH3sG9zE02VPFgJOS7YBwMXFBHehxyWFesei4HShnxsJ-BXJ0c7EY54GeeqtLIvh88lTfsn_5Xu',
    bio: 'Dr. Koz Uron specializes in state-of-the-art cosmetic enhancements, smile design parameters, and modern orthodontic alignment using Invisalign. He works with absolute precision to curate beautiful, natural-looking smiles.',
    specialties: ['Cosmetic Smile Makeover', 'Teeth Whitening', 'Invisalign Orthodontics'],
    rating: 4.8
  },
  {
    id: 'dr-daulo-sh',
    name: 'Dr. Daulo Sh',
    role: 'Pediatric & Family Dental Care Consultant',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6KbF1-fNxMK9JFll6zGn2CdaZbBe5L-fvzJlkoo3-5SX2UHLZsCdadigaNXlTeKGeFVEIsRZ5WfWXTAgR5NW0_8MilffTdxESql6vewuD0m72-yo5oIkcW3jTygcnMJQFyYnsVmmmPIqvrW3kGxt-Q6ITHDTT34FZ5zYgGL_aQOnhTNe3NtlCQvksfnWryw72WXxUWgtPAVYRZlxJ6TkDiMT40k3j9kzaCZKzLeSN9vKespVc-sZ5oN_mjJdLWgRTEWLA_JtuyfRm',
    bio: 'Dr. Daulo Sh is widely known for his friendly, calming, and reassuring approach, which completely alleviates dental anxiety in young patients and families. His clinical ethos focuses on preventive and restorative dentistry.',
    specialties: ['Pediatric Dentistry', 'Preventive Treatments', 'Endodontics & Restorations'],
    rating: 4.9
  }
];

export const SERVICES: Service[] = [
  {
    id: 'cosmetic-dentistry',
    slug: 'cosmetic',
    title: 'Cosmetic Dentistry',
    shortDesc: 'Custom smile makeovers, veneers, and bonding by expert specialists.',
    longDesc: 'Our luxury cosmetic treatments utilize state-of-the-art technology to address chipped, stained, or misaligned teeth. Through custom material selections and computerized smile design parameters, we construct incredibly lifelike teeth enhancements.',
    duration: '2-4 Sessions (varies)',
    estimatedCost: '$500 - $3,000',
    iconName: 'Smile'
  },
  {
    id: 'teeth-whitening',
    slug: 'whitening',
    title: 'Teeth Whitening',
    shortDesc: 'Professional whitening for bright, glowing smiles and clean confidence.',
    longDesc: 'Experience advanced laser whitening that lifts enamel discoloration up to 8 shades in just a single-hour appointment. Completely safe for gums, using premium neutralizing desensitizers.',
    duration: '1 Hour Session',
    estimatedCost: '$350 - $600',
    iconName: 'Sparkles'
  },
  {
    id: 'dental-implants',
    slug: 'implants',
    title: 'Dental Implants',
    shortDesc: 'Permanent, natural-looking structural solutions for missing teeth.',
    longDesc: 'Highly durable biocompatible titanium fixtures fused directly into your bone layer, finished with a customized porcelain crown. Restores original biting dynamics and elegant symmetry.',
    duration: '3 - 6 Months process',
    estimatedCost: '$1,500 - $3,000 per tooth',
    iconName: 'ShieldAlert'
  },
  {
    id: 'invisalign',
    slug: 'invisalign',
    title: 'Invisalign Aligners',
    shortDesc: 'Virtually invisible removable braces customized for optimal oral alignment.',
    longDesc: 'Straighten your teeth seamlessly using high-grade medical polymer trays generated dynamically through 3D intraoral scans. Fully removable during meals and completely clear to visual notice.',
    duration: '12 - 18 Months',
    estimatedCost: '$3,500 - $5,500',
    iconName: 'Activity'
  },
  {
    id: 'root-canal',
    slug: 'root-canal',
    title: 'Root Canal Treatment',
    shortDesc: 'Painless microscopic pulp salvage and nerve stabilization under anesthetic.',
    longDesc: 'Therapy aimed at cleaning and saving infected tooth chambers, maintaining the real tooth structure instead of removal. Done under absolute local block with microscopic guidance.',
    duration: '1 - 2 Sessions',
    estimatedCost: '$800 - $1,200',
    iconName: 'Activity'
  },
  {
    id: 'pediatric-dentistry',
    slug: 'pediatric',
    title: 'Pediatric Dentistry',
    shortDesc: 'Specialized preventive treatment and fluoride coatings for young children.',
    longDesc: 'Anxiety-free clinical environment focused on child habit molding, gentle plaque monitoring, orthodontic interceptors, and high-quality teeth sealants for cavities prevention.',
    duration: '30 - 45 Mins per visit',
    estimatedCost: '$150 - $300',
    iconName: 'Users'
  },
  {
    id: 'dental-veneers',
    slug: 'veneers',
    title: 'Dental Veneers',
    shortDesc: 'Ultra-thin custom porcelain laminate shields for supreme luster and shape.',
    longDesc: 'Individually constructed micro-thin shells bonded securely over the front face of teeth. Perfect answer for deep internal stains, micro-spacings, or minor shape non-uniformities.',
    duration: '2 - 3 Sessions',
    estimatedCost: '$1,000 - $2,000 per tooth',
    iconName: 'Layers'
  },
  {
    id: 'emergency-care',
    slug: 'emergency',
    title: 'Emergency Care',
    shortDesc: 'Urgent response for dental trauma, crown failures, or extreme tooth pain.',
    longDesc: 'Immediate call-ahead service prioritizing emergency patients suffering from broken teeth, avulsed crowns, or persistent acute infections. Full pain-reduction therapy on the spot.',
    duration: 'Immediate Response',
    estimatedCost: 'Varies by emergency',
    iconName: 'AlertTriangle'
  },
  {
    id: 'smile-makeover',
    slug: 'makeover',
    title: 'Smile Makeover',
    shortDesc: 'Comprehensive combination therapy to rebuild full aesthetic alignment.',
    longDesc: 'A multidisciplinary approach involving veneers, aligners, gums reshaping, and lightning treatments to re-architect your smile based on custom digital golden-ratio mapping.',
    duration: '2 - 4 Sessions',
    estimatedCost: '$5,000 - $15,000',
    iconName: 'Heart'
  }
];

export const BLOGS: BlogArticle[] = [
  {
    id: 'b1',
    title: 'How Technology is Revolutionizing Pain-Free Dentistry',
    excerpt: 'Explore how advanced intraoral cameras, 3D printing, and microscopic precision are shaping comfortable clinical experiences.',
    content: 'For decades, visiting the dentist was characterized by a sense of foreboding, mainly due to primitive equipment and manual techniques. Today, Mithra’s Dental S is utilizing premium medical developments to redefine this narrative. With laser dentistry, computerized diagnostics, and micro-fine instruments, procedures that previously took hours are completed with perfect pain-free accuracy in a matter of minutes. By combining digital scans with high-tech materials, we guarantee a bespoke restoration that aligns precisely with your jaw geometries.',
    category: 'Innovation',
    readTime: '4 min read',
    date: 'June 10, 2026'
  },
  {
    id: 'b2',
    title: 'The Clear Aligners Advantage: Is Invisalign Right for You?',
    excerpt: 'A comprehensive visual guide breaking down custom aligners, hygiene protocols, and treatment timeline comparisons.',
    content: 'Orthodontic therapy has evolved far beyond traditional silver wires. For adults and young professionals, Invisalign offers a highly pristine, invisible, and removable method to correct crossbites, spacing, and crowding. Because aligners can be removed easily, patients maintain excellent periodontal hygiene without risking trapped food or decay. Discover how digital golden-ratio modeling helps Dr. Koz Uron visualize your complete treatment progress before the first tray is even forged.',
    category: 'Guides',
    readTime: '6 min read',
    date: 'May 28, 2026'
  },
  {
    id: 'b3',
    title: 'Essential Oral Hygiene Habits Your Brush Alone Can’t Replicate',
    excerpt: 'Uncover the facts of dental plaque, active water flossing, and protective fluoride routines for life-long dental roots.',
    content: 'Many patients assume brushing twice daily is a complete shield against periodontitis. However, the bristles of standard manual brushes cannot penetrate tight interdental contact gaps. Incorporating micro-jet water flosset methods, tongue monitoring, and pH-balancing rinses is crucial to keep plaque biofilm from consolidating. Learn how minor tweaks in your daily dental schedule can save thousands in future restorative work.',
    category: 'Oral Health',
    readTime: '3 min read',
    date: 'April 15, 2026'
  }
];
