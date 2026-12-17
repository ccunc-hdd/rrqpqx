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
const _hoisted_17 = { class: "ln" };
const _hoisted_18 = { class: "ft" };
const _hoisted_19 = {
  key: 0,
  class: "ep"
};
const _hoisted_20 = {
  key: 0,
  class: "mk"
};
const _hoisted_21 = { class: "md" };
const _hoisted_22 = { class: "mh" };
const _hoisted_23 = { class: "mb" };
const _hoisted_24 = { class: "dr" };
const _hoisted_25 = { class: "dr" };
const _hoisted_26 = { class: "dr" };
const _hoisted_27 = { class: "dr" };
const _hoisted_28 = { class: "dr" };
const _hoisted_29 = { class: "dr" };
const _hoisted_30 = { class: "mf" };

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
const itemCnt=computed(()=>new Set(list.value.map(x=>x.item_name)).size);
const fullRate=computed(()=>list.value.length?Math.round(list.value.filter(x=>x.trace_status==='链路完整').length*100/list.value.length):0);
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const r=await request({url:'/api/lc/data-service/api_ys_public_trace',method:'post',data:{schoolKeyword:kw.value||'ALL',pageNum:1,pageSize:100}});list.value=rowsOf(r);}
function openDetail(t){cur.value=t;dlg.value=true;}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[3] || (_cache[3] = createElementVNode("div", { class: "ht" }, "食材溯源公示", -1)),
        _cache[4] || (_cache[4] = createElementVNode("div", { class: "hs" }, "扫码或检索批次，查看当日食材品类、产地、供应商与检疫检验信息（不展示采购价格）", -1)),
        createElementVNode("div", _hoisted_4, [
          withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((kw).value = $event)),
            class: "si",
            placeholder: "批次号 / 品类 / 供应商",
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
          _cache[5] || (_cache[5] = createElementVNode("span", null, "可溯源批次", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("b", null, toDisplayString(itemCnt.value), 1),
          _cache[6] || (_cache[6] = createElementVNode("span", null, "涉及品类", -1))
        ]),
        createElementVNode("div", _hoisted_9, [
          createElementVNode("b", null, toDisplayString(fullRate.value) + "%", 1),
          _cache[7] || (_cache[7] = createElementVNode("span", null, "链路完整率", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_10, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (t) => {
          return (openBlock(), createElementBlock("div", {
            key: t.batch_no,
            class: "cd",
            onClick: $event => (openDetail(t))
          }, [
            createElementVNode("div", _hoisted_12, [
              createElementVNode("span", _hoisted_13, toDisplayString(t.item_name), 1),
              createElementVNode("span", _hoisted_14, toDisplayString(t.trace_status), 1)
            ]),
            createElementVNode("div", _hoisted_15, "批次：" + toDisplayString(t.batch_no), 1),
            createElementVNode("div", _hoisted_16, "产地：" + toDisplayString(t.origin || '—'), 1),
            createElementVNode("div", _hoisted_17, "供应商：" + toDisplayString(t.supplier_name), 1),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("span", null, toDisplayString(t.dish_name || '—'), 1),
              _cache[8] || (_cache[8] = createElementVNode("span", { class: "lk" }, "查看", -1))
            ])
          ], 8, _hoisted_11))
        }), 128))
      ]),
      (!list.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_19, "未找到该批次，请核对批次号"))
        : createCommentVNode("", true),
      _cache[9] || (_cache[9] = createElementVNode("div", { class: "nt" }, [
        createElementVNode("div", { class: "ntt" }, "公示说明"),
        createElementVNode("p", null, "1. 仅展示验收合格批次的品类、产地、供应商与检疫检验信息；采购价格与联系人不在公示范围。"),
        createElementVNode("p", null, "2. 链路缺失的批次会标注\"链路缺失\"，供家长与监管部门识别。"),
        createElementVNode("p", null, "3. 信息由学校每日维护，变更后自动更新。")
      ], -1))
    ]),
    (dlg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_20, [
          createElementVNode("div", _hoisted_21, [
            createElementVNode("div", _hoisted_22, [
              createElementVNode("span", null, toDisplayString(cur.value.item_name) + " · " + toDisplayString(cur.value.batch_no), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[1] || (_cache[1] = $event => (dlg.value=false))
              }, "×")
            ]),
            createElementVNode("div", _hoisted_23, [
              createElementVNode("div", _hoisted_24, [
                _cache[10] || (_cache[10] = createElementVNode("span", null, "产地", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.origin || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_25, [
                _cache[11] || (_cache[11] = createElementVNode("span", null, "供应商", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.supplier_name), 1)
              ]),
              createElementVNode("div", _hoisted_26, [
                _cache[12] || (_cache[12] = createElementVNode("span", null, "检疫检验", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.inspect_info || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_27, [
                _cache[13] || (_cache[13] = createElementVNode("span", null, "关联菜品", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.dish_name || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_28, [
                _cache[14] || (_cache[14] = createElementVNode("span", null, "就餐班级", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.class_name || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_29, [
                _cache[15] || (_cache[15] = createElementVNode("span", null, "链路状态", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.trace_status), 1)
              ])
            ]),
            createElementVNode("div", _hoisted_30, [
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8606e225"]]);

export { Page, Page as default };
