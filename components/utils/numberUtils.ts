export const isNumber = (num: any) => {
  return !Number.isNaN(Number(num))
}
export const toNumber = (strNumber: any, defaultVal: number = 0) => {
  const num = isNumber(strNumber) ? Number(strNumber) : defaultVal
  return num
}
