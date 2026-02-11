
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const assetsDir = path.join(process.cwd(), 'src/assets');
const outputDir = path.join(process.cwd(), 'src/assets/optimized');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Get all image files
const files = fs.readdirSync(assetsDir).filter(file => /\.(jpg|jpeg|png)$/i.test(file));

console.log(`Found ${files.length} images to optimize...`);

async function optimizeImages() {
    for (const file of files) {
        const inputPath = path.join(assetsDir, file);
        const outputPath = path.join(outputDir, file);

        try {
            console.log(`Optimizing: ${file}`);
            
            // Resize to max 1920px width, quality 80%
            await sharp(inputPath)
                .resize(1920, null, { withoutEnlargement: true })
                .jpeg({ quality: 80, mozjpeg: true })
                .toFile(outputPath);
                
            console.log(`Saved to: ${outputPath}`);
        } catch (error) {
            console.error(`Error processing ${file}:`, error);
        }
    }
}

optimizeImages();
