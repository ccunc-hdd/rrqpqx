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
const _hoisted_23 = {
  key: 3,
  class: "l"
};
const _hoisted_24 = { class: "mm" };
const _hoisted_25 = { class: "t1" };
const _hoisted_26 = { class: "t2" };
const _hoisted_27 = { class: "f" };
const _hoisted_28 = {
  key: 4,
  class: "mk"
};
const _hoisted_29 = { class: "bx full" };
const _hoisted_30 = { class: "bh" };
const _hoisted_31 = ["src"];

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
const today=new Date().toISOString().slice(0,10); const userName=ref(''); const tab=ref('daily');
const dailies=ref([]); const weeklies=ref([]); const hazards=ref([]); const gradings=ref([]);
const k=reactive({daily_rate:0,hazard_open:0,rect_rate:0});
const fr=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'daily',n:'日管控'},{k:'weekly',n:'周排查'},{k:'hazard',n:'隐患'},{k:'grading',n:'分级'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,d,w,h,g]=await Promise.all([
 request({url:'/api/lc/data-service/api_zt_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_zt_daily_page',method:'post',data:{recordStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_zt_weekly_page',method:'post',data:{weeklyStatus:'ALL',pageNum:1,pageSize:50}}),
 request({url:'/api/lc/data-service/api_zt_hazard_page',method:'post',data:{hazardStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_zt_grading_page',method:'post',data:{gradingStatus:'ALL',pageNum:1,pageSize:50}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 dailies.value=rowsOf(d);weeklies.value=rowsOf(w);hazards.value=rowsOf(h);gradings.value=rowsOf(g);}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+('');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "自查整改", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(k.daily_rate) + "%", 1),
          _cache[2] || (_cache[2] = createElementVNode("span", null, "日管控", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(k.hazard_open), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "未销号", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(k.rect_rate) + "%", 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "整改率", -1))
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
    (tab.value==='daily')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(dailies.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_11, [
                createElementVNode("div", _hoisted_12, toDisplayString(r.check_item), 1),
                createElementVNode("div", _hoisted_13, toDisplayString(r.check_date) + " · " + toDisplayString(r.problem || '无异常'), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.record_status==='已上报'?'bad':(r.record_status==='已提交'?'ok':'wt')])
              }, toDisplayString(r.record_status), 3)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='weekly')
      ? (openBlock(), createElementBlock("div", _hoisted_14, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(weeklies.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_15, [
                createElementVNode("div", _hoisted_16, toDisplayString(r.week_no), 1),
                createElementVNode("div", _hoisted_17, toDisplayString(r.problem), 1)
              ]),
              createElementVNode("span", _hoisted_18, toDisplayString(r.weekly_status), 1)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='hazard')
      ? (openBlock(), createElementBlock("div", _hoisted_19, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(hazards.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["it", {bad:r.hazard_level==='重大'}])
            }, [
              createElementVNode("div", _hoisted_20, [
                createElementVNode("div", _hoisted_21, toDisplayString(r.description), 1),
                createElementVNode("div", _hoisted_22, toDisplayString(r.hazard_level) + " · 期限 " + toDisplayString(r.due_date), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.hazard_status==='已销号'?'ok':'wt'])
              }, toDisplayString(r.hazard_status), 3)
            ], 2))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='grading')
      ? (openBlock(), createElementBlock("div", _hoisted_23, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(gradings.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_24, [
                createElementVNode("div", _hoisted_25, toDisplayString(r.canteen_name), 1),
                createElementVNode("div", _hoisted_26, toDisplayString(r.score) + " 分 · " + toDisplayString(r.risk_level), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.grade==='A级'?'ok':(r.grade==='D级'?'bad':'wt')])
              }, toDisplayString(r.grade), 3)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_27, [
      createElementVNode("button", {
        class: "fb",
        onClick: _cache[0] || (_cache[0] = $event => (open('日管控','lc_daily_zt')))
      }, "填报日管控")
    ]),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_28, [
          createElementVNode("div", _hoisted_29, [
            createElementVNode("div", _hoisted_30, [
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
                }, null, 8, _hoisted_31))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-af83b60a"]]);

export { Page, Page as default };
