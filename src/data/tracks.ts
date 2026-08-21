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

  // पावसाळी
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
  {
    id: 'h0E-PsR1-9I',
    title: 'ये रे घना ये रे घना',
    artist: 'Asha Bhosle • Aawaz Chandnyache',
    duration: 300,
    category: 'monsoon',
  },
  {
    id: 'oToZsqYvCOU',
    title: 'भिजून गेला वारा',
    artist: 'Irada Pakka • Siddharth Jadhav',
    duration: 275,
    category: 'monsoon',
  },
  {
    id: 'JLf2YK4Z_oc',
    title: 'अधीर मन झाले',
    artist: 'Shreya Ghoshal • Nilkanth Master • Ajay-Atul',
    duration: 310,
    category: 'monsoon',
  },
  {
    id: 'VYdWSp8pIjg',
    title: 'कधी तू',
    artist: 'Mumbai Pune Mumbai • Swapnil Joshi',
    duration: 280,
    category: 'monsoon',
  },
  {
    id: 'I1sDYBVc8sQ',
    title: 'मला वेड लागले',
    artist: 'Timepass • Ketaki Mategaonkar • Swapnil Bandodkar',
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
    id: 'Hu9NqmCwxSM',
    title: 'दृष्ट लागण्या जोगे सारे',
    artist: 'Suresh Wadkar • Reema Lagoo • Ajinkya Deo',
    duration: 290,
    category: 'classic',
  },
  {
    id: 'm1P4_4FaV64',
    title: 'हृदयी वसंत फुलताना',
    artist: 'Suresh Wadkar • Anuradha Paudwal • अशी ही बनवा बनवी',
    duration: 335,
    category: 'classic',
  },
  {
    id: 'xKgoLWQJTao',
    title: 'निशाणा तुला दिसला ना',
    artist: 'Anuradha Paudwal • Suresh Wadkar',
    duration: 280,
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
    id: '5b4oWSxEznU',
    title: 'हे चांदणे फुलांनी शिंपीत',
    artist: 'Anuradha Paudwal',
    duration: 295,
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
    id: 'SI4mz6Cah8o',
    title: 'दिसते मजला सुखचित्र नवे',
    artist: 'Anuradha Paudwal • Ashtavinayak',
    duration: 305,
    category: 'classic',
  },
  {
    id: 'yLpnrKFT5mI',
    title: 'दिस चार झाले मन',
    artist: 'Sagarika Music Marathi',
    duration: 260,
    category: 'classic',
  },
  {
    id: '53mC7jmyKq0',
    title: 'आनंद या जीवनाचा',
    artist: 'Namrata Shrirame',
    duration: 280,
    category: 'classic',
  },
  {
    id: 'lDV-ix25cCc',
    title: 'राजा ललकारी अशी दे',
    artist: 'Anuradha Paudwal • Suresh Wadkar',
    duration: 320,
    category: 'classic',
  },
  {
    id: 'RHU12UQqhQM',
    title: 'ही चाल तुरुतुरु',
    artist: 'Jaywant Kulkarni • Shanta Shelke',
    duration: 270,
    category: 'classic',
  },
  {
    id: 'ApkFNR7ZvY8',
    title: 'हा खेळ सावल्यांचा',
    artist: 'Mahendra Kapoor • Ha Khel Sawalyancha',
    duration: 305,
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
  {
    id: '5TMAOGI1ZPI',
    title: 'रेशमाच्या रेघांनी',
    artist: 'Asha Bhosle',
    duration: 285,
    category: 'classic',
  },
  {
    id: 'XzcdYefPCmY',
    title: 'वाटेवरी मोगरा (Acoustic)',
    artist: 'Swapnil Bandodkar',
    duration: 285,
    category: 'classic',
  },
  {
    id: 'DgCTNCPyrbM',
    title: 'ही वाट दूर जाते',
    artist: 'Asha Bhosle • Pt. Hridaynath Mangeshkar',
    duration: 300,
    category: 'classic',
  },
  {
    id: 'W2DGUX1xAks',
    title: 'मोगरा फुलला',
    artist: 'Lata Mangeshkar',
    duration: 290,
    category: 'classic',
  },
  {
    id: 'bAeAgVAjHck',
    title: 'मी डोलकर दर्याचा राजा',
    artist: 'Lata Mangeshkar',
    duration: 305,
    category: 'classic',
  },
  {
    id: 'U48UsBr3rH8',
    title: 'वाट पाहते पुणवेची',
    artist: 'Alka Kubal',
    duration: 280,
    category: 'classic',
  },
  {
    id: '0pYcGS6Qd0M',
    title: 'सूर तेच छेडिता',
    artist: 'Mahendra Kapoor • Apradh',
    duration: 295,
    category: 'classic',
  },
  {
    id: '4Jj4YcnW-8c',
    title: 'अश्विनी ये ना',
    artist: 'Gammat Jammat',
    duration: 270,
    category: 'classic',
  },
  {
    id: '1ddCNUcbESo',
    title: 'तिथे नांदते लक्ष्मी',
    artist: 'Marathi Classic • 1971',
    duration: 310,
    category: 'classic',
  },
  {
    id: '6n0axmeT2fE',
    title: 'रम्य ही स्वर्गाहून लंका',
    artist: 'Pt. Bhimsen Joshi • Swayamwar',
    duration: 320,
    category: 'classic',
  },
  {
    id: 'fB-phlSkJ4c',
    title: 'इंद्रायणी काठी',
    artist: 'Pt. Bhimsen Joshi',
    duration: 300,
    category: 'classic',
  },
  {
    id: 'NGZrXsxEozI',
    title: 'घेई छंद मकरंद',
    artist: 'Vidushi Asha Khadilkar • Natyageet',
    duration: 315,
    category: 'classic',
  },
  {
    id: 'E093uGN_yu0',
    title: 'तुझे गीत गाण्यासाठी',
    artist: 'Sudhir Phadke',
    duration: 285,
    category: 'classic',
  },
  {
    id: 'rfDIQXzp_7I',
    title: 'जिथे सागरा धरणी मिळते',
    artist: 'Suman Kalyanpur • Putra Vhava Aisa',
    duration: 295,
    category: 'classic',
  },
  {
    id: 'XZwi5u6iiS0',
    title: 'चांदणे शिंपीत जाशी (आशा)',
    artist: 'Asha Bhosle • Maharashtrachi Bhavdhara',
    duration: 280,
    category: 'classic',
  },
  {
    id: 'KttEjTKheW4',
    title: 'घेई छंद',
    artist: 'Shankar Mahadevan • Katyar Kaljat Ghusli',
    duration: 310,
    category: 'classic',
  },
  {
    id: '98ATMBiFC_I',
    title: 'हे सुरांनो चंद्रा व्हा',
    artist: 'Mahesh Kale',
    duration: 290,
    category: 'classic',
  },
  {
    id: 'u0NamXPsUDk',
    title: 'जरा जरा',
    artist: 'Arya Ambekar • Ti Saddhya Kay Karte',
    duration: 275,
    category: 'classic',
  },
  {
    id: 'y7IMX8ZehyM',
    title: 'तुझ्या माझ्या सवय',
    artist: 'Bela Shende • Sandeep-Saleel',
    duration: 285,
    category: 'classic',
  },
  {
    id: 'n2OKu2NxjXg',
    title: 'दिसू लागलीस तू',
    artist: 'Shrikanth Patil • Yogita Chavan • Gavthi',
    duration: 270,
    category: 'classic',
  },
  {
    id: '6mZUfcghsps',
    title: 'जिवलगा',
    artist: 'Nilesh Moharir',
    duration: 280,
    category: 'classic',
  },
]

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function formatWatch(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = Math.floor(seconds % 60)
  if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  return `${m}:${s.toString().padStart(2, '0')}`
}
