import { fileEvidence } from '../../scripts/image-evidence.mjs';

// Code-owned registry. Config selects an adapter, never arbitrary code or a shell.
// This initial adapter checks operator-supplied access receipts; it makes no call.
const manual = {
  probe(config, evidenceRoot) {
    const blockers = [];
    if (typeof config.actual_model_version !== 'string' || !config.actual_model_version.trim()) blockers.push('EXACT_MODEL_VERSION_UNVERIFIED');
    if (typeof config.actual_tool !== 'string' || !config.actual_tool.trim()) blockers.push('ACTUAL_IMAGE_TOOL_UNVERIFIED');
    if (config.image_generation !== true) blockers.push('IMAGE_GENERATION_UNVERIFIED');
    if (config.new_session_per_run !== true) blockers.push('SESSION_ISOLATION_UNVERIFIED');
    if (config.remaining_images < 8 || !Number.isInteger(config.remaining_images)) blockers.push('EIGHT_SINGLE_IMAGE_RUNS_NOT_AVAILABLE');
    if (config.incremental_cost_cny !== 0) blockers.push('ZERO_INCREMENTAL_COST_UNVERIFIED');
    if (!config.settings || typeof config.settings !== 'object' || Array.isArray(config.settings) || !Object.keys(config.settings).length) blockers.push('GENERATION_SETTINGS_UNVERIFIED');
    for (const name of ['model_evidence','quota_evidence','cost_evidence','session_evidence']) {
      try { fileEvidence(evidenceRoot, config[name]); }
      catch { blockers.push(name.toUpperCase() + '_MISSING_OR_INVALID'); }
    }
    return { status: blockers.length ? 'BLOCKED' : 'READY_FOR_MANUAL_RUN', blockers, runtime_compatibility_tested: false };
  },
};
const adapters = new Map([['manual-subscription', manual]]);
export function probeAdapters(configs, evidenceRoot) {
  if (!Array.isArray(configs) || !configs.length || new Set(configs.map(c => c.id)).size !== configs.length || configs.some(c => typeof c.id !== 'string' || !c.id.trim())) throw Error('Supply unique capability descriptor IDs');
  return { budget_cny: 0, provider_calls: 0, mode: 'image-generation-access-preflight', adapters: configs.map(config => ({ id: config.id, adapter: config.adapter, ...(adapters.get(config.adapter)?.probe(config, evidenceRoot) || {status:'BLOCKED',blockers:['ADAPTER_NOT_IMPLEMENTED'],runtime_compatibility_tested:false}) })) };
}
