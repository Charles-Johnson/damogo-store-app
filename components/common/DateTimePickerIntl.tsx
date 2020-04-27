import DateTimePicker, {
  DateTimePickerProps
} from 'react-native-modal-datetime-picker'
import React from 'react'
import Config from './Config'

const DateTimePickerIntl = (
  props: DateTimePickerProps & {mode: 'date' | 'time'}
) => {
  return (
    <DateTimePicker
      titleIOS={Config.i18n(props.mode === 'date' ? 'pickADate' : 'pickATime')}
      confirmTextIOS={Config.i18n('datePickerConfirm')}
      cancelTextIOS={Config.i18n('alertCancel')}
      locale={Config.lang || 'id'}
      {...props}
    />
  )
}
export default DateTimePickerIntl
