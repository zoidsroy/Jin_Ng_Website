import type { Localized } from '../lib/i18n';

import fb from '../assets/social/fb.png';
import x from '../assets/social/x.png';
import ig from '../assets/social/ig.png';
import github from '../assets/social/github.png';
import yt from '../assets/social/yt.png';
import mail from '../assets/social/mail.png';
import soundcloud from '../assets/social/SoundCloud.png';
import streetvoice from '../assets/social/SV.png';
import spotify from '../assets/social/Spotify.png';

export const site = {
  /** Must match public/CNAME. */
  url: 'https://jin-ng.com',
  brand: 'Jin Ng',
  email: 'zoidsya@gmail.com',
};

export const profile = {
  /**
   * No `zh`, so `t()` falls back to English: the Chinese pages show the
   * name and tagline in English too. He is credited as Jin Ng everywhere,
   * and keeping the chrome in one language means only the body copy —
   * bio, works, CV, press — switches with the locale.
   */
  name: {
    en: 'Jin Ng',
  } satisfies Localized,

  /**
   * Never rendered. It feeds the Person schema's `alternateName` so a
   * search for 黃詠仁 still reaches the site now that no page prints it.
   */
  nameZh: '黃詠仁',

  /**
   * Also never rendered, and also for `alternateName`: the romanised legal
   * name, which is what a festival programme or a university record is
   * likely to carry. The bio prints it in prose; this is the machine copy.
   */
  nameRomanized: 'Huang Yung-Jen',

  /**
   * On-screen only — the hero splits it on `·` into three roles, and the
   * About section prints it as the lede. English in both locales, like
   * `name`. The meta description is `description` below, not this.
   */
  tagline: {
    en: 'Media Artist · Music Producer · Creative Coder',
  } satisfies Localized,

  /**
   * The meta, OG and Twitter description: search results and link
   * previews, never the page itself. This one stays translated. The
   * interface being English costs nothing on screen, where the visitor
   * can already see what they came for — but a Chinese search result
   * with an English snippet is where it would actually lose readers,
   * and it is now the only place 黃詠仁 is searchable as prose.
   */
  description: {
    en: 'Media Artist · Music Producer · Creative Coder',
    zh: '黃詠仁（Jin Ng）— 媒體藝術創作者 · 音樂製作人 · 創意編程',
  } satisfies Localized,

  /** Alias used for the music project. */
  alias: 'Gouty Stone',

  bio: {
    en: `Jin Ng (b. 1997, Kaohsiung, Taiwan) is a media and sound artist working across sound art, immersive media and live performance. He majored in music composition as an undergraduate, studying with Professors Chen Mao-Shuen and Tung Chao-Min, which grounded him in harmony, orchestration and the language of contemporary music. He is now in the graduate program of the Department of New Media Art at Taipei National University of the Arts, where his practice has moved from composition toward hybrid-media experiments centred on sound, spanning moving image, installation, interactive technology and immersive presentation.

His work grows out of musique concrète, music theatre and sound art. It asks how sound generates narrative within everyday objects, bodily movement and space, and carries these questions into internet culture and immersive media. Recent works start from recording, sound collection and digital sound processing, combined with game engines, real-time visuals and multichannel immersive sound, to build works on the blurred edge between performance, installation and virtual scene.

His works have been presented at Ars Electronica (Linz), L.E.V. Festival (Madrid, Gijón), C-LAB Sound Festival, Taipei Digital Art Festival and C-LAB Future Vision Lab, as multichannel sound installations, immersive video, live audiovisual performance and cross-disciplinary collaborations. A founding member of the new media collective XTRUX, he also works with new media and theatre artists as sound designer and interactive-technology developer.`,

    zh: `黃詠仁（Jin Ng，1997 年生於台灣高雄）是一位媒體與聲音藝術家，創作橫跨聲音藝術、沉浸式媒體與現場演出。大學主修作曲，師事陳茂萱教授與董昭民教授，在和聲、配器與當代音樂語言上打下扎實的基礎。目前就讀國立臺北藝術大學新媒體藝術學系碩士班。在這段期間，他的創作從作曲逐步轉向以聲音為核心的跨媒材實驗，涵蓋動態影像、裝置、互動科技與沉浸式呈現。

他的創作源自具象音樂、音樂劇場與聲音藝術，探問聲音如何在日常物件、身體動作與空間之中生成敘事，並將這些問題延伸至網路文化與沉浸式媒體。近期作品從錄音、聲音採集與數位聲音處理出發，結合遊戲引擎、即時影像與多聲道沉浸式聲音，建構出遊走於演出、裝置與虛擬場景之間模糊邊界的作品。

他的作品曾於奧地利林茲電子藝術節（Ars Electronica）、西班牙 L.E.V. 影音藝術節（馬德里、希洪）、C-LAB 聲響藝術節、台北數位藝術節及 C-LAB 未來媒體藝術實驗室等地發表，形式包括多聲道聲音裝置、沉浸式影像、現場影音演出與跨領域合作。他是新媒體團隊 XTRUX 的創始成員，也與新媒體及劇場藝術家合作，擔任聲音設計與互動技術開發。`,
  } satisfies Localized,
};

export type SocialLink = {
  name: string;
  href: string;
  icon: ImageMetadata;
};

export const socials: SocialLink[] = [
  { name: 'Instagram', href: 'https://www.instagram.com/jin_ng.tw/', icon: ig },
  { name: 'YouTube', href: 'https://www.youtube.com/@jin-ng_tw', icon: yt },
  {
    name: 'Spotify',
    href: 'https://open.spotify.com/artist/19xLIDlKwD9dLVkNOCYkFl',
    icon: spotify,
  },
  { name: 'SoundCloud', href: 'https://soundcloud.com/goutystone', icon: soundcloud },
  { name: 'StreetVoice', href: 'https://streetvoice.com/zoidsroy/', icon: streetvoice },
  { name: 'GitHub', href: 'https://github.com/zoidsroy', icon: github },
  { name: 'Facebook', href: 'https://www.facebook.com/zoidsroy', icon: fb },
  { name: 'X', href: 'https://twitter.com/lisso_triton', icon: x },
  { name: 'Email', href: `mailto:${site.email}`, icon: mail },
];
