// AI生成
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { doc, scored, fmtPrice, cnyPrice } from './score.mjs';

const featured = scored.slice(0, 6);

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
function fmtRefill(n) {
  if (!n) return '—';
  if (n >= 10000) return `${(n / 10000).toFixed(1)}万`;
  return n.toLocaleString();
}
function rankLabel(r) {
  if (r === 1) return '国内第1';
  if (r === 2) return '国内第2';
  if (r === 3) return '国内第3';
  if (r === 4) return '国内第4';
  return '—';
}

const fdate = doc.meta?.updated || '-';
const cap = doc.meta?.price_cap || 150;

const lines = [];
lines.push('# Coding Plan Guide');
lines.push('');
lines.push(`> AI 编程 · 怎么选最值。每月不超 ¥${cap}，模型就得用最强的。`);
lines.push('>');
lines.push(`> 更新于 ${fdate} · 数据驱动：[方法说明](https://codingplanguide.com/method)`);
lines.push('');
lines.push('---');
lines.push('');
lines.push(`## 最值的一单：[${featured[0].platform} · ${featured[0].plan}](${featured[0].affiliate_url || featured[0].official_url})`);
lines.push('');
lines.push(`${featured[0].note} — 综合分 ${featured[0].total_score}（能力 ${featured[0].capa_pts} + 价格 ${featured[0].price_pts} + 用量 ${featured[0].quota_pts} ${featured[0].bonus_pts > 0 ? '+ 加分 ' + featured[0].bonus_pts : ''}）。`);
lines.push(`[官方订阅 →](${featured[0].affiliate_url || featured[0].official_url})`);
lines.push('');
lines.push(`## 过线排名 Top ${featured.length}`);
lines.push('');
lines.push('| # | 平台 · 套餐 | 月费 | 旗舰模型 | 模型排名 | 月请求数 | 综合分 | 加分 | 结论 |');
lines.push('|---|---|---|---|---|---|---|---|---|');
featured.forEach((p, i) => {
  const link = p.affiliate_url || p.official_url;
  lines.push(`| ${i + 1} | [${p.platform} · ${p.plan}](${link}) | ${fmtPrice(p)} | ${p.model_flagship} | ${rankLabel(p.capability_rank)} | ${fmtRefill(p.refill_month)} | ${p.total_score} | ${p.bonus_pts > 0 ? '+'+p.bonus_pts : ''} | ${p.verdict} |`);
});
lines.push('');
lines.push(`> 未过线套餐（${doc.plans.length - featured.length} 款）见 [data/plans.yaml](https://github.com/Non-existent987/codingplanguide/blob/main/data/plans.yaml) 或 [codingplanguide.com/table](https://codingplanguide.com/table)`);
lines.push('');
lines.push('---');
lines.push('');
lines.push('## OpenCode Go 专属：模型用量详情');
lines.push('');
lines.push('OpenCode Go 包含 16 个模型，各模型独立请求配额如下（按官网每 5 小时额度，周/月按 1:2.5:5 折算）：');
lines.push('');
lines.push('| 模型 | 每5小时请求数 | 每周请求数 | 每月请求数 | AA全球排名 |');
lines.push('|---|---|---|---|---|');
const ocModels = [
  { name: 'Gemini 4 Argon', h5: 142, week: 355, month: 710, aa: 10 },
  { name: 'GLM-5.4', h5: 198, week: 495, month: 990, aa: 16 },
  { name: 'Kimi K3.1 Pro', h5: 588, week: 1470, month: 2940, aa: 13 },
  { name: 'MiniMax M4', h5: 790, week: 1975, month: 3950, aa: 12 },
  { name: 'Step 5', h5: 1700, week: 4250, month: 8500, aa: 17 },
  { name: 'GLM-5.3', h5: 2640, week: 6600, month: 13200, aa: null },
  { name: 'Claude Haiku 5.5', h5: 3850, week: 9625, month: 19250, aa: 19 },
  { name: 'GPT-6 Luna', h5: 4230, week: 10575, month: 21150, aa: null },
  { name: 'Qwen3.8 Flash', h5: 5400, week: 13500, month: 27000, aa: null },
  { name: 'GLM-5.3-Flash', h5: 6320, week: 15800, month: 31600, aa: null },
  { name: 'MiMo-V2.6-Flash', h5: 30100, week: 75250, month: 150500, aa: null },
  { name: 'DeepSeek V4.1 Flash 1017', h5: 43300, week: 108250, month: 216500, aa: 24 },
  { name: 'Muse Spark 1.3 Contributor', h5: 45300, week: 113250, month: 226500, aa: null },
  { name: 'Hy4 flash', h5: 60700, week: 151750, month: 303500, aa: null },
  { name: 'Beam Contributor', h5: Infinity, week: Infinity, month: Infinity, aa: null },
  { name: 'SubQ Savant 1.4 Free', h5: Infinity, week: Infinity, month: Infinity, aa: null },
];
ocModels.forEach(m => {
  lines.push(`| ${m.name} | ${m.h5.toLocaleString()} | ${m.week.toLocaleString()} | ${m.month.toLocaleString()} | ${m.aa ? '#' + m.aa : '—'} |`);
});
lines.push('');
lines.push('> AA全球排名 = Artificial Analysis Intelligence Index（2026-12-08）；「—」表示未进全球前 25。');
lines.push('>');
lines.push('> OpenCode Go 池内旗舰：MiniMax M4（国内第1）、Kimi K3.1 Pro（国内第2）、GLM-5.4（国内第4）；$10 一个订阅覆盖多家旗舰。流畅无中断、无告警、无扣量问题。');
lines.push('>');
lines.push(`> [官方订阅 OpenCode Go →](https://opencode.ai/go?ref=Z4S0MDY3TX)`);
lines.push('');
lines.push('---');
lines.push('');
lines.push('## 阶跃星辰 Step 5 Preview');
lines.push('');
lines.push('9/19 发布的 Step 5 Preview，AA 智能指数 29 分（未进国内前4），Terminal-Bench 4.0 拿到 33.3%。Step Plan 走月池 Credit（1M Credit = ¥1），月内任意时段消耗，**没有 5 小时限额**——不存在写着写着被掐断的体验。');
lines.push('');
lines.push('| 档位 | 月费 | 月度 Credit | 5 小时限额 | 备注 |');
lines.push('|---|---|---|---|---|');
lines.push('| **Flash Mini** | ¥49 | 400M | 无 | 入门够用，含全部旗舰模型 |');
lines.push('| **Flash Plus** | ¥99 | 1600M | 无 | 加优先 API 速率 + 优先技术支持 |');
lines.push('');
lines.push('> 另有 Pro ¥199/8000M、Max ¥699/40000M 两档（超个人预算上限）。新用户注册送 99 元套餐额度，完成首次调用再得 15 天，邀请好友累计最高 45 天。Step Plan 不适用按充值金额划分的阶梯限速。');
lines.push('>');
lines.push('> [阶跃 Step Plan 官网 →](https://platform.stepfun.com/docs/zh/step-plan/overview)');
lines.push('');
lines.push('---');
lines.push('');
lines.push('## 便宜用量 · Top 3');
lines.push('');
lines.push('旗舰模型换代很快，但"够用 + 量大"的需求没变。按当前榜单（2026-12-08）重新排出的 3 条路：');
lines.push('');
lines.push('**No.1 · OpenCode Go** — $10/月（≈¥72）。池内含 MiniMax M4（国内第1）与 Kimi K3.1 Pro（国内第2），$10 覆盖多家旗舰。');
lines.push(`- [官方订阅 OpenCode Go →](https://opencode.ai/go?ref=Z4S0MDY3TX)`);
lines.push('');
lines.push('**No.2 · MiniMax M Plan Go** — ¥49/月。M4（AA 47 分，国内第1）只走周额度，不受 5 小时限额；旧 Token Plan 已停止新售。');
lines.push(`- [官方订阅 MiniMax M Plan →](https://www.minimax.cn/m-plan)`);
lines.push('');
lines.push('**No.3 · MiniMax M Plan Explore** — ¥119/月。3 倍用量档，含 M4 与 H3 视频，适合连续跑长任务。');
lines.push(`- [官方订阅 MiniMax M Plan →](https://www.minimax.cn/m-plan)`);
lines.push('');
lines.push('---');
lines.push('');
lines.push('## 模型能力排名 Top 25');
lines.push('');
lines.push('| # | 模型 | 图 | 分数 |');
lines.push('|---|---|---|---|');
const top25 = [
  { name: 'Claude Fable 5.2 (max)', score: 65, flag: '🇺🇸' },
  { name: 'GPT-6.2 Astra (max)', score: 62, flag: '🇺🇸' },
  { name: 'Gemini 4 Neon (xhigh)', score: 62, flag: '🇺🇸' },
  { name: 'Gemini 4 Carbon (high)', score: 60, flag: '🇺🇸' },
  { name: 'Claude Opus 5.5 (max)', score: 59, flag: '🇺🇸' },
  { name: 'GPT-6.2 Sol (max)', score: 57, flag: '🇺🇸' },
  { name: 'Claude Sonnet 5.5 (max)', score: 55, flag: '🇺🇸' },
  { name: 'Gemini 4 Hydrogen (xhigh)', score: 54, flag: '🇺🇸' },
  { name: 'GPT-6.1 Terra (max)', score: 51, flag: '🇺🇸' },
  { name: 'Gemini 4 Argon (high)', score: 51, flag: '🇺🇸' },
  { name: 'Muse Wonder Full (max)', score: 50, flag: '🇺🇸' },
  { name: 'MiniMax-M4', score: 47, flag: '🇨🇳', cn: true },
  { name: 'Kimi K3.1 Pro', score: 47, flag: '🇨🇳', cn: true },
  { name: 'Muse Wonder (max)', score: 44, flag: '🇺🇸' },
  { name: 'Qwen4 Max', score: 43, flag: '🇨🇳', cn: true },
  { name: 'GLM-5.4', score: 42, flag: '🇨🇳', cn: true },
  { name: 'Step 5', score: 40, flag: '🇨🇳', cn: true },
  { name: 'Amazon Ergo', score: 38, flag: '🇺🇸' },
  { name: 'Claude Haiku 5.5 (max)', score: 37, flag: '🇺🇸' },
  { name: 'Muse Ember (max)', score: 36, flag: '🇺🇸' },
  { name: 'Grok 4.7 (xhigh)', score: 35, flag: '🇺🇸' },
  { name: 'Tencent Hy4', score: 35, flag: '🇨🇳', cn: true },
  { name: 'Ling 3.2 Flash', score: 33, flag: '🇨🇳', cn: true },
  { name: 'DeepSeek V4.1 Flash 1017', score: 32, flag: '🇨🇳', cn: true },
  { name: 'ERNIE 5.5 Flash Preview', score: 31, flag: '🇨🇳', cn: true },
];
const barMax = 30;
top25.forEach((m, i) => {
  const bar = '█'.repeat(Math.round((m.score / 65) * barMax));
  const nameStr = m.cn ? `**${m.flag} ${m.name}**` : `${m.flag} ${m.name}`;
  lines.push(`| ${i + 1} | ${nameStr} | ${bar} | ${m.score} |`);
});
lines.push('');
lines.push('> 取每个模型的最高分档位（max / xhigh 等）。来源：[Artificial Analysis](https://artificialanalysis.ai/leaderboards/models) Intelligence Index（2026-12-08）');
lines.push('');
lines.push('---');
lines.push('');
lines.push('## 多维排名');
lines.push('');
lines.push('参考 [arena.ai Agent Leaderboard](https://arena.ai/leaderboard/agent) 的多信号排名方法，每个维度独立排序。');
lines.push('');
lines.push('### 综合排名 TOP 6');
lines.push('');
lines.push('| # | 平台 · 套餐 | 月费 | 综合分 | 能力分 | 价格分 | 用量分 | 体验加分 |');
lines.push('|---|---|---|---|---|---|---|---|');
lines.push(...scored.slice(0, 6).map((p, i) =>
  `| ${i+1} | [${p.platform} · ${p.plan}](${p.affiliate_url || p.official_url}) | ${fmtPrice(p)} | ${p.total_score} | ${p.capa_pts} | ${p.price_pts} | ${p.quota_pts} | ${p.bonus_pts > 0 ? '+'+p.bonus_pts : '—'} |`
));
lines.push('');
lines.push('### 能力排名 TOP 6');
lines.push('');
lines.push('| # | 平台 · 套餐 | 月费 | 旗舰模型 | 能力分 |');
lines.push('|---|---|---|---|---|');
const capSorted = [...scored].sort((a, b) => b.capa_pts - a.capa_pts || a.total_score - b.total_score);
lines.push(...capSorted.slice(0, 6).map((p, i) =>
  `| ${i+1} | [${p.platform} · ${p.plan}](${p.affiliate_url || p.official_url}) | ${fmtPrice(p)} | ${p.model_flagship} | ${p.capa_pts} |`
));
lines.push('');
lines.push('### 性价比排名 TOP 6');
lines.push('');
lines.push('| # | 平台 · 套餐 | 月费 | 性价比分 | 能力分 | 价格分 |');
lines.push('|---|---|---|---|---|---|');
const valSorted = [...scored].sort((a, b) => {
  const va = b.capa_pts / cnyPrice(b) * 100; const vb = a.capa_pts / cnyPrice(a) * 100;
  return va - vb;
});
lines.push(...valSorted.slice(0, 6).map((p, i) => {
  const vs = (p.capa_pts / cnyPrice(p) * 100).toFixed(1);
  return `| ${i+1} | [${p.platform} · ${p.plan}](${p.affiliate_url || p.official_url}) | ${fmtPrice(p)} | ${vs} | ${p.capa_pts} | ${p.price_pts} |`;
}));
lines.push('');
lines.push('### 体验排名 TOP 6');
lines.push('');
lines.push('| # | 平台 · 套餐 | 月费 | 体验加分 | 模型数 | 难度 | 首月优惠 |');
lines.push('|---|---|---|---|---|---|---|');
const expSorted = [...scored].sort((a, b) => b.bonus_pts - a.bonus_pts);
lines.push(...expSorted.slice(0, 6).map((p, i) =>
  `| ${i+1} | [${p.platform} · ${p.plan}](${p.affiliate_url || p.official_url}) | ${fmtPrice(p)} | +${p.bonus_pts} | ${(p.models||[]).length} | ${p.purchase_difficulty === 'easy' ? '简单' : p.purchase_difficulty === 'normal' ? '一般' : '困难'} | ${p.note?.includes('首月') ? '是' : '否'} |`
));
lines.push('');
lines.push(`> 完整多维排名见 [codingplanguide.com/leaderboard](https://codingplanguide.com/leaderboard)`);
lines.push('');
lines.push('---');
lines.push('');
lines.push('## 评分方法');
lines.push('');
lines.push(`综合分 = 能力分×0.80 + 价格分×0.60 + 用量分×0.60 + 体验加分（满分100，加分上限20）。能力分梯队：国内第1=50、第2=25、第3=10、第4=5。价格分线性：50×(1−价格/¥150)。用量分线性：(月请求/200000)×50。体验加分：基于模型池大小、购买难度、首月优惠、厂商多样性等，上限20分。详见 [/method](https://codingplanguide.com/method)。`);
lines.push('');
lines.push('## 中立声明');
lines.push('');
lines.push('数据以官方公布为准。');
lines.push('');
lines.push('---');
lines.push('');
lines.push('## English TL;DR');
lines.push('');
lines.push(`**Coding Plan Guide** is a weekly-updated, formula-ranked buyer's guide for AI coding subscriptions in China — ${scored.length} plans from Zhipu GLM, Aliyun Bailian (Qwen), Volcengine Ark, Xiaomi MiMo, StepFun, MiniMax, iFlytek, Baidu, OpenCode and more. Ranking formula: capability×0.80 + price×0.60 + quota×0.60 + experience bonus (max 100). No pay-to-rank, no editorial overrides.`);
lines.push('');
lines.push('Top value picks right now:');
featured.slice(0, 3).forEach((p, i) => {
  lines.push(`${i + 1}. **${p.platform} · ${p.plan}** — ${fmtPrice(p)}/mo. ${p.model_flagship || ''} (AA Intelligence Index ${p.capability_score}). Score ${p.total_score}.`);
});
lines.push('');
lines.push(`Live site: [codingplanguide.com](https://codingplanguide.com) (hosted on GitHub Pages)`);
lines.push('');
lines.push('## License');
lines.push('');
lines.push('CC BY 4.0');
const readme = lines.join('\n');
writeFileSync(join(root, 'README.md'), readme, 'utf8');
console.log(`[gen:readme] README.md 已生成，${featured.length} 条 featured。`);
