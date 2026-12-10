export type Category =
  | 'Motion graphics'
  | 'Documentarys'
  | 'React'
  | 'Talking Head'
  | 'Gameplay'
  | 'PNGTuber'

export const categories: Category[] = [
  'React',
  'Gameplay',
  'PNGTuber',
  'Documentarys',
  'Talking Head',
]

export type Video = {
  id: string
  title: string
  creator: string
  category: Category
  videoSrc: string
  thumbnail?: string
  portrait?: boolean
  details?: string[]
}

const defaultVideoDetails = [
  'Worked on motion graphics and quality control',
  'Made in 3 days',
]

export const listOneVideos: Video[] = [
  {
    id: '1',
    title: 'Best tools to edit more efficiently',
    creator: '',
    category: 'Talking Head',
    videoSrc: 'https://www.youtube.com/embed/utWXXa83hFA?si=dBiT8eCOP8zOa6TF',
    thumbnail: 'https://img.youtube.com/vi/utWXXa83hFA/hqdefault.jpg',
    details: ['Worked on motion graphics, sfx and quality control;', 'Done in 3 days;'],
  },
  {
    id: '2',
    title: 'I Gave AI $10,000 To Trade Crypto',
    creator: '(Made in collaboration with @krsvdedit on X)',
    category: 'Talking Head',
    videoSrc: '/assets/video2.mp4',
    thumbnail: '/assets/thumbbento.jpg',
    details: ['Worked on motion graphics and sfx;', 'Done in 3 days;', 'Made in collaboration with @krsvdedit on X;','1 revision;'],
  },
  {
    id: '3',
    title: 'The SIMPLEST day trading strategy',
    creator: '',
    category: 'Talking Head',
    videoSrc: 'https://www.youtube.com/embed/qcscpF6iZgc?si=Ubqc6nElIUEyfTp5',
    thumbnail: 'https://img.youtube.com/vi/qcscpF6iZgc/hqdefault.jpg',
    details: ['Done in 1 day;','0 revisions;'],
  },
  {
    id: '4',
    title: 'How To Start & Succeed On TikTok Shop in 2026',
    creator: '',
    category: 'Talking Head',
    videoSrc: 'https://www.youtube.com/embed/HsbHHhQgTbU?si=glbyk5Q7rDHP7Rw1',
    thumbnail: 'https://img.youtube.com/vi/HsbHHhQgTbU/hqdefault.jpg',
    details: ['Done in 2 days;','1 revision;'],
  },
  {
    id: '15',
    title: "From Dancer to Spider-Man | Tom Holland's full story",
    creator: '',
    category: 'Talking Head',
    videoSrc: 'https://www.youtube.com/embed/e_OuczZvVvg?si=79J-AymX_ar1QARv',
    thumbnail: 'https://img.youtube.com/vi/e_OuczZvVvg/hqdefault.jpg',
    details: ['Done in 5 days;','1 revision;'],
  },
]

// Lista 2: filtrável pelos botões de categoria.
export const listTwoVideos: Video[] = [
  {
    id: '5',
    title: 'The rise of NYC street racing',
    creator: '',
    category: 'Documentarys',
    videoSrc: '/assets/video5santytrial.mp4',
    portrait: false,
  },
  {
    id: '6',
    title: 'The Bentellect scandal',
    creator: '',
    category: 'Documentarys',
    videoSrc: '/assets/video6shin.mp4',
    portrait: false,
  },
  {
    id: '7',
    title: 'Looking for THE BEST account managers service you can find?',
    creator: '',
    category: 'Talking Head',
    videoSrc: '/assets/video7.mp4',
  },
  {
    id: '8',
    title: 'The TRUTH About Online Gurus',
    creator: '',
    category: 'Documentarys',
    videoSrc: '/assets/video81.mp4',
  },
  {
    id: '9',
    title: 'Minecraft but we have SUPERGUNS!',
    creator: '',
    category: 'Gameplay',
    videoSrc: '/assets/video72.mp4',
  },
  {
    id: '10',
    title: 'THE WORLDS MOST DISTURBING CULTS',
    creator: '',
    category: 'PNGTuber',
    videoSrc: '/assets/video8.mp4',
  },
  {
    id: '11',
    title: 'Look at what this woman did! / Bobdycam Analysis',
    creator: 'Seu canal',
    category: 'PNGTuber',
    videoSrc: '/assets/video9.mp4',
  },
  {
    id: '12',
    title: 'Esse carro é muito rápido! / Dirt Rally 2.0',
    creator: '',
    category: 'Gameplay',
    videoSrc: '/assets/video10.mp4',
  },
  {
    id: '13',
    title: 'INFINITE DAMAGE!',
    creator: 'Seu canal',
    category: 'Gameplay',
    videoSrc: '/assets/video11.mp4',
    portrait: true,
  },
  {
    id: '14',
    title: 'Trolling on APEX!',
    creator: '',
    category: 'Gameplay',
    videoSrc: '/assets/video12.mp4',
    portrait: true,
  },
]

export type ClientChannel = {
  channelUrl: string
  description: string
}

export type YouTubeClient = ClientChannel & {
  name: string
  avatarUrl: string
  subscriberCount: string | null
}

export const listThreeClients: ClientChannel[] = [
  { channelUrl: 'https://www.youtube.com/@Revmatchh', description: '' },
  { channelUrl: 'https://www.youtube.com/@fortheculturefx', description: '' },
  { channelUrl: 'https://www.youtube.com/@GavinHerman', description: '' },
  { channelUrl: 'https://www.youtube.com/@BentoBoi', description: '' },
  { channelUrl: 'https://www.youtube.com/@everfulwholesale', description: '' },
  { channelUrl: 'https://www.youtube.com/@tedybir', description: '' },
]

export const videos: Video[] = [...listOneVideos, ...listTwoVideos]
