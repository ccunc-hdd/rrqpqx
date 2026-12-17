const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, withDirectives, withKeys, vModelText, toDisplayString, normalizeClass, Fragment, renderList, createCommentVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_10 = { class: "tabs" };
const _hoisted_11 = { class: "grid" };
const _hoisted_12 = { class: "ct" };
const _hoisted_13 = { class: "nm" };
const _hoisted_14 = { class: "ln" };
const _hoisted_15 = { class: "ln" };
const _hoisted_16 = { class: "ln" };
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

const kw=ref(''); const list=ref([]); const tab=ref('all');
const events=computed(()=>list.value.filter(x=>x.notice_type==='事件进展'));
const drills=computed(()=>list.value.filter(x=>x.notice_type==='演练情况'));
const plans=computed(()=>list.value.filter(x=>x.notice_type==='应急预案'));
const filtered=computed(()=>{
  let a=list.value;
  if(tab.value==='event') a=events.value;
  if(tab.value==='drill') a=drills.value;
  if(tab.value==='plan') a=plans.value;
  if(kw.value) a=a.filter(x=>(x.item_name||'').includes(kw.value)||(x.detail||'').includes(kw.value));
  return a});
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const r=await request({url:'/api/lc/data-service/api_yj_public_notice',method:'post',data:{pageNum:1,pageSize:100}});list.value=rowsOf(r);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[5] || (_cache[5] = createElementVNode("div", { class: "ht" }, "应急公示", -1)),
        _cache[6] || (_cache[6] = createElementVNode("div", { class: "hs" }, "事件等级与处置进展 · 演练开展情况 · 应急预案与电话（患者信息与调查细节不公开）", -1)),
        createElementVNode("div", _hoisted_4, [
          withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((kw).value = $event)),
            class: "si",
            placeholder: "关键词",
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
          createElementVNode("b", null, toDisplayString(events.value.length), 1),
          _cache[7] || (_cache[7] = createElementVNode("span", null, "事件公示", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("b", null, toDisplayString(drills.value.length), 1),
          _cache[8] || (_cache[8] = createElementVNode("span", null, "演练公示", -1))
        ]),
        createElementVNode("div", _hoisted_9, [
          createElementVNode("b", null, toDisplayString(plans.value.length), 1),
          _cache[9] || (_cache[9] = createElementVNode("span", null, "预案公示", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_10, [
        createElementVNode("div", {
          class: normalizeClass(["tb", {on:tab.value==='all'}]),
          onClick: _cache[1] || (_cache[1] = $event => (tab.value='all'))
        }, "全部", 2),
        createElementVNode("div", {
          class: normalizeClass(["tb", {on:tab.value==='event'}]),
          onClick: _cache[2] || (_cache[2] = $event => (tab.value='event'))
        }, "事件进展", 2),
        createElementVNode("div", {
          class: normalizeClass(["tb", {on:tab.value==='drill'}]),
          onClick: _cache[3] || (_cache[3] = $event => (tab.value='drill'))
        }, "演练", 2),
        createElementVNode("div", {
          class: normalizeClass(["tb", {on:tab.value==='plan'}]),
          onClick: _cache[4] || (_cache[4] = $event => (tab.value='plan'))
        }, "预案", 2)
      ]),
      createElementVNode("div", _hoisted_11, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(filtered.value, (r, i) => {
          return (openBlock(), createElementBlock("div", {
            key: i,
            class: "cd"
          }, [
            createElementVNode("div", _hoisted_12, [
              createElementVNode("span", _hoisted_13, toDisplayString(r.item_name), 1),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.level_tag==='重大'?'bad':(r.level_tag==='较大'?'wt':'')])
              }, toDisplayString(r.notice_type), 3)
            ]),
            createElementVNode("div", _hoisted_14, toDisplayString(r.detail), 1),
            createElementVNode("div", _hoisted_15, "状态：" + toDisplayString(r.status_tag), 1),
            createElementVNode("div", _hoisted_16, "日期：" + toDisplayString(r.happen_date), 1)
          ]))
        }), 128))
      ]),
      (!filtered.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_17, "暂无公示"))
        : createCommentVNode("", true),
      _cache[10] || (_cache[10] = createElementVNode("div", { class: "nt" }, [
        createElementVNode("div", { class: "ntt" }, "公示说明"),
        createElementVNode("p", null, "1. 公示事件等级与处置进展、演练开展情况、应急预案版本与应急电话。"),
        createElementVNode("p", null, "2. 患者姓名、症状细节、检测报告与责任认定不在公示范围，调查结论以官方发布为准。"),
        createElementVNode("p", null, "3. 如发现孩子就餐后不适，请立即联系学校应急电话并就医。")
      ], -1))
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-5932c15f"]]);

export { Page, Page as default };
