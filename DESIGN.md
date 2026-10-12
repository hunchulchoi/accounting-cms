# Design System — Horizon Trust (회계·세무법인 디자인 시스템 규격)

> **디자인 철학 및 원칙**
> - **Brand Concept**: `Horizon Trust` (지평선 너머의 확신과 신뢰)
> - **Visual Direction**: B2B 최고 수준의 전문성(Professional Authority), 투명한 데이터 가독성(Clarity), 절제된 지적 세련미(Modern Restraint).
> - **Strict Prohibitions**: 과도한 원색 네온 컬러, 불필요한 입체 그라디언트, 무의미한 회전 애니메이션, 가독성을 해치는 저대비 텍스트 금지.
> - **Accessibility & Performance**: WCAG 2.1 AA 기준 4.5:1 이상 대비 준수, 44px 이상 터치 타깃, 모바일 퍼스트 반응형.

---

## 1. Color Palette & Semantic Tokens

회계 및 세무 자문은 기업의 재무 건전성과 직결되므로, **안정감과 신뢰의 딥 네이비(Navy Canvas)**와 **지적 권위를 상징하는 딥 인디고/블루(Authority Blue)**, 그리고 **품격을 더하는 웜 골드(Accent Gold)**를 핵심 축으로 사용합니다.

### 1.1 Base & Surface Tokens

| 토큰명 | CSS 변수명 | Hex 코드 | 용도 설명 |
| :--- | :--- | :--- | :--- |
| **Canvas** | `--color-canvas` | `#F8FAFC` | 편안하고 청량한 쿨 그레이-화이트 기본 배경 |
| **Surface** | `--color-surface` | `#FFFFFF` | 카드, 모달, 네비게이션 헤더, 콘텐츠 컨테이너 |
| **Surface Alt** | `--color-surface-alt` | `#F1F5F9` | 입력 필드 배경, 코드 블록, 테이블 헤더 |
| **Border Sub** | `--color-border-sub` | `#E2E8F0` | 가벼운 카드 경계선, 테이블 구분선 (1px) |
| **Border Main** | `--color-border-main`| `#CBD5E1` | 입력창 기본 보더, 강조 구분선 |

### 1.2 Text & Typography Tokens

| 토큰명 | CSS 변수명 | Hex 코드 | 용도 설명 |
| :--- | :--- | :--- | :--- |
| **Ink Primary** | `--color-ink-primary` | `#0F172A` | 최상위 헤드라인, 핵심 수치, 본문 메인 텍스트 (명도비 13:1 이상) |
| **Ink Secondary** | `--color-ink-secondary` | `#334155` | 서브 헤드, 상세 설명문, 폼 라벨 |
| **Ink Muted** | `--color-ink-muted` | `#64748B` | 캡션, 메타 정보(작성일자, 조회수), 비활성 플레이스홀더 |
| **Ink Inverse** | `--color-ink-inverse` | `#FFFFFF` | 다크 헤더 및 네이비 버튼 위 화이트 텍스트 |

### 1.3 Brand & Accent Tokens

| 토큰명 | CSS 변수명 | Hex 코드 | 용도 설명 |
| :--- | :--- | :--- | :--- |
| **Primary Navy** | `--color-primary` | `#0A192F` | 메인 네비게이션, 푸터, 주요 배너의 권위 있는 다크 네이비 |
| **Accent Blue** | `--color-accent` | `#1D4ED8` | 주요 인터랙션(CTA 버튼, 텍스트 링크, 탭 활성선) |
| **Accent Hover** | `--color-accent-hover` | `#1E40AF` | 호버 및 클릭(Active) 상태의 인디고 블루 |
| **Accent Soft** | `--color-accent-soft` | `#EFF6FF` | 선택된 뱃지, 필터 칩 배경, 하이라이트 박스 |
| **Gold Highlight** | `--color-gold` | `#B45309` | 파트너 인증 뱃지, 프리미엄 서비스 하이라이트, 수상 내역 |
| **Gold Soft** | `--color-gold-soft` | `#FEF3C7` | 골드 뱃지 배경 |

### 1.4 Status & Domain Badges

| 상태/분야 | 뱃지 배경 (`bg`) | 텍스트 컬러 (`text`) | 테두리 (`border`) | 대표 용도 |
| :--- | :--- | :--- | :--- | :--- |
| **회계감사 (Audit)** | `#EFF6FF` | `#1D4ED8` | `#BFDBFE` | 감사 및 내부회계 관리제도 관련 글/이력 |
| **세무자문 (Tax)** | `#F0FDF4` | `#15803D` | `#BBF7D0` | 법인세, 세무조사 대응, 절세 인사이트 |
| **재무자문 (FAS)** | `#FAF5FF` | `#7E22CE` | `#E9D5FF` | M&A, 기업 가치평가, 실사 리포트 |
| **스타트업 (Venture)**| `#FFFBEB` | `#B45309` | `#FDE68A` | 벤처 인증, 스톡옵션, 투자 유치 자문 |
| **중요 공지 (Urgent)** | `#FEF2F2` | `#B91C1C` | `#FECACA` | 세법 긴급 개정 공지, 메인 팝업 배너 |

---

## 2. Typography Specification

가독성과 글자 간의 균형미가 뛰어난 **Pretendard Variable** 폰트를 기본으로 사용하며, 숫자 데이터(재무 지표, 연도, 실적 수치)는 자폭이 일정한 **Tabular Figures (`tnum`)**를 필수로 적용합니다.

```css
font-family: "Pretendard Variable", -apple-system, BlinkMacSystemFont, system-ui, Roboto, "Helvetica Neue", "Segoe UI", "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif;
font-feature-settings: "cv05" 1, "tnum" 1; /* 가독성 옵션 및 고정폭 숫자 적용 */
```

### Type Scale

| 단계 (Scale) | 폰트 크기 | 행간 (Line-Height) | 자간 (Letter-Spacing) | Weight | 용도 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display 1** | `48px (3.0rem)` | `1.2 (58px)` | `-0.03em` | Bold (700) | 메인 랜딩 히어로 타이틀 |
| **Heading 1** | `36px (2.25rem)`| `1.25 (45px)` | `-0.025em`| Bold (700) | 서브 페이지 메인 타이틀 |
| **Heading 2** | `28px (1.75rem)`| `1.3 (36px)` | `-0.02em` | SemiBold (600) | 섹션 타이틀, 업무분야 대분류 |
| **Heading 3** | `22px (1.375rem)`| `1.35 (30px)`| `-0.015em`| SemiBold (600) | 카드 헤더, 구성원 성명 |
| **Body Large** | `18px (1.125rem)`| `1.6 (29px)` | `-0.01em` | Medium (500) | 칼럼 리드문(요약), 핵심 메시지 |
| **Body Regular**| `16px (1.0rem)` | `1.65 (26px)` | `-0.005em`| Regular (400) | 일반 본문 텍스트, 폼 입력값 |
| **Body Small** | `14px (0.875rem)`| `1.5 (21px)` | `0` | Regular (400) | 보조 설명, 테이블 데이터, 캡션 |
| **Caption/Tag** | `12px (0.75rem)` | `1.4 (17px)` | `+0.01em` | Medium (500) | 뱃지, 태그, 타임스탬프, 저작권 표기 |

---

## 3. Spatial System & Elevation

### 3.1 Grid & Container
- **Max Width**: `1240px` (본문 메인 컨테이너)
- **Compact Width**: `840px` (인사이트/블로그 단일 칼럼 읽기 뷰)
- **Gutter**: 모바일 `20px` (`p-5`), 태블릿 `32px` (`p-8`), 데스크탑 `40px` (`p-10`)
- **Grid Layout**: 데스크탑 12 컬럼 (`gap-6` or `gap-8`)

### 3.2 Border Radius
- **Sm (`6px`)**: 뱃지, 태그, 툴팁
- **Md (`10px`)**: 입력창(Input), 드롭다운 메뉴, 버튼
- **Lg (`16px`)**: 카드(Card), 인사이트 썸네일 박스, 다이얼로그 팝업
- **Xl (`24px`)**: 대형 배너 컨테이너, 히어로 카드

### 3.3 Shadows & Elevation
- **Card Flat**: `border: 1px solid var(--color-border-sub); box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);`
- **Card Hover**: `border: 1px solid var(--color-border-main); box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.08); transform: translateY(-2px);`
- **Modal / Command Palette**: `box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.25);`
- **Sticky Header**: `box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05); backdrop-filter: blur(12px);`

---

## 4. Components & Interaction Rules

### 4.1 Buttons & CTA (Call to Action)
- **Primary Button**: Background `#0A192F` or `#1D4ED8`, Text `#FFFFFF`, Height `48px`, Radius `10px`, Padding `0 24px`. 호버 시 살짝 밝아지며 부드러운 스케일 트랜지션 (`transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1)`).
- **Secondary Button**: Background `#F1F5F9`, Text `#0F172A`, Border `1px solid #E2E8F0`.
- **Ghost/Text Button**: Background `transparent`, Text `#1D4ED8`, 호버 시 언더라인 애니메이션.
- **최소 터치 규격**: 모바일 환경에서 모든 액션 버튼의 터치 영역은 최소 `44px × 44px`을 준수.

### 4.2 Interactive Cards (업무영역 & 구성원 & 인사이트)
- **구성원 소개 카드**:
  - 상단 3:4 비율의 정돈된 인물 프로필 사진 (그레이스케일 호버 시 컬러 전환 옵션 또는 단정한 스튜디오 촬영 톤).
  - 이름(18px SemiBold)과 직함(14px Muted) 분리 표시.
  - 전문분야 태그 뱃지 최대 3개 노출.
  - 클릭 시 전문 이력 상세 모달 팝업 연동.
- **인사이트 카드**:
  - 16:9 비율의 대표 썸네일 (텍스트 오버레이 최소화).
  - 카테고리 뱃지 (`세무조사`, `회계감사` 등) 상단 배치.
  - 2줄 말줄임(`line-clamp-2`) 처리된 제목과 3줄 말줄임 본문 요약.
  - 작성자 프로필 미니 아바타 및 발행일 표시.

### 4.3 Command Bar & Search (OpenSearch + Nori)
- **진입 트리거**: 상단 GNB 검색창 (`Cmd + K` / `Ctrl + K` 뱃지 표기).
- **모달 레이아웃**: 상단 고정 검색 인풋 (Autofocus) + 하단 실시간 자동완성 리스트.
- **하이라이팅**: 검색된 키워드는 `<mark class="bg-amber-100 text-amber-900 font-semibold px-0.5 rounded">`로 안전하게 강조.
- **결과 분류 탭**: `전체`, `칼럼/리포트`, `업무영역`, `전문가` 탭으로 즉시 필터링.

### 4.4 Form Controls & Accessibility
- **인앱 모달 및 알림 필수**: 브라우저 기본 경고창(`window.alert/confirm`)은 절대 금지하며, 디자인 시스템 규격을 따르는 인앱 Dialog/Toast로 제공.
- **Focus Ring**: 키보드 탭 이동 시 식별 가능한 2px 블루 포커스 링 제공 (`outline: 2px solid #1D4ED8; outline-offset: 2px;`).
- **에러 상태**: 인풋 보더 `#EF4444`, 하단 12px 캡션 에러 메시지 노출.

---

## 5. Responsive Breakpoints

| 디바이스 | 중단점 (Breakpoint) | 컨테이너 패딩 | 주요 레이아웃 변화 |
| :--- | :--- | :--- | :--- |
| **모바일 (Mobile)** | `< 640px` | `16px ~ 20px` | 1열 카드 그리드, 모바일 햄버거 메뉴, 하단 고정 빠른 상담 플로팅 바 |
| **태블릿 (Tablet)** | `640px ~ 1024px` | `24px ~ 32px` | 2열 카드 그리드, 간소화된 GNB 네비게이션 |
| **데스크탑 (Desktop)**| `> 1024px` | `40px` | 3~4열 카드 그리드, 풀 GNB, 다단 레이아웃 및 우측 사이드바 |
| **와이드 (Wide)** | `> 1280px` | `Max 1240px 정렬`| 중앙 정렬 컨테이너 유지 |

---

## 6. Image & Media Guidelines

1. **인물 사진 (People)**: 실제 회계사/세무사의 스튜디오 프로필 사진 권장. 왜곡되거나 인위적인 AI 생성 이미지는 법인의 신뢰도를 저해하므로 사용을 지양하고, 데모 시에는 실제 비즈니스 수트 톤의 고화질 컷 사용.
2. **배경/오피스 사진**: 정갈한 현대적 오피스 회의실, 건축적 직선미가 돋보이는 빌딩 전경, 데이터 차트 및 전문 서적 등 지적 분위기의 절제된 컷 사용.
3. **최적화**: WebP / AVIF 차세대 포맷 필수 적용 및 Next.js `<Image />` 컴포넌트의 반응형 `sizes` 속성 적용.
