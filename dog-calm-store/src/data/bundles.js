// Bundle hero lifestyle photos (calm dogs, premium home settings)
export const BUNDLE_PHOTOS = {
  b1: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=400&fit=crop&q=80',
  b2: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&h=400&fit=crop&q=80',
  b3: 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?w=600&h=400&fit=crop&q=80',
  b4: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&h=400&fit=crop&q=80',
  b5: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&h=400&fit=crop&q=80',
}

export const bundles = [
  // ── 1. Separation Anxiety Support Kit ─────────────────────────────────────
  {
    id: 'b1',
    name: 'Separation Anxiety Support Kit',
    slug: 'separation-anxiety-kit',
    tagline: 'For dogs who struggle when left alone',
    description:
      'A complete multi-layered kit for dogs with separation anxiety. Combines the immediate comfort of pressure therapy, continuous in-home pheromone calming, and a soothing plush companion — supporting your dog from every angle.',
    productIds: [1, 20, 2],
    includes: [
      'Thundershirt Anxiety Jacket',
      'ADAPTIL Calm Diffuser Starter 48ml',
      'KONG Comfort Pups Boss Small',
    ],
    price: 249.95,
    originalPrice: 282.85,
    savings: 32.90,
    savingsPct: 12,
    badge: 'Most Popular',
    badgeClass: 'bg-sky-600 text-white',
    bestFor: 'Dogs who bark, pace or become distressed when left alone',
    photo: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=400&fit=crop&q=80',
  },

  // ── 2. New Puppy Calm Starter Kit ─────────────────────────────────────────
  {
    id: 'b2',
    name: 'New Puppy Calm Starter Kit',
    slug: 'puppy-calm-starter-kit',
    tagline: 'The perfect welcome home kit for your new puppy',
    description:
      'Give your new puppy the most settled first weeks possible. The KONG comfort companion provides reassurance at night, the ADAPTIL Junior collar replicates mother\'s pheromones continuously, and the gentle botanical spritzer creates a calm sleeping environment.',
    productIds: [2, 17, 15],
    includes: [
      'KONG Comfort Pups Boss Small',
      'ADAPTIL Calm Collar Junior',
      'Fido Pup & Kit Spritzer 125ml',
    ],
    price: 129.95,
    originalPrice: 150.85,
    savings: 20.90,
    savingsPct: 14,
    badge: 'Puppy Essential',
    badgeClass: 'bg-sky-100 text-sky-700',
    bestFor: 'New puppies, the first weeks at home, overnight settling',
    photo: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&h=400&fit=crop&q=80',
  },

  // ── 3. Calm Home Essentials Bundle ────────────────────────────────────────
  {
    id: 'b3',
    name: 'Calm Home Essentials Bundle',
    slug: 'calm-home-essentials',
    tagline: 'Everything you need for a calmer home environment',
    description:
      'Create a continuously calm home environment with three proven approaches. The ADAPTIL diffuser provides ongoing pheromone support, veterinary-formulated chews support the calm from the inside, and the botanical spray helps reset the environment before anxious moments.',
    productIds: [20, 10, 12],
    includes: [
      'ADAPTIL Calm Diffuser Starter 48ml',
      'Thunder Wunder Dog Chews 190g',
      'Dog By Dr Lisa Calm Spray 125ml',
    ],
    price: 209.95,
    originalPrice: 242.85,
    savings: 32.90,
    savingsPct: 14,
    badge: null,
    badgeClass: null,
    bestFor: 'Generally anxious dogs, reactive dogs, multi-dog households',
    photo: 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?w=600&h=400&fit=crop&q=80',
  },

  // ── 4. Gentle Everyday Calm Bundle ────────────────────────────────────────
  {
    id: 'b4',
    name: 'Gentle Everyday Calm Bundle',
    slug: 'gentle-everyday-calm',
    tagline: 'A simple daily routine for calmer, happier dogs',
    description:
      'Build a gentle daily calm routine for your dog. Vet-recommended calming chews support the nervous system from within, the KONG Lick Spinz creates a calming enrichment ritual, and the botanical bandana provides all-day support wherever your dog goes.',
    productIds: [10, 5, 30],
    includes: [
      'Thunder Wunder Dog Chews 190g',
      'KONG Lick Spinz Small',
      'Pet Relax Bandana Kit',
    ],
    price: 104.95,
    originalPrice: 122.85,
    savings: 17.90,
    savingsPct: 15,
    badge: 'Daily Routine',
    badgeClass: 'bg-sky-50 text-sky-600 border border-sky-200',
    bestFor: 'Mildly anxious dogs, reactive dogs, daily enrichment routines',
    photo: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&h=400&fit=crop&q=80',
  },

  // ── 5. Complete Comfort Bundle ────────────────────────────────────────────
  {
    id: 'b5',
    name: 'Complete Comfort Bundle',
    slug: 'complete-comfort-bundle',
    tagline: 'The most comprehensive calming support we offer',
    description:
      'Our most complete calming kit for dogs with significant anxiety. Combines pressure therapy, a clinically proven pheromone collar that travels everywhere with your dog, a soothing comfort companion, and vet-recommended calming chews for full-spectrum support.',
    productIds: [1, 18, 2, 10],
    includes: [
      'Thundershirt Anxiety Jacket',
      'ADAPTIL Calm Collar Small 45cm',
      'KONG Comfort Pups Boss Small',
      'Thunder Wunder Dog Chews 190g',
    ],
    price: 269.95,
    originalPrice: 312.80,
    savings: 42.85,
    savingsPct: 14,
    badge: 'Best Value',
    badgeClass: 'bg-sky-600 text-white',
    bestFor: 'Dogs with moderate to high anxiety across multiple triggers',
    photo: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&h=400&fit=crop&q=80',
  },
]
