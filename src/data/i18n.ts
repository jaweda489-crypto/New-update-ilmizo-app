import { LanguageCode } from '../types/ilmizo';
import {
  LANGUAGE_STORAGE_KEY,
  LanguageOption,
  SUPPORTED_LANGUAGES,
  TranslationDictionary,
  TranslationKey,
  isValidLanguageCode,
  persistLanguage,
  readPersistedLanguage,
  translationService,
} from '../services/translationService';

export function t(
  lang: LanguageCode,
  key: TranslationKey,
  params?: Record<string, string | number>
): string {
  return translationService.translate(key, lang, params);
}

export function getLanguageOption(lang: LanguageCode): LanguageOption {
  return translationService.getLanguageMetadata(lang);
}

export function loadLanguageLabels(lang: LanguageCode): TranslationDictionary {
  return translationService.loadDictionary(lang);
}

export {
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  isValidLanguageCode,
  persistLanguage,
  readPersistedLanguage,
  translationService,
};
export type { LanguageOption, TranslationKey, TranslationDictionary };
