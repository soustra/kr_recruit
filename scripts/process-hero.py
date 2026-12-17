"""
메인 히어로 배경 이미지 가공 (원본 사진 → 사이트 톤에 맞춘 와이드 이미지)
사용: python3 scripts/process-hero.py <원본사진> [--focus-y 0.55]
결과: src/assets/images/hero-yeouido.jpg (Astro가 빌드 시 AVIF/WebP 반응형으로 변환)

처리 내용
 0) (선택) --lift: 어둡게 처리된 원본의 밝기·대비 복원
 1) 21:9에 가까운 와이드(2400x1100) 크롭 — focus-y로 세로 기준점 조정
 2) 네이비 톤 컬러 그레이딩 (그림자 쪽을 #0A2240 방향으로, 채도 소폭 감소)
 3) 대비·선명도 소폭 보정
 텍스트 가독성용 어두운 그라디언트는 CSS 오버레이로 처리(이미지에 굽지 않음)
"""
import argparse
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

NAVY = (10, 34, 64)
W, H = 2400, 1100

ap = argparse.ArgumentParser()
ap.add_argument('src')
ap.add_argument('--focus-y', type=float, default=0.55)
ap.add_argument('--lift', type=float, default=1.0, help='밝기 보정 배율 (어둡게 처리된 원본 복원용)')
ap.add_argument('--out', default='src/assets/images/hero-yeouido.jpg')
a = ap.parse_args()

im = ImageOps.exif_transpose(Image.open(a.src)).convert('RGB')
scale = max(W / im.width, H / im.height)
im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
left = (im.width - W) // 2
top = int((im.height - H) * min(max(a.focus_y, 0), 1))
im = im.crop((left, top, left + W, top + H))

if a.lift != 1.0:
    im = ImageOps.autocontrast(im, cutoff=0.5)
    im = ImageEnhance.Brightness(im).enhance(a.lift)
im = ImageEnhance.Color(im).enhance(0.88)
im = ImageEnhance.Contrast(im).enhance(1.08)
# 그림자 영역에 네이비를 섞는 split-toning
lum = im.convert('L').point(lambda v: int((1 - v / 255) ** 1.6 * 150))
navy = Image.new('RGB', im.size, NAVY)
im = Image.composite(navy, im, lum)
im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=3))
im.save(a.out, quality=88, optimize=True, progressive=True)
print('saved', a.out, im.size)
