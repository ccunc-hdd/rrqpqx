const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, withDirectives, withKeys, vModelText, toDisplayString, Fragment, renderList, normalizeClass, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "vs" };
const _hoisted_2 = { class: "hero" };
const _hoisted_3 = { class: "hi" };
const _hoisted_4 = { class: "sr" };
const _hoisted_5 = { class: "bd" };
const _hoisted_6 = { class: "st" };
const _hoisted_7 = { class: "s1" };
const _hoisted_8 = { class: "s1" };
const _hoisted_9 = { class: "s1" };
const _hoisted_10 = { class: "grid" };
const _hoisted_11 = { class: "ct" };
const _hoisted_12 = { class: "nm" };
const _hoisted_13 = { class: "ln" };
const _hoisted_14 = { class: "ln" };
const _hoisted_15 = { class: "ln" };
const _hoisted_16 = { class: "ft" };
const _hoisted_17 = {
  key: 0,
  class: "ep"
};

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
// --- Browser Console & Prototype Safeguards ---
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

const kw=ref(''); const list=ref([]);
const aCnt=computed(()=>list.value.filter(x=>x.grade==='A级').length);
const avgRate=computed(()=>list.value.length?Math.round(list.value.reduce((s,x)=>s+Number(x.rect_rate||0),0)/list.value.length):0);
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const r=await request({url:'/api/lc/data-service/api_zt_public_notice',method:'post',data:{schoolKeyword:kw.value||'ALL',pageNum:1,pageSize:100}});list.value=rowsOf(r);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[1] || (_cache[1] = createElementVNode("div", { class: "ht" }, "主体责任公示", -1)),
        _cache[2] || (_cache[2] = createElementVNode("div", { class: "hs" }, "食堂量化分级等级、风险等级与隐患整改情况（不公开责任人与现场照片）", -1)),
        createElementVNode("div", _hoisted_4, [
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
      ])
    ]),
    createElementVNode("div", _hoisted_5, [
      createElementVNode("div", _hoisted_6, [
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(list.value.length), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "公示食堂", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("b", null, toDisplayString(aCnt.value), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "A 级食堂", -1))
        ]),
        createElementVNode("div", _hoisted_9, [
          createElementVNode("b", null, toDisplayString(avgRate.value) + "%", 1),
          _cache[5] || (_cache[5] = createElementVNode("span", null, "隐患整改率", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_10, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (r, i) => {
          return (openBlock(), createElementBlock("div", {
            key: i,
            class: "cd"
          }, [
            createElementVNode("div", _hoisted_11, [
              createElementVNode("span", _hoisted_12, toDisplayString(r.canteen_name), 1),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.grade==='A级'?'ok':(r.grade==='D级'?'bad':'')])
              }, toDisplayString(r.grade), 3)
            ]),
            createElementVNode("div", _hoisted_13, "风险等级：" + toDisplayString(r.risk_level), 1),
            createElementVNode("div", _hoisted_14, "评定日期：" + toDisplayString(r.grade_date), 1),
            createElementVNode("div", _hoisted_15, "隐患整改率：" + toDisplayString(r.rect_rate) + "%", 1),
            createElementVNode("div", _hoisted_16, [
              createElementVNode("span", null, "隐患 " + toDisplayString(r.hazard_cnt) + " 项", 1),
              _cache[6] || (_cache[6] = createElementVNode("span", { class: "lk" }, "整改情况", -1))
            ])
          ]))
        }), 128))
      ]),
      (!list.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_17, "暂无公示"))
        : createCommentVNode("", true),
      _cache[7] || (_cache[7] = createElementVNode("div", { class: "nt" }, [
        createElementVNode("div", { class: "ntt" }, "公示说明"),
        createElementVNode("p", null, "1. 公示食堂量化分级等级、风险等级、评定日期与隐患整改率。"),
        createElementVNode("p", null, "2. 隐患责任人与现场照片、日管控原始记录不在公示范围，监管检查时按权限调阅。"),
        createElementVNode("p", null, "3. 等级与监督检查频次挂钩：高风险食堂检查更频。")
      ], -1))
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-48e4c51f"]]);

export { Page, Page as default };
