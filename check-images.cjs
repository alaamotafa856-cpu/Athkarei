const https = require('https');
const backgrounds = [
  'https://images.unsplash.com/photo-1574514867169-70099abfcf55?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1564507004663-b6dfb3c824d5?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1519782559590-0b6fd596d66e?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1606277983350-932b13edef8c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1584553421349-355ceac701a2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600171625979-5ad67c13ac95?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1536411516087-73d8ebc18cd0?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1620215982823-1d02c7bb861a?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1602161726588-ac01d1c3a6fe?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1506744626753-1fa28f67c9fe?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1446776811953-b23d0411cecb?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1507608616785-3e2e5ac6e583?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1534214526114-0ea4d47b04f2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1431440869540-1e24749f50f2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1531306728370-e2ebd9d7bb99?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1516617442634-75371039cb3a?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1505322022379-7c3353ee6291?auto=format&fit=crop&w=800&q=80'
];

async function check() {
  for (const url of backgrounds) {
    await new Promise((resolve) => {
      https.get(url, (res) => {
        if (res.statusCode !== 200 && res.statusCode !== 302) {
          console.log('FAIL:', res.statusCode, url);
        }
        res.resume();
        resolve();
      }).on('error', (err) => {
        console.log('ERR:', err.message, url);
        resolve();
      });
    });
  }
}
check();
