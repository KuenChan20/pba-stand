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

  function listTopicIds(sid) {
    return _store[sid] ? Object.keys(_store[sid]) : [];
  }

  function shuffleCopy(arr) {
    const out = (arr || []).slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  function withShuffledOptions(q) {
    if (!q || !Array.isArray(q.options) || q.options.length < 2) return q;
    const order = q.options.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = order[i]; order[i] = order[j]; order[j] = tmp;
    }
    return Object.assign({}, q, {
      options: order.map(i => q.options[i]),
      answer: order.indexOf(q.answer),
    });
  }

  function reset() {
    for (const sid of Object.keys(_store)) delete _store[sid];
  }

  const api = { register, getQuestions, listTopicIds, shuffleCopy, withShuffledOptions, reset };
  root.PBAConcept = api;
  if (typeof window !== 'undefined') window.PBAConcept = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
