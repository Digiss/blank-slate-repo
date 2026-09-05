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
}

export const listOneVideos: Video[] = [
  {
    id: '1',
    title: 'Best tools to edit more efficiently',
    creator: '',
    category: 'Talking Head',
    videoSrc: '/assets/video1.mp4',
    thumbnail: '/assets/thumbgavin.png',
  },
  {
    id: '2',
    title: 'I Gave AI $10,000 To Trade Crypto',
    creator: '(Made in collaboration with @krsvdedit on X)',
    category: 'Talking Head',
    videoSrc: '/assets/video2.mp4',
  },
  {
    id: '3',
    title: 'The Best Way to Scale Your Agency in 2026',
    creator: '',
    category: 'Talking Head',
    videoSrc: '/assets/video3.mp4',
    thumbnail: '/assets/thumbsamu.png',
  },
  {
    id: '4',
    title: 'How I Got From 0 To $100,000 Reselling Products',
    creator: '',
    category: 'Talking Head',
    videoSrc: '/assets/video1GURU.mp4',
    thumbnail: '/assets/thumbguru.png',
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

export const videos: Video[] = [...listOneVideos, ...listTwoVideos]
