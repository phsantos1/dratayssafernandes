"""Gera derivados web de uma cópia extraída do acervo. Requer Pillow."""
import argparse
from pathlib import Path
from PIL import Image, ImageOps

parser = argparse.ArgumentParser()
parser.add_argument("source", type=Path, help="Pasta Tayssa-fernandes-assets")
parser.add_argument("private_media", type=Path, help="Pasta privada fora do projeto")
args = parser.parse_args()
project = Path(__file__).resolve().parents[1]
public = project / "public" / "media"
private = args.private_media.resolve()
if project in private.parents or private == project:
    parser.error("Escolha uma pasta privada fora do projeto.")
public.mkdir(parents=True, exist_ok=True)
private.mkdir(parents=True, exist_ok=True)

def convert(source, destination, width, quality=83):
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
        image.thumbnail((width, width * 2), Image.Resampling.LANCZOS)
        image.save(destination, quality=quality, method=6)

for source, limit in [("01-hero-background", 1672), ("02-hero-mobile", 850)]:
    convert(args.source / "hero" / (source + ".png"), public / (source + ".webp"), limit, 88)
with Image.open(args.source / "hero" / "00-hero-referencia.png") as original:
    artwork = original.convert("RGB")
    artwork.save(public / "00-hero-referencia.webp", lossless=True, method=6)
    # O painel direito preserva o retrato e exclui os textos e botões rasterizados.
    portrait = artwork.crop((926, 0, 1672, 941))
    portrait.save(public / "00-hero-retrato.webp", quality=89, method=6)
    mobile = portrait.crop((30, 0, 722, 856))
    mobile.thumbnail((560, 700), Image.Resampling.LANCZOS)
    mobile.save(public / "00-hero-retrato-mobile.webp", quality=86, method=6)
for number in range(1, 5):
    source = args.source / "CareMotion" / f"{number+2:02d}-care-motion-{number:02d}.png"
    convert(source, public / f"care-{number}.webp", 1480)
    convert(source, public / f"care-{number}-mobile.webp", 800)
for source in ["11-gold-silk-texture", "12-final-ctaa"]:
    convert(args.source / "Complementares" / (source + ".png"), public / (source + ".webp"), 1500)

with Image.open(args.source / "logo" / "logo.png") as source:
    official = source.convert("RGBA")
    signature = official.crop(official.getchannel("A").getbbox())
    signature.thumbnail((470, 360), Image.Resampling.LANCZOS)
    signature.save(public / "assinatura.webp", lossless=True)
    logo = official.crop((0, 0, source.width, 480))
    mark = logo.crop(logo.getchannel("A").point(lambda n: 255 if n > 80 else 0).getbbox())
    mark.thumbnail((440, 440), Image.Resampling.LANCZOS)
    mark.save(public / "simbolo.webp", lossless=True)
    icon = Image.new("RGBA", (64, 64), "#0b2233")
    small = ImageOps.contain(mark, (52, 52), Image.Resampling.LANCZOS)
    icon.alpha_composite(small, ((64-small.width)//2, (64-small.height)//2))
    icon.save(project / "src" / "app" / "icon.png")

for kind in ("antes", "depois"):
    for number in range(1, 5):
        source = args.source / "antes e depois" / str(number) / f"{kind}{number}.png"
        with Image.open(source) as original:
            ImageOps.exif_transpose(original).convert("RGB").save(private / f"{kind}-{number}.webp", lossless=True)
for photo in (args.source / "Outras fotos oficiais").glob("*.png"):
    kind = next(kind for kind in ("crian", "familia", "paciente") if kind in photo.name)
    convert(photo, private / f"{kind}.webp", 950, 88)
