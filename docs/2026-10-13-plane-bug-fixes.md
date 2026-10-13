# Plane QA 버그 수정 — 2026-10-13

## 수정 결과

| 이슈 | 수정 | 상태 |
| --- | --- | --- |
| #23 공개 데모 Super Admin | 별도 활성 Super Admin을 확인한 뒤 데모를 Editor로 낮추고 세션을 해제하는 트랜잭션 스크립트 준비. Editor의 네 콘텐츠 read/create/update/publish 권한도 보완 | 운영 관리자 이메일/계정 필요, 실제 역할 변경 미수행 |
| #24 저장형 XSS | HTML 파서의 명시적 허용 목록으로 인사이트 본문·구성원 소개를 정화. 검색 하이라이트에는 em만 허용, 일반 제목은 React 텍스트로 렌더링 | 구현·로컬 검증 완료 |
| #25 구성원 URL 필터 | field 쿼리로 선택 상태 복원, 탭 클릭 시 URL 갱신, 다른 쿼리 유지 | 구현·브라우저 검증 완료 |
| #26 가업승계 상담 분야 | 가업승계·상속증여 옵션 추가, 서버/폼에서 동일한 옵션 목록 사용 | 구현·브라우저 검증 완료 |
| #27 법적 고지 404 | 개인정보처리방침·이용약관 페이지 및 폼의 정책 링크 추가 | 로컬 HTTP 200 확인 |
| #28 보안 헤더 | CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy 설정 및 poweredByHeader 비활성화 | 로컬 HTTP 헤더 확인 |
| #29 스팸·연락처 검증 | Turnstile 위젯, 서버 토큰/action/hostname 검증, 재시도 시 토큰 교체. 전화번호 pattern과 서버 형식/길이 검증 | 구현 완료, 운영 Turnstile 설정 필요 |
| #30 테스트 요약 노출 | 알려진 slug와 테스트 문구가 모두 일치한 DB 초안·발행본의 요약 2행만 백업 후 교정 | DB 교정 완료, 검색 색인·캐시 갱신 승인 대기 |
| #31 로그인 문구·soft 404 | 버튼을 “관리자 로그인 화면 열기”로 변경. 일반 브라우저도 metadata를 먼저 완료하여 없는 글은 HTTP 404 | 로컬 HTTP 404 확인 |
| #32 상담 접수 거짓 성공 | 수신 webhook 미설정/실패 시 성공 표시 중단, 개인정보 로그 출력 제거 | 구현·회귀 테스트 완료 |

## 검증

- 웹 테스트 81개와 CMS 데이터/권한 수리 테스트 5개 통과.
- 최종 `npm run build` 성공, TypeScript 검사 포함.
- 로컬 프로덕션 HTTP: 없는 인사이트 404, `/legal/privacy` 및 `/legal/terms` 200.
- 공통 헤더 존재, `X-Powered-By` 없음.
- Playwright: `/people?field=tax`에서 세무자문 탭 선택, `/contact?field=succession`에서 가업승계 선택.
- 브라우저에서 연락처 `abc`는 `validity.valid === false`. HTML pattern의 Unicode sets(v) 모드까지 테스트.
- 모바일 390px 화면의 문서 너비 390px으로 가로 넘침 없음.
- CAPTCHA 키가 없으면 폼은 준비 중 안내와 제출 비활성화를 표시. 수신 경로가 없거나 실패해도 접수 성공을 표시하지 않음.
- 운영 사이트에 대한 Python HTTP 확인은 Cloudflare error 1010(403)으로 차단됨. 운영 배포 후 브라우저로 다시 확인 필요.

## 적용 조건 및 제한

코드 변경은 로컬 main에 커밋했다. 이번 QA 수정 커밋은 아직 원격 푸시하지 않았다.
이 프로젝트는 main 푸시가 Portainer 재배포를 유발하므로, 환경 변수와 아래 대기 항목을 함께 확인해야 한다.

### 데모 권한

실제 DB의 계정은 공개 데모 1개뿐이고 Super Admin이다. 유일한 계정을 낮추면 관리자 접근이 사라지므로
별도 비공개 Super Admin 계정을 먼저 생성·활성화해야 한다. 이후:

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
검색 색인에는 이전 문구가 남아 있음을 읽기 전용으로 확인했다.
기존 OpenSearch의 해당 문서 재색인 및 insights 캐시 갱신은 자동 승인 검토가 외부 전송에 대한 명시적 승인 부족으로 거부하여 미수행했다.

### 법적 고지와 CSP

법적 페이지는 현재 `companyInfo`의 데모 법인명·연락처를 참조한다. 실제 서비스 개시 전 개인정보처리자 정보,
수탁자·보유 기간 등 운영 정책을 확정해 문안을 업데이트해야 한다.
CSP는 Next.js의 캐시된 HTML과 인라인 부팅 스크립트를 위해 script-src에 unsafe-inline을 허용한다.
XSS 차단은 별도의 HTML 정화로 수행하며 CSP가 모든 인라인 스크립트를 차단한다고 주장하지 않는다.
`htmlLimitedBots: /.*/`는 모든 브라우저에서 metadata를 기다리므로 metadata 스트리밍의 초기 응답 이점과 교환한다.
