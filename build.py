"""Build the portable HTML and the optional Yandex Games archive."""
import argparse
import base64
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parent


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def build(yandex):
    modules = json.loads(read("manifest.json"))
    if len(set(modules)) != len(modules):
        raise ValueError("Duplicate script in manifest")
    code = "\n".join(read(name) for name in modules)
    artwork = base64.b64encode((ROOT / "assets/moscow-sunset.png").read_bytes()).decode("ascii")
    css = read("css/main.css") + read("css/metro.css").replace("{{COVER}}", artwork)
    css += read("css/guide.css")
    library = read("vendor/three/three.min.js")
    license_text = read("vendor/three/LICENSE")
    html = (read("index.template.html")
            .replace("{{PLATFORM}}", "yandex" if yandex else "local")
            .replace("{{THREE}}", f"/*\n{license_text}\n*/\n{library}")
            .replace("{{CSS}}", css)
            .replace("{{JS}}", code))
    dist = ROOT / "dist"
    dist.mkdir(exist_ok=True)
    if yandex:
        with ZipFile(dist / "yandex.zip", "w", ZIP_DEFLATED) as archive:
            archive.writestr("index.html", html)
    else:
        (dist / "moscow-city-run.html").write_text(html, encoding="utf-8", newline="\n")
    print(f"Built {len(modules)} modules, {len(html.encode('utf-8'))} bytes")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--yandex", action="store_true", help="Package for SDK testing")
    build(parser.parse_args().yandex)
