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
  'PNGTuber'
]

export type Video = {
  id: string
  title: string
  creator: string
  category: Category
  videoSrc: string
  portrait?: boolean
}

export const listOneVideos: Video[] = [
  {
    id: '1',
    title: '',
    creator: '',
    category: 'Talking Head',
    videoSrc: '/assets/video1.mp4',
  },
  {
    id: '2',
    title: '',
    creator: '',
    category: 'Documentarys',
    videoSrc: '/assets/video2.mp4',
  },
  {
    id: '3',
    title: '',
    creator: '',
    category: 'Documentarys',
    videoSrc: '/assets/video3.mp4',
  },
  {
    id: '4',
    title: '',
    creator: '',
    category: 'Documentarys',
    videoSrc: '/assets/video4.mp4',
  },
]

// Lista 2: filtrável pelos botões de categoria.
export const listTwoVideos: Video[] = [
  {
    id: '5',
    title: 'HOLY ragebait!',
    creator: '',
    category: 'Gameplay',
    videoSrc: '/assets/video5.mp4',
    portrait: true,
  },
  {
    id: '6',
    title: 'YES WE WONNN',
    creator: '',
    category: 'Gameplay',
    videoSrc: '/assets/video6.mp4',
    portrait: true,
  },
  {
    id: '7',
    title: 'Minecraft but we have SUPERGUNS!',
    creator: '',
    category: 'Gameplay',
    videoSrc: '/assets/video7.mp4',
  },
  {
    id: '8',
    title: 'THE WORLDS MOST DISTURBING CULTS',
    creator: '',
    category: 'PNGTuber',
    videoSrc: '/assets/video8.mp4',
  },
  {
    id: '9',
    title: 'Look at what this woman did! / Bobdycam Analysis',
    creator: 'Seu canal',
    category: 'PNGTuber',
    videoSrc: '/assets/video9.mp4',
  },
  {
    id: '10',
    title: 'Esse carro é muito rápido! / Dirt Rally 2.0',
    creator: '',
    category: 'Gameplay',
    videoSrc: '/assets/video10.mp4',
  },
]

export const videos: Video[] = [...listOneVideos, ...listTwoVideos]
