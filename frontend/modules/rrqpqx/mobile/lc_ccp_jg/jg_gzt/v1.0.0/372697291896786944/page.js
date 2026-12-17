const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "l"
};
const _hoisted_11 = { class: "mm" };
const _hoisted_12 = { class: "t1" };
const _hoisted_13 = { class: "t2" };
const _hoisted_14 = {
  key: 1,
  class: "l"
};
const _hoisted_15 = { class: "mm" };
const _hoisted_16 = { class: "t1" };
const _hoisted_17 = { class: "t2" };
const _hoisted_18 = { class: "g" };
const _hoisted_19 = {
  key: 2,
  class: "l"
};
const _hoisted_20 = { class: "mm" };
const _hoisted_21 = { class: "t1" };
const _hoisted_22 = { class: "t2" };
const _hoisted_23 = { class: "f" };
const _hoisted_24 = {
  key: 3,
  class: "mk"
};
const _hoisted_25 = { class: "bx full" };
const _hoisted_26 = { class: "bh" };
const _hoisted_27 = ["src"];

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
const today=new Date().toISOString().slice(0,10); const userName=ref(''); const tab=ref('ccp');
const ccps=ref([]); const samples=ref([]); const disinfects=ref([]);
const k=reactive({ccp_today:0,ccp_abnormal:0,disinfect_bad:0});
const fr=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'ccp',n:'打卡'},{k:'sample',n:'留样'},{k:'disinfect',n:'消毒'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,c,s,d]=await Promise.all([
 request({url:'/api/lc/data-service/api_jg_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_jg_ccp_page',method:'post',data:{processStage:'ALL',checkResult:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jg_sample_page',method:'post',data:{sampleStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jg_disinfect_page',method:'post',data:{disinfectResult:'ALL',pageNum:1,pageSize:100}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 ccps.value=rowsOf(c);samples.value=rowsOf(s);disinfects.value=rowsOf(d);}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+('');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "加工管控", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(k.ccp_today), 1),
          _cache[2] || (_cache[2] = createElementVNode("span", null, "今日打卡", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(k.ccp_abnormal), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "超限", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(k.disinfect_bad), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "消毒不达标", -1))
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_8, [
      (openBlock(), createElementBlock(Fragment, null, renderList(tabs, (x) => {
        return createElementVNode("div", {
          key: x.k,
          class: normalizeClass(["tt", {on:tab.value===x.k}]),
          onClick: $event => (tab.value=x.k)
        }, toDisplayString(x.n), 11, _hoisted_9)
      }), 64))
    ]),
    (tab.value==='ccp')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(ccps.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["it", {bad:r.check_result==='超限'}])
            }, [
              createElementVNode("div", _hoisted_11, [
                createElementVNode("div", _hoisted_12, toDisplayString(r.process_stage) + " · " + toDisplayString(r.control_item), 1),
                createElementVNode("div", _hoisted_13, toDisplayString(r.actual_value) + " / " + toDisplayString(r.standard_value), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.check_result==='合格'?'ok':'bad'])
              }, toDisplayString(r.check_result), 3)
            ], 2))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='sample')
      ? (openBlock(), createElementBlock("div", _hoisted_14, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(samples.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["it", {warn:r.sample_weight<125}])
            }, [
              createElementVNode("div", _hoisted_15, [
                createElementVNode("div", _hoisted_16, toDisplayString(r.dish_name) + " · " + toDisplayString(r.sample_weight) + "g", 1),
                createElementVNode("div", _hoisted_17, toDisplayString(r.sample_date) + " · 柜温 " + toDisplayString(r.cabinet_temp) + "℃", 1)
              ]),
              createElementVNode("span", _hoisted_18, toDisplayString(r.sample_status), 1)
            ], 2))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='disinfect')
      ? (openBlock(), createElementBlock("div", _hoisted_19, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(disinfects.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["it", {bad:r.disinfect_result==='不达标'}])
            }, [
              createElementVNode("div", _hoisted_20, [
                createElementVNode("div", _hoisted_21, toDisplayString(r.tableware) + " · " + toDisplayString(r.qty), 1),
                createElementVNode("div", _hoisted_22, toDisplayString(r.disinfect_type) + " · " + toDisplayString(r.disinfect_temp) + "℃", 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.disinfect_result==='达标'?'ok':'bad'])
              }, toDisplayString(r.disinfect_result), 3)
            ], 2))
          }), 128))
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_23, [
      createElementVNode("button", {
        class: "fb",
        onClick: _cache[0] || (_cache[0] = $event => (open('关键控制点打卡','lc_ccp_jg')))
      }, "登记打卡")
    ]),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_24, [
          createElementVNode("div", _hoisted_25, [
            createElementVNode("div", _hoisted_26, [
              createTextVNode(toDisplayString(ft.value), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[1] || (_cache[1] = $event => (fr.value=false))
              }, "×")
            ]),
            (fu.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: fu.value,
                  class: "ifr",
                  frameborder: "0"
                }, null, 8, _hoisted_27))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-1912da12"]]);

export { Page, Page as default };
