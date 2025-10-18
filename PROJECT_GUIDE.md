# 포트폴리오 웹사이트 개발 가이드

## 프로젝트 개요

Next.js 15와 Tailwind CSS 4를 사용한 모던 1페이지 포트폴리오 웹사이트입니다.

## 기술 스택

- **프레임워크**: Next.js 15.5.6 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS 4
- **폰트**: Geist Sans, Geist Mono
- **React**: 19.1.0

## 프로젝트 구조

```
fortfolio_app/
├── app/
│   ├── layout.tsx          # 루트 레이아웃 (메타데이터, SEO)
│   ├── page.tsx            # 메인 페이지
│   └── globals.css         # 전역 스타일 (색상, 타이포그래피)
├── components/
│   ├── Header.tsx          # 고정 헤더 (스크롤스파이)
│   └── Footer.tsx          # 푸터
├── sections/
│   ├── Hero.tsx            # 히어로 섹션
│   ├── About.tsx           # 소개 섹션
│   ├── Skills.tsx          # 기술 스택 섹션
│   ├── Experience.tsx      # 경력 타임라인
│   ├── Projects.tsx        # 프로젝트 갤러리 + 모달
│   └── Contact.tsx         # 연락 폼
├── types/
│   └── index.ts            # TypeScript 타입 정의
└── public/
    └── assets/             # 이미지, PDF 등
```

## 주요 기능

### 1. 반응형 디자인
- 브레이크포인트: 360px, 640px, 768px, 1024px, 1280px
- 모바일 우선 접근 방식
- 모든 디바이스에서 최적화된 레이아웃

### 2. 스크롤 기반 내비게이션
- 고정 헤더 (스크롤 시 배경 효과)
- 스크롤스파이: 현재 섹션 자동 하이라이트
- 부드러운 스크롤 애니메이션

### 3. 다크 모드 지원
- 시스템 설정 자동 추종
- 최적화된 색상 대비
- CSS 변수 기반 테마 시스템

### 4. 성능 최적화
- React Server Components 우선 사용
- 'use client'는 필요한 컴포넌트만 (Header, Skills, Projects, Contact)
- 부드러운 애니메이션 (prefers-reduced-motion 지원)

### 5. 접근성
- 시맨틱 HTML
- 키보드 내비게이션 지원
- 적절한 색상 대비 (WCAG AA)
- aria-label 적용

## 섹션별 기능

### Hero
- 대형 타이포그래피
- 그라데이션 텍스트 효과
- CTA 버튼 (프로젝트 보기, 이력서 다운로드)
- 애니메이션 스크롤 인디케이터

### About
- 프로필 소개
- 핵심 강점 리스트
- 주요 기술 태그

### Skills
- 카테고리별 필터링 (All, Frontend, Backend, DevOps, Tools)
- 숙련도 표시 (Expert, Proficient, Familiar)
- 호버 효과

### Experience
- 타임라인 레이아웃 (데스크톱)
- 카드 레이아웃 (모바일)
- 성과 중심 작성

### Projects
- 그리드 레이아웃
- 태그 기반 필터링
- 프로젝트 상세 모달
  - 문제 정의
  - 해결 방안
  - 성과
  - 기여도
- 외부 링크 (GitHub, Live Demo)

### Contact
- 유효성 검증 폼
- 실시간 에러 메시지
- 로딩/성공/실패 상태 관리
- 소셜 링크

## 커스터마이징 가이드

### 1. 개인 정보 수정

**app/layout.tsx** - 메타데이터 수정
```typescript
export const metadata: Metadata = {
  title: "이름 - 직함",
  description: "소개 문구",
  // ...
};
```

**sections/Hero.tsx** - 메인 텍스트 수정
```typescript
<h1>이름과 소개</h1>
<p>한 줄 소개</p>
```

### 2. 색상 변경

**app/globals.css** - CSS 변수 수정
```css
:root {
  --background: #fafafa;
  --foreground: #1a1a1a;
  --accent: #3b82f6;  /* 메인 색상 */
  /* ... */
}
```

### 3. 콘텐츠 추가

**sections/Skills.tsx** - 기술 스택 추가
```typescript
const skills: Skill[] = [
  { name: '기술명', level: 'Expert', category: 'Frontend' },
  // ...
];
```

**sections/Experience.tsx** - 경력 추가
```typescript
const experiences: Experience[] = [
  {
    company: '회사명',
    role: '직무',
    period: 'YYYY.MM - YYYY.MM',
    achievements: ['성과1', '성과2', ...],
  },
  // ...
];
```

**sections/Projects.tsx** - 프로젝트 추가
```typescript
const projects: Project[] = [
  {
    id: 'unique-id',
    title: '프로젝트명',
    description: '간단한 설명',
    tags: ['기술1', '기술2'],
    // ...
  },
  // ...
];
```

### 4. 이력서 파일 추가

`public/assets/resume.pdf` 경로에 이력서 PDF 파일을 추가하세요.

### 5. 소셜 링크 수정

**components/Footer.tsx** 와 **sections/Contact.tsx**에서 링크 수정

## 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 배포

### Vercel (권장)
1. GitHub 리포지토리에 푸시
2. Vercel에 로그인
3. 프로젝트 임포트
4. 자동 배포 완료

### 환경 변수 (Contact Form API 사용 시)
```env
MAIL_PROVIDER_API_KEY=your_api_key
MAIL_TO=your_email@example.com
```

## 성능 체크리스트

- [ ] Lighthouse 점수 90+ (Performance, Accessibility, Best Practices, SEO)
- [ ] 이미지 최적화 (WebP/AVIF)
- [ ] 폰트 프리로드
- [ ] 메타 태그 완성
- [ ] OG 이미지 설정
- [ ] robots.txt, sitemap.xml

## 향후 개선 사항

- [ ] Contact Form API 연동
- [ ] 프로젝트 썸네일 이미지 추가
- [ ] 블로그 섹션 추가
- [ ] 다국어 지원 (i18n)
- [ ] 애니메이션 라이브러리 도입 (Framer Motion)
- [ ] PWA 지원

## 라이선스

MIT License

## 문의

궁금한 점이 있으시면 contact@example.com으로 연락주세요.



