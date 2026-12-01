import Link from "next/link";
import LegalPage, { Section } from "@/components/LegalPage";
import { COUPANG_DISCLOSURE, SITE } from "@/lib/site";

export const metadata = { title: "이용약관 · 랭킹큐" };

// 초안: 공개 전에 법률 전문가 검토를 권장한다.
export default function Terms() {
  return (
    <LegalPage title="이용약관">
      <Section title="제1조 (목적)">
        <p>
          이 약관은 {SITE.company}(이하 &lsquo;회사&rsquo;)가 제공하는 {SITE.name} 서비스(이하 &lsquo;서비스&rsquo;)를
          이용하는 조건과 절차, 회사와 이용자의 권리·의무를 정합니다.
        </p>
      </Section>

      <Section title="제2조 (서비스 내용)">
        <ul>
          <li>회사의 에디터가 주제별로 후보를 골라 랭킹을 엽니다.</li>
          <li>이용자는 회원가입 없이 후보에 투표할 수 있으며, 순위는 투표 수에 따라 자동으로 정해집니다.</li>
          <li>후보 제품의 구매처로 이동하는 링크를 제공합니다.</li>
        </ul>
        <p>서비스를 이용하면 이 약관에 동의한 것으로 봅니다.</p>
      </Section>

      <Section title="제3조 (투표 규칙)">
        <ul>
          <li>한 기기에서 후보마다 1번씩 투표할 수 있으며, 투표는 취소할 수 없습니다.</li>
          <li>짧은 시간에 지나치게 많은 투표가 들어오면 일시적으로 투표가 제한될 수 있습니다.</li>
        </ul>
      </Section>

      <Section title="제4조 (금지 행위)">
        <p>이용자는 다음 행위를 해서는 안 됩니다.</p>
        <ul>
          <li>프로그램·스크립트·여러 기기나 브라우저를 이용해 투표 수를 인위적으로 늘리는 행위</li>
          <li>서비스의 보안 장치를 우회하거나 서버에 과도한 부하를 주는 행위</li>
          <li>대가를 주고받으며 투표를 요청하거나 대신 하는 행위</li>
          <li>서비스의 내용을 회사 허락 없이 복제해 상업적으로 쓰는 행위</li>
        </ul>
        <p>회사는 이런 행위로 들어온 것으로 판단되는 투표를 사전 통지 없이 무효로 하고 순위에서 뺄 수 있습니다.</p>
      </Section>

      <Section title="제5조 (순위와 정보의 성격)">
        <ul>
          <li>순위는 이용자들의 투표 결과이며, 회사가 제품의 품질·안전성·효과를 보증하는 것이 아닙니다.</li>
          <li>가격·사양 등 제품 정보는 작성 시점 기준이며 실제와 다를 수 있습니다. 구매 전에 판매처에서 확인해 주세요.</li>
          <li>제품의 구매·배송·환불은 판매처와 이용자 사이의 거래이며, 회사는 그 거래의 당사자가 아닙니다.</li>
        </ul>
      </Section>

      <Section title="제6조 (제휴 링크)">
        <p>
          {COUPANG_DISCLOSURE} 이용자가 링크를 통해 구매하더라도 이용자가 내는 가격은 달라지지 않으며, 수수료는 순위에
          영향을 주지 않습니다.
        </p>
      </Section>

      <Section title="제7조 (서비스의 변경과 중단)">
        <p>
          회사는 운영상 필요하면 랭킹을 새로 열거나 닫을 수 있고, 서비스의 전부 또는 일부를 바꾸거나 중단할 수 있습니다.
          중요한 변경은 서비스 화면에 미리 알립니다. 시스템 점검·장애 등으로 서비스가 잠시 멈출 수 있습니다.
        </p>
      </Section>

      <Section title="제8조 (권리의 귀속)">
        <p>서비스의 디자인, 랭킹 구성, 에디터가 작성한 글 등에 대한 권리는 회사에 있습니다.</p>
      </Section>

      <Section title="제9조 (책임의 제한)">
        <p>
          회사는 무료로 제공하는 서비스와 관련하여, 회사의 고의 또는 중대한 과실이 없는 한 이용자에게 생긴 손해에 대해
          책임지지 않습니다. 이용자가 링크로 이동한 외부 사이트에서 생긴 문제도 같습니다.
        </p>
      </Section>

      <Section title="제10조 (개인정보)">
        <p>
          회사는 <Link href="/privacy">개인정보처리방침</Link>에 따라 이용자의 정보를 처리합니다.
        </p>
      </Section>

      <Section title="제11조 (약관의 변경)">
        <p>회사는 관련 법령을 어기지 않는 범위에서 약관을 바꿀 수 있으며, 바꾸는 경우 시행 7일 전부터 서비스 화면에 알립니다.</p>
      </Section>

      <Section title="제12조 (분쟁 해결)">
        <p>
          서비스 이용과 관련한 문의는 <a href={`mailto:${SITE.email}`}>{SITE.email}</a>로 해주세요. 분쟁이 생기면 대한민국
          법을 따르며, 민사소송법에 따른 관할 법원에서 해결합니다.
        </p>
      </Section>
    </LegalPage>
  );
}
