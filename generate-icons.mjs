import fs from 'fs/promises';
import { renderToString } from 'react-dom/server';
import React from 'react';
import sharp from 'sharp';

async function generateIcons() {
  const svgStr = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512" fill="#0d1b11"/>
  <path d="M256,400a144,144,0,1,1,144-144,144.16,144.16,0,0,1-144,144Zm0-272a128,128,0,1,0,128,128A128.14,128.14,0,0,0,256,128Z" fill="#9ca875"/>
  <path d="M304,256a48,48,0,1,1-48-48A48.05,48.05,0,0,1,304,256Z" fill="#9ca875"/>
</svg>`;

  try {
    await sharp(Buffer.from(svgStr))
      .resize(192, 192)
      .toFile('public/icon-192.png');
    console.log('192 generated');
    
    await sharp(Buffer.from(svgStr))
      .resize(512, 512)
      .toFile('public/icon-512.png');
    console.log('512 generated');
  } catch(e) {
    console.error(e);
  }
}

generateIcons();
