# justhuman1234455.github.io
I want to upload my writing to see how Ive grown

---


블록 지층(잔디 → 흙 → 돌 → 깊은 돌) 배경의 픽셀 테마 블로그예요. 텍스처는 `_tools/make_tiles.py`로 직접 그린 오리지널이고, 폰트는 Galmuri(SIL OFL)를 포함했어요.

## 올리는 방법
1. GitHub에서 **justhuman1234455.github.io** 라는 이름의 Public 저장소를 만듭니다.
2. 이 폴더 안의 파일 전부를 저장소 최상위에 올립니다 (웹에서 Add file → Upload files로 드래그해도 돼요).
3. 저장소 Settings → Pages → Source를 **Deploy from a branch**, Branch는 **main / (root)** 로 저장.
4. 1~2분 뒤 https://justhuman1234455.github.io 에서 확인.

## 글 쓰기
`_posts/YYYY-MM-DD-제목.md` 파일을 만들고 맨 위에 아래를 붙이면 끝.
```
---
title: "글 제목"
category: til
tags: [공부]
---
```

## 자주 바꾸는 곳
- 제목·메뉴: `_config.yml`
- 글 분류: 머리말에 `category: devlog` / `projects` / `til` 중 하나
- 클릭 소리: `assets/js/click-sound.js`
- 색·블록 크기: `assets/css/style.css` 맨 위 `:root`
- 텍스처 다시 그리기: `python3 _tools/make_tiles.py`

## 로컬 미리보기 (선택)
`bundle install` 후 `bundle exec jekyll serve` → http://localhost:4000
