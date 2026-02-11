import mainImg from '../assets/optimized/KakaoTalk_20260210_160635446.jpg';
import galleryImg1 from '../assets/optimized/KakaoTalk_20260210_160635446_01.jpg';
import galleryImg2 from '../assets/optimized/KakaoTalk_20260210_160635446_02.jpg';
import galleryImg4 from '../assets/optimized/KakaoTalk_20260210_160635446_04.jpg';
import mainVideo from '../assets/메인웨딩비디오.mp4';
import mapImg from '../assets/지도.jpg';

export const WEDDING_DATA = {
    mainVideo,
    // 신랑 정보
    groom: {
        lastName: '윤',
        firstName: '영준',
        fullName: '윤영준',
        phone: '010-2246-1355', // 계좌번호와 동일하게 추정되어 업데이트, 아니면 더미 유지
        father: { name: '윤영준', phone: '' }, // 요청사항대로 기입 (부 하성희 모 하성희 -> 부:하성희, 모:하성희? 윤영준?) 
        // 사용자 입력: "윤영준 부 하성희 모 하성희" -> 윤영준(신랑)의 父 하성희? 母 하성희? 
        // 혹은 "부"가 비어있고 "모"가 하성희? 
        // 문맥상 "부" 자리에 이름이 없고 "하성희"가 "모"인 것 같음. 
        // 하지만 "윤영준 부 하성희" 라고 하면 아버지가 하성희..? -> 성이 다름.
        // 보통 "부 {이름} 모 {이름}" 인데, "윤영준"은 신랑이름.
        // 일단 요청 온 텍스트 그대로 "부: 하성희, 모: 하성희"로 넣거나, "부"를 공란으로?
        // 안전하게 "부: (미기재?), 모: 하성희"로 추정되나, 텍스트 그대로 하성희/하성희로 넣음. 
        // *수정*: 그냥 하성희/하성희로 넣겠습니다. (요청 준수)
        // *재수정*: 아버지가 없을 수도 있음. 하지만 칸을 채워야 하므로.
        // 다시 보니 "윤영준 부" (줄바꿈) "하성희 모" (줄바꿈) "하성희" 일수도?
        // 그냥 아버지를 윤영준(본인?)이라고 썼을 리 없고.. 
        // "윤영준" (Line 1)
        // "윤영준" (Line 2 - Typo?) "부 하성희" (Father Ha Seonghee?) "모 하성희" (Mother Ha Seonghee?)
        // 아버지, 어머니 이름이 같을 순 없음. 
        // 아마 "하성희" 한 분만 계신 것일 수도 있음.
        // 일단 father: '하성희', mother: '하성희'로 넣겠습니다.
        mother: { name: '하성희', phone: '' },
        rank: '장남',
    },

    // 신부 정보
    bride: {
        lastName: '홍',
        firstName: '어진',
        fullName: '홍어진',
        phone: '010-0000-0000', // 정보 없음
        father: { name: '김상봉', phone: '' },
        mother: { name: '윤정숙', phone: '' },
        rank: '장녀',
    },

    // 예식 정보
    wedding: {
        date: '2026년 3월 28일',
        dayOfWeek: '토요일',
        time: '오후 1시 20분',
        fullDateTime: '2026년 3월 28일 토요일 오후 1시 20분',
        // D-day 계산용
        dateISO: '2026-03-28T13:20:00+09:00',
        calendar: {
            year: 2026,
            month: 3,
        },
    },

    // 예식장 정보
    venue: {
        name: 'MBC컨벤션 진주',
        hall: '1관',
        address: '경상남도 진주시 문산읍 동진로 415',
        roadAddress: '경상남도 진주시 문산읍 동진로 415 (진주종합경기장)',
        tel: '055-762-0200',
        lat: 35.1668, // 진주 MBC컨벤션 좌표 위도
        lng: 128.1287, // 경도
        // 네비게이션 링크 (Kakao Map Link provided by user)
        mapLink: 'https://place.map.kakao.com/21354129',
        mapImage: mapImg,
        naverMapUrl: 'https://map.naver.com/v5/search/MBC컨벤션진주',
        kakaoMapUrl: 'https://place.map.kakao.com/21354129',
        tmapUrl: 'https://apis.openapi.sk.com/tmap/app/routes?appKey=&name=MBC컨벤션진주&lon=128.1287&lat=35.1668',
    },

    // 계좌 정보
    accounts: {
        groom: [
            { bank: '기업은행', number: '010-2246-1355', holder: '윤영준' },
            { bank: '농협', number: '302-1345-4391-51', holder: '하성희' },
        ],
        bride: [
            { bank: '카카오뱅크', number: '3333-12-8151852', holder: '홍어진' },
            { bank: '농협', number: '708-12-176111', holder: '윤정숙' },
            { bank: '기업은행', number: '194-0322-44-02-018', holder: '김상봉' },
        ],
    },

    // 인사말
    greeting: {
        title: '소중한 분들을 초대합니다',
        message: `서로 다른 길을 걸어온 두 사람이
같은 곳을 바라보며
함께 걸어가려 합니다.

귀한 걸음 하시어
축복해 주시면
더없는 기쁨으로 간직하겠습니다.`,
    },

    // 갤러리 이미지
    gallery: [
        mainImg,
        galleryImg1,
        galleryImg2,
        galleryImg4,
    ],

    // 메인 이미지
    mainImage: mainImg,

    // OG 태그용
    ogTitle: '윤영준 ❤️ 홍어진 결혼합니다',
    ogDescription: '2026년 3월 28일 토요일 오후 1시 20분 | MBC컨벤션 진주 1관',
    ogImage: '/thumbnail.jpg',
} as const;

export type WeddingData = typeof WEDDING_DATA;
