# 📱 Panduan Build UNPAM Bike ke Android

## Prerequisites

### 1. System Requirements
- **Node.js**: Version 18.x atau lebih baru
- **npm/pnpm**: Package manager terbaru
- **Android Studio**: Arctic Fox atau lebih baru
- **JDK**: OpenJDK 17 (direkomendasikan)
- **Android SDK**: API Level 33 atau lebih baru
- **Gradle**: 7.5+ (biasanya sudah termasuk di Android Studio)

### 2. Android Studio Setup
1. Download dan install Android Studio dari [developer.android.com](https://developer.android.com/studio)
2. Buka Android Studio dan install Android SDK Platform dan Android SDK Build-Tools terbaru
3. Pastikan Android SDK Tools terinstall
4. Setup environment variables:
   ```bash
   export ANDROID_HOME=$HOME/Android/Sdk
   export PATH=$PATH:$ANDROID_HOME/emulator
   export PATH=$PATH:$ANDROID_HOME/tools
   export PATH=$PATH:$ANDROID_HOME/tools/bin
   export PATH=$PATH:$ANDROID_HOME/platform-tools
   ```

### 3. Verifikasi Setup
```bash
# Cek Java version
java --version

# Cek Android SDK
adb --version

# Cek Gradle
gradle --version
```

## 🚀 Build Process

### 1. Development Build (Debug)
```bash
# Install dependencies
npm install

# Build web assets
npm run build

# Sync with Capacitor
npm run cap:sync

# Run on Android device/emulator
npm run android:dev
```

### 2. Production Build (Release)
```bash
# Clean previous builds
npm run clean
npm run clean:android

# Build optimized web assets
npm run build

# Sync with Capacitor
npm run cap:sync

# Build Android APK
npm run android:release

# Or build Android App Bundle (AAB) for Play Store
npm run android:bundle
```

### 3. Manual Build Commands
```bash
# Kapan menggunakan manual commands:
# - Saat perlu kontrol lebih detail
# - Debugging build issues
# - Custom build configurations

# Step 1: Build web assets
npm run build

# Step 2: Sync Capacitor
npx cap sync android

# Step 3: Open Android Studio (optional)
npx cap open android

# Step 4: Build from command line
cd android
./gradlew assembleDebug          # Debug APK
./gradlew assembleRelease        # Release APK
./gradlew bundleRelease          # Release AAB
```

## 📋 Build Configurations

### Debug Build
- **Kegunaan**: Development dan testing
- **Fitur**: Debugging enabled, logging verbose
- **Signed**: Debug keystore (auto-generated)
- **Location**: `android/app/build/outputs/apk/debug/`

### Release Build
- **Kegunaan**: Production deployment
- **Fitur**: Optimized, minified, obfuscated
- **Signed**: Perlu release keystore
- **Location**: `android/app/build/outputs/apk/release/`

### App Bundle (AAB)
- **Kegunaan**: Google Play Store submission
- **Keunggulan**: Smaller download size, dynamic delivery
- **Location**: `android/app/build/outputs/bundle/release/`

## 🔐 Code Signing Setup

### Generate Keystore
```bash
keytool -genkey -v -keystore unpam-bike-key.keystore -alias unpam-bike -keyalg RSA -keysize 2048 -validity 10000
```

### Configure Signing
Buat file `android/app/keystore.properties`:
```properties
storePassword=YOUR_STORE_PASSWORD
keyPassword=YOUR_KEY_PASSWORD
keyAlias=unpam-bike
storeFile=../unpam-bike-key.keystore
```

Update `android/app/build.gradle`:
```gradle
android {
    signingConfigs {
        release {
            if (project.hasProperty('MYAPP_RELEASE_STORE_FILE')) {
                storeFile file(MYAPP_RELEASE_STORE_FILE)
                storePassword MYAPP_RELEASE_STORE_PASSWORD
                keyAlias MYAPP_RELEASE_KEY_ALIAS
                keyPassword MYAPP_RELEASE_KEY_PASSWORD
            }
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

## 🎯 Optimizations

### Build Size Optimization
```gradle
android {
    buildTypes {
        release {
            minifyEnabled true
            shrinkResources true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
    
    splits {
        abi {
            enable true
            reset()
            include 'arm64-v8a', 'armeabi-v7a', 'x86', 'x86_64'
            universalApk false
        }
    }
}
```

### Performance Configuration
```javascript
// capacitor.config.ts
export default {
  android: {
    allowMixedContent: true,
    captureInput: true,
    webContentsDebuggingEnabled: false, // false for production
    initialFocus: true,
    backgroundColor: '#ffffff',
    loggingBehavior: 'none' // production setting
  }
}
```

## 🔧 Troubleshooting

### Common Issues & Solutions

#### 1. Gradle Build Failed
```bash
# Clear Gradle cache
cd android
./gradlew clean

# Re-sync Capacitor
cd ..
npx cap sync android
```

#### 2. SDK/Build Tools Missing
```bash
# Check SDK location
echo $ANDROID_HOME

# Install missing components via sdkmanager
sdkmanager "platforms;android-33"
sdkmanager "build-tools;33.0.0"
```

#### 3. Memory Issues
Add to `android/gradle.properties`:
```properties
org.gradle.jvmargs=-Xmx4096m -XX:MaxPermSize=512m -XX:+HeapDumpOnOutOfMemoryError -Dfile.encoding=UTF-8
org.gradle.parallel=true
org.gradle.configureondemand=true
android.useAndroidX=true
android.enableJetifier=true
```

#### 4. Plugin Issues
```bash
# Re-install Capacitor plugins
npm install @capacitor/android @capacitor/cli @capacitor/core

# Sync plugins
npx cap sync android
```

#### 5. Permission Issues
Check `AndroidManifest.xml` permissions:
- Camera: `android.permission.CAMERA`
- Location: `android.permission.ACCESS_FINE_LOCATION`
- Storage: `android.permission.READ_EXTERNAL_STORAGE`

## 📱 Testing

### Physical Device Testing
1. Enable Developer Options di Android device
2. Enable USB Debugging
3. Connect device via USB
4. Run: `npm run android:dev`

### Emulator Testing
1. Create AVD di Android Studio
2. Start emulator
3. Run: `npm run android:dev`

### Automated Testing
```bash
# Unit tests
npm test

# E2E tests (jika tersedia)
npm run test:e2e:android
```

## 🚀 Deployment

### Google Play Store Deployment
1. Build AAB: `npm run android:bundle`
2. Upload ke Google Play Console
3. Configure store listing, pricing, distribution
4. Submit for review

### Direct APK Distribution
1. Build APK: `npm run android:release`
2. Distribute via website, email, atau internal channels
3. Users perlu enable "Install from Unknown Sources"

## 📊 Build Analytics

### Build Size Analysis
```bash
# Analyze APK
cd android
./gradlew assembleRelease
bundletool build-apks --bundle=app/build/outputs/bundle/release/app-release.aab --output=my_app.apks

# Check sizes
du -sh app/build/outputs/apk/release/app-release.apk
```

### Performance Monitoring
- Setup Firebase Performance Monitoring
- Monitor app startup time
- Track screen loading performance
- Monitor network requests

## 🔄 CI/CD Integration

### GitHub Actions Example
```yaml
name: Build Android
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - uses: actions/setup-java@v3
        with:
          java-version: '17'
          distribution: 'adopt'
      - run: npm ci
      - run: npm run build
      - run: npx cap sync android
      - run: cd android && ./gradlew assembleDebug
```

## 📝 Best Practices

1. **Version Management**: Update versionCode dan versionName untuk setiap release
2. **Security**: Jangan commit keystore files ke repository
3. **Testing**: Test di berbagai device dan Android versions
4. **Performance**: Monitor app size dan performance metrics
5. **Updates**: Regular update dependencies dan Capacitor version

## 📞 Support

Jika mengalami issues:
1. Check [Capacitor Documentation](https://capacitorjs.com/docs/android)
2. Check [Android Developer Documentation](https://developer.android.com)
3. Review build logs untuk error details
4. Contact development team untuk support

---
**UNPAM Bike Development Team**  
Universitas Islam Negeri Syarif Hidayatullah Jakarta 