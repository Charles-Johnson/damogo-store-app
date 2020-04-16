import React, {useEffect} from 'react'
import {
  View,
  ActionSheetIOS,
  Platform,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StyleSheet
} from 'react-native'
import DGText from '../damogo-ui/DGText'
import Styles from './Styles'
type Props = {
  visible: boolean
  onCancel: () => void
  onSelect: (btnIndex: number) => void
  options: Array<string>
}
const ActionSheet = (props: Props) => {
  const {visible, onCancel, onSelect, options} = props
  const cancelText = 'Cancel'

  const onIosSelect = (btnIndex: number) => {
    if (btnIndex === 0) {
      onCancel()
    } else {
      onSelect(btnIndex - 1)
    }
  }

  const showIOSSheet = () => {
    ActionSheetIOS.showActionSheetWithOptions(
      {
        options: [cancelText, ...options],
        cancelButtonIndex: 0
      },
      onIosSelect
    )
  }
  useEffect(() => {
    if (visible && Platform.OS === 'ios') {
      showIOSSheet()
    }
  }, [visible])

  return (
    <>
      {Platform.OS === 'android' && (
        <Modal animationType="fade" transparent={true} visible={visible}>
          <TouchableOpacity
            activeOpacity={1}
            onPressOut={onCancel}
            style={styles.modalContent}>
            <TouchableWithoutFeedback>
              <View style={styles.optionsContainer}>
                {options.map((item, index) => {
                  return (
                    <TouchableOpacity
                      style={styles.optionBtn}
                      onPress={() => {
                        onSelect(index)
                      }}
                      key={index}>
                      <DGText style={{color: Styles.colors.textBlue}}>
                        {item}
                      </DGText>
                    </TouchableOpacity>
                  )
                })}
                {
                  <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
                    <DGText style={styles.cancelBtnTextAndroid}>
                      {cancelText}
                    </DGText>
                  </TouchableOpacity>
                }
              </View>
            </TouchableWithoutFeedback>
          </TouchableOpacity>
        </Modal>
      )}
    </>
  )
}
export default ActionSheet

const styles = StyleSheet.create({
  modalContent: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    backgroundColor: '#00000070'
  },
  optionsContainer: {
    width: '80%',
    backgroundColor: Styles.colors.backgroundWhite,
    alignItems: 'center',
    borderRadius: 10
  },
  optionBtn: {
    height: 50,
    width: '100%',
    padding: 10,
    borderBottomColor: Styles.colors.separatorGrey,
    borderBottomWidth: 0.5,
    alignItems: 'center',
    justifyContent: 'center'
  },
  cancelBtn: {
    height: 50,
    width: '100%',
    padding: 10,
    alignItems: 'center',
    borderRadius: 10,
    justifyContent: 'center'
  },
  cancelBtnTextAndroid: {color: 'red'}
})
