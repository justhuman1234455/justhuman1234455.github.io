"""블로그 배경용 16x16 블록 텍스처를 직접 그리는 스크립트 (오리지널 팔레트).
실행: python3 _tools/make_tiles.py  -> assets/img/*.png
"""
import random, os
from PIL import Image

OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "img")
S = 16

def tile(palette, weights, seed):
    rnd = random.Random(seed)
    im = Image.new("RGB", (S, S))
    for y in range(S):
        for x in range(S):
            im.putpixel((x, y), rnd.choices(palette, weights)[0])
    return im

def save(im, name):
    im.save(os.path.join(OUT, name))

# 흙
DIRT = [(134, 90, 58), (118, 78, 50), (150, 104, 68), (98, 64, 42)]
dirt = tile(DIRT, [5, 4, 3, 1], 1)
save(dirt, "dirt.png")

# 잔디 블록 (윗면 잔디 + 아래로 흘러내린 풀)
GRASS = [(104, 172, 72), (88, 152, 60), (124, 190, 84), (70, 128, 50)]
grass = tile(DIRT, [5, 4, 3, 1], 2)
rnd = random.Random(3)
for x in range(S):
    depth = rnd.choice([3, 4, 4, 5, 6])
    for y in range(depth):
        grass.putpixel((x, y), rnd.choices(GRASS, [5, 4, 2, 1])[0])
save(grass, "grass.png")

# 돌
STONE = [(128, 130, 138), (112, 114, 122), (146, 148, 156), (94, 96, 104)]
stone = tile(STONE, [6, 4, 2, 1], 4)
rnd = random.Random(5)
for _ in range(5):  # 균열
    x, y = rnd.randrange(S), rnd.randrange(S)
    for i in range(rnd.randint(2, 4)):
        stone.putpixel(((x + i) % S, y), (84, 86, 94))
save(stone, "stone.png")

# 깊은 돌 + 보라빛 크리스탈 (오리지널)
DEEP = [(70, 70, 84), (60, 60, 74), (82, 82, 98), (50, 50, 62)]
deep = tile(DEEP, [6, 4, 2, 1], 6)
for (cx, cy) in [(3, 4), (11, 10), (12, 3)]:
    for dx, dy, c in [(0, 0, (186, 120, 230)), (1, 0, (150, 90, 200)),
                      (0, 1, (150, 90, 200)), (1, 1, (230, 180, 250))]:
        deep.putpixel((cx + dx, cy + dy), c)
save(deep, "deep.png")

# 나무 판자 (패널 헤더용)
PLANK = [(176, 132, 84), (160, 118, 74), (190, 146, 96)]
plank = tile(PLANK, [5, 3, 2], 7)
for y in (3, 7, 11, 15):
    for x in range(S):
        plank.putpixel((x, y), (120, 86, 52))
for (x, y) in [(5, 0), (5, 1), (5, 2), (12, 4), (12, 5), (12, 6), (2, 8), (2, 9), (2, 10), (9, 12), (9, 13), (9, 14)]:
    plank.putpixel((x, y), (120, 86, 52))
save(plank, "plank.png")

# 하늘의 각진 구름 (4px 블록 단위)
cloud = Image.new("RGBA", (24, 8), (0, 0, 0, 0))
shape = ["....######..............",
         "..##########....####....",
         "######################..",
         "########################",
         "..####################..",
         "........................"]
for y, row in enumerate(shape):
    for x, ch in enumerate(row):
        if ch == "#":
            cloud.putpixel((x, y + 1), (255, 255, 255, 235) if y < 3 else (226, 236, 248, 235))
save(cloud, "cloud.png")
print("ok")
