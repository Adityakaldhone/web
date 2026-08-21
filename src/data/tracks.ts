export type TrackCategory = 'ganpati' | 'monsoon' | 'classic'

export type Track = {
  id: string
  title: string
  artist: string
  duration: number
  category: TrackCategory
}

export const CATEGORIES: { id: 'all' | TrackCategory; label: string }[] = [
  { id: 'all', label: 'सर्व' },
  { id: 'ganpati', label: 'गणपती' },
  { id: 'monsoon', label: 'पावसाळी' },
  { id: 'classic', label: 'क्लासिक' },
]

export const TRACKS: Track[] = [
  // गणपती
  {
    id: 'lvtiy6szfwQ',
    title: 'सुखकर्ता दुखहर्ता',
    artist: 'Traditional • Ganpati Aarti',
    duration: 275,
    category: 'ganpati',
  },
  {
    id: 'gFr5p5AyuD0',
    title: 'सुखकर्ता दुखहर्ता (भक्ती)',
    artist: 'Marathi Devotional',
    duration: 300,
    category: 'ganpati',
  },
  {
    id: '4ncAlDhIfTw',
    title: 'सुखकर्ता — दुःखहर्ता आरती',
    artist: 'Ganpati Aarti Marathi',
    duration: 290,
    category: 'ganpati',
  },
  {
    id: 'DPH4r-nRNE0',
    title: 'मोरया मोरया',
    artist: 'Ajay-Atul • उलाढाल',
    duration: 280,
    category: 'ganpati',
  },
  {
    id: 'K9SzRhWpUb4',
    title: 'मंगलमूर्ती मोरया',
    artist: 'Adarsh Shinde • Swapnil Bandodkar • Amitraj',
    duration: 265,
    category: 'ganpati',
  },
  {
    id: 'RYqJ5w-GrfM',
    title: 'देवा श्री गणेशा',
    artist: 'Ajay-Atul • Agneepath',
    duration: 320,
    category: 'ganpati',
  },
  {
    id: 'Yuex2EnsGiY',
    title: 'जय गणेश देवा',
    artist: 'Anuradha Paudwal',
    duration: 310,
    category: 'ganpati',
  },
  {
    id: 'egz1xOLfKRA',
    title: 'गणराज रंगी नाचतो',
    artist: 'Lata Mangeshkar',
    duration: 295,
    category: 'ganpati',
  },
  {
    id: 'vVgz3Pg-EMs',
    title: 'शेंदूर लाल चढायो',
    artist: 'Ravindra Sathe • Vaastav',
    duration: 270,
    category: 'ganpati',
  },
  {
    id: 'fCeqlE0IdqA',
    title: 'आमच्या पप्पांनी गणपती आणला',
    artist: 'Mauli Music • Morya',
    duration: 255,
    category: 'ganpati',
  },
  {
    id: 'bo62sjQ0CmE',
    title: 'शेंदूर लाल चढायो अच्छा गजमुखको',
    artist: 'Ganesh Aarti',
    duration: 280,
    category: 'ganpati',
  },

  // पावसाळी / रात्रीचे सूर
  {
    id: 'en60_iC0u2M',
    title: 'जीव रंगला',
    artist: 'Ajay-Atul • Hariharan • Shreya Ghoshal',
    duration: 288,
    category: 'monsoon',
  },
  {
    id: '6-4wkNzePaQ',
    title: 'ओल्या सांजवेळी',
    artist: 'Bela Shende',
    duration: 275,
    category: 'monsoon',
  },
  {
    id: 'twMWmXp9mu4',
    title: 'वाटेवरी मोगरा',
    artist: 'Swapnil Bandodkar • Vaishali Samant',
    duration: 290,
    category: 'monsoon',
  },
  {
    id: '0zIlBFHjHy0',
    title: 'फुलाला सुगंध मातीचा',
    artist: 'Nilesh Moharir • Aniruddha Joshi • Kirti Killedar',
    duration: 280,
    category: 'monsoon',
  },
  {
    id: 'BEEynwW21jE',
    title: 'स्वप्नांच्या पलीकडले',
    artist: 'Nilesh Moharir • Title Track',
    duration: 245,
    category: 'monsoon',
  },
  {
    id: 'Ih9iqOQxkq4',
    title: 'घुंगराच्या तालावर',
    artist: 'Bela Shende • Priyatama',
    duration: 255,
    category: 'monsoon',
  },
  {
    id: 'C6vn9jefNj8',
    title: 'चांद तू नभातला',
    artist: 'Sumeet Raghavan • Sandook',
    duration: 265,
    category: 'monsoon',
  },

  // क्लासिक मराठी
  {
    id: 'Hp45RzOdNLs',
    title: 'पाहिले ना मी तुला',
    artist: 'Suresh Wadkar • Anil-Arun',
    duration: 320,
    category: 'classic',
  },
  {
    id: '2v_TyKTz94A',
    title: 'शतदा प्रेम करावे',
    artist: 'Arun Date • Yeshwant Deo • Mangesh Padgaonkar',
    duration: 310,
    category: 'classic',
  },
  {
    id: '2uXVX0r_zRo',
    title: 'सुन्या सुन्या मैफिलीत माझ्या',
    artist: 'Lata Mangeshkar • Umbartha',
    duration: 320,
    category: 'classic',
  },
  {
    id: 'OkNLme6dCsE',
    title: 'मी रात टाकली',
    artist: 'Lata Mangeshkar • Jait Re Jait',
    duration: 290,
    category: 'classic',
  },
  {
    id: 'vHZnbf6CeYE',
    title: 'ऐरणीच्या देवा तुला',
    artist: 'Lata Mangeshkar • Sadhi Mansa',
    duration: 300,
    category: 'classic',
  },
  {
    id: 'c0_hhjR0eTM',
    title: 'भरजरी ग पितांबरा',
    artist: 'Ashok Patki • Rucha Bondre • श्यामची आई',
    duration: 275,
    category: 'classic',
  },
  {
    id: 'SGZXkdpqLgM',
    title: 'फिटे अंधाराचे जाळे',
    artist: 'Sudhir Phadke • Asha Bhosle',
    duration: 315,
    category: 'classic',
  },
  {
    id: 'M5ICKRpqeR4',
    title: 'फुलाले रे क्षण माझे',
    artist: 'Asha Bhosle',
    duration: 270,
    category: 'classic',
  },
  {
    id: '2cU4c2zIPkM',
    title: 'चांदणे शिंपीत जाशी',
    artist: 'Hridaynath Mangeshkar',
    duration: 285,
    category: 'classic',
  },
  {
    id: 'RlfJ4_gwSoA',
    title: 'झाल्या तिनी सांजा',
    artist: 'Usha Mangeshkar • Tumcha Aamcha Jamla',
    duration: 295,
    category: 'classic',
  },
  {
    id: 'AONwrJRCt7A',
    title: 'दिस जातील दिस येतील',
    artist: 'Asha Bhosle • Suresh Wadkar • Shapit',
    duration: 310,
    category: 'classic',
  },
]

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}
