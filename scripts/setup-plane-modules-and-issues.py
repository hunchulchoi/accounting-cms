#!/usr/bin/env python3
"""
Plane Modules and Issues Setup Script for Wishket 159010 (Accounting CMS).
Populates Modules and Issues in Plane project f61e6094-fed2-4a60-bf87-8c87155ca568.
"""

import json
import subprocess
import sys

PROJECT_ID = "f61e6094-fed2-4a60-bf87-8c87155ca568"

# 1. Labels definition
LABELS = [
    {"name": "Planning", "color": "#0F766E", "description": "기획, 요구사항 정의, IA"},
    {"name": "Design", "color": "#D97706", "description": "UI/UX, 피그마 디자인, 스타일가이드"},
    {"name": "Frontend", "color": "#2563EB", "description": "Next.js, 화면 개발, 반응형 퍼블리싱"},
    {"name": "CMS/Backend", "color": "#7C3AED", "description": "Strapi Headless CMS, 스키마, REST API"},
    {"name": "Search/Nori", "color": "#0EA5E9", "description": "OpenSearch + Nori 한글 형태소 분석기 기반 통합 검색"},
    {"name": "DevOps", "color": "#059669", "description": "배포 인프라, Vercel, VPS, 도메인, SSL"},
    {"name": "QA/Handoff", "color": "#DC2626", "description": "검수, 크로스 브라우징, 매뉴얼, 인수인계"},
]

# 2. Modules definition
MODULES = [
    {
        "id": "e1100001-0001-4000-8000-000000000001",
        "name": "M01 · 기획 & UI/UX 디자인 (와이어프레임 & 피그마)",
        "description": "클라이언트 레퍼런스 분석, 메뉴 구조(IA) 확정, 반응형 디자인 시스템 및 Figma 원본 시안 제작",
        "status": "in-progress",
        "sort_order": 1000,
        "lead_order": 1,
    },
    {
        "id": "e1100001-0002-4000-8000-000000000002",
        "name": "M02 · Headless CMS 구축 & 데이터 모델링 (Strapi)",
        "description": "Strapi 자체 호스팅 인스턴스 구성, 4대 핵심 컬렉션(인사이트, 구성원, 연혁, 팝업) 스키마 및 권한 세팅",
        "status": "planned",
        "sort_order": 2000,
        "lead_order": 2,
    },
    {
        "id": "e1100001-0003-4000-8000-000000000003",
        "name": "M03 · Next.js 프론트엔드 & 반응형 웹 퍼블리싱",
        "description": "Next.js App Router 기반 메인/서브 5대 페이지 구현, Tailwind 반응형 레이아웃 및 디자인 토큰 적용",
        "status": "planned",
        "sort_order": 3000,
        "lead_order": 3,
    },
    {
        "id": "e1100001-0004-4000-8000-000000000004",
        "name": "M04 · CMS 실시간 연동, On-demand ISR & 검색엔진 최적화(SEO)",
        "description": "Next.js - Strapi API 연동, Webhook 기반 무지연 캐시 갱신(ISR), OpenGraph 및 메타태그 자동화",
        "status": "planned",
        "sort_order": 4000,
        "lead_order": 4,
    },
    {
        "id": "e1100001-0006-4000-8000-000000000006",
        "name": "M05 · OpenSearch + Nori 한글 형태소 통합 검색 엔진",
        "description": "OpenSearch nori_tokenizer 기반 복합명사 분해 및 조사 제거, 회계·세무 전문 용어 사전, 자동완성(Suggest) 및 검색어 하이라이트 구현",
        "status": "planned",
        "sort_order": 5000,
        "lead_order": 5,
    },
    {
        "id": "e1100001-0005-4000-8000-000000000005",
        "name": "M06 · 실서버 배포, 안정화 검수 & 사내 인수인계 문서화",
        "description": "Vercel + Docker VPS 배포 환경 세팅, 도메인/SSL 연결, 크로스 브라우징 검수, 관리자 매뉴얼 및 소스코드 인계",
        "status": "planned",
        "sort_order": 6000,
        "lead_order": 6,
    },
]

# 3. Issues definition mapped to modules
ISSUES = [
    # M01 Issues
    {
        "module_id": "e1100001-0001-4000-8000-000000000001",
        "name": "레퍼런스 사이트 분석 및 정보구조(IA)·메뉴 트리 확정",
        "priority": "high",
        "label": "Planning",
        "desc": """<h3>과업 내용</h3>
<p>• 클라이언트 제공 레퍼런스 사이트 및 텍스트 자료 심층 분석</p>
<p>• 5대 핵심 메뉴(메인, 법인 소개, 업무 영역, 구성원 소개, 인사이트) 및 상담 문의 동선 IA 확정</p>
<p>• 사내 기획자 및 의사결정자와 메뉴 트리 최종 검토 승인</p>""",
    },
    {
        "module_id": "e1100001-0001-4000-8000-000000000001",
        "name": "신규 브랜드 아이덴티티 수립 & 디자인 시스템 토큰 정의",
        "priority": "high",
        "label": "Design",
        "desc": """<h3>과업 내용</h3>
<p>• 회계·세무법인의 신뢰도와 전문성을 전달하는 딥 네이비(#0A192F) 및 포인트 컬러 팔레트 수립</p>
<p>• 국문 가독성 최적화 폰트(Pretendard) 기반 타이포그래피 계층 구조 수립</p>
<p>• 버튼, 뱃지, 입력폼, 카드 컴포넌트 디자인 토큰 정의</p>""",
    },
    {
        "module_id": "e1100001-0001-4000-8000-000000000001",
        "name": "PC/모바일 반응형 UI/UX 디자인 시안 제작 (Figma)",
        "priority": "urgent",
        "label": "Design",
        "desc": """<h3>과업 내용</h3>
<p>• 메인 페이지 히어로 섹션, 핵심 서비스 요약, 파트너 소개 그리드 시안</p>
<p>• 서브 4개 페이지(법인소개/연혁, 업무영역, 구성원 상세, 인사이트 블로그) 반응형 시안</p>
<p>• 클라이언트 피드백 수렴 및 최종 디자인 원본(Figma) 승인</p>""",
    },

    # M02 Issues
    {
        "module_id": "e1100001-0002-4000-8000-000000000002",
        "name": "Strapi Headless CMS 자체 호스팅 환경 구축 (Docker)",
        "priority": "high",
        "label": "CMS/Backend",
        "desc": """<h3>과업 내용</h3>
<p>• Docker 기반 Strapi v4/v5 인스턴스 및 PostgreSQL 데이터베이스 구성</p>
<p>• 미디어 라이브러리(S3 호환 오브젝트 스토리지 연동) 설정</p>
<p>• 비개발자 운영팀 및 마케팅 담당자용 관리자 계정/역할(RBAC) 세팅</p>""",
    },
    {
        "module_id": "e1100001-0002-4000-8000-000000000002",
        "name": "4대 핵심 컬렉션 스키마 모델링 (인사이트, 구성원, 연혁, 팝업)",
        "priority": "urgent",
        "label": "CMS/Backend",
        "desc": """<h3>과업 내용</h3>
<p>• <b>인사이트(Insights)</b>: 제목, 슬러그, 카테고리 태그, 리치텍스트 본문, 썸네일, 작성자, 발행일자</p>
<p>• <b>구성원(People)</b>: 성명, 영문명, 직함, 전문분야, 프로필 사진, 상세 이력, 노출 순서</p>
<p>• <b>연혁(History)</b>: 연도, 월, 성과 내역, 주요 마일스톤 강조 여부</p>
<p>• <b>팝업/공지(Popups)</b>: 제목, 배너 이미지, 링크, 시작/종료 일시, 활성 토글</p>""",
    },
    {
        "module_id": "e1100001-0002-4000-8000-000000000002",
        "name": "REST API 엔드포인트 보안 및 퍼블릭 읽기 권한 구성",
        "priority": "medium",
        "label": "CMS/Backend",
        "desc": """<h3>과업 내용</h3>
<p>• 프론트엔드 연동용 공개 API 토큰 및 정적 읽기 엔드포인트 권한 부여</p>
<p>• API 응답 데이터 규격 정리 및 샘플 더미 데이터 주입 테스트</p>""",
    },

    # M03 Issues
    {
        "module_id": "e1100001-0003-4000-8000-000000000003",
        "name": "Next.js App Router 프로젝트 초기화 및 레이아웃/네비게이션 구현",
        "priority": "high",
        "label": "Frontend",
        "desc": """<h3>과업 내용</h3>
<p>• Next.js App Router + TypeScript + Tailwind CSS 프로젝트 구성</p>
<p>• 글로벌 GNB 네비게이션, 모바일 햄버거 드로어 메뉴, 푸터 컴포넌트 퍼블리싱</p>
<p>• 공통 테마 및 다크/라이트 대비 규격 준수</p>""",
    },
    {
        "module_id": "e1100001-0003-4000-8000-000000000003",
        "name": "메인 페이지(Landing) 반응형 섹션 퍼블리싱",
        "priority": "urgent",
        "label": "Frontend",
        "desc": """<h3>과업 내용</h3>
<p>• 비주얼 히어로 섹션 (슬로건 및 빠른 상담 CTA)</p>
<p>• 핵심 서비스 4~6개 인터랙티브 카드 그리드</p>
<p>• 전문 파트너 맨파워 요약 및 최신 인사이트 프리뷰 위젯</p>
<p>• 모바일 환경 터치 인터랙션 최적화</p>""",
    },
    {
        "module_id": "e1100001-0003-4000-8000-000000000003",
        "name": "서브 페이지(법인소개, 업무영역, 구성원, 문의) 퍼블리싱",
        "priority": "high",
        "label": "Frontend",
        "desc": """<h3>과업 내용</h3>
<p>• 법인소개 & 연혁 타임라인 UI 구현</p>
<p>• 업무영역 상세 설명 및 분야별 서비스 안내</p>
<p>• 구성원 소개 카드 그리드 및 상세 모달/팝업</p>
<p>• 간편 온라인 상담 신청 폼 퍼블리싱</p>""",
    },

    # M04 Issues
    {
        "module_id": "e1100001-0004-4000-8000-000000000004",
        "name": "Next.js - Strapi API 연동 및 데이터 패칭 파이프라인 구축",
        "priority": "urgent",
        "label": "Frontend",
        "desc": """<h3>과업 내용</h3>
<p>• Strapi REST API 클라이언트 모듈 및 TypeScript 인터페이스 정의</p>
<p>• 인사이트 게시글 목록/상세, 구성원 목록, 연혁 동적 렌더링 연동</p>
<p>• 메인 팝업 배너 노출 조건 및 로컬스토리지('오늘 하루 보지 않기') 구현</p>""",
    },
    {
        "module_id": "e1100001-0004-4000-8000-000000000004",
        "name": "On-Demand ISR Webhook 연동 (무지연 콘텐츠 갱신)",
        "priority": "high",
        "label": "Frontend",
        "desc": """<h3>과업 내용</h3>
<p>• Strapi 콘텐츠 발행/수정 시 Next.js Revalidate API를 호출하는 웹훅 구성</p>
<p>• 관리자가 글을 저장하는 즉시 0.1초 내 실서비스에 반영되는 무지연 ISR 검증</p>
<p>• 캐시 무효화 실패 시 Fallback 처리</p>""",
    },
    {
        "module_id": "e1100001-0004-4000-8000-000000000004",
        "name": "검색엔진 최적화(SEO) 및 OpenGraph 메타태그 자동화",
        "priority": "high",
        "label": "Frontend",
        "desc": """<h3>과업 내용</h3>
<p>• 메타 타이틀, 디스크립션, 카노니컬 URL 표준화</p>
<p>• 인사이트 게시글별 동적 OpenGraph 메타 이미지/태그 생성</p>
<p>• sitemap.xml 및 robots.txt 자동 생성 파이프라인 구성</p>""",
    },

    # M05 Issues (OpenSearch + Nori)
    {
        "module_id": "e1100001-0006-4000-8000-000000000006",
        "name": "OpenSearch 인덱스 템플릿 및 Nori 한글 형태소 분석기(nori_tokenizer) 설정",
        "priority": "high",
        "label": "Search/Nori",
        "desc": """<h3>과업 내용</h3>
<p>• <b>Nori Tokenizer (mixed 모드)</b>: 복합명사 분해(예: '법인세무조사' → '법인', '세무', '조사') 및 조사·어미 불용어 필터링 적용</p>
<p>• 회계·세무 도메인 사용자 정의 사전(User Dictionary) 및 동의어(Synonym) 필터 구성</p>
<p>• 인사이트, 업무영역, 구성원 통합 검색 인덱스 매핑 정의 (제목, 본문, 전문분야, 태그)</p>""",
    },
    {
        "module_id": "e1100001-0006-4000-8000-000000000006",
        "name": "Strapi CMS - OpenSearch 실시간 색인 동기화 파이프라인 (Worker)",
        "priority": "urgent",
        "label": "Search/Nori",
        "desc": """<h3>과업 내용</h3>
<p>• Strapi 라이프사이클 훅(afterCreate, afterUpdate, afterDelete) 기반 OpenSearch 색인 동기화 파이프라인 구축</p>
<p>• 임의의 비공개/임시저장 콘텐츠는 색인에서 제외하고 즉시 삭제 처리</p>
<p>• 기존 게시물 일괄 재색인(Batch Re-index) CLI 스크립트 제공</p>""",
    },
    {
        "module_id": "e1100001-0006-4000-8000-000000000006",
        "name": "Next.js 헤더 통합 검색창, 자동완성(Suggest) & 검색어 하이라이트 UI",
        "priority": "high",
        "label": "Search/Nori",
        "desc": """<h3>과업 내용</h3>
<p>• 헤더 통합 검색 모달(Command Bar 스타일, 단축키 <code>Cmd+K</code> / <code>Ctrl+K</code> 지원)</p>
<p>• 초성/음소 기반 빠른 실시간 자동완성 추천(최대 5~8건 프리뷰)</p>
<p>• 통합 검색 결과 페이지: 탭별(전체, 칼럼, 업무영역, 구성원) 필터 및 안전한 검색 키워드 하이라이팅(&lt;mark&gt;) 지원</p>""",
    },

    # M06 Issues (Deployment & Handoff)
    {
        "module_id": "e1100001-0005-4000-8000-000000000005",
        "name": "클라우드 인프라(Vercel + VPS) 배포 및 도메인/SSL 세팅",
        "priority": "urgent",
        "label": "DevOps",
        "desc": """<h3>과업 내용</h3>
<p>• Next.js 프론트엔드 Vercel/Cloudflare 배포 파이프라인 설정</p>
<p>• Strapi 백엔드 및 PostgreSQL 운영 서버(AWS Lightsail / VPS) Docker 배포</p>
<p>• 클라이언트 보유 공식 도메인 연결 및 SSL 인증서 자동 갱신 적용</p>""",
    },
    {
        "module_id": "e1100001-0005-4000-8000-000000000005",
        "name": "크로스 브라우징, 모바일 반응형 및 웹 성능 최종 검수",
        "priority": "high",
        "label": "QA/Handoff",
        "desc": """<h3>과업 내용</h3>
<p>• 데스크탑(Chrome, Safari, Edge) 및 모바일(iOS Safari, Android Chrome) 검수</p>
<p>• Lighthouse 성능 점수, 웹 표준(Core Web Vitals) 및 접근성 점검</p>
<p>• 팝업 노출, 폼 전송, 에러 페이지(404, 500) 방어 처리 검증</p>""",
    },
    {
        "module_id": "e1100001-0005-4000-8000-000000000005",
        "name": "소스코드 일체 인도, 비개발자 매뉴얼 & 사내 개발자 인수인계",
        "priority": "urgent",
        "label": "QA/Handoff",
        "desc": """<h3>과업 내용</h3>
<p>• 소스코드 전체 GitHub 저장소 소유권 완전 이전</p>
<p>• Figma 디자인 원본 파일 전달</p>
<p>• 비개발자 운영팀을 위한 한글 CMS 사용 설명서(가이드 문서) 제공</p>
<p>• 사내 개발자 대상 아키텍처 구조 설명 및 2차 API 확장 가이드 미팅 진행</p>""",
    },
]

def main():
    payload = {
        "project_id": PROJECT_ID,
        "labels": LABELS,
        "modules": MODULES,
        "issues": ISSUES,
    }

    import_script = f'''
import json
import uuid
from django.utils import timezone
from plane.db.models import (
    Project, Module, ModuleIssue, Issue, IssueLabel,
    IssueSequence, State, Label, User
)

data = {repr(payload)}
project_id = data['project_id']
project = Project.objects.get(id=project_id)
workspace = project.workspace
user = project.created_by or User.objects.first()

# 1. Ensure Labels
label_map = {{}}
for ldata in data.get('labels', []):
    lbl, _ = Label.objects.update_or_create(
        workspace=workspace,
        project=project,
        name=ldata['name'],
        defaults={{
            'color': ldata['color'],
            'description': ldata.get('description', ''),
            'created_by': user,
            'updated_by': user,
        }}
    )
    label_map[ldata['name']] = lbl
print(f"[Labels] {{len(label_map)}} labels ready.")

# 2. Ensure Modules
module_map = {{}}
for mdata in data.get('modules', []):
    mod_id = mdata['id']
    mod, created = Module.objects.update_or_create(
        id=mod_id,
        defaults={{
            'workspace': workspace,
            'project': project,
            'name': mdata['name'],
            'description': mdata.get('description', ''),
            'status': mdata.get('status', 'planned'),
            'sort_order': mdata.get('sort_order', 1000),
            'lead': user,
            'created_by': user,
            'updated_by': user,
        }}
    )
    module_map[mod_id] = mod
    status_str = "Created" if created else "Updated"
    print(f"[Module {{status_str}}] {{mod.name}}")

# 3. Create Issues and map to Modules
last_seq = Issue.objects.filter(project=project).order_by('-sequence_id').values_list('sequence_id', flat=True).first() or 0
current_seq = last_seq

todo_state = State.objects.filter(project=project, group='unstarted').first() or State.objects.filter(project=project).first()

issue_count = 0
for idx, idata in enumerate(data.get('issues', [])):
    existing_issue = Issue.objects.filter(project=project, name=idata['name']).first()
    if existing_issue:
        iss = existing_issue
        iss.priority = idata.get('priority', 'medium')
        iss.description_html = idata.get('desc', '')
        iss.save()
        print(f"[Issue Exists] [{{iss.sequence_id}}] {{iss.name}}")
    else:
        current_seq += 1
        iss_id = uuid.uuid4()
        iss = Issue.objects.create(
            id=iss_id,
            workspace=workspace,
            project=project,
            name=idata['name'],
            description_html=idata.get('desc', ''),
            priority=idata.get('priority', 'medium'),
            state=todo_state,
            sequence_id=current_seq,
            sort_order=float(current_seq * 10000),
            created_by=user,
            updated_by=user,
        )
        IssueSequence.objects.create(
            workspace=workspace,
            project=project,
            issue=iss,
            sequence=current_seq,
            created_by=user,
            updated_by=user,
        )
        print(f"[Issue Created] [{{iss.sequence_id}}] {{iss.name}}")
    
    # Map to Module
    mod_id = idata.get('module_id')
    if mod_id and mod_id in module_map:
        ModuleIssue.objects.get_or_create(
            workspace=workspace,
            project=project,
            module=module_map[mod_id],
            issue=iss,
            defaults={{'created_by': user, 'updated_by': user}}
        )

    # Attach Label
    lbl_name = idata.get('label')
    if lbl_name and lbl_name in label_map:
        IssueLabel.objects.get_or_create(
            workspace=workspace,
            project=project,
            issue=iss,
            label=label_map[lbl_name],
            defaults={{'created_by': user, 'updated_by': user}}
        )
    issue_count += 1

print(f"\\nPlane Setup Complete! Total {{len(module_map)}} Modules, {{issue_count}} Issues processed.")
'''

    p = subprocess.Popen(
        ["ssh", "dev.dgst.me", "docker exec -i api python manage.py shell"],
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
    )
    stdout, stderr = p.communicate(input=import_script)
    if p.returncode != 0:
        print(f"Error executing setup: {stderr}")
        sys.exit(p.returncode)
    print(stdout)

if __name__ == "__main__":
    main()
