/* ═══════════════════════════════════════════════════════════
   PM AutoTwin Studio — i18n (한국어 / English / 日本語)
   ═══════════════════════════════════════════════════════════ */

const translations = {
  ko: {
    // NAV
    'nav.problem': 'Problem',
    'nav.precision': '정밀도',
    'nav.usability': '사용성',
    'nav.trust': '신뢰',
    'nav.evidence': '검증 기록',
    'nav.company': '포켓메모리 홈',
    'nav.demo': '무료 사용하기',
    // HERO
    'hero.badge': '피지컬 AI·디지털트윈 시뮬레이션을 위한 3D 데이터 준비',
    'hero.title': '이미 가진 설계 데이터를, 시뮬레이션용으로.',
    'hero.lead': 'CAD·BIM을 시뮬레이션에 쓸 수 있게 바꾸고, 원본과 같은지 리포트로 확인해 드립니다.',
    'hero.why': 'CAD·BIM을 시뮬레이션에 쓸 수 있게 바꾸고, 원본과 같은지 리포트로 확인해 드립니다. (OpenUSD 출력·IFC 입력 Beta)',
    'hero.video.id': 'Bm1Z9AahjfY',
    'hero.proof.video': '영상으로 보기',
    'hero.proof.tag': '공개한 검증 기록',
    'hero.proof.title': 'Revit 공조기(AHU) IFC → OpenUSD (Beta)',
    'hero.proof.k1': '정점',
    'hero.proof.v1': '128만 → 84,427',
    'hero.proof.k2': '용량',
    'hero.proof.k3': '남은 것',
    'hero.proof.v3': '전압 208V, 체적 42.59027㎥ 등 속성값이 원본과 일치',
    'hero.proof.cond': '1파일, IFC → OpenUSD 한 방향',
    'hero.proof.line': 'Revit 공조기 IFC → OpenUSD (Beta) · 정점 128만 → 84,427 · 속성값 원본과 일치 (1파일)',
    'future.tag': '앞으로',
    'future.title': '공개 자산은 많아졌습니다.<br />내 현장을 닮은 시뮬레이션은<br />내 설계 데이터에서 시작합니다.',
    'future.desc': '피지컬 AI와 디지털트윈에서 어려운 일은 시뮬레이션할 세상을 만드는 것입니다. PM AutoTwin Studio는 이미 가진 설계 데이터를 시뮬레이션에 쓸 수 있게 준비합니다. 요청하시면 무엇이 남았는지 원본과 맞춰 리포트로 보여 드립니다.',
    'future.link': '공개한 검증 기록 보기',
    'hero.cta.primary': '무료 사용하기',
    'hero.cta.ghost': '샘플 결과 보기',
    'hero.scroll': 'SCROLL TO EXPLORE',
    // STUDIO
    'studio.badge.name': 'AutoTwin Studio',
    'studio.title': '바꾸고, 확인하고, 쌓는 곳.<br /><em>\'PM 오토트윈 스튜디오\'</em>',
    'studio.om.badge': '오픈 예정',
    'studio.feature.om.tag': 'PM OMNIMETRIC · 원형 보존 리포트',
    'studio.feature.om.title': '가볍게 만들었다면,<br />원본과 같은지 리포트로 확인하세요.',
    'studio.feature.om.desc': '변환한 3D가 원본과 얼마나 같은지 숫자로 보여 주는 리포트입니다. 형상 점수와 판정, 부품 이름·계층이 남았는지, 가장 크게 달라진 곳까지 한 번에 담습니다.',
    'studio.feature.om.case': '공개 로봇 팔 SO-ARM100 STEP을 PM AutoTwin Studio로 60% 줄인 결과: 형상 점수 99.94(합격), 원본과 가장 큰 차이 0.09mm (사내 시험)',
    'studio.feature.om.link': 'PM OmniMetric 자세히 보기 →',
    "tree.title": "같은 원본도, 어떻게 줄이느냐에 따라<br />결과가 갈립니다.",
    "tree.c1.head": "원본 CAD",
    "tree.c1.sub": "조립품 > 하위 조립품 > 부품",
    "tree.c2.head": "일반 메시 파일(STL·OBJ)로 바꾸면",
    "tree.c2.badge": "× 계층이 사라집니다",
    "tree.c2.note": "STL은 부품 이름과 계층을 담지 못하고, OBJ는 부품 이름은 남지만 조립 계층(부모·자식)은 끊깁니다.",
    "tree.c3.head": "PM AutoTwin Studio로 줄이면",
    "tree.c3.badge": "✓ 이름·계층 100% 일치",
    "tree.c3.note": "같은 트리를 살린 채 부품마다 가볍게 합니다.",
    "tree.foot": "트리 이름은 이해를 돕는 예시입니다. 100%: 공개 SO-ARM100 로봇 팔 STEP 조립품(The Robot Studio, Apache-2.0), 60% 감축, PM AutoTwin Studio 웹 v0.9.4, 사내 시험 2026.11.",
    "peg.title": "모양이 틀리면,<br />시뮬레이션 결과도 틀어집니다.",
    "peg.desc": "같은 물리 시뮬레이션 설정(사내 시험)에서 PM AutoTwin 결과는 들어가고, 일반 줄이기 결과는 튕겨 나왔습니다. 구멍 둘레가 깎여 틈이 좁아졌기 때문입니다. 반복하면 차이는 성공률로 나타납니다.",
    "peg.video": "/peg_loop_ko.mp4",
    "peg.poster": "/peg_poster_ko.jpg",
    "peg.tag": "실제 물리 시뮬레이션 녹화 · 10초 반복",
    "peg.alt": "원본·PM AutoTwin·일반 줄이기 결과로 같은 축-구멍 끼우기를 한 장면. 원본과 PM AutoTwin은 들어가고 일반 줄이기는 튕겨 나옴",
    "peg.cond": "사내 시험 · R&D 제작 축-구멍 부품 · 같은 면 수(−85%) · Isaac Sim 4.5(PhysX)",
    'studio.desc': 'CAD·BIM을 시뮬레이션에 쓸 수 있게 <strong>바꾸고</strong>, 원본과 같은지 <strong>리포트로 확인</strong>하고,<br />결과를 팀의 자산으로 쌓습니다.',
    'studio.pipe.1.title': '변환',
    'studio.pipe.1.desc': '시뮬레이션용 3D · 물리 설정(Physics Setup, Beta)(화면: 물리 태그)',
    'studio.pipe.2.title': '원본 대조 리포트',
    'studio.pipe.2.desc': 'PM OmniMetric 리포트 (오픈 예정)',
    'studio.pipe.3.title': '에셋 매니저',
    'studio.pipe.3.desc': '전사적 3D 자산 관리',
    'studio.feature.gen.tag': 'AI 3D GENERATION',
    'studio.feature.gen.title': '필요한 3D 에셋,<br />AI로 생성하세요.',
    'studio.feature.gen.desc': '디지털트윈에는 고정밀 CAD 모델뿐 아니라 소화기, 표지판 같은 가벼운 에셋도 필요합니다. 그때마다 새로 디자인하면 비용이 치솟죠. 오토트윈 스튜디오의 생성 AI로 필요한 3D를 즉시 만들고, 그 자리에서 바로 최적화하세요.',
    'studio.feature.opt.tag': 'STRUCTURE-AWARE CONVERSION',
    'studio.feature.opt.title': '큰 파일도 나누지 않고<br />한 번에 엽니다.',
    'studio.feature.opt.desc': '큰 파일도 나누지 않고 한 번에 열어, 부품 이름·계층은 살려서 가볍게 바꿉니다.',
    'studio.opt.label.before': 'BEFORE (Original)',
    'studio.opt.label.after': 'AFTER (Converted)',
    'studio.opt.slider.hint': '드래그하여 비교하세요',
    'studio.feature.opt.format': 'PLY · USD · STP · STL · GLB · FBX 등 6종 포맷 임포트 및 크로스 변환 지원',
    'studio.feature.opt.metadata': '계층 구조·태그·재질 등 메타데이터를 가능한 한 유지하도록 처리합니다',
    'studio.feature.ply.tag': 'SCAN DATA GATEWAY',
    'studio.feature.ply.title': '대용량 3D 스캔 데이터(PLY)도<br />가볍게 다룹니다.',
    'studio.feature.ply.desc': '렌더링을 멈추게 하는 거대한 현실 환경(스캔) 데이터를 형상을 살피며 가볍게 줄입니다.',
    'studio.ply.gauge.label': '지능형 압축률',
    'studio.ply.badge': '3D 스캔 데이터',
    'studio.feature.mgr.tag': '3D ASSET MANAGER',
    'studio.feature.mgr.title': '"그 파일 어디 있죠?"<br />대시보드에서 바로 꺼내 쓰세요.',
    'studio.feature.mgr.desc': '기껏 가볍게 만든 3D 데이터, 담당자 외장하드에 방치하실 건가요? 오토트윈 스튜디오의 \'에셋 매니저\'는 전사적 3D 자산의 중앙 보관소입니다. 썸네일과 태그 검색으로 마케터도, 영업사원도 필요한 에셋을 빠르게 찾아 즉시 실무에 투입하세요.',
    'studio.feature.mgr.list1': 'End-to-End 자산 운영 · PM Hub 중앙 관리',
    'studio.feature.mgr.list2': '변환 이력·의견·보안 공유 링크로 팀이 같은 3D를 봅니다',
    'studio.feature.mgr.list3': '설치 없이 브라우저에서 3D 모델 즉시 확인·검토',
    'studio.tag.marketing': '#마케팅용',
    'studio.tag.mobileweb': '#모바일웹',
    'studio.tag.cad': '#CAD원본',
    'studio.tag.rendering': '#렌더링',
    // PAIN
    'pain.title': '설계 CAD는 그대로 시뮬레이션에 넣으면<br />잘 <em class="em-red">안 돌아갑니다</em>.',
    'pain.desc': '다시 만드는 데 시간이 들고, 다시 만든 3D가 원본과 같은지 확인하기 어렵습니다.',
    'pain.ring.schedule': '일정 점유율',
    'pain.ring.schedule.sub': 'OPTIMIZATION WORKLOAD SHARE',
    'pain.ring.budget': '예산 점유율',
    'pain.ring.budget.sub': 'OPTIMIZATION COST SHARE',
    'pain.solution': '오토트윈 스튜디오는 바꾸고, 원본과 같은지 리포트로 확인하는 데까지<br /><em>한 흐름</em>으로 합니다.',
    'pain.benefit.1.tag': 'TIME-TO-VALUE',
    'pain.benefit.1.title': '올리고, 줄이고, 비교까지 한 화면에서',
    'pain.benefit.1.desc': '파일을 끌어 놓고 바꾼 뒤 원본과 결과를 나란히 비교합니다.',
    'pain.benefit.2.tag': 'ONE FLOW',
    'pain.benefit.2.title': '복잡한 설정 없이 시작',
    'pain.benefit.2.desc': '처음에는 추천값 그대로 실행하고, 결과를 보며 옵션을 조정합니다.',
    'pain.benefit.3.tag': 'OPEX 절감',
    'pain.benefit.3.title': '인건비 중심 비용 혁신',
    'pain.benefit.3.desc': '서버비가 아닌 고급 인력의 시간을 절약 — 기업의 가장 큰 비용 항목 해결',
    'pain.stat1.desc': '3D 데이터 준비가<br />프로젝트 시간에 차지<sup>*1</sup>',
    'pain.stat2.desc': '개발 공정 품질 이슈의<br />원인이 3D 데이터<sup>*2</sup>',
    'pain.stats.sources': '*1 Siemens Tech-Clarity &nbsp;/&nbsp; *2 McKinsey &amp; Company',
    // PRECISION
    'precision.eyebrow': 'PM OMNIMETRIC',
    'precision.title': '겉은 같아도<br />시뮬레이션 결과는 <em>다를 수 있습니다</em>.',
    'precision.desc': '그래서 원본과 같은지 리포트로 확인합니다. 형상·부품 이름·계층을 원본과 대조합니다.',
    'precision.report.alt': 'PM OmniMetric 리포트 요약 — 형상·부품 수·정보 보존 항목별 판정',
    'precision.report.src': '/omnimetric/report_summary.jpg',
    'precision.report.caption': 'PM OmniMetric 리포트 실제 화면(요약 부분)',
    'precision.cta': '내 파일로 직접 확인해보기',
    // ZERO
    'zero.eyebrow': 'FLEXIBLE DEPLOYMENT',
    'zero.title': '우리 회사 환경에 딱 맞는<br />방식으로 <em>도입</em>하세요.',
    'zero.desc': '당장 접속해서 쓸 수 있는 빠르고 가벼운 SaaS, 외부 유출을 원천 차단하는 대기업 내부망용 온프레미스,<br />귀사의 서비스에 직접 붙여 자동화하는 전처리 API까지. 원하시는 모든 인프라를 지원합니다.',
    'zero.deploy.saas': '설치 없이 웹에서 사용',
    'zero.deploy.onprem': '사내 서버에 설치',
    'zero.deploy.api': '전처리 파이프라인 · 확장',
    // TRUST
    'trust.eyebrow': 'GLOBAL STANDARD',
    'trust.title': '글로벌 3D의 잣대,<br />오토트윈이 품질의<br /><em>기준</em>을 제안합니다.',
    'trust.desc': '어떤 3D가 진짜 \'잘 만들어진\' 데이터인지 헷갈리셨나요?<br /><br />오토트윈은 <strong>3D가 원본과 같은지 재는 방법을 국제 표준으로 제안하려 준비하고 있습니다</strong>(IEEE P3079.5/6 PAR 준비 중).<br />아직 아무도 정의하지 않은 3D 품질의 기준,<br />그 첫 제안자가 되기 위한 과정입니다.<br /><br />전 세계가 주목하는 차세대 표준 프로젝트에 귀사의 데이터를 맡기세요.',
    'trust.ieee.label': 'IEEE P3079.5/6',
    'trust.ieee.title': 'Standard Proposal in Preparation',
    'trust.ieee.sub': '표준 제안 준비 중',
    'trust.ieee.stat1.label': '3D 품질 측정 표준(안)',
    'trust.ieee.stat2.label': '3D 최적화 표준(안)',
    'trust.ieee.stat3.num': 'PAR 제출 준비 중',
    'trust.ieee.stat3.label': '표준 프로젝트 제안 준비',
    'trust.results.title': '기술은 <em>숫자</em>로 증명됩니다',
    'trust.result1.company': '현대자동차 HMGICS',
    'trust.result1.desc': '물류 디지털 트윈',
    'trust.result1.kpi1': '경량화',
    'trust.result1.kpi2': '렌더링↑',
    'trust.result2.company': 'SK에코플랜트',
    'trust.result2.desc': '배터리 하우징 초경량화',
    'trust.result2.kpi1': '경량화',
    'trust.result2.kpi2': '처리시간',
    'trust.result3.year': '2025 과학기술정보통신부',
    'trust.result3.title': '장관상 수상',
    'trust.result3.tag': "MINISTER'S AWARD FOR SCIENCE & ICT",
    'trust.results.disclaimer': '※ 본 성과는 해당 기업과의 프로젝트 수행 과정에서 포켓메모리의 기술력을 적용하고 실무적으로 검증한 사례를 바탕으로 구성되었습니다.',
    // VIDEO
    'video.title': '직접 <em>확인하세요</em>',
    'video.desc': '설계 CAD가 시뮬레이션용 3D로 바뀌고 원본과 대조되는 과정을 영상으로 확인하세요.',
    // AUTOTWIN LITE BANNER
    'autotwin.banner.title': '효율적 비용으로 빠르게 3D 최적화만 필요하다면?',
    'autotwin.banner.desc': 'SaaS 기반 경량화 전문 서비스 — 더 편하게, 더 합리적으로.',
    'autotwin.banner.cta': '오토트윈 무료로 시작하기',
    'autotwin.popup.title': 'PM AutoTwin',
    'autotwin.popup.subtitle': 'SaaS 기반 3D 최적화 서비스',
    'autotwin.popup.desc': '불필요한 기능 없이, 3D 최적화에만 집중한 경량 SaaS 서비스입니다.<br />원클릭으로 빠르게 경량화하고, 합리적인 가격으로 이용하세요.',
    'autotwin.popup.feat1': '⚡ 원클릭 자동 최적화',
    'autotwin.popup.feat2': '💰 합리적인 가격',
    'autotwin.popup.feat3': '☁️ SaaS — 설치 없이 즉시 사용',
    'autotwin.popup.cta': '무료로 시작하기',
    // CTA
    'cta.title': '이미 가진 설계 데이터로<br /><em>지금 시작해 보세요.</em>',
    'cta.desc': '무료로 써 보시고, 도입과 협업은 아래에서 문의해 주세요.',
    'cta.desc.enterprise': 'On-Premise · Enterprise 도입을 검토 중이신가요?<br />전담 컨설턴트가 귀사 환경에 맞는 최적의 구성을 제안드립니다.',
    'cta.btn.primary': '무료 사용하기',
    'cta.btn.ghost': '다시 탐색하기',
    'cta.form.label': '🚀 도입 문의',
    'cta.form.badge': 'CONTACT US',
    'cta.form.title': '비즈니스 혁신을 위한 첫걸음',
    'cta.form.subtitle': '궁금하신 프로젝트나 견적 문의를 남겨주시면 맞춤형 상세 제안서를 보내드립니다.',
    'cta.form.name.label': '이름 <span class="required">*</span>',
    'cta.form.name.placeholder': '이름',
    'cta.form.company.label': '회사 / 기관명',
    'cta.form.company.placeholder': '회사 / 기관명',
    'cta.form.email.label': '이메일 <span class="required">*</span>',
    'cta.form.email.placeholder': '이메일 주소',
    'cta.form.phone.label': '연락처 (선택)',
    'cta.form.need.label': '무엇이 필요하세요? (선택)',
    'cta.form.need.none': '고르지 않음',
    'cta.form.need.1': '설계 파일 가볍게·OpenUSD 변환 (Studio)',
    'cta.form.need.2': '로봇 CAD → 시뮬레이션 모델 (RoboOn)',
    'cta.form.need.3': '원본 대조 리포트 (OmniMetric)',
    'cta.form.need.4': '사내 설치·기업 도입 상담',
    'cta.form.need.5': '기타',
    'cta.form.phone.placeholder': '연락처',
    'cta.form.message.label': '문의 내용 <span class="required">*</span>',
    'cta.form.message.placeholder': '궁금하신 내용을 자유롭게 작성해주세요',
    'cta.form.consent': '<a href="/privacy.html" target="_blank">개인정보 수집 및 이용</a>에 동의합니다. (이름, 이메일, 연락처, 회사명, 문의내용을 상담 목적으로 수집합니다)',
    'cta.form.submit': '상담 신청하기',
    'cta.form.success': '✅ 신청이 완료되었습니다! 빠른 시일 내에 연락드리겠습니다.',
    'cta.form.error': '❌ 전송에 실패했습니다. 잠시 후 다시 시도해주세요.',
    // FOOTER
    'footer.tagline': 'Design data you can trust in simulation.',
    'footer.product': 'Product',
    'footer.product.features': '주요 기능',
    'footer.product.cases': '적용 사례',
    'footer.product.pricing': '요금제',
    'footer.product.enterprise': '엔터프라이즈',
    'footer.legal': '법적 고지',
    'footer.legal.privacy': '개인정보 처리방침',
    'footer.legal.terms': '서비스 이용약관',
    'footer.copyright': '© 2026 <a href="https://www.pocketmemory.co.kr/" target="_blank" class="footer__pm-link">POCKET MEMORY</a> Inc. All rights reserved.',
    'studio.feature.opt.footnote.gnn': '* Vertex-GNN: 사전학습 신경망이 아닌, 그래프 신경망(GNN) 방법론에서 착안해 독자 개발한 변환 엔진입니다.',
    'studio.feature.opt.footnote.ply': '*PLY 포맷 변환 기능은 연구개발 중입니다.',
    'footer.tel': 'Tel: 02-2088-1855',
    'footer.address': 'Address: 서울특별시 영등포구 문래동6가 33 에이스엔에스타워 1216호',
    'seo.title': 'PM AutoTwin Studio — 이미 가진 설계 데이터를, 시뮬레이션용으로.',
    'seo.description': 'CAD·BIM을 시뮬레이션에 쓸 수 있게 바꾸고, 원본과 같은지 리포트로 확인해 드립니다. OpenUSD 출력(Beta)·물리 설정(Physics Setup, Beta) 지원.',
    'seo.keywords': '시뮬레이션용 3D 변환, SimReady 검사, CAD 시뮬레이션, 원본 대조 리포트, 디지털트윈, OpenUSD (Beta), PM AutoTwin, 포켓메모리, 3D 최적화',
    'seo.og.title': 'PM AutoTwin Studio — 이미 가진 설계 데이터를, 시뮬레이션용으로.',
    'seo.og.description': 'CAD·BIM을 시뮬레이션에 쓸 수 있게 바꾸고, 원본과 같은지 리포트로 확인해 드립니다. OpenUSD 출력(Beta)·물리 설정(Physics Setup, Beta) 지원.',
    'studio.feature.usd.tag': 'OPENUSD PIPELINE',
    'studio.feature.usd.title': 'CAD에서 OpenUSD(Beta)까지,<br />하나의 흐름으로 연결합니다.',
    'studio.feature.usd.desc': '설계 CAD를 시뮬레이션에 쓸 수 있게 OpenUSD(Beta)로 바꾸는 과정을 하나의 흐름으로 묶었습니다.',
    'studio.feature.usd.metric.poly': 'Polygons: 831,790 → 236,654 (-72%)',
    'studio.feature.usd.metric.vert': 'Vertices: 488,669 → 150,654 (-69%)',
    'studio.feature.usd.metric.size': 'File Size: 5.84 MB → 2.44 MB (-58%)',
    'studio.feature.usd.metric.time': 'Time: 6.4초',
    'studio.feature.usd.list1': 'STEP · FBX · OBJ · GLB를 OpenUSD(Beta)로 출력',
    'studio.feature.usd.list2': '서브어셈블리와 파트 이름을 가능한 한 유지하도록 처리',
    'studio.feature.usd.footnote': '*USD 출력은 현재 Beta 기능이며, 단일 어셈블리 테스트 기준 결과입니다. 모델: "Gearmotor for hobby motor 3V" by Ezekiel Hirshhorn (GrabCAD)',
    'studio.usd.badge': 'OpenUSD (Beta)',
  },

  en: {
    // NAV
    'nav.problem': 'Problem',
    'nav.precision': 'Precision',
    'nav.usability': 'Usability',
    'nav.trust': 'Trust',
    'nav.evidence': 'Verification',
    'nav.company': 'Pocket Memory Home',
    'nav.demo': 'Try Free',
    // HERO
    'hero.badge': '3D data prep for physical AI and digital twin simulation',
    'hero.title': 'Your real CAD, prepped for simulation.',
    'hero.lead': 'We turn CAD and BIM into data you can use in simulation, and check with a report whether it matches the original.',
    'hero.why': 'We turn CAD and BIM into 3D you can use in simulation, and show in a report that it still matches the original. (OpenUSD output and IFC input are Beta)',
    'hero.video.id': '8GhZvnR1Xgw',
    'hero.proof.video': 'Watch the video',
    'hero.proof.tag': 'Published test record',
    'hero.proof.title': 'Revit air handling unit (AHU), IFC → OpenUSD (Beta)',
    'hero.proof.k1': 'Vertices',
    'hero.proof.v1': '1.28M → 84,427',
    'hero.proof.k2': 'File size',
    'hero.proof.k3': 'What stayed',
    'hero.proof.v3': 'Property values such as voltage 208 V and volume 42.59027 m³ match the original',
    'hero.proof.cond': 'One file, one direction (IFC → OpenUSD)',
    'hero.proof.line': 'Revit AHU IFC → OpenUSD (Beta) · vertices 1.28M → 84,427 · property values match the original (one file)',
    'future.tag': 'What comes next',
    'future.title': 'There are far more public assets now.<br />A simulation that looks like your site<br />starts with your own design data.',
    'future.desc': 'In physical AI and digital twins, the hard part is building the world to simulate. PM AutoTwin Studio prepares the design data you already have for simulation. On request, we check against the source what stayed and report it.',
    'future.link': 'See our published test records',
    'hero.cta.primary': 'Start Free',
    'hero.cta.ghost': 'See a sample result',
    'hero.scroll': 'SCROLL TO EXPLORE',
    // STUDIO
    'studio.badge.name': 'AutoTwin Studio',
    'studio.title': 'Convert, verify, and keep.<br /><em>\'PM AutoTwin Studio\'</em>',
    'studio.om.badge': 'Coming soon',
    'studio.feature.om.tag': 'PM OMNIMETRIC · SHAPE FIDELITY REPORT',
    'studio.feature.om.title': 'Made it lighter?<br />Check it against the original, with a report.',
    'studio.feature.om.desc': 'A report that shows, in numbers, how close your converted 3D is to the original: a shape score and verdict, whether part names and hierarchy survived, and where the shape changed most.',
    'studio.feature.om.case': 'One public robot-arm STEP (SO-ARM100) reduced 60% with PM AutoTwin Studio: shape score 99.94 (Pass), largest deviation 0.09 mm (internal test)',
    'studio.feature.om.link': 'Learn more about PM OmniMetric →',
    "tree.title": "Same original, different results,<br />depending on how you reduce it.",
    "tree.c1.head": "Original CAD",
    "tree.c1.sub": "Assembly > Sub-assembly > Part",
    "tree.c2.head": "Converted to a plain mesh file (STL·OBJ)",
    "tree.c2.badge": "× The hierarchy is lost",
    "tree.c2.note": "STL carries no part names or hierarchy; OBJ keeps part names but loses the assembly hierarchy (parent–child).",
    "tree.c3.head": "Reduced with PM AutoTwin Studio",
    "tree.c3.badge": "✓ Names and hierarchy 100% match",
    "tree.c3.note": "Each part gets lighter while the same tree is kept.",
    "tree.foot": "Tree names are illustrative. 100%: public SO-ARM100 robot arm STEP assembly (The Robot Studio, Apache-2.0), 60% reduction, PM AutoTwin Studio web v0.9.4, in-house test 2026.11.",
    "peg.title": "Wrong shape,<br />wrong simulation result.",
    "peg.desc": "In the same physics-simulation setup (in-house test), the PM AutoTwin result went in and the generic reduction popped out. The hole edge was shaved off, so the clearance got tighter. Across repeated runs the difference shows up in success rate.",
    "peg.video": "/peg_loop_en.mp4",
    "peg.poster": "/peg_poster_en.jpg",
    "peg.tag": "Recorded physics simulation · 10-second loop",
    "peg.alt": "The same peg-in-hole insertion with the original, the PM AutoTwin result and a generic reduction. The original and PM AutoTwin go in; the generic reduction pops out",
    "peg.cond": "In-house test · R&D-made peg-and-hole part · same face count (-85%) · Isaac Sim 4.5 (PhysX)",
    'studio.desc': 'We <strong>convert</strong> CAD and BIM for simulation, <strong>verify with a report</strong> that it matches the original,<br />and keep the results as your team\'s assets.',
    'studio.pipe.1.title': 'Convert',
    'studio.pipe.1.desc': 'Simulation-ready 3D · Physics Setup (Beta)',
    'studio.pipe.2.title': 'Original-match report',
    'studio.pipe.2.desc': 'PM OmniMetric report (coming soon)',
    'studio.pipe.3.title': 'Asset Manager',
    'studio.pipe.3.desc': 'Enterprise 3D asset mgmt',
    'studio.feature.gen.tag': 'AI 3D GENERATION',
    'studio.feature.gen.title': 'Generate the 3D assets<br />you need with AI.',
    'studio.feature.gen.desc': 'Digital twins require not just high-precision CAD models, but also lightweight assets like fire extinguishers and signs. Redesigning every time drives up costs. With AutoTwin Studio\'s generative AI, create 3D assets on-demand and optimize them on the spot.',
    'studio.feature.opt.tag': 'STRUCTURE-AWARE CONVERSION',
    'studio.feature.opt.title': 'Open large files in one go,<br />without splitting them.',
    'studio.feature.opt.desc': 'Open large files in one go, without splitting, and make them lighter while keeping part names and hierarchy.',
    'studio.opt.label.before': 'BEFORE (Original)',
    'studio.opt.label.after': 'AFTER (Converted)',
    'studio.opt.slider.hint': 'Drag to compare',
    'studio.feature.opt.format': '6-format I/O: PLY · USD · STP · STL · GLB · FBX import & cross-conversion',
    'studio.feature.opt.metadata': 'Hierarchy, tags, materials and other metadata are kept where possible',
    'studio.feature.ply.tag': 'SCAN DATA GATEWAY',
    'studio.feature.ply.title': 'Work with large 3D scan data<br />(PLY) more lightly.',
    'studio.feature.ply.desc': 'Reduce huge real-world scan data that stalls rendering, while keeping an eye on its shape.',
    'studio.ply.gauge.label': 'INTELLIGENT COMPRESSION',
    'studio.ply.badge': '3D scan data',
    'studio.feature.mgr.tag': '3D ASSET MANAGER',
    'studio.feature.mgr.title': '"Where\'s that file?"<br />Grab it from the dashboard instantly.',
    'studio.feature.mgr.desc': 'Don\'t let optimized 3D data collect dust on someone\'s hard drive. AutoTwin Studio\'s Asset Manager is a centralized repository for enterprise 3D assets. With thumbnail and tag search, marketers and sales reps can find the asset they need in 1 second.',
    'studio.feature.mgr.list1': 'End-to-End asset operations · PM Hub centralized management',
    'studio.feature.mgr.list2': 'Conversion history, comments and secure share links keep the team on the same 3D',
    'studio.feature.mgr.list3': 'Instant 3D model preview & review in browser — no install required',
    'studio.tag.marketing': '#Marketing',
    'studio.tag.mobileweb': '#MobileWeb',
    'studio.tag.cad': '#CAD-Source',
    'studio.tag.rendering': '#Rendering',
    // PAIN
    'pain.title': 'Design CAD rarely <em class="em-red">runs well</em><br />when dropped straight into simulation.',
    'pain.desc': 'Rebuilding takes time, and it is hard to confirm the rebuilt 3D still matches the original.',
    'pain.ring.schedule': 'Schedule Share',
    'pain.ring.schedule.sub': 'OPTIMIZATION WORKLOAD SHARE',
    'pain.ring.budget': 'Budget Share',
    'pain.ring.budget.sub': 'OPTIMIZATION COST SHARE',
    'pain.solution': 'PM AutoTwin Studio converts and verifies against the original<br />in <em>one flow</em>.',
    'pain.benefit.1.tag': 'TIME-TO-VALUE',
    'pain.benefit.1.title': 'Upload, reduce and compare on one screen',
    'pain.benefit.1.desc': 'Drop in a file, convert it, and compare the result side by side with the original.',
    'pain.benefit.2.tag': 'ONE FLOW',
    'pain.benefit.2.title': 'Start without complex settings',
    'pain.benefit.2.desc': 'Run with the recommended values first, then adjust options as you review the result.',
    'pain.benefit.3.tag': 'OPEX SAVINGS',
    'pain.benefit.3.title': 'Labor-cost-driven savings',
    'pain.benefit.3.desc': 'Save expensive human hours, not just server costs — solving enterprise\'s largest expense',
    'pain.stat1.desc': '3D data prep work<br />dominates project time<sup>*1</sup>',
    'pain.stat2.desc': '3D data issues cause<br />development quality risks<sup>*2</sup>',
    'pain.stats.sources': '*1 Siemens Tech-Clarity &nbsp;/&nbsp; *2 McKinsey &amp; Company',
    // PRECISION
    'precision.eyebrow': 'PM OMNIMETRIC',
    'precision.title': 'Same look,<br /><em>different</em> simulation results.',
    'precision.desc': 'That is why we check against the original in a report: shape, part names and hierarchy.',
    'precision.report.alt': 'PM OmniMetric report summary — verdicts for shape, part count and information retention',
    'precision.report.src': '/omnimetric/report_summary.jpg',
    'precision.report.caption': 'Actual PM OmniMetric report screen (summary)',
    'precision.cta': 'Verify directly with my file',
    // ZERO
    'zero.eyebrow': 'FLEXIBLE DEPLOYMENT',
    'zero.title': 'Deploy it <em>your way</em>,<br />to fit your environment.',
    'zero.desc': 'Fast & light SaaS for instant access, air-gapped on-premise for enterprise security,<br />or preprocessing API to plug into your pipeline. We support every infrastructure.',
    'zero.deploy.saas': 'Use on the web, no install',
    'zero.deploy.onprem': 'Install on your own server',
    'zero.deploy.api': 'Pipeline integration · Scalable',
    // TRUST
    'trust.eyebrow': 'GLOBAL STANDARD',
    'trust.title': 'The global 3D benchmark.<br />AutoTwin proposes the<br /><em>standard</em> for quality.',
    'trust.desc': 'Confused about what makes \'good\' 3D data?<br /><br />AutoTwin is <strong>preparing to propose a way to measure whether 3D matches the original as an international standard</strong> (IEEE P3079.5/6 PAR in preparation).<br />We aim to be the first to define the standard that no one has yet defined.<br /><br />Entrust your data to the next-generation standard project the world is watching.',
    'trust.ieee.label': 'IEEE P3079.5/6',
    'trust.ieee.title': 'Standard Proposal in Preparation',
    'trust.ieee.sub': 'Preparing to Propose Standard',
    'trust.ieee.stat1.label': '3D Quality Standard (Draft)',
    'trust.ieee.stat2.label': '3D Optimization Standard (Draft)',
    'trust.ieee.stat3.num': 'PAR Submission in Prep',
    'trust.ieee.stat3.label': 'Standard Proposal in Preparation',
    'trust.results.title': 'Technology proven by <em>numbers</em>',
    'trust.result1.company': 'Hyundai Motor HMGICS',
    'trust.result1.desc': 'Logistics digital twin',
    'trust.result1.kpi1': 'Reduction',
    'trust.result1.kpi2': 'Rendering↑',
    'trust.result2.company': 'SK ecoplant',
    'trust.result2.desc': 'Battery housing ultra-optimization',
    'trust.result2.kpi1': 'Reduction',
    'trust.result2.kpi2': 'Processing',
    'trust.result3.year': '2025 Ministry of Science & ICT',
    'trust.result3.title': "Minister's Award",
    'trust.result3.tag': "MINISTER'S AWARD FOR SCIENCE & ICT",
    'trust.results.disclaimer': '※ These results are based on cases where Pocket Memory\'s technology was applied and practically validated during project execution with the respective companies.',
    // VIDEO
    'video.title': 'See it <em>for yourself</em>',
    'video.desc': 'Watch design CAD become simulation-ready 3D and get checked against the original.',
    // AUTOTWIN LITE BANNER
    'autotwin.banner.title': 'Need fast, affordable 3D optimization only?',
    'autotwin.banner.desc': 'SaaS-based lightweight optimization service — Simpler and smarter.',
    'autotwin.banner.cta': 'Start AutoTwin Free',
    'autotwin.popup.title': 'PM AutoTwin',
    'autotwin.popup.subtitle': 'SaaS-based 3D Optimization Service',
    'autotwin.popup.desc': 'A lightweight SaaS service focused purely on 3D optimization.<br />One-click quick optimization at a reasonable price.',
    'autotwin.popup.feat1': '⚡ One-click Auto Optimization',
    'autotwin.popup.feat2': '💰 Affordable Pricing',
    'autotwin.popup.feat3': '☁️ SaaS — No Install, Instant Use',
    'autotwin.popup.cta': 'Get Started Free',
    // CTA
    'cta.title': 'Start with the design data<br /><em>you already have.</em>',
    'cta.desc': 'Try it for free. For adoption or partnership, contact us below.',
    'cta.desc.enterprise': 'Considering On-Premise or Enterprise deployment?<br />Our dedicated consultants will propose the optimal configuration for your environment.',
    'cta.btn.primary': 'Start Free',
    'cta.btn.ghost': 'Explore Again',
    'cta.form.label': '🚀 Contact Us',
    'cta.form.badge': 'CONTACT US',
    'cta.form.title': 'The First Step to Innovation',
    'cta.form.subtitle': 'Share your project details and we\'ll send you a customized proposal.',
    'cta.form.name.label': 'Name <span class="required">*</span>',
    'cta.form.name.placeholder': 'Full Name',
    'cta.form.company.label': 'Company / Organization',
    'cta.form.company.placeholder': 'Company Name',
    'cta.form.email.label': 'Email <span class="required">*</span>',
    'cta.form.email.placeholder': 'Email Address',
    'cta.form.phone.label': 'Phone (optional)',
    'cta.form.need.label': 'What do you need? (optional)',
    'cta.form.need.none': 'Not selected',
    'cta.form.need.1': 'Lighter design files · OpenUSD conversion (Studio)',
    'cta.form.need.2': 'Robot CAD → simulation model (RoboOn)',
    'cta.form.need.3': 'Comparison report against the original (OmniMetric)',
    'cta.form.need.4': 'On-premise · enterprise adoption',
    'cta.form.need.5': 'Other',
    'cta.form.phone.placeholder': 'Phone Number',
    'cta.form.message.label': 'Message <span class="required">*</span>',
    'cta.form.message.placeholder': 'Tell us about your project or inquiry',
    'cta.form.consent': 'I agree to the <a href="/privacy.html" target="_blank">collection and use of personal information</a>. (Name, email, phone, company, and message are collected for consultation purposes)',
    'cta.form.submit': 'Submit Inquiry',
    'cta.form.success': '✅ Your request has been submitted! We\'ll contact you shortly.',
    'cta.form.error': '❌ Submission failed. Please try again later.',
    // FOOTER
    'footer.tagline': 'Design data you can trust in simulation.',
    'footer.product': 'Product',
    'footer.product.features': 'Key Features',
    'footer.product.cases': 'Use Cases',
    'footer.product.pricing': 'Pricing',
    'footer.product.enterprise': 'Enterprise',
    'footer.legal': 'Legal',
    'footer.legal.privacy': 'Privacy Policy',
    'footer.legal.terms': 'Terms of Service',
    'footer.copyright': '© 2026 <a href="https://www.pocketmemory.co.kr/" target="_blank" class="footer__pm-link">POCKET MEMORY</a> Inc. All rights reserved.',
    'studio.feature.opt.footnote.gnn': '* Vertex-GNN: A conversion engine developed in-house, inspired by Graph Neural Network (GNN) methodology rather than a pre-trained neural network.',
    'studio.feature.opt.footnote.ply': '*PLY format conversion is under development.',
    'footer.tel': 'Tel: +82-2-2088-1855',
    'footer.address': 'Address: ACE N.S Tower #1216, 33 Munrae-dong 6-ga, Yeongdeungpo-gu, Seoul, Korea',
    'seo.title': 'PM AutoTwin Studio — Your real CAD, prepped for simulation.',
    'seo.description': 'Turn CAD and BIM into simulation-ready 3D, with a report that shows it still matches the original. OpenUSD output (Beta).',
    'seo.keywords': 'CAD to simulation, simulation-ready 3D, SimReady validation, simready-validate, 3D validation report, digital twin, OpenUSD (Beta), PM AutoTwin, POCKET MEMORY, 3D optimization',
    'seo.og.title': 'PM AutoTwin Studio — Your real CAD, prepped for simulation.',
    'seo.og.description': 'Turn CAD and BIM into simulation-ready 3D, with a report that shows it still matches the original. OpenUSD output (Beta).',
    'studio.feature.usd.tag': 'OPENUSD PIPELINE',
    'studio.feature.usd.title': 'From CAD to OpenUSD (Beta),<br />in one connected flow.',
    'studio.feature.usd.desc': 'One flow that turns design CAD into OpenUSD (Beta) you can use in simulation.',
    'studio.feature.usd.metric.poly': 'Polygons: 831,790 → 236,654 (-72%)',
    'studio.feature.usd.metric.vert': 'Vertices: 488,669 → 150,654 (-69%)',
    'studio.feature.usd.metric.size': 'File Size: 5.84 MB → 2.44 MB (-58%)',
    'studio.feature.usd.metric.time': 'Time: 6.4s',
    'studio.feature.usd.list1': 'Export STEP · FBX · OBJ · GLB to OpenUSD (Beta)',
    'studio.feature.usd.list2': 'Subassembly and part names are kept where possible',
    'studio.feature.usd.footnote': '*USD output is currently a Beta feature, based on a single assembly test. Model: "Gearmotor for hobby motor 3V" by Ezekiel Hirshhorn (GrabCAD)',
    'studio.usd.badge': 'OpenUSD (Beta)',
  },

  ja: {
    // NAV
    'nav.problem': '課題',
    'nav.precision': '精度',
    'nav.usability': '使いやすさ',
    'nav.trust': '信頼',
    'nav.evidence': '検証記録',
    'nav.company': 'ポケットメモリー ホーム',
    'nav.demo': '無料で使う',
    // HERO
    'hero.badge': 'フィジカルAI・デジタルツインのシミュレーションに向けた3Dデータ準備',
    'hero.title': 'お持ちの設計データを、シミュレーションへ。',
    'hero.lead': 'CAD・BIMをシミュレーションで使える形に変換し、原本と一致するかをレポートで確認します。',
    'hero.why': 'CAD・BIMをシミュレーションで使える3Dに変換し、原本と同じかをレポートで確認します。（OpenUSD出力・IFC入力はBeta）',
    'hero.video.id': '8GhZvnR1Xgw',
    'hero.proof.video': '動画を見る',
    'hero.proof.tag': '公開した検証記録',
    'hero.proof.title': 'Revit 空調機（AHU）IFC → OpenUSD（Beta）',
    'hero.proof.k1': '頂点',
    'hero.proof.v1': '128万 → 84,427',
    'hero.proof.k2': '容量',
    'hero.proof.k3': '残ったもの',
    'hero.proof.v3': '電圧208V、体積42.59027㎥などの属性値が原本と一致',
    'hero.proof.cond': '1ファイル、IFC → OpenUSDの一方向',
    'hero.proof.line': 'Revit 空調機 IFC → OpenUSD（Beta）· 頂点 128万 → 84,427 · 属性値が原本と一致（1ファイル）',
    'future.tag': 'これから',
    'future.title': '公開アセットは増えました。<br />自社の現場に近いシミュレーションは、<br />自社の設計データから始まります。',
    'future.desc': 'フィジカルAIとデジタルツインで難しいのは、シミュレーションする世界をつくることです。PM AutoTwin Studioは、お持ちの設計データをシミュレーションで使えるように準備します。ご依頼いただければ、何が残ったかを原本と照合してレポートでお見せします。',
    'future.link': '公開した検証記録を見る',
    'hero.cta.primary': '無料で使う',
    'hero.cta.ghost': 'サンプル結果を見る',
    'hero.scroll': 'SCROLL TO EXPLORE',
    // STUDIO
    'studio.badge.name': 'AutoTwin Studio',
    'studio.title': '変換し、確かめ、蓄える場所。<br /><em>「PM AutoTwin Studio」</em>',
    'studio.om.badge': '近日公開',
    'studio.feature.om.tag': 'PM OMNIMETRIC · 原形保存レポート',
    'studio.feature.om.title': '軽くしたら、<br />原本と同じかどうかをレポートで確かめましょう。',
    'studio.feature.om.desc': '変換した3Dが原本とどれだけ近いかを数字で示すレポートです。形状スコアと判定、部品名・階層が残っているか、最も大きく変わった箇所までまとめて確認できます。',
    'studio.feature.om.case': '公開ロボットアームSO-ARM100のSTEPをPM AutoTwin Studioで60%削減した結果：形状スコア99.94（合格）、原本との最大差0.09mm（社内試験）',
    'studio.feature.om.link': 'PM OmniMetricを詳しく見る →',
    "tree.title": "同じ原本でも、減らし方で<br />結果が分かれます。",
    "tree.c1.head": "原本CAD",
    "tree.c1.sub": "アセンブリ > サブアセンブリ > 部品",
    "tree.c2.head": "一般的なメッシュファイル（STL・OBJ）に変換すると",
    "tree.c2.badge": "× 階層が失われます",
    "tree.c2.note": "STLは部品名も階層も持てず、OBJは部品名は残りますが、アセンブリの階層（親子関係）は切れます。",
    "tree.c3.head": "PM AutoTwin Studioで減らすと",
    "tree.c3.badge": "✓ 名前・階層 100% 一致",
    "tree.c3.note": "同じツリーを保ったまま、部品ごとに軽くします。",
    "tree.foot": "ツリーの名前は説明のための例です。100%：公開 SO-ARM100 ロボットアーム STEP アセンブリ（The Robot Studio、Apache-2.0）、60% 削減、PM AutoTwin Studio Web v0.9.4、社内試験 2026.11。",
    "peg.title": "形が違えば、<br />シミュレーション結果も狂います。",
    "peg.desc": "同じ物理シミュレーション設定（社内試験）で、PM AutoTwin の結果は入り、一般的な削減の結果は弾き出されました。穴の縁が削れて、すき間が狭くなったためです。繰り返すと、違いは成功率に表れます。",
    "peg.video": "/peg_loop_en.mp4",
    "peg.poster": "/peg_poster_en.jpg",
    "peg.tag": "実際の物理シミュレーションの録画 · 10秒ループ",
    "peg.alt": "原本・PM AutoTwin・一般的な削減の結果で同じ軸と穴のはめ込みを行った場面。原本と PM AutoTwin は入り、一般的な削減は弾き出される",
    "peg.cond": "社内試験 · R&D 製作の軸・穴部品 · 同じ面数（−85%）· Isaac Sim 4.5（PhysX）",
    'studio.desc': 'CAD・BIMをシミュレーション用に<strong>変換</strong>し、原本と同じかを<strong>レポートで確認</strong>し、<br />結果をチームの資産として蓄えます。',
    'studio.pipe.1.title': '変換',
    'studio.pipe.1.desc': 'シミュレーション用3D・物理設定（Physics Setup, Beta）',
    'studio.pipe.2.title': '原本照合レポート',
    'studio.pipe.2.desc': 'PM OmniMetricレポート（近日公開）',
    'studio.pipe.3.title': 'アセットマネージャー',
    'studio.pipe.3.desc': '全社3Dアセット管理',
    'studio.feature.gen.tag': 'AI 3D GENERATION',
    'studio.feature.gen.title': '必要な3Dアセットを、<br />AIで生成します。',
    'studio.feature.gen.desc': 'デジタルツインには高精度CADモデルだけでなく、消火器や看板などの軽量アセットも必要です。その度にデザインすればコストが急増します。AutoTwin Studioの生成AIで必要な3Dを即座に作り、その場で最適化しましょう。',
    'studio.feature.opt.tag': 'STRUCTURE-AWARE CONVERSION',
    'studio.feature.opt.title': '大きなファイルも分割せず、<br />一度に開きます。',
    'studio.feature.opt.desc': '大きなファイルも分割せずに一度に開き、部品名・階層は活かしたまま軽くします。',
    'studio.opt.label.before': 'BEFORE（オリジナル）',
    'studio.opt.label.after': 'AFTER（変換後）',
    'studio.opt.slider.hint': 'ドラッグして比較',
    'studio.feature.opt.format': '6種フォーマット対応: PLY · USD · STP · STL · GLB · FBX インポートおよびクロス変換',
    'studio.feature.opt.metadata': '階層・タグ・マテリアルなどのメタデータをできる限り維持します',
    'studio.feature.ply.tag': 'SCAN DATA GATEWAY',
    'studio.feature.ply.title': '大容量の3Dスキャンデータ（PLY）も<br />軽く扱えます。',
    'studio.feature.ply.desc': 'レンダリングを止めてしまう巨大なスキャンデータを、形状を確認しながら軽量化します。',
    'studio.ply.gauge.label': 'インテリジェント圧縮率',
    'studio.ply.badge': '3Dスキャンデータ',
    'studio.feature.mgr.tag': '3D ASSET MANAGER',
    'studio.feature.mgr.title': '「あのファイルどこ？」<br />ダッシュボードからすぐ取り出せます。',
    'studio.feature.mgr.desc': 'せっかく軽量化した3Dデータを担当者の外付けHDDに放置しますか？AutoTwin Studioの「アセットマネージャー」は全社3Dアセットの中央保管庫です。サムネイルとタグ検索でマーケターも営業も必要なアセットを1秒で見つけ、即実務に投入できます。',
    'studio.feature.mgr.list1': 'End-to-Endアセット運用 · PM Hub中央管理',
    'studio.feature.mgr.list2': '変換履歴・コメント・セキュア共有リンクで、チームが同じ3Dを見られます',
    'studio.feature.mgr.list3': 'インストール不要、ブラウザで3Dモデルを即座に確認・レビュー',
    'studio.tag.marketing': '#マーケティング用',
    'studio.tag.mobileweb': '#モバイルWeb',
    'studio.tag.cad': '#CAD元データ',
    'studio.tag.rendering': '#レンダリング',
    // PAIN
    'pain.title': '設計CADは、そのままシミュレーションに入れても<br /><em class="em-red">うまく動きません</em>。',
    'pain.desc': '作り直すには時間がかかり、作り直した3Dが原本と同じかを確かめるのも難しい。',
    'pain.ring.schedule': 'スケジュール占有率',
    'pain.ring.schedule.sub': 'OPTIMIZATION WORKLOAD SHARE',
    'pain.ring.budget': '予算占有率',
    'pain.ring.budget.sub': 'OPTIMIZATION COST SHARE',
    'pain.solution': 'PM AutoTwin Studioは、変換から原本との照合レポートまでを<br /><em>一つの流れ</em>で行います。',
    'pain.benefit.1.tag': 'TIME-TO-VALUE',
    'pain.benefit.1.title': 'アップロードから比較まで一つの画面で',
    'pain.benefit.1.desc': 'ファイルをドロップして変換し、原本と結果を並べて比較します。',
    'pain.benefit.2.tag': 'ONE FLOW',
    'pain.benefit.2.title': '複雑な設定なしで開始',
    'pain.benefit.2.desc': 'まず推奨値のまま実行し、結果を見ながらオプションを調整します。',
    'pain.benefit.3.tag': 'OPEX削減',
    'pain.benefit.3.title': '人件費中心のコスト革新',
    'pain.benefit.3.desc': 'サーバー費ではなく高級人材の時間を節約 — 企業最大のコスト項目を解決',
    'pain.stat1.desc': '3Dデータの準備作業が<br />プロジェクト時間を占有<sup>*1</sup>',
    'pain.stat2.desc': '開発工程の品質問題の<br />原因が3Dデータ<sup>*2</sup>',
    'pain.stats.sources': '*1 Siemens Tech-Clarity &nbsp;/&nbsp; *2 McKinsey &amp; Company',
    // PRECISION
    'precision.eyebrow': 'PM OMNIMETRIC',
    'precision.title': '見た目が同じでも、<br />シミュレーション結果は<em>違うことがあります</em>。',
    'precision.desc': 'だから原本と同じかをレポートで確認します。形状・部品名・階層を原本と照合します。',
    'precision.report.alt': 'PM OmniMetricレポートの要約 — 形状・部品数・情報保持の項目別判定',
    'precision.report.src': '/omnimetric/report_summary.jpg',
    'precision.report.caption': 'PM OmniMetricレポートの実際の画面（要約部分）',
    'precision.cta': '自分のファイルで直接確認する',
    // ZERO
    'zero.eyebrow': 'FLEXIBLE DEPLOYMENT',
    'zero.title': '御社の環境にぴったり合う<br />方式で<em>導入</em>してください。',
    'zero.desc': 'すぐに接続して使える軽快なSaaS、外部漏洩を完全遮断する大企業内部網用オンプレミス、<br />御社のサービスに直接接続して自動化する前処理APIまで。すべてのインフラを支援します。',
    'zero.deploy.saas': 'インストール不要のWeb版',
    'zero.deploy.onprem': '自社サーバーに設置',
    'zero.deploy.api': '前処理パイプライン · 拡張',
    // TRUST
    'trust.eyebrow': 'GLOBAL STANDARD',
    'trust.title': 'グローバル3Dの基準、<br />AutoTwinが品質の<br /><em>スタンダード</em>を提案します。',
    'trust.desc': 'どの3Dが本当に「良い」データか迷っていませんか？<br /><br />AutoTwinは<strong>3Dが原本と同じかを測る方法を、国際標準として提案する準備を進めています</strong>（IEEE P3079.5/6 PAR準備中）。<br />まだ誰も定義していない3D品質の基準、<br />その最初の提案者となるための過程です。<br /><br />世界が注目する次世代標準プロジェクトに御社のデータをお任せください。',
    'trust.ieee.label': 'IEEE P3079.5/6',
    'trust.ieee.title': '標準提案 準備中',
    'trust.ieee.sub': '標準提案準備中',
    'trust.ieee.stat1.label': '3D品質測定標準（案）',
    'trust.ieee.stat2.label': '3D最適化標準（案）',
    'trust.ieee.stat3.num': 'PAR提出準備中',
    'trust.ieee.stat3.label': '標準プロジェクト提案準備',
    'trust.results.title': '技術は<em>数字</em>で証明されます',
    'trust.result1.company': '現代自動車 HMGICS',
    'trust.result1.desc': '物流デジタルツイン',
    'trust.result1.kpi1': '軽量化',
    'trust.result1.kpi2': 'レンダリング↑',
    'trust.result2.company': 'SKエコプラント',
    'trust.result2.desc': 'バッテリーハウジング超軽量化',
    'trust.result2.kpi1': '軽量化',
    'trust.result2.kpi2': '処理時間',
    'trust.result3.year': '2025年 科学技術情報通信部',
    'trust.result3.title': '大臣賞受賞',
    'trust.result3.tag': "MINISTER'S AWARD FOR SCIENCE & ICT",
    'trust.results.disclaimer': '※ 本成果は、各企業とのプロジェクト過程においてポケットメモリーの技術を適用し、実務的に検証した事例を基に構成されています。',
    // VIDEO
    'video.title': 'ご自身の目で<em>確かめてください</em>',
    'video.desc': '設計CADがシミュレーション用3Dに変わり、原本と照合される流れを動画でご覧ください。',
    // AUTOTWIN LITE BANNER
    'autotwin.banner.title': '効率的なコストで素早く3D最適化だけ必要ですか？',
    'autotwin.banner.desc': 'SaaSベースの軽量化専門サービス — より手軽に、よりスマートに。',
    'autotwin.banner.cta': 'AutoTwin無料で始める',
    'autotwin.popup.title': 'PM AutoTwin',
    'autotwin.popup.subtitle': 'SaaSベースの3D最適化サービス',
    'autotwin.popup.desc': '不要な機能なし、3D最適化に特化した軽量SaaSサービスです。<br />ワンクリックで素早く軽量化し、合理的な価格でご利用いただけます。',
    'autotwin.popup.feat1': '⚡ ワンクリック自動最適化',
    'autotwin.popup.feat2': '💰 合理的な価格',
    'autotwin.popup.feat3': '☁️ SaaS — インストール不要、即時利用',
    'autotwin.popup.cta': '無料で始める',
    // CTA
    'cta.title': 'お持ちの設計データで<br /><em>始めてみてください。</em>',
    'cta.desc': 'まず無料でお試しください。導入や協業のご相談は下記からどうぞ。',
    'cta.desc.enterprise': 'オンプレミス・エンタープライズ導入をご検討中ですか？<br />専任コンサルタントが御社の環境に最適な構成をご提案いたします。',
    'cta.btn.primary': '無料で使う',
    'cta.btn.ghost': 'もう一度探索する',
    'cta.form.label': '🚀 導入お問い合わせ',
    'cta.form.badge': 'CONTACT US',
    'cta.form.title': 'ビジネス革新への第一歩',
    'cta.form.subtitle': 'プロジェクトやお見積りのお問い合わせをいただければ、カスタム提案書をお送りします。',
    'cta.form.name.label': 'お名前 <span class="required">*</span>',
    'cta.form.name.placeholder': 'お名前',
    'cta.form.company.label': '会社 / 組織名',
    'cta.form.company.placeholder': '会社名',
    'cta.form.email.label': 'メール <span class="required">*</span>',
    'cta.form.email.placeholder': 'メールアドレス',
    'cta.form.phone.label': 'お電話（任意）',
    'cta.form.need.label': 'ご用件をお選びください（任意）',
    'cta.form.need.none': '選択しない',
    'cta.form.need.1': '設計ファイルの軽量化・OpenUSD変換（Studio）',
    'cta.form.need.2': 'ロボットCAD → シミュレーションモデル（RoboOn）',
    'cta.form.need.3': '原本との照合レポート（OmniMetric）',
    'cta.form.need.4': 'オンプレミス・企業導入のご相談',
    'cta.form.need.5': 'その他',
    'cta.form.phone.placeholder': '電話番号',
    'cta.form.message.label': 'お問い合わせ内容 <span class="required">*</span>',
    'cta.form.message.placeholder': 'ご質問やプロジェクトについて自由にご記入ください',
    'cta.form.consent': '<a href="/privacy.html" target="_blank">個人情報の収集・利用</a>に同意します。（氏名、メール、電話番号、会社名、お問い合わせ内容を相談目的で収集します）',
    'cta.form.submit': '相談を申請する',
    'cta.form.success': '✅ 申請が完了しました！早急にご連絡いたします。',
    'cta.form.error': '❌ 送信に失敗しました。しばらくしてから再度お試しください。',
    // FOOTER
    'footer.tagline': 'Design data you can trust in simulation.',
    'footer.product': 'Product',
    'footer.product.features': '主要機能',
    'footer.product.cases': '適用事例',
    'footer.product.pricing': '料金プラン',
    'footer.product.enterprise': 'エンタープライズ',
    'footer.legal': '法的事項',
    'footer.legal.privacy': 'プライバシーポリシー',
    'footer.legal.terms': '利用規約',
    'footer.copyright': '© 2026 <a href="https://www.pocketmemory.co.kr/" target="_blank" class="footer__pm-link">POCKET MEMORY</a> Inc. All rights reserved.',
    'studio.feature.opt.footnote.gnn': '* Vertex-GNN: 事前学習されたニューラルネットワークではなく、グラフニューラルネットワーク(GNN)の手法に着想を得て独自開発した変換エンジンです。',
    'studio.feature.opt.footnote.ply': '*PLY形式の変換機能は研究開発中です。',
    'footer.tel': 'Tel: +82-2-2088-1855',
    'footer.address': 'Address: 韓国ソウル特別市永登浦区文来洞6街33 ACE N.Sタワー1216号',
    'seo.title': 'PM AutoTwin Studio — お持ちの設計データを、シミュレーションへ。',
    'seo.description': 'CAD・BIMをシミュレーションで使える3Dに変換し、原本と同じかをレポートで確認。OpenUSD出力（Beta）対応。',
    'seo.keywords': 'シミュレーション用3D変換, SimReady検証, CADシミュレーション, 原本照合レポート, デジタルツイン, OpenUSD (Beta), PM AutoTwin',
    'seo.og.title': 'PM AutoTwin Studio — お持ちの設計データを、シミュレーションへ。',
    'seo.og.description': 'CAD・BIMをシミュレーションで使える3Dに変換し、原本と同じかをレポートで確認。OpenUSD出力（Beta）対応。',
    'studio.feature.usd.tag': 'OPENUSD PIPELINE',
    'studio.feature.usd.title': 'CADからOpenUSD（Beta）まで、<br />一つの流れでつなぎます。',
    'studio.feature.usd.desc': '設計CADをシミュレーションで使えるOpenUSD（Beta）に変える工程を、一つの流れにまとめました。',
    'studio.feature.usd.metric.poly': 'Polygons: 831,790 → 236,654 (-72%)',
    'studio.feature.usd.metric.vert': 'Vertices: 488,669 → 150,654 (-69%)',
    'studio.feature.usd.metric.size': 'File Size: 5.84 MB → 2.44 MB (-58%)',
    'studio.feature.usd.metric.time': 'Time: 6.4秒',
    'studio.feature.usd.list1': 'STEP・FBX・OBJ・GLBをOpenUSD（Beta）で出力',
    'studio.feature.usd.list2': 'サブアセンブリとパーツ名をできる限り維持',
    'studio.feature.usd.footnote': '*USD出力は現在ベータ版機能であり、単一アセンブリのテスト基準結果です。モデル: "Gearmotor for hobby motor 3V" by Ezekiel Hirshhorn（GrabCAD）',
    'studio.usd.badge': 'OpenUSD（Beta）',
  }
};

let currentLang = 'ko';

export function setLang(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('pm-autotwin-lang', lang);
  document.documentElement.lang = lang === 'ja' ? 'ja' : lang === 'en' ? 'en' : 'ko';

  // SEO Title & Meta Description dynamic translation
  const heroVideo = document.getElementById('heroVideo');
  if (heroVideo && translations[lang]['hero.video.id']) {
    const vid = translations[lang]['hero.video.id'];
    heroVideo.href = `https://youtu.be/${vid}`;
    heroVideo.querySelector('img').src = `https://img.youtube.com/vi/${vid}/hqdefault.jpg`;
  }
  if (translations[lang]['seo.title']) {
    document.title = translations[lang]['seo.title'];
  }
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && translations[lang]['seo.description']) {
    metaDesc.setAttribute('content', translations[lang]['seo.description']);
  }
  const metaKey = document.querySelector('meta[name="keywords"]');
  if (metaKey && translations[lang]['seo.keywords']) {
    metaKey.setAttribute('content', translations[lang]['seo.keywords']);
  }
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle && translations[lang]['seo.og.title']) {
    ogTitle.setAttribute('content', translations[lang]['seo.og.title']);
  }
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc && translations[lang]['seo.og.description']) {
    ogDesc.setAttribute('content', translations[lang]['seo.og.description']);
  }

  // 언어별 그림 (예: 펙 장면 한국어판/영문판)
  document.querySelectorAll('[data-i18n-src]').forEach(el => {
    const v = translations[lang][el.getAttribute('data-i18n-src')];
    if (v) el.src = v;
    const alt = translations[lang][el.getAttribute('data-i18n-alt')];
    if (alt) el.alt = alt;
    const poster = translations[lang][el.getAttribute('data-i18n-poster')];
    if (poster) el.poster = poster;
    const aria = translations[lang][el.getAttribute('data-i18n-aria')];
    if (aria) el.setAttribute('aria-label', aria);
  });
  // 펙 클립: 화면에 보일 때만 재생, 움직임 줄이기 설정이면 포스터만
  const peg = document.querySelector('.v6peg__video');
  if (peg && !peg.dataset.watch && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    peg.dataset.watch = '1';
    new IntersectionObserver(([e]) => { if (e.isIntersecting) peg.play().catch(() => {}); else peg.pause(); }, { threshold: 0.3 }).observe(peg);
  }
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = translations[lang][key];
    if (val === undefined) return;
    if (el.hasAttribute('data-i18n-html')) {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  // Handle placeholder translations
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = translations[lang][key];
    if (val !== undefined) el.placeholder = val;
  });

  // Update active button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  // Handle conditional SNS links display based on lang
  document.querySelectorAll('[data-sns-lang]').forEach(el => {
    const allowedLangs = el.getAttribute('data-sns-lang').split(' ');
    if (allowedLangs.includes(lang)) {
      el.style.display = 'inline-flex';
    } else {
      el.style.display = 'none';
    }
  });
}

export function getLang() {
  return currentLang;
}

export function initI18n() {
  // 1순위: URL 경로 (/en → 영어, /jp → 일본어)
  const pathLang = detectLangFromPath();
  // 2순위: localStorage 저장값
  const saved = localStorage.getItem('pm-autotwin-lang');
  // 3순위: 브라우저 언어 (한국=ko, 일본=ja, 그 외 해외=en)
  const browserLang = navigator.language.slice(0, 2);
  const browserDetected = browserLang === 'ko' ? 'ko' : (browserLang === 'ja' ? 'ja' : 'en');
  const lang = pathLang || saved || browserDetected;

  // Setup language switcher buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLang(btn.getAttribute('data-lang'));
    });
  });

  setLang(lang);
}

// URL 경로에서 언어 감지: /en → 'en', /jp → 'ja', /kr → 'ko'
function detectLangFromPath() {
  const path = window.location.pathname.replace(/\/$/, '').toLowerCase();
  if (path === '/en') return 'en';
  if (path === '/jp') return 'ja';
  if (path === '/kr') return 'ko';
  return null;
}
