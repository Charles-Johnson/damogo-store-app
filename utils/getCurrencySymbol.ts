import Config from '../components/common/Config'
import {currencyKey} from '../components/common/Lang'

export const getCurrencySymbol = () => {
  const countryId = Config.profile && Config.profile.cca2
  let currency: currencyKey = 'indonesianRupiah'
  if (countryId === 'KR') {
    currency = 'koreanWon'
  }
  return Config.i18n(currency)
}
