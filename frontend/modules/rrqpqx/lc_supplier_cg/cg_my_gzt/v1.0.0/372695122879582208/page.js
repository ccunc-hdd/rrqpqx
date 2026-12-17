const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "pg2" };
const _hoisted_2 = { class: "hd" };
const _hoisted_3 = { class: "s" };
const _hoisted_4 = { class: "ks" };
const _hoisted_5 = { class: "k" };
const _hoisted_6 = { class: "k o" };
const _hoisted_7 = { class: "k c" };
const _hoisted_8 = { class: "tabs" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "pn"
};
const _hoisted_11 = { class: "rw" };
const _hoisted_12 = { class: "rw" };
const _hoisted_13 = { class: "rw" };
const _hoisted_14 = { class: "tg" };
const _hoisted_15 = {
  key: 1,
  class: "pn"
};
const _hoisted_16 = { class: "tbl" };
const _hoisted_17 = {
  key: 0,
  class: "ep"
};
const _hoisted_18 = {
  key: 2,
  class: "pn"
};
const _hoisted_19 = { class: "tbl" };
const _hoisted_20 = ["onClick"];
const _hoisted_21 = {
  key: 0,
  class: "ep"
};
const _hoisted_22 = {
  key: 3,
  class: "pn"
};
const _hoisted_23 = { class: "rw" };
const _hoisted_24 = {
  key: 4,
  class: "mk"
};
const _hoisted_25 = { class: "md" };
const _hoisted_26 = { class: "mh" };
const _hoisted_27 = ["src"];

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

const today=new Date().toISOString().slice(0,10);
const tab=ref('apply'); const sup=ref({}); const inquiries=ref([]); const orders=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const winCnt=computed(()=>inquiries.value.filter(x=>x.is_win==='是').length);
const tabs=[{k:'apply',n:'准入申请'},{k:'quote',n:'询价报价'},{k:'order',n:'我的订单'},{k:'assess',n:'考评记录'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function load(){
  let uid='ALL';try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');uid=u.userId||'ALL';}catch(e){}
  const s=await request({url:'/api/lc/data-service/api_cg_my_supplier',method:'post',data:{userId:uid}});
  sup.value=rowsOf(s)[0]||{};
  const nm=sup.value.supplier_name||'ALL';
  const [i,o]=await Promise.all([
    request({url:'/api/lc/data-service/api_cg_my_inquiry',method:'post',data:{supplierName:nm}}),
    request({url:'/lowCode/data/lc_purchase_order_cg/list',method:'get',params:{pageNum:1,pageSize:50}})]);
  inquiries.value=rowsOf(i); orders.value=((o.rows||o.data)||[]).filter(x=>nm==='ALL'||x.supplier_name===nm);
}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[2] || (_cache[2] = createElementVNode("div", { class: "t" }, "我的供应", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(sup.value.supplier_name || '未绑定供应商') + " · " + toDisplayString(sup.value.supplier_type || '—') + " · " + toDisplayString(unref(today)), 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('供应商','lc_supplier_cg',sup.value.id)))
      }, "更新资质")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(sup.value.supplier_status || '—'), 1),
        _cache[3] || (_cache[3] = createElementVNode("span", null, "准入状态", -1)),
        createElementVNode("i", null, "证照至 " + toDisplayString(sup.value.license_expire || '—'), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(sup.value.assess_score || 0), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "考评得分", -1)),
        _cache[5] || (_cache[5] = createElementVNode("i", null, "月度", -1))
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(inquiries.value.length), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "报价记录", -1)),
        createElementVNode("i", null, "中标 " + toDisplayString(winCnt.value), 1)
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
    (tab.value==='apply')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          createElementVNode("div", _hoisted_11, [
            _cache[7] || (_cache[7] = createElementVNode("div", null, [
              createElementVNode("b", null, "营业执照与许可证"),
              createElementVNode("span", null, "由采购员审核，过期自动暂停下单")
            ], -1)),
            createElementVNode("span", {
              class: normalizeClass(["tg", sup.value.supplier_status==='合格'?'ok':'wt'])
            }, toDisplayString(sup.value.supplier_status), 3)
          ]),
          createElementVNode("div", _hoisted_12, [
            createElementVNode("div", null, [
              _cache[8] || (_cache[8] = createElementVNode("b", null, "供应品类", -1)),
              createElementVNode("span", null, toDisplayString(sup.value.food_category || '—'), 1)
            ]),
            _cache[9] || (_cache[9] = createElementVNode("span", { class: "tg" }, "SELF", -1))
          ]),
          createElementVNode("div", _hoisted_13, [
            _cache[10] || (_cache[10] = createElementVNode("div", null, [
              createElementVNode("b", null, "考评等级"),
              createElementVNode("span", null, "连续两月不合格将进入预警")
            ], -1)),
            createElementVNode("span", _hoisted_14, toDisplayString(sup.value.assess_score || 0) + " 分", 1)
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='quote')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          createElementVNode("table", _hoisted_16, [
            _cache[11] || (_cache[11] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "计划"),
                createElementVNode("th", null, "品名"),
                createElementVNode("th", null, "报价"),
                createElementVNode("th", null, "报价日期"),
                createElementVNode("th", null, "结果")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(inquiries.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.plan_name), 1),
                  createElementVNode("td", null, toDisplayString(r.item_name), 1),
                  createElementVNode("td", null, toDisplayString(r.quote_price), 1),
                  createElementVNode("td", null, toDisplayString(r.quote_date), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.is_win==='是'?'ok':''])
                    }, toDisplayString(r.is_win), 3)
                  ])
                ]))
              }), 128))
            ])
          ]),
          (!inquiries.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_17, "暂无报价记录"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='order')
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          createElementVNode("table", _hoisted_19, [
            _cache[12] || (_cache[12] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "订单号"),
                createElementVNode("th", null, "品名"),
                createElementVNode("th", null, "数量"),
                createElementVNode("th", null, "金额"),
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
                  createElementVNode("td", null, toDisplayString(r.item_name), 1),
                  createElementVNode("td", null, toDisplayString(r.qty), 1),
                  createElementVNode("td", null, toDisplayString(r.amount), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.order_status==='已验收'?'ok':'wt'])
                    }, toDisplayString(r.order_status), 3)
                  ])
                ], 8, _hoisted_20))
              }), 128))
            ])
          ]),
          (!orders.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_21, "暂无订单"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='assess')
      ? (openBlock(), createElementBlock("div", _hoisted_22, [
          createElementVNode("div", _hoisted_23, [
            createElementVNode("div", null, [
              _cache[13] || (_cache[13] = createElementVNode("b", null, "最近考评", -1)),
              createElementVNode("span", null, toDisplayString(sup.value.assess_score || 0) + " 分 · " + toDisplayString(sup.value.supplier_status), 1)
            ]),
            _cache[14] || (_cache[14] = createElementVNode("span", { class: "tg" }, "月度更新", -1))
          ]),
          _cache[15] || (_cache[15] = createElementVNode("div", { class: "rw" }, [
            createElementVNode("div", null, [
              createElementVNode("b", null, "考评维度"),
              createElementVNode("span", null, "供货及时率、验收合格率、快检合格率、证照有效性、价格与服务")
            ])
          ], -1))
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_24, [
          createElementVNode("div", _hoisted_25, [
            createElementVNode("div", _hoisted_26, [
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
                }, null, 8, _hoisted_27))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-87509c5b"]]);

export { Page, Page as default };
