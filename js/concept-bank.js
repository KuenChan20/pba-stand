'use strict';
(function (root) {
  const _store = Object.create(null);

  function register(sid, topicId, list) {
    if (!sid || !topicId || !Array.isArray(list)) return;
    if (!_store[sid]) _store[sid] = Object.create(null);
    _store[sid][topicId] = list.map((item, idx) => {
      const en = typeof item.q === 'string' ? item.q : (item.q && item.q.en) || '';
      const rawOpts = Array.isArray(item.options) ? item.options : [];
      const options = rawOpts.map(o => (typeof o === 'string' ? { en: o } : { en: (o && o.en) || '' }));
      const ans = Number(item.answer);
      return {
        qid: item.qid || `${topicId}-q${idx + 1}`,
        group: item.group || '',
        type: 'concept',
        topic: topicId,
        q: { en },
        options,
        answer: Number.isInteger(ans) ? ans : 0,
      };
    });
  }

  function getQuestions(sid, topicId) {
    const bucket = _store[sid];
    if (!bucket) return [];
    if (topicId) return (bucket[topicId] || []).slice();
    const out = [];
    for (const tid of Object.keys(bucket)) {
      for (const q of bucket[tid]) out.push(q);
    }
    return out;
  }

  function reset() {
    for (const k of Object.keys(_store)) delete _store[k];
  }

  function listTopicIds(sid) {
    return _store[sid] ? Object.keys(_store[sid]) : [];
  }

  const api = { register, reset, getQuestions, listTopicIds };
  root.PBAConcept = api;
  if (typeof window !== 'undefined') window.PBAConcept = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
