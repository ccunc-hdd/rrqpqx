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
const tab=ref('plan'); const plans=ref([]); const records=ref([]); const complaints=ref([]); const surveys=ref([]);
const k=reactive({plan_week:0,record_cnt:0,complaint_pending:0,complaint_rate:0,survey_score:0,public_missing:0});
const tabs=[{k:'plan',n:'陪餐排班'},{k:'record',n:'陪餐记录'},{k:'complaint',n:'投诉'},{k:'survey',n:'满意度'}];
const fr=ref(false); const fu=ref(''); const ft=ref('');
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,p,rc,cp,sv]=await Promise.all([
 request({url:'/api/lc/data-service/api_gz_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_gz_plan_page',method:'post',data:{planStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_gz_record_page',method:'post',data:{recordStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_gz_complaint_page',method:'post',data:{handleStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_gz_survey_page',method:'post',data:{surveyStatus:'ALL',pageNum:1,pageSize:100}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 plans.value=rowsOf(p);records.value=rowsOf(rc);complaints.value=rowsOf(cp);surveys.value=rowsOf(sv);}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+('');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[2] || (_cache[2] = createElementVNode("div", { class: "t" }, "共治公示总览", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 公示九栏目未齐会提示", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('集中用餐公示','lc_public_info_gz')))
      }, "发布公示")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(k.plan_week), 1),
        _cache[3] || (_cache[3] = createElementVNode("span", null, "本周待陪餐", -1)),
        createElementVNode("i", null, "记录 " + toDisplayString(k.record_cnt), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(k.complaint_pending), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "待办投诉", -1)),
        createElementVNode("i", null, "办结率 " + toDisplayString(k.complaint_rate) + "%", 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(k.survey_score), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "满意度均分", -1)),
        _cache[6] || (_cache[6] = createElementVNode("i", null, "满分 5 分", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("b", null, toDisplayString(k.public_missing), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "公示缺栏目", -1)),
        _cache[8] || (_cache[8] = createElementVNode("i", null, "共 9 个栏目", -1))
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
            createElementVNode("span", null, "陪餐排班"),
            createElementVNode("span", { class: "hint" }, "每餐至少一名校级领导")
          ], -1)),
          createElementVNode("table", _hoisted_12, [
            _cache[9] || (_cache[9] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "周次"),
                createElementVNode("th", null, "日期"),
                createElementVNode("th", null, "餐次"),
                createElementVNode("th", null, "陪餐人"),
                createElementVNode("th", null, "职务"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(plans.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.week_no), 1),
                  createElementVNode("td", null, toDisplayString(r.dining_date), 1),
                  createElementVNode("td", null, toDisplayString(r.meal_time), 1),
                  createElementVNode("td", null, toDisplayString(r.diner), 1),
                  createElementVNode("td", null, toDisplayString(r.duty), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.plan_status==='已闭环'?'ok':'wt'])
                    }, toDisplayString(r.plan_status), 3)
                  ])
                ]))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          _cache[12] || (_cache[12] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "陪餐记录"),
            createElementVNode("span", { class: "hint" }, "问题须转办并回填")
          ], -1)),
          createElementVNode("table", _hoisted_14, [
            _cache[11] || (_cache[11] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "日期"),
                createElementVNode("th", null, "餐次"),
                createElementVNode("th", null, "陪餐人"),
                createElementVNode("th", null, "菜品"),
                createElementVNode("th", null, "卫生"),
                createElementVNode("th", null, "问题"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(records.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.dining_date), 1),
                  createElementVNode("td", null, toDisplayString(r.meal_time), 1),
                  createElementVNode("td", null, toDisplayString(r.diner), 1),
                  createElementVNode("td", null, toDisplayString(r.dish_score), 1),
                  createElementVNode("td", null, toDisplayString(r.hygiene_score), 1),
                  createElementVNode("td", null, toDisplayString(r.problem), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.record_status==='问题已闭环'?'ok':'wt'])
                    }, toDisplayString(r.record_status), 3)
                  ])
                ]))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='complaint')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          _cache[14] || (_cache[14] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "投诉举报"),
            createElementVNode("span", { class: "hint" }, "限时办结，超时催办")
          ], -1)),
          createElementVNode("table", _hoisted_16, [
            _cache[13] || (_cache[13] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "编号"),
                createElementVNode("th", null, "来源"),
                createElementVNode("th", null, "投诉人"),
                createElementVNode("th", null, "对象"),
                createElementVNode("th", null, "匿名"),
                createElementVNode("th", null, "时限"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(complaints.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:r.handle_status==='待受理'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.complaint_no), 1),
                  createElementVNode("td", null, toDisplayString(r.source), 1),
                  createElementVNode("td", null, toDisplayString(r.anonymous==='是' ? '匿名' : r.complainant), 1),
                  createElementVNode("td", null, toDisplayString(r.target), 1),
                  createElementVNode("td", null, toDisplayString(r.anonymous), 1),
                  createElementVNode("td", null, toDisplayString(r.limit_days), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.handle_status==='已归档'?'ok':'wt'])
                    }, toDisplayString(r.handle_status), 3)
                  ])
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='survey')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          _cache[16] || (_cache[16] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "满意度调查"),
            createElementVNode("span", { class: "hint" }, "结果与整改承诺公示")
          ], -1)),
          createElementVNode("table", _hoisted_18, [
            _cache[15] || (_cache[15] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "学期"),
                createElementVNode("th", null, "综合"),
                createElementVNode("th", null, "口味"),
                createElementVNode("th", null, "营养"),
                createElementVNode("th", null, "价格"),
                createElementVNode("th", null, "卫生"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(surveys.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.term), 1),
                  createElementVNode("td", null, toDisplayString(r.total_score), 1),
                  createElementVNode("td", null, toDisplayString(r.taste_score), 1),
                  createElementVNode("td", null, toDisplayString(r.nutrition_score), 1),
                  createElementVNode("td", null, toDisplayString(r.price_score), 1),
                  createElementVNode("td", null, toDisplayString(r.hygiene_score), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.survey_status==='已整改'?'ok':'wt'])
                    }, toDisplayString(r.survey_status), 3)
                  ])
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-ef5b411d"]]);

export { Page, Page as default };
