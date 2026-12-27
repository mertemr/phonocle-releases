# Phonocle

![Phonocle on a PC and on a phone, both showing the phone's camera picture](assets/hero.webp)

Phonocle turns an Android phone into a webcam and microphone for a PC over Wi-Fi, and can play the
PC's sound on the phone and the phone's sound on the PC. The phone encodes its camera with the
hardware H.264 or HEVC encoder, the PC app finds the phone on the local network and feeds a virtual
camera, so any app that uses a webcam (browsers, video calls, OBS) can use the phone. The camera and
the sound of each direction have their own switch. No account, no cloud, no cables.

**[Website and downloads](https://mertemr.github.io/phonocle-releases/)** · [All releases](https://github.com/mertemr/phonocle-releases/releases) · [Privacy policy](https://mertemr.github.io/phonocle-releases/privacy/)

This repository holds the PC app downloads, the website and the privacy policy. The phone app is on Google
Play (closed testing for now).

## Install

1. Install **Phonocle** on the phone (Android 10 or newer). It is in closed testing, so searching
   Google Play does not find it. With the invited Google account, [join the test](https://play.google.com/apps/testing/com.mertemr.phonocle)
   first, then [install it from Google Play](https://play.google.com/store/apps/details?id=com.mertemr.phonocle).
2. Download the PC app from the [latest release](https://github.com/mertemr/phonocle-releases/releases):
   - **Windows 10 and 11** (preview): `Phonocle-<version>-setup.exe`. The installer registers the
     "Phonocle" camera and removes it on uninstall.
   - **Debian and Ubuntu**: `phonocle_<version>_amd64.deb`
   - **Fedora and openSUSE**: `phonocle-<version>.x86_64.rpm`
   - **Arch Linux**: `phonocle-<version>-x86_64.pkg.tar.zst`
   - **Other Linux**: `phonocle-<version>-x86_64.AppImage` runs without installing. After each
     start of the PC, create the camera with the command its window shows. The tarball
     `phonocle-<version>-x86_64.tar.gz` has an install script.

   Linux needs the `v4l2loopback` kernel module (`v4l2loopback-dkms` on Arch, Debian and Ubuntu,
   `v4l2loopback` from RPM Fusion on Fedora, then restart once); install it separately.
3. Put the phone and the PC on the same network. Guest networks that isolate clients block it.
4. Open Phonocle on the phone, then on the PC. Pick the phone in the PC app and approve the PC on
   the phone once.
5. Choose the **Phonocle** camera in your video app.

Closing the window keeps Phonocle running in the tray. Choose **Quit** in the tray icon's menu to stop
it, or turn off **Keep running in the tray when closed** in Settings.

### Sound

All sound is off until you turn it on, on the phone or the PC. **Phone audio** sends the microphone,
the phone's sound or both to the PC, **PC audio** is the other direction. Phone sound, volume and mute
need version 0.7.0 on both.

- **Microphone on Linux:** choose the **Phonocle** input in your app. It needs PipeWire.
- **Microphone on Windows:** it needs [VB-CABLE](https://vb-audio.com/Cable/) by VB-Audio. The
  Phonocle installer can download it, or install it yourself. Then choose **CABLE Output (VB-Audio
  Virtual Cable)** as the microphone, and keep your speakers as the Windows default output. VB-CABLE
  is donationware and not part of Phonocle; professional use needs a licence from VB-Audio.
- **PC sound:** plays on the phone what the PC plays. If the phone turns it on, the PC asks first.
- **Phone sound:** plays on the PC what the phone plays. Android asks you each time and calls it screen
  sharing, but only the sound is sent. Some apps do not allow it and stay silent.

Use headphones when the microphone and PC sound are both on, to avoid an echo.

### If the picture freezes

Click the ⓘ in the PC app's top bar. It counts the freezes and says whether the Wi-Fi, the phone, the
decoder or the PC was the reason. **Copy report** copies the measurements to send with a bug report; it
has the models of the PC and the phone, but no names and no addresses.

`SHA256SUMS` in each release lists the checksums of the files.

## Privacy

Phonocle works only on your local network and collects nothing. The video and sound are not
encrypted there, so use it only on networks you trust. See the [privacy policy](https://mertemr.github.io/phonocle-releases/privacy/).

## Contact

mert@mertemr.com
