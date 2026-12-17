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
const _hoisted_18 = {
  key: 2,
  class: "l"
};
const _hoisted_19 = { class: "mm" };
const _hoisted_20 = { class: "t1" };
const _hoisted_21 = { class: "t2" };
const _hoisted_22 = {
  key: 3,
  class: "l"
};
const _hoisted_23 = { class: "mm" };
const _hoisted_24 = { class: "t1" };
const _hoisted_25 = { class: "t2" };
const _hoisted_26 = { class: "f" };
const _hoisted_27 = {
  key: 4,
  class: "mk"
};
const _hoisted_28 = { class: "bx full" };
const _hoisted_29 = { class: "bh" };
const _hoisted_30 = ["src"];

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
const today=new Date().toISOString().slice(0,10); const userName=ref(''); const tab=ref('event');
const events=ref([]); const handles=ref([]); const drills=ref([]); const samples=ref([]);
const k=reactive({event_open:0,sample_pending:0,review_pending:0});
const fr=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'event',n:'事件'},{k:'handle',n:'处置'},{k:'drill',n:'演练'},{k:'sample',n:'留样'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,e,h,d,s]=await Promise.all([
 request({url:'/api/lc/data-service/api_yj_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_yj_event_page',method:'post',data:{reportStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_yj_handle_page',method:'post',data:{eventNo:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_yj_drill_page',method:'post',data:{drillStatus:'ALL',pageNum:1,pageSize:50}}),
 request({url:'/api/lc/data-service/api_yj_sample_page',method:'post',data:{fetchStatus:'ALL',pageNum:1,pageSize:50}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 events.value=rowsOf(e);handles.value=rowsOf(h);drills.value=rowsOf(d);samples.value=rowsOf(s);}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+('');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "应急处置", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(k.event_open), 1),
          _cache[2] || (_cache[2] = createElementVNode("span", null, "未终报", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(k.sample_pending), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "留样待检", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(k.review_pending), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "待复盘", -1))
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
    (tab.value==='event')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(events.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["it", {bad:r.event_level==='重大'}])
            }, [
              createElementVNode("div", _hoisted_11, [
                createElementVNode("div", _hoisted_12, toDisplayString(r.event_no), 1),
                createElementVNode("div", _hoisted_13, toDisplayString(r.place) + " · 发病 " + toDisplayString(r.sick_cnt) + " 人", 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.report_status==='已终报'?'ok':'wt'])
              }, toDisplayString(r.report_status), 3)
            ], 2))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='handle')
      ? (openBlock(), createElementBlock("div", _hoisted_14, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(handles.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_15, [
                createElementVNode("div", _hoisted_16, toDisplayString(r.handle_step), 1),
                createElementVNode("div", _hoisted_17, toDisplayString(r.event_no) + " · " + toDisplayString(r.handle_time), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.step_status==='已完成'?'ok':'wt'])
              }, toDisplayString(r.step_status), 3)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='drill')
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(drills.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_19, [
                createElementVNode("div", _hoisted_20, toDisplayString(r.drill_name), 1),
                createElementVNode("div", _hoisted_21, toDisplayString(r.plan_date) + " · " + toDisplayString(r.drill_score) + " 分", 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.drill_status==='问题已整改'?'ok':'wt'])
              }, toDisplayString(r.drill_status), 3)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='sample')
      ? (openBlock(), createElementBlock("div", _hoisted_22, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(samples.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_23, [
                createElementVNode("div", _hoisted_24, toDisplayString(r.batch_no), 1),
                createElementVNode("div", _hoisted_25, toDisplayString(r.event_no) + " · " + toDisplayString(r.test_org), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.test_result==='未检出'?'ok':(r.test_result==='检出致病菌'?'bad':'wt')])
              }, toDisplayString(r.test_result), 3)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_26, [
      createElementVNode("button", {
        class: "fb danger",
        onClick: _cache[0] || (_cache[0] = $event => (open('事件报告','lc_event_yj')))
      }, "上报事件")
    ]),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_27, [
          createElementVNode("div", _hoisted_28, [
            createElementVNode("div", _hoisted_29, [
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
                }, null, 8, _hoisted_30))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8334ecf3"]]);

export { Page, Page as default };
