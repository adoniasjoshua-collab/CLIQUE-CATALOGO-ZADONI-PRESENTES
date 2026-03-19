from pathlib import Path

from PIL import Image, ImageEnhance, ImageOps


PRODUCT_SOURCE = Path("assets/images/imagesproducts")
PRODUCT_TARGET = Path("assets/images/imagesproducts-optimized")
HERO_SOURCE = Path("assets/images/imageshero")
HERO_TARGET = Path("assets/images/imageshero-optimized")

TARGET_RATIO = 4 / 5
TARGET_WIDTH = 900
JPEG_QUALITY = 80


PRODUCT_SETTINGS = {
    "buque pascoa.jpeg": {"focus_y": 0.47, "brightness": 1.02, "contrast": 1.07, "color": 1.04, "sharpness": 1.12},
    "buque02temonovo.jpeg": {"focus_y": 0.45, "brightness": 1.03, "contrast": 1.08, "color": 1.03, "sharpness": 1.12},
    "buqueferrero.jpeg": {"focus_y": 0.40, "brightness": 1.02, "contrast": 1.08, "color": 1.03, "sharpness": 1.12},
    "buqueteamo-pascoa.jpeg": {"focus_y": 0.42, "brightness": 1.04, "contrast": 1.08, "color": 1.03, "sharpness": 1.14},
    "buqueteamo.jpeg": {"focus_y": 0.44, "brightness": 1.03, "contrast": 1.08, "color": 1.04, "sharpness": 1.16},
    "Caixa ovo de pascoa01.jpeg": {"focus_y": 0.53, "brightness": 1.02, "contrast": 1.06, "color": 1.03, "sharpness": 1.10},
    "Box especial de cetim 02.jpeg": {"focus_y": 0.44, "brightness": 1.02, "contrast": 1.07, "color": 1.03, "sharpness": 1.10},
    "caixachocolatepascoa.jpeg": {"focus_y": 0.50, "brightness": 1.02, "contrast": 1.07, "color": 1.02, "sharpness": 1.10},
    "Caixinhapascoaoficial.jpeg": {"focus_y": 0.49, "brightness": 1.03, "contrast": 1.08, "color": 1.03, "sharpness": 1.11},
    "box girasol 04 com caixa.jpeg": {"focus_y": 0.51, "brightness": 1.02, "contrast": 1.07, "color": 1.04, "sharpness": 1.10},
    "box romantico 01.jpeg": {"focus_y": 0.54, "brightness": 1.02, "contrast": 1.07, "color": 1.03, "sharpness": 1.10},
    "cone show 79 reais.jpeg": {"focus_y": 0.50, "brightness": 1.02, "contrast": 1.08, "color": 1.05, "sharpness": 1.10},
    "ovo ferreiro rocher.jpeg": {"focus_y": 0.52, "brightness": 1.01, "contrast": 1.07, "color": 1.02, "sharpness": 1.10},
    "peluciadapascoa 99 reais.jpeg": {"focus_y": 0.50, "brightness": 1.02, "contrast": 1.06, "color": 1.02, "sharpness": 1.10},
    "xicara01.jpeg": {"focus_y": 0.42, "brightness": 1.03, "contrast": 1.08, "color": 1.03, "sharpness": 1.12},
    "xicara0102pascoa.jpeg": {"focus_y": 0.43, "brightness": 1.03, "contrast": 1.08, "color": 1.03, "sharpness": 1.12},
    "xicarapascoa.jpeg": {"focus_y": 0.49, "brightness": 1.03, "contrast": 1.07, "color": 1.02, "sharpness": 1.10},
}

HERO_SETTINGS = {
    "Caixinhapascoaoficial.jpeg": {"focus_y": 0.49, "brightness": 1.03, "contrast": 1.08, "color": 1.03, "sharpness": 1.11},
}


def crop_to_ratio(image: Image.Image, ratio: float, focus_y: float) -> Image.Image:
    width, height = image.size
    current_ratio = width / height

    if current_ratio > ratio:
        target_width = int(height * ratio)
        left = max(0, (width - target_width) // 2)
        return image.crop((left, 0, left + target_width, height))

    target_height = int(width / ratio)
    center_y = int(height * focus_y)
    top = max(0, min(height - target_height, center_y - target_height // 2))
    return image.crop((0, top, width, top + target_height))


def enhance_image(image: Image.Image, settings: dict) -> Image.Image:
    enhanced = ImageEnhance.Brightness(image).enhance(settings["brightness"])
    enhanced = ImageEnhance.Contrast(enhanced).enhance(settings["contrast"])
    enhanced = ImageEnhance.Color(enhanced).enhance(settings["color"])
    enhanced = ImageEnhance.Sharpness(enhanced).enhance(settings["sharpness"])
    return enhanced


def export_image(source_path: Path, target_path: Path, settings: dict) -> None:
    with Image.open(source_path) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        image = crop_to_ratio(image, TARGET_RATIO, settings["focus_y"])
        new_height = int(TARGET_WIDTH / TARGET_RATIO)
        image = image.resize((TARGET_WIDTH, new_height), Image.Resampling.LANCZOS)
        image = enhance_image(image, settings)

        target_path.parent.mkdir(parents=True, exist_ok=True)
        image.save(
            target_path,
            format="JPEG",
            quality=JPEG_QUALITY,
            optimize=True,
            progressive=True,
        )


def process_folder(source_dir: Path, target_dir: Path, settings_map: dict) -> None:
    for filename, settings in settings_map.items():
        source_path = source_dir / filename
        target_path = target_dir / filename

        if not source_path.exists():
            continue

        export_image(source_path, target_path, settings)
        print(f"optimized {source_path} -> {target_path}")


def main() -> None:
    process_folder(PRODUCT_SOURCE, PRODUCT_TARGET, PRODUCT_SETTINGS)
    process_folder(HERO_SOURCE, HERO_TARGET, HERO_SETTINGS)


if __name__ == "__main__":
    main()
