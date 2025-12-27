This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## 참조
https://www.themoviedb.org/

### NEXT JS 설치
npx create-next-app@latest .

# 작업 내용
## 전재 조건
TMDB API를 사용해서 나만의 영화 평점 아카이브 웹사이트를 만들고 싶어.
기본 프로젝트 세팅은 현제 NextJS 설정을 보고 구현해. 
필요한 파일 구조와 기본적인 HTML, CSS, JavaScript 파일들을 만들어 줘.
HTML 파일에는 영화 검색 입력창과 검색 결과를 표시할 영역, 그리고 영화 상세 정보를 보여줄 영역이 포함되어야 해.
CSS는 간단하게레이아웃을 잡고 보기 좋게 만들어 줘.
JavaScript 파일에서 TMDB API 호출 로직과 검색 결과 표시, 
그리고 영화 상세 정보 표시 로직을 구현할 수 있도록 기본적인 틀을 잡아줘.

## 핵심 기능
1. 영화 제목을 검색하면 해당 영화의 포스터, 줄거리, 평점 정보를 보여줘야 해.
본 영화에 별점을 매기고 저장하는 기능도 추가하고 싶어.
내 TMDB API 인증토큰은는 '[입력하세요]'야. 
TMDB API 문서를 참고해서 위 기능들을 구현해 줘. 

## UI 기본
tailwindcss를 기본으로 사용해.
메인 화면은  movie-popular-list, movie-top-rated-list, movie-upcoming-list가 각각 3개씩 나올 수 있어야해
그리고 영화는 영화 이름과 키워드 검색을 지원해서 상세 내용을 볼 수 있어.

## 참조 API
https://developer.themoviedb.org/reference/getting-started 

https://developer.themoviedb.org/reference/search-movie
https://developer.themoviedb.org/reference/movie-details

https://developer.themoviedb.org/reference/keyword-movies 
https://developer.themoviedb.org/reference/keyword-details

https://developer.themoviedb.org/reference/movie-popular-list
https://developer.themoviedb.org/reference/movie-top-rated-list
https://developer.themoviedb.org/reference/movie-upcoming-list

## 추가 작업
UI를 휴대폰에서도 볼 수 있도록 반응형으로 만들어줘.
키워드 검색은 제거해줘.
리스트는 5개로 늘려줘

## 개발
Claude Sonnet 4.5로 개발 토큰 부족으로 중간에 멈춤
Claude는 UI검증을 직접 수행함.
API 기능을 다 확인하고 만든게 아니라서 기본만 만듬

## 배포
vercel로 배포함