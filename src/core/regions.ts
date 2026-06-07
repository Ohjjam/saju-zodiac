// 출생 지역 → 경도(longitude)·위도(latitude) + 표준시 자오선(meridian)
// 경도: 진태양시(시주) 보정 / 위도+경도: 상승궁(어센던트) 계산

export interface Region {
  id: string;
  name: string;
  group: string;
  longitude: number; // 동경 +, 서경 -
  latitude: number; // 북위 +, 남위 -
  meridian: number; // 표준시 자오선
}

export const REGIONS: Region[] = [
  // 수도권
  { id: 'seoul', name: '서울', group: '수도권', longitude: 126.978, latitude: 37.566, meridian: 135 },
  { id: 'incheon', name: '인천', group: '수도권', longitude: 126.705, latitude: 37.456, meridian: 135 },
  { id: 'suwon', name: '수원/경기', group: '수도권', longitude: 127.029, latitude: 37.263, meridian: 135 },
  // 강원
  { id: 'chuncheon', name: '춘천', group: '강원', longitude: 127.731, latitude: 37.881, meridian: 135 },
  { id: 'gangneung', name: '강릉', group: '강원', longitude: 128.896, latitude: 37.752, meridian: 135 },
  // 충청
  { id: 'daejeon', name: '대전', group: '충청', longitude: 127.385, latitude: 36.351, meridian: 135 },
  { id: 'sejong', name: '세종', group: '충청', longitude: 127.289, latitude: 36.480, meridian: 135 },
  { id: 'cheongju', name: '청주', group: '충청', longitude: 127.489, latitude: 36.642, meridian: 135 },
  // 호남
  { id: 'gwangju', name: '광주', group: '호남', longitude: 126.851, latitude: 35.160, meridian: 135 },
  { id: 'jeonju', name: '전주', group: '호남', longitude: 127.148, latitude: 35.824, meridian: 135 },
  { id: 'mokpo', name: '목포', group: '호남', longitude: 126.392, latitude: 34.812, meridian: 135 },
  { id: 'yeosu', name: '여수', group: '호남', longitude: 127.662, latitude: 34.760, meridian: 135 },
  // 영남
  { id: 'busan', name: '부산', group: '영남', longitude: 129.075, latitude: 35.180, meridian: 135 },
  { id: 'daegu', name: '대구', group: '영남', longitude: 128.601, latitude: 35.871, meridian: 135 },
  { id: 'ulsan', name: '울산', group: '영남', longitude: 129.311, latitude: 35.539, meridian: 135 },
  { id: 'changwon', name: '창원/경남', group: '영남', longitude: 128.681, latitude: 35.228, meridian: 135 },
  { id: 'pohang', name: '포항', group: '영남', longitude: 129.365, latitude: 36.019, meridian: 135 },
  { id: 'andong', name: '안동', group: '영남', longitude: 128.729, latitude: 36.568, meridian: 135 },
  // 제주
  { id: 'jeju', name: '제주', group: '제주', longitude: 126.531, latitude: 33.499, meridian: 135 },
  // 북한
  { id: 'pyongyang', name: '평양', group: '북한', longitude: 125.738, latitude: 39.039, meridian: 135 },
  // 해외 (현지 표준시 기준 — 현지 시각 입력 가정)
  { id: 'tokyo', name: '도쿄', group: '해외', longitude: 139.692, latitude: 35.689, meridian: 135 },
  { id: 'osaka', name: '오사카', group: '해외', longitude: 135.502, latitude: 34.694, meridian: 135 },
  { id: 'beijing', name: '베이징', group: '해외', longitude: 116.407, latitude: 39.904, meridian: 120 },
  { id: 'shanghai', name: '상하이', group: '해외', longitude: 121.473, latitude: 31.230, meridian: 120 },
  { id: 'hongkong', name: '홍콩', group: '해외', longitude: 114.169, latitude: 22.319, meridian: 120 },
  { id: 'taipei', name: '타이베이', group: '해외', longitude: 121.565, latitude: 25.033, meridian: 120 },
  { id: 'singapore', name: '싱가포르', group: '해외', longitude: 103.820, latitude: 1.352, meridian: 120 },
  { id: 'bangkok', name: '방콕', group: '해외', longitude: 100.501, latitude: 13.756, meridian: 105 },
  { id: 'hanoi', name: '하노이', group: '해외', longitude: 105.834, latitude: 21.028, meridian: 105 },
  { id: 'sydney', name: '시드니', group: '해외', longitude: 151.209, latitude: -33.868, meridian: 150 },
  { id: 'london', name: '런던', group: '해외', longitude: -0.128, latitude: 51.507, meridian: 0 },
  { id: 'paris', name: '파리/베를린', group: '해외', longitude: 2.349, latitude: 48.857, meridian: 15 },
  { id: 'newyork', name: '뉴욕', group: '해외', longitude: -74.006, latitude: 40.713, meridian: -75 },
  { id: 'losangeles', name: 'LA', group: '해외', longitude: -118.244, latitude: 34.052, meridian: -120 },
];

export const REGION_GROUPS = [
  '수도권', '강원', '충청', '호남', '영남', '제주', '북한', '해외',
] as const;

export const DEFAULT_REGION_ID = 'seoul';

const REGION_MAP = new Map(REGIONS.map((r) => [r.id, r]));

export function getRegion(id: string): Region {
  return REGION_MAP.get(id) ?? REGION_MAP.get(DEFAULT_REGION_ID)!;
}
