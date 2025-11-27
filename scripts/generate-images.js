const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ASSETS_DIR = path.join(__dirname, '../public/assets');
const DERIVATIVES_DIR = path.join(ASSETS_DIR, 'derivatives');

if (!fs.existsSync(DERIVATIVES_DIR)) {
    fs.mkdirSync(DERIVATIVES_DIR, { recursive: true });
}

const images = [
    'Website_Logo.jpg',
    'Website_Profile.jpg'
];

async function generateVariants() {
    for (const image of images) {
        const inputPath = path.join(ASSETS_DIR, image);
        if (!fs.existsSync(inputPath)) {
            console.warn(`Warning: ${image} not found in ${ASSETS_DIR}. Skipping.`);
            continue;
        }

        const filename = path.parse(image).name;

        // Generate WebP
        await sharp(inputPath)
            .webp({ quality: 80 })
            .toFile(path.join(DERIVATIVES_DIR, `${filename}.webp`));

        // Generate AVIF
        await sharp(inputPath)
            .avif({ quality: 80 })
            .toFile(path.join(DERIVATIVES_DIR, `${filename}.avif`));

        console.log(`Generated variants for ${image}`);
    }
}

generateVariants().catch(console.error);
