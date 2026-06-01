# Booker UI Portfolio

React/Vue 화면 개발 지원용 프론트엔드 포트폴리오 샘플입니다.

## 목적

위시켓 `책 추천 서비스 React 또는 Vue 화면 개발` 공고에 맞춰, 정적 HTML/CSS 시안을 실제 프론트엔드 프로젝트로 전환할 수 있음을 보여주는 결과물입니다.

## 포함 범위

- 책 추천 메인 화면
- 모바일 앱 프레임 UI
- 좌우 책 전환 인터랙션
- 좋아요/좋아요 취소 상태 토글
- 화면 구성 설명
- 구현 범위 및 기술 스택 설명
- 지원서용 문구

## 실제 프로젝트 전환 방식

1. Vite 기반 React 또는 Vue 프로젝트 생성
2. 기존 CSS, 이미지, 폰트 자산 정리
3. 화면을 컴포넌트로 분리
4. mock 데이터로 UI 상태 구현
5. API 문서 확인 후 fetch/axios 연결
6. 빌드 가능한 소스코드와 README 전달

## 권장 컴포넌트 구조

```text
src/
  components/
    AppHeader.tsx
    BookCard.tsx
    BookSummarySlider.tsx
    FavoriteButton.tsx
    AuthForm.tsx
    MyPage.tsx
  data/
    mockBooks.ts
  api/
    client.ts
    books.ts
    auth.ts
```

## 지원서 설명

```text
첨부해주신 bkrc-frontend.zip의 정적 HTML/CSS/JS 시안을 확인했고, React 또는 Vue 컴포넌트 구조로 전환 가능합니다.
책 추천 메인 화면, 좌우/상하 슬라이드, 좋아요/취소, 로그인/회원가입/회원수정, 마이페이지 범위를 mock 데이터 기반으로 먼저 구현한 뒤 API 문서에 맞춰 연동하겠습니다.
3일 일정 내 소스코드와 실행 방법 README까지 전달 가능합니다.
```
