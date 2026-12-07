plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}
android {
    namespace = "com.nexvadoraq.app"
    compileSdk = 35
    defaultConfig {
        applicationId = "com.nexvadoraq.app"
        minSdk = 23
        targetSdk = 35
        versionCode = 2
        versionName = "1.1"
    }
}
