# Plane QA 버그 수정 — 2026-10-13

## QA 재점검 후속 수정

- 사용자 운영 재점검에서 #23–28, #30–31의 해결을 확인했다.
- #6: 공개 REST의 insight/member/history/popup 목록 및 상세 조회에 `global::published-only` 적용. 명시적 draft·배열·객체 status는 403, 일반 조회는 published로 고정한다. 관리자 content-manager 미리보기는 별도 경로다.
- QA 초안 `[QA테스트] XSS 재점검` (`rol8hhahbspja1bccxoa9hye`)을 개인 관리자 로그인 후 삭제했다. CMS 목록에 기존 발행 글 1건만 남은 것을 확인했다.
- #12: 홈·법인소개·업무영역·구성원·상담·인사이트·검색에 서로 다른 설명과 페이지별 OG/Twitter 메타데이터 적용. 검색 canonical은 `/search`. 기본 1200×630 PNG 공유 이미지 추가, 글 상세는 기존 동적 이미지 경로를 명시했다.
- #7: DESIGN.md의 모바일(<640px) 하단 상담 바 복구. 48px 버튼, 안전 영역 패딩, 본문 하단 여백을 적용한다. 모달과 헤더보다 낮은 z-index를 사용한다.
- #29: 로컬 운영 설정에서 Turnstile 키와 문의 수신 webhook을 찾지 못했다. 실제 운영 설정을 요청했으며 진행 중 상태를 유지한다.

검증: 웹 87개·CMS 25개 테스트 통과. CMS 프로덕션 빌드 성공. 웹은 환경의 Turbopack 포트 제한으로 Webpack 빌드와 TypeScript 검사를 통과했으며, 브라우저 CSS 검증에는 프로덕션과 동일한 `@tailwindcss/turbopack` 로더로 생성한 스타일을 사용했다. 모바일 390px에서 버튼 350×48px, 가로 넘침 없음, 데스크톱에서 숨김. 각 페이지 canonical과 공유 이미지 메타데이터 HTTP 200 확인. 기본 이미지 PNG HTTP 200 및 한글 렌더링 확인.

운영 반영 여부는 푸시 후 별도로 확인한다.

## 수정 결과

| 이슈 | 수정 | 상태 |
| --- | --- | --- |
| #23 공개 데모 Super Admin | 사용자 명시적 승인 후 비공개 Super Admin 생성, 데모를 Editor로 낮추고 세션 해제. Editor의 네 콘텐츠 read/create/update/publish 권한도 보완 | 실제 DB 적용 및 역할 검증 완료 |
| #24 저장형 XSS | HTML 파서의 명시적 허용 목록으로 인사이트 본문·구성원 소개를 정화. 검색 하이라이트에는 em만 허용, 일반 제목은 React 텍스트로 렌더링 | 구현·로컬 검증 완료 |
| #25 구성원 URL 필터 | field 쿼리로 선택 상태 복원, 탭 클릭 시 URL 갱신, 다른 쿼리 유지 | 구현·브라우저 검증 완료 |
| #26 가업승계 상담 분야 | 가업승계·상속증여 옵션 추가, 서버/폼에서 동일한 옵션 목록 사용 | 구현·브라우저 검증 완료 |
| #27 법적 고지 404 | 개인정보처리방침·이용약관 페이지 및 폼의 정책 링크 추가 | 로컬 HTTP 200 확인 |
| #28 보안 헤더 | CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy 설정 및 poweredByHeader 비활성화 | 로컬 HTTP 헤더 확인 |
| #29 스팸·연락처 검증 | Turnstile 위젯, 서버 토큰/action/hostname 검증, 재시도 시 토큰 교체. 전화번호 pattern과 서버 형식/길이 검증 | 구현 완료, 운영 Turnstile 설정 필요 |
| #30 테스트 요약 노출 | 알려진 slug와 테스트 문구가 모두 일치한 DB 초안·발행본의 요약 2행만 백업 후 교정. 사용자 승인 후 해당 검색 문서 재색인 HTTP 200 | DB·색인 교정 완료, 사이트 ISR로 반영 확인 |
| #31 로그인 문구·soft 404 | 버튼을 “관리자 로그인 화면 열기”로 변경. 일반 브라우저도 metadata를 먼저 완료하여 없는 글은 HTTP 404 | 로컬 HTTP 404 확인 |
| #32 상담 접수 거짓 성공 | 수신 webhook 미설정/실패 시 성공 표시 중단, 개인정보 로그 출력 제거 | 구현·회귀 테스트 완료 |

## 검증

- 웹 테스트 81개와 CMS 데이터/권한 수리·비공개 관리자 생성 테스트 7개 통과.
- 최종 `npm run build` 성공, TypeScript 검사 포함.
- 로컬 프로덕션 HTTP: 없는 인사이트 404, `/legal/privacy` 및 `/legal/terms` 200.
- 공통 헤더 존재, `X-Powered-By` 없음.
- Playwright: `/people?field=tax`에서 세무자문 탭 선택, `/contact?field=succession`에서 가업승계 선택.
- 브라우저에서 연락처 `abc`는 `validity.valid === false`. HTML pattern의 Unicode sets(v) 모드까지 테스트.
- 모바일 390px 화면의 문서 너비 390px으로 가로 넘침 없음.
- CAPTCHA 키가 없으면 폼은 준비 중 안내와 제출 비활성화를 표시. 수신 경로가 없거나 실패해도 접수 성공을 표시하지 않음.
- 운영 사이트에 대한 Python HTTP 확인은 Cloudflare error 1010(403)으로 차단됨. 운영 배포 후 브라우저로 다시 확인 필요.

## 적용 조건 및 제한

코드 변경을 main에 커밋하고 사용자 승인 후 원격에 푸시했다.
사용자의 기존 배포 맥락에서 태그 푸시가 Portainer의 main 재배포를 트리거하므로, main과 배포 태그를 함께 푸시한다.
배포 완료 여부는 운영 페이지 응답으로 확인하며, webhook 수신만으로 성공을 판단하지 않는다.

### 데모 권한

최초 확인 때 실제 DB에는 공개 데모 Super Admin 하나만 있었다. 사용자 명시적 승인 후 저장소 운영자의 이메일로
비공개 활성 Super Admin을 생성했다. 임시 비밀번호는 git에서 제외된 `.superpowers/private-admin-credentials.json`에
0600 권한으로 저장했고, DB에는 bcrypt 해시만 저장했다. 이메일은 발송하지 않았다. 이후 다음 절차를 적용했다:

```sh
node scripts/restrict-demo-admin.cjs --owner-email PRIVATE_ADMIN_EMAIL --apply
```

스크립트는 다른 활성 Super Admin이 없으면 변경 없이 롤백한다. 데모는 콘텐츠 read/create/update/publish와
기존 Editor 미디어 권한만 사용하며, 계정·역할·API 토큰·스키마 관리 권한을 받지 않는다.

### 상담 폼

- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`: 공개 키, web Docker build arg.
- `TURNSTILE_SECRET_KEY`: 비밀 키, web 런타임 환경 변수.
- `CONTACT_WEBHOOK_URL`: 상담 수신 경로, web 런타임 환경 변수.
- Turnstile 허용 hostname에 `accounting.devfor.link` 등록.
- 공개 키 변경 시 재빌드 필요. 비밀 키를 채팅이나 저장소에 기록하지 않는다.

### 요약 데이터

`scripts/repair-insight-excerpt.cjs --apply` 실행으로 해당 글의 요약 2행을 교정했다.
원본 요약 백업은 git에서 제외된 `.superpowers/excerpt-backup-*.json`에 저장했다.
검색 색인에 이전 문구가 남아 있음을 확인한 뒤, 사용자 승인 후 기존 OpenSearch의 해당 문서를 재색인하여 HTTP 200을 확인했다.
로컬에는 REVALIDATE_SECRET이 없어 직접 캐시 무효화는 호출하지 않았다. 사이트의 정기 ISR 갱신으로 반영을 확인한다.

### 법적 고지와 CSP

법적 페이지는 현재 `companyInfo`의 데모 법인명·연락처를 참조한다. 실제 서비스 개시 전 개인정보처리자 정보,
수탁자·보유 기간 등 운영 정책을 확정해 문안을 업데이트해야 한다.
CSP는 Next.js의 캐시된 HTML과 인라인 부팅 스크립트를 위해 script-src에 unsafe-inline을 허용한다.
XSS 차단은 별도의 HTML 정화로 수행하며 CSP가 모든 인라인 스크립트를 차단한다고 주장하지 않는다.
`htmlLimitedBots: /.*/`는 모든 브라우저에서 metadata를 기다리므로 metadata 스트리밍의 초기 응답 이점과 교환한다.
