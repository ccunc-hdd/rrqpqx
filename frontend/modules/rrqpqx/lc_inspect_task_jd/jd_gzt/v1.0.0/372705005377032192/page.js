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
const tab=ref('plan'); const plans=ref([]); const tasks=ref([]); const issues=ref([]); const scores=ref([]);
const k=reactive({plan_done:0,task_cnt:0,issue_open:0,rect_rate:0,avg_score:0,credit_bad:0});
const tabs=[{k:'plan',n:'检查计划'},{k:'task',n:'检查任务'},{k:'issue',n:'问题清单'},{k:'score',n:'考核评分'}];
const fr=ref(false); const fu=ref(''); const ft=ref('');
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,p,t,i,s]=await Promise.all([
 request({url:'/api/lc/data-service/api_jd_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_jd_plan_page',method:'post',data:{planStatus:'ALL',keyword:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jd_task_page',method:'post',data:{taskStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jd_issue_page',method:'post',data:{issueStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jd_score_page',method:'post',data:{scoreStatus:'ALL',pageNum:1,pageSize:100}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 plans.value=rowsOf(p);tasks.value=rowsOf(t);issues.value=rowsOf(i);scores.value=rowsOf(s);}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+('');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[2] || (_cache[2] = createElementVNode("div", { class: "t" }, "监督检查总览", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 问题逾期自动升级，屡犯标记重点", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('检查任务','lc_inspect_task_jd')))
      }, "新建检查")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(k.plan_done) + "%", 1),
        _cache[3] || (_cache[3] = createElementVNode("span", null, "计划完成率", -1)),
        createElementVNode("i", null, "检查任务 " + toDisplayString(k.task_cnt), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(k.issue_open), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "未销号问题", -1)),
        createElementVNode("i", null, "整改率 " + toDisplayString(k.rect_rate) + "%", 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(k.avg_score), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "考核均分", -1)),
        _cache[6] || (_cache[6] = createElementVNode("i", null, "按学期", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("b", null, toDisplayString(k.credit_bad), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "失信食堂", -1)),
        _cache[8] || (_cache[8] = createElementVNode("i", null, "含严重失信", -1))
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
    (tab.value==='plan')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          _cache[10] || (_cache[10] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "检查计划"),
            createElementVNode("span", { class: "hint" }, "高风险学校建议加密检查")
          ], -1)),
          createElementVNode("table", _hoisted_12, [
            _cache[9] || (_cache[9] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "计划名称"),
                createElementVNode("th", null, "类型"),
                createElementVNode("th", null, "对象"),
                createElementVNode("th", null, "日期"),
                createElementVNode("th", null, "检查组"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(plans.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.plan_name), 1),
                  createElementVNode("td", null, toDisplayString(r.inspect_type), 1),
                  createElementVNode("td", null, toDisplayString(r.target_school), 1),
                  createElementVNode("td", null, toDisplayString(r.plan_date), 1),
                  createElementVNode("td", null, toDisplayString(r.team), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.plan_status==='已完成'?'ok':'wt'])
                    }, toDisplayString(r.plan_status), 3)
                  ])
                ]))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='task')
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          _cache[12] || (_cache[12] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "检查任务"),
            createElementVNode("span", { class: "hint" }, "扣分须有依据，文书须签收")
          ], -1)),
          createElementVNode("table", _hoisted_14, [
            _cache[11] || (_cache[11] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "计划编号"),
                createElementVNode("th", null, "日期"),
                createElementVNode("th", null, "对象"),
                createElementVNode("th", null, "检查人"),
                createElementVNode("th", null, "得分"),
                createElementVNode("th", null, "结论"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(tasks.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:r.conclusion==='不符合'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.plan_no), 1),
                  createElementVNode("td", null, toDisplayString(r.inspect_date), 1),
                  createElementVNode("td", null, toDisplayString(r.target_school), 1),
                  createElementVNode("td", null, toDisplayString(r.inspector), 1),
                  createElementVNode("td", null, toDisplayString(r.score), 1),
                  createElementVNode("td", null, toDisplayString(r.conclusion), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.task_status==='已签收'?'ok':'wt'])
                    }, toDisplayString(r.task_status), 3)
                  ])
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='issue')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          _cache[14] || (_cache[14] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "问题清单"),
            createElementVNode("span", { class: "hint" }, "逾期升级、销号需复核")
          ], -1)),
          createElementVNode("table", _hoisted_16, [
            _cache[13] || (_cache[13] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "严重程度"),
                createElementVNode("th", null, "问题描述"),
                createElementVNode("th", null, "依据"),
                createElementVNode("th", null, "期限"),
                createElementVNode("th", null, "屡犯"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(issues.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:r.severity==='严重'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.severity), 1),
                  createElementVNode("td", null, toDisplayString(r.description), 1),
                  createElementVNode("td", null, toDisplayString(r.legal_basis), 1),
                  createElementVNode("td", null, toDisplayString(r.due_date), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.repeat_flag==='是'?'bad':''])
                    }, toDisplayString(r.repeat_flag), 3)
                  ]),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.issue_status==='已销号'?'ok':'wt'])
                    }, toDisplayString(r.issue_status), 3)
                  ])
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='score')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          _cache[16] || (_cache[16] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "考核评分"),
            createElementVNode("span", { class: "hint" }, "连续低分纳入重点监管")
          ], -1)),
          createElementVNode("table", _hoisted_18, [
            _cache[15] || (_cache[15] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "考核对象"),
                createElementVNode("th", null, "周期"),
                createElementVNode("th", null, "综合得分"),
                createElementVNode("th", null, "等级"),
                createElementVNode("th", null, "排名"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(scores.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.target_school), 1),
                  createElementVNode("td", null, toDisplayString(r.period), 1),
                  createElementVNode("td", null, toDisplayString(r.total_score), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.grade==='优秀'?'ok':(r.grade==='不合格'?'bad':'wt')])
                    }, toDisplayString(r.grade), 3)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.rank_no), 1),
                  createElementVNode("td", null, toDisplayString(r.score_status), 1)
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b7f35b31"]]);

export { Page, Page as default };
