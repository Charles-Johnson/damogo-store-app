import Config from '../config/Config'

export const isPilot = () => {
  return Config.profile && Config.profile.pilot
}
