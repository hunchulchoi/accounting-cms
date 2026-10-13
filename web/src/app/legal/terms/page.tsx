import type { Metadata } from 'next';
import { LegalPage } from '@/components/ui/LegalPage';
import { companyInfo } from '@/lib/nav';

export const metadata: Metadata = { title: '이용약관', alternates: { canonical: '/legal/terms' } };

export default function TermsPage() {
  return <LegalPage title="이용약관">
    <section><h2>1. 목적 및 적용 범위</h2><p>본 약관은 {companyInfo.name}이 제공하는 웹사이트의 정보 열람 및 온라인 상담 신청 서비스 이용에 적용됩니다.</p></section>
    <section><h2>2. 서비스 내용</h2><p>법인 소개, 업무 분야, 구성원 소개 및 회계·세무 관련 인사이트를 제공합니다. 상담 신청은 문의 접수 절차이며, 별도 상담 또는 용역 계약의 체결을 의미하지 않습니다.</p></section>
    <section><h2>3. 정보 이용</h2><p>게시된 자료는 일반적인 정보 제공을 위한 것입니다. 개별 사안에 적용할 때에는 해당 시점의 법령과 사실관계를 확인하고 전문가에게 상담해야 합니다. 구체적인 자문 범위와 책임은 별도 계약에서 정합니다.</p></section>
    <section><h2>4. 이용자의 의무</h2><ul>
      <li>상담 신청 시 정확한 정보를 입력하고 타인의 개인정보를 무단으로 사용하지 않아야 합니다.</li>
      <li>악성 코드 삽입, 비정상적인 자동 요청 및 시스템 접근 방해를 해서는 안 됩니다.</li>
      <li>웹사이트의 콘텐츠를 이용할 때에는 저작권 등 관련 권리를 준수해야 합니다.</li>
    </ul></section>
    <section><h2>5. 서비스 변경 및 중단</h2><p>시스템 점검이나 장애 등으로 서비스가 일시 중단될 수 있습니다. 주요 변경 사항은 웹사이트를 통해 안내합니다.</p></section>
    <section><h2>6. 개인정보 보호</h2><p>상담 신청 과정에서 수집되는 정보는 <a href="/legal/privacy">개인정보처리방침</a>에 따라 처리합니다.</p></section>
    <section><h2>7. 문의 및 분쟁 처리</h2><p>서비스 이용에 관한 문의는 <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>로 접수할 수 있습니다. 관련 분쟁은 대한민국 법령에 따라 처리합니다.</p></section>
  </LegalPage>;
}
