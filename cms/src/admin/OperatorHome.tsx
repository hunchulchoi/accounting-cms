import { Link } from 'react-router-dom';
import { Page, useRBAC } from '@strapi/strapi/admin';
import { Feather, User, Clock, Bell, ArrowRight } from '@strapi/icons';
import { styled } from 'styled-components';
import operations from './operations.json';

const icons = { Feather, User, Clock, Bell };
const readPermissions = operations.map(operation => ({ action: 'plugin::content-manager.explorer.read', subject: operation.uid }));
const operationPermissions = Object.fromEntries(operations.map(operation => [operation.id, [
  { action: 'plugin::content-manager.explorer.read', subject: operation.uid },
  { action: 'plugin::content-manager.explorer.create', subject: operation.uid },
]]));

const Workspace = styled.div`
  --canvas: #F8FAFC; --surface: #FFFFFF; --ink: #0F172A; --secondary: #334155;
  --muted: #64748B; --border: #E2E8F0; --navy: #0A192F; --blue: #1D4ED8;
  background: var(--canvas); color: var(--ink); min-height: 100%; padding: 24px 20px 48px;
  font-family: 'Pretendard Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;
  font-feature-settings: 'cv05' 1, 'tnum' 1; line-height: 1.65;
  > div { max-width: 1240px; margin: 0 auto; }
  h1 { font-size: 28px; font-weight: 700; letter-spacing: -.02em; line-height: 1.3; margin: 8px 0 12px; }
  h2 { font-size: 22px; font-weight: 600; letter-spacing: -.015em; line-height: 1.35; }
  p { font-size: 14px; }
  a { text-decoration: none; }
  a:focus-visible { outline: 2px solid var(--blue); outline-offset: 3px; }
  .eyebrow { color: var(--muted); font-size: 12px; font-weight: 600; letter-spacing: .08em; }
  .lead { color: var(--secondary); font-size: 16px; }
  .grid { display: grid; grid-template-columns: 1fr; gap: 24px; margin: 32px 0; }
  article { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 24px; box-shadow: 0 1px 3px rgba(15,23,42,.04); }
  .icon { display: grid; place-items: center; width: 44px; height: 44px; color: var(--blue); background: #EFF6FF; border-radius: 10px; margin-bottom: 20px; }
  svg { width: 20px; height: 20px; }
  article p { color: var(--secondary); margin-top: 12px; }
  .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }
  .actions a { min-height: 48px; min-width: 44px; padding: 10px 16px; border-radius: 10px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; font-size: 14px; font-weight: 600; }
  .primary { color: #FFFFFF; background: var(--navy); }
  .primary:hover { background: #1E40AF; }
  .secondary { color: var(--ink); background: #F1F5F9; border: 1px solid var(--border); }
  .secondary:hover { background: #E2E8F0; }
  .guide { border: 1px solid var(--border); border-radius: 16px; background: var(--surface); padding: 24px; }
  .guide h2 { font-size: 18px; }
  .guide ol { padding-left: 20px; margin-top: 16px; color: var(--secondary); font-size: 14px; }
  .guide li + li { margin-top: 8px; }
  .note { color: var(--muted); margin-top: 16px; }
  @media (min-width: 640px) { padding: 32px; .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (min-width: 1024px) { padding: 40px; h1 { font-size: 36px; } }
`;

function OperationCard({ operation }: { operation: typeof operations[number] }) {
  const { allowedActions, isLoading, error } = useRBAC(operationPermissions[operation.id]);
  if (isLoading) return <Page.Loading />;
  if (error) return <Page.Error />;
  if (!allowedActions.canRead) return null;
  const Icon = icons[operation.icon as keyof typeof icons];
  const to = `/content-manager/collection-types/${operation.uid}`;
  return <article>
    <div className="icon" aria-hidden="true"><Icon /></div>
    <h2>{operation.label}</h2>
    <p>{operation.description}</p>
    <div className="actions">
      {allowedActions.canCreate && <Link className="primary" to={`${to}/create`}>{operation.createLabel}<ArrowRight aria-hidden="true" /></Link>}
      <Link className="secondary" to={to} aria-label={`${operation.label} 목록 보기`}>목록 보기</Link>
    </div>
  </article>;
}

export default function OperatorHome() {
  const { allowedActions, isLoading, error } = useRBAC(readPermissions);
  if (isLoading) return <Page.Loading />;
  if (error) return <Page.Error />;

  return <Workspace><div>
    <header>
      <p className="eyebrow">HORIZON TRUST · CONTENT WORKSPACE</p>
      <h1>콘텐츠 운영</h1>
      <p className="lead">오늘 관리할 콘텐츠를 선택하세요.</p>
    </header>
    {!allowedActions.canRead ? <p className="note">콘텐츠 접근 권한이 없습니다. 관리자에게 역할 설정을 요청하세요.</p> :
      <section className="grid" aria-label="콘텐츠 관리 바로가기">{operations.map(operation => <OperationCard key={operation.uid} operation={operation} />)}</section>}
    <aside className="guide" aria-labelledby="publishing-guide">
      <h2 id="publishing-guide">게시 전 확인</h2>
      <ol>
        <li>제목과 본문, 대표 이미지가 올바른지 확인하세요.</li>
        <li><strong>저장(Save)</strong>은 초안입니다. 사이트에 표시하려면 <strong>발행(Publish)</strong>하세요.</li>
        <li>팝업·공지는 게시 기간과 노출 활성화도 확인하세요.</li>
      </ol>
      <p className="note">사이트 반영에는 최대 1분이 걸릴 수 있습니다. 한국어 메뉴는 내 프로필 → Interface language → 한국어에서 설정하세요.</p>
    </aside>
  </div></Workspace>;
}
