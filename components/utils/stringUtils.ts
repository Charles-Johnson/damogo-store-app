export const toStr = (str: any) => {
  if (str === undefined || str === null) {
    return ''
  }
  if (typeof str === 'string') {
    return str
  }
  if (typeof str === 'number') {
    return String(str)
  }
  return ''
}
