const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, createCommentVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_5 = { class: "k" };
const _hoisted_6 = { class: "k r" };
const _hoisted_7 = { class: "k o" };
const _hoisted_8 = { class: "k c" };
const _hoisted_9 = { class: "tabs" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = {
  key: 0,
  class: "pn"
};
const _hoisted_12 = { class: "tbl" };
const _hoisted_13 = {
  key: 1,
  class: "pn"
};
const _hoisted_14 = { class: "tbl" };
const _hoisted_15 = {
  key: 2,
  class: "pn"
};
const _hoisted_16 = { class: "tbl" };
const _hoisted_17 = {
  key: 3,
  class: "pn"
};
const _hoisted_18 = { class: "tbl" };
const _hoisted_19 = {
  key: 4,
  class: "mk"
};
const _hoisted_20 = { class: "md" };
const _hoisted_21 = { class: "mh" };
const _hoisted_22 = ["src"];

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
const tab=ref('event'); const events=ref([]); const handles=ref([]); const drills=ref([]); const samples=ref([]);
const k=reactive({plan_ready:0,drill_cnt:0,event_open:0,event_total:0,sample_pending:0,review_pending:0});
const tabs=[{k:'event',n:'事件'},{k:'handle',n:'处置'},{k:'drill',n:'演练'},{k:'sample',n:'留样'}];
const fr=ref(false); const fu=ref(''); const ft=ref('');
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,e,h,d,s]=await Promise.all([
 request({url:'/api/lc/data-service/api_yj_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_yj_event_page',method:'post',data:{reportStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_yj_handle_page',method:'post',data:{eventNo:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_yj_drill_page',method:'post',data:{drillStatus:'ALL',pageNum:1,pageSize:50}}),
 request({url:'/api/lc/data-service/api_yj_sample_page',method:'post',data:{fetchStatus:'ALL',pageNum:1,pageSize:50}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 events.value=rowsOf(e);handles.value=rowsOf(h);drills.value=rowsOf(d);samples.value=rowsOf(s);}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+('');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[2] || (_cache[2] = createElementVNode("div", { class: "t" }, "应急处置总览", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 初报 2 小时内，关键环节不可跳过", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('事件报告','lc_event_yj')))
      }, "上报事件")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(k.plan_ready), 1),
        _cache[3] || (_cache[3] = createElementVNode("span", null, "已发布预案", -1)),
        createElementVNode("i", null, "演练 " + toDisplayString(k.drill_cnt) + " 次", 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(k.event_open), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "未终报事件", -1)),
        createElementVNode("i", null, "累计 " + toDisplayString(k.event_total) + " 起", 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(k.sample_pending), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "留样待出结果", -1)),
        _cache[6] || (_cache[6] = createElementVNode("i", null, "封存送检中", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("b", null, toDisplayString(k.review_pending), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "待复盘入库", -1)),
        _cache[8] || (_cache[8] = createElementVNode("i", null, "含整改中", -1))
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
    (tab.value==='event')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          _cache[10] || (_cache[10] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "事件报告"),
            createElementVNode("span", { class: "hint" }, "按发病人数建议分级，可上调")
          ], -1)),
          createElementVNode("table", _hoisted_12, [
            _cache[9] || (_cache[9] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "事件编号"),
                createElementVNode("th", null, "发生时间"),
                createElementVNode("th", null, "地点"),
                createElementVNode("th", null, "等级"),
                createElementVNode("th", null, "就餐/发病"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(events.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:r.event_level==='重大'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.event_no), 1),
                  createElementVNode("td", null, toDisplayString(r.happen_time), 1),
                  createElementVNode("td", null, toDisplayString(r.place), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.event_level==='重大'?'bad':(r.event_level==='较大'?'wt':'')])
                    }, toDisplayString(r.event_level), 3)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.diner_cnt) + "/" + toDisplayString(r.sick_cnt), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.report_status==='已终报'?'ok':'wt'])
                    }, toDisplayString(r.report_status), 3)
                  ])
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='handle')
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          _cache[12] || (_cache[12] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "处置过程"),
            createElementVNode("span", { class: "hint" }, "送医、留样封存、停餐未登记不得终报")
          ], -1)),
          createElementVNode("table", _hoisted_14, [
            _cache[11] || (_cache[11] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "事件编号"),
                createElementVNode("th", null, "环节"),
                createElementVNode("th", null, "措施"),
                createElementVNode("th", null, "时间"),
                createElementVNode("th", null, "责任人"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(handles.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.event_no), 1),
                  createElementVNode("td", null, toDisplayString(r.handle_step), 1),
                  createElementVNode("td", null, toDisplayString(r.measure), 1),
                  createElementVNode("td", null, toDisplayString(r.handle_time), 1),
                  createElementVNode("td", null, toDisplayString(r.owner), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.step_status==='已完成'?'ok':'wt'])
                    }, toDisplayString(r.step_status), 3)
                  ])
                ]))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='drill')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          _cache[14] || (_cache[14] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "应急演练"),
            createElementVNode("span", { class: "hint" }, "每学期至少一次")
          ], -1)),
          createElementVNode("table", _hoisted_16, [
            _cache[13] || (_cache[13] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "演练名称"),
                createElementVNode("th", null, "类型"),
                createElementVNode("th", null, "日期"),
                createElementVNode("th", null, "参与"),
                createElementVNode("th", null, "响应(分钟)"),
                createElementVNode("th", null, "得分"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(drills.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.drill_name), 1),
                  createElementVNode("td", null, toDisplayString(r.drill_type), 1),
                  createElementVNode("td", null, toDisplayString(r.plan_date), 1),
                  createElementVNode("td", null, toDisplayString(r.join_cnt), 1),
                  createElementVNode("td", null, toDisplayString(r.response_min), 1),
                  createElementVNode("td", null, toDisplayString(r.drill_score), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.drill_status==='问题已整改'?'ok':'wt'])
                    }, toDisplayString(r.drill_status), 3)
                  ])
                ]))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='sample')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          _cache[16] || (_cache[16] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "留样调取"),
            createElementVNode("span", { class: "hint" }, "留样缺失须记原因")
          ], -1)),
          createElementVNode("table", _hoisted_18, [
            _cache[15] || (_cache[15] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "事件编号"),
                createElementVNode("th", null, "留样批次"),
                createElementVNode("th", null, "调取人"),
                createElementVNode("th", null, "送检机构"),
                createElementVNode("th", null, "检测结果"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(samples.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.event_no), 1),
                  createElementVNode("td", null, toDisplayString(r.batch_no), 1),
                  createElementVNode("td", null, toDisplayString(r.fetcher), 1),
                  createElementVNode("td", null, toDisplayString(r.test_org), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.test_result==='未检出'?'ok':(r.test_result==='检出致病菌'?'bad':'wt')])
                    }, toDisplayString(r.test_result), 3)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.fetch_status), 1)
                ]))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_19, [
          createElementVNode("div", _hoisted_20, [
            createElementVNode("div", _hoisted_21, [
              createElementVNode("span", null, toDisplayString(ft.value), 1),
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
                }, null, 8, _hoisted_22))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-867f071d"]]);

export { Page, Page as default };
