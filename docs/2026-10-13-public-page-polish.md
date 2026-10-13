# 공개 메인 페이지 디자인 정돈

요청: Supanova redesign engine을 적용해 공개 페이지의 시각적 완성도를 높이고 데모 이미지를 추가한다. 기존 Next.js 페이지, 섹션 순서, CMS 연동과 DESIGN.md의 Horizon Trust 토큰을 유지한다.

## 진단과 변경

- 큰 네이비 히어로와 장문의 제목 때문에 이미지와 문구의 위계가 약했다. 밝은 캔버스, 두 줄 제목, 선명한 상담 버튼과 비대칭 사진 구성을 적용했다.
- 업무 카드에 내용과 시각적 맥락이 부족했다. 4+2 / 2+4 그리드를 유지하면서 업무 번호, 실제 서비스 링크, 분야 태그와 두 개의 사진 패널을 넣었다.
- CMS 썸네일이 없는 인사이트는 빈 이미지 아이콘으로 보였다. 로컬 데모 사진을 대체 썸네일로 표시하고 데모 이미지임을 명시한다.
- 히어로에 데모 사이트 표시, 생성 사진에 가상 공간 표기를 추가했다. 기존 가상 전문가 사진과 메인 통계 애니메이션은 유지한다.
- 한국어 제목의 균형 있는 줄바꿈, 부드러운 스크롤, 모션 감소 설정을 적용했다. 새 이미지 호버 효과도 모션 감소 설정을 따른다.

## 생성 이미지

도구: built-in `image_gen` (imagegen skill).

최종 파일: `web/public/images/advisory-office-v2.webp` (1440×960, 139,436 bytes). 기존 이미지를 덮어쓰지 않고 WebP로 최적화했다.

최종 프롬프트:

> Use case: photorealistic-natural. Asset type: wide editorial website photograph for a fictional Korean accounting and tax advisory firm demo. Scene: an architecturally refined Seoul office meeting room with a long oak table, understated navy fabric chairs, glass partitions, brushed metal and warm pale stone; large windows frame a distant city skyline. Subject: empty calm meeting room, an open neutral financial report and neat notebook on table, no readable text or logos. Composition: cinematic wide landscape 3:2, strong architectural perspective, natural daylight, fine authentic material texture, luxury business editorial photography, muted navy and warm neutral palette, no people, no watermark. Return the generated image and local saved file path so it can be included in the website.

## 검증

- 변경 전에 히어로·데모 이미지·업무 카드·대체 썸네일·타이포 테스트가 실패하는 것을 확인했다.
- 웹 테스트 56개 통과, ESLint 통과.
- `next build --webpack` 컴파일, TypeScript 검사, 20개 정적 페이지 생성 통과.
- 기본 Turbopack 빌드는 실행 환경의 로컬 포트 생성 제한으로 실패했다. 빌드 설정은 변경하지 않았다.
- 실제 빌드 HTML과 Tailwind 컴파일 결과를 로컬 Chrome으로 렌더링했다. 1440px 데스크톱, 390px 모바일에서 이미지 누락과 가로 넘침이 없었다. 이 검증은 정적 레이아웃 확인이며 CMS 로그인 기능 검증은 포함하지 않는다.

CMS 데모 계정 및 서버 로그인 작업은 이번 디자인 변경 범위에 포함하지 않는다.
