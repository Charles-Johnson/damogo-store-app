import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  ScrollView,
  Text,
  Image,
  Linking
} from 'react-native'
import Lang from '../config/Lang'

import Styles from '../config/Styles'
import Config from '../config/Config'
import DGText from '../components/DGTextStore'
import {trackEvent} from 'appcenter-analytics'
import {getStoreLocalLangKey} from '../utils/getCurrencySymbol'
import {MainStackParamList} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'
import {CompositeNavigationProp} from '@react-navigation/native'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DrawerParamList} from 'src/navigation/MainDrawer'

const storeLocalLang = Lang[getStoreLocalLangKey()]

const labels = {
  Settings: 'drawerItemSettings',
  CustomerSupport: 'drawerItemCustomerSupport',
  HowToUse: 'drawerItemHowToUse',
  TermsConditions: 'drawerItemTermsConditions',
  BecomeUser: 'becomeUser',
  PrivacyPolicy: 'drawerItemFaq',
  SignOut: 'drawerItemSignOut'
}

export type DrawerIconKeys =
  | 'Settings'
  | 'CustomerSupport'
  | 'HowToUse'
  | 'TermsConditions'
  | 'BecomeUser'
  | 'PrivacyPolicy'
  | 'SignOut'

type DrawI18nKey =
  | 'drawerItemProfile'
  | 'drawerItemSettings'
  | 'drawerItemCustomerSupport'
  | 'drawerItemHowToUse'
  | 'becomeUser'
  | 'drawerItemFaq'
  | 'drawerItemCloseAll'
  | 'drawerItemSignOut'

export type Navigation = CompositeNavigationProp<
  BottomTabNavigationProp<MainStackParamList, 'MainDrawer'>,
  StackNavigationProp<DrawerParamList>
>

type Props = {
  navigation: Navigation
}

export default class SideDrawer extends React.Component<Props> {
  drawerIcons: {[k in DrawerIconKeys]: string | number} = {
    // OffersTabs: '\uf00b',
    Settings: '\uf013',
    CustomerSupport: '\uf590',
    HowToUse: '\uf51c',
    // Faq: '\uf059',
    TermsConditions: '\uf058',
    BecomeUser: '\uf007',
    PrivacyPolicy: '\uf3ed',
    // CloseAll: Config.images.closeAllIcon,
    SignOut: '\uf2f5'
  }

  // For doing any navigation from sub-menus, this will make sure the Drawer is reset back to the outer items.
  gotoDrawerRoute(inRoute: DrawerIconKeys | 'ProfileSettings', inName: string) {
    Config.log(
      5,
      'SideDrawer: gotoDrawerRoute: inRoute:',
      inRoute,
      'inName:',
      inName
    )

    this.props.navigation.navigate(inRoute, {name: inName})
  }
  getCountry = () => {
    let country = 'Indonesia'
    if (Config.profile && Config.profile.cca2 === 'KR') {
      country = 'Korea'
    }
    return country
  }
  gotoLink(inLink: string) {
    Linking.openURL(inLink).catch(error =>
      trackEvent('ERROR: SideDrawer: gotoLink', {message: error.message})
    )
  }

  renderDrawerItem(inName: DrawerIconKeys) {
    //@ts-ignore
    const thisName: DrawI18nKey = labels[inName]

    let gotoRouteClass = null
    const iconSource = this.drawerIcons[inName]
    const thisIcon =
      typeof iconSource === 'string' ? (
        <Text style={[styles.drawerItemIconText, gotoRouteClass]}>
          {iconSource}
        </Text>
      ) : (
        <Image
          style={styles.drawerItemIconImage}
          source={iconSource}
          resizeMode="contain"
        />
      )

    let gotoRoute = () => this.gotoDrawerRoute(inName, Config.i18n(thisName))

    return (
      <TouchableOpacity style={styles.drawerItemWrapper} onPress={gotoRoute}>
        <View style={styles.drawerItemIconWrapper}>{thisIcon}</View>
        <DGText style={[styles.drawerItemText, gotoRouteClass]}>
          {Config.i18n(thisName)}
        </DGText>
      </TouchableOpacity>
    )
  }

  render() {
    // Config.log(5, "SideDrawer: render: this.props:", this.props);

    let profilePic =
      Config.profile && Config.profile.image_path
        ? {uri: Config.apiUrl + Config.profile.image_path}
        : Config.images.noFoodPic

    return (
      <View style={styles.mainWrapper}>
        <TouchableOpacity
          style={styles.profileWrapper}
          onPress={() =>
            this.gotoDrawerRoute(
              'ProfileSettings',
              Config.i18n('drawerItemProfile')
            )
          }>
          <Image
            style={styles.avatarPic}
            resizeMode="cover"
            source={profilePic}
          />
          <View style={styles.profileInfoWrapper}>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName} numberOfLines={1}>
                {Config.storeName}
              </Text>
              {Config.profile ? (
                <>
                  <Text style={styles.profileOthers} numberOfLines={1}>
                    {Config.profile.postal_address}
                  </Text>
                  <Text style={styles.profileOthers} numberOfLines={1}>
                    {Config.profile.phone_num}
                  </Text>
                  <Text style={styles.profileOthers} numberOfLines={1}>
                    {Config.profile.homepage}
                  </Text>
                  <View style={styles.profileOpenWrapper}>
                    <Text
                      style={[
                        styles.profileOthers,
                        styles.profileOpenMarginRight
                      ]}
                      numberOfLines={1}>
                      {Array.from(Config.profile.open_days)
                        .sort()
                        .map(i => Config.i18nArray('dayOfTheWeek')[i])
                        .join(', ')}
                    </Text>
                  </View>
                </>
              ) : null}
            </View>
            <View style={styles.profileEditWrapper}>
              <Text style={styles.profileEditIcon}>{'\uf303'}</Text>
            </View>
          </View>
        </TouchableOpacity>
        <View style={styles.drawerAllItemsWrapper}>
          <ScrollView contentContainerStyle={{flexGrow: 1}}>
            <View style={styles.upperDrawers}>
              {this.renderDrawerItem('Settings')}
              {this.renderDrawerItem('CustomerSupport')}
              {this.renderDrawerItem('HowToUse')}
              <TouchableOpacity
                style={styles.drawerItemWrapper}
                onPress={() => {
                  this.gotoLink(
                    Config.apiUrl +
                      Config.i18n('PrivacyPolicyLink', [this.getCountry()])
                  )
                }}>
                <View style={styles.drawerItemIconWrapper}>
                  <DGText style={styles.drawerItemIconText}>
                    {' '}
                    {this.drawerIcons.PrivacyPolicy}
                  </DGText>
                </View>
                <DGText style={styles.drawerItemText}>
                  {Config.i18n('privacyPolicy')}
                </DGText>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.drawerItemWrapper}
                onPress={() => {
                  this.gotoLink(
                    Config.apiUrl +
                      Config.i18n('termsAndConditionsLink', [this.getCountry()])
                  )
                }}>
                <View style={styles.drawerItemIconWrapper}>
                  <DGText style={styles.drawerItemIconText}>
                    {' '}
                    {this.drawerIcons.TermsConditions}
                  </DGText>
                </View>
                <DGText style={styles.drawerItemText}>
                  {Config.i18n('drawerItemTermsConditions')}
                </DGText>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.drawerItemWrapper}
                onPress={() => {
                  this.gotoLink('https://bit.ly/damogo_app')
                }}>
                <View style={styles.drawerItemIconWrapper}>
                  <DGText style={styles.drawerItemIconText}>
                    {' '}
                    {this.drawerIcons.BecomeUser}
                  </DGText>
                </View>
                <DGText style={styles.drawerItemText}>
                  {Config.i18n('becomeUser')}
                </DGText>
              </TouchableOpacity>
              {/* {this.renderDrawerItem('CloseAll')} */}
            </View>
            <View style={styles.linkDrawers}>
              <DGText style={styles.linkDrawersTitle}>
                {Config.i18n('drawerSNSTitle')}
              </DGText>
              <TouchableOpacity
                style={styles.snsLinkWrapper}
                onPress={() => {
                  this.gotoLink(storeLocalLang.linkSNSFacebook)
                }}>
                <DGText style={styles.snsLink}>{'\uf082'}</DGText>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.snsLinkWrapper}
                onPress={() => {
                  this.gotoLink(storeLocalLang.linkSNSInstagram)
                }}>
                <DGText style={styles.snsLink}>{'\uf16d'}</DGText>
              </TouchableOpacity>
            </View>
            <View style={styles.lowerDrawers}>
              {this.renderDrawerItem('SignOut')}
            </View>
            <View style={styles.versionWrapper}>
              <DGText style={styles.versionText}>
                {Config.versionNum + Config.codePushVersion}
              </DGText>
            </View>
          </ScrollView>
        </View>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  mainWrapper: {
    flex: 1,
    backgroundColor: Styles.colors.lightBlue1
  },
  profileWrapper: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center'
    // backgroundColor: Styles.colors.backgroundBlue,
    // borderWidth: 1, borderColor: 'red',
  },
  avatarPic: {
    position: 'absolute',
    zIndex: 100,
    width: '100%',
    height: '100%'
    // borderWidth: 2, borderColor: Styles.colors.darkGrey,
  },
  profileInfoWrapper: {
    position: 'absolute',
    zIndex: 200,
    bottom: 0,
    left: 0,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: Styles.colors.profileOverlay
    // backgroundColor: 'rgba(0, 255, 0, 0.75)',
    // borderWidth: 1, borderColor: 'red',
  },
  profileInfo: {
    width: '100%'
    // borderWidth: 1, borderColor: 'green',
  },
  profileName: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 22,
    color: Styles.colors.textWhite
    // borderWidth: 1, borderColor: 'green',
  },
  profileOthers: {
    fontFamily: Styles.fonts.mainFontRegular,
    fontSize: 14,
    color: Styles.colors.textWhite
  },
  profileOpenWrapper: {
    // width: '100%',
    flexDirection: 'row'
    // justifyContent: 'space-between',
    // borderWidth: 1, borderColor: 'green',
  },
  profileOpenMarginRight: {
    marginRight: 10
  },
  profileEditWrapper: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    right: 5,
    bottom: 15
    // borderTopLeftRadius: 5,
    // backgroundColor: Styles.colors.medBlue1,
  },
  profileEditIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 16,
    color: Styles.colors.textWhite
  },
  drawerAllItemsWrapper: {
    flex: 1,
    marginTop: 10,
    marginHorizontal: 20
    // borderWidth: 1, borderColor: 'red',
  },
  upperDrawers: {},
  drawerItemWrapper: {
    flexDirection: 'row',
    marginVertical: 7
    // borderWidth: 1, borderColor: 'black',
  },
  drawerItemIconWrapper: {
    width: 30,
    justifyContent: 'center',
    alignItems: 'center'
    // borderWidth: 1, borderColor: 'green',
  },
  drawerItemIconText: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 15,
    color: Styles.colors.textWhite
  },
  drawerItemIconImage: {
    width: 20,
    height: 20
    // borderWidth: 1, borderColor: 'red',
  },
  drawerItemText: {
    fontFamily: Styles.fonts.mainFontRegular,
    fontSize: 18,
    color: Styles.colors.textWhite,
    marginLeft: 20
  },
  drawerItemTextDisabled: {
    color: Styles.colors.disabledGrey
  },
  suppliesWrapper: {
    marginBottom: 10,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: Styles.colors.textWhite
  },
  supplyText: {
    marginLeft: 0
  },
  linkDrawers: {
    marginTop: 20,
    flexDirection: 'row'
  },
  linkDrawersTitle: {
    color: Styles.colors.textWhite,
    marginRight: 20
  },
  snsLinkWrapper: {
    marginHorizontal: 10
  },
  snsLink: {
    fontFamily: Styles.fonts.awesomeBrands,
    fontSize: 30,
    color: Styles.colors.textWhite
  },
  lowerDrawers: {
    flex: 1,
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingBottom: 20
    // borderWidth: 1, borderColor: 'green',
  },
  versionWrapper: {
    position: 'absolute',
    bottom: 10,
    right: 5
  },
  versionText: {
    fontSize: 10
  }
})
