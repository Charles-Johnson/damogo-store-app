import DateTimePicker, {
  DateTimePickerProps
} from 'react-native-modal-datetime-picker'
import React from 'react'
import Config from './Config'
import {
  IOSNativeProps,
  AndroidNativeProps
} from '@react-native-community/datetimepicker'

type Props = DateTimePickerProps &
  Omit<IOSNativeProps, 'value' | 'mode'> &
  Omit<AndroidNativeProps, 'value' | 'mode'> & {mode: 'date' | 'time'}

const DateTimePickerIntl = (props: Props) => {
  return (
    <DateTimePicker
      headerTextIOS={Config.i18n(
        props.mode === 'date' ? 'pickADate' : 'pickATime'
      )}
      confirmTextIOS={Config.i18n('datePickerConfirm')}
      cancelTextIOS={Config.i18n('alertCancel')}
      locale={Config.lang || 'id'}
      {...props}
    />
  )
}
export default DateTimePickerIntl
