const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, withDirectives, withKeys, vModelText, toDisplayString, Fragment, renderList, createCommentVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_11 = ["onClick"];
const _hoisted_12 = { class: "ct" };
const _hoisted_13 = { class: "nm" };
const _hoisted_14 = { class: "tg" };
const _hoisted_15 = { class: "ln" };
const _hoisted_16 = { class: "ln" };
const _hoisted_17 = { class: "ft" };
const _hoisted_18 = {
  key: 0,
  class: "ep"
};
const _hoisted_19 = {
  key: 0,
  class: "mk"
};
const _hoisted_20 = { class: "md" };
const _hoisted_21 = { class: "mh" };
const _hoisted_22 = { class: "mb" };
const _hoisted_23 = { class: "dr" };
const _hoisted_24 = { class: "dr" };
const _hoisted_25 = { class: "dr" };
const _hoisted_26 = { class: "dr" };
const _hoisted_27 = { class: "dr" };
const _hoisted_28 = { class: "dr" };
const _hoisted_29 = { class: "mf" };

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

const kw=ref(''); const list=ref([]); const dlg=ref(false); const cur=ref({});
const cateCnt=computed(()=>new Set(list.value.map(x=>x.food_category)).size);
const bidCnt=computed(()=>list.value.filter(x=>x.bid_status).length);
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const r=await request({url:'/api/lc/data-service/api_cg_public_supplier',method:'post',data:{schoolKeyword:kw.value||'ALL',pageNum:1,pageSize:100}});list.value=rowsOf(r);}
function openDetail(s){cur.value=s;dlg.value=true;}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[3] || (_cache[3] = createElementVNode("div", { class: "ht" }, "学校食材供应商公示", -1)),
        _cache[4] || (_cache[4] = createElementVNode("div", { class: "hs" }, "查看合格供应商资质、供应品类与集中采购中标单位及协议价（不展示单笔采购价）", -1)),
        createElementVNode("div", _hoisted_4, [
          withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((kw).value = $event)),
            class: "si",
            placeholder: "供应商或品类",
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
          _cache[5] || (_cache[5] = createElementVNode("span", null, "合格供应商", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("b", null, toDisplayString(cateCnt.value), 1),
          _cache[6] || (_cache[6] = createElementVNode("span", null, "供应品类", -1))
        ]),
        createElementVNode("div", _hoisted_9, [
          createElementVNode("b", null, toDisplayString(bidCnt.value), 1),
          _cache[7] || (_cache[7] = createElementVNode("span", null, "在执行集采", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_10, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (s) => {
          return (openBlock(), createElementBlock("div", {
            key: s.supplier_name,
            class: "cd",
            onClick: $event => (openDetail(s))
          }, [
            createElementVNode("div", _hoisted_12, [
              createElementVNode("span", _hoisted_13, toDisplayString(s.supplier_name), 1),
              createElementVNode("span", _hoisted_14, toDisplayString(s.food_category), 1)
            ]),
            createElementVNode("div", _hoisted_15, "许可证：" + toDisplayString(s.license_no), 1),
            createElementVNode("div", _hoisted_16, "有效期至：" + toDisplayString(s.license_expire), 1),
            createElementVNode("div", _hoisted_17, [
              createElementVNode("span", null, "集采：" + toDisplayString(s.win_supplier || '—'), 1),
              _cache[8] || (_cache[8] = createElementVNode("span", { class: "lk" }, "查看", -1))
            ])
          ], 8, _hoisted_11))
        }), 128))
      ]),
      (!list.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_18, "未找到供应商"))
        : createCommentVNode("", true),
      _cache[9] || (_cache[9] = createElementVNode("div", { class: "nt" }, [
        createElementVNode("div", { class: "ntt" }, "公示说明"),
        createElementVNode("p", null, "1. 仅公示状态为\"合格\"且证照在有效期内的供应商；证照过期或已退出不在此公示。"),
        createElementVNode("p", null, "2. 协议价为集中采购中标价格，单笔采购成交价属商业信息，不对外公开。"),
        createElementVNode("p", null, "3. 如发现资质信息有误，可向学校或教育行政部门反映。")
      ], -1))
    ]),
    (dlg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_19, [
          createElementVNode("div", _hoisted_20, [
            createElementVNode("div", _hoisted_21, [
              createElementVNode("span", null, toDisplayString(cur.value.supplier_name), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[1] || (_cache[1] = $event => (dlg.value=false))
              }, "×")
            ]),
            createElementVNode("div", _hoisted_22, [
              createElementVNode("div", _hoisted_23, [
                _cache[10] || (_cache[10] = createElementVNode("span", null, "供应品类", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.food_category), 1)
              ]),
              createElementVNode("div", _hoisted_24, [
                _cache[11] || (_cache[11] = createElementVNode("span", null, "许可证号", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.license_no), 1)
              ]),
              createElementVNode("div", _hoisted_25, [
                _cache[12] || (_cache[12] = createElementVNode("span", null, "有效期至", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.license_expire), 1)
              ]),
              createElementVNode("div", _hoisted_26, [
                _cache[13] || (_cache[13] = createElementVNode("span", null, "集采中标", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.win_supplier || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_27, [
                _cache[14] || (_cache[14] = createElementVNode("span", null, "协议价", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.win_price || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_28, [
                _cache[15] || (_cache[15] = createElementVNode("span", null, "批次状态", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.bid_status || '—'), 1)
              ])
            ]),
            createElementVNode("div", _hoisted_29, [
              createElementVNode("button", {
                class: "btn",
                onClick: _cache[2] || (_cache[2] = $event => (dlg.value=false))
              }, "关闭")
            ])
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9532bf99"]]);

export { Page, Page as default };
