---
title: "Snito 개발 일지 #1 · 주인공 도트를 32px로 다시 그리다"
tags: [Snito, 도트, 개발일지]
---
첫 글이에요! 2D 도트 RPG **「Snito」**의 주인공을 만든 과정을 정리해 봤어요.

![Snito 걷기]({{ '/assets/img/snito_walk_right.png' | relative_url }}){: .pix .zoom3}

## 64px에서 32px로

처음엔 64px로 그렸는데, 화면에서 캐릭터가 너무 커서 맵이 좁아 보였어요. 그래서 **32×36px**로 줄이고 실루엣부터 다시 잡았습니다.

## 애니메이션 구성

| 동작 | 방향 | 프레임 |
|------|------|--------|
| 대기(idle) | 상·하·좌·우 | 4 |
| 걷기(walk) | 상·하·좌·우 | 8 |
| 눈 깜빡임 | 하·좌·우 | 4~8 |

## Unity에 넣을 때 주의할 점

픽셀이 뭉개지지 않으려면 스프라이트 설정을 이렇게 해 둬요.

```text
Filter Mode      : Point (no filter)
Compression      : None
Pixels Per Unit  : 32
```

> 다음 글에서는 타일맵과 지형 도트를 다룰 예정이에요. ⛏
