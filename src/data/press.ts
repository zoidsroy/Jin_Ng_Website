import type { Localized } from '../lib/i18n';

/**
 * One piece of press coverage.
 *
 * `title.zh` is the headline exactly as the outlet printed it; `title.en` is a
 * translation, so the English page also shows the original underneath — the
 * link lands on a Chinese page and a reader deserves to know that before they
 * click. Same house rule as the CV: proper nouns keep their original form.
 *
 * To add an entry, drop a new object at the top. The list is ordered by hand,
 * newest first — nothing sorts it at build time.
 */
export type PressEntry = {
  /** ISO, as precise as the page states: '2026-04-28', or '2025' if undated. */
  date: string;
  outlet: Localized;
  title: Localized;
  url: string;
  /** Byline as the page credits it. Omit when the page shows none. */
  byline?: Localized;
  /** One or two lines on what the piece covers and where Jin appears in it. */
  note?: Localized;
};

export const press: PressEntry[] = [
  {
    date: '2026-04-28',
    outlet: {
      en: '500times, United Daily News',
      zh: '500輯，聯合新聞網',
    },
    title: {
      en: 'L.E.V. Festival Spain turns 20 — world premieres of 《Succession》 and 《Ignorance Online》 by Taiwanese teams',
      zh: '西班牙L.E.V.數位藝術節20週年！台灣團隊《遞嬗》、《無明》世界首演',
    },
    url: 'https://500times.udn.com/wtimes/story/12672/9469747',
    byline: { en: 'Edited by Chen Yi-Hui', zh: '編輯：陳宜慧' },
    note: {
      en: 'On the "Remixing Taiwan" programme at the festival’s 20th edition in Gijón, where NONTECH gave the world premiere of 《Ignorance Online: ev0》 — the live audiovisual cinema Jin composed the music for.',
      zh: '報導 L.E.V. 20 週年「Remixing Taiwan」專題於希洪市的兩場演出，其中 NONTECH 的《無明 Ignorance Online: ev0》為世界首演 —— 即黃詠仁擔任音樂創作的音像現場電影。',
    },
  },

  {
    // Page 2 of a three-page forum report. The URL keeps `?page=2` on purpose:
    // that is the page the YCAM panel and Jin's residency talk are on.
    date: '2025-12-22',
    outlet: { en: 'Art Emperor', zh: '非池中藝術網' },
    title: {
      en: 'Connections in flux: how the Taipei Digital Art Matchmaking Platform links artists to international venues after DAC’s restructuring',
      zh: '變形中的連線：DAC 轉型後的「臺北數位藝術媒合平臺」如何連結藝術家與國際場域？',
    },
    url: 'https://artemperor.tw/focus/6919?page=2',
    byline: { en: 'By Chang Chia-Hsin', zh: '撰文：張家馨' },
    note: {
      en: 'The fifth panel, on the short residency exchange with YCAM in Yamaguchi, reports Jin’s talk at length: the sound-art practices he went looking for around the city, the acoustics of the Akiyoshi limestone cave, and how the stay made him re-place his own work.',
      zh: '第五場論壇「I 人與 E 人：YCAM 短期交流地圖筆記」詳述黃詠仁的駐村分享：山口市周邊的聲音藝術實踐、秋芳洞鐘乳石洞的聲學經驗，以及駐村如何讓他重新定位自身創作。',
    },
  },

  {
    // The listing carries no publication date or byline — only the run of the
    // exhibition, which is what the date column shows.
    date: '2025',
    outlet: { en: 'Art Emperor', zh: '非池中藝術網' },
    title: {
      en: 'New Taipei City Art Museum — 《Xindian Boys: Don’t Worry, Baby》',
      zh: '新北市美術館：【新店男孩: Don’t Worry, Baby】',
    },
    url: 'https://artemperor.tw/tidbits/18110',
    note: {
      en: 'The museum’s opening commission for its 4A gallery, 25 Apr – 27 Jul 2025: the Xindian Boys’ fifth project, made with XTRUX, folding a game engine and immersive projection into traditional media. Jin was its sound designer.',
      zh: '新北市美術館開館委託創作，4A 展覽室，2025.04.25–07.27。新店男孩第五號計畫與 XTRUX 合作，結合遊戲引擎、沉浸式投影與傳統媒材；黃詠仁擔任聲音設計。',
    },
  },

  {
    date: '2024-04-26',
    outlet: {
      en: 'ARTouch — ARTCO Monthly, issue 379',
      zh: '典藏 ARTouch — 今藝術&投資 379 期',
    },
    title: {
      en: 'Entering into a Copy Space of Negotiation with the World, Art in the Bodies',
      zh: '進入與世界談判的副本空間 藝術裡的遊戲身體',
    },
    url: 'https://artouch.com/art-views/issue/the-politics-of-imagination-characters-games-and-acg/content-138666.html',
    byline: { en: 'By Chen Hsiang-Wen', zh: '撰文：陳湘汶' },
    note: {
      en: 'Part of the feature "The Politics of Imagination: Characters, Games, ACG". The closing section reads XTRUX’s 《VIVIDO》 cycle in detail — the motion-capture performance 《VIVIDO: MOVEMENT》 and the VR graffiti exhibition 《VIVIDO: re-Action》.',
      zh: '專題「想像力的政治：角色、遊戲、ACG」。文末以 XTRUX 的「VIVIDO」系列為例詳述遊戲引擎與副本空間 —— 動態捕捉演出《VIVIDO: MOVEMENT》與 VR 塗鴉展覽《VIVIDO: re-Action》。',
    },
  },
];
