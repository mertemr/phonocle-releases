# Phonocle

Phonocle turns an Android phone into a webcam for a PC over Wi-Fi. The phone encodes its camera
with the hardware H.264 or HEVC encoder, the PC app finds the phone on the local network and
feeds a virtual camera, so any app that uses a webcam (browsers, video calls, OBS) can use the
phone. No account, no cloud, no cables.

Website: https://mertemr.github.io/phonocle-releases/

This repository holds the PC app downloads, the website and the privacy policy. The phone app is on Google
Play (closed testing for now).

## Install

1. Install **Phonocle Webcam** on the phone (Android 10 or newer) from Google Play.
2. Download the PC app from the [latest release](https://github.com/mertemr/phonocle-releases/releases):
   - **Windows 10 and 11** (preview): `Phonocle-<version>-setup.exe`. The installer registers the
     "Phonocle" camera and removes it on uninstall.
   - **Debian and Ubuntu**: `phonocle_<version>_amd64.deb`
   - **Arch Linux**: `phonocle-<version>-x86_64.pkg.tar.zst`
   - **Other Linux**: `phonocle-<version>-x86_64.tar.gz`, with an install script.

   Linux needs the `v4l2loopback` kernel module (`v4l2loopback-dkms` on Arch, Debian and Ubuntu);
   install it separately.
3. Put the phone and the PC on the same network. Guest networks that isolate clients block it.
4. Open Phonocle on the phone, then on the PC. Pick the phone in the PC app and approve the PC on
   the phone once.
5. Choose the **Phonocle** camera in your video app.

`SHA256SUMS` in each release lists the checksums of the files.

## Privacy

Phonocle works only on your local network and collects nothing. See the [privacy policy](https://mertemr.github.io/phonocle-releases/privacy/).

## Contact

mert@mertemr.com
