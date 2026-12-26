"""Build the portable HTML and the optional Yandex Games archive."""
import argparse
import base64
import json
import struct
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parent


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def embed_courier():
    """Split our fixed single-buffer GLB at build time for synchronous file:// startup."""
    raw = (ROOT / "assets/courier.glb").read_bytes()
    magic, version, size, n, kind = struct.unpack_from("<4sIII4s", raw)
    length, chunk = struct.unpack_from("<I4s", raw, 20+n)
    if (magic, version, size, kind, chunk, length) != (
            b"glTF", 2, len(raw), b"JSON", b"BIN\0", len(raw)-28-n):
        raise ValueError("Invalid courier GLB")
    model = json.loads(raw[20:20+n])
    if model["asset"]["generator"] != "Moscow City Run / Courier":
        raise ValueError("Expected the bundled courier format")
    binary = base64.b64encode(raw[28+n:]).decode("ascii")
    return json.dumps([model, binary], separators=(",", ":")).replace("<", "\\u003c")


def build(yandex=False, *, android=False):
    platform = "android" if android else "yandex" if yandex else "local"
    modules = json.loads(read("manifest.json"))
    if len(set(modules)) != len(modules):
        raise ValueError("Duplicate script in manifest")
    code = "\n".join(read(name) for name in modules)
    code = code.replace("/*@courier*/null", embed_courier())
    if android:
        code += "\n" + read("android/game.js")
    tsoi = base64.b64encode((ROOT / "assets/tsoi.webp").read_bytes()).decode("ascii")
    artwork = base64.b64encode((ROOT / "assets/moscow-sunset.png").read_bytes()).decode("ascii")
    css = read("css/main.css") + read("css/metro.css").replace("{{COVER}}", artwork)
    css += read("css/guide.css")
    library = read("vendor/three/three.min.js")
    license_text = read("vendor/three/LICENSE")
    html = (read("index.template.html")
            .replace("{{PLATFORM}}", platform)
            .replace("{{THREE}}", f"/*\n{license_text}\n*/\n{library}")
            .replace("{{TSOI}}", tsoi)
            .replace("{{CSS}}", css)
            .replace("{{JS}}", code))
    dist = ROOT / "dist"
    dist.mkdir(exist_ok=True)
    if android:
        assets = dist / "android" / "assets"
        assets.mkdir(parents=True, exist_ok=True)
        (assets / "index.html").write_text(html, encoding="utf-8", newline="\n")
    elif yandex:
        with ZipFile(dist / "yandex.zip", "w", ZIP_DEFLATED) as archive:
            archive.writestr("index.html", html)
    else:
        (dist / "moscow-city-run.html").write_text(html, encoding="utf-8", newline="\n")
    print(f"Built {len(modules)} modules, {len(html.encode('utf-8'))} bytes")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    target = parser.add_mutually_exclusive_group()
    target.add_argument("--yandex", action="store_true", help="Package for SDK testing")
    target.add_argument("--android", action="store_true", help="Generate offline Android assets")
    args = parser.parse_args()
    build(args.yandex, android=args.android)
