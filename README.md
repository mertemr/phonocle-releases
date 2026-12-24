# Phonocle

Phonocle turns an Android phone into a webcam and microphone for a PC over Wi-Fi, and can play the
PC's sound on the phone. The phone encodes its camera with the hardware H.264 or HEVC encoder, the
PC app finds the phone on the local network and feeds a virtual camera, so any app that uses a
webcam (browsers, video calls, OBS) can use the phone. Camera, microphone and PC sound each have
their own switch. No account, no cloud, no cables.

Website: https://mertemr.github.io/phonocle-releases/

This repository holds the PC app downloads, the website and the privacy policy. The phone app is on Google
Play (closed testing for now).

## Install

1. Install **Phonocle Webcam** on the phone (Android 10 or newer) from Google Play.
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

### Microphone and PC sound

Both are off until you turn them on, on the phone or the PC. They need version 0.6.0 on both.

- **Microphone on Linux:** choose the **Phonocle** input in your app. It needs PipeWire.
- **Microphone on Windows:** it needs [VB-CABLE](https://vb-audio.com/Cable/) by VB-Audio. The
  Phonocle installer can download it, or install it yourself. Then choose **CABLE Output (VB-Audio
  Virtual Cable)** as the microphone, and keep your speakers as the Windows default output. VB-CABLE
  is donationware and not part of Phonocle; professional use needs a licence from VB-Audio.
- **PC sound:** plays on the phone what the PC plays. If the phone turns it on, the PC asks first.

Use headphones when both are on, to avoid an echo.

`SHA256SUMS` in each release lists the checksums of the files.

## Privacy

Phonocle works only on your local network and collects nothing. The video and sound are not
encrypted there, so use it only on networks you trust. See the [privacy policy](https://mertemr.github.io/phonocle-releases/privacy/).

## Contact

mert@mertemr.com
