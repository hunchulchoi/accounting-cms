import type { Metadata } from 'next';
import { LegalPage } from '@/components/ui/LegalPage';
import { companyInfo } from '@/lib/nav';

export const metadata: Metadata = { title: '개인정보처리방침', alternates: { canonical: '/legal/privacy' } };

export default function PrivacyPage() {
  return <LegalPage title="개인정보처리방침">
    <section><h2>1. 개인정보 처리 목적</h2><p>{companyInfo.name}은 상담 요청 확인, 담당 전문가 연결 및 문의 답변을 위해 이용자가 제공한 개인정보를 처리합니다.</p></section>
    <section><h2>2. 수집 항목 및 방법</h2><ul>
      <li>필수 항목: 이름, 연락처, 상담 내용, 개인정보 수집·이용 동의 여부</li>
      <li>선택 항목: 이메일, 상담 분야</li>
      <li>수집 방법: 이용자가 상담 신청 양식에 직접 입력한 정보</li>
    </ul></section>
    <section><h2>3. 보유 기간 및 파기</h2><p>상담 목적이 달성되면 개인정보를 지체 없이 파기합니다. 관계 법령에 따른 보존 의무가 있는 경우에는 해당 법령에서 정한 기간 동안 보관하고, 보존 목적 외에는 사용하지 않습니다. 전자 파일은 복구할 수 없는 방법으로 삭제합니다.</p></section>
    <section><h2>4. 제3자 제공 및 처리 위탁</h2><p>개인정보를 상담 목적 외의 제3자에게 제공하지 않습니다. 이용자의 별도 동의 또는 법령상 근거가 있는 경우에는 제공 목적, 항목 및 보유 기간을 안내합니다. 외부 수신 서비스에 상담 처리를 위탁할 경우에는 수탁자와 위탁 업무를 본 방침에 공개합니다.</p></section>
    <section><h2>5. 보안 확인 및 브라우저 저장</h2><p>자동화된 스팸 요청을 방지하기 위해 Cloudflare Turnstile을 사용합니다. 보안 확인 과정에서 Cloudflare가 브라우저 및 접속 정보를 처리할 수 있으며, 자세한 내용은 <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflare 개인정보처리방침</a>을 참조하세요. 팝업의 “오늘 하루 보지 않기” 선택은 브라우저에 저장되며 브라우저 설정에서 삭제할 수 있습니다.</p></section>
    <section><h2>6. 이용자의 권리</h2><p>이용자는 개인정보 열람, 정정, 삭제, 처리 정지 및 동의 철회를 요청할 수 있습니다. 필수 정보 수집에 동의하지 않을 수 있으나 온라인 상담 접수가 제한될 수 있습니다.</p></section>
    <section><h2>7. 개인정보 문의</h2><p>개인정보 관련 요청은 {companyInfo.name}의 대표 연락처로 접수할 수 있습니다. 이메일: <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>, 전화: <a href={`tel:${companyInfo.tel}`}>{companyInfo.tel}</a>.</p></section>
    <section><h2>8. 방침 변경</h2><p>처리 목적, 수집 항목 또는 보유 기간 등이 변경되면 본 페이지에 변경 내용과 시행일을 안내합니다.</p></section>
  </LegalPage>;
}
