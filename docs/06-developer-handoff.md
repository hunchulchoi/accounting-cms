# 개발자 인수인계 문서

## 1. 시스템 구성

```
┌─────────────┐   fetch(REST, 'use cache' + cacheTag)   ┌──────────────────┐
│ web/        │ ─────────────────────────────────────── │ cms/             │
│ Next.js 16  │                                         │ Strapi 5.57      │
│ App Router  │ ◄── webhook entry.* → /api/revalidate ─ │ (admin :1337)    │
└──────┬──────┘                                         └───────┬──────────┘
       │                                                        │
       │ next/image proxy                                       ├─ postgres_default ─ accounting_cms (shared PG)
       ▼                                                        └─ minio_default ─── accounting-cms bucket (S3)
 accounting.devfor.link (Cloudflare Tunnel → Traefik → Sablier)
```

- **web/**: Next.js 16.4 + React 18 + TS + Tailwind v4. `cacheComponents` +
  `partialPrefetching` 활성 — 모든 CMS fetch는 `'use cache'` +
  `cacheTag(insights|members|histories|popups)` + `cacheLife('minutes')`.
- **cms/**: Strapi v5.57. 스키마 `cms/src/api/{insight,member,history,popup}`.
  부트스트랩 2개: `src/bootstrap/public-permissions.ts`(Public role read
  권한 자동 부여), `revalidate-webhook.ts`(REVALIDATE_URL 설정 시 ISR
  웹훅 자동 등록).
- **배포**: Forgejo push(main) → repo webhook → Portainer 스택(id 51)
  git rebuild (`compose.deploy.yaml`) → Traefik 라우트 + Sablier 절전 +
  Cloudflare Tunnel + Let's Encrypt.
- **인프라 공유**: PostgreSQL/MinIO는 stage.devfor.link 공용 인프라 —
  docker 네트워크 별칭 `postgres`, `minio` 사용.

## 2. 환경 변수

| 변수 | 위치 | 용도 |
|------|------|------|
| `DATABASE_*` | cms, root | shared PG 접속 |
| `APP_KEYS`, `*_SECRET`, `*_SALT` | cms | Strapi 시크릿 |
| `AWS_*`, `S3_ROOT_PATH` | cms | S3 클라이언트 (internal `minio:9000`) |
| `S3_PUBLIC_BASE_URL` | cms | DB에 저장되는 미디어 URL prefix |
| `NEXT_PUBLIC_STRAPI_URL` | web (build arg) | CMS API base |
| `NEXT_PUBLIC_SITE_URL` | web (build arg) | canonical/OG/sitemap base |
| `REVALIDATE_URL` / `REVALIDATE_SECRET` | cms + web | ISR 웹훅 |

스택 env는 Portainer 스택 설정에 저장 (리포 미포함 — 재배포 시 재입력 불필요).

## 3. 로컬 개발

```bash
cd cms && npm ci && npm run develop   # strapi dev :1337 (hot reload)
cd web && npm ci && npm run dev       # next dev :3000
node --test web/tests/*.test.ts       # 단위 테스트
cd cms && node --test tests/*.test.js && npx tsc
```

로컬 .env는 `cms/.env`, `web/.env.local`, 루트 `.env` (gitignore됨).

## 4. 캐시 / ISR 동작

- 정적 페이지의 CMS 데이터는 build 시점 스냅샷 + `cacheLife('minutes')` 경과 후
  백그라운드 재검증 → CMS 발행 후 최대 ~1분 반영.
- 즉시 반영: Strapi 콘텐츠 변경 → `entry.*` 웹훅 → `POST /api/revalidate`
  (`x-revalidate-secret` 헤더) → `revalidateTag(tag,'max')`.
- sitemap도 `insights` 태그로 연동되어 새 글 발행 시 자동 갱신.

## 5. 새 컬렉션/API 추가 절차 (확장 가이드)

1. `cms/src/api/<name>/` 에 content-type schema + controller/service/router
   boilerplate (`strapi generate` 또는 기존 폴더 복사).
2. `cms/src/bootstrap/public-permissions.ts` 의 `PUBLIC_ACTIONS`에
   `<name>` 추가 → 재부팅 시 Public read 자동 부여.
3. `web/src/lib/strapi.ts` 에 타입 + fetcher (`strapiGetList` 등).
4. `web/src/lib/revalidate-map.ts` 의 `MODEL_TAGS`에 매핑 → ISR 웹훅 연동.
5. `web/tests/strapi.test.ts` 등에 테스트 추가 (TDD 원칙).
6. `npm run build`(cms) → push(main) → 자동 배포.

## 6. 알려진 제약 / 운영 노트

- **soft-404**: cacheComponents+PPR 에서 존재하지 않는 동적 슬러그는
  브랜드 404 UI가 스트리밍되지만 HTTP 200. 완전한 404는 정적 라우트만.
- **Sablier 절전**: 유휴 시 컨테이너가 내려가고 첫 방문자는 wakeup 페이지를
  봅니다 (수초 후 자동 접속).
- **미디어 URL**: `S3_PUBLIC_BASE_URL`이 tailnet(`stage.devfor.link:9000`)
  경로이므로 브라우저 직접 접속은 tailnet만 가능 — 공개 사이트는
  `next/image` 프록시로 서빙됨. 리치텍스트 `<img>`는 우회 불가하니 주의.
- **업로드**: MinIO는 `PutObjectAcl` 미지원 → provider `ACL: undefined` 유지.
- **시드 데이터**: 데모용으로 인사이트 1·구성원 2·연혁 3·팝업 1건 등록됨 —
  운영 전 삭제 또는 교체.
- **관리자**: 데모 계정 `demo@firm.kr` / `Demo1234!` (한국어 UI 설정됨, super admin 권한으로 콘텐츠 읽기 및 수정 가능, 사이트 푸터에 모달 연동됨).
  운영 이전에 비밀번호 변경 또는 실제 관리자 계정으로 교체 필요. 추가
  관리자 발급은 Settings → Administration Panel.

## 7. 잔여 이슈

- Plane #3 Figma 시안 (디자이너 작업 필요 — 현재 DESIGN.md+토큰으로 대체).
- 클라이언트 공식 도메인 연결 (도메인/DNS 정보 확보 후 tunnel+traefik에
  추가하면 됨).
- OpenSearch 검색 (#16-18) — Nori 인덱스·색인 워커·검색 UI.


## 2026-10-26 런타임 보안 패치

- CMS와 웹의 빌드·실행 Node.js 이미지를 `22.23.4-alpine`으로 고정했다.
- CMS 실행 이미지에는 컴파일용 `vips-dev` 대신 `vips`, `vips-cpp` 실행 라이브러리만 설치한다. 기존 이미지에 들어 있던 불필요한 보조 Python 3.14.8 및 개발 의존성을 실행 환경에서 제외한다. 빌드 단계의 개발 라이브러리는 유지한다.
- 배포 후 Node 버전·헬스체크와 Sharp의 PNG 생성 동작을 확인한다.
