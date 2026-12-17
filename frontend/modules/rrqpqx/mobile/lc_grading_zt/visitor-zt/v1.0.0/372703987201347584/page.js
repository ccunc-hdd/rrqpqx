const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, withDirectives, withKeys, vModelText, toDisplayString, Fragment, renderList, normalizeClass, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m" };
const _hoisted_2 = { class: "h" };
const _hoisted_3 = { class: "sr" };
const _hoisted_4 = { class: "st" };
const _hoisted_5 = { class: "s1" };
const _hoisted_6 = { class: "s1" };
const _hoisted_7 = { class: "l" };
const _hoisted_8 = { class: "ct" };
const _hoisted_9 = { class: "ln" };
const _hoisted_10 = { class: "ln" };
const _hoisted_11 = { class: "ln" };
const _hoisted_12 = {
  key: 0,
  class: "e"
};

// --- Browser Console & Prototype Safeguards ---

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const kw=ref(''); const list=ref([]);
const aCnt=computed(()=>list.value.filter(x=>x.grade==='A级').length);
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const r=await request({url:'/api/lc/data-service/api_zt_public_notice',method:'post',data:{schoolKeyword:kw.value||'ALL',pageNum:1,pageSize:100}});list.value=rowsOf(r);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[1] || (_cache[1] = createElementVNode("div", { class: "t" }, "主体责任公示", -1)),
      _cache[2] || (_cache[2] = createElementVNode("div", { class: "s" }, "量化分级 · 风险等级 · 隐患整改", -1)),
      createElementVNode("div", _hoisted_3, [
        withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((kw).value = $event)),
          class: "si",
          placeholder: "食堂名称",
          onKeyup: withKeys(load, ["enter"])
        }, null, 544), [
          [vModelText, kw.value]
        ]),
        createElementVNode("button", {
          class: "sb",
          onClick: load
        }, "查询")
      ])
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(list.value.length), 1),
        _cache[3] || (_cache[3] = createElementVNode("span", null, "公示食堂", -1))
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(aCnt.value), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "A 级", -1))
      ])
    ]),
    createElementVNode("div", _hoisted_7, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (r, i) => {
        return (openBlock(), createElementBlock("div", {
          key: i,
          class: "cd"
        }, [
          createElementVNode("div", _hoisted_8, [
            createElementVNode("b", null, toDisplayString(r.canteen_name), 1),
            createElementVNode("span", {
              class: normalizeClass(["g", r.grade==='A级'?'ok':(r.grade==='D级'?'bad':'')])
            }, toDisplayString(r.grade), 3)
          ]),
          createElementVNode("div", _hoisted_9, "风险等级：" + toDisplayString(r.risk_level), 1),
          createElementVNode("div", _hoisted_10, "评定日期：" + toDisplayString(r.grade_date), 1),
          createElementVNode("div", _hoisted_11, "隐患整改率：" + toDisplayString(r.rect_rate) + "%（" + toDisplayString(r.hazard_cnt) + " 项）", 1)
        ]))
      }), 128)),
      (!list.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_12, "暂无公示"))
        : createCommentVNode("", true)
    ]),
    _cache[5] || (_cache[5] = createElementVNode("div", { class: "nt" }, [
      createElementVNode("b", null, "公示说明"),
      createElementVNode("p", null, "公示分级、风险等级与整改率；责任人与现场照片不公开。")
    ], -1))
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-4e241f93"]]);

export { Page, Page as default };
