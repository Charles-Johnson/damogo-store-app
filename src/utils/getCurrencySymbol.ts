import Config from '../config/Config'
import {currencyKey, SupportedLanguage} from '../config/Lang'

export const getCurrencySymbol = () => {
  const countryId = Config.profile && Config.profile.cca2
  let currency: currencyKey = 'indonesianRupiah'
  if (countryId === 'KR') {
    currency = 'koreanWon'
  }
  return Config.i18n(currency)
}
export const getStoreLocalLangKey = (): SupportedLanguage => {
  const countryId = Config.profile && Config.profile.cca2
  let localeId: SupportedLanguage = 'id'
  if (countryId === 'KR') {
    localeId = 'ko'
  }
  return localeId
}
