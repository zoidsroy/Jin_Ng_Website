import { t, type Lang, type Localized } from '../lib/i18n';

/**
 * Every string the chrome renders.
 *
 * A missing `zh` means the Chinese pages show the English one: the
 * interface reads the same in both locales and only the body copy —
 * bio, works, CV, press — switches with the language.
 *
 * The entries that keep a `zh` are the ones a Chinese reader meets as
 * prose rather than as interface: labels only a screen reader speaks,
 * and the note saying a work has no Chinese description yet.
 */
const strings = {
  'nav.works': { en: 'Works' },
  'nav.music': { en: 'Listen' },
  'nav.cv': { en: 'CV' },
  'nav.press': { en: 'Press' },
  'nav.contact': { en: 'Contact' },
  'nav.menu': { en: 'Menu', zh: '選單' },
  'nav.close': { en: 'Close', zh: '關閉' },

  'hero.scroll': { en: 'Scroll' },

  'works.title': { en: 'Selected Works' },
  'works.all': { en: 'All' },
  'works.filterLabel': { en: 'Filter works by type', zh: '依類型篩選作品' },
  'works.empty': { en: 'Nothing here yet.' },

  'type.audiovisual': { en: 'AudioVisual' },
  'type.installation': { en: 'Installation' },
  'type.music': { en: 'Music' },
  'type.curation': { en: 'Curation' },

  'work.back': { en: 'All works' },
  'work.year': { en: 'Year' },
  'work.role': { en: 'Type' },
  'work.credit': { en: 'Credit' },
  'work.watch': { en: 'Watch / Listen' },
  'work.next': { en: 'Next' },
  'work.prev': { en: 'Previous' },
  'work.gallery': { en: 'Gallery' },
  'work.videos': { en: 'Live videos' },
  'work.playVideo': { en: 'Play on YouTube' },
  'work.untranslated': {
    en: '',
    zh: '此作品尚無中文版描述，以下為英文原文。',
  },

  'cv.title': { en: 'CV' },
  'cv.education': { en: 'Education' },
  'cv.residency': { en: 'Art Residency' },
  'cv.production': { en: 'Production' },
  'cv.exhibition': { en: 'Exhibition' },
  'cv.performance': { en: 'Performance' },
  'cv.showMore': { en: 'Show all' },
  'cv.showLess': { en: 'Show less' },

  'press.title': { en: 'Press' },

  'music.title': { en: 'Listen' },
  'music.intro': {
    en: 'Players load on demand, so nothing is fetched from these services until you ask.',
  },
  'music.load': { en: 'Load player' },
  'music.loading': { en: 'Loading…' },
  'music.openOn': { en: 'Open on' },

  'about.title': { en: 'Biography' },

  'contact.title': { en: 'Contact' },
  'contact.email': { en: 'Email' },
  'contact.elsewhere': { en: 'Elsewhere' },

  'lightbox.close': { en: 'Close', zh: '關閉' },
  'lightbox.next': { en: 'Next image', zh: '下一張' },
  'lightbox.prev': { en: 'Previous image', zh: '上一張' },

  'a11y.skip': { en: 'Skip to content', zh: '跳到主要內容' },
  'lang.switch': { en: '中文', zh: 'EN' },
  'lang.switchLabel': { en: 'Switch to Chinese', zh: 'Switch to English' },
  'sound.label': { en: 'Interface sound', zh: '介面音效' },

  '404.title': { en: 'Page not found', zh: '找不到頁面' },
  '404.body': {
    en: 'That page does not exist — it may have moved.',
    zh: '這個頁面不存在，可能已經移動位置。',
  },
  '404.home': { en: 'Back home', zh: '回首頁' },
} satisfies Record<string, Localized>;

export type UiKey = keyof typeof strings;

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => t(strings[key], lang);
}
