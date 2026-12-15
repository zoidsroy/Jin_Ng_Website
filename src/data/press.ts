import type { Localized } from '../lib/i18n';

/**
 * One piece of press coverage.
 *
 * `title.zh` is the headline exactly as the outlet printed it; `title.en` is a
 * translation, except where the outlet printed its own English title — then
 * that one wins. The English page shows the original underneath either way:
 * the link lands on a Chinese page and a reader deserves to know that before
 * they click. Same house rule as the CV — proper nouns keep their original
 * form.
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
    // A video report, not an article. The list makes no distinction: the
    // row still carries an outlet, a headline and a link, and the duration
    // sits in the note so a reader knows what they are clicking into.
    date: '2026-09-22',
    outlet: { en: 'Art Emperor', zh: '非池中藝術網' },
    title: {
      en: 'C-LAB Taiwan Contemporary Culture Lab | 2026 Wandering Festival',
      zh: 'C-LAB 臺灣當代文化實驗場｜2026 聲徜音樂節：WANDERING',
    },
    url: 'https://www.youtube.com/watch?v=8ZDCbiH9j0c',
    byline: {
      en: 'Produced by Art Emperor for the Taiwan Living Arts Foundation · Edited by Chen Shu-Chien · Camera and cut by Chiang Yin-Feng',
      zh: '財團法人臺灣生活美學基金會出品，非池中藝術網製作｜編輯：陳姝蒨｜攝影剪輯：江吟楓',
    },
    note: {
      en: 'A 6½-minute film on the festival at C-LAB, 16–27 September, across its theatre, dome and stereo-field spaces — the edition whose programme included NONTECH’s 《Ignorance Online》, the live audiovisual cinema Jin composed the music for.',
      zh: '六分半鐘的影片報導，記錄 9 月 16 至 27 日於空總國家文化基地舉行的音樂節，橫跨空總劇場、穹頂劇場與立體聲場三個空間 —— 本屆節目包含 NONTECH《無明 Ignorance Online》，即黃詠仁擔任音樂創作的音像現場電影。',
    },
  },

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
    // The English title here is the outlet's own, not a translation of mine.
    date: '2025-10-08',
    outlet: { en: 'ARTouch', zh: '典藏 ARTouch' },
    title: {
      en: 'A Transdimensional Arc of Technological Exploration: Department of New Media Art at Taipei National University of the Arts and Its 3-Year Curatorial Journey at Ars Electronica Festival',
      zh: '從科技探索的跨維弧線，北藝新媒系在林茲電子藝術節的三年策展路徑',
    },
    url: 'https://artouch.com/art-views/content-191455.html',
    byline: { en: 'By Jing-Hua Lee', zh: '撰文：李京樺' },
    note: {
      en: 'Reviews three years of the TNUA New Media Art department at Ars Electronica. In the 《Spherical Syntax》 dome programme, 《Meditation Moment》 by Chang Chia-Ning, Tsai Yu-Ting and Jin Ng builds a quiet immersive field from greyscale image and low-frequency pulse.',
      zh: '回顧北藝新媒系 2023–2025 連續三年參與林茲電子藝術節。《穹形語法》放映單元中，張家寧、蔡昱廷與黃詠仁的《冥想灰質》以灰階影像與低頻律動構築安靜的沉浸場域。',
    },
  },

  {
    // CNA's press-release platform (postwrite), not its newsroom — the copy
    // comes from the Ministry of Culture's Berlin office and C-LAB.
    date: '2025-09-05',
    outlet: { en: 'CNA Press Release Platform', zh: '中央社訊息平台' },
    title: {
      en: 'Taiwan’s presence at Ars Electronica 2025 draws wide attention, with Taiwanese artists among the award winners',
      zh: '2025林茲電子藝術節臺灣展區多元觀點吸引關注 臺灣藝術家脫穎而出獲獎',
    },
    url: 'https://www.cna.com.tw/postwrite/chi/411523',
    note: {
      en: 'On C-LAB’s "Polyphony" programme at the festival. 《Boulder》, by XTRUX and sound artist Jin Ng, was one of six works in the "Rheometer" contemporary technology concert at Anton Bruckner University.',
      zh: '報導 C-LAB 策劃的「異響共聲」展演計畫。XTRUX（蘇柏瑞、李畯玨、邱晨恩、曾竣偉）與聲音藝術家黃詠仁創作的《Boulder 石》為安東‧布魯克納大學「流變儀」當代科技音樂會六組作品之一。',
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

  {
    // Written by SETN and syndicated to Mirror Media, which is the URL Jin
    // gave; the outlet field credits both.
    date: '2023-09-23',
    outlet: { en: 'SETN, via Mirror Media', zh: '三立新聞網，鏡週刊轉載' },
    title: {
      en: 'Taiwanese immersive works open at Spain’s L.E.V. Festival',
      zh: '台灣「沉浸式作品」西國L.E.V.藝術節登場',
    },
    url: 'https://www.mirrormedia.mg/external/setn_1357534',
    byline: { en: 'By Chien Hao-Cheng', zh: '記者簡浩正' },
    note: {
      en: 'On the 17th L.E.V. Festival at Matadero Madrid, where XTRUX performed live audiovisual with the British sound artist Venus Ex-Machina. The piece names Jin as one of the collective’s founding members.',
      zh: '報導第 17 屆 L.E.V. 數位藝術節於馬德里屠宰場藝文特區，XTRUX 與英國聲音藝術家 Venus Ex-Machina 的音像現場。文中列出黃詠仁為 XTRUX 創始成員之一。',
    },
  },
];
