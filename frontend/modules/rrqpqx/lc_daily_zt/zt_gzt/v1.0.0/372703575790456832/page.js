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
const tab=ref('daily'); const dailies=ref([]); const weeklies=ref([]); const hazards=ref([]); const gradings=ref([]);
const k=reactive({daily_rate:0,weekly_cnt:0,hazard_open:0,rect_rate:0,grade_a:0,guard_rate:0});
const tabs=[{k:'daily',n:'日管控'},{k:'weekly',n:'周排查'},{k:'hazard',n:'隐患'},{k:'grading',n:'量化分级'}];
const fr=ref(false); const fu=ref(''); const ft=ref('');
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,d,w,h,g]=await Promise.all([
 request({url:'/api/lc/data-service/api_zt_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_zt_daily_page',method:'post',data:{recordStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_zt_weekly_page',method:'post',data:{weeklyStatus:'ALL',pageNum:1,pageSize:50}}),
 request({url:'/api/lc/data-service/api_zt_hazard_page',method:'post',data:{hazardStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_zt_grading_page',method:'post',data:{gradingStatus:'ALL',pageNum:1,pageSize:50}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 dailies.value=rowsOf(d);weeklies.value=rowsOf(w);hazards.value=rowsOf(h);gradings.value=rowsOf(g);}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+('');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[2] || (_cache[2] = createElementVNode("div", { class: "t" }, "自查整改总览", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 日管控未完成、隐患逾期均会提示", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('日管控','lc_daily_zt')))
      }, "填报日管控")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(k.daily_rate) + "%", 1),
        _cache[3] || (_cache[3] = createElementVNode("span", null, "今日日管控完成率", -1)),
        createElementVNode("i", null, "周排查待办 " + toDisplayString(k.weekly_cnt), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(k.hazard_open), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "未销号隐患", -1)),
        createElementVNode("i", null, "整改率 " + toDisplayString(k.rect_rate) + "%", 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(k.grade_a), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "A 级食堂", -1)),
        _cache[6] || (_cache[6] = createElementVNode("i", null, "按量化分级", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("b", null, toDisplayString(k.guard_rate) + "%", 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "包保督导覆盖", -1)),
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
    (tab.value==='daily')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          _cache[10] || (_cache[10] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "日管控"),
            createElementVNode("span", { class: "hint" }, "重大问题上必须上报")
          ], -1)),
          createElementVNode("table", _hoisted_12, [
            _cache[9] || (_cache[9] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "日期"),
                createElementVNode("th", null, "食堂"),
                createElementVNode("th", null, "检查要点"),
                createElementVNode("th", null, "发现问题"),
                createElementVNode("th", null, "上报"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(dailies.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.check_date), 1),
                  createElementVNode("td", null, toDisplayString(r.canteen_name), 1),
                  createElementVNode("td", null, toDisplayString(r.check_item), 1),
                  createElementVNode("td", null, toDisplayString(r.problem), 1),
                  createElementVNode("td", null, toDisplayString(r.reported), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.record_status==='已上报'?'bad':(r.record_status==='已提交'?'ok':'wt')])
                    }, toDisplayString(r.record_status), 3)
                  ])
                ]))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='weekly')
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          _cache[12] || (_cache[12] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "周排查"),
            createElementVNode("span", { class: "hint" }, "未闭环问题必须结转")
          ], -1)),
          createElementVNode("table", _hoisted_14, [
            _cache[11] || (_cache[11] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "周次"),
                createElementVNode("th", null, "发现问题"),
                createElementVNode("th", null, "责任人"),
                createElementVNode("th", null, "时限"),
                createElementVNode("th", null, "报告人"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(weeklies.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.week_no), 1),
                  createElementVNode("td", null, toDisplayString(r.problem), 1),
                  createElementVNode("td", null, toDisplayString(r.owner), 1),
                  createElementVNode("td", null, toDisplayString(r.due_date), 1),
                  createElementVNode("td", null, toDisplayString(r.reporter), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.weekly_status==='已结转'?'ok':'wt'])
                    }, toDisplayString(r.weekly_status), 3)
                  ])
                ]))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='hazard')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          _cache[14] || (_cache[14] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "隐患清单"),
            createElementVNode("span", { class: "hint" }, "逾期自动升级、销号需复核")
          ], -1)),
          createElementVNode("table", _hoisted_16, [
            _cache[13] || (_cache[13] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "等级"),
                createElementVNode("th", null, "隐患描述"),
                createElementVNode("th", null, "责任人"),
                createElementVNode("th", null, "期限"),
                createElementVNode("th", null, "验收标准"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(hazards.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:r.hazard_level==='重大'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.hazard_level), 1),
                  createElementVNode("td", null, toDisplayString(r.description), 1),
                  createElementVNode("td", null, toDisplayString(r.owner), 1),
                  createElementVNode("td", null, toDisplayString(r.due_date), 1),
                  createElementVNode("td", null, toDisplayString(r.accept_std), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.hazard_status==='已销号'?'ok':'wt'])
                    }, toDisplayString(r.hazard_status), 3)
                  ])
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='grading')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          _cache[16] || (_cache[16] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "量化分级"),
            createElementVNode("span", { class: "hint" }, "等级与检查频次挂钩")
          ], -1)),
          createElementVNode("table", _hoisted_18, [
            _cache[15] || (_cache[15] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "食堂"),
                createElementVNode("th", null, "得分"),
                createElementVNode("th", null, "等级"),
                createElementVNode("th", null, "风险等级"),
                createElementVNode("th", null, "评定日期"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(gradings.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.canteen_name), 1),
                  createElementVNode("td", null, toDisplayString(r.score), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.grade==='A级'?'ok':(r.grade==='D级'?'bad':'wt')])
                    }, toDisplayString(r.grade), 3)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.risk_level), 1),
                  createElementVNode("td", null, toDisplayString(r.grade_date), 1),
                  createElementVNode("td", null, toDisplayString(r.grading_status), 1)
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-297d7cd4"]]);

export { Page, Page as default };
