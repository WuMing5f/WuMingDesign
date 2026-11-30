// Evidence admission only. No provider calls, network access or spending.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { inflateSync } from 'node:zlib';

export const PROTOCOL = 'image-prompt-single-pass-v3';
export const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');
export function canonical(value) {
  if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
  if (value && typeof value === 'object') return '{' + Object.keys(value).sort().map(k => JSON.stringify(k) + ':' + canonical(value[k])).join(',') + '}';
  return JSON.stringify(value);
}
const requireThat = (condition, message) => { if (!condition) throw Error(message); };
const text = value => typeof value === 'string' && value.trim().length > 0;
export function fileEvidence(root, reference) {
  requireThat(reference && text(reference.path) && /^[a-f0-9]{64}$/.test(reference.sha256), 'Evidence requires a relative path and SHA-256');
  requireThat(!path.isAbsolute(reference.path) && !reference.path.split(/[\\/]/).includes('..'), 'Evidence path must stay inside the run directory');
  const base = fs.realpathSync(root), file = fs.realpathSync(path.resolve(base, reference.path));
  requireThat(file.startsWith(base + path.sep), 'Evidence symlink escapes the run directory');
  const stat = fs.statSync(file);
  requireThat(stat.isFile() && stat.size > 0 && stat.size <= 50 * 1024 * 1024, 'Evidence file is empty, too large or not a regular file');
  const bytes = fs.readFileSync(file);
  requireThat(sha256(bytes) === reference.sha256, 'Evidence SHA-256 mismatch: ' + reference.path);
  return bytes;
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const b of bytes) { crc ^= b; for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0); }
  return (crc ^ 0xffffffff) >>> 0;
}
// Admit original, non-interlaced 8-bit PNGs. Other formats are explicitly unsupported,
// never converted behind the operator's back. Inspection still requires a human.
export function pngDimensions(bytes) {
  requireThat(bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])), 'Original image must be a PNG');
  let offset = 8, header, ended = false; const data = [];
  while (offset + 12 <= bytes.length) {
    const length = bytes.readUInt32BE(offset), end = offset + 12 + length;
    requireThat(end <= bytes.length, 'Truncated PNG chunk');
    const kind = bytes.toString('ascii', offset + 4, offset + 8);
    requireThat(crc32(bytes.subarray(offset + 4, end - 4)) === bytes.readUInt32BE(end - 4), 'PNG CRC mismatch');
    if (offset === 8) requireThat(kind === 'IHDR' && length === 13, 'PNG requires IHDR');
    if (kind === 'IHDR') { requireThat(!header && length === 13, 'Invalid PNG header'); header = bytes.subarray(offset + 8, end - 4); }
    if (kind === 'IDAT') data.push(bytes.subarray(offset + 8, end - 4));
    requireThat(kind !== 'acTL', 'Animated PNG is not a single image');
    offset = end;
    if (kind === 'IEND') { requireThat(length === 0 && offset === bytes.length, 'Invalid PNG end'); ended = true; break; }
  }
  requireThat(header && ended && data.length, 'Incomplete PNG');
  const width = header.readUInt32BE(0), height = header.readUInt32BE(4);
  const channels = {0:1,2:3,4:2,6:4}[header[9]];
  requireThat(width > 0 && height > 0 && width * height <= 20_000_000 && channels && header[8] === 8 && header[10] === 0 && header[11] === 0 && header[12] === 0, 'Unsupported PNG encoding or dimensions');
  const stride = width * channels + 1, size = stride * height;
  const pixels = inflateSync(Buffer.concat(data), { maxOutputLength: size });
  requireThat(pixels.length === size, 'PNG pixel data size mismatch');
  for (let row = 0; row < height; row++) requireThat(pixels[row * stride] <= 4, 'Invalid PNG scanline filter');
  return { width, height };
}

export function sealPlan(plan) {
  const { plan_sha256, ...body } = plan;
  return { ...body, plan_sha256: sha256(canonical(body)) };
}

export function summarizeEvidence(plan, results, review, evidenceRoot) {
  requireThat(plan.protocol === PROTOCOL, 'Protocol v3 required; preserve old evidence and regenerate unexecuted plans, never silently migrate');
  requireThat(plan.plan_sha256 === sealPlan(plan).plan_sha256, 'Plan hash mismatch');
  requireThat(plan.budget?.max_new_spend_cny === 0, 'This pilot only permits zero incremental spend');
  requireThat(Array.isArray(plan.runs) && plan.runs.length > 0 && Array.isArray(results) && Array.isArray(review.pairs), 'Invalid plan/results/review');
  const known = new Map(), pairs = new Map();
  for (const run of plan.runs) {
    requireThat(!known.has(run.blind_id) && ['A','B'].includes(run.arm) && text(run.model_id) && text(run.model) && text(run.host), 'Invalid or duplicate planned run');
    requireThat(sha256(run.input) === run.input_sha256, 'Planned prompt hash mismatch');
    known.set(run.blind_id, run);
    const pair = pairs.get(run.pair_id) || []; pair.push(run); pairs.set(run.pair_id, pair);
  }
  for (const pair of pairs.values()) requireThat(pair.length === 2 && new Set(pair.map(r => r.arm)).size === 2 && pair.every(r => r.model_id === pair[0].model_id && r.model === pair[0].model && r.host === pair[0].host && r.aspect === pair[0].aspect && r.brief_id === pair[0].brief_id && r.repeat === pair[0].repeat), 'Plan must contain matched A/B pairs');
  const res = new Map(), sessions = new Set();
  const out = { protocol: PROTOCOL, mode: 'prompt-only', planned: known.size, not_run:0, success:0, failed:0, unsupported:0, verified_images:0, quality_failures:0, incremental_cost_cny:0, paired_preferences:{A:0,B:0,tie:0,unreviewed_or_ineligible:0}, by_model:{}, release_ready:false };
  for (const row of results) {
    const run = known.get(row.blind_id);
    requireThat(run && !res.has(row.blind_id) && ['NOT_RUN','SUCCESS','FAILED','UNSUPPORTED'].includes(row.status), 'Invalid or duplicate result row');
    requireThat(row.plan_sha256 === plan.plan_sha256, 'Result belongs to another plan');
    if (row.status === 'SUCCESS' || row.actual_attempts > 0) {
      requireThat(Number.isInteger(row.actual_attempts) && row.actual_attempts >= 1 && Number.isFinite(row.latency_ms) && row.latency_ms >= 0, 'Executed run needs actual attempts and elapsed time');
      requireThat(row.cost && row.cost.incremental_cny === 0 && Number.isFinite(row.cost.amount) && row.cost.amount >= 0 && text(row.cost.currency), 'Executed run needs a verified zero-incremental cost record');
      fileEvidence(evidenceRoot, row.cost.evidence);
      fileEvidence(evidenceRoot, row.execution_evidence);
    }
    if (row.status === 'SUCCESS') {
      requireThat(row.actual_model_version === run.model && text(row.actual_tool), 'Actual model must match the planned exact version and include the actual tool');
      requireThat(row.actual_attempts === 1 && row.output_kind === 'single_image' && row.isolated_session === true && text(row.session_id) && !sessions.has(row.session_id), 'Single-pass outputs require distinct isolated session IDs');
      requireThat(typeof row.brief_pass === 'boolean' && Array.isArray(row.critical_defects) && row.settings && typeof row.settings === 'object' && !Array.isArray(row.settings) && Object.keys(row.settings).length > 0, 'Missing quality assessment or actual settings');
      fileEvidence(evidenceRoot, row.model_evidence);
      fileEvidence(evidenceRoot, row.session_evidence);
      requireThat(row.submitted_prompt?.sha256 === run.input_sha256, 'Submitted prompt must match frozen input');
      fileEvidence(evidenceRoot, row.submitted_prompt);
      const image = fileEvidence(evidenceRoot, { path: row.output_path, sha256: row.output_sha256 });
      const { width, height } = pngDimensions(image);
      requireThat(row.width === width && row.height === height, 'Recorded dimensions differ from the original image');
      const [a,b] = run.aspect.split(':').map(Number);
      // Up to one pixel rounding on either dimension; never crop an original to pass.
      requireThat(a > 0 && b > 0 && Math.abs(width * b - height * a) <= Math.max(a,b) && row.actual_aspect === run.aspect, 'Actual image aspect differs from the requested aspect');
      requireThat(row.evidence_kind === 'formal' && row.operator_verified === true, 'Only operator-verified formal evidence is admitted; synthetic/exploratory assets stay separate');
      sessions.add(row.session_id); out.verified_images++;
      if (!row.brief_pass || row.critical_defects.length) out.quality_failures++;
    }
    if (row.status === 'FAILED' || row.status === 'UNSUPPORTED') requireThat(text(row.failure_reason), 'Failed/unsupported runs require a reason');
    out[row.status.toLowerCase()]++; res.set(row.blind_id, row);
  }
  requireThat(res.size === known.size, 'Every planned run needs a result row, including NOT_RUN');
  requireThat(review.plan_sha256 === plan.plan_sha256, 'Review belongs to another plan');
  const rev = new Map();
  for (const item of review.pairs) {
    const pair = pairs.get(item.pair_id);
    requireThat(pair && !rev.has(item.pair_id) && [null,'left','right','tie'].includes(item.preference), 'Invalid or duplicate review row');
    requireThat(new Set([item.left_id,item.right_id]).size === 2 && pair.every(r => [item.left_id,item.right_id].includes(r.blind_id)), 'Review image mapping does not match the planned pair');
    if (item.preference !== null) requireThat(text(review.reviewer_id) && review.blinded === true && review.independent_of_operator === true && text(item.notes), 'A scored review requires an identified independent blind reviewer and observations');
    rev.set(item.pair_id,item);
  }
  requireThat(rev.size === pairs.size, 'Every planned pair needs a review row');
  for (const [pairId,pair] of pairs) {
    const rows = pair.map(r => res.get(r.blind_id)), item = rev.get(pairId);
    const group = out.by_model[pair[0].model_id] ??= {A:0,B:0,tie:0,unreviewed_or_ineligible:0};
    let key = 'unreviewed_or_ineligible';
    if (item.preference && rows.every(r => r.status === 'SUCCESS') && rows[0].actual_tool === rows[1].actual_tool && canonical(rows[0].settings) === canonical(rows[1].settings)) key = item.preference === 'tie' ? 'tie' : pair.find(r => r.blind_id === item[item.preference + '_id']).arm;
    out.paired_preferences[key]++; group[key]++;
  }
  return out;
}
