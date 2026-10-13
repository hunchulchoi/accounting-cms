import type { Core } from '@strapi/strapi';

type Field = { label: string; description?: string; mainField?: string };
type Layout = {
  mainField: string;
  sortBy: string;
  sortOrder: 'ASC' | 'DESC';
  list: string[];
  rows: { name: string; size: number }[][];
  fields: Record<string, Field>;
};
const row = (...names: string[]) => names.map(name => ({ name, size: 12 / names.length }));

export const ADMIN_LAYOUTS: Record<string, Layout> = {
  'api::insight.insight': {
    mainField: 'title', sortBy: 'updatedAt', sortOrder: 'DESC',
    list: ['title', 'category', 'author', 'updatedAt'],
    rows: [row('title'), row('category', 'author'), row('excerpt'), row('thumbnail'), row('content'), row('slug')],
    fields: {
      title: { label: '제목' },
      category: { label: '업무 분야', description: 'audit: 회계감사 · tax: 세무자문 · fas: 재무자문 · venture: 스타트업 · notice: 공지' },
      author: { label: '작성자', mainField: 'name', description: '구성원 목록에서 작성자를 선택하세요.' },
      excerpt: { label: '요약', description: '목록과 검색 결과에 표시할 소개를 1~2문장으로 작성하세요.' },
      thumbnail: { label: '대표 이미지', description: '가로 16:9 이미지를 권장합니다.' },
      content: { label: '본문', description: '소제목과 이미지로 읽기 쉽게 구성하세요. 저장 후 발행해야 사이트에 표시됩니다.' },
      slug: { label: '주소 경로', description: '영문·숫자·하이픈을 사용하세요. 발행 후 변경하면 기존 링크가 바뀝니다.' },
    },
  },
  'api::member.member': {
    mainField: 'name', sortBy: 'sortOrder', sortOrder: 'ASC',
    list: ['name', 'role', 'department', 'sortOrder'],
    rows: [row('name', 'nameEn'), row('role', 'department'), row('photo', 'email'), row('bio'), row('specialties'), row('sortOrder'), row('insights')],
    fields: {
      name: { label: '이름' }, nameEn: { label: '영문 이름' },
      role: { label: '직함', description: 'representative: 대표 · partner: 파트너 · accountant: 회계사 · consultant: 자문위원' },
      department: { label: '소속 부서' }, photo: { label: '프로필 사진', description: '세로 3:4 프로필 사진을 권장합니다.' },
      email: { label: '이메일' }, bio: { label: '소개 및 주요 경력' },
      specialties: { label: '전문 분야', description: '분야와 사이트에 표시할 명칭을 입력하세요.' },
      sortOrder: { label: '노출 순서', description: '작은 숫자부터 먼저 표시됩니다.' },
      insights: { label: '작성한 인사이트', mainField: 'title' },
    },
  },
  'api::history.history': {
    mainField: 'description', sortBy: 'year', sortOrder: 'DESC',
    list: ['year', 'month', 'description', 'isMajor'],
    rows: [row('year', 'month'), row('description'), row('isMajor', 'sortOrder')],
    fields: {
      year: { label: '연도' }, month: { label: '월', description: '1~12, 연도만 표시하려면 비워두세요.' },
      description: { label: '연혁 내용' }, isMajor: { label: '주요 성과', description: '중요한 성과를 강조 표시합니다.' },
      sortOrder: { label: '노출 순서', description: '같은 시기의 항목은 작은 숫자부터 먼저 표시됩니다.' },
    },
  },
  'api::popup.popup': {
    mainField: 'title', sortBy: 'startAt', sortOrder: 'DESC',
    list: ['title', 'displayType', 'isActive', 'startAt', 'endAt'],
    rows: [row('title'), row('displayType', 'isActive'), row('startAt', 'endAt'), row('image'), row('linkUrl')],
    fields: {
      title: { label: '공지 제목' }, image: { label: '공지 이미지' },
      linkUrl: { label: '이동 링크', description: '예: /insights 또는 https://로 시작하는 외부 주소' },
      startAt: { label: '게시 시작일', description: '노출을 시작할 날짜와 시간을 선택하세요.' },
      endAt: { label: '게시 종료일', description: '시작일보다 나중으로 설정하세요. 종료 후 자동으로 숨겨집니다.' },
      isActive: { label: '노출 활성화', description: '활성화·게시 기간·발행 상태를 모두 만족해야 표시됩니다.' },
      displayType: { label: '표시 방식', description: 'banner: 상단 띠배너 · modal: 중앙 팝업' },
    },
  },
  'member.expertise': {
    mainField: 'label', sortBy: 'label', sortOrder: 'ASC', list: ['label', 'domain'],
    rows: [row('domain', 'label')],
    fields: {
      domain: { label: '업무 분야', description: 'audit: 회계감사 · tax: 세무자문 · fas: 재무자문 · venture: 스타트업 · general: 일반' },
      label: { label: '표시 명칭', description: '예: 법인세 자문, 기업 가치평가' },
    },
  },
};

/** Version each seed so subsequent operator changes survive restarts. */
export async function ensureAdminLayouts(strapi: Core.Strapi) {
  const store = strapi.store({ type: 'plugin', name: 'operator-layouts' });
  for (const [uid, layout] of Object.entries(ADMIN_LAYOUTS)) {
    if (await store.get({ key: uid }) === 1) continue;
    const component = !uid.startsWith('api::');
    const model = component ? strapi.components[uid as keyof typeof strapi.components] : strapi.contentTypes[uid as keyof typeof strapi.contentTypes];
    if (!model) continue;
    const service = strapi.plugin('content-manager').service(component ? 'components' : 'content-types');
    const current = await service.findConfiguration(model);
    const metadatas = { ...current.metadatas };
    for (const [name, field] of Object.entries(layout.fields)) {
      metadatas[name] = {
        ...metadatas[name],
        edit: { ...metadatas[name]?.edit, ...field },
        list: { ...metadatas[name]?.list, label: field.label },
      };
    }
    metadatas.updatedAt = { ...metadatas.updatedAt, list: { ...metadatas.updatedAt?.list, label: '최종 수정일' } };
    await service.updateConfiguration(model, {
      ...current,
      settings: { ...current.settings, mainField: layout.mainField, defaultSortBy: layout.sortBy, defaultSortOrder: layout.sortOrder, pageSize: 10 },
      metadatas,
      layouts: { ...current.layouts, list: layout.list, edit: layout.rows },
    });
    await store.set({ key: uid, value: 1 });
  }
}

export default ensureAdminLayouts;
