const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, withDirectives, withKeys, vModelText, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "pg" };
const _hoisted_2 = { class: "hd" };
const _hoisted_3 = { class: "s" };
const _hoisted_4 = { class: "ks" };
const _hoisted_5 = { class: "k b" };
const _hoisted_6 = { class: "k o" };
const _hoisted_7 = { class: "k c" };
const _hoisted_8 = { class: "k r" };
const _hoisted_9 = { class: "tb2" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = {
  key: 0,
  class: "pn"
};
const _hoisted_12 = { class: "ph" };
const _hoisted_13 = { class: "tl" };
const _hoisted_14 = { class: "tbl" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = ["onClick"];
const _hoisted_17 = {
  key: 1,
  class: "pn"
};
const _hoisted_18 = { class: "tbl" };
const _hoisted_19 = { class: "tg bad" };
const _hoisted_20 = {
  key: 0,
  class: "ep"
};
const _hoisted_21 = {
  key: 2,
  class: "mk"
};
const _hoisted_22 = { class: "md" };
const _hoisted_23 = { class: "mh" };
const _hoisted_24 = ["src"];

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

const today=new Date().toISOString().slice(0,10); const userName=ref('');
const tab=ref('menu'); const kw=ref(''); const menus=ref([]); const alerts=ref([]);
const k=reactive({menu_cnt:0,pending_review:0,pass_rate:0,public_rate:0,allergen_cnt:0});
const fr=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'menu',n:'带量食谱'},{k:'nutri',n:'营养预警'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function loadKpi(){const r=await request({url:'/api/lc/data-service/api_sp_overview',method:'post',data:{}});const d=rowsOf(r)[0]||{};Object.keys(k).forEach(x=>{if(d[x]!==undefined)k[x]=Number(d[x]);});}
async function loadMenu(){const r=await request({url:'/api/lc/data-service/api_sp_menu_page',method:'post',data:{menuStatus:'ALL',keyword:kw.value||'ALL',pageNum:1,pageSize:100}});menus.value=rowsOf(r);}
async function loadAlert(){const r=await request({url:'/api/lc/data-service/api_sp_nutrition_alert',method:'post',data:{}});alerts.value=rowsOf(r);}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await Promise.all([loadKpi(),loadMenu(),loadAlert()]);});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[3] || (_cache[3] = createElementVNode("div", { class: "t" }, "食谱营养总览", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 审核通过才可公示", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('带量食谱','lc_menu_plan_sp',null)))
      }, "新增食谱")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(k.menu_cnt), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "食谱总数", -1)),
        createElementVNode("i", null, "待审核 " + toDisplayString(k.pending_review), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(k.pass_rate) + "%", 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "营养达标率", -1)),
        _cache[6] || (_cache[6] = createElementVNode("i", null, "按学段标准", -1))
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(k.public_rate) + "%", 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "公示及时率", -1)),
        _cache[8] || (_cache[8] = createElementVNode("i", null, "已公示 / 全部", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("b", null, toDisplayString(k.allergen_cnt), 1),
        _cache[9] || (_cache[9] = createElementVNode("span", null, "待确认过敏", -1)),
        _cache[10] || (_cache[10] = createElementVNode("i", null, "班主任 / 食堂双确认", -1))
      ])
    ]),
    createElementVNode("div", _hoisted_9, [
      (openBlock(), createElementBlock(Fragment, null, renderList(tabs, (x) => {
        return createElementVNode("div", {
          key: x.k,
          class: normalizeClass(["tt", {on:tab.value===x.k}]),
          onClick: $event => (tab.value=x.k)
        }, toDisplayString(x.n), 11, _hoisted_10)
      }), 64))
    ]),
    (tab.value==='menu')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          createElementVNode("div", _hoisted_12, [
            _cache[11] || (_cache[11] = createElementVNode("span", null, "带量食谱", -1)),
            createElementVNode("div", _hoisted_13, [
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((kw).value = $event)),
                class: "ip",
                placeholder: "食谱 / 学校",
                onKeyup: withKeys(loadMenu, ["enter"])
              }, null, 544), [
                [vModelText, kw.value]
              ]),
              createElementVNode("button", {
                class: "b",
                onClick: loadMenu
              }, "查询")
            ])
          ]),
          createElementVNode("table", _hoisted_14, [
            _cache[12] || (_cache[12] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "食谱名称"),
                createElementVNode("th", null, "学校"),
                createElementVNode("th", null, "学段"),
                createElementVNode("th", null, "周次"),
                createElementVNode("th", null, "餐次"),
                createElementVNode("th", null, "状态"),
                createElementVNode("th", null, "操作")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(menus.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, [
                    createElementVNode("a", {
                      onClick: $event => (openPage('带量食谱','lc_menu_plan_sp',r.id))
                    }, toDisplayString(r.menu_name), 9, _hoisted_15)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.school_name), 1),
                  createElementVNode("td", null, toDisplayString(r.study_stage), 1),
                  createElementVNode("td", null, toDisplayString(r.week_no), 1),
                  createElementVNode("td", null, toDisplayString(r.meal_time), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.menu_status==='已生效'?'ok':'wt'])
                    }, toDisplayString(r.menu_status), 3)
                  ]),
                  createElementVNode("td", null, [
                    createElementVNode("a", {
                      onClick: $event => (openPage('带量食谱','lc_menu_plan_sp',r.id))
                    }, "编辑", 8, _hoisted_16)
                  ])
                ]))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='nutri')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          _cache[14] || (_cache[14] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "营养不达标清单"),
            createElementVNode("span", { class: "hint" }, "按达标率升序，优先调整")
          ], -1)),
          createElementVNode("table", _hoisted_18, [
            _cache[13] || (_cache[13] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "食谱"),
                createElementVNode("th", null, "学段"),
                createElementVNode("th", null, "达标率"),
                createElementVNode("th", null, "结论"),
                createElementVNode("th", null, "建议")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(alerts.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.menu_name), 1),
                  createElementVNode("td", null, toDisplayString(r.study_stage), 1),
                  createElementVNode("td", null, toDisplayString(r.pass_rate) + "%", 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", _hoisted_19, toDisplayString(r.conclusion), 1)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.advice), 1)
                ]))
              }), 128))
            ])
          ]),
          (!alerts.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_20, "全部达标"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_21, [
          createElementVNode("div", _hoisted_22, [
            createElementVNode("div", _hoisted_23, [
              createElementVNode("span", null, toDisplayString(ft.value), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[2] || (_cache[2] = $event => (fr.value=false))
              }, "×")
            ]),
            (fu.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: fu.value,
                  class: "ifr",
                  frameborder: "0"
                }, null, 8, _hoisted_24))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-7d7cd41d"]]);

export { Page, Page as default };
