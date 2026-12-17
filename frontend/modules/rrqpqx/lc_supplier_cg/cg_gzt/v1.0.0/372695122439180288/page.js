const { ref, reactive, computed, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, withDirectives, withKeys, vModelText, createCommentVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_7 = { class: "k c" };
const _hoisted_8 = { class: "k r" };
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
const _hoisted_19 = { class: "ph" };
const _hoisted_20 = { class: "hint" };
const _hoisted_21 = { class: "tbl" };
const _hoisted_22 = ["onClick"];
const _hoisted_23 = {
  key: 3,
  class: "pn"
};
const _hoisted_24 = { class: "tbl" };
const _hoisted_25 = { class: "tg bad" };
const _hoisted_26 = {
  key: 0,
  class: "ep"
};
const _hoisted_27 = {
  key: 4,
  class: "mk"
};
const _hoisted_28 = { class: "md" };
const _hoisted_29 = { class: "mh" };
const _hoisted_30 = ["src"];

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
const tab=ref('sup'); const kw=ref(''); const sups=ref([]); const alerts=ref([]); const orders=ref([]); const tickets=ref([]);
const k=reactive({supplier_cnt:0,qualified_cnt:0,license_alert:0,order_pending:0,bid_cnt:0,ticket_missing:0});
const fr=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'sup',n:'供应商'},{k:'lic',n:'证照预警'},{k:'ord',n:'采购订单'},{k:'ticket',n:'票证缺项'}];
const totalAmount=computed(()=>orders.value.reduce((s,r)=>s+Number(r.amount||0),0));
function money(v){return Number(v||0).toLocaleString()}
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function loadKpi(){const r=await request({url:'/api/lc/data-service/api_cg_overview',method:'post',data:{}});const d=rowsOf(r)[0]||{};Object.keys(k).forEach(x=>{if(d[x]!==undefined)k[x]=Number(d[x]);});}
async function loadSup(){const r=await request({url:'/api/lc/data-service/api_cg_supplier_page',method:'post',data:{supplierStatus:'ALL',keyword:kw.value||'ALL',pageNum:1,pageSize:100}});sups.value=rowsOf(r);}
async function loadAlert(){const r=await request({url:'/api/lc/data-service/api_cg_license_alert',method:'post',data:{}});alerts.value=rowsOf(r);}
async function loadOrder(){const r=await request({url:'/api/lc/data-service/api_cg_order_page',method:'post',data:{orderStatus:'ALL',keyword:'ALL',pageNum:1,pageSize:100}});orders.value=rowsOf(r);}
async function loadTicket(){const r=await request({url:'/api/lc/data-service/api_cg_ticket_missing',method:'post',data:{}});tickets.value=rowsOf(r);}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await Promise.all([loadKpi(),loadSup(),loadAlert(),loadOrder(),loadTicket()]);});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[3] || (_cache[3] = createElementVNode("div", { class: "t" }, "采购与供应商总览", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 证照过期自动暂停下单", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('供应商','lc_supplier_cg',null)))
      }, "新增供应商")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(k.supplier_cnt), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "供应商", -1)),
        createElementVNode("i", null, "合格 " + toDisplayString(k.qualified_cnt), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(k.license_alert), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "证照临期", -1)),
        _cache[6] || (_cache[6] = createElementVNode("i", null, "90 天内", -1))
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(k.order_pending), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "在途订单", -1)),
        _cache[8] || (_cache[8] = createElementVNode("i", null, "待发货/配送中", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("b", null, toDisplayString(k.ticket_missing), 1),
        _cache[9] || (_cache[9] = createElementVNode("span", null, "票证缺项", -1)),
        _cache[10] || (_cache[10] = createElementVNode("i", null, "不得归档", -1))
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
    (tab.value==='sup')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          createElementVNode("div", _hoisted_12, [
            _cache[11] || (_cache[11] = createElementVNode("span", null, "供应商台账", -1)),
            createElementVNode("div", _hoisted_13, [
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((kw).value = $event)),
                class: "ip",
                placeholder: "名称 / 联系人",
                onKeyup: withKeys(loadSup, ["enter"])
              }, null, 544), [
                [vModelText, kw.value]
              ]),
              createElementVNode("button", {
                class: "b",
                onClick: loadSup
              }, "查询")
            ])
          ]),
          createElementVNode("table", _hoisted_14, [
            _cache[12] || (_cache[12] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "供应商"),
                createElementVNode("th", null, "类型"),
                createElementVNode("th", null, "品类"),
                createElementVNode("th", null, "许可证"),
                createElementVNode("th", null, "有效期至"),
                createElementVNode("th", null, "考评"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(sups.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, [
                    createElementVNode("a", {
                      onClick: $event => (openPage('供应商','lc_supplier_cg',r.id))
                    }, toDisplayString(r.supplier_name), 9, _hoisted_15)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.supplier_type), 1),
                  createElementVNode("td", null, toDisplayString(r.food_category), 1),
                  createElementVNode("td", null, toDisplayString(r.license_no), 1),
                  createElementVNode("td", null, toDisplayString(r.license_expire), 1),
                  createElementVNode("td", null, toDisplayString(r.assess_score), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.supplier_status==='合格'?'ok':'wt'])
                    }, toDisplayString(r.supplier_status), 3)
                  ])
                ]))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='lic')
      ? (openBlock(), createElementBlock("div", _hoisted_16, [
          _cache[14] || (_cache[14] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "证照临期供应商"),
            createElementVNode("span", { class: "hint" }, "到期未更新将暂停下单")
          ], -1)),
          createElementVNode("table", _hoisted_17, [
            _cache[13] || (_cache[13] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "供应商"),
                createElementVNode("th", null, "许可证"),
                createElementVNode("th", null, "有效期至"),
                createElementVNode("th", null, "剩余天数"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(alerts.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({warn:r.days_left<=30})
                }, [
                  createElementVNode("td", null, toDisplayString(r.supplier_name), 1),
                  createElementVNode("td", null, toDisplayString(r.license_no), 1),
                  createElementVNode("td", null, toDisplayString(r.license_expire), 1),
                  createElementVNode("td", null, toDisplayString(r.days_left), 1),
                  createElementVNode("td", null, toDisplayString(r.supplier_status), 1)
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='ord')
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          createElementVNode("div", _hoisted_19, [
            _cache[15] || (_cache[15] = createElementVNode("span", null, "采购订单", -1)),
            createElementVNode("span", _hoisted_20, "金额合计 " + toDisplayString(money(totalAmount.value)) + " 元", 1)
          ]),
          createElementVNode("table", _hoisted_21, [
            _cache[16] || (_cache[16] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "订单号"),
                createElementVNode("th", null, "供应商"),
                createElementVNode("th", null, "品名"),
                createElementVNode("th", null, "数量"),
                createElementVNode("th", null, "金额"),
                createElementVNode("th", null, "送货时间"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  onClick: $event => (openPage('采购订单','lc_purchase_order_cg',r.id))
                }, [
                  createElementVNode("td", null, toDisplayString(r.order_no), 1),
                  createElementVNode("td", null, toDisplayString(r.supplier_name), 1),
                  createElementVNode("td", null, toDisplayString(r.item_name), 1),
                  createElementVNode("td", null, toDisplayString(r.qty), 1),
                  createElementVNode("td", null, toDisplayString(r.amount), 1),
                  createElementVNode("td", null, toDisplayString(r.delivery_date), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.order_status==='已验收'?'ok':'wt'])
                    }, toDisplayString(r.order_status), 3)
                  ])
                ], 8, _hoisted_22))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='ticket')
      ? (openBlock(), createElementBlock("div", _hoisted_23, [
          _cache[18] || (_cache[18] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "票证缺项批次"),
            createElementVNode("span", { class: "hint" }, "补齐后方可归档")
          ], -1)),
          createElementVNode("table", _hoisted_24, [
            _cache[17] || (_cache[17] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "批次号"),
                createElementVNode("th", null, "供应商"),
                createElementVNode("th", null, "品名"),
                createElementVNode("th", null, "票证类型"),
                createElementVNode("th", null, "齐备情况")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(tickets.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:true})
                }, [
                  createElementVNode("td", null, toDisplayString(r.batch_no), 1),
                  createElementVNode("td", null, toDisplayString(r.supplier_name), 1),
                  createElementVNode("td", null, toDisplayString(r.item_name), 1),
                  createElementVNode("td", null, toDisplayString(r.ticket_type), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", _hoisted_25, toDisplayString(r.complete_flag), 1)
                  ])
                ]))
              }), 128))
            ])
          ]),
          (!tickets.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_26, "票证全部齐全"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_27, [
          createElementVNode("div", _hoisted_28, [
            createElementVNode("div", _hoisted_29, [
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
                }, null, 8, _hoisted_30))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-10470560"]]);

export { Page, Page as default };
