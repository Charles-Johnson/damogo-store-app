import {ViewableOfferStates} from '../AllOffers'

export type SupportedLanguage = 'en' | 'ko' | 'id'
export type currencyKey = 'koreanWon' | 'indonesianRupiah'

export type StringKey =
  | 'timeIntervalSeparator'
  | 'Today'
  | 'Tomorrow'
  | 'now'
  | currencyKey
  | 'name'
  | 'linkSNSFacebook'
  | 'linkSNSInstagram'
  // General
  | 'alertCancel'
  | 'alertDiscard'
  | 'alertSave'
  | 'alertSubmit'
  | 'alertDelete'
  | 'alertOk'
  | 'timePM'
  | 'timeAM'
  | 'dateFormat'
  | 'timeFormat'
  | 'currencyFormat'
  | 'alertServerErrorTitle'
  | 'alertServerErrorText'
  // Splash
  | 'logoTagLine'
  // Login
  | 'signInText'
  | 'placeholderId'
  | 'placeholderEmail'
  | 'placeholderPassword'
  | 'forgotPassword'
  | 'buttonSignin'
  | 'disclaimer1'
  | 'disclaimer2a'
  | 'termsAndConditions'
  | 'disclaimer2b'
  | 'privacyPolicy'
  | 'PrivacyPolicyLink'
  | 'termsAndConditionsLink'
  | 'signup'
  | 'signupWith'
  | 'viewWithoutLogin'
  | 'alertSessionErrorTitle'
  | 'alertSessionErrorText'
  | 'alertAlreadyRegisteredTitle'
  | 'alertAlreadyRegisteredText'
  | 'alertBadLoginTitle'
  | 'alertBadLoginText'
  | 'alertLoginErrorTitle'
  | 'alertLoginErrorText'
  | 'disclaimer'
  | 'indonesia'
  | 'korea'
  // Carousel
  | 'slideOneTitle'
  | 'slideOneText'
  | 'slideTwoTitle'
  | 'slideTwoText'
  | 'slideThreeTitle'
  | 'slideThreeText'
  | 'slideFourTitle'
  | 'slideFourText'
  | 'slideSkip'
  | 'slideDone'
  | 'chooseYourRegion'
  // SlideDrawer
  | 'drawerItemOffersTabs'
  | 'drawerItemProfile'
  | 'drawerItemSuppliesTitle'
  | 'drawerItemSuppliesReorder'
  | 'drawerItemSuppliesHistory'
  | 'drawerItemSettings'
  | 'drawerItemCustomerSupport'
  | 'drawerItemHowToUse'
  | 'drawerItemFaq'
  | 'drawerItemTermsConditions'
  | 'drawerItemCloseAll'
  | 'drawerItemSignOut'
  | 'drawerSNSTitle'
  | 'becomeUser'
  // All Offers
  | 'offersNoUnsoldToday'
  | 'alertEditConfirmTitle'
  | 'alertEditConfirmText'
  | 'alertEditSuccessTitle'
  | 'alertEditSuccessText'
  | 'alertConfirmCloseTitle'
  | 'alertConfirmCloseText'
  | 'alertCloseSuccessTitle'
  | 'alertCloseSuccessText'
  | 'modalEditTotalQty'
  | 'modalEditTotalQtySharer'
  | 'modalEditSellBy'
  | 'pickADate'
  | 'pickATime'
  | 'datePickerConfirm'
  | 'whatsappTheUserText'
  // All Templates
  | 'allTemplatesTitle'
  | 'allTemplatesPortion'
  | 'allTemplatesItem'
  | 'allTemplatesNewTemplate'
  | 'alertAddOfferTitle'
  | 'alertAddOfferText'
  | 'alertAddSuccessTitle'
  | 'alertAddSuccessText'
  | 'alertConfirmNoNewTitle'
  | 'alertConfirmNoNewText'
  // Edit Templates
  | 'editTemplatesTitleNew'
  | 'editTemplatesTitleEdit'
  | 'editTemplatesTitlePortion'
  | 'editTemplatesTitleItem'
  | 'editTemplatesNamePlaceholder'
  | 'editTemplatesDescPlaceholder'
  | 'editTemplatesOriginalPlaceholder'
  | 'editTemplatesSalePlaceholder'
  | 'editTemplatesDiscountPlaceholder'
  | 'editTemplatesCustomPlaceholder'
  | 'editTemplatesPickupTimes'
  | 'editTemplatesSellByDate'
  | 'editTemplatesSaveButton'
  | 'editTemplatePickerPlaceholder'
  | 'alertNewPickupTitle'
  | 'alertNewPickupText'
  | 'alertCheckInputsTitle'
  | 'alertCheckInputsText'
  | 'alertDeleteTemplateTitle'
  | 'alertDeleteTemplateText'
  | 'alertMoreDiscountTitle'
  | 'alertMoreDiscountText'
  | 'alertLessDiscountText'
  | 'alertCheckSellByDateTitle'
  | 'alertCheckSellByDateText'
  | 'today'
  | 'takePhotoButtonTitle'
  | 'chooseFromLibraryButtonTitle'
  // Offer Details
  | 'offerDetailsHeader'
  | 'offerDetailsMarkPickedupTitle'
  | 'offerDetailsMarkPickedupText'
  | 'offerDetailCancelTitle'
  | 'offerDetailCancelText'
  | 'offerDetailCustomer'
  | 'offerDetailSold'
  | 'offerDetailReserved'
  | 'offerDetailPickedUp'
  | 'offerDetailPickedUpButton'
  | 'offerDetailCancelButton'
  | 'offerDetailPrices'
  | 'offerDetailOriginal'
  | 'offerDetailDiscount'
  | 'offerDetailSale'
  | 'offerDetailSaleReserved'
  | 'offerDetailPickUp'
  | 'offerQtyAndPrice'
  | 'offerDate'
  | 'offerSellByDate'
  // Profile
  | 'placeholderName'
  | 'placeholderPhone'
  | 'buttonSaveProfile'
  | 'selectImage'
  | 'profileName'
  | 'profileOwner'
  | 'profileDesc'
  | 'profileAddress'
  | 'profilePhone'
  | 'profileHomepage'
  | 'profileOpenDays'
  | 'profileOpenHours'
  | 'profileNamePlaceholder'
  | 'profileOwnerPlaceholder'
  | 'profileAddressPlaceholder'
  | 'profileDescPlaceholder'
  | 'profilePhonePlaceholder'
  | 'profileHomepagePlaceholder'
  | 'profileOpenDaysPlaceholder'
  | 'profileOpenHoursPlaceholder'
  | 'alertChangesMadeTitle'
  | 'alertChangesMadeText'
  | 'alertProfileSavedTitle'
  | 'alertProfileSavedText'
  | 'alertProfileDescTooLongTitle'
  | 'alertProfileDescTooLongText'
  | 'alertNoChangesTitle'
  | 'alertNoChangesText'
  // DGUploadedImage
  | 'popupTitleSelectImage'
  // Sign Out
  | 'signOutConfirmTitle'
  | 'signOutConfirmText'
  | 'signOutOK'
  // Reorder Supplies
  | 'reorderSuppliesTitle'
  | 'reorderSubmitButton'
  | 'alertSubmitOrderTitle'
  | 'alertSubmitOrderText'
  | 'alertSubmitEmptyTitle'
  | 'alertSubmitEmptyText'
  // Order Confirmation
  | 'orderConfirmTitle'
  | 'orderText'
  | 'orderSupplyFiltersTitle'
  | 'orderSupplyFiltersDate'
  | 'orderSupplyFiltersType'
  | 'orderSupplyFiltersForward'
  | 'orderSupplyFiltersReverse'
  | 'orderSupplyFiltersForks'
  | 'orderSupplyFiltersSpoons'
  | 'orderSupplyFiltersChopsticks'
  | 'orderSupplyFiltersContainers'
  | 'orderSupplyFiltersBags'
  | 'orderSupplyFiltersBowls'
  | 'alertCameraPermissionTitle'
  | 'alertCameraPermissionText'
  // Notifications
  | 'notificationsSoldOfferTitle'
  | 'notificationsReservedOfferTitle'
  | 'notificationsSoldOfferText'
  | 'notificationsReservedOfferText'
  // Scan QR Code
  | 'scanQRCodeTitle'
  | 'scanQRInvalidCodeTitle'
  | 'scanQRInvalidCodeText'
  | 'scanQRSuccessTitle'
  | 'scanQRSuccessText'
  | 'scanQRPickupErrorTitle'
  | 'scanQRPickupErrorText'
  // Settings
  | 'settingsLanguageTitle'
  | 'settingsLanguageText'
  | 'settingsNotificationsTitle'
  | 'settingsNotificationsEnable'
  | 'settingsNotificationsMute'
  | 'settingsDefaultPickupTitle'
  | 'settingsChangePasswordTitle'
  | 'settingsChangePasswordText'
  | 'settingsChangePasswordOld'
  | 'settingsChangePasswordNew'
  | 'settingsChangePasswordConfirm'
  | 'settingsChangePasswordButton'
  | 'passwordError'
  | 'passwordChangeErrorMessage'
  | 'oldPasswordErrorMessage'
  | 'passwordUpdated'
  | 'passwordUpdatedMessage'
  // Terms and Conditions
  | 'howToUseQuestion1'
  | 'howToUseAnswer1'
  | 'howToUseQuestion2'
  | 'howToUseAnswer2'
  | 'howToUseQuestion3'
  | 'howToUseAnswer3'
  | 'howToUseQuestion4'
  | 'howToUseAnswer4'
  | 'howToUseQuestion5'
  | 'howToUseAnswer5'
  | 'signupCheckPasswordTitle'
  | 'signupPasswordLength'
  | 'signupPasswordMismatch'
  // howToUse: "1) Uploading an excess food item for DamoGO users to purchase:\n    a) Open the DamoGO app and click the food menu icon on the bottom right\n    b) Choose an existing template for that item (if it is a new item with no pre-existing template go to #2 below)\n    c) Click “+” on the food item\n    d) Choose number of items available for upload\n    e) Click “ok” and confirm by clicking “submit”\n    f) You will see the item in the home screen/my uploads under “unsold”\n    g)If you need to edit the pick-up times, price and/or discount amount, click the edit icon to make the changes\n\n2) Creating a brand new item template with no pre-existing template:\n    a) Open app and click the food menu icon on the bottom right\n    b) Click “new template” at top\n    c)Input item name (i.e. “bacon cheeseburger”, “lunch buffet”, etc.), choose unit of measurement (optional), and a description (optional). Input the original price and EITHER % discount or new discounted price (choose 1 only). Choose the pick up time range you want for the customer to pick up the item. Input sell by date if necessary (optional).\n    d) Save item and refer to #1 above\n\n3) When a customer makes a purchase of one of your items on the DamoGO app:\n    a) You will see the purchase under the “sold” section of the home screen\n    b) If necessary, prepare item for customer pick up \n\n4) When a customer comes into the store to pick up the purchased item\n    a) Ask to see the QR code receipt in the DamoGO app on the customers smartphone\n    b) Scan the QR code using your app on your smartphone - click QR code icon on top right of app\n    c) Customer’s receipt will be marked “redeemed” on their app and item will automatically be marked as “picked up” on your store version of the app\n    d) If necessary, input the transaction on your store POS\n    e) Give the customer your delicious food!\n\n5) Ordering new supplies (if necessary)\n    a) Go to the menu bar on top-left of app and click “Reorder Supplies”\n    b) Choose quantities of each item you want to order\n    c) Click “submit order” - you will see the order history under “Supplies Order History”\n",
  // Customer Service
  | 'customerServiceText'
  | 'updateDescriptionPrefix'
  | 'updateMandatoryContinueButtonLabel'
  | 'updateMandatoryUpdateMessage'
  | 'updateOptionalIgnoreButtonLabel'
  | 'updateOptionalInstallButtonLabel'
  | 'updateOptionalUpdateMessage'
  | 'updateTitle'
  | 'orDivider'
  | 'contactCSviaWS'
  | 'hereLink'
  | 'receiptCode'
  | 'quantity'

export type ArrayKey = 'monthNames' | 'shortMonthNames' | 'dayOfTheWeek'

export type Unit =
  | 'grams'
  | 'small'
  | 'medium'
  | 'large'
  | 'regular'
  | 'ml'
  | 'pieces'
  | 'cups'
  | 'bottles'
  | 'packs'
  | 'boxes'
  | 'sets'
  | 'portions'
  | 'bunches'
  | 'cake'
  | 'sandwiches'
  | 'custom'

const lang: {
  [l in SupportedLanguage]: {[k in StringKey]: string} &
    {[k in ArrayKey]: string[]} & {
      itemStates: {[state in ViewableOfferStates]: string}
      unitOptions: {[unit in Unit]: string}
      allSupplies: {
        [k in
          | 'forks'
          | 'spoons'
          | 'chopsticks'
          | 'foodContainers'
          | 'bags'
          | 'soupBowls']: string
      }
    }
} = {
  en: {
    now: 'Now',
    Tomorrow: 'Tomorrow',
    Today: 'Today',
    timeIntervalSeparator: ' - ',
    dayOfTheWeek: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    name: 'ENGLISH',
    linkSNSFacebook: 'https://www.facebook.com/damogoKR/',
    linkSNSInstagram: 'https://instagram.com/damogo_kr',
    // General
    alertCancel: 'Cancel',
    alertDiscard: 'Discard',
    alertSave: 'SAVE',
    alertSubmit: 'SUBMIT',
    alertDelete: 'DELETE',
    alertOk: 'OK',
    timePM: 'PM',
    timeAM: 'AM',
    dateFormat: '{{0}} {{1}}, {{2}}',
    timeFormat: '{{0}}:{{1}} {{2}}',
    currencyFormat: '{{0}}{{1}}',
    monthNames: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December'
    ],
    shortMonthNames: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec'
    ],
    itemStates: {S: 'Sold', U: 'Unsold', P: 'Picked Up', R: 'Reserved'},
    alertServerErrorTitle: 'Sorry!',
    alertServerErrorText:
      "We're experiencing temporary difficulty with our servers. Please try again, later!",
    // Splash
    logoTagLine: 'Create taste, not waste.',
    // Login
    signInText: 'Sign in with your current account',
    placeholderId: 'ID',
    placeholderEmail: 'Email',
    placeholderPassword: 'Password',
    forgotPassword: 'Forgot password?',
    buttonSignin: 'SIGN IN',
    disclaimer1: 'By creating your DamoGO account, you agree',
    disclaimer2a: 'to our',
    termsAndConditions: 'Terms of Use',
    disclaimer2b: 'and',
    privacyPolicy: 'Privacy Policy',
    PrivacyPolicyLink: 'html/PP_TC.html?reg={{0}}&type=partner&doc=PP',
    termsAndConditionsLink: 'html/PP_TC.html?reg={{0}}&type=partner&doc=TC',
    signup: 'Sign Up',
    signupWith: 'Sign up with',
    viewWithoutLogin: 'View offers without logging in',
    alertSessionErrorTitle: 'Session Problem',
    alertSessionErrorText:
      'Looks like a problem with your session or login. Please login, again',
    alertAlreadyRegisteredTitle: 'Already Registered?',
    alertAlreadyRegisteredText:
      'Please request DamoGO team for approving your account. \n For Debug: {{0}}',
    alertBadLoginTitle: 'Wrong password or account name!',
    alertBadLoginText: 'Please try again or contact customer support.',
    alertLoginErrorTitle: 'Problem logging in!',
    alertLoginErrorText: 'Check your internet connection and please try again.',
    disclaimer:
      'By logging in you agree to our _Terms of Use=terms_ and _Privacy Policy=privacy_',
    indonesia: 'Indonesia',
    korea: 'South Korea',
    // Carousel
    slideOneTitle: 'INCREASE REVENUE\nand save on costs!',
    slideOneText:
      'Sell unsold food you would have otherwise\nthrown away and reduce your\nfood waste and food costs!',
    slideTwoTitle: 'REACH NEW CUSTOMERS',
    slideTwoText:
      'Increase exposure to new and\nlocal customers thru our platform.',
    slideThreeTitle: 'FREE MARKETING',
    slideThreeText:
      'Get promoted on our social media\nand other media outlets.\n\nStrengthen your brand image by\nshowing that you care about\nfood waste reduction and the planet\nand benefit from being a socially responsible business.',
    slideFourTitle: 'COMPLETELY RISK-FREE',
    slideFourText:
      'Signup is free, no monthly charges, no\nminimum terms, no hidden fees,\nand you can cancel anytime!',
    slideSkip: 'Skip',
    slideDone: 'Done',
    chooseYourRegion: 'Please choose your region',
    // SlideDrawer
    drawerItemOffersTabs: 'My Uploads',
    drawerItemProfile: 'Profile',
    drawerItemSuppliesTitle: 'SUPPLIES',
    drawerItemSuppliesReorder: 'Reorder Supplies',
    drawerItemSuppliesHistory: 'Supplies Order History',
    drawerItemSettings: 'Settings',
    drawerItemCustomerSupport: 'Customer Support',
    drawerItemHowToUse: 'How To Use',
    drawerItemFaq: 'FAQ',
    drawerItemTermsConditions: 'Terms & Conditions',
    drawerItemCloseAll: 'Sold Out',
    drawerItemSignOut: 'Sign Out',
    drawerSNSTitle: 'Find us also on...',
    becomeUser: 'Become a user',
    // All Offers
    offersNoUnsoldToday: 'Make more money by uploading excess food now!',
    alertEditConfirmTitle: 'Confirm Quantity',
    alertEditConfirmText:
      'Are you sure you want to sell {{0}} offers for {{1}}?',
    alertEditSuccessTitle: 'Success!',
    alertEditSuccessText: 'Quantity has been updated!',
    alertConfirmCloseTitle: 'Confirm',
    alertConfirmCloseText:
      'Are you sure you want to remove and close ALL of TODAY’s unclaimed offers?',
    alertCloseSuccessTitle: 'Success!',
    alertCloseSuccessText: 'Closing complete!',
    modalEditTotalQty: 'How many TOTAL {{0}} to SELL? (1-99)',
    modalEditTotalQtySharer: 'How many TOTAL {{0}} to UPLOAD? (1-99)',
    modalEditSellBy: 'Until what date is this offer available?',
    koreanWon: '₩', // Normal to not have a space for ₩
    indonesianRupiah: 'Rp ', // So that there a space between unit and amount
    pickADate: 'Pick a date',
    pickATime: 'Pick a time',
    datePickerConfirm: 'Confirm',
    whatsappTheUserText: 'WhatsApp the user to arrange pick up',
    // All Templates
    allTemplatesTitle: 'Product Setup',
    allTemplatesPortion: 'PORTION',
    allTemplatesItem: 'ITEM',
    allTemplatesNewTemplate: 'New Template',
    alertAddOfferTitle: 'Confirm',
    alertAddOfferText: 'Are you sure you want to sell {{0}} offers for {{1}}?',
    alertAddSuccessTitle: 'Success!',
    alertAddSuccessText: 'Your new offers have been added to the list.',
    alertConfirmNoNewTitle: 'Confirm',
    alertConfirmNoNewText: 'No new offers added.',
    // Edit Templates
    editTemplatesTitleNew: 'New Template',
    editTemplatesTitleEdit: 'Edit Template',
    editTemplatesTitlePortion: 'Template',
    editTemplatesTitleItem: 'Item',
    editTemplatesNamePlaceholder: 'Name',
    editTemplatesDescPlaceholder: 'Description (200 char max.)',
    editTemplatesOriginalPlaceholder: 'Original Price',
    editTemplatesSalePlaceholder: 'Sale Price',
    editTemplatesDiscountPlaceholder: 'Discount',
    editTemplatesCustomPlaceholder: 'Please enter custom unit.',
    editTemplatesPickupTimes: 'Pick Up Times',
    editTemplatesSellByDate: 'Sell-By Date',
    editTemplatesSaveButton: 'SAVE TEMPLATE',
    editTemplatePickerPlaceholder: 'Select a unit...',
    alertNewPickupTitle: 'Pickup Times',
    alertNewPickupText:
      "Looks like this is the first time you've entered pickup times. Would you like to save these times and use them as default values in future templates?",
    alertCheckInputsTitle: 'Please check inputs.',
    alertCheckInputsText: 'Please check your inputs and try again.',
    alertDeleteTemplateTitle: 'Delete Template',
    alertDeleteTemplateText: 'Are you sure you want to delete this template?',
    alertMoreDiscountTitle: 'ERROR!',
    alertMoreDiscountText: 'Discounted price must be {{0}}% or more!',
    alertLessDiscountText: 'Discounted price should be at most {{0}}%',
    alertCheckSellByDateTitle: 'Sell-By Date',
    alertCheckSellByDateText:
      'Sell-By date must be 10 minutes or more from now',
    unitOptions: {
      // orders: "Order(s)",
      grams: 'Grams',
      small: 'Small',
      medium: 'Medium',
      large: 'Large',
      regular: 'Regular',
      ml: 'mL',
      pieces: 'Piece(s)',
      cups: 'Cup(s)',
      bottles: 'Bottle(s)',
      packs: 'Pack(s)',
      boxes: 'Box(es)',
      sets: 'Set(s)',
      portions: 'Portion(s)',
      bunches: 'Bunch(es)',
      cake: 'Cake(s)',
      sandwiches: 'Sandwich(es)',
      custom: 'Custom'
    },
    today: 'Sell-by date as today',
    takePhotoButtonTitle: 'Take Photo ...',
    chooseFromLibraryButtonTitle: 'Choose From Library ...',

    // Offer Details
    offerDetailsHeader: 'Offer Details',
    offerDetailsMarkPickedupTitle: 'Mark Picked Up',
    offerDetailsMarkPickedupText:
      'Are you sure you want to mark this offer as Picked Up?',
    offerDetailCancelTitle: 'Cancel Order',
    offerDetailCancelText:
      'Are you sure you want to cancel and remove this sold offer? A notification will be sent to the customer.',
    offerDetailCustomer: 'Customer',
    offerDetailSold: 'SOLD',
    offerDetailReserved: 'RESERVED',
    offerDetailPickedUp: 'PICKED UP',
    offerDetailPickedUpButton: 'Mark Picked Up',
    offerDetailCancelButton: 'Cancel Order',
    offerDetailPrices: 'Prices',
    offerDetailOriginal: 'Orig',
    offerDetailDiscount: 'Disc',
    offerDetailSale: 'SOLD!',
    offerDetailSaleReserved: 'RESERVED!',
    offerDetailPickUp: 'Pick Up',
    offerQtyAndPrice: 'Total',
    offerDate: 'Offer Date',
    offerSellByDate: 'Sell-By Date',
    // Profile
    placeholderName: 'Name',
    placeholderPhone: 'Phone',
    buttonSaveProfile: 'SAVE PROFILE',
    selectImage: 'Select Image',
    profileName: 'Name',
    profileOwner: 'Owner',
    profileDesc: 'Desc',
    profileAddress: 'Address',
    profilePhone: 'Phone',
    profileHomepage: 'Web',
    profileOpenDays: 'Open Days',
    profileOpenHours: 'Hours',
    profileNamePlaceholder: 'Name',
    profileOwnerPlaceholder: 'Enter Owner Name',
    profileAddressPlaceholder: 'Enter Address',
    profileDescPlaceholder: 'Enter Description (200 char max.)',
    profilePhonePlaceholder: '(eg. +82 02 123-4567)',
    profileHomepagePlaceholder: 'Enter homepage address.',
    profileOpenDaysPlaceholder: '(eg. MTuWThF)',
    profileOpenHoursPlaceholder: '(eg. 10h-20h)',
    alertChangesMadeTitle: 'Save changes?',
    alertChangesMadeText:
      'Changes were made. Are you sure you want to go back?',
    alertProfileSavedTitle: 'Profile Saved',
    alertProfileSavedText: 'Your data has been successfully saved!',
    alertProfileDescTooLongTitle: 'Description Too Long!',
    alertProfileDescTooLongText:
      'Description can only be 200 characters max. Please edit and try again.',
    alertNoChangesTitle: 'No Changes',
    alertNoChangesText: 'No changes made.',
    // DGUploadedImage
    popupTitleSelectImage: 'Select Image',
    // Sign Out
    signOutConfirmTitle: 'Sign Out?',
    signOutConfirmText: 'Are you sure you would like to sign out?',
    signOutOK: 'SIGN OUT',
    // Reorder Supplies
    reorderSuppliesTitle: 'Reorder Supplies',
    reorderSubmitButton: 'SUBMIT ORDER',
    alertSubmitOrderTitle: 'Submit Order?',
    alertSubmitOrderText: 'Are you sure you want to submit the order?',
    alertSubmitEmptyTitle: 'Nothing to Order',
    alertSubmitEmptyText:
      'There were no items selected to order. Please check and try again.',
    allSupplies: {
      forks: 'Forks',
      spoons: 'Spoons',
      chopsticks: 'Chopsticks',
      foodContainers: 'Food Containers',
      bags: 'Bags',
      soupBowls: 'Soup Bowls'
    },
    // Order Confirmation
    orderConfirmTitle: 'Order Confirmation',
    orderText: 'Order',
    orderSupplyFiltersTitle: 'Filters',
    orderSupplyFiltersDate: 'DATE',
    orderSupplyFiltersType: 'TYPE',
    orderSupplyFiltersForward: 'OLDEST FIRST',
    orderSupplyFiltersReverse: 'MOST RECENT FIRST',
    orderSupplyFiltersForks: 'FORKS',
    orderSupplyFiltersSpoons: 'SPOONS',
    orderSupplyFiltersChopsticks: 'CHOPSTICKS',
    orderSupplyFiltersContainers: 'CONTAINERS',
    orderSupplyFiltersBags: 'BAGS',
    orderSupplyFiltersBowls: 'BOWLS',
    alertCameraPermissionTitle: 'Camera Permissions',
    alertCameraPermissionText:
      'We need your permission to use your camera phone.',
    // Notifications
    notificationsSoldOfferTitle: 'New Sold Offer!',
    notificationsReservedOfferTitle: 'New Reserved Offer!',
    notificationsSoldOfferText:
      'An offer was sold. Click OK to see sold offers.',
    notificationsReservedOfferText:
      'An offer was reserved. Click OK to see reserved offers.',
    // Scan QR Code
    scanQRCodeTitle: 'Scan QR Code',
    scanQRInvalidCodeTitle: 'Invalid QR Code',
    scanQRInvalidCodeText:
      'Unfortunately, this is not a valid Damogo QR order code. Please try another code.',
    scanQRSuccessTitle: 'SUCCESS!',
    scanQRSuccessText: 'Order was successfully marked as picked up!',
    scanQRPickupErrorTitle: 'SORRY!',
    scanQRPickupErrorText: 'There are no open orders with this id.',
    // Settings
    settingsLanguageTitle: 'LANGUAGE',
    settingsLanguageText: 'Change language to:',
    settingsNotificationsTitle: 'NOTIFICATIONS',
    settingsNotificationsEnable:
      'Enable notifications for new customer purchases.',
    settingsNotificationsMute: 'Mute notification sounds.',
    settingsDefaultPickupTitle: 'DEFAULT PICKUP TIMES',
    settingsChangePasswordTitle: 'CHANGE PASSWORD',
    passwordError: 'Password Error',
    passwordChangeErrorMessage:
      'There was a problem changing your password. Please check your new password and try again.',
    oldPasswordErrorMessage:
      'There was a problem with your old password. Please re-enter it and try again.',
    passwordUpdated: 'Password Updated',
    passwordUpdatedMessage:
      'Your password has been updated. Please use your new password the next time you log in',
    settingsChangePasswordText: 'Passwords must be at least {{0}} characters.',
    settingsChangePasswordOld: 'Old Password',
    settingsChangePasswordNew: 'New Password',
    settingsChangePasswordConfirm: 'Confirm New Password',
    settingsChangePasswordButton: 'SAVE PASSWORD',
    // Terms and Conditions
    howToUseQuestion1:
      'Uploading an excess food item for DamoGO users to purchase:',
    howToUseAnswer1:
      '1. Open the DamoGO app and click the food menu icon on the bottom right\n2. Choose an existing template for that item (if it is a new item with no pre-existing template go to #2 below)\n3. Click “+” on the food item\n4. Choose number of items available for upload\n5. Click “ok” and confirm by clicking “submit”\n6. You will see the item in the home screen/my uploads under “unsold”\n7. If you need to edit the pick-up times, price and/or discount amount, click the edit icon to make the changes',
    howToUseQuestion2:
      'Creating a brand new item template with no pre-existing template:',
    howToUseAnswer2:
      '1. Open app and click the food menu icon on the bottom right\n2. Click “new template” at top\n3. Input item name (i.e. “bacon cheeseburger”, “lunch buffet”, etc.), choose unit of measurement (optional), and a description (optional). Input the original price and EITHER % discount or new discounted price (choose 1 only). Choose the pick up time range you want for the customer to pick up the item. Input sell by date if necessary (optional).\n4. Save item and refer to #1 above',
    howToUseQuestion3:
      'When a customer makes a purchase of one of your items on the DamoGO app:',
    howToUseAnswer3:
      '1. You will see the purchase under the “sold” section of the home screen\n2. If necessary, prepare item for customer pick up ',
    howToUseQuestion4:
      'When a customer comes into the store to pick up the purchased item:',
    howToUseAnswer4:
      '1. Ask to see the QR code receipt in the DamoGO app on the customers smartphone\n2. Scan the QR code using your app on your smartphone - click QR code icon on top right of app\n3. Customer’s receipt will be marked “redeemed” on their app and item will automatically be marked as “picked up” on your store version of the app\n4. If necessary, input the transaction on your store POS\n5. Give the customer your delicious food!',
    howToUseQuestion5: 'Ordering new supplies (if necessary):',
    howToUseAnswer5:
      '1. Go to the menu bar on top-left of app and click “Reorder Supplies”\n2. Choose quantities of each item you want to order\n3. Click “submit order” - you will see the order history under “Supplies Order History”',
    signupCheckPasswordTitle: 'Check Password',
    signupPasswordLength: 'Passwords must be at least {{0}} characters long.',
    signupPasswordMismatch: 'Passwords do not match.',
    // howToUse: "1) Uploading an excess food item for DamoGO users to purchase:\n    a) Open the DamoGO app and click the food menu icon on the bottom right\n    b) Choose an existing template for that item (if it is a new item with no pre-existing template go to #2 below)\n    c) Click “+” on the food item\n    d) Choose number of items available for upload\n    e) Click “ok” and confirm by clicking “submit”\n    f) You will see the item in the home screen/my uploads under “unsold”\n    g)If you need to edit the pick-up times, price and/or discount amount, click the edit icon to make the changes\n\n2) Creating a brand new item template with no pre-existing template:\n    a) Open app and click the food menu icon on the bottom right\n    b) Click “new template” at top\n    c)Input item name (i.e. “bacon cheeseburger”, “lunch buffet”, etc.), choose unit of measurement (optional), and a description (optional). Input the original price and EITHER % discount or new discounted price (choose 1 only). Choose the pick up time range you want for the customer to pick up the item. Input sell by date if necessary (optional).\n    d) Save item and refer to #1 above\n\n3) When a customer makes a purchase of one of your items on the DamoGO app:\n    a) You will see the purchase under the “sold” section of the home screen\n    b) If necessary, prepare item for customer pick up \n\n4) When a customer comes into the store to pick up the purchased item\n    a) Ask to see the QR code receipt in the DamoGO app on the customers smartphone\n    b) Scan the QR code using your app on your smartphone - click QR code icon on top right of app\n    c) Customer’s receipt will be marked “redeemed” on their app and item will automatically be marked as “picked up” on your store version of the app\n    d) If necessary, input the transaction on your store POS\n    e) Give the customer your delicious food!\n\n5) Ordering new supplies (if necessary)\n    a) Go to the menu bar on top-left of app and click “Reorder Supplies”\n    b) Choose quantities of each item you want to order\n    c) Click “submit order” - you will see the order history under “Supplies Order History”\n",
    // Customer Service
    customerServiceText:
      'For any assistance, please don’t hesitate to contact us at',
    updateDescriptionPrefix: ' Description: ',
    updateMandatoryContinueButtonLabel: 'Continue',
    updateMandatoryUpdateMessage:
      'An update is available that must be installed.',
    updateOptionalIgnoreButtonLabel: 'Ignore',
    updateOptionalInstallButtonLabel: 'Install',
    updateOptionalUpdateMessage:
      'An update is available. Would you like to install it?',
    updateTitle: 'Update available',
    // Customer Support
    orDivider: 'Or',
    contactCSviaWS: 'WhatsApp our CS team by clicking',
    hereLink: 'here',
    receiptCode: 'Receipt Code',
    quantity: 'Quantity'
  },

  ko: {
    now: '현재',
    Tomorrow: '내일',
    Today: '오늘',
    timeIntervalSeparator: '~',
    dayOfTheWeek: ['일', '월', '화', '수', '목', '금', '토'],
    name: '한국어',
    linkSNSFacebook: 'https://www.facebook.com/damogoKR/',
    linkSNSInstagram: 'https://instagram.com/damogo_kr',
    // General
    alertCancel: '취소',
    alertDiscard: '저장하지 않음',
    alertSave: '저장',
    alertSubmit: '확인',
    alertDelete: '삭제',
    alertOk: '확인',
    timePM: '오후',
    timeAM: '오전',
    dateFormat: '{{0}} {{1}}일 {{2}}년',
    timeFormat: '{{2}} {{0}}:{{1}}',
    currencyFormat: '{{1}}{{0}}',
    monthNames: [
      '1월',
      '2월',
      '3월',
      '4월',
      '5월',
      '6월',
      '7월',
      '8월',
      '9월',
      '10월',
      '11월',
      '12월'
    ],
    shortMonthNames: [
      '1월',
      '2월',
      '3월',
      '4월',
      '5월',
      '6월',
      '7월',
      '8월',
      '9월',
      '10월',
      '11월',
      '12월'
    ],
    itemStates: {S: '품절', U: '재고', P: '픽업 완료', R: '예약'},
    alertServerErrorTitle: '죄송해요!',
    alertServerErrorText:
      '현재 서버에 일시적인 문제가 있어요. 다시 한번 시도해 주세요!',
    // Splash
    logoTagLine: 'Create taste, not waste.',
    // Login
    signInText: '현재 계정으로 로그인하기',
    placeholderId: '아이디',
    placeholderEmail: '이메일',
    placeholderPassword: '암호',
    forgotPassword: '암호를 잊으셨나요?',
    buttonSignin: '로그인',
    disclaimer1: 'DamoGO 계정 생성하기',
    disclaimer2a: '다모고',
    termsAndConditions: '이용약관',
    disclaimer2b: '및',
    privacyPolicy: '개인정보처리방침',
    PrivacyPolicyLink: 'html/PP_TC.html?reg={{0}}&type=partner&doc=PP',
    termsAndConditionsLink: 'html/PP_TC.html?reg={{0}}&type=partner&doc=TC',
    signup: '회원가입',
    signupWith: '가입하기',
    viewWithoutLogin: '로그인하지 않고 둘러보기',
    alertSessionErrorTitle: '로그인 오류',
    alertSessionErrorText: '로그인이 실패했어요. 다시 시도해주세요.',
    alertAlreadyRegisteredTitle: '이미 가입하셨나요?',
    alertAlreadyRegisteredText:
      'DamoGO 고객지원팀에 문의해주세요. \n For Debug: {{0}}',
    alertBadLoginTitle: '계정 또는 암호가 틀렸어요!',
    alertBadLoginText: '다시 시도하거나, 고객지원팀에게 문의해주세요.',
    alertLoginErrorTitle: '로그인 오류!',
    alertLoginErrorText: '인터넷 연결 상태를 확인 후 다시 시도해주세요.',
    disclaimer:
      '로그인시 _다모고의 서비스 이용약관=terms_ 및 _개인정보 처리방침=privacy_에 동의하는 것으로 간주합니다.',
    indonesia: '인도네시아',
    korea: '대한민국',
    // Carousel
    slideOneTitle: '추가 수익은 올리고,\n고정비는 낮추세요!',
    slideOneText:
      '소진되지 못한 음식을 판매해서,\n음식물 쓰레기와 처리비용을\n모두 줄일 수 있어요!',
    slideTwoTitle: '신규 고객 만들기',
    slideTwoText:
      '플랫폼을 통해 신규 고객 그리고,\n매장 주변 고객에게 홍보가 가능해요.',
    slideThreeTitle: '무료 마케팅 기능',
    slideThreeText:
      'SNS 및 기타 미디어 매체에 홍보하세요.\n\n우리 매장은 음식물쓰레기 감소와 환경에 관심을 가지고 있고\n사회적인 책임을 다하면서도 이익을 얻는다는 것을 보여주고\n매장과 브랜드 이미지를 강화하세요.',
    slideFourTitle: '위험 부담 없음',
    slideFourText:
      '가입비 무료, 월 사용료,\n최소 사용 기간, 숨겨진 수수료는 없어요,\n취소는 언제든지 할 수 있어요!',
    slideSkip: '건너뛰기',
    slideDone: '완료',
    chooseYourRegion: '지역을 선택해주세요',
    // SlideDrawer
    drawerItemOffersTabs: '전체 주문내역',
    drawerItemProfile: '프로필',
    drawerItemSuppliesTitle: '포장비품',
    drawerItemSuppliesReorder: '포장비품 주문하기',
    drawerItemSuppliesHistory: '포장비품 주문내역',
    drawerItemSettings: '설정',
    drawerItemCustomerSupport: '고객 지원',
    drawerItemHowToUse: '사용 방법',
    drawerItemFaq: '자주 묻는 질문',
    drawerItemTermsConditions: '이용약관',
    drawerItemCloseAll: 'Sold Out',
    drawerItemSignOut: '로그아웃',
    drawerSNSTitle: '팔로우하러 가기:',
    becomeUser: 'Become a user',
    // All Offers
    offersNoUnsoldToday:
      '소진되지 못한 음식을 업로드해서 추가 매출을 올려보세요!',
    alertEditConfirmTitle: '수량 확인',
    alertEditConfirmText: '{{1}}수량을 변경하시겠어요?',
    alertEditSuccessTitle: '완료!',
    alertEditSuccessText: '수량 변경이 완료 됐어요!',
    alertConfirmCloseTitle: '확인',
    alertConfirmCloseText: '오늘 판매되지 못한 음식을 모두 삭제하시겠어요?',
    alertCloseSuccessTitle: '완료!',
    alertCloseSuccessText: '삭제 완료!',
    modalEditTotalQty: '{{0}} 몇 개를 판매할까요? (1-99)',
    modalEditTotalQtySharer: '{{0}} 몇 개를 업로드할까요? (1-99)',
    modalEditSellBy: '판매 종료 날짜를 설정해주세요',
    koreanWon: '원',
    indonesianRupiah: '루피아',
    pickADate: '날짜 선택',
    pickATime: '시간 선택',
    datePickerConfirm: '확인',
    whatsappTheUserText: 'WhatsApp the user to arrange pick up',
    // All Templates
    allTemplatesTitle: '상품 설정',
    allTemplatesPortion: '1인분',
    allTemplatesItem: '상품',
    allTemplatesNewTemplate: '새로운 제품 등록',
    alertAddOfferTitle: '최종 수량 확인',
    alertAddOfferText: '{{1}} 업로드 하시겠어요?',
    alertAddSuccessTitle: '완료!',
    alertAddSuccessText: '이제 다모고 고객들이 상품을 구매할 수 있어요.',
    alertConfirmNoNewTitle: '확인',
    alertConfirmNoNewText: '판매 가능한 상품이 없어요. 추가해주세요',
    // Edit Templates
    editTemplatesTitleNew: '새로운 제품정보 입력',
    editTemplatesTitleEdit: '제품정보 변경하기',
    editTemplatesTitlePortion: '제품정보 변경하기',
    editTemplatesTitleItem: '상품명',
    editTemplatesNamePlaceholder: '메뉴 이름',
    editTemplatesDescPlaceholder: '메뉴를 소개해주세요(최대 200글자)',
    editTemplatesOriginalPlaceholder: '기존 판매 금액',
    editTemplatesSalePlaceholder: '할인 금액',
    editTemplatesDiscountPlaceholder: '할인율',
    editTemplatesCustomPlaceholder: '직접입력',
    editTemplatesPickupTimes: '픽업 가능 시간 설정',
    editTemplatesSellByDate: '판매 기한 설정',
    editTemplatesSaveButton: '저장',
    editTemplatePickerPlaceholder: '수량 설정...',
    alertNewPickupTitle: '픽업 시간 설정',
    alertNewPickupText:
      '처음으로 픽업 시간을 입력하셨네요. 이 시간을 기본값으로 설정할까요 ?',
    alertCheckInputsTitle: '픽업 시간 확인.',
    alertCheckInputsText: '입력한 시간을 다시 한 번 확인해주세요.',
    alertDeleteTemplateTitle: '메뉴 삭제하기',
    alertDeleteTemplateText: '해당 상품을 정말 삭제하시겠어요?',
    alertMoreDiscountTitle: '불가능해요!',
    alertMoreDiscountText: '할인은 최소 {{0}}%이상만 가능해요!',
    alertLessDiscountText: '할인 가격은 최대 {{0}}%여야 합니다!',
    alertCheckSellByDateTitle: '판매 기한 확인',
    alertCheckSellByDateText: '판매 기한은 최소 10분이에요!',
    unitOptions: {
      // orders: "수량 설정",
      grams: '그램(g)',
      small: '스몰(Small)',
      medium: '미디움(Medium)',
      large: '라지(Large)',
      regular: '보통',
      ml: '밀리리터(ml)',
      pieces: '조각',
      cups: '잔',
      bottles: '병',
      packs: '팩',
      boxes: '상자',
      sets: '세트',
      portions: '인분',
      bunches: '다발',
      cake: '케익',
      sandwiches: '샌드위치',
      custom: '직접입력'
    },
    today: '판매 기한 오늘로 설정하기',
    takePhotoButtonTitle: '사진 촬영 ...',
    chooseFromLibraryButtonTitle: '앨범에서 선택하기 ...',
    // Offer Details
    offerDetailsHeader: '상세 주문내역',
    offerDetailsMarkPickedupTitle: '픽업 완료',
    offerDetailsMarkPickedupText: '이 제품을 픽업으로 표시할까요?',
    offerDetailCancelTitle: '주문 취소',
    offerDetailCancelText:
      '등록된 메뉴를 취소할까요? 고객이 취소 알림을 수신하게 됩니다.',
    offerDetailCustomer: '고객',
    offerDetailSold: '구매 완료',
    offerDetailReserved: '문 완료',
    offerDetailPickedUp: '픽업',
    offerDetailPickedUpButton: '픽업 완료',
    offerDetailCancelButton: '주문 취소',
    offerDetailPrices: '가격',
    offerDetailOriginal: '기존가격',
    offerDetailDiscount: '할인율',
    offerDetailSale: '구매 완료!!',
    offerDetailSaleReserved: '주문 완료!',
    offerDetailPickUp: '픽업',
    offerQtyAndPrice: 'Total',
    offerDate: '등록 일자',
    offerSellByDate: '판매 기한',
    // Profile
    placeholderName: '매장명',
    placeholderPhone: '매장 연락처',
    buttonSaveProfile: '프로필 저장하기',
    selectImage: '이미지 선택하기',
    profileName: '매장명',
    profileOwner: '담당자',
    profileDesc: '매장소개',
    profileAddress: '주소',
    profilePhone: '연락처',
    profileHomepage: '홈페이지',
    profileOpenDays: '영업일',
    profileOpenHours: '영업시간',
    profileNamePlaceholder: '매장명',
    profileOwnerPlaceholder: '담당자 성함을 입력해주세요',
    profileDescPlaceholder: '매장 소개를 입력해주세요(최대 200글자)',
    profileAddressPlaceholder: '예) 다모고동7-7',
    profilePhonePlaceholder: '예) 010-0000-0000',
    profileHomepagePlaceholder: '홈페이지나 SNS주소를 입력해주세요.',
    profileOpenDaysPlaceholder: '예) 월/화/수/목/금',
    profileOpenHoursPlaceholder: '예) 9시-21시)',
    alertChangesMadeTitle: '변경사항을 저장하시겠어요?',
    alertChangesMadeText: '변경사항이 있어요. 돌아가시겠어요?',
    alertProfileSavedTitle: '프로필 저장하기',
    alertProfileSavedText: '정보 변경이 완료 됐어요!',
    alertProfileDescTooLongTitle: '매장 소개 입력이 실패했어요!',
    alertProfileDescTooLongText:
      '최대 200글자까지 입력이 가능해요. 변경 후 다시 시도해주세요.',
    alertNoChangesTitle: '변화가 없습니다',
    alertNoChangesText: '변화가 전혀 만들지 않았습니다',
    // DGUploadedImage
    popupTitleSelectImage: '이미지 선택하기',
    // Sign Out
    signOutConfirmTitle: '로그아웃하기',
    signOutConfirmText: '로그아웃 하시겠어요?',
    signOutOK: '로그아웃',
    // Reorder Supplies
    reorderSuppliesTitle: '포장 비품 목록',
    reorderSubmitButton: '비품 주문하기',
    alertSubmitOrderTitle: '비품 주문하기',
    alertSubmitOrderText: '비품 주문을 신청하시겠어요?',
    alertSubmitEmptyTitle: '주문 내역 확인',
    alertSubmitEmptyText:
      '주문할 비품이 선택되지 않았어요. 다시 한 번 확인 후 시도해주세요.',
    allSupplies: {
      forks: '포크',
      spoons: '숟가락',
      chopsticks: '젓가락',
      foodContainers: '포장용기',
      bags: '쇼핑백',
      soupBowls: '국물용기'
    },
    // Order Confirmation
    orderConfirmTitle: '주문 확인하기',
    orderText: '주문',
    orderSupplyFiltersTitle: '필터',
    orderSupplyFiltersDate: '날짜기준',
    orderSupplyFiltersType: '종류기준',
    orderSupplyFiltersForward: '최근 주문 기준',
    orderSupplyFiltersReverse: '마지막 주문 기준',
    orderSupplyFiltersForks: '포크',
    orderSupplyFiltersSpoons: '숟가락',
    orderSupplyFiltersChopsticks: '젓가락',
    orderSupplyFiltersContainers: '포장용기',
    orderSupplyFiltersBags: '쇼핑백',
    orderSupplyFiltersBowls: '국물용',
    alertCameraPermissionTitle: '카메라 접근 허용',
    alertCameraPermissionText: '카메라 사용을 위해 접근 허용하기.',
    // Notifications
    notificationsSoldOfferTitle: '신규고객 구매 요청 알림!',
    notificationsReservedOfferTitle: 'New Reserved Offer!',
    notificationsSoldOfferText:
      '제품이 판매됐어요. 판매된 항목을 보려면 확인을 클릭해주세요.',
    notificationsReservedOfferText:
      'An offer was reserved. Click OK to see reserved offers.',
    // Scan QR Code
    scanQRCodeTitle: 'QR 코드 스캔하기',
    scanQRInvalidCodeTitle: 'QR 코드 에러',
    scanQRInvalidCodeText: 'Damogo QR 코드를 다시 한 번 스캔해주세요.',
    scanQRSuccessTitle: '픽업 완료!',
    scanQRSuccessText: '고객이 픽업 완료 했어요!',
    scanQRPickupErrorTitle: '죄송해요!',
    scanQRPickupErrorText: '주문내역을 다시 한 번 확인해주세요.',
    // Settings
    settingsLanguageTitle: '언어 설정',
    settingsLanguageText: '언어 변경하기:',
    settingsNotificationsTitle: '구매 알림',
    settingsNotificationsEnable: '신규 고객 구매에 대한 알림 받기',
    settingsNotificationsMute: '알림 끄기.',
    settingsDefaultPickupTitle: '기본 픽업 시간',
    settingsChangePasswordTitle: '암호 변경',
    passwordError: '암호 오류',
    passwordChangeErrorMessage:
      '암호 변경 문제가 났습니다. 새로운 암호를 확인하고 다시 시도해주세요',
    oldPasswordErrorMessage:
      '현재 암호 문제가 났습니다. 재입력하고 다시 시도해주세요.',
    passwordUpdated: '암호 업데이트 성공',
    passwordUpdatedMessage:
      '암호가 업데이트했습니다. 로그인시 새로운 암호를 입력해주세요',
    settingsChangePasswordText: '암호는 최소 {{0}}자 이상',
    settingsChangePasswordOld: '현재 암호 입력하기',
    settingsChangePasswordNew: '새로운 암호 입력하기',
    settingsChangePasswordConfirm: '암호 확인하기',
    settingsChangePasswordButton: '암호 저장하기',
    howToUseQuestion1: 'DamoGO 사용자가 구매할 수 있는 제품 최대 수량 올리기:',
    howToUseAnswer1:
      '1. DamoGO 앱을 열기 오른쪽 하단의 메뉴 아이콘 클릭\n2. 해당 항목에 대한 기존 템플릿 선택(기존 템플릿이 없는 새 항목인 경우 아래 #2로 이동)\n3. 식품 항목에서 "+" 클릭\n4. 업로드할 수 있는 항목 수 선택\n5. "확인"을 클릭하고 "확인"을 클릭하여 확인하십시오\n6. 홈 스크린/내 업로드에 "재고" 항목이 표시됨\n7. 픽업 시간, 가격 및/또는 할인 금액을 편집하려면 편집 아이콘을 클릭하십시오',
    howToUseQuestion2: '기존 템플릿이 없는 새 항목 템플릿 생성:',
    howToUseAnswer2:
      '1. 앱을 열고 오른쪽 하단의 메뉴 아이콘 클릭\n2. 맨 위에 있는 "새로운 제품 등록" 클릭\n3. 입력 항목 이름(" 베이컨 치즈버거", "런치 뷔페" 등), 측정 단위(옵션), 설명(옵션)을 선택하십시오. 원래 가격과 할인된 가격 중 하나를 입력하십시오(1개만 선택하십시오). 고객이 항목을 픽업할 시간 범위를 선택하십시오. 필요한 경우 일자별 입력 판매(선택 사항)\n4. 항목 저장 및 위 #1 참조',
    howToUseQuestion3:
      '고객이 DamoGO 앱에서 당신의 아이템 중 하나를 구매하는 경우:',
    howToUseAnswer3:
      '1. 홈 스크린의 "품절" 섹션에서 구매 내역 확인\n2. 필요한 경우 고객 픽업을 위한 아이템 준비',
    howToUseQuestion4: '고객이 구입한 품목을 픽업하기 위해 가게에 들어오면:',
    howToUseAnswer4:
      '1. 고객 스마트폰의 DamoGO 앱에서 QR 코드 영수증 확인\n2. 스마트폰에서 앱을 사용하여 QR 코드 검색 - 앱 오른쪽 위에 있는 QR 코드 아이콘 클릭\n3. 고객의 영수증이 앱에 "픽업 완료"로 표시되고, 아이템이 앱의 스토어 버전에서 "픽업 완료"으로 자동 표시됨\n4. 필요한 경우, 스토어 POS에 거래 입력\n5. 손님에게 당신의 맛있는 음식을 주어라!',
    howToUseQuestion5: '새 소모품 주문(필요한 경우):',
    howToUseAnswer5:
      '1. 앱 왼쪽 상단에 있는 메뉴 모음으로 이동하여 "포장비품 주문하기"를 클릭하십시오\n2. 주문할 각 품목의 수량 선택\n3. "비품 주문하기" 클릭 - "포장비품 주문내역"에서 주문 내역 확인',
    signupCheckPasswordTitle: '암호 확인',
    signupPasswordLength: '최소 {{0}}글자 이상으로만 가능해요',
    signupPasswordMismatch: '입력하신 암호가 일치하지 않습니다',
    // howToUse: "1.DamoGO 사용자가 구매할 수 있는 제품 최대 수량 올리기:\n    a) DamoGO 앱을 열기 오른쪽 하단의 메뉴 아이콘 클릭\n    b) 해당 항목에 대한 기존 템플릿 선택(기존 템플릿이 없는 새 항목인 경우 아래 #2로 이동)\n    c) 식품 항목에서 \"+\" 클릭\n    d) 업로드할 수 있는 항목 수 선택\n    e) \"확인\"을 클릭하고 \"확인\"을 클릭하여 확인하십시오.\n    f) 홈 스크린/내 업로드에 \"재고\" 항목이 표시됨\n    g) 픽업 시간, 가격 및/또는 할인 금액을 편집하려면 편집 아이콘을 클릭하십시오.\n\n2. 기존 템플릿이 없는 새 항목 템플릿 생성:\n    a) 앱을 열고 오른쪽 하단의 메뉴 아이콘 클릭\n    b) 맨 위에 있는 \"새로운 제품 등록\" 클릭\n    c) 입력 항목 이름(\" 베이컨 치즈버거\", \"런치 뷔페\" 등), 측정 단위(옵션), 설명(옵션)을 선택하십시오. 원래 가격과 할인된 가격 중 하나를 입력하십시오(1개만 선택하십시오). 고객이 항목을 픽업할 시간 범위를 선택하십시오. 필요한 경우 일자별 입력 판매(선택 사항)\n    d) 항목 저장 및 위 #1 참조\n\n3. 고객이 DamoGO 앱에서 당신의 아이템 중 하나를 구매하는 경우:\n    a) 홈 스크린의 \"품절\" 섹션에서 구매 내역 확인\n    b) 필요한 경우 고객 픽업을 위한 아이템 준비 \n\n4. 고객이 구입한 품목을 픽업하기 위해 가게에 들어오면\n    a) 고객 스마트폰의 DamoGO 앱에서 QR 코드 영수증 확인\n    b) 스마트폰에서 앱을 사용하여 QR 코드 검색 - 앱 오른쪽 위에 있는 QR 코드 아이콘 클릭\n    c) 고객의 영수증이 앱에 \"픽업 완료\"로 표시되고, 아이템이 앱의 스토어 버전에서 \"픽업 완료\"으로 자동 표시됨\n    d)필요한 경우, 스토어 POS에 거래 입력\n    e) 손님에게 당신의 맛있는 음식을 주어라!\n\n5. 새 소모품 주문(필요한 경우)\n    a) 앱 왼쪽 상단에 있는 메뉴 모음으로 이동하여 \"포장비품 주문하기\"를 클릭하십시오.\n    b) 주문할 각 품목의 수량 선택\n    c) \"비품 주문하기\" 클릭 - \"포장비품 주문내역\"에서 주문 내역 확인\n",
    // Customer Service
    customerServiceText: '도움이 필요하시면 아래로 연락 부탁드려요',
    updateDescriptionPrefix: ' Description: ',
    updateMandatoryContinueButtonLabel: 'Continue',
    updateMandatoryUpdateMessage:
      'An update is available that must be installed.',
    updateOptionalIgnoreButtonLabel: 'Ignore',
    updateOptionalInstallButtonLabel: 'Install',
    updateOptionalUpdateMessage:
      'An update is available. Would you like to install it?',
    updateTitle: 'Update available',
    // Customer Support
    orDivider: 'Or',
    contactCSviaWS: 'WhatsApp our CS team by clicking',
    hereLink: 'here',
    receiptCode: '영수증번호',
    quantity: '수량'
  },
  id: {
    now: 'Sekarang',
    Today: 'Hari ini',
    Tomorrow: 'Besuk',
    timeIntervalSeparator: ' - ',
    dayOfTheWeek: [
      'Minggu',
      'Senin',
      'Selasa',
      'Rabu',
      'Kamis',
      'Jumat',
      'Sabtu'
    ],
    name: 'bahasa Indonesia',
    linkSNSFacebook: 'https://www.facebook.com/DamoGOIndonesia/',
    linkSNSInstagram: 'https://instagram.com/damogo_id',
    // General
    alertCancel: 'Batal',
    alertDiscard: 'Buang',
    alertSave: 'SIMPAN',
    alertSubmit: 'SUBMIT',
    alertDelete: 'HAPUS',
    alertOk: 'OKE',
    timePM: 'PM',
    timeAM: 'AM',
    dateFormat: '{{0}} {{1}}, {{2}}',
    timeFormat: '{{0}}:{{1}} {{2}}',
    currencyFormat: '{{0}}{{1}}',
    monthNames: [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember'
    ],
    shortMonthNames: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'Mei',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Des'
    ],
    itemStates: {
      S: 'Terjual',
      U: 'Belum Laku',
      P: 'Sudah Diambil',
      R: 'Sedang Dipesan'
    },
    alertServerErrorTitle: 'Mohon maaf!',
    alertServerErrorText:
      'Saat ini kami mengalami masalah dengan server kami. Coba lagi yuk!',
    // Splash
    logoTagLine: 'Create taste, not waste.',
    // Login
    signInText: 'Masuk dengan akun saat ini',
    placeholderId: 'ID',
    placeholderEmail: 'Email',
    placeholderPassword: 'Kata sandi',
    forgotPassword: 'Lupa kata sandi?',
    buttonSignin: 'MASUK',
    disclaimer1: 'Dengan membuat akun DamoGO, kamu menyetujui',
    disclaimer2a: 'ketentuan',
    termsAndConditions: 'Kebijakan Penggunaan',
    disclaimer2b: 'dan',
    privacyPolicy: 'Kebijakan Publik kami',
    PrivacyPolicyLink: 'html/PP_TC.html?reg={{0}}&type=partner&doc=PP',
    termsAndConditionsLink: 'html/PP_TC.html?reg={{0}}&type=partner&doc=TC',
    signup: 'Daftar sebagai mitra',
    signupWith: 'Daftar dengan',
    viewWithoutLogin: 'Lihat makanan tanpa masuk',
    alertSessionErrorTitle: 'Yah, ada masalah dengan sesi kamu',
    alertSessionErrorText:
      'Ada masalah dengan login atau sesi kam. Coba masuk kembali ya',
    alertAlreadyRegisteredTitle: 'Sudah mendaftar dalam app kami?',
    alertAlreadyRegisteredText:
      'Tolong langsung menghubungi tim DamoGO untuk mengkonfirmasi akun kamu ya. \n For Debug: {{0}}',
    alertBadLoginTitle: 'Kesalahan kata sandi atau nama akun kamu',
    alertBadLoginText: 'Mohon coba lagi atau kontak customer support kami.',
    alertLoginErrorTitle: 'Terjadi kesalahan dalam login!',
    alertLoginErrorText:
      'Yha, ga ada koneksi internet.. konekin dulu deh jaringan kamu ☹.',
    disclaimer:
      'Dengan masuk, kamu menyetujui _Kebijakan Penggunaan=terms_ dan _Kebijakan Publik kami=privacy_',
    indonesia: 'Indonesia',
    korea: 'Korea Selatan',
    // Carousel
    slideOneTitle: 'Tingkatkan penjualan kamu!',
    slideOneText:
      'Yuk jual kembali makanan kamu yang belum laku dan hampir terbuang. \nSekaligus selamatkan lingkungan sekitar kamu dari food waste!',
    slideTwoTitle: 'Dapetin customer baru!',
    slideTwoText:
      'Tingkatkan exposure gerai kamu dan\nbranding perusahaan dengan aplikasi kami.',
    slideThreeTitle: 'Platform marketing gratis!',
    slideThreeText:
      'Perkuat branding gerai kamu dengan\nmenunjukkan ke masyarakat luas bahwa kamu\npeduli terhadap problema food waste,\nsekaligus bertanggung jawab sebagai owner dari usaha yang kamu manage.',
    slideFourTitle: 'Tanpa risk',
    slideFourText:
      'Semua gratis. Gratis biaya pendaftaran, ga ada biaya bulanan, ga\nada syarat minimum, ga ada biaya yang tersembunyi. Kurang apa coba?',
    slideSkip: 'Lewati',
    slideDone: 'Selesai',
    chooseYourRegion: 'Pilih negara dulu ya',
    // SlideDrawer
    drawerItemOffersTabs: 'Upload saya',
    drawerItemProfile: 'Profil',
    drawerItemSuppliesTitle: 'SUPPLIES',
    drawerItemSuppliesReorder: 'Order supplies lagi',
    drawerItemSuppliesHistory: 'History pemesanan supplies',
    drawerItemSettings: 'Pengaturan',
    drawerItemCustomerSupport: 'Customer Support',
    drawerItemHowToUse: 'Cara memakai',
    drawerItemFaq: 'FAQ',
    drawerItemTermsConditions: 'Kebijakan Penggunaan',
    drawerItemCloseAll: 'Semua terjual',
    drawerItemSignOut: 'Keluar',
    drawerSNSTitle: 'Intip kami di',
    becomeUser: 'Jadi pengguna\napp kami yuk',
    // All Offers
    offersNoUnsoldToday: 'Bantu sesama dengan upload makanan kamu yuk!',
    alertEditConfirmTitle: 'Konfirmasi jumlah item',
    alertEditConfirmText:
      'Apa kamu yakin akan menjual {{0}} ini sebanyak {{1}}?',
    alertEditSuccessTitle: 'Berhasil!',
    alertEditSuccessText: 'Jumlah item berhasil ter-update!',
    alertConfirmCloseTitle: 'Konfirmasi',
    alertConfirmCloseText:
      'Apa kamu yakin ingin MENGHAPUS DAN MEMBATALKAN semua menu yang belum laku?',
    alertCloseSuccessTitle: 'Sukses!',
    alertCloseSuccessText: 'Berhasil dibatalkan!',
    modalEditTotalQty: 'Berapa banyak TOTAL {{0}} untuk DIJUAL? (1-99)',
    modalEditTotalQtySharer:
      'Berapa banyak TOTAL ITEM {{0}} untuk kamu UPLOAD? (1-99)',
    modalEditSellBy: 'Sampai tanggal berapa item ini akan available?',
    koreanWon: '₩',
    indonesianRupiah: 'Rp ',
    pickADate: 'Pilih tanggal',
    pickATime: 'Pilih waktu',
    datePickerConfirm: 'Konfirmasi',
    whatsappTheUserText: 'WhatsApp langsung untuk mengatur pengambilan item',
    // All Templates
    allTemplatesTitle: 'Atur produk kamu',
    allTemplatesPortion: 'PORSI',
    allTemplatesItem: 'ITEM',
    allTemplatesNewTemplate: 'Buat template baru',
    alertAddOfferTitle: 'Konfirmasi',
    alertAddOfferText: 'Apa kamu yakin akan menjual {{0}} ini sebanyak {{1}}?',
    alertAddSuccessTitle: 'Sukses!',
    alertAddSuccessText: 'Item baru kamu telah berhasil diupload!',
    alertConfirmNoNewTitle: 'Konfirmasi',
    alertConfirmNoNewText: 'Ga ada item baru nih ☹.',
    // Edit Templates
    editTemplatesTitleNew: 'Buat template baru',
    editTemplatesTitleEdit: 'Edit template',
    editTemplatesTitlePortion: 'Template',
    editTemplatesTitleItem: 'Item',
    editTemplatesNamePlaceholder: 'Nama',
    editTemplatesDescPlaceholder: 'Deskripsi produk (max 200 karakter.)',
    editTemplatesOriginalPlaceholder: 'Harga Original',
    editTemplatesSalePlaceholder: 'Harga Diskon',
    editTemplatesDiscountPlaceholder: '% Diskon',
    editTemplatesCustomPlaceholder: 'Tolong masukkan unit custom.',
    editTemplatesPickupTimes: 'Waktu Pick Up',
    editTemplatesSellByDate: 'Expire Date',
    editTemplatesSaveButton: 'SIMPAN TEMPLATE',
    editTemplatePickerPlaceholder: 'Pilih unit',
    alertNewPickupTitle: 'Pickup Time',
    alertNewPickupText:
      ' Sepertinya ini pertama kalinya kamu memasukkan waktu pick up. Apakah kamu ingin menyimpan waktu ini dan menggunakannya sebagai nilai default di template selanjutnya?',
    alertCheckInputsTitle: 'Tolong cek nilai input ya.',
    alertCheckInputsText: 'Cek input terus coba lagi deh.',
    alertDeleteTemplateTitle: 'Hapus Template',
    alertDeleteTemplateText: 'Kamu yakin ingin menghapus template ini?',
    alertMoreDiscountTitle: 'ERROR!',
    alertMoreDiscountText: 'Nilai diskon item harus {{0}}% atau lebih ya!',
    alertLessDiscountText: 'Harga diskon maksimum ada di {{0}}%!',
    alertCheckSellByDateTitle: 'Expire date',
    alertCheckSellByDateText:
      'Expire date harus di set minimal 10 menit atau lebih',
    unitOptions: {
      grams: 'Gram',
      small: 'Kecil',
      medium: 'Sedang',
      large: 'Besar',
      regular: 'Regular',
      ml: 'mL',
      pieces: 'Satuan(s)',
      cups: 'Gelas(s)',
      bottles: 'Botol(s)',
      packs: 'Pack(s)',
      boxes: 'Box(es)',
      sets: 'Set(s)',
      portions: 'Porsi(s)',
      bunches: 'Slice(es)',
      cake: 'Potong(s)',
      sandwiches: 'Roti(es)',
      custom: 'Buat sendiri'
    },
    today: 'Cuma bisa hari ini',
    takePhotoButtonTitle: 'Ambil gambar ...',
    chooseFromLibraryButtonTitle: 'Pilih dari galeri foto ...',
    // Offer Details
    offerDetailsHeader: 'Detail Item',
    offerDetailsMarkPickedupTitle: 'Sudah terambil',
    offerDetailsMarkPickedupText:
      'Kamu yakin untuk menandai item ini Terambil?',
    offerDetailCancelTitle: 'Batalkan order',
    offerDetailCancelText:
      'Kamu yakin ingin membatalkan dan menghapus item ini? Notifikasi makanan akan kami kirim ke customer.',
    offerDetailCustomer: 'Customer',
    offerDetailSold: 'TERJUAL',
    offerDetailReserved: 'BERHASIL DIPESAN',
    offerDetailPickedUp: 'SUDAH TERAMBIL',
    offerDetailPickedUpButton: 'Tandai terambil',
    offerDetailCancelButton: 'Batalkan order',
    offerDetailPrices: 'Harga',
    offerDetailOriginal: 'Original',
    offerDetailDiscount: 'Diskon',
    offerDetailSale: 'TERJUAL!',
    offerDetailSaleReserved: 'BERHASIL DIPESAN!',
    offerDetailPickUp: 'Pick Up',
    offerQtyAndPrice: 'Total Harga',
    offerDate: 'Tanggal Offer',
    offerSellByDate: 'Expire Date',
    // Profile
    placeholderName: 'Nama',
    placeholderPhone: 'Nomor telepon',
    buttonSaveProfile: 'SIMPAN PROFIL',
    selectImage: 'Pilih gambar',
    profileName: 'Nama',
    profileOwner: 'Owner',
    profileDesc: 'Deskripsi',
    profileAddress: 'Alamat',
    profilePhone: 'Phone',
    profileHomepage: 'Web',
    profileOpenDays: 'Hari',
    profileOpenHours: 'Jam',
    profileNamePlaceholder: 'Nama',
    profileOwnerPlaceholder: 'Isi Nama Owner',
    profileAddressPlaceholder: 'Isi Alamat Gerai',
    profileDescPlaceholder:
      'Tolong isi deskripsi gerai kamu (max 200 karakter.)',
    profilePhonePlaceholder: '(eg. +62 69696969)',
    profileHomepagePlaceholder: 'Isi alamat homepage gerai.',
    profileOpenDaysPlaceholder: '(eg. Senin-Sabtu, Kami dan Jumat)',
    profileOpenHoursPlaceholder: '(eg. 10:00-22:00)',
    alertChangesMadeTitle: 'Simpan perubahan?',
    alertChangesMadeText:
      'Perubahan berhasil tersimpan. Kamu yakin ingin kembali ke layar sebelumnya?',
    alertProfileSavedTitle: 'Profil berhasil tersimpan',
    alertProfileSavedText: 'Data kamu berhasil tersimpan!',
    alertProfileDescTooLongTitle: 'Deskripsi produk terlalu panjang!',
    alertProfileDescTooLongText:
      'Deskripsi maksimal 200 karakter. Tolong edit dan coba kembali deh.',
    alertNoChangesTitle: 'Tidak ada perubahan',
    alertNoChangesText: 'Tidak ada perubahan dalam deskripsi.',
    // DGUploadedImage
    popupTitleSelectImage: 'Pilih gambar',
    // Sign Out
    signOutConfirmTitle: 'Keluar?',
    signOutConfirmText: 'Kamu yakin ingin keluar dari partner app?',
    signOutOK: 'KELUAR',
    // Reorder Supplies
    reorderSuppliesTitle: 'Order Supplies kembali',
    reorderSubmitButton: 'SUBMIT ORDER',
    alertSubmitOrderTitle: 'Submit pemesanan produk?',
    alertSubmitOrderText: 'Kamu yakin ingin memesan produk ini?',
    alertSubmitEmptyTitle: 'Tidak ada order',
    alertSubmitEmptyText:
      'Tidak ada item terpilih untuk dipesan. Tolong cek dan coba lagi ya',
    allSupplies: {
      forks: 'Garpu',
      spoons: 'Sendok',
      chopsticks: 'Sumpit',
      foodContainers: 'Kontainer Makanan',
      bags: 'Tas Belanja',
      soupBowls: 'Mangkok Sup'
    },
    // Order Confirmation
    orderConfirmTitle: 'Konfirmasi Order',
    orderText: 'Order',
    orderSupplyFiltersTitle: 'Filter',
    orderSupplyFiltersDate: 'TANGGAL',
    orderSupplyFiltersType: 'TIPE',
    orderSupplyFiltersForward: 'URUTKAN TERTUA',
    orderSupplyFiltersReverse: 'URUTKAN TERBARU',
    orderSupplyFiltersForks: 'GARPU',
    orderSupplyFiltersSpoons: 'SENDOK',
    orderSupplyFiltersChopsticks: 'SUMPIT',
    orderSupplyFiltersContainers: 'KONTAINER MAKANAN',
    orderSupplyFiltersBags: 'TAS BELANJA',
    orderSupplyFiltersBowls: 'MANGKOK SUP',
    alertCameraPermissionTitle: 'Izin menggunakan kamera',
    alertCameraPermissionText:
      'Kami membutuhkan izin kamu untuk menggunakan kamera.',
    // Notifications
    notificationsSoldOfferTitle: 'Item Telah Terjual!',
    notificationsReservedOfferTitle: 'Item baru berhasil dipesan!',
    notificationsSoldOfferText:
      'Yeay! Item berhasil dipesan! Klik OK untuk melihat detail.',
    notificationsReservedOfferText:
      'Item kamu sudah dipesan. Klik OK untuk lihat detail pemesanan.',
    // Scan QR Code
    scanQRCodeTitle: 'Scan kode QR',
    scanQRInvalidCodeTitle: 'Kode QR tidak valid',
    scanQRInvalidCodeText:
      'Unfortunately, this is not a valid Damogo QR order code. Please try another code.',
    scanQRSuccessTitle: 'SUCCESS!',
    scanQRSuccessText: 'Order was successfully marked as picked up!',
    scanQRPickupErrorTitle: 'SORRY!',
    scanQRPickupErrorText: 'There are no open orders with this id.',
    // Settings
    settingsLanguageTitle: 'BAHASA',
    settingsLanguageText: 'Ubah bahasa ke:',
    settingsNotificationsTitle: 'NOTIFIKASI',
    settingsNotificationsEnable: 'Mengirimkan notifikasi baru untuk customer.',
    settingsNotificationsMute: 'Mute pemberitahuan notifikasi.',
    settingsDefaultPickupTitle: 'DEFAULT JAM PICKUP',
    settingsChangePasswordTitle: 'GANTI KATA SANDI',
    passwordError: 'Kata Sandi Error',
    passwordChangeErrorMessage:
      'Ada masalah saat mengganti Kata Sandi. Mohon cek Kata Sandi baru yang telah diinput dan coba kembali',
    oldPasswordErrorMessage:
      'Ada masalah dengan Kata Sandi lama Anda. Mohon input dan coba kembali',
    passwordUpdated: 'Kata Sandi berhasil terupdate',
    passwordUpdatedMessage:
      'Kata Sandi Anda berhasil diperbaharui. Tolong gunakan Kata Sandi baru saat login',
    settingsChangePasswordText: 'Kata sandi minimum {{0}} karakter.',
    settingsChangePasswordOld: 'Kata sandi awal',
    settingsChangePasswordNew: 'Kata sandi baru',
    settingsChangePasswordConfirm: 'Konfirmasi kata sandi baru',
    settingsChangePasswordButton: 'SIMPAN PASSWORD',
    // Terms and Conditions
    howToUseQuestion1:
      ' Mengunggah makanan belum laku untuk dibeli oleh pengguna app DamoGO:',
    howToUseAnswer1:
      '1. Buka aplikasi DamoGO dan klik ikon menu makanan di kanan bawah \n2. Pilih template yang sudah ada untuk item itu (jika itu adalah item baru tanpa template yang sudah ada, masuk ke nomor 2 di bawah)\n3. Klik “+” dalam item makanan\n4. Pilih jumlah item yang tersedia untuk diunggah ke dalam app\n5. Klik “ok” dan konfirmasi dengan klik “submit”\n6. Kamu akan melihat item makanan di layar beranda/ unggahan dalam kolom “belum laku”\n7. Jika Anda perlu mengedit waktu pickup, harga dan / atau jumlah diskon, klik ikon edit untuk melakukan perubahan',
    howToUseQuestion2:
      ' Membuat template item baru tanpa template yang sudah dibuat sebelumnya:',
    howToUseAnswer2:
      '1. Buka aplikasi DamoGO dan klik ikon menu makanan di kanan bawah \n2. Klik “new template” di kolom atas\n3. Input nama item makanan (ex. “bakso telur jumbo”, “nasi goreng sapi”, dll.), pilih unit measurement (opsional), dan deskripsi produk (opsional). Masukkan harga asli dan harga diskon EITHER% baru (pilih 1 saja). Pilih rentang waktu pengambilan yang Anda inginkan agar pelanggan mengambil item makanan. Masukkan penjualan berdasarkan tanggal jika perlu (opsional).\n4. Simpan item makanan dan lihat pada #1 di atas ',
    howToUseQuestion3:
      ' Ketika seorang pelanggan melakukan pembelian salah satu item Anda di aplikasi DamoGO:',
    howToUseAnswer3:
      '1. Anda akan melihat pembelian di bawah bagian "terjual" di layar beranda \n2. Jika perlu, siapkan barang untuk diambil oleh pelanggan ketika pick up ke gerai Anda ',
    howToUseQuestion4:
      ' Ketika seorang pelanggan datang ke toko untuk mengambil barang yang dibeli:',
    howToUseAnswer4:
      '1. Ketika seorang pelanggan datang ke toko untuk mengambil barang yang dibeli \n2. Mintalah untuk melihat tanda terima pelanggan di aplikasi DamoGO pada ponsel cerdas pelanggan\n3. Pada tanda terima, geser bilah penggeser yang bertuliskan "Geser-geser untuk mengonfirmasi pengambilan" ke kanan\n4. Jika perlu, masukkan transaksi pada POS toko Anda\n5 Berikan pelanggan makanan lezat Anda!',
    howToUseQuestion5: 'Order supplies baru (jika dibutuhkan):',
    howToUseAnswer5:
      '1. Buka kolom menu di kiri atas aplikasi dan klik “Reorder Supplies”\n2. Pilih jumlah dari setiap item yang ingin Anda pesan \n3. Klik “submit order” - Anda akan melihat riwayat pesanan di bawah “Supplies Order History”',
    signupCheckPasswordTitle: 'Cek kata sandi',
    signupPasswordLength: 'Kata sandi tidak boleh lebih dari {{0}} karakter.',
    signupPasswordMismatch: 'Kata sandi ga match ☹.',
    // howToUse: "1) Mengunggah item makanan berlebih untuk dibeli oleh pengguna DamoGO: \n    a) Buka aplikasi DamoGO dan klik ikon menu makanan di kanan bawah \n    b) Pilih template yang ada untuk item itu (jika itu adalah item baru tanpa pra Template yang ada pergi ke kolom 2 di bawah) \n    c) Klik "+" pada item makanan \n    d) Pilih jumlah item yang tersedia untuk diunggah \n     e) Klik "ok" dan konfirmasikan dengan mengklik "kirim" \n    f) Anda akan melihat item di layar beranda / unggahan saya di bawah "tidak terjual" \n    g) Jika Anda perlu mengedit waktu penjemputan, harga dan / atau jumlah diskon, klik ikon edit untuk melakukan perubahan \n \n    2) Membuat merek templat item baru tanpa templat yang sudah ada sebelumnya: \n    a) Buka aplikasi dan klik ikon menu makanan di kanan bawah \n    b) Klik "templat baru" di atas \n    c) Masukkan nama item (misal "bakso jumbo super", "makan buffet daging sapi", dll.), pilih satuan pengukuran (opsional), dan deskripsi (opsional). Masukkan harga asli dan diskon EITHER% baru (pilih 1 saja). Pilih rentang waktu pengambilan yang Anda inginkan agar pelanggan mengambil item. Masukkan penjualan berdasarkan tanggal jika perlu (opsional). \n    d) Simpan item dan lihat # 1 di atas \ n \ n3) Ketika pelanggan melakukan pembelian salah satu item Anda di aplikasi DamoGO: \n    a) Anda akan melihat pembelian di bawah bagian "terjual" pada layar beranda \n    b) Jika perlu, siapkan barang untuk diambil pelanggan \n\n    4) Ketika seorang pelanggan datang ke toko untuk mengambil barang yang dibeli \n    a) Minta untuk melihat tanda terima kode QR di aplikasi DamoGO di smartphone pelanggan \n    b) Pindai kode QR menggunakan aplikasi Anda di smartphone Anda - klik ikon kode QR di kanan atas aplikasi \n    c) Tanda terima pelanggan akan ditandai "ditebus" pada aplikasi mereka dan item secara otomatis akan menjadi ditandai sebagai "diambil" pada versi toko aplikasi Anda \n    d) Jika perlu, masukkan transaksi di toko Anda POS \n    e) Berikan pelanggan makanan lezat Anda! \n\n    5) Memesan persediaan baru (jika perlu) \n    a ) Buka bilah menu di kiri atas aplikasi dan klik "Susun Ulang Persediaan" \n    b) Pilih jumlah setiap item yang Anda inginkan untuk memesan \n    c) Klik “kirim pesanan” - Anda akan melihat riwayat pesanan di bawah “Riwayat Pesanan Persediaan” \n
    // Customer Service
    customerServiceText:
      'Jika membutuhkan bantuan jangan sungkan untuk menghubungi tim kami kak!',
    updateDescriptionPrefix: ' Deskripsi produk: ',
    updateMandatoryContinueButtonLabel: 'Continue',
    updateMandatoryUpdateMessage:
      'App kami sedang di update dan butuh install fitur baru ya.',
    updateOptionalIgnoreButtonLabel: 'Abaikan',
    updateOptionalInstallButtonLabel: 'Install',
    updateOptionalUpdateMessage:
      'Update baru ada nih. Install biar makin lancar ya?',
    updateTitle: 'Update baru ditemukan',
    // Customer Support
    orDivider: 'Atau',
    contactCSviaWS: 'Whatsapp tim kami dengan mengklik',
    hereLink: 'tombol ini',
    receiptCode: 'Kode penerimaan',
    quantity: 'Kuantitas'
  }
}

export default lang
