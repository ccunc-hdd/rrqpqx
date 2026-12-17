const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, withDirectives, withKeys, vModelText, toDisplayString, Fragment, renderList, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_8 = ["onClick"];
const _hoisted_9 = { class: "ct" };
const _hoisted_10 = { class: "g" };
const _hoisted_11 = { class: "ln" };
const _hoisted_12 = { class: "ln" };
const _hoisted_13 = { class: "ln" };
const _hoisted_14 = { class: "ft" };
const _hoisted_15 = {
  key: 0,
  class: "e"
};
const _hoisted_16 = {
  key: 0,
  class: "mk"
};
const _hoisted_17 = { class: "bx" };
const _hoisted_18 = { class: "bh" };
const _hoisted_19 = { class: "bd" };
const _hoisted_20 = { class: "dr" };
const _hoisted_21 = { class: "dr" };
const _hoisted_22 = { class: "dr" };
const _hoisted_23 = { class: "dr" };
const _hoisted_24 = { class: "dr" };
const _hoisted_25 = { class: "dr" };
const _hoisted_26 = { class: "bf" };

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
const kw=ref(''); const list=ref([]); const dlg=ref(false); const cur=ref({});
const rate=computed(()=>list.value.length?Math.round(list.value.filter(x=>x.trace_status==='链路完整').length*100/list.value.length):0);
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const r=await request({url:'/api/lc/data-service/api_ys_public_trace',method:'post',data:{schoolKeyword:kw.value||'ALL',pageNum:1,pageSize:100}});list.value=rowsOf(r);}
function openDetail(t){cur.value=t;dlg.value=true;}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[3] || (_cache[3] = createElementVNode("div", { class: "t" }, "食材溯源公示", -1)),
      _cache[4] || (_cache[4] = createElementVNode("div", { class: "s" }, "品类 · 产地 · 供应商 · 检疫检验", -1)),
      createElementVNode("div", _hoisted_3, [
        withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((kw).value = $event)),
          class: "si",
          placeholder: "批次 / 品类 / 供应商",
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
        _cache[5] || (_cache[5] = createElementVNode("span", null, "可溯源批次", -1))
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(rate.value) + "%", 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "链路完整", -1))
      ])
    ]),
    createElementVNode("div", _hoisted_7, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (t) => {
        return (openBlock(), createElementBlock("div", {
          key: t.batch_no,
          class: "cd",
          onClick: $event => (openDetail(t))
        }, [
          createElementVNode("div", _hoisted_9, [
            createElementVNode("b", null, toDisplayString(t.item_name), 1),
            createElementVNode("span", _hoisted_10, toDisplayString(t.trace_status), 1)
          ]),
          createElementVNode("div", _hoisted_11, "批次：" + toDisplayString(t.batch_no), 1),
          createElementVNode("div", _hoisted_12, "产地：" + toDisplayString(t.origin || '—'), 1),
          createElementVNode("div", _hoisted_13, "供应商：" + toDisplayString(t.supplier_name), 1),
          createElementVNode("div", _hoisted_14, [
            createElementVNode("span", null, toDisplayString(t.dish_name || '—'), 1),
            _cache[7] || (_cache[7] = createElementVNode("span", { class: "lk" }, "查看", -1))
          ])
        ], 8, _hoisted_8))
      }), 128)),
      (!list.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_15, "未找到该批次"))
        : createCommentVNode("", true)
    ]),
    _cache[14] || (_cache[14] = createElementVNode("div", { class: "nt" }, [
      createElementVNode("b", null, "公示说明"),
      createElementVNode("p", null, "仅展示验收合格批次的品类、产地、供应商与检疫检验信息；采购价格不公开。")
    ], -1)),
    (dlg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_16, [
          createElementVNode("div", _hoisted_17, [
            createElementVNode("div", _hoisted_18, [
              createTextVNode(toDisplayString(cur.value.item_name), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[1] || (_cache[1] = $event => (dlg.value=false))
              }, "×")
            ]),
            createElementVNode("div", _hoisted_19, [
              createElementVNode("div", _hoisted_20, [
                _cache[8] || (_cache[8] = createElementVNode("span", null, "批次", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.batch_no), 1)
              ]),
              createElementVNode("div", _hoisted_21, [
                _cache[9] || (_cache[9] = createElementVNode("span", null, "产地", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.origin || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_22, [
                _cache[10] || (_cache[10] = createElementVNode("span", null, "供应商", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.supplier_name), 1)
              ]),
              createElementVNode("div", _hoisted_23, [
                _cache[11] || (_cache[11] = createElementVNode("span", null, "检疫检验", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.inspect_info || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_24, [
                _cache[12] || (_cache[12] = createElementVNode("span", null, "关联菜品", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.dish_name || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_25, [
                _cache[13] || (_cache[13] = createElementVNode("span", null, "链路", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.trace_status), 1)
              ])
            ]),
            createElementVNode("div", _hoisted_26, [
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-6a5f56fc"]]);

export { Page, Page as default };
