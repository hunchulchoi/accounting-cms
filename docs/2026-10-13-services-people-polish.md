# 공개 페이지 여백·업무 영역·구성원 소개 개선

Plane 이슈: 20 (`6bd859fa-e9ae-4d4e-b37b-6d876e1eedcf`).

## 진단과 적용

Supanova redesign engine을 적용하고 사용자 요청에 따라 스킬의 큰 여백 권장값보다 컴팩트한 간격을 우선했다. 기존 Next.js 구조와 Horizon Trust 색상·Pretendard·44px 터치 영역을 유지했다.

- 메인 주요 섹션 상하 여백을 모바일 64px → 40px, 넓은 화면 96px → 56px로 축소했다. 히어로 이미지 비율도 정리했다.
- 업무 영역과 구성원 페이지 상하 여백은 64/80px → 40/48px로 줄였다. 업무 상세 섹션 간격은 48px → 32px로 줄였다.
- 업무 목록의 빈 카드를 번호·제목·주요 제공 서비스가 나란히 배치되는 행으로 개선했다. 데모 상담실 이미지와 명확한 서비스 링크를 추가했다.
- 구성원 디렉터리는 사진·이름·직함·소속·전문 분야를 구분한다. 모바일 2열, 데스크톱 4열로 표시한다.
- CMS 사진을 우선 사용하고 사진이 없거나 로딩이 실패하면 로컬 데모 사진으로 대체한다. 데모 사진은 가상 인물임을 표시한다.
- 상세 소개에도 사진을 넣고 네이티브 dialog를 사용한다. Escape 닫기, 배경 스크롤 제한, 키보드 포커스 복귀를 처리한다.
- 데모 데이터 직함을 CMS의 역할 값에 맞춰 한국어로 표시한다.

## 생성 이미지와 프롬프트

내장 image_gen 도구로 가상의 한국인 전문가 4명을 생성했다. 같은 회색 배경과 네이비·차콜 정장 톤을 유지했다. 원본을 보존하고 640×853 WebP로 최적화했다. 각 파일은 약 26–30KB이다.

### 이미지 1

최종 파일: `web/public/images/member-1-v2.webp`

Use case: photorealistic-natural. Asset type: individual professional portrait for a fictional Korean accounting firm demo website. Subject: A fictional Korean male accounting partner in his early 50s, short neatly styled black hair with subtle gray, thin dark glasses, navy suit, white shirt, subdued tie, confident approachable expression. Style: consistent high quality editorial studio business portrait, natural facial proportions and skin texture, soft diffuse daylight, pale cool gray seamless background, no props, no people other than the subject. Composition: one person only, vertical 3:4, head and shoulders to lower torso, facing camera, subject centered, small breathing room above head, all hair visible, clean navy and neutral palette. No text, logo, watermark or lettering. This person is fictional.

### 이미지 2

최종 파일: `web/public/images/member-2-v2.webp`

Use case: photorealistic-natural. Asset type: individual professional portrait for a fictional Korean accounting firm demo website. Subject: A fictional Korean female tax partner in her mid 40s, shoulder-length neat dark hair, tailored navy blazer over a cream blouse, composed approachable expression. Style: consistent high quality editorial studio business portrait, natural facial proportions and skin texture, soft diffuse daylight, pale cool gray seamless background, no props, no people other than the subject. Composition: one person only, vertical 3:4, head and shoulders to lower torso, facing camera, subject centered, small breathing room above head, all hair visible, clean navy and neutral palette. No text, logo, watermark or lettering. This person is fictional.

### 이미지 3

최종 파일: `web/public/images/member-3-v2.webp`

Use case: photorealistic-natural. Asset type: individual professional portrait for a fictional Korean accounting firm demo website. Subject: A fictional Korean male financial advisor in his late 30s, neatly styled short black hair, charcoal suit and white open-collar shirt, calm slight smile. Style: consistent high quality editorial studio business portrait, natural facial proportions and skin texture, soft diffuse daylight, pale cool gray seamless background, no props, no people other than the subject. Composition: one person only, vertical 3:4, head and shoulders to lower torso, facing camera, subject centered, small breathing room above head, all hair visible, clean navy and neutral palette. No text, logo, watermark or lettering. This person is fictional.

### 이미지 4

최종 파일: `web/public/images/member-4-v2.webp`

Use case: photorealistic-natural. Asset type: individual professional portrait for a fictional Korean accounting firm demo website. Subject: A fictional Korean female certified public accountant in her early 30s, straight shoulder-length dark hair, charcoal tailored blazer and white blouse, attentive confident expression. Style: consistent high quality editorial studio business portrait, natural facial proportions and skin texture, soft diffuse daylight, pale cool gray seamless background, no props, no people other than the subject. Composition: one person only, vertical 3:4, head and shoulders to lower torso, facing camera, subject centered, small breathing room above head, all hair visible, clean navy and neutral palette. No text, logo, watermark or lettering. This person is fictional.

## 검증

- 구현 전 여백·업무 레이아웃·인물 사진 대체 처리 테스트의 실패를 확인했다.
- 웹 테스트 61개 통과, ESLint 통과, Webpack 프로덕션 빌드와 TypeScript 검사 통과.
- 로컬 Chrome에서 1440px/390px 업무·구성원 페이지에서 가로 넘침·이미지 누락이 없었고 분야 필터·상세 소개·Escape 닫기·포커스 복귀 검증이 모두 통과했다. 미리보기 스타일은 실제 Tailwind 컴파일 결과를 사용한다.

