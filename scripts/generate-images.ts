#!/usr/bin/env bun
/**
 * GTI image generation script for 한양런.
 * Run once at build time: bun run images
 * Flags:
 *   --dry-run   Print plan without calling GTI
 *   --force     Regenerate even if file exists
 *   --only=<id> Generate only the specified checkpoint (or 'hero')
 */
import { execSync } from 'child_process';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';

// Import checkpoints from source
import { CHECKPOINTS } from '../src/lib/checkpoints';

const ROOT = new URL('..', import.meta.url).pathname;
const CHECKPOINTS_DIR = join(ROOT, 'public/images/checkpoints');
const GTI_BIN = '/opt/homebrew/bin/gti';

// Parse CLI flags
const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');
const FORCE = args.includes('--force');
const ONLY = args.find(a => a.startsWith('--only='))?.split('=')[1];

// Master prompt template
const MASTER_STYLE = '조선시대 수묵화 (ink wash painting) 와 민화 (folk painting) 스타일, 한지 텍스처 위에 옅은 먹빛, 부드러운 안개와 안개 낀 산. 세로 구도, 고즈넉한 분위기, 색은 먹·황톳빛·옅은 주칠만 사용, 인물/건물은 단순화된 실루엣. 텍스트 없음.';

// Scene descriptions per checkpoint
const SCENES: Record<string, string> = {
  hero: '갓을 쓴 양반 사내가 노새를 타고 영남대로 산길을 떠나는 새벽, 먼 산에 안개가 자욱하고 길이 구불구불 이어진다',
  dongnae: '동래 동쪽 관문, 새벽 동헌과 객점, 양반 사내가 노새와 짐꾸러미 옆에 서서 한양 길을 가늠하는 장면',
  yangsan: '황산잔도 산길, 노을이 지는 양산 들녘, 나그네가 객점 처마 아래 말을 매어두는 장면',
  miryang: '밀양 작원잔도, 낙동강 상류 안개 낀 강변, 작원관 성문을 지나는 응시생의 실루엣',
  cheongdo: '팔조령 험준한 산길 어귀, 바위 사이로 좁은 고갯길, 행인들이 갓끈을 매만지며 고개를 넘을 채비',
  daegu: '금호강 나루터, 대구 저자거리 원경, 강을 건너는 나룻배와 응시생들',
  chilgok: '칠곡 객점 호롱불, 밤 산길 길목, 짚신을 갈고 행보따리를 매는 나그네',
  gumi: '낙동강 너른 강변, 나룻배로 강을 건너는 장면, 황금빛 강모래와 기울어진 햇볕',
  seonsan: '선산 들녘 보름달, 객점 처마 아래 동치미 사발을 권하는 주모와 나그네',
  sangju: '상주 읍성 성벽, 밤 객점에서 글을 읽는 응시생, 촛불 아래 책과 붓',
  hamchang: '함창 고을 끝자락 주막, 밤 산길 앞 마지막 휴식, 내일의 새재를 앞두고 잠을 청하는 나그네들',
  mungyeong: '문경새재 조령 험준한 바위 고개, 달빛 아래 세 개의 관문 중 하나, 응시생의 실루엣',
  chungju: '충주 한강 지류 맑은 강물, 강변에서 발을 씻는 나그네, 먼 산과 강이 어우러진 풍경',
  eumseong: '음성 고을 나무 그늘, 잠시 쉬어가는 나그네, 멀리 보이는 도성 방향 산줄기',
  janghowon: '장호원 외진 촌가 객점, 새벽 출발 채비, 마지막 호롱불 아래 짐을 꾸리는 장면',
  icheon: '이천 들녘 새벽안개, 갓끈을 다시 매는 응시생, 경기도 들어서는 관문 풍경',
  gwangju: '광주 들머리 한강 물안개, 도성이 가까워진 설렘, 강변 길을 걷는 응시생의 뒷모습',
  hanyang: '한양 남대문 도착, 갓을 바로 하는 응시생의 뒷모습, 도성 성벽과 아침 햇살',
};

type ImageTask = {
  id: string;
  outputPath: string;
  prompt: string;
  size: string;
};

function buildTasks(): ImageTask[] {
  const tasks: ImageTask[] = [];

  // Hero image (wide)
  tasks.push({
    id: 'hero',
    outputPath: join(ROOT, 'public/images/hero.png'),
    prompt: `${MASTER_STYLE} ${SCENES.hero}`,
    size: '1536x1024',
  });

  // Checkpoint images (square)
  for (const cp of CHECKPOINTS) {
    const scene = SCENES[cp.id] ?? `${cp.name_kr}(${cp.name_hanja}) 고을 풍경, 영남대로 여행 장면`;
    tasks.push({
      id: cp.id,
      outputPath: join(CHECKPOINTS_DIR, `${cp.id}.png`),
      prompt: `${MASTER_STYLE} ${scene}`,
      size: '1024x1024',
    });
  }

  return tasks;
}

async function main() {
  mkdirSync(CHECKPOINTS_DIR, { recursive: true });

  const allTasks = buildTasks();
  const tasks = ONLY ? allTasks.filter(t => t.id === ONLY) : allTasks;

  if (tasks.length === 0) {
    console.error(`No task found for --only=${ONLY}`);
    process.exit(1);
  }

  console.log(`\n한양런 이미지 생성 (${tasks.length}장)${DRY_RUN ? ' [DRY RUN]' : ''}\n`);

  let success = 0;
  let skipped = 0;
  let failed = 0;

  for (const task of tasks) {
    const exists = existsSync(task.outputPath);

    if (exists && !FORCE) {
      console.log(`  skip ${task.id} (exists)`);
      skipped++;
      continue;
    }

    if (DRY_RUN) {
      console.log(`  plan ${task.id} → ${task.outputPath} [${task.size}]`);
      console.log(`       prompt: ${task.prompt.slice(0, 80)}...`);
      success++;
      continue;
    }

    try {
      console.log(`  gen  ${task.id}...`);
      execSync(
        `"${GTI_BIN}" --prompt ${JSON.stringify(task.prompt)} --output ${JSON.stringify(task.outputPath)} --size ${task.size}`,
        { stdio: 'inherit', timeout: 120_000 }
      );
      console.log(`  ✓    ${task.id}`);
      success++;
    } catch (e) {
      console.error(`  ✗    ${task.id}: ${e instanceof Error ? e.message : String(e)}`);
      failed++;
    }
  }

  console.log(`\n완료: ${success} 성공, ${skipped} 스킵, ${failed} 실패\n`);
  if (failed > 0) process.exit(1);
}

main().catch(e => {
  console.error('Fatal:', e);
  process.exit(1);
});
