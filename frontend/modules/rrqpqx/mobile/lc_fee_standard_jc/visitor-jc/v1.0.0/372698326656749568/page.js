const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, withDirectives, withKeys, vModelText, toDisplayString, normalizeClass, Fragment, renderList, createCommentVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_7 = { class: "tb" };
const _hoisted_8 = { class: "l" };
const _hoisted_9 = { class: "ct" };
const _hoisted_10 = { class: "g" };
const _hoisted_11 = { class: "ln" };
const _hoisted_12 = { class: "ln" };
const _hoisted_13 = { class: "ln" };
const _hoisted_14 = {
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
const kw=ref(''); const list=ref([]); const tab=ref('all');
const fee=computed(()=>list.value.filter(x=>x.notice_type==='餐费标准').length);
const sub=computed(()=>list.value.filter(x=>x.notice_type==='营养改善补助').length);
const filtered=computed(()=>{
  let a=list.value;
  if(tab.value==='fee') a=a.filter(x=>x.notice_type==='餐费标准');
  if(tab.value==='sub') a=a.filter(x=>x.notice_type==='营养改善补助');
  if(tab.value==='w') a=a.filter(x=>x.notice_type==='反食品浪费');
  if(kw.value) a=a.filter(x=>(x.item_name||'').includes(kw.value)||(x.detail||'').includes(kw.value));
  return a});
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const r=await request({url:'/api/lc/data-service/api_jc_public_notice',method:'post',data:{pageNum:1,pageSize:100}});list.value=rowsOf(r);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "就餐公示", -1)),
      _cache[6] || (_cache[6] = createElementVNode("div", { class: "s" }, "餐费标准 · 营养改善补助 · 反食品浪费", -1)),
      createElementVNode("div", _hoisted_3, [
        withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((kw).value = $event)),
          class: "si",
          placeholder: "项目或政策",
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
        createElementVNode("b", null, toDisplayString(fee.value), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "餐费标准", -1))
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(sub.value), 1),
        _cache[8] || (_cache[8] = createElementVNode("span", null, "补助政策", -1))
      ])
    ]),
    createElementVNode("div", _hoisted_7, [
      createElementVNode("div", {
        class: normalizeClass(["tt", {on:tab.value==='all'}]),
        onClick: _cache[1] || (_cache[1] = $event => (tab.value='all'))
      }, "全部", 2),
      createElementVNode("div", {
        class: normalizeClass(["tt", {on:tab.value==='fee'}]),
        onClick: _cache[2] || (_cache[2] = $event => (tab.value='fee'))
      }, "餐费", 2),
      createElementVNode("div", {
        class: normalizeClass(["tt", {on:tab.value==='sub'}]),
        onClick: _cache[3] || (_cache[3] = $event => (tab.value='sub'))
      }, "补助", 2),
      createElementVNode("div", {
        class: normalizeClass(["tt", {on:tab.value==='w'}]),
        onClick: _cache[4] || (_cache[4] = $event => (tab.value='w'))
      }, "反浪费", 2)
    ]),
    createElementVNode("div", _hoisted_8, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(filtered.value, (r, i) => {
        return (openBlock(), createElementBlock("div", {
          key: i,
          class: "cd"
        }, [
          createElementVNode("div", _hoisted_9, [
            createElementVNode("b", null, toDisplayString(r.item_name), 1),
            createElementVNode("span", _hoisted_10, toDisplayString(r.notice_type), 1)
          ]),
          createElementVNode("div", _hoisted_11, toDisplayString(r.detail), 1),
          createElementVNode("div", _hoisted_12, "金额/数量：" + toDisplayString(r.amount), 1),
          createElementVNode("div", _hoisted_13, "日期：" + toDisplayString(r.happen_date), 1)
        ]))
      }), 128)),
      (!filtered.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_14, "暂无公示"))
        : createCommentVNode("", true)
    ]),
    _cache[9] || (_cache[9] = createElementVNode("div", { class: "nt" }, [
      createElementVNode("b", null, "公示说明"),
      createElementVNode("p", null, "公示餐费标准与退费办法、补助与资金使用、反浪费成效；个人消费与欠费不在公示范围。")
    ], -1))
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-5015aafd"]]);

export { Page, Page as default };
