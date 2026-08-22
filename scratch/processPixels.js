const fs = require('fs');
const path = require('path');
const { createPng } = require('./pngEncoder');

// Read raw BGRA bytes dumped from .NET Bitmap
const rawData = fs.readFileSync(path.join(__dirname, 'raw_pixels.bin'));
const width = rawData.readInt32LE(0);
const height = rawData.readInt32LE(4);
const pixelBytes = rawData.subarray(8);

const rgbaBuffer = Buffer.alloc(width * height * 4);

for (let i = 0; i < width * height; i++) {
  const b = pixelBytes[i * 4];
  const g = pixelBytes[i * 4 + 1];
  const r = pixelBytes[i * 4 + 2];
  const a = pixelBytes[i * 4 + 3];

  rgbaBuffer[i * 4] = r;
  rgbaBuffer[i * 4 + 1] = g;
  rgbaBuffer[i * 4 + 2] = b;
  rgbaBuffer[i * 4 + 3] = a;
}

const pngBuffer = createPng(width, height, rgbaBuffer);
const outputPath = path.join(__dirname, '..', 'public', 'urbangaon-logo.png');
fs.writeFileSync(outputPath, pngBuffer);
console.log('Saved transparent PNG with length:', pngBuffer.length, 'to', outputPath);
