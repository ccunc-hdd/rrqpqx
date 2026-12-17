const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, normalizeClass, Fragment, renderList, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m" };
const _hoisted_2 = { class: "h" };
const _hoisted_3 = { class: "s" };
const _hoisted_4 = { class: "k" };
const _hoisted_5 = { class: "ki" };
const _hoisted_6 = { class: "ki" };
const _hoisted_7 = { class: "ki" };
const _hoisted_8 = { class: "tb" };
const _hoisted_9 = {
  key: 0,
  class: "l"
};
const _hoisted_10 = ["onClick"];
const _hoisted_11 = { class: "mm" };
const _hoisted_12 = { class: "t1" };
const _hoisted_13 = { class: "t2" };
const _hoisted_14 = {
  key: 0,
  class: "e"
};
const _hoisted_15 = {
  key: 1,
  class: "l"
};
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "mm" };
const _hoisted_18 = { class: "t1" };
const _hoisted_19 = { class: "t2" };
const _hoisted_20 = {
  key: 0,
  class: "e"
};
const _hoisted_21 = { class: "f" };
const _hoisted_22 = {
  key: 2,
  class: "mk"
};
const _hoisted_23 = { class: "bx full" };
const _hoisted_24 = { class: "bh" };
const _hoisted_25 = ["src"];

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
const today=new Date().toISOString().slice(0,10); const userName=ref(''); const tab=ref('menu');
const menus=ref([]); const alerts=ref([]); const k=reactive({menu_cnt:0,pending_review:0,pass_rate:0});
const fr=ref(false); const fu=ref(''); const ft=ref('');
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,m,a]=await Promise.all([
 request({url:'/api/lc/data-service/api_sp_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_sp_menu_page',method:'post',data:{menuStatus:'ALL',keyword:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_sp_nutrition_alert',method:'post',data:{}})]);
 const d=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(d[x]!==undefined)k[x]=Number(d[x]);});menus.value=rowsOf(m);alerts.value=rowsOf(a);}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[7] || (_cache[7] = createElementVNode("div", { class: "t" }, "食谱营养", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(k.menu_cnt), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "食谱", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(k.pending_review), 1),
          _cache[5] || (_cache[5] = createElementVNode("span", null, "待审核", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(k.pass_rate) + "%", 1),
          _cache[6] || (_cache[6] = createElementVNode("span", null, "达标", -1))
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_8, [
      createElementVNode("div", {
        class: normalizeClass(["tt", {on:tab.value==='menu'}]),
        onClick: _cache[0] || (_cache[0] = $event => (tab.value='menu'))
      }, "食谱", 2),
      createElementVNode("div", {
        class: normalizeClass(["tt", {on:tab.value==='alert'}]),
        onClick: _cache[1] || (_cache[1] = $event => (tab.value='alert'))
      }, "营养预警", 2)
    ]),
    (tab.value==='menu')
      ? (openBlock(), createElementBlock("div", _hoisted_9, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(menus.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('带量食谱','lc_menu_plan_sp',r.id))
            }, [
              createElementVNode("div", _hoisted_11, [
                createElementVNode("div", _hoisted_12, toDisplayString(r.menu_name), 1),
                createElementVNode("div", _hoisted_13, toDisplayString(r.school_name) + " · " + toDisplayString(r.study_stage) + " · " + toDisplayString(r.meal_time), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.menu_status==='已生效'?'ok':'wt'])
              }, toDisplayString(r.menu_status), 3)
            ], 8, _hoisted_10))
          }), 128)),
          (!menus.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_14, "暂无食谱"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='alert')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(alerts.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it bad",
              onClick: $event => (open('营养分析','lc_nutrition_sp',r.id))
            }, [
              createElementVNode("div", _hoisted_17, [
                createElementVNode("div", _hoisted_18, toDisplayString(r.menu_name), 1),
                createElementVNode("div", _hoisted_19, toDisplayString(r.study_stage) + " · 达标率 " + toDisplayString(r.pass_rate) + "%", 1)
              ]),
              _cache[8] || (_cache[8] = createElementVNode("span", { class: "g bad" }, "不达标", -1))
            ], 8, _hoisted_16))
          }), 128)),
          (!alerts.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_20, "全部达标"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_21, [
      createElementVNode("button", {
        class: "fb",
        onClick: _cache[2] || (_cache[2] = $event => (open('带量食谱','lc_menu_plan_sp',null)))
      }, "新增食谱")
    ]),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_22, [
          createElementVNode("div", _hoisted_23, [
            createElementVNode("div", _hoisted_24, [
              createTextVNode(toDisplayString(ft.value), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[3] || (_cache[3] = $event => (fr.value=false))
              }, "×")
            ]),
            (fu.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: fu.value,
                  class: "ifr",
                  frameborder: "0"
                }, null, 8, _hoisted_25))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9c9cad42"]]);

export { Page, Page as default };
