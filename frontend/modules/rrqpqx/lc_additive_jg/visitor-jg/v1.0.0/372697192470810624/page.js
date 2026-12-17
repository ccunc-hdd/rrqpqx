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
const _hoisted_14 = { class: "tg" };
const _hoisted_15 = { class: "ln" };
const _hoisted_16 = { class: "ln" };
const _hoisted_17 = { class: "ln" };
const _hoisted_18 = {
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
const additiveCnt=computed(()=>list.value.filter(x=>x.notice_type==='添加剂使用').length);
const wasteCnt=computed(()=>list.value.filter(x=>x.notice_type==='餐厨废弃物').length);
const filtered=computed(()=>{
  let a=list.value;
  if(tab.value==='additive') a=a.filter(x=>x.notice_type==='添加剂使用');
  if(tab.value==='waste') a=a.filter(x=>x.notice_type==='餐厨废弃物');
  if(kw.value) a=a.filter(x=>(x.item_name||'').includes(kw.value)||(x.used_in||'').includes(kw.value));
  return a });
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const r=await request({url:'/api/lc/data-service/api_jg_public_notice',method:'post',data:{pageNum:1,pageSize:100}});list.value=rowsOf(r);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[4] || (_cache[4] = createElementVNode("div", { class: "ht" }, "后厨公示", -1)),
        _cache[5] || (_cache[5] = createElementVNode("div", { class: "hs" }, "食品添加剂使用与餐厨废弃物去向（内部过程记录不在公示范围）", -1)),
        createElementVNode("div", _hoisted_4, [
          withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((kw).value = $event)),
            class: "si",
            placeholder: "添加剂 / 收运单位",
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
          createElementVNode("b", null, toDisplayString(additiveCnt.value), 1),
          _cache[6] || (_cache[6] = createElementVNode("span", null, "添加剂记录", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("b", null, toDisplayString(wasteCnt.value), 1),
          _cache[7] || (_cache[7] = createElementVNode("span", null, "废弃物记录", -1))
        ]),
        createElementVNode("div", _hoisted_9, [
          createElementVNode("b", null, toDisplayString(list.value.length), 1),
          _cache[8] || (_cache[8] = createElementVNode("span", null, "公示条数", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_10, [
        createElementVNode("div", {
          class: normalizeClass(["tb", {on:tab.value==='all'}]),
          onClick: _cache[1] || (_cache[1] = $event => (tab.value='all'))
        }, "全部", 2),
        createElementVNode("div", {
          class: normalizeClass(["tb", {on:tab.value==='additive'}]),
          onClick: _cache[2] || (_cache[2] = $event => (tab.value='additive'))
        }, "添加剂", 2),
        createElementVNode("div", {
          class: normalizeClass(["tb", {on:tab.value==='waste'}]),
          onClick: _cache[3] || (_cache[3] = $event => (tab.value='waste'))
        }, "废弃物", 2)
      ]),
      createElementVNode("div", _hoisted_11, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(filtered.value, (r, i) => {
          return (openBlock(), createElementBlock("div", {
            key: i,
            class: "cd"
          }, [
            createElementVNode("div", _hoisted_12, [
              createElementVNode("span", _hoisted_13, toDisplayString(r.item_name), 1),
              createElementVNode("span", _hoisted_14, toDisplayString(r.notice_type), 1)
            ]),
            createElementVNode("div", _hoisted_15, "用途/去向：" + toDisplayString(r.used_in), 1),
            createElementVNode("div", _hoisted_16, "数量：" + toDisplayString(r.amount) + " " + toDisplayString(r.unit), 1),
            createElementVNode("div", _hoisted_17, "日期：" + toDisplayString(r.happen_date), 1)
          ]))
        }), 128))
      ]),
      (!filtered.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_18, "暂无公示记录"))
        : createCommentVNode("", true),
      _cache[9] || (_cache[9] = createElementVNode("div", { class: "nt" }, [
        createElementVNode("div", { class: "ntt" }, "公示说明"),
        createElementVNode("p", null, "1. 公示食品添加剂的品种、用途与用量，以及餐厨废弃物与废弃油脂的收运单位与去向。"),
        createElementVNode("p", null, "2. 不公示关键控制点原始记录、留样照片等内部过程信息。"),
        createElementVNode("p", null, "3. 信息由学校每日维护，发现异常可向学校或教育行政部门反映。")
      ], -1))
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-65b92196"]]);

export { Page, Page as default };
