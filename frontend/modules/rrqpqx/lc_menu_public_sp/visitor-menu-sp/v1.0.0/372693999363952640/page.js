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
const _hoisted_15 = { class: "sc" };
const _hoisted_16 = { class: "ln" };
const _hoisted_17 = { class: "ln clamp" };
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
const _hoisted_29 = { class: "ds" };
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
const schools=computed(()=>new Set(list.value.map(x=>x.school_name)).size);
const avgPass=computed(()=>list.value.length?Math.round(list.value.reduce((s,x)=>s+Number(x.pass_rate||0),0)/list.value.length):0);
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const r=await request({url:'/api/lc/data-service/api_sp_public_menu',method:'post',data:{schoolKeyword:kw.value||'ALL',pageNum:1,pageSize:100}});list.value=rowsOf(r);}
function openDetail(m){cur.value=m;dlg.value=true;}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[3] || (_cache[3] = createElementVNode("div", { class: "ht" }, "校园食谱公示", -1)),
        _cache[4] || (_cache[4] = createElementVNode("div", { class: "hs" }, "查看学校每周带量食谱、营养达标情况与过敏原提示（学生信息不公开）", -1)),
        createElementVNode("div", _hoisted_4, [
          withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((kw).value = $event)),
            class: "si",
            placeholder: "输入学校或食谱名称",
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
          _cache[5] || (_cache[5] = createElementVNode("span", null, "已公示食谱", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("b", null, toDisplayString(schools.value), 1),
          _cache[6] || (_cache[6] = createElementVNode("span", null, "覆盖学校", -1))
        ]),
        createElementVNode("div", _hoisted_9, [
          createElementVNode("b", null, toDisplayString(avgPass.value) + "%", 1),
          _cache[7] || (_cache[7] = createElementVNode("span", null, "平均营养达标率", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_10, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (m) => {
          return (openBlock(), createElementBlock("div", {
            key: m.menu_name + m.serve_date,
            class: "cd",
            onClick: $event => (openDetail(m))
          }, [
            createElementVNode("div", _hoisted_12, [
              createElementVNode("span", _hoisted_13, toDisplayString(m.menu_name), 1),
              createElementVNode("span", _hoisted_14, toDisplayString(m.week_no), 1)
            ]),
            createElementVNode("div", _hoisted_15, toDisplayString(m.school_name), 1),
            createElementVNode("div", _hoisted_16, "供应日期：" + toDisplayString(m.serve_date) + " · " + toDisplayString(m.meal_time), 1),
            createElementVNode("div", _hoisted_17, toDisplayString(m.dish_summary), 1),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("span", null, "营养达标 " + toDisplayString(m.pass_rate) + "%", 1),
              _cache[8] || (_cache[8] = createElementVNode("span", { class: "lk" }, "查看详情", -1))
            ])
          ], 8, _hoisted_11))
        }), 128))
      ]),
      (!list.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_19, "未找到已公示的食谱"))
        : createCommentVNode("", true),
      _cache[9] || (_cache[9] = createElementVNode("div", { class: "nt" }, [
        createElementVNode("div", { class: "ntt" }, "公示说明"),
        createElementVNode("p", null, "1. 仅展示审核通过且已发布的食谱；变更后同步更新并保留历史版本。"),
        createElementVNode("p", null, "2. 营养达标率按学段标准计算；过敏原提示为当日菜品含有的类别，不涉及学生个人信息。"),
        createElementVNode("p", null, "3. 如对食谱有意见，可通过学校公布的渠道反馈。")
      ], -1))
    ]),
    (dlg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_20, [
          createElementVNode("div", _hoisted_21, [
            createElementVNode("div", _hoisted_22, [
              createElementVNode("span", null, toDisplayString(cur.value.menu_name), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[1] || (_cache[1] = $event => (dlg.value=false))
              }, "×")
            ]),
            createElementVNode("div", _hoisted_23, [
              createElementVNode("div", _hoisted_24, [
                _cache[10] || (_cache[10] = createElementVNode("span", null, "学校", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.school_name), 1)
              ]),
              createElementVNode("div", _hoisted_25, [
                _cache[11] || (_cache[11] = createElementVNode("span", null, "周次", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.week_no), 1)
              ]),
              createElementVNode("div", _hoisted_26, [
                _cache[12] || (_cache[12] = createElementVNode("span", null, "供应日期", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.serve_date) + " · " + toDisplayString(cur.value.meal_time), 1)
              ]),
              createElementVNode("div", _hoisted_27, [
                _cache[13] || (_cache[13] = createElementVNode("span", null, "营养达标率", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.pass_rate) + "%", 1)
              ]),
              createElementVNode("div", _hoisted_28, [
                _cache[14] || (_cache[14] = createElementVNode("span", null, "过敏原提示", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.allergen_tags || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_29, toDisplayString(cur.value.dish_summary), 1)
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-e6d1d564"]]);

export { Page, Page as default };
