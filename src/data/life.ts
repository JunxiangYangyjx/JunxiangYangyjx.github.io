import { spotifyPlaylistTracks } from './spotifyTracks';

export type LifeItem = {
  title: string;
  titleEn?: string;
  category: string;
  categoryEn?: string;
  summary: string;
  summaryEn?: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  coverImage?: string;
  coverAlt?: string;
  spotifyEmbedUrl?: string;
  spotifyUrl?: string;
  tracks?: readonly {
    title: string;
    artist: string;
    duration?: string;
    note?: string;
    tags?: string[];
  }[];
  externalLink?: string;
};

export const lifeCategories = [
  {
    slug: 'music',
    title: '音乐',
    titleEn: 'Music',
    summary: '记录最近常听的专辑、歌单和现场体验。',
    summaryEn: 'Albums, playlists, and live music moments I keep coming back to.',
    accent: '听觉',
    accentEn: 'Audio'
  },
  {
    slug: 'gallery',
    title: '照片墙',
    titleEn: 'Gallery',
    summary: '保存旅行、校园、城市和日常片段。',
    summaryEn: 'Snapshots from travels, campus days, cities, and everyday life.',
    accent: '影像',
    accentEn: 'Photos'
  },
  {
    slug: 'with-her',
    title: 'With her',
    titleEn: 'With her',
    summary: '单独保存一些两个人一起走过的片段。',
    summaryEn: 'A quiet corner for moments and memories shared together.',
    accent: '陪伴',
    accentEn: 'Together'
  },
  {
    slug: 'games',
    title: '游戏',
    titleEn: 'Games',
    summary: '整理喜欢的游戏、机制、叙事和体验笔记。',
    summaryEn: 'Favorite games, mechanics, storytelling, and play notes.',
    accent: '互动',
    accentEn: 'Play'
  },
  {
    slug: 'software',
    title: '软件',
    titleEn: 'Software',
    summary: '整理个人做过的软件、小工具、Codex skill、研究代码和开源项目。',
    summaryEn: 'Personal apps, utilities, Codex skills, research code, and open-source projects.',
    accent: '代码',
    accentEn: 'Code'
  },
  {
    slug: 'anime',
    title: '动漫',
    titleEn: 'Anime',
    summary: '收集推荐作品、短评和个人观看记录。',
    summaryEn: 'Recommended series, brief reviews, and personal watch logs.',
    accent: '推荐',
    accentEn: 'Picks'
  }
];

export const lifeItems: Record<string, LifeItem[]> = {
  music: [
    {
      title: 'YJX',
      titleEn: 'YJX',
      category: '音乐',
      categoryEn: 'Music',
      summary: '我的 Spotify 歌单入口。首屏保留自定义展示，真实播放交给 Spotify；下面会逐步整理常听歌曲和简短备注。',
      summaryEn: 'My Spotify playlist hub. The hero stays custom-styled while playback runs through Spotify, followed by the full searchable track list below.',
      tags: ['Spotify', 'Playlist', 'Daily'],
      coverImage: 'https://mosaic.scdn.co/300/ab67616d00001e02384850c46c22b0685d6def6fab67616d00001e02a8fba2c2b6f814544da279d1ab67616d00001e02e192db03c0db78e0eead6114ab67616d00001e02fb3a0ed02a87b110cdb6d391',
      coverAlt: 'Spotify playlist cover for YJX',
      spotifyEmbedUrl: 'https://open.spotify.com/embed/playlist/34u7oFUYhJQX4kX4YziEz6?utm_source=oembed',
      spotifyUrl: 'https://open.spotify.com/playlist/34u7oFUYhJQX4kX4YziEz6?si=358a09d682964cad',
      tracks: spotifyPlaylistTracks
    }
  ],
  gallery: [
    {
      title: 'NTU 路上的朋友们',
      titleEn: 'Friends on the Way Around NTU',
      category: '照片墙',
      categoryEn: 'Gallery',
      summary: '出行路上的合照，适合放在照片墙里作为生活片段。',
      summaryEn: 'A group snapshot taken on the road with friends, saved as an everyday memory.',
      tags: ['Friends', 'NTU', 'Daily'],
      image: '/images/life/gallery/ntu-friends.jpg',
      imageAlt: '朋友们在车上的合照'
    },
    {
      title: 'PolyU 片段',
      titleEn: 'A Moment at PolyU',
      category: '照片墙',
      categoryEn: 'Gallery',
      summary: '在香港留下的一张轻松合照，记录一次校园与城市之间的停留。',
      summaryEn: 'A relaxed photo taken in Hong Kong, capturing a brief stop between campus and the city.',
      tags: ['Hong Kong', 'PolyU', 'Memory'],
      image: '/images/life/gallery/polyu-dessert.jpg',
      imageAlt: '在餐厅里的合照'
    },
    {
      title: '晚餐合照',
      titleEn: 'Dinner with Friends',
      category: '照片墙',
      categoryEn: 'Gallery',
      summary: '和朋友一起吃饭时随手拍下的日常。',
      summaryEn: 'A casual photo captured over dinner with friends.',
      tags: ['Dinner', 'Friends', 'Daily'],
      image: '/images/life/gallery/dinner-with-friend.jpg',
      imageAlt: '和朋友晚餐时的合照'
    }
  ],
  'with-her': [
    {
      title: '靠在一起的瞬间',
      titleEn: 'Leaning Close',
      category: 'With her',
      categoryEn: 'With her',
      summary: '一起拍照时留下的安静片段。',
      summaryEn: 'A quiet moment captured while taking photos together.',
      tags: ['Memory', 'Together'],
      image: '/images/life/with-her/with-her-wall-heart.jpg',
      imageAlt: '两个人靠在一起的合照'
    },
    {
      title: '海边自拍',
      titleEn: 'Seaside Selfie',
      category: 'With her',
      categoryEn: 'With her',
      summary: '有海风和傍晚光线的一张合照。',
      summaryEn: 'A photo with the sea breeze and late-afternoon light.',
      tags: ['Seaside', 'Travel'],
      image: '/images/life/with-her/with-her-seaside.jpg',
      imageAlt: '两个人在海边的自拍'
    },
    {
      title: '比心',
      titleEn: 'Heart Pose',
      category: 'With her',
      categoryEn: 'With her',
      summary: '很直接也很可爱的留念。',
      summaryEn: 'A simple, sweet keepsake.',
      tags: ['Together', 'Photo'],
      image: '/images/life/with-her/with-her-heart-pose.jpg',
      imageAlt: '两个人一起比心的合照'
    },
    {
      title: '城市草坪',
      titleEn: 'City Lawn',
      category: 'With her',
      categoryEn: 'With her',
      summary: '城市天际线前的一张日常合照。',
      summaryEn: 'An everyday photo against the city skyline.',
      tags: ['City', 'Singapore', 'Memory'],
      image: '/images/life/with-her/with-her-city-lawn.jpg',
      imageAlt: '两个人在城市草坪前的合照'
    }
  ],
  games: [
    {
      title: '喜欢的游戏占位条目',
      titleEn: 'Favorite Games (Placeholder)',
      category: '游戏',
      categoryEn: 'Games',
      summary: '可以记录游戏名、平台、推荐理由、喜欢的机制或截图。',
      summaryEn: 'Space for recording game titles, platforms, recommendations, favorite mechanics, or screenshots.',
      tags: ['Game', 'Review']
    },
    {
      title: '机制与叙事笔记',
      titleEn: 'Mechanics & Narrative Notes',
      category: '游戏',
      categoryEn: 'Games',
      summary: '如果你想写得更深入，可以未来扩展成单独详情页。',
      summaryEn: 'Ready to expand into dedicated long-form notes whenever deeper write-ups are added.',
      tags: ['Design', 'Story']
    }
  ],
  software: [
    {
      title: 'DeskTask',
      titleEn: 'DeskTask',
      category: '桌面软件',
      categoryEn: 'Desktop App',
      summary: '一个 Windows 桌面任务面板，基于 PySide6 / Qt 构建，支持紧凑悬浮窗口、任务快速编辑和本地提醒。',
      summaryEn: 'A Windows desktop task panel built with PySide6 / Qt, supporting a compact floating window, quick task editing, and local reminders.',
      tags: ['Python', 'PySide6', 'Qt', 'Windows', 'Desktop App'],
      externalLink: 'https://github.com/JunxiangYangyjx/DeskTask'
    },
    {
      title: 'Paper Review Comments Skill',
      titleEn: 'Paper Review Comments Skill',
      category: 'Codex Skill',
      categoryEn: 'Codex Skill',
      summary: '一个用于辅助论文审稿的 Codex skill，可生成结构化 review data、HTML evidence 页面和英文 copy-ready comments。',
      summaryEn: 'A Codex skill for assisting peer review, generating structured review data, HTML evidence pages, and copy-ready English review comments.',
      tags: ['Python', 'HTML', 'Codex Skill', 'Paper Review'],
      externalLink: 'https://github.com/JunxiangYangyjx/codex-paper-review-comments-skill'
    },
    {
      title: 'FEM Simulation of HPT Coupler',
      titleEn: 'FEM Simulation of HPT Coupler',
      category: '研究代码',
      categoryEn: 'Research Code',
      summary: '面向 HPT coupler 的 FEM 仿真优化代码，README 中说明了单次仿真测试、Latin hypercube sampling 和 dictionary-based search 三个部分。',
      summaryEn: 'FEM simulation and optimization code for HPT couplers, covering single-run testing, Latin hypercube sampling, and dictionary-based search.',
      tags: ['Python', 'MATLAB', 'Ansys', 'FEM', 'Optimization'],
      externalLink: 'https://github.com/JunxiangYangyjx/FEM-Simulation-of-HPT-Coupler-'
    },
    {
      title: 'SPCA Optimization',
      titleEn: 'SPCA Optimization',
      category: '研究代码',
      categoryEn: 'Research Code',
      summary: '用于 SPCA 优化的 FEM simulation based optimization framework，结合 Ansys Maxwell 自动化、pymoo / NSGA-II 和 pyaedt。',
      summaryEn: 'An FEM-based optimization framework for SPCA, combining Ansys Maxwell automation, pymoo / NSGA-II, and pyaedt.',
      tags: ['Python', 'pyaedt', 'pymoo', 'NSGA-II', 'Research Software'],
      externalLink: 'https://github.com/JunxiangYangyjx/SPCA-optimization'
    },
    {
      title: 'Personal Website',
      titleEn: 'Personal Website',
      category: '网站项目',
      categoryEn: 'Web Project',
      summary: '这个个人学术、项目与生活展示网站本身，使用 Astro + Tailwind CSS + data files 构建，并通过 GitHub Pages 部署。',
      summaryEn: 'This personal academic, project, and life website itself, built with Astro, Tailwind CSS, and typed data files, deployed via GitHub Pages.',
      tags: ['Astro', 'TypeScript', 'Tailwind CSS', 'GitHub Pages'],
      externalLink: 'https://github.com/JunxiangYangyjx/JunxiangYangyjx.github.io'
    }
  ],
  anime: [
    {
      title: '推荐动漫占位条目',
      titleEn: 'Recommended Anime (Placeholder)',
      category: '动漫',
      categoryEn: 'Anime',
      summary: '可以写作品名、推荐等级、关键词和一句话短评。',
      summaryEn: 'Space for series titles, ratings, keywords, and one-line impressions.',
      tags: ['Anime', 'Recommendation']
    },
    {
      title: '观看记录',
      titleEn: 'Watch Log',
      category: '动漫',
      categoryEn: 'Anime',
      summary: '记录近期看过的动漫与随手写下的观后感。',
      summaryEn: 'Personal log of recently watched series and short reflections.',
      tags: ['Log', 'Personal']
    }
  ]
};
