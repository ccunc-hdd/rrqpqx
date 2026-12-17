const { ref, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_11 = { class: "it" };
const _hoisted_12 = { class: "mm" };
const _hoisted_13 = { class: "t2" };
const _hoisted_14 = { class: "it" };
const _hoisted_15 = { class: "mm" };
const _hoisted_16 = { class: "t2" };
const _hoisted_17 = {
  key: 1,
  class: "l"
};
const _hoisted_18 = { class: "mm" };
const _hoisted_19 = { class: "t1" };
const _hoisted_20 = { class: "t2" };
const _hoisted_21 = { class: "g" };
const _hoisted_22 = {
  key: 0,
  class: "e"
};
const _hoisted_23 = {
  key: 2,
  class: "l"
};
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "mm" };
const _hoisted_26 = { class: "t1" };
const _hoisted_27 = { class: "t2" };
const _hoisted_28 = { class: "g" };
const _hoisted_29 = {
  key: 0,
  class: "e"
};
const _hoisted_30 = {
  key: 3,
  class: "l"
};
const _hoisted_31 = { class: "it" };
const _hoisted_32 = { class: "g ok" };
const _hoisted_33 = {
  key: 4,
  class: "mk"
};
const _hoisted_34 = { class: "bx full" };
const _hoisted_35 = { class: "bh" };
const _hoisted_36 = ["src"];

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
const tab=ref('apply'); const sup=ref({}); const inquiries=ref([]); const orders=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'apply',n:'准入'},{k:'quote',n:'报价'},{k:'order',n:'订单'},{k:'assess',n:'考评'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function load(){
  let uid='ALL';try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');uid=u.userId||'ALL';}catch(e){}
  const s=await request({url:'/api/lc/data-service/api_cg_my_supplier',method:'post',data:{userId:uid}});sup.value=rowsOf(s)[0]||{};
  const nm=sup.value.supplier_name||'ALL';
  const [i,o]=await Promise.all([
   request({url:'/api/lc/data-service/api_cg_my_inquiry',method:'post',data:{supplierName:nm}}),
   request({url:'/lowCode/data/lc_purchase_order_cg/list',method:'get',params:{pageNum:1,pageSize:50}})]);
  inquiries.value=rowsOf(i); orders.value=((o.rows||o.data)||[]).filter(x=>nm==='ALL'||x.supplier_name===nm);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "我的供应", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(sup.value.supplier_name || '未绑定'), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(sup.value.supplier_status || '—'), 1),
          _cache[2] || (_cache[2] = createElementVNode("span", null, "准入", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(sup.value.assess_score || 0), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "考评", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(inquiries.value.length), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "报价", -1))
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
    (tab.value==='apply')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          createElementVNode("div", _hoisted_11, [
            createElementVNode("div", _hoisted_12, [
              _cache[6] || (_cache[6] = createElementVNode("div", { class: "t1" }, "许可证有效期至", -1)),
              createElementVNode("div", _hoisted_13, toDisplayString(sup.value.license_expire || '—'), 1)
            ]),
            createElementVNode("span", {
              class: normalizeClass(["g", sup.value.supplier_status==='合格'?'ok':'wt'])
            }, toDisplayString(sup.value.supplier_status), 3)
          ]),
          createElementVNode("div", _hoisted_14, [
            createElementVNode("div", _hoisted_15, [
              _cache[7] || (_cache[7] = createElementVNode("div", { class: "t1" }, "供应品类", -1)),
              createElementVNode("div", _hoisted_16, toDisplayString(sup.value.food_category || '—'), 1)
            ])
          ]),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[0] || (_cache[0] = $event => (open('供应商','lc_supplier_cg',sup.value.id)))
          }, "更新资质")
        ]))
      : createCommentVNode("", true),
    (tab.value==='quote')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(inquiries.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_18, [
                createElementVNode("div", _hoisted_19, toDisplayString(r.item_name) + " · " + toDisplayString(r.quote_price), 1),
                createElementVNode("div", _hoisted_20, toDisplayString(r.plan_name), 1)
              ]),
              createElementVNode("span", _hoisted_21, toDisplayString(r.is_win), 1)
            ]))
          }), 128)),
          (!inquiries.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_22, "暂无报价"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='order')
      ? (openBlock(), createElementBlock("div", _hoisted_23, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('采购订单','lc_purchase_order_cg',r.id))
            }, [
              createElementVNode("div", _hoisted_25, [
                createElementVNode("div", _hoisted_26, toDisplayString(r.item_name) + " · " + toDisplayString(r.qty), 1),
                createElementVNode("div", _hoisted_27, toDisplayString(r.order_no), 1)
              ]),
              createElementVNode("span", _hoisted_28, toDisplayString(r.order_status), 1)
            ], 8, _hoisted_24))
          }), 128)),
          (!orders.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_29, "暂无订单"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='assess')
      ? (openBlock(), createElementBlock("div", _hoisted_30, [
          createElementVNode("div", _hoisted_31, [
            _cache[8] || (_cache[8] = createElementVNode("div", { class: "mm" }, [
              createElementVNode("div", { class: "t1" }, "考评得分"),
              createElementVNode("div", { class: "t2" }, "供货及时率、验收与快检合格率、证照、价格服务")
            ], -1)),
            createElementVNode("span", _hoisted_32, toDisplayString(sup.value.assess_score || 0) + " 分", 1)
          ])
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_33, [
          createElementVNode("div", _hoisted_34, [
            createElementVNode("div", _hoisted_35, [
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
                }, null, 8, _hoisted_36))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-5ec2f240"]]);

export { Page, Page as default };
