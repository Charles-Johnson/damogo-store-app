package com.damogostore;

import android.app.Application;

import com.facebook.react.ReactApplication;  // For react-native-code-push
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;
import com.facebook.react.shell.MainReactPackage;
import com.facebook.soloader.SoLoader;

import java.util.Arrays;
import java.util.List;

public class MainApplication extends Application implements ReactApplication {

  private final ReactNativeHost mReactNativeHost = new ReactNativeHost(this) {

        // @Override
        // protected String getJSBundleFile() {
        //   return
          // return CodePush.getJSBundleFile();  // For react-native-code-push
        // }
    
    @Override
    public boolean getUseDeveloperSupport() {
      return BuildConfig.DEBUG;
    }

    @Override
    protected List<ReactPackage> getPackages() {
      return Arrays.<ReactPackage>asList(
               new MainReactPackage()
            );
            // new CodePush(getResources().getString(R.string.reactNativeCodePush_androidDeploymentKey), getApplicationContext(), BuildConfig.DEBUG),
            // new CodePush("tox5BwpTGtqtaZ4EkivW8RGvb0kBS1hlRE4z4", getApplicationContext(), BuildConfig.DEBUG),  // For react-native-code-push - Production
            // new CodePush("gYKkUkZcEa47qrr9n64N2DTgs74YBk2g04EGV", getApplicationContext(), BuildConfig.DEBUG),  // For react-native-code-push - Staging
            // new ImagePickerPackage(),
            // new RNFirebaseAuthPackage(),
            // new RNFirebaseMessagingPackage(),
            // new RNFirebaseNotificationsPackage()  // For react-native-firebase. (Notifications)
    }

    @Override
    protected String getJSMainModuleName() {
      return "index";
    }
  };

  @Override
  public ReactNativeHost getReactNativeHost() {
    return mReactNativeHost;
  }

  @Override
  public void onCreate() {
    super.onCreate();
    SoLoader.init(this, /* native exopackage */ false);
  }
}
