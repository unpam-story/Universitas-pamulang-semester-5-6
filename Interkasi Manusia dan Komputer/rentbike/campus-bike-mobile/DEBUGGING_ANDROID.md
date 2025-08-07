# 🐛 Debug Guide: UNPAM Bike Android App

## Masalah: Aplikasi Berhasil Install tapi Tidak Bisa Dibuka

### ✅ Perbaikan yang Telah Dilakukan

#### 1. **Package Name Mismatch** ❌➡️✅
**Masalah**: MainActivity masih menggunakan package lama `com.mpaspor.app`
**Solusi**: 
- Membuat struktur package baru: `id.ac.unpam.unpambike`
- Update MainActivity.java dengan package yang benar
- Hapus file MainActivity lama

```java
// SEBELUM (ERROR)
package com.mpaspor.app;

// SESUDAH (FIXED)
package id.ac.unpam.unpambike;
```

#### 2. **Network Security Configuration** ❌➡️✅
**Masalah**: App tidak bisa akses localhost untuk development
**Solusi**: 
- Buat `network_security_config.xml`
- Tambahkan cleartext traffic permissions
- Update AndroidManifest.xml

```xml
<!-- Ditambahkan ke AndroidManifest.xml -->
android:networkSecurityConfig="@xml/network_security_config"
```

#### 3. **Capacitor Configuration** ❌➡️✅
**Masalah**: Konfigurasi Capacitor tidak optimal untuk debugging
**Solusi**:
- Tambah `cleartext: true` untuk HTTP traffic
- Enable web contents debugging
- Tambah splash screen configuration

#### 4. **ProGuard Rules** ❌➡️✅
**Masalah**: Capacitor classes mungkin ter-obfuscate
**Solusi**: Tambah rules untuk keep Capacitor classes

## 🔧 Langkah-Langkah Testing

### 1. Build Debug APK Baru
```bash
# Clean build sebelumnya
npm run clean:android

# Sync konfigurasi terbaru
npx cap sync android

# Build debug APK
cd android && .\gradlew.bat assembleDebug
```

### 2. Install APK ke Device
```bash
# Via ADB (jika device terhubung)
adb install app/build/outputs/apk/debug/app-debug.apk

# Atau copy file APK ke device dan install manual
```

### 3. Testing Method

#### **Testing 1: Langsung di Device**
1. Uninstall aplikasi lama jika ada
2. Install APK debug yang baru
3. Buka aplikasi
4. Check apakah splash screen muncul
5. Check apakah aplikasi load dengan benar

#### **Testing 2: Live Reload Development**
```bash
# Run dengan live reload (untuk development)
npm run android:dev
```

#### **Testing 3: Check Logs**
```bash
# Monitor logs saat membuka aplikasi
adb logcat | grep -i "unpambike\|capacitor\|chromium"
```

## 🚨 Troubleshooting Additional Issues

### Issue: App Crash on Startup
**Possible Causes & Solutions:**

1. **JavaScript Error**
   ```bash
   # Check Chrome DevTools
   chrome://inspect
   # Find your device dan inspect webview
   ```

2. **Permission Error**
   ```xml
   <!-- Check AndroidManifest.xml memiliki permissions -->
   <uses-permission android:name="android.permission.INTERNET" />
   <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
   ```

3. **WebView Issue**
   ```bash
   # Update Android System WebView di Play Store
   # Atau test di device dengan WebView terbaru
   ```

### Issue: White Screen / Blank Screen
**Solutions:**

1. **Check Web Assets**
   ```bash
   # Pastikan dist folder ada dan terisi
   npm run build
   ls -la dist/
   ```

2. **Check Capacitor Sync**
   ```bash
   # Re-sync assets
   npx cap sync android
   ```

3. **Check Console Errors**
   - Buka Chrome DevTools
   - Check console untuk JavaScript errors

### Issue: Network Requests Fail
**Solutions:**

1. **Check Network Security Config**
   ```xml
   <!-- Pastikan file network_security_config.xml ada -->
   <!-- Dan di-reference di AndroidManifest.xml -->
   ```

2. **Check CORS Settings**
   ```javascript
   // Untuk API calls, pastikan CORS diatur dengan benar
   ```

## 📱 Testing Checklist

### ✅ Pre-Install Checklist
- [ ] Build berhasil tanpa error
- [ ] Package name konsisten (`id.ac.unpam.unpambike`)
- [ ] MainActivity ada di package yang benar
- [ ] AndroidManifest.xml updated
- [ ] Network security config ada

### ✅ Post-Install Testing
- [ ] App icon muncul di device
- [ ] App bisa dibuka (tidak crash immediately)
- [ ] Splash screen muncul
- [ ] Main UI load dengan benar
- [ ] Navigation bekerja
- [ ] Network requests bekerja (jika ada)

### ✅ Advanced Testing
- [ ] Camera permission bekerja
- [ ] Location permission bekerja
- [ ] Maplibre map load dengan benar
- [ ] QR Scanner bekerja
- [ ] Local storage/preferences tersimpan

## 🔍 Debug Tools

### 1. Chrome DevTools
```
1. Buka Chrome
2. Go to chrome://inspect
3. Find device Anda
4. Click "Inspect" pada UNPAM Bike app
5. Check Console, Network, Sources tabs
```

### 2. Android Logcat
```bash
# Filter logs untuk UNPAM Bike
adb logcat | grep -i "unpambike"

# Filter logs untuk Capacitor
adb logcat | grep -i "capacitor"

# Filter logs untuk WebView
adb logcat | grep -i "chromium"
```

### 3. Native Android Debugging
```bash
# Open Android Studio
npx cap open android

# Use Android Studio debugger
# Set breakpoints di MainActivity.java
# Run debug build
```

## 🚀 Production Build Testing

### Setelah Debug Build Berhasil
```bash
# Test release build
npm run android:release

# Test release APK
adb install app/build/outputs/apk/release/app-release-unsigned.apk
```

### Performance Testing
```bash
# Check APK size
ls -lh app/build/outputs/apk/release/

# Check startup time
# Monitor di Android Studio Profiler
```

## 📋 Common Command Reference

```bash
# Build Commands
npm run build                    # Build web assets
npm run android:dev             # Development build + run
npm run android:release         # Production build
npm run clean:android           # Clean Android build

# Capacitor Commands
npx cap sync android            # Sync web assets
npx cap run android             # Run on device
npx cap open android            # Open Android Studio

# Android Commands
adb devices                     # List connected devices
adb install <path-to-apk>       # Install APK
adb uninstall id.ac.unpam.unpambike  # Uninstall app
adb logcat                      # View logs
```

## 📞 Support

Jika masih mengalami issues:

1. **Check Build Logs**: Lihat output detail dari Gradle build
2. **Check Device Logs**: Monitor adb logcat saat buka aplikasi  
3. **Check Chrome DevTools**: Inspect WebView untuk JavaScript errors
4. **Try Different Device**: Test di device Android lain
5. **Check Android Version**: Pastikan device support minimum SDK (23)

---

**Status Build Terakhir**: ✅ FIXED  
**APK Location**: `android/app/build/outputs/apk/debug/app-debug.apk`  
**Package**: `id.ac.unpam.unpambike`  
**Version**: 1.0.0 