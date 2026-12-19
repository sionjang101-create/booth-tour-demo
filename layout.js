// 화면 20개: [이름, 버튼 자리 설명, 화면 조각들]. B는 본문 문의 버튼
const im = (f, h, y = '50%') => `<img class="im" src="img/${f}.jpg" alt="" style="height:calc(${h}*var(--u));object-position:50% ${y}">`;
const T = t => `<strong>${t}</strong>`, B = t => `<b class="bt">${t}</b>`, X = (n = 3) => `<div class="tx">${'<i></i>'.repeat(n)}</div>`;
const R = (a, c = '') => `<div class="rw ${c}">${a.map(r => { const [x, y = ''] = r.split('|'); return `<span>${x}<em>${y}</em></span>`; }).join('')}</div>`, S = a => R(a.map((x, i) => x + '|' + (i + 1)), 'sp');
const M = `<svg class="mp" viewBox="0 0 390 230" preserveAspectRatio="xMidYMid slice"><rect width="390" height="230" fill="#ece5da"/><path d="M-10 160L400 96M90-10l48 250M262-10l26 250M-10 56l410-30" stroke="#fffdfa" stroke-width="15"/><path d="M-10 214l410-58M186-10l34 250" stroke="#fffdfa" stroke-width="6"/><path d="M20 92l58-9 8 46-58 9z" fill="#dcd9c4"/><path d="M204 62c13 0 22 9 22 21 0 15-22 35-22 35s-22-20-22-35c0-12 9-21 22-21z" fill="#5b1d27"/><circle cx="204" cy="83" r="7" fill="#fff"/></svg>`;
const C = {
  '브랜드': [
    ['첫 화면', '상황 세 가지 중 하나를 누르면 바로 시작', im('hero', 222, '70%') + T('빈 상가에\n노래를 채우다') + `<div class="rw act"><span>점포가 있어요<em>→</em></span><span>자리를 찾고 있어요<em>→</em></span><span>하던 가게를 바꾸려고요<em>→</em></span></div>`],
    ['브랜드 소개', '소개를 다 읽은 자리', im('room', 270) + T('한 곡만 부르러 와도') + X(4) + B('어떤 브랜드인지 상담')],
    ['운영 방식', '무인 운영 설명 바로 아래', T('무인으로\n운영하는 방법') + R(['결제|키오스크', '출입|자동 출입문', '안전|CCTV', '청소와 점검|사람이 직접']) + B('내 시간에 맞춰 상담') + X(3)],
    ['본사 안내', '오시는 길 바로 아래', T('본사 오시는 길') + M + X(2) + B('방문 상담 예약')]],
  '창업 안내': [
    ['창업 절차', '다섯 단계를 다 본 자리', T('문 여는 날까지\n다섯 단계') + S(['상황 상담', '자리 확인', '설계와 견적', '공사와 등록', '문 열기']) + B('내 일정으로 상담')],
    ['창업 비용', '비용 표 바로 아래', T('견적은\n항목부터 봅니다') + R(['가맹 비용', '방음과 인테리어', '노래 기기', '무인 운영', '간판']) + B('항목별 견적 상담') + X(2)],
    ['상황별 안내', '내 상황을 고른 바로 아래', T('상황이 다르면\n먼저 볼 것도 다릅니다') + `<div class="tb"><b>점포 있음</b><span>찾는 중</span><span>업종 변경</span></div>` + R(['층수와 전용면적', '건물 용도', '천장 높이와 전기']) + B('내 점포로 상담하기') + X(2)],
    ['지원 내용', '지원 항목 바로 아래', T('본사가\n함께하는 일') + R(['자리 확인|현장', '배치도와 견적서|설계', '방음 공사와 등록|시공', '기기 점검과 교육|개점']) + B('받을 지원 상담') + X(2)],
    ['자주 묻는 질문', '답을 못 찾은 분이 닿는 자리', T('자주 묻는 것') + R(['점포가 없어도 되나요?|+', '꼭 계약해야 하나요?|+', '직장과 함께 되나요?|+', '공사는 얼마나 걸리나요?|+', '등록은 누가 하나요?|+']) + B('직접 물어보기')]],
  '인테리어': [
    ['콘셉트 목록', '사진을 다 둘러본 자리', T('공간을\n고르는 일') + `<div class="gr"><img src="img/room.jpg" alt=""><img src="img/hero.jpg" alt=""><img src="img/mics.jpg" alt=""><img src="img/plan.jpg" alt=""></div>` + B('내 점포 배치 상담')],
    ['콘셉트 상세', '마감재 견본 바로 아래', im('room', 276) + T('월넛과 벨벳') + `<div class="sw"><i style="background:#6b4630"></i><i style="background:#5b1d27"></i><i style="background:#b9aa95"></i><i style="background:#8f8072"></i></div>` + B('이 분위기로 상담')],
    ['방과 기기', '기기 설명 바로 아래', im('mics', 190) + T('손이 닿는 것부터') + R(['마이크', '반주기와 화면', '스피커']) + B('기기 구성 상담')],
    ['시공 과정', '공사 순서 바로 아래', im('change', 200) + T('공사 순서') + S(['철거와 확인', '방음과 전기', '마감과 기기']) + B('공사 범위 상담')]],
  '매장': [
    ['매장 찾기', '지도와 목록 바로 아래', T('가까운 매장') + M + R(['매장 이름|지역', '매장 이름|지역']) + B('우리 동네 창업 상담')],
    ['매장 상세', '매장 정보 바로 아래', im('room', 196) + T('매장 이름') + R(['주소', '여는 시간', '방 개수']) + B('이 매장처럼 열기')],
    ['새로 연 매장', '목록을 다 본 자리', T('새로 연 매장') + im('hero', 106) + R(['매장 이름|지역']) + im('room', 106) + R(['매장 이름|지역']) + B('내 지역 상담')]],
  '소식': [
    ['공지 목록', '글이 먼저, 아래 고정 버튼만', T('소식') + R(['공지 제목|날짜', '공지 제목|날짜', '공지 제목|날짜', '공지 제목|날짜', '공지 제목|날짜', '공지 제목|날짜', '공지 제목|날짜'])],
    ['글 상세', '글을 다 읽은 자리', T('공지 제목이\n들어갑니다') + X(4) + im('mics', 190) + X(3) + B('창업 상담')]],
  '창업 상담': [
    ['창업 문의', '문의 창을 화면 가득 펼침', T('어디로\n연락드릴까요?') + `<div class="ch act"><span class="s">점포 있음</span><span>찾는 중</span><span>업종 변경</span></div><div class="ch act"><span class="s">서울</span><span>경기</span><span>인천</span><span>그 밖</span><span>미정</span></div><div class="fd act"><span>성함</span><span>휴대폰 번호</span></div>` + B('상담 신청하기')],
    ['개인정보 안내', '글이 먼저, 아래 고정 버튼만', T('개인정보 안내') + X(5) + X(4) + X(5) + X(4) + X(5)]]
};
const use = i => `<svg aria-hidden="true"><use href="#${i}"/></svg>`;
document.getElementById('c').innerHTML = Object.entries(C).map(([k, v]) => `<section class="wrap grp"><h2>${k}<small>화면 ${v.length}개</small></h2><ul>${v.map(([a, w, h]) => `<li><div class="ph" aria-hidden="true"><div><div class="hd">${use('logo')}<i></i></div><div class="bd">${h}</div><div class="fx"><i>${use('ph')}</i><b class="bt">창업 상담 시작</b></div></div></div><h3>${a}</h3><p>${w}</p></li>`).join('')}</ul></section>`).join('');
const only = document.querySelector('.only');
only.addEventListener('click', () => only.setAttribute('aria-pressed', document.body.classList.toggle('show')));
