# Strapi CMS 운영 가이드 (이슈 M02-4 산출물)

> 대상: 비개발자 운영팀/마케팅 담당자 + 인수인계 개발자. 스키마 상세는 이슈 5 산출물에서 다룬다.

## 1. 실행 방법

```bash
# 로컬 개발 (호스트 Node 20/22+, cms/.env 필요)
cd cms && npm install && npm run develop   # http://localhost:1337/admin

# Docker (권장 운영 형태) — 루트 .env + cms/.env의 env_file을 모두 읽음
docker compose up -d --build cms           # http://localhost:1337/admin
```

- DB: 공용 PostgreSQL `accounting_cms` (루트 `.env`의 `DATABASE_*`/`DATABASE_URL`).
- 미디어: MinIO `accounting-cms` 버킷, `cms/` 프리픽스(`S3_ROOT_PATH`). 버킷은 anonymous download 정책이라 업로드 URL이 그대로 공개 서빙됨.
- 이미지 URL 형태: `http://<MINIO_ENDPOINT>/accounting-cms/cms/<hash>.<ext>` — 프론트엔드에서 그대로 사용 가능.

## 2. 최초 관리자 & 운영팀 RBAC

1. 최초 1회 `/admin` 접속 → **슈퍼 관리자(Super Admin)** 등록 화면 표시 (자동). 최초 계정은 인프라 담당자가 생성.
2. 이후 운영팀 계정은 관리자 화면 **Settings → Administration Panel → Users → Invite new user**로 초대.
3. Strapi Community 기본 역할 3종 (별도 설치 없이 내장):

| 역할 | 권한 | 용도 |
| :--- | :--- | :--- |
| Super Admin | 전체 (설정·스키마·사용자 관리) | 개발/인수인계 담당자만 |
| Editor | 모든 콘텐츠의 생성·수정·발행, 설정 접근 불가 | 마케팅/콘텐츠 운영팀 |
| Author | 본인이 만든 콘텐츠만 생성·수정 | 외부 필진/파트 작성자 (필요 시) |

- 원칙: 운영팀에는 **Editor** 이하만 부여. Super Admin은 최소 인원(1~2명)으로 제한.
- API 접근 권한(공개 읽기 등)은 이슈 6에서 Content-Type 생성 후 `Settings → Users & Permissions → Roles → Public`에서 설정 — 이 문서에서 후속 언급.

## 3. 검증된 상태 (2026-10-12)

- Strapi v5.57.0, `npm run build` + `strapi start` 정상 부팅 확인.
- 공용 Postgres `accounting_cms` 접속 및 내부 마이그레이션 완료.
- S3 업로드 provider(`@strapi/provider-upload-aws-s3`)로 테스트 파일 업로드 → MinIO `accounting-cms/cms/` 적재 + 공개 URL 200 응답 확인 (테스트 파일·테스트 관리자는 정리됨).
- `docker compose build`는 인프라 측에서 실행 — 로컬에선 `npm run develop` 사용.

## 4. 운영 주의사항

- `.env`/`cms/.env`는 git 미추적 (시크릿). 신규 환경은 `.env.example` 복사 후 채움.
- 업로드 제한: `config/plugins.ts`의 `allowedMediaTypes`(이미지/영상/오디오/PDF/Office/텍스트), SVG·실행파일 차단.
- CSP: `config/middlewares.ts`에서 `img-src`/`media-src`에 `AWS_ENDPOINT` 허용 — 엔드포인트 변경 시 함께 갱신.
