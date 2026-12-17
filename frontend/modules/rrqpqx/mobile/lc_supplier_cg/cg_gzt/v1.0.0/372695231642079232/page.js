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
const _hoisted_8 = { class: "ki" };
const _hoisted_9 = { class: "tb" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = {
  key: 0,
  class: "l"
};
const _hoisted_12 = ["onClick"];
const _hoisted_13 = { class: "mm" };
const _hoisted_14 = { class: "t1" };
const _hoisted_15 = { class: "t2" };
const _hoisted_16 = {
  key: 0,
  class: "e"
};
const _hoisted_17 = {
  key: 1,
  class: "l"
};
const _hoisted_18 = { class: "mm" };
const _hoisted_19 = { class: "t1" };
const _hoisted_20 = { class: "t2" };
const _hoisted_21 = { class: "d" };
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
const _hoisted_28 = {
  key: 0,
  class: "e"
};
const _hoisted_29 = {
  key: 3,
  class: "l"
};
const _hoisted_30 = { class: "mm" };
const _hoisted_31 = { class: "t1" };
const _hoisted_32 = { class: "t2" };
const _hoisted_33 = {
  key: 0,
  class: "e"
};
const _hoisted_34 = { class: "f" };
const _hoisted_35 = {
  key: 4,
  class: "mk"
};
const _hoisted_36 = { class: "bx full" };
const _hoisted_37 = { class: "bh" };
const _hoisted_38 = ["src"];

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
const today=new Date().toISOString().slice(0,10); const userName=ref(''); const tab=ref('sup');
const sups=ref([]); const alerts=ref([]); const orders=ref([]); const tickets=ref([]);
const k=reactive({supplier_cnt:0,license_alert:0,order_pending:0,ticket_missing:0});
const fr=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'sup',n:'供应商'},{k:'lic',n:'临期'},{k:'ord',n:'订单'},{k:'ticket',n:'缺票'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,s,l,d,t]=await Promise.all([
 request({url:'/api/lc/data-service/api_cg_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_cg_supplier_page',method:'post',data:{supplierStatus:'ALL',keyword:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_cg_license_alert',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_cg_order_page',method:'post',data:{orderStatus:'ALL',keyword:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_cg_ticket_missing',method:'post',data:{}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 sups.value=rowsOf(s);alerts.value=rowsOf(l);orders.value=rowsOf(d);tickets.value=rowsOf(t);}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[6] || (_cache[6] = createElementVNode("div", { class: "t" }, "食材采购", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(k.supplier_cnt), 1),
          _cache[2] || (_cache[2] = createElementVNode("span", null, "供应商", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(k.license_alert), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "临期", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(k.order_pending), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "在途", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("b", null, toDisplayString(k.ticket_missing), 1),
          _cache[5] || (_cache[5] = createElementVNode("span", null, "缺票", -1))
        ])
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
          (openBlock(true), createElementBlock(Fragment, null, renderList(sups.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('供应商','lc_supplier_cg',r.id))
            }, [
              createElementVNode("div", _hoisted_13, [
                createElementVNode("div", _hoisted_14, toDisplayString(r.supplier_name), 1),
                createElementVNode("div", _hoisted_15, toDisplayString(r.food_category) + " · 至 " + toDisplayString(r.license_expire), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.supplier_status==='合格'?'ok':'wt'])
              }, toDisplayString(r.supplier_status), 3)
            ], 8, _hoisted_12))
          }), 128)),
          (!sups.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_16, "暂无供应商"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='lic')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(alerts.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it warn"
            }, [
              createElementVNode("div", _hoisted_18, [
                createElementVNode("div", _hoisted_19, toDisplayString(r.supplier_name), 1),
                createElementVNode("div", _hoisted_20, toDisplayString(r.license_no) + " · 至 " + toDisplayString(r.license_expire), 1)
              ]),
              createElementVNode("span", _hoisted_21, toDisplayString(r.days_left) + " 天", 1)
            ]))
          }), 128)),
          (!alerts.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_22, "无临期证照"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='ord')
      ? (openBlock(), createElementBlock("div", _hoisted_23, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('采购订单','lc_purchase_order_cg',r.id))
            }, [
              createElementVNode("div", _hoisted_25, [
                createElementVNode("div", _hoisted_26, toDisplayString(r.item_name) + " · " + toDisplayString(r.qty), 1),
                createElementVNode("div", _hoisted_27, toDisplayString(r.order_no) + " · " + toDisplayString(r.supplier_name), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.order_status==='已验收'?'ok':'wt'])
              }, toDisplayString(r.order_status), 3)
            ], 8, _hoisted_24))
          }), 128)),
          (!orders.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_28, "暂无订单"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='ticket')
      ? (openBlock(), createElementBlock("div", _hoisted_29, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(tickets.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it bad"
            }, [
              createElementVNode("div", _hoisted_30, [
                createElementVNode("div", _hoisted_31, toDisplayString(r.item_name), 1),
                createElementVNode("div", _hoisted_32, toDisplayString(r.batch_no) + " · " + toDisplayString(r.supplier_name), 1)
              ]),
              _cache[7] || (_cache[7] = createElementVNode("span", { class: "g bad" }, "缺项", -1))
            ]))
          }), 128)),
          (!tickets.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_33, "票证齐全"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_34, [
      createElementVNode("button", {
        class: "fb",
        onClick: _cache[0] || (_cache[0] = $event => (open('供应商','lc_supplier_cg',null)))
      }, "新增供应商")
    ]),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_35, [
          createElementVNode("div", _hoisted_36, [
            createElementVNode("div", _hoisted_37, [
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
                }, null, 8, _hoisted_38))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-fe9bc295"]]);

export { Page, Page as default };
