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
const _hoisted_12 = { class: "ph" };
const _hoisted_13 = { class: "tl" };
const _hoisted_14 = { class: "tbl" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = {
  key: 1,
  class: "pn"
};
const _hoisted_17 = { class: "tbl" };
const _hoisted_18 = {
  key: 2,
  class: "pn"
};
const _hoisted_19 = { class: "tbl" };
const _hoisted_20 = {
  key: 3,
  class: "mk"
};
const _hoisted_21 = { class: "md" };
const _hoisted_22 = { class: "mh" };
const _hoisted_23 = ["src"];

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
const tab=ref('acc'); const kw=ref(''); const accs=ref([]); const quicks=ref([]); const stocks=ref([]);
const k=reactive({accept_today:0,reject_cnt:0,quick_total:0,quick_bad:0,stock_alert:0,trace_missing:0});
const tabs=[{k:'acc',n:'到货验收'},{k:'quick',n:'快检'},{k:'stock',n:'库存预警'}];
const fr=ref(false); const fu=ref(''); const ft=ref('');
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function loadKpi(){const r=await request({url:'/api/lc/data-service/api_ys_overview',method:'post',data:{}});const d=rowsOf(r)[0]||{};Object.keys(k).forEach(x=>{if(d[x]!==undefined)k[x]=Number(d[x]);});}
async function loadAcc(){const r=await request({url:'/api/lc/data-service/api_ys_accept_page',method:'post',data:{acceptResult:'ALL',keyword:kw.value||'ALL',pageNum:1,pageSize:100}});accs.value=rowsOf(r);}
async function loadQuick(){const r=await request({url:'/api/lc/data-service/api_ys_quick_page',method:'post',data:{checkResult:'ALL',pageNum:1,pageSize:100}});quicks.value=rowsOf(r);}
async function loadStock(){const r=await request({url:'/api/lc/data-service/api_ys_stock_alert',method:'post',data:{}});stocks.value=rowsOf(r);}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await Promise.all([loadKpi(),loadAcc(),loadQuick(),loadStock()]);});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[3] || (_cache[3] = createElementVNode("div", { class: "t" }, "验收仓储总览", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 过期批次自动锁定不得出库", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('到货验收','lc_acceptance_ys',null)))
      }, "登记验收")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(k.accept_today), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "今日验收", -1)),
        createElementVNode("i", null, "拒收 " + toDisplayString(k.reject_cnt), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(k.quick_total), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "今日快检", -1)),
        createElementVNode("i", null, "超标 " + toDisplayString(k.quick_bad), 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(k.stock_alert), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "临期批次", -1)),
        _cache[7] || (_cache[7] = createElementVNode("i", null, "30 天内", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("b", null, toDisplayString(k.trace_missing), 1),
        _cache[8] || (_cache[8] = createElementVNode("span", null, "溯源缺失", -1)),
        _cache[9] || (_cache[9] = createElementVNode("i", null, "链路不完整", -1))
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
    (tab.value==='acc')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          createElementVNode("div", _hoisted_12, [
            _cache[10] || (_cache[10] = createElementVNode("span", null, "到货验收", -1)),
            createElementVNode("div", _hoisted_13, [
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((kw).value = $event)),
                class: "ip",
                placeholder: "单号 / 供应商 / 品名",
                onKeyup: withKeys(loadAcc, ["enter"])
              }, null, 544), [
                [vModelText, kw.value]
              ]),
              createElementVNode("button", {
                class: "b",
                onClick: loadAcc
              }, "查询")
            ])
          ]),
          createElementVNode("table", _hoisted_14, [
            _cache[11] || (_cache[11] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "验收单"),
                createElementVNode("th", null, "供应商"),
                createElementVNode("th", null, "品名"),
                createElementVNode("th", null, "数量"),
                createElementVNode("th", null, "到货温度"),
                createElementVNode("th", null, "结论"),
                createElementVNode("th", null, "日期")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(accs.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:r.accept_result==='拒收退货'})
                }, [
                  createElementVNode("td", null, [
                    createElementVNode("a", {
                      onClick: $event => (openPage('到货验收','lc_acceptance_ys',r.id))
                    }, toDisplayString(r.accept_no), 9, _hoisted_15)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.supplier_name), 1),
                  createElementVNode("td", null, toDisplayString(r.item_name), 1),
                  createElementVNode("td", null, toDisplayString(r.qty), 1),
                  createElementVNode("td", null, toDisplayString(r.arrive_temp), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.accept_result==='合格入库'?'ok':'bad'])
                    }, toDisplayString(r.accept_result), 3)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.accept_date), 1)
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='quick')
      ? (openBlock(), createElementBlock("div", _hoisted_16, [
          _cache[13] || (_cache[13] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "快检记录"),
            createElementVNode("span", { class: "hint" }, "超标须下架封存并复检")
          ], -1)),
          createElementVNode("table", _hoisted_17, [
            _cache[12] || (_cache[12] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "样品"),
                createElementVNode("th", null, "批次"),
                createElementVNode("th", null, "检测项目"),
                createElementVNode("th", null, "检测值"),
                createElementVNode("th", null, "结论"),
                createElementVNode("th", null, "检测人")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(quicks.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:r.check_result==='超标'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.sample_name), 1),
                  createElementVNode("td", null, toDisplayString(r.batch_no), 1),
                  createElementVNode("td", null, toDisplayString(r.check_item), 1),
                  createElementVNode("td", null, toDisplayString(r.check_value), 1),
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
    (tab.value==='stock')
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          _cache[15] || (_cache[15] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "临期与过期库存"),
            createElementVNode("span", { class: "hint" }, "过期批次不得出库")
          ], -1)),
          createElementVNode("table", _hoisted_19, [
            _cache[14] || (_cache[14] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "批次"),
                createElementVNode("th", null, "品名"),
                createElementVNode("th", null, "库房"),
                createElementVNode("th", null, "数量"),
                createElementVNode("th", null, "保质期至"),
                createElementVNode("th", null, "剩余"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(stocks.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.batch_no,
                  class: normalizeClass({bad:r.days_left<0,warn:r.days_left>=0})
                }, [
                  createElementVNode("td", null, toDisplayString(r.batch_no), 1),
                  createElementVNode("td", null, toDisplayString(r.item_name), 1),
                  createElementVNode("td", null, toDisplayString(r.warehouse), 1),
                  createElementVNode("td", null, toDisplayString(r.qty), 1),
                  createElementVNode("td", null, toDisplayString(r.expire_date), 1),
                  createElementVNode("td", null, toDisplayString(r.days_left), 1),
                  createElementVNode("td", null, toDisplayString(r.stock_status), 1)
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_20, [
          createElementVNode("div", _hoisted_21, [
            createElementVNode("div", _hoisted_22, [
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
                }, null, 8, _hoisted_23))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9ed357d5"]]);

export { Page, Page as default };
