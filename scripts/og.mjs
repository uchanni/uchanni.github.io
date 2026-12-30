// 공유 미리보기 이미지(1200x630)를 public/og에 만듭니다. 실행: npm run og
import sharp from 'sharp';
const font = "'Pretendard','Apple SD Gothic Neo','Noto Sans KR',sans-serif";
const text = (rows) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<path d="M0 0H1200V12H0z" fill="#0b66c3"/>
${rows.map(([y, size, weight, fill, t]) => `<text x="96" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}">${t}</text>`).join('')}</svg>`);
const base = () => sharp({ create: { width: 1200, height: 630, channels: 3, background: '#fff' } });
await base().composite([{ input: text([
  [250, 84, 800, '#15181c', '정유찬'],
  [312, 36, 500, '#6b727c', 'Yuchan Jung · Software Engineer'],
  [470, 44, 700, '#15181c', '서비스를 직접 만들고, 실패한 원인을 찾아 고칩니다.'],
]) }]).png().toFile('public/og/home.png');
const cover = await sharp('src/content/projects/skydetect/cover.png').resize({ width: 1008 }).toBuffer();
await base().composite([{ input: text([
  [178, 84, 700, '#0b66c3', 'SkyDetect'],
  [238, 36, 600, '#4c535c', '이동 경로로 원거리 드론과 새를 구분하는 서비스'],
]) }, { input: cover, left: 96, top: 270 }]).png().toFile('public/og/skydetect.png');
