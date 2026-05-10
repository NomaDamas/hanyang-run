import type { Checkpoint } from '@/types';

export const CHECKPOINTS: readonly Checkpoint[] = [
  {
    id: 'dongnae',
    name_kr: '동래',
    name_hanja: '東萊',
    cumulative_km: 0,
    flavor: '영남대로의 남쪽 종점, 부산 동래현 동쪽 관문이라.',
    arrival_narration: '노새 등에 짐을 싣고 길을 재촉하니, 동래 동쪽 관문을 나서매 한양 천 리 길의 첫 발을 떼더라.',
    image_path: '/images/checkpoints/dongnae.png',
  },
  {
    id: 'yangsan',
    name_kr: '양산',
    name_hanja: '梁山',
    cumulative_km: 28,
    flavor: '황산잔도 너머 남해좌도 수운의 요충지.',
    arrival_narration: '산자락에 노을이 지더라. 양산 객점에 들어 말을 매어 두고, 한 그릇 국밥에 발의 피로를 달랬네.',
    image_path: '/images/checkpoints/yangsan.png',
  },
  {
    id: 'miryang',
    name_kr: '밀양',
    name_hanja: '密陽',
    cumulative_km: 58,
    flavor: '낙동강 상류 들녘과 작원관(鵲院關)이 자리한 영남대의 요지.',
    arrival_narration: '작원잔도를 지나니 밀양 강물이 옅은 안개에 잠겨 있었다. 응시생의 마음에도 그림자가 어렸으나 발걸음은 멈출 줄을 모르더라.',
    image_path: '/images/checkpoints/miryang.png',
  },
  {
    id: 'cheongdo',
    name_kr: '청도',
    name_hanja: '淸道',
    cumulative_km: 112,
    flavor: '팔조령 아래의 고을, 영남에서 첫 험한 산길을 마주하는 곳.',
    arrival_narration: '팔조령 어귀에 이르니 산세가 사뭇 험하더라. 행인들이 서로의 갓끈을 매만지며 고개를 넘을 채비를 차리더라.',
    image_path: '/images/checkpoints/cheongdo.png',
  },
  {
    id: 'daegu',
    name_kr: '대구',
    name_hanja: '大邱',
    cumulative_km: 140,
    flavor: '영남 최대의 거점, 금호강이 휘감는 인문의 도시.',
    arrival_narration: '금호강을 건너매 대구의 저자가 사방에 펼쳐졌고, 과거를 보러 가는 선비가 한 둘이 아니더라. 마음을 다잡으며 북으로 발길을 돌렸네.',
    image_path: '/images/checkpoints/daegu.png',
  },
  {
    id: 'chilgok',
    name_kr: '칠곡',
    name_hanja: '漆谷',
    cumulative_km: 162,
    flavor: '대구 북쪽 보점, 상인과 보부상이 쉬어가는 길목.',
    arrival_narration: '칠곡 객점에 호롱불이 일렁이더라. 짚신을 갈고 행보따리를 다시 매어 다음 고개를 가늠하였네.',
    image_path: '/images/checkpoints/chilgok.png',
  },
  {
    id: 'gumi',
    name_kr: '구미',
    name_hanja: '龜尾',
    cumulative_km: 178,
    flavor: '낙동강을 건너 김천평야로 들어서는 너른 고을.',
    arrival_narration: '낙동강 너른 물결을 나룻배로 건너니 발 아래 강모래가 기울어진 햇볕을 받아 황금빛이라.',
    image_path: '/images/checkpoints/gumi.png',
  },
  {
    id: 'seonsan',
    name_kr: '선산',
    name_hanja: '善山',
    cumulative_km: 192,
    flavor: '상주 평야로 향하는 마지막 관문.',
    arrival_narration: '산자락에 보름달이 솟더라. 선산 객점의 늙은 주모가 차가운 동치미 한 사발을 권하니 일행의 사기 새로워졌네.',
    image_path: '/images/checkpoints/seonsan.png',
  },
  {
    id: 'sangju',
    name_kr: '상주',
    name_hanja: '尙州',
    cumulative_km: 222,
    flavor: '경상도 북부 행정 중심, 응시생이 힘을 비축하는 보점.',
    arrival_narration: '상주 읍성에 들어 하룻밤을 묵고 학동들과 한문장 글을 다투니, 천 리 길의 피로가 도리어 글의 양식이 되더라.',
    image_path: '/images/checkpoints/sangju.png',
  },
  {
    id: 'hamchang',
    name_kr: '함창',
    name_hanja: '咸昌',
    cumulative_km: 253,
    flavor: '상주와 문경 사이 작은 고을, 조령 산길의 서막.',
    arrival_narration: '함창 고을 끝자락 주막에 묵으니, 내일이면 새재라는 험준한 고개를 넘는다는 말에 모두 일찍 잠을 청하더라.',
    image_path: '/images/checkpoints/hamchang.png',
  },
  {
    id: 'mungyeong',
    name_kr: '문경',
    name_hanja: '聞慶',
    cumulative_km: 283,
    flavor: '문경새재(조령) — 영남에서 한양으로 가는 가장 험한 산길의 셋 관문.',
    arrival_narration: '달빛 아래 조령의 바위가 섰고, 응시생의 가슴엔 천 리 길보다 더 무거운 한 줄 글이 떠올랐다. 새재 너머가 곧 한양 길이라.',
    image_path: '/images/checkpoints/mungyeong.png',
  },
  {
    id: 'chungju',
    name_kr: '충주',
    name_hanja: '忠州',
    cumulative_km: 330,
    flavor: '한강 지류와 산령이 만나는 곳, 영남과 도성 길이 교차한다.',
    arrival_narration: '한강 지류의 맑은 물에 발을 씻으니, 도성에서 흐른 물과 영남에서 흐른 물이 한자리에 섞이더라.',
    image_path: '/images/checkpoints/chungju.png',
  },
  {
    id: 'eumseong',
    name_kr: '음성',
    name_hanja: '陰城',
    cumulative_km: 348,
    flavor: '충주 이북 작은 고을, 도성 길에 호흡을 가다듬는 곳.',
    arrival_narration: '음성 고을 나무 그늘에 잠시 앉으매, 한양의 전루(殿樓)가 머지 않았음을 새겼네.',
    image_path: '/images/checkpoints/eumseong.png',
  },
  {
    id: 'janghowon',
    name_kr: '장호원',
    name_hanja: '長湖院',
    cumulative_km: 362,
    flavor: '외진 촌가 마을, 도성 직전 마지막 휴식처.',
    arrival_narration: '장호원 객점에 마지막 호흡을 다잡으니, 새벽이 오면 한양 도성이 눈앞에 들 것이라.',
    image_path: '/images/checkpoints/janghowon.png',
  },
  {
    id: 'icheon',
    name_kr: '이천',
    name_hanja: '利川',
    cumulative_km: 370,
    flavor: '경상도와 경기도 경계, 도성 길의 관문.',
    arrival_narration: '이천 들녘에 새벽안개가 짙더라. 갓끈을 다시 매고 도성으로 향하는 발걸음이 한결 가벼웠네.',
    image_path: '/images/checkpoints/icheon.png',
  },
  {
    id: 'gwangju',
    name_kr: '광주',
    name_hanja: '廣州',
    cumulative_km: 386,
    flavor: '한강으로 향하는 길목의 큰 읍, 한양 직전 마지막 큰 보점.',
    arrival_narration: '광주 들머리에서 한강의 물 안개가 스미더라. 도성 문이 멀지 아니하매 가슴 설레임을 가만히 누르더라.',
    image_path: '/images/checkpoints/gwangju.png',
  },
  {
    id: 'hanyang',
    name_kr: '한양',
    name_hanja: '漢陽',
    cumulative_km: 397,
    flavor: '조선의 도성 — 과거를 보러 온 천하의 선비가 모이는 곳.',
    arrival_narration: '드디어 한양 남대문이 눈앞에 섰더라. 천 리 길 먼지를 털고 갓을 바로 하니, 응시 명단에 한 줄 이름을 새길 채비를 하였노라. 장원급제를 비노라.',
    image_path: '/images/checkpoints/hanyang.png',
  },
] as const;

export const FIRST_CHECKPOINT = CHECKPOINTS[0];
export const LAST_CHECKPOINT = CHECKPOINTS[CHECKPOINTS.length - 1];

export function findCurrentCheckpoint(currentKm: number): Checkpoint {
  let current: Checkpoint = CHECKPOINTS[0];
  for (const c of CHECKPOINTS) {
    if (currentKm >= c.cumulative_km) current = c;
    else break;
  }
  return current;
}

export function findNextCheckpoint(currentKm: number): Checkpoint | null {
  for (const c of CHECKPOINTS) {
    if (currentKm < c.cumulative_km) return c;
  }
  return null;
}

export function passedCheckpoints(currentKm: number): Checkpoint[] {
  return CHECKPOINTS.filter((c) => currentKm >= c.cumulative_km) as Checkpoint[];
}

export function upcomingCheckpoints(currentKm: number): Checkpoint[] {
  return CHECKPOINTS.filter((c) => currentKm < c.cumulative_km) as Checkpoint[];
}
