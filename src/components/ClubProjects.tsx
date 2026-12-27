import React from 'react';

export const fitness = '원휘트니스에서 외주를 받아 자비스 부원들이 팀을 꾸려 회원 관리 웹 앱을 개발했습니다.';

const groups = [
  { title: '부원 프로젝트', items: [
    ['일정·출석 관리 웹 앱', '동아리 일정을 등록하고 출석을 확인하는 웹 앱입니다. 부원들이 화면 설계부터 API 연동과 테스트까지 함께했습니다.'],
    ['이음', '집중 시간과 휴식 시간을 나눠 공부할 수 있는 포모도로 학습 앱입니다.'],
    ['소모임 운영 웹 앱', '참가 신청부터 타이머 사용과 포인트 정산까지 한곳에서 처리합니다.'],
  ] },
  { title: '외주 개발', items: [
    ['원휘트니스', fitness],
    ['애드킥', '광고주와 대행사를 연결하는 AI 매칭 기능과 PC·모바일 화면을 구현했습니다.'],
    ['D-CAD', '산업부품 도면을 검색하고 부품을 3D로 확인하는 화면을 개발했습니다.'],
    ['전주형 밀크런', '회원사가 운송을 요청하면 협회가 검토하고 보완을 요청할 수 있도록 만들었습니다.'],
    ['삼화덕트몰', '덕트를 3D로 배치하고 자재비를 비교하는 시제품을 만들었습니다.'],
    ['LPPL', '연세대학교 금융공학연구실의 의뢰로 LPPL 프로그램을 제작했습니다.'],
  ] },
];

export default function ClubProjects() {
  return (
    <div className="bg-gray-900 text-white py-14">
      <div className="max-w-5xl mx-auto px-6 space-y-14" style={{ wordBreak: 'keep-all' }}>
        <h1 className="text-4xl font-bold">자비스 프로젝트</h1>
        {groups.map(({ title, items }) => (
          <section key={title}>
            <h2 className="text-xl text-blue-300 font-bold mb-4">{title}</h2>
            <dl className="border-t border-gray-500 divide-y divide-gray-700">
              {items.map(([name, description]) => (
                <div key={name} className="grid md:grid-cols-3 gap-2 md:gap-6 py-5">
                  <dt className="font-semibold text-lg">{name}</dt>
                  <dd className="md:col-span-2 text-gray-300 leading-relaxed">{description}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
