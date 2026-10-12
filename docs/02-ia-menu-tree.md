# 정보구조(IA) 및 메뉴 트리 확정안

> **목적**: `docs/01-benchmark-and-architecture-strategy.md`의 벤치마킹 분석을 바탕으로, 구현에 바로 착수할 수 있는 수준의 최종 사이트맵·라우트·네비게이션·CTA 동선을 확정한다.
> **근거**: 클라이언트 지정 5대 메뉴(메인, 법인 소개, 업무 영역, 구성원 소개, 인사이트) + 상담 문의 전환 동선. 승인 전까지 상태는 "확정안(제안)"이다.

---

## 1. 글로벌 네비게이션 (GNB)

| 순서 | 메뉴명(라벨) | 라우트 | 비고 |
| :--- | :--- | :--- | :--- |
| — | 로고 (홈) | `/` | 좌측, 브랜드 아이덴티티 |
| 1 | 법인 소개 | `/about` | 드롭다운 없음, 앵커 섹션 |
| 2 | 업무 영역 | `/services` | 상세 4개 하위 라우트 |
| 3 | 구성원 소개 | `/people` | 분야별 필터는 페이지 내 UI |
| 4 | 인사이트 | `/insights` | 목록 + 상세 |
| — | **[CTA] 상담 문의** | `/contact` | 헤더 우측 버튼형 (Accent Blue), 별도 메뉴 아님 |

- 헤더는 `--color-primary`(#0A192F) 네이비 배경 + `--color-ink-inverse` 텍스트, 스크롤 시 surface 고정(sticky).
- 모바일(768px 미만): 햄버거 → 풀스크린 드로어, 하단 고정 "상담 문의" CTA 버튼(44px 터치 타깃).

## 2. 전체 사이트맵 & 라우트

```text
/                              메인 (Landing)
├── /about                     법인 소개
│    ├── #greeting             대표 인사말
│    ├── #mission              미션 & 핵심 가치
│    ├── #history              연혁 (CMS: history 컬렉션, 타임라인 UI)
│    └── #location             오시는 길 (지도 임베드)
├── /services                  업무 영역 (개요 그리드)
│    ├── /services/audit       회계감사 & 재무자문
│    ├── /services/tax         세무자문 & 세무조사 대응
│    ├── /services/venture     스타트업 & 벤처 인증
│    └── /services/succession  가업승계 & 상속·증여
├── /people                    구성원 소개 (분야 탭 필터: 전체/회계/세무/자문)
│    └── /people/[slug]        구성원 상세 (CMS: people 컬렉션)
├── /insights                  인사이트 목록 (카테고리 탭 + 검색 + 페이지네이션)
│    └── /insights/[slug]      아티클 상세 (CMS: insights 컬렉션, TOC/연관글)
└── /contact                   상담 문의 (간편 폼 + 오시는 길 + 연락처)
```

- 서비스 4개 라우트는 DESIGN.md의 도메인 뱃지 체계(Audit/Tax/FAS/Venture)와 1:1 매핑.
- `/people`, `/insights`의 목록 필터·검색은 쿼리 파라미터(`?field=tax`, `?q=`)로 상태 관리 — 공유/SEO 유리.
- 404, 법적 고지(`/legal/privacy`, `/legal/terms`)는 M03 퍼블리싱 범위에 포함.

## 3. 페이지별 섹션 & 데이터 소스

| 라우트 | 핵심 섹션 | 데이터 소스 |
| :--- | :--- | :--- |
| `/` | Hero → Core Services(4카드) → Differentiator(실적 지표) → Latest Insights(3건) → CTA 배너 | 정적 + insights 최신 3건 |
| `/about` | 인사말 / 미션·가치 / 연혁 타임라인 / 지도 | 정적 + history 컬렉션 |
| `/services`, `/services/*` | 서비스 개요·프로세스·관련 인사이트 링크 | 정적 (CMS 전환은 Phase 2 옵션) |
| `/people`, `/people/[slug]` | 필터 그리드 / 프로필·이력·연락처 | people 컬렉션 |
| `/insights`, `/insights/[slug]` | 카테고리 탭·검색 / 본문·TOC·연관글·공유 | insights 컬렉션 |
| `/contact` | 상담 폼(이름·연락처·분야·내용) + 스팸방지(Turnstile) | 폼 → 관리자 알림(이메일/webhook) |

## 4. 상담 문의 전환(CTA) 동선

```text
모든 페이지의 진입점
  ├── GNB 우측 "상담 문의" 버튼 (항상 노출)
  ├── 메인: Hero 보조 CTA + 하단 Direct CTA 배너
  ├── /services/* 상세: 각 서비스 하단 "이 분야 상담하기" (분야 프리셋 → /contact?field=<domain>)
  ├── /people/[slug]: 구성원 "직접 문의" (→ /contact?to=<slug> 또는 다이렉트 이메일)
  └── /insights/[slug]: 글 하단 "관련 상담 받기" 배너
/contact 도달 → 폼 제출 → 확인 완료 화면 + 관리자 알림
```

- 모든 CTA는 `/contact`로 수렴. `field`/`to` 쿼리 파라미터로 폼 프리필 → 전환율 추적 가능(추후 GA 이벤트 연동).
- 모바일은 GNB 버튼 외 하단 고정 CTA로 동선 단축.

## 5. 푸터 구조

| 영역 | 내용 |
| :--- | :--- |
| 사이트맵 | GNB 4개 메뉴 + 하위 서비스 링크 |
| 법인 정보 | 상호, 대표자, 사업자등록번호, 주소, 대표 연락처 |
| 법적 링크 | 개인정보처리방침, 이용약관 |
| 저작권 | © 법인명, All rights reserved |

## 6. 확정 체크리스트 (승인 요청 항목)

- [ ] GNB 5대 메뉴 명칭·순서 (법인 소개 / 업무 영역 / 구성원 소개 / 인사이트 / 상담 문의 CTA)
- [ ] 업무 영역 4분류 (회계감사·재무자문 / 세무자문·조사대응 / 스타트업·벤처 / 가업승계·상속증여)
- [ ] `/contact` 별도 페이지 방식 (vs 모달 폼)
- [ ] 서비스 상세 정적 페이지 4개 vs CMS 관리 전환 여부
