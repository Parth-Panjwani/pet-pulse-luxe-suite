# Flutter SDK Installation in the Container

The development container runs in a restricted network environment where outbound requests to common package mirrors and Google Cloud Storage are blocked. Attempts to download the Flutter SDK binaries or update apt repositories currently fail with HTTP 403 responses from the network proxy, so the SDK cannot be installed directly within this environment. For reference, running either `apt-get update` or `curl` against the Flutter release artifacts returns a 403 error.

If you need to work with Flutter locally, install the SDK on your workstation following the official [Flutter installation guide](https://docs.flutter.dev/get-started/install). Once the SDK is available on your host machine, you can use it to run and test the project outside of the restricted container.

For future container images with outbound access, you can install Flutter with the following steps:

```bash
sudo apt-get update
sudo apt-get install -y curl git unzip xz-utils
curl -LO https://storage.googleapis.com/flutter_infra_release/releases/stable/linux/flutter_linux_3.24.3-stable.tar.xz
tar -xf flutter_linux_3.24.3-stable.tar.xz
sudo mv flutter /usr/local/flutter
echo 'export PATH="/usr/local/flutter/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
flutter --version
```

These commands download the stable Flutter SDK, extract it into `/usr/local/flutter`, add the binary to your shell path, and verify the installation.
