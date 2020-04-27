import Config from '../common/Config'

export const isPilot = () => {
  return Config.profile && Config.profile.pilot
}
