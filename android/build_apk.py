"""Build a self-contained development APK with the Android SDK and JDK."""
import argparse
import os
from pathlib import Path
import subprocess
import sys
import tempfile
from zipfile import ZipFile, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OUT = ROOT / "dist"
EXE = ".exe" if os.name == "nt" else ""


def run(*args):
    subprocess.run(args, check=True, cwd=ROOT)


def build(sdk, jdk):
    tools = sdk / "build-tools/36.0.0"
    platform = sdk / "platforms/android-36/android.jar"
    aapt = tools / ("aapt2" + EXE)
    align = tools / ("zipalign" + EXE)
    java = jdk / "bin" / ("java" + EXE)
    javac = jdk / "bin" / ("javac" + EXE)
    keytool = jdk / "bin" / ("keytool" + EXE)
    signer = tools / "lib/apksigner.jar"
    d8 = tools / "lib/d8.jar"
    for tool in [platform, aapt, align, java, javac, keytool, signer, d8]:
        if not tool.is_file():
            sys.exit(f"Missing build input: {tool}")

    run(sys.executable, ROOT / "build.py", "--android")
    html = OUT / "android/assets/index.html"
    target = OUT / "Moscow-City-Run-debug.apk"
    key = OUT / "android/debug.keystore"
    # A standard development key. Keep this file across local updates.
    if not key.exists():
        run(keytool, "-genkeypair", "-keystore", key, "-storepass", "android",
            "-alias", "androiddebugkey", "-keypass", "android", "-keyalg", "RSA",
            "-keysize", "2048", "-validity", "10000", "-dname", "CN=Android Debug,O=Android,C=US")

    with tempfile.TemporaryDirectory(dir=OUT) as directory:
        tmp = Path(directory)
        raw = tmp / "raw.apk"
        aligned = tmp / "aligned.apk"
        signed = tmp / "signed.apk"
        resources = tmp / "res.zip"
        classes = tmp / "classes"
        classes.mkdir()
        run(aapt, "compile", "--dir", HERE / "res", "-o", resources)
        run(aapt, "link", "-I", platform, "--manifest", HERE / "AndroidManifest.xml",
            "--debug-mode", "-o", raw, resources)
        run(javac, "--release", "17", "-encoding", "UTF-8", "-classpath", platform,
            "-d", classes, HERE / "MainActivity.java")
        run(java, "-cp", d8, "com.android.tools.r8.D8", "--min-api", "26",
            "--lib", platform, "--output", tmp, *sorted(classes.rglob("*.class")))
        with ZipFile(raw, "a", compression=ZIP_DEFLATED) as archive:
            archive.write(tmp / "classes.dex", "classes.dex")
            archive.write(html, "assets/index.html")
        run(align, "-f", "4", raw, aligned)
        run(java, "-jar", signer, "sign", "--ks", key, "--ks-pass", "pass:android",
            "--ks-key-alias", "androiddebugkey", "--out", signed, aligned)
        run(java, "-jar", signer, "verify", "--verbose", signed)
        run(align, "-c", "4", signed)
        with ZipFile(signed) as archive:
            if archive.testzip() or archive.read("assets/index.html") != html.read_bytes():
                raise ValueError("Damaged APK or wrong game assets")
        signed.replace(target)
    print(f"APK: {target} ({target.stat().st_size} bytes)")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sdk", type=Path, default=os.environ.get("ANDROID_HOME"))
    parser.add_argument("--jdk", type=Path, default=os.environ.get("JAVA_HOME"))
    args = parser.parse_args()
    if not args.sdk or not args.jdk:
        parser.error("Set ANDROID_HOME and JAVA_HOME or pass --sdk and --jdk")
    build(args.sdk.resolve(), args.jdk.resolve())
