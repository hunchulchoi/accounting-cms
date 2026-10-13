# CMS 사용 설명서 (운영팀용)

이 문서는 **비개발자 운영 담당자**를 위한 가이드입니다. 글쓰기, 구성원 관리,
팝업 게시 같은 일상 업무를 코드 없이 수행할 수 있습니다.

## 1. 접속 및 데모 계정 안내

- **관리자 주소**: `https://accounting-cms.devfor.link/admin`
- **클라이언트 MVP 체험용 데모 계정**:
  - **아이디**: `demo@firm.kr`
  - **비밀번호**: `Demo1234!`
  - 해당 계정으로 로그인 시 인사이트 글쓰기, 구성원 정보 수정, 팝업 배너 설정 등 모든 관리 기능을 직접 읽고 수정해볼 수 있습니다.
- 유휴 시 절전 모드(깨어나는 중 화면)가 뜰 수 있습니다. 몇 초 기다리거나 새로고침하면 됩니다.

## 2. 콘텐츠 종류

왼쪽 메뉴의 **Content Manager** 에서 4개 컬렉션을 관리합니다.

| 컬렉션 | 용도 | 화면 표시 |
|--------|------|-----------|
| Insights | 인사이트 칼럼·리포트 | `/insights` 목록 + 상세 + 메인 하단 최신글 |
| Members | 구성원(파트너) 프로필 | `/people` 그리드 + 상세 모달 |
| Histories | 법인 연혁 | `/about` 타임라인 |
| Popups | 배너·모달 공지 | 전 페이지 상단 배너 또는 중앙 모달 |

## 3. 인사이트 글 쓰기

1. Content Manager → **Insight** → **Create new entry**
2. 입력 항목:
   - `title`: 제목
   - `slug`: URL 경로 (예: `2026-tax-reform` — 영문·숫자·하이픈)
   - `category`: 분야 (`audit` 회계감사 / `tax` 세무자문 / `fas` 재무자문 /
     `general` 일반경영) — 목록 상단 탭 필터와 연동됩니다
   - `excerpt`: 목록 카드와 검색결과 미리보기 문구 (1~2문장)
   - `content`: 본문 (리치 텍스트)
   - `thumbnail`: 카드 썸네일 이미지 (선택)
   - `author`: 작성자 — Members 에 등록된 구성원 선택 (선택)
3. 우측 상단 **Publish** 클릭 — 저장(Draft)만으론 사이트에 안 나옵니다.
4. 반영은 최대 1분 내 자동 갱신됩니다 (On-Demand ISR).

## 4. 구성원 등록

1. Content Manager → **Member** → **Create new entry**
2. `name`(필수), `nameEn`, `role` (`representative`/`partner`/`employee`),
   `department`, `email`, `bio`(경력 소개), `photo`(프로필 사진),
   `specialties`(전문분야 — domain + label, 여러 개 가능),
   `sortOrder`(노출 순서 — 작을수록 먼저)
3. **Publish**.

## 5. 연혁 추가

- **History** 컬렉션에 `year`, `month`, `description`, `isMajor`
  (주요 성과 강조 여부), `sortOrder` 입력 후 Publish.

## 6. 팝업/배너 공지

1. Content Manager → **Popup** → **Create new entry**
2. `title` (필수), `linkUrl`(클릭 시 이동 경로, 예: `/insights/abc` 또는
   외부 URL), `startAt`/`endAt`(노출 기간 — 이 기간 외에는 자동 숨김),
   `isActive`(ON/OFF 스위치), `displayType`:
   - `banner`: 페이지 상단 얇은 띠
   - `modal`: 화면 중앙 큰 모달 (이미지 추가 권장)
3. **Publish** — 방문자는 "오늘 하루 보지 않기"로 24시간 끌 수 있습니다.

## 7. 이미지 업로드

- 미디어 필드 클릭 → **Add new assets** → 파일 선택.
- 업로드된 이미지는 미디어 저장소(MinIO)에 보관되며 `Assets` 메뉴에서
  전체 관리할 수 있습니다.

## 8. 주의사항

- **삭제(Delete)** 는 복구되지 않습니다.
- 발행 중단만 하려면 해당 항목을 **Unpublish** 하세요 (Publish →
  Unpublish 버튼).
- 팝업은 같은 시간대에 배너 1개 + 모달 1개까지만 노출됩니다.
