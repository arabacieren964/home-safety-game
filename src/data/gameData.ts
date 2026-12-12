export type ChoiceIconId =
  | 'lamp'
  | 'cable'
  | 'sofa'
  | 'candle'
  | 'plant'
  | 'tv'
  | 'fridge'
  | 'knife'
  | 'apple'
  | 'window'
  | 'stove'
  | 'water'
  | 'towel'
  | 'mirror'
  | 'sink'
  | 'detergent'
  | 'toys'
  | 'teddy'
  | 'bookshelf'
  | 'bed';

export interface HotspotRect {
  /** Left offset in percentage (0-100) */
  left: number;
  /** Top offset in percentage (0-100) */
  top: number;
  /** Width in percentage (0-100) */
  width: number;
  /** Height in percentage (0-100) */
  height: number;
  /** Center point for safe checkmark or detective hint ring */
  centerX: number;
  centerY: number;
}

export interface ChoiceOption {
  id: string;
  label: string;
  icon: ChoiceIconId;
  isHazard: boolean;
  hotspot: HotspotRect;
  /** Gentle spoken reassurance when this safe item is tapped */
  safeFeedback: string;
}

export interface SafetyTask {
  id: string;
  taskNumber: 1 | 2;
  question: string;
  spokenPrompt: string;
  hintText: string;
  successTitle: string;
  safetyRule: string;
  choices: [ChoiceOption, ChoiceOption, ChoiceOption];
}

export interface RoomDefinition {
  id: 'salon' | 'mutfak' | 'banyo' | 'cocuk_odasi';
  name: string;
  shortDesc: string;
  imageUrl: string;
  imageAlt: string;
  accentColor: string;
  softBg: string;
  tasks: [SafetyTask, SafetyTask];
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_safe_home_1797105956538.jpg';
export const TROPHY_IMAGE_URL = '/src/assets/images/trophy_celebration_1797105959555.jpg';

export const ROOMS: RoomDefinition[] = [
  {
    id: 'salon',
    name: 'Salon',
    shortDesc: 'Oturma alanı ve televizyon köşesi',
    imageUrl: '/src/assets/images/room_living_1797105954591.jpg',
    imageAlt: 'Mavi koltuk, lamba, sehpa üzerinde yanan mum, televizyon ve yerde yıpranmış elektrik kablosu bulunan salon',
    accentColor: '#2563EB',
    softBg: '#EFF6FF',
    tasks: [
      {
        id: 'salon-1',
        taskNumber: 1,
        question: 'Salondaki tehlikeyi bulalım! Hangi eşya tehlikeli?',
        spokenPrompt: 'Salondaki tehlikeyi bulalım! Hangi eşya tehlikeli? İstersen resimdeki eşyaya, istersen aşağıdaki kartlara dokunabilirsin.',
        hintText: 'Sağ tarafta yerde duran siyah elektrik kablosuna dikkatlice bakalım!',
        successTitle: 'Harikasın! Doğru Cevap!',
        safetyRule: 'Yıpranmış elektrik kablosuna asla dokunmamalı, hemen bir büyüğümüze haber vermeliyiz.',
        choices: [
          {
            id: 'salon-lamba',
            label: 'Lamba',
            icon: 'lamp',
            isHazard: false,
            hotspot: { left: 21, top: 14, width: 13, height: 32, centerX: 27, centerY: 28 },
            safeFeedback: 'Lamba güvenli bir şekilde yerinde duruyor! Hadi tekrar bakalım.',
          },
          {
            id: 'salon-kablo',
            label: 'Elektrik Kablosu',
            icon: 'cable',
            isHazard: true,
            hotspot: { left: 55, top: 75, width: 42, height: 23, centerX: 72, centerY: 90 },
            safeFeedback: '',
          },
          {
            id: 'salon-koltuk',
            label: 'Koltuk',
            icon: 'sofa',
            isHazard: false,
            hotspot: { left: 2, top: 42, width: 35, height: 43, centerX: 19, centerY: 64 },
            safeFeedback: 'Koltuk yumuşak ve güvenli! Hadi başka bir eşyaya bakalım.',
          },
        ],
      },
      {
        id: 'salon-2',
        taskNumber: 2,
        question: 'Salonda bir tehlike daha var! Hangisi sıcak ve tehlikeli?',
        spokenPrompt: 'Salonda bir tehlike daha var! Hangisi sıcak ve tehlikeli?',
        hintText: 'Ortadaki sehpanın üzerinde yanan parlak aleve bakalım!',
        successTitle: 'Aferin Dedektif!',
        safetyRule: 'Yanan muma ve ateşlere yaklaşmamalıyız; sıcak alev elimizi yakabilir.',
        choices: [
          {
            id: 'salon-mum',
            label: 'Yanan Mum',
            icon: 'candle',
            isHazard: true,
            hotspot: { left: 48, top: 48, width: 11, height: 18, centerX: 54, centerY: 57 },
            safeFeedback: '',
          },
          {
            id: 'salon-cicek',
            label: 'Saksı Çiçeği',
            icon: 'plant',
            isHazard: false,
            hotspot: { left: 63, top: 27, width: 13, height: 45, centerX: 70, centerY: 48 },
            safeFeedback: 'Saksı çiçeği çok güzel ve güvenli! Hadi tekrar deneyelim.',
          },
          {
            id: 'salon-tv',
            label: 'Televizyon',
            icon: 'tv',
            isHazard: false,
            hotspot: { left: 76, top: 23, width: 13, height: 36, centerX: 82, centerY: 41 },
            safeFeedback: 'Televizyon masasında güvenle duruyor! Hadi tekrar bakalım.',
          },
        ],
      },
    ],
  },
  {
    id: 'mutfak',
    name: 'Mutfak',
    shortDesc: 'Tezgah, masa ve yemek pişirme alanı',
    imageUrl: '/src/assets/images/room_kitchen_1797105957771.jpg',
    imageAlt: 'Mavi buzdolabı, meyve tabağı, ön tezgahta keskin bıçak ve sağda yanan ocak üzerinde buharlı tencere bulunan mutfak',
    accentColor: '#EA580C',
    softBg: '#FFF7ED',
    tasks: [
      {
        id: 'mutfak-1',
        taskNumber: 1,
        question: 'Mutfaktaki tehlikeyi bulalım! Hangi eşya keskin ve tehlikeli?',
        spokenPrompt: 'Mutfaktaki tehlikeyi bulalım! Hangi eşya keskin ve tehlikeli?',
        hintText: 'Öndeki tezgahın kenarında duran parlak eşyaya bakalım!',
        successTitle: 'Harikasın! Doğru Cevap!',
        safetyRule: 'Keskin bıçaklara asla dokunmamalıyız; mutfakta bıçakları sadece büyüklerimiz kullanır.',
        choices: [
          {
            id: 'mutfak-buzdolabi',
            label: 'Buzdolabı',
            icon: 'fridge',
            isHazard: false,
            hotspot: { left: 20, top: 12, width: 22, height: 55, centerX: 31, centerY: 40 },
            safeFeedback: 'Buzdolabı kapağı kapalı ve güvenli! Hadi tekrar deneyelim.',
          },
          {
            id: 'mutfak-bicak',
            label: 'Keskin Bıçak',
            icon: 'knife',
            isHazard: true,
            hotspot: { left: 28, top: 72, width: 34, height: 20, centerX: 45, centerY: 82 },
            safeFeedback: '',
          },
          {
            id: 'mutfak-meyve',
            label: 'Meyve Tabağı',
            icon: 'apple',
            isHazard: false,
            hotspot: { left: 8, top: 38, width: 15, height: 19, centerX: 15, centerY: 47 },
            safeFeedback: 'Elmalar sağlıklı ve güvenli! Hadi başka bir yere bakalım.',
          },
        ],
      },
      {
        id: 'mutfak-2',
        taskNumber: 2,
        question: 'Mutfakta bir tehlike daha var! Hangisi çok sıcak?',
        spokenPrompt: 'Mutfakta bir tehlike daha var! Hangisi çok sıcak?',
        hintText: 'Sağ tarafta ateşin üzerinde buharı tüten tencereye bakalım!',
        successTitle: 'Süpersin Dedektif!',
        safetyRule: 'Yanan ocağa ve sıcak tencereye yaklaşmamalı, güvenli mesafede durmalıyız.',
        choices: [
          {
            id: 'mutfak-pencere',
            label: 'Pencere',
            icon: 'window',
            isHazard: false,
            hotspot: { left: 48, top: 2, width: 22, height: 39, centerX: 59, centerY: 22 },
            safeFeedback: 'Pencere kapalı ve güvenli! Hadi tekrar bakalım.',
          },
          {
            id: 'mutfak-ocak',
            label: 'Yanan Ocak',
            icon: 'stove',
            isHazard: true,
            hotspot: { left: 66, top: 34, width: 27, height: 28, centerX: 80, centerY: 48 },
            safeFeedback: '',
          },
          {
            id: 'mutfak-buzdolabi-2',
            label: 'Buzdolabı',
            icon: 'fridge',
            isHazard: false,
            hotspot: { left: 20, top: 12, width: 22, height: 55, centerX: 31, centerY: 40 },
            safeFeedback: 'Buzdolabı serin ve güvenli! Sıcak olan eşyayı bulalım.',
          },
        ],
      },
    ],
  },
  {
    id: 'banyo',
    name: 'Banyo',
    shortDesc: 'Duş, lavabo ve temizlik alanı',
    imageUrl: '/src/assets/images/room_bathroom_1797105956466.jpg',
    imageAlt: 'Duş kabini önünde mavi su birikintisi, beyaz havlu, yuvarlak ayna, lavabo ve sağda yerde açık mor deterjan şişesi bulunan banyo',
    accentColor: '#0284C7',
    softBg: '#F0F9FF',
    tasks: [
      {
        id: 'banyo-1',
        taskNumber: 1,
        question: 'Banyodaki tehlikeyi bulalım! Nerede kayıp düşebiliriz?',
        spokenPrompt: 'Banyodaki tehlikeyi bulalım! Nerede kayıp düşebiliriz?',
        hintText: 'Duşun önündeki mavi su birikintisine dikkatlice bakalım!',
        successTitle: 'Harikasın! Doğru Cevap!',
        safetyRule: 'Islak ve kaygan zeminde yürümek bizi kaydırıp düşürebilir; önce yer kurulanmalıdır.',
        choices: [
          {
            id: 'banyo-islak',
            label: 'Islak Zemin',
            icon: 'water',
            isHazard: true,
            hotspot: { left: 15, top: 79, width: 47, height: 18, centerX: 38, centerY: 88 },
            safeFeedback: '',
          },
          {
            id: 'banyo-havlu',
            label: 'Temiz Havlu',
            icon: 'towel',
            isHazard: false,
            hotspot: { left: 43, top: 21, width: 12, height: 38, centerX: 49, centerY: 40 },
            safeFeedback: 'Havlu askısında kuru ve güvenli! Hadi yere bakalım.',
          },
          {
            id: 'banyo-ayna',
            label: 'Ayna',
            icon: 'mirror',
            isHazard: false,
            hotspot: { left: 55, top: 1, width: 24, height: 28, centerX: 67, centerY: 14 },
            safeFeedback: 'Ayna duvarda güvenle asılı duruyor! Hadi tekrar deneyelim.',
          },
        ],
      },
      {
        id: 'banyo-2',
        taskNumber: 2,
        question: 'Banyoda bir tehlike daha var! Hangisine asla dokunmamalıyız?',
        spokenPrompt: 'Banyoda bir tehlike daha var! Hangisine asla dokunmamalıyız?',
        hintText: 'Sağ alt köşede kapağı açık duran mor şişeye bakalım!',
        successTitle: 'Bravo Dedektif!',
        safetyRule: 'Temizlik deterjanları çok zararlıdır; asla dokunmamalı, koklamamalı ve içmemeliyiz.',
        choices: [
          {
            id: 'banyo-havlu-2',
            label: 'Temiz Havlu',
            icon: 'towel',
            isHazard: false,
            hotspot: { left: 43, top: 21, width: 12, height: 38, centerX: 49, centerY: 40 },
            safeFeedback: 'Temiz havlu ellerimizi kurulamak için güvenli! Hadi tekrar bakalım.',
          },
          {
            id: 'banyo-lavabo',
            label: 'Lavabo',
            icon: 'sink',
            isHazard: false,
            hotspot: { left: 54, top: 31, width: 31, height: 24, centerX: 69, centerY: 43 },
            safeFeedback: 'Lavabo ellerimizi yıkamak için güvenli! Yerdeki şişeye bakalım mı?',
          },
          {
            id: 'banyo-deterjan',
            label: 'Açık Deterjan',
            icon: 'detergent',
            isHazard: true,
            hotspot: { left: 72, top: 58, width: 18, height: 32, centerX: 82, centerY: 74 },
            safeFeedback: '',
          },
        ],
      },
    ],
  },
  {
    id: 'cocuk_odasi',
    name: 'Çocuk Odası',
    shortDesc: 'Yatak, oyun halısı ve pencere',
    imageUrl: '/src/assets/images/room_bedroom_1797105959514.jpg',
    imageAlt: 'Mavi yatak ve oyuncak ayı, halı üzerinde dağınık oyuncaklar, sağda önünde tabure bulunan açık pencere ve kitaplık bulunan çocuk odası',
    accentColor: '#7C3AED',
    softBg: '#F5F3FF',
    tasks: [
      {
        id: 'oda-1',
        taskNumber: 1,
        question: 'Çocuk odasındaki tehlikeyi bulalım! Yürürken neye takılabiliriz?',
        spokenPrompt: 'Çocuk odasındaki tehlikeyi bulalım! Yürürken neye takılıp düşebiliriz?',
        hintText: 'Halının üzerine dağılmış renkli oyuncaklara bakalım!',
        successTitle: 'Harikasın! Doğru Cevap!',
        safetyRule: 'Oyun bitince yerdeki oyuncakları toplarsak kimse takılıp düşmez.',
        choices: [
          {
            id: 'oda-oyuncaklar',
            label: 'Yerdeki Oyuncaklar',
            icon: 'toys',
            isHazard: true,
            hotspot: { left: 29, top: 73, width: 54, height: 24, centerX: 52, centerY: 84 },
            safeFeedback: '',
          },
          {
            id: 'oda-ayi',
            label: 'Oyuncak Ayı',
            icon: 'teddy',
            isHazard: false,
            hotspot: { left: 9, top: 39, width: 11, height: 21, centerX: 14, centerY: 49 },
            safeFeedback: 'Oyuncak ayı yatağın üzerinde güvenle oturuyor! Hadi halıya bakalım.',
          },
          {
            id: 'oda-kitaplik',
            label: 'Kitaplık',
            icon: 'bookshelf',
            isHazard: false,
            hotspot: { left: 84, top: 41, width: 15, height: 48, centerX: 92, centerY: 65 },
            safeFeedback: 'Kitaplık düzenli ve güvenli! Yerde duranlara bakalım mı?',
          },
        ],
      },
      {
        id: 'oda-2',
        taskNumber: 2,
        question: 'Odada bir tehlike daha var! Nereye tırmanmak tehlikeli?',
        spokenPrompt: 'Odada bir tehlike daha var! Nereye tırmanmak çok tehlikeli?',
        hintText: 'Önünde tahta tabure duran açık pencereye bakalım!',
        successTitle: 'Aferin Küçük Dedektif!',
        safetyRule: 'Açık pencerelere asla tırmanmamalı ve pencereden dışarı sarkmamalıyız.',
        choices: [
          {
            id: 'oda-yatak',
            label: 'Yatak',
            icon: 'bed',
            isHazard: false,
            hotspot: { left: 2, top: 39, width: 48, height: 39, centerX: 25, centerY: 58 },
            safeFeedback: 'Yatak uyumak için rahat ve güvenli! Hadi başka bir yere bakalım.',
          },
          {
            id: 'oda-pencere',
            label: 'Açık Pencere',
            icon: 'window',
            isHazard: true,
            hotspot: { left: 53, top: 10, width: 30, height: 64, centerX: 68, centerY: 40 },
            safeFeedback: '',
          },
          {
            id: 'oda-kitaplik-2',
            label: 'Kitaplık',
            icon: 'bookshelf',
            isHazard: false,
            hotspot: { left: 84, top: 41, width: 15, height: 48, centerX: 92, centerY: 65 },
            safeFeedback: 'Kitaplık yerinde güvenle duruyor! Hadi tekrar bakalım.',
          },
        ],
      },
    ],
  },
];

export const TOTAL_TASKS = ROOMS.reduce((sum, r) => sum + r.tasks.length, 0);
