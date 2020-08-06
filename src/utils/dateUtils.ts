export const isDateToday = (someDate: Date) => {
  const today = new Date()
  if (someDate instanceof Date) {
    return (
      someDate.getDate() === today.getDate() &&
      someDate.getMonth() === today.getMonth() &&
      someDate.getFullYear() === today.getFullYear()
    )
  }
  return false
}
