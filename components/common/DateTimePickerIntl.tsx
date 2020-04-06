import DateTimePicker, { DateTimePickerProps } from 'react-native-modal-datetime-picker'
import React, {ReactNode} from 'react'
import Config from './Config'

const DateTimePickerIntl = (props: DateTimePickerProps) => {

  return (
    <DateTimePicker
      titleIOS={Config.i18n('pickADate')}
      confirmTextIOS={Config.i18n('datePickerConfirm')}
      cancelTextIOS={Config.i18n('alertCancel')}
      locale={Config.lang || 'en'}
      {...props}
    />
  )
}
export default DateTimePickerIntl
