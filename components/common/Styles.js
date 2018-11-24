// External fonts object to be used inside the Styles class for other properties of the Styles class.
const fonts = {
    mainFontRegular: 'Gibson-Regular',
    mainFontRegularItalic: 'Gibson-RegularItalic',
    mainFontBold: 'Gibson-Bold',
    mainFontBoldItalic: 'Gibson-BoldItalic',
}

// External colors object to be used inside the Styles class for other properties of the Styles class.
const colors = {
    backgroundBlue: "cornflowerblue",
    backgroundWhite: "white",
    textBlue: "cornflowerblue",
    textWhite: "white",
    darkBlue: "darkblue",
    separatorGrey: "rgb(230, 230, 230)",
}

// Shared styles.
class Styles {
    // Most of the fonts used in the UI.
    // Try to use these fonts for all screens, so that the fonts across screens can be consistent and updated together.
    fonts = {
        ...fonts  // Repeated in the exported class object for access by other components.
    }

    // Most of the colors used in the UI.
    // Try to use these colors for all screens, so that the colors across screens can be consistent and updated together.
    colors = {
        ...colors,  // Repeated in the exported class object for access by other components.
        listItemBackground: 'white',
        listItemSeparator: 'grey',
        generalBackground: 'cornflowerblue',
        generalTextColor: 'white',
        buttonBackground: 'cornflowerblue',
        buttonTextColor: 'white',
        dialogBackground: 'darkblue',
        dialogTextColor: 'white',
        adBackground: 'white',
        splashBackground: 'white',
        splashTextColor: 'grey',
    };

    common = {
        mainContainer: {
            flex: 1,
            alignItems: 'center',
            backgroundColor: colors.backgroundWhite,
            width: '100%',
        },
        mainBody: {
            marginVertical: 20,
            flex: 1,
            justifyContent: 'flex-start',
            alignItems: 'center',
            width: '100%',
        },
        itemsListWrapper: {
        },
        itemsListTitleWrapper: {
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 20,
            height: 40,
            width: '100%',
            backgroundColor: colors.backgroundWhite,
            // backgroundColor: 'green',
        },
        itemsListTitle: {
            fontFamily: fonts.mainFontBold,
            fontSize: 16,
            // backgroundColor: 'green',
        },
        itemsListWrapper: {
            marginTop: 10,
            paddingHorizontal: 10,
            width: '100%',
        },
        itemsList: {
            paddingHorizontal: 10,
            backgroundColor: colors.backgroundWhite,
            borderRadius: 20,
            width: '100%',
            // borderWidth: 1, borderColor: 'green',
            // borderWidth: 0, borderColor: 'transparent',
            // backgroundColor: 'red',
        },
        itemOuterView: {
            paddingHorizontal: 20,
            height: 80,
            width: '100%',
            // backgroundColor: 'blue',
        },
        itemInnerView: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            height: '100%',
            borderBottomWidth: 1,
            borderBottomColor: colors.separatorGrey,
            // backgroundColor: 'red',
        },
        dropShadow: {
            // For Android.
            elevation: 20,
            borderTopWidth: 0,  // Sometimes the drop shadow doesn't show unless there's a border.

            // For iOS.
            shadowOffset: { width: 10, height: 10 },
            shadowColor: "grey",
            shadowOpacity: 0.5,
            shadowRadius: 10,
        }
    }
}

export default new Styles();