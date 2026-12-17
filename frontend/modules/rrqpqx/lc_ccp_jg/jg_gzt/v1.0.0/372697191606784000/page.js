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
const _hoisted_6 = { class: "k o" };
const _hoisted_7 = { class: "k r" };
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
  class: "mk"
};
const _hoisted_18 = { class: "md" };
const _hoisted_19 = { class: "mh" };
const _hoisted_20 = ["src"];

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
const tab=ref('ccp'); const ccps=ref([]); const samples=ref([]); const disinfects=ref([]);
const k=reactive({ccp_today:0,ccp_abnormal:0,sample_missing:0,disinfect_bad:0,serve_abnormal:0,waste_diff:0});
const tabs=[{k:'ccp',n:'关键控制点'},{k:'sample',n:'留样'},{k:'disinfect',n:'消毒'}];
const fr=ref(false); const fu=ref(''); const ft=ref('');
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,c,s,d]=await Promise.all([
 request({url:'/api/lc/data-service/api_jg_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_jg_ccp_page',method:'post',data:{processStage:'ALL',checkResult:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jg_sample_page',method:'post',data:{sampleStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jg_disinfect_page',method:'post',data:{disinfectResult:'ALL',pageNum:1,pageSize:100}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 ccps.value=rowsOf(c);samples.value=rowsOf(s);disinfects.value=rowsOf(d);}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+('');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[2] || (_cache[2] = createElementVNode("div", { class: "t" }, "加工管控总览", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 超限必须处置，记录不可补录", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('关键控制点打卡','lc_ccp_jg')))
      }, "登记打卡")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(k.ccp_today), 1),
        _cache[3] || (_cache[3] = createElementVNode("span", null, "今日打卡", -1)),
        createElementVNode("i", null, "超限 " + toDisplayString(k.ccp_abnormal), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(k.sample_missing), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "留样不足", -1)),
        _cache[5] || (_cache[5] = createElementVNode("i", null, "低于 125g", -1))
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(k.disinfect_bad), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "消毒不达标", -1)),
        _cache[7] || (_cache[7] = createElementVNode("i", null, "含已重消", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("b", null, toDisplayString(k.serve_abnormal), 1),
        _cache[8] || (_cache[8] = createElementVNode("span", null, "供餐异常", -1)),
        _cache[9] || (_cache[9] = createElementVNode("i", null, "超时/低温", -1))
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
    (tab.value==='ccp')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          _cache[11] || (_cache[11] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "关键控制点打卡"),
            createElementVNode("span", { class: "hint" }, "中心温度低于标准即判超限")
          ], -1)),
          createElementVNode("table", _hoisted_12, [
            _cache[10] || (_cache[10] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "日期"),
                createElementVNode("th", null, "环节"),
                createElementVNode("th", null, "控制项"),
                createElementVNode("th", null, "标准值"),
                createElementVNode("th", null, "实测值"),
                createElementVNode("th", null, "结论"),
                createElementVNode("th", null, "打卡人")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(ccps.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:r.check_result==='超限'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.check_date), 1),
                  createElementVNode("td", null, toDisplayString(r.process_stage), 1),
                  createElementVNode("td", null, toDisplayString(r.control_item), 1),
                  createElementVNode("td", null, toDisplayString(r.standard_value), 1),
                  createElementVNode("td", null, toDisplayString(r.actual_value), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.check_result==='合格'?'ok':'bad'])
                    }, toDisplayString(r.check_result), 3)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.check_user), 1)
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='sample')
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          _cache[13] || (_cache[13] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "留样记录"),
            createElementVNode("span", { class: "hint" }, "每样 ≥125g，冷藏 48 小时")
          ], -1)),
          createElementVNode("table", _hoisted_14, [
            _cache[12] || (_cache[12] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "日期"),
                createElementVNode("th", null, "餐次"),
                createElementVNode("th", null, "菜品"),
                createElementVNode("th", null, "留样量"),
                createElementVNode("th", null, "柜温"),
                createElementVNode("th", null, "销毁时间"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(samples.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({warn:r.sample_weight<125})
                }, [
                  createElementVNode("td", null, toDisplayString(r.sample_date), 1),
                  createElementVNode("td", null, toDisplayString(r.meal_time), 1),
                  createElementVNode("td", null, toDisplayString(r.dish_name), 1),
                  createElementVNode("td", null, toDisplayString(r.sample_weight), 1),
                  createElementVNode("td", null, toDisplayString(r.cabinet_temp), 1),
                  createElementVNode("td", null, toDisplayString(r.destroy_time), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.sample_status==='已销毁'?'ok':'wt'])
                    }, toDisplayString(r.sample_status), 3)
                  ])
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='disinfect')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          _cache[15] || (_cache[15] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "清洗消毒"),
            createElementVNode("span", { class: "hint" }, "不达标自动转重消")
          ], -1)),
          createElementVNode("table", _hoisted_16, [
            _cache[14] || (_cache[14] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "日期"),
                createElementVNode("th", null, "餐用具"),
                createElementVNode("th", null, "数量"),
                createElementVNode("th", null, "方式"),
                createElementVNode("th", null, "温度"),
                createElementVNode("th", null, "结论"),
                createElementVNode("th", null, "操作人")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(disinfects.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:r.disinfect_result==='不达标'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.disinfect_date), 1),
                  createElementVNode("td", null, toDisplayString(r.tableware), 1),
                  createElementVNode("td", null, toDisplayString(r.qty), 1),
                  createElementVNode("td", null, toDisplayString(r.disinfect_type), 1),
                  createElementVNode("td", null, toDisplayString(r.disinfect_temp), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.disinfect_result==='达标'?'ok':'bad'])
                    }, toDisplayString(r.disinfect_result), 3)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.oper_user), 1)
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          createElementVNode("div", _hoisted_18, [
            createElementVNode("div", _hoisted_19, [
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
                }, null, 8, _hoisted_20))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-a7621748"]]);

export { Page, Page as default };
