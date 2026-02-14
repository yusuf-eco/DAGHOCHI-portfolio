import fs from "fs";
import path from "path";

const IMAGE_EXT = /\.(jpg|jpeg|png|webp|gif|avif)$/i;

export type GalleryImage = {
  src: string;
  alt: string;
  category: string;
};

const CATEGORY_FOLDERS = ["portraits", "nature", "street"] as const;

function toCategoryLabel(folder: string): string {
  return folder.charAt(0).toUpperCase() + folder.slice(1).toLowerCase();
}

export function getGalleryCategories(): string[] {
  const categories = ["All"];
  const galleryDir = path.join(process.cwd(), "public", "gallery");
  if (!fs.existsSync(galleryDir)) return categories;
  for (const folder of CATEGORY_FOLDERS) {
    const dir = path.join(galleryDir, folder);
    if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
      const hasImages = fs.readdirSync(dir).some((f) => IMAGE_EXT.test(f));
      if (hasImages) categories.push(toCategoryLabel(folder));
    }
  }
  return categories;
}

export function getGalleryImages(): GalleryImage[] {
  const galleryDir = path.join(process.cwd(), "public", "gallery");
  const result: GalleryImage[] = [];

  if (!fs.existsSync(galleryDir)) return result;

  // Root-level images (show in "All" only; we assign category "All" for filtering)
  const rootFiles = fs.readdirSync(galleryDir).filter((f) => IMAGE_EXT.test(f));
  for (const name of rootFiles.sort()) {
    result.push({
      src: `/gallery/${name}`,
      alt: name.replace(IMAGE_EXT, "").replace(/[-_]/g, " "),
      category: "All",
    });
  }

  // Category subfolders
  for (const folder of CATEGORY_FOLDERS) {
    const dir = path.join(galleryDir, folder);
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) continue;
    const categoryLabel = toCategoryLabel(folder);
    const filenames = fs.readdirSync(dir).filter((f) => IMAGE_EXT.test(f));
    for (const name of filenames.sort()) {
      result.push({
        src: `/gallery/${folder}/${name}`,
        alt: name.replace(IMAGE_EXT, "").replace(/[-_]/g, " "),
        category: categoryLabel,
      });
    }
  }

  return result;
}
