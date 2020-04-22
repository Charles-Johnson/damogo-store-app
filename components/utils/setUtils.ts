export const isSet = (val: any) => {
  return Object.prototype.toString.call(val) === '[object Set]'
}
export const areSetsEqual = (setA: Set<number>, setB: Set<number>) => {
  if (!isSet(setA) || !isSet(setB)) {
    return false
  }
  if (setA.size !== setB.size) {
    return false
  }
  for (let a of setA) {
    if (!setB.has(a)) {
      return false
    }
  }
  return true
}
