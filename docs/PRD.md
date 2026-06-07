# 사주·별자리 분석기 — PRD (v1 draft)

> 한 번의 입력으로 **전문가급 사주(만세력)** 와 **별자리**를 동시에, 정확하게,
> 깔끔·귀엽게 보여주는 웹앱.

---

## 1. 목표

- **누가**: 자기 사주/별자리를 쉽고 예쁘게 보고 싶은 일반 사용자(사주 입문자 포함)
- **무슨 문제**:
  - 기존 사주 사이트 = 정확하지만 UI가 투박하고 광고가 많음
  - 별자리 앱 = 예쁘지만 사주가 없음
  - 둘을 한 화면에서, 깔끔·귀엽게 보는 곳이 없음
- **어떻게**: 생년월일·시간·지역·성별·음/양력을 한 번 입력 → 사주 + 별자리를 한 페이지 리포트로 분석

### 핵심 가치 (한 문장)
> "내 사주와 별자리를 **정확하게 계산**해서 **귀엽고 깔끔하게 한 번에** 보여준다."

---

## 2. 사용자 입력 (인터페이스 계약)

| 항목 | 필수 | 비고 |
|------|------|------|
| 생년월일 | ✅ | |
| 음력/양력 (+윤달) | ✅ | 음력이면 윤달 여부 |
| 태어난 시간 | ⬜ | 모르면 "시간 모름" → 시주(時柱) 제외 |
| 출생 지역 | ✅ | 기본=서울. **진태양시 보정용 경도** |
| 성별 | ✅ | **대운 순행/역행 방향** 결정 |

```ts
type CalendarType = 'solar' | 'lunar';
type Gender = 'male' | 'female';

interface BirthInput {
  date: { year: number; month: number; day: number };
  calendar: CalendarType;
  isLeapMonth?: boolean;                               // 음력 윤달
  time?: { hour: number; minute: number } | null;     // null = 시간 모름
  regionId: string;                                    // 지역 코드(경도 매핑)
  gender: Gender;
}
```

### 입력 → 기능 매핑 (모든 입력에 명확한 �임새)
- 생년월일 + 시간 → 사주팔자(진태양시 보정 후 절기 기준 계산)
- 음력/양력 → 엔진 투입 전 양력 변환
- 출생 지역(경도) → **진태양시 보정** → 시주 정확도
- 성별 → **대운 방향**(양남음녀 순행 / 음남양녀 역행) + 기운(起運) 나이

---

## 3. 출력 (인터페이스 계약)

```ts
type Stem   = '갑'|'을'|'병'|'정'|'무'|'기'|'경'|'신'|'임'|'계';
type Branch = '자'|'축'|'인'|'묘'|'진'|'사'|'오'|'미'|'신'|'유'|'술'|'해';
type Element = '목'|'화'|'토'|'금'|'수';
type TenGod  = '비견'|'겁재'|'식신'|'상관'|'편재'|'정재'|'편관'|'정관'|'편인'|'정인';

interface Pillar {
  stem: Stem; branch: Branch;
  stemElement: Element; branchElement: Element;
  stemTenGod: TenGod | null;        // 일간 자신은 null
  hiddenStems: { stem: Stem; tenGod: TenGod }[];  // 지장간
  naYin: string;                    // 납음오행
}

interface SajuResult {
  pillars: { year: Pillar; month: Pillar; day: Pillar; hour: Pillar | null };
  dayMaster: Stem;                  // 일간(나)
  elementCount: Record<Element, number>;   // 오행 분포
  tenGodCount: Record<TenGod, number>;
  luckCycles: { startAge: number; stem: Stem; branch: Branch }[];  // 대운
  stars: { name: string; at: '년'|'월'|'일'|'시'; meaning: string }[];  // 신살
  trueSolarTime: { correctedISO: string; offsetMinutes: number };
}

type ZodiacKey =
  | 'aries'|'taurus'|'gemini'|'cancer'|'leo'|'virgo'
  | 'libra'|'scorpio'|'sagittarius'|'capricorn'|'aquarius'|'pisces';

interface ZodiacResult {
  key: ZodiacKey;
  nameKo: string;                   // 양자리 …
  period: string;                   // "3.21 ~ 4.19"
  element: '불'|'흙'|'공기'|'물';
  symbol: string;                   // ♈ …
  imageUrl: string;                 // 귀여운 SVG
}

interface InterpretationBlock { title: string; body: string; tone: 'good'|'neutral'|'caution'; }

interface AnalysisReport {
  input: BirthInput;
  saju: SajuResult;
  zodiac: ZodiacResult;
  interpret: { saju: InterpretationBlock[]; zodiac: InterpretationBlock[] };
}
```

---

## 4. 수용 기준 (Given / When / Then)

### 입력
- **G** 빈 폼 / **W** 생년월일 미입력 후 분석 / **T** "생년월일을 입력하세요" 안내, 진행 차단
- **G** 음력 선택 / **W** 폼 표시 / **T** 윤달 체크박스가 나타남
- **G** "시간 모름" 체크 / **W** 분석 / **T** 시주 칸은 "—"로 표시되고 나머지는 정상 출력

### 별자리
- **G** 4월 1일 양력 / **W** 분석 / **T** 별자리=양자리, 귀여운 양자리 이미지 + 기간/원소/상징 표시
- **G** 경계일(예: 4월 20일) / **W** 분석 / **T** 황소자리로 정확히 분기

### 사주 (정확성 — 협상 불가)
- **G** 검증된 만세력 레퍼런스 케이스 N개 / **W** 동일 입력 분석 / **T** 사주팔자 8글자가 **100% 일치**
- **G** 출생지=부산(동경 ~129°) / **W** 양력 1990-01-01 12:00 분석 / **T** 진태양시 보정 분(分)이 서울 케이스와 다르게 반영됨
- **G** 양력 0시~1시 경계 출생 / **W** 분석 / **T** 야자시/조자시 규칙대로 일주/시주 분기

### 전문가급 (Phase B)
- **G** 일간 갑(甲), 타 천간 경(庚) / **W** 분석 / **T** 십성=편관으로 정확히 산출
- **G** 양(陽)간 남자 / **W** 분석 / **T** 대운이 순행으로 배열되고 起運 나이 표시

---

## 5. 비기능 요건

- **정확성**: 만세력 레퍼런스 대비 사주팔자 100% 일치(테스트 픽스처로 고정 — Beyonce Rule)
- **프라이버시/오프라인**: 100% 클라이언트 계산. 생년월일 등 **서버 전송 없음**
- **성능**: 분석 결과 1초 이내, 첫 로드 LCP < 2.5s
- **접근성**: 키보드 내비게이션, 스크린리더 라벨, 색 대비 WCAG AA
- **반응형**: 360px(모바일) ~ 데스크톱. 데스크톱 2단(사주 | 별자리), 모바일 스택
- **국제화 여지**: 텍스트 리소스 분리(향후 다국어 가능하게)

---

## 6. 제외 범위 (v1)

- AI 개인화 해석 (v1은 규칙 기반만 — 추후 하이브리드 확장 여지)
- 궁합 / 택일 / 토정비결 / 타로
- 로그인 / 계정 / 서버 DB
- 결제 / 유료화
- 해외(비한국) 출생지의 정밀 시간대·서머타임 풀세트 (주요 도시만)

---

## 7. 열린 질문

1. 한국 음력(KASI) vs 中 农历 — 자정 경계 등 희귀 엣지케이스를 어디까지 정합 처리할지?
   (v1: lunar-typescript 오프라인 변환 + 샘플 KASI 교차검증, 한계 명시)
2. 신살(神煞) — 유파마다 다름. 표준 세트(도화·역마·화개·천을귀인·양인·괴강·백호·공망) 기준으로 OK?
3. 출생 지역 범위 — 한국 전 시·도 + 주요 해외 도시? 전 세계?
4. 결과 공유(이미지 저장/링크 복사) v1 포함 여부?
5. 1948~1961 서머타임, 1954년 표준시 변경(127.5°E) 등 역사적 시간대 보정 범위?
