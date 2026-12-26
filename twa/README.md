# TWA (Bubblewrap) 폴더

- `twa-manifest.json` — Bubblewrap 설정. `packageId` `org.dreamlabai.instructorhub`, `host` `dreamlabai.org` + `startUrl` `/app/` (= 전체 시작 URL **https://dreamlabai.org/app/**).
- 빌드 도구: `@bubblewrap/cli@1.28.1` (1.25.0부터 `targetSdkVersion 36`, 2026-08-31 이후 Play 필수 조건).
- 서명 키 `android.keystore`는 **절대 커밋하지 않는다**(`.gitignore`에 있음). Play App Signing 업로드 키로 쓴다.

## 빠른 빌드

```bash
npm i -g @bubblewrap/cli@1.28.1
cd twa
bubblewrap updateConfig --jdkPath="/path/to/jdk-17" --androidSdkPath="/path/to/android-sdk"
bubblewrap doctor
keytool -genkeypair -v -keystore android.keystore -alias android -keyalg RSA -keysize 2048 -validity 10000
bubblewrap update --skipVersionUpgrade --manifest=twa-manifest.json
export BUBBLEWRAP_KEYSTORE_PASSWORD='...' BUBBLEWRAP_KEY_PASSWORD='...'
bubblewrap build      # → app-release-bundle.aab (Play 업로드), app-release-signed.apk (테스트)
```

- `bubblewrap update`는 `iconUrl`(https://dreamlabai.org/app/icons/icon-512.png)을 내려받으므로 **PWA를 먼저 배포**해야 한다.
- GitHub Actions로 빌드하려면 `../github-workflows/build-android.yml`을 저장소 `.github/workflows/`에 복사하고 Secrets(`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_PASSWORD`)를 등록한다.
- 첫 업로드 후 Play App Signing SHA-256 지문을 `../assetlinks.json` 템플릿에 넣어 `dreamlab-site/.well-known/assetlinks.json`으로 배포한다(+ `dreamlab-site/.nojekyll`).

자세한 절차·체크리스트는 `../PLAYSTORE_KIT.md` 7~9절 참고.
