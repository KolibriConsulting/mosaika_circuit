import type { Parcours } from '../types';

export const wasseigesParcours: Parcours = {
  id: 'wasseiges-decouverte-2024',
  name: 'Parcours Découverte de Wasseiges',
  description:
    'Explorez les trésors cachés de Wasseiges, village pittoresque au cœur de la Hesbaye belge. Un voyage entre histoire, nature et patrimoine rural.',
  coverImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
  routeType: 'ordered',
  locations: [
    {
      id: 'loc-eglise',
      name: 'Église Saint-Martin',
      description: "Point de départ — L'église gothique du XIIe siècle vous accueille avec ses vitraux colorés.",
      latitude: 50.6089,
      longitude: 5.0161,
      radius: 60,
      order: 1,
      content: {
        text: "🏛️ L'Église Saint-Martin de Wasseiges date du XIIe siècle. Son clocher roman domine le village depuis plus de 800 ans. À l'intérieur, admirez les fonts baptismaux gothiques et les fresques médiévales restaurées avec soin. Le porche en pierre bleue de Belgique est un chef-d'œuvre de l'art mosan.",
        images: [
          'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=800&q=80',
          'https://images.unsplash.com/photo-1543484977-0c21a38e4078?w=800&q=80',
        ],
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      },
    },
    {
      id: 'loc-chateau',
      name: 'Domaine du Château',
      description: 'La demeure seigneuriale du XIXe siècle et ses jardins romantiques vous invitent à la rêverie.',
      latitude: 50.6118,
      longitude: 5.0195,
      radius: 70,
      order: 2,
      content: {
        text: "🏰 Le Domaine de Wasseiges fut construit au début du XIXe siècle par la famille de Meeus. Ses jardins à la française s'étendent sur plusieurs hectares avec une roseraie et un labyrinthe végétal. Les douves alimentées par la Grande Gette reflètent le ciel de Hesbaye dans un panorama saisissant.",
        images: [
          'https://images.unsplash.com/photo-1520262494112-9fe481d36ec3?w=800&q=80',
          'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80',
        ],
      },
    },
    {
      id: 'loc-moulin',
      name: 'Moulin à Eau de la Gette',
      description: "L'ancien moulin tourne encore au fil de l'eau. Un témoignage vivant de l'histoire rurale.",
      latitude: 50.6055,
      longitude: 5.013,
      radius: 50,
      order: 3,
      content: {
        text: "⚙️ Le Moulin de Wasseiges fut en activité jusqu'en 1962. Il utilisait la force du ruisseau La Grande Gette pour moudre le blé des fermes de la Hesbaye. Aujourd'hui restauré par l'association du patrimoine local, il accueille des expositions artisanales chaque été. Écoutez le bruit de l'eau…",
        images: [
          'https://images.unsplash.com/photo-1508919801845-fc2ae1bc2a28?w=800&q=80',
          'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
        ],
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
      },
    },
    {
      id: 'loc-place',
      name: 'Place du Tilleul',
      description: 'Le cœur battant de Wasseiges, ombragé par un tilleul centenaire classé patrimoine de Wallonie.',
      latitude: 50.6098,
      longitude: 5.0148,
      radius: 45,
      order: 4,
      content: {
        text: "🌳 La Place centrale est ornée d'un tilleul pluricentenaire, classé patrimoine remarquable de Wallonie depuis 1985. Chaque premier samedi du mois s'y tient un marché local de producteurs. Sous l'ombre de ses branches, les habitants se retrouvent depuis plus de 300 ans. Un symbole de vie collective et de continuité.",
        images: [
          'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6a3?w=800&q=80',
          'https://images.unsplash.com/photo-1467533003447-e295ff1b0435?w=800&q=80',
        ],
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
      },
    },
    {
      id: 'loc-belvedere',
      name: 'Belvédère de la Hesbaye',
      description: 'Vue panoramique sur les plaines agricoles. Le terminus de votre aventure à Wasseiges.',
      latitude: 50.6072,
      longitude: 5.0215,
      radius: 60,
      order: 5,
      content: {
        text: "🌅 Vous voici au point culminant de votre parcours ! À 160 mètres d'altitude, ce belvédère offre une vue imprenable sur les vastes plaines de la Hesbaye. Par temps clair, on aperçoit les clochers de Hannut et Huy à l'horizon. En contrebas, les patchworks de champs cultivés dessinent une œuvre d'art naturelle. Félicitations — vous avez complété le Parcours Découverte de Wasseiges ! 🎉",
        images: [
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
          'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80',
        ],
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
      },
    },
  ],
  createdAt: '2024-01-15T10:00:00.000Z',
  updatedAt: '2024-01-15T10:00:00.000Z',
};
