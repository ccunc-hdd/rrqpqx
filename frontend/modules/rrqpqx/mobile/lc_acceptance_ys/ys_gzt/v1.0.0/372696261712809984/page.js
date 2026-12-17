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
const _hoisted_8 = { class: "tb" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "l"
};
const _hoisted_11 = ["onClick"];
const _hoisted_12 = { class: "mm" };
const _hoisted_13 = { class: "t1" };
const _hoisted_14 = { class: "t2" };
const _hoisted_15 = {
  key: 1,
  class: "l"
};
const _hoisted_16 = { class: "mm" };
const _hoisted_17 = { class: "t1" };
const _hoisted_18 = { class: "t2" };
const _hoisted_19 = {
  key: 2,
  class: "l"
};
const _hoisted_20 = { class: "mm" };
const _hoisted_21 = { class: "t1" };
const _hoisted_22 = { class: "t2" };
const _hoisted_23 = { class: "d" };
const _hoisted_24 = {
  key: 0,
  class: "e"
};
const _hoisted_25 = { class: "f" };
const _hoisted_26 = {
  key: 3,
  class: "mk"
};
const _hoisted_27 = { class: "bx full" };
const _hoisted_28 = { class: "bh" };
const _hoisted_29 = ["src"];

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
const today=new Date().toISOString().slice(0,10); const userName=ref(''); const tab=ref('acc');
const accs=ref([]); const quicks=ref([]); const stocks=ref([]);
const k=reactive({accept_today:0,quick_bad:0,stock_alert:0});
const fr=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'acc',n:'验收'},{k:'quick',n:'快检'},{k:'stock',n:'库存'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,a,q,s]=await Promise.all([
 request({url:'/api/lc/data-service/api_ys_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_ys_accept_page',method:'post',data:{acceptResult:'ALL',keyword:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_ys_quick_page',method:'post',data:{checkResult:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_ys_stock_alert',method:'post',data:{}})]);
 const d=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(d[x]!==undefined)k[x]=Number(d[x]);});
 accs.value=rowsOf(a);quicks.value=rowsOf(q);stocks.value=rowsOf(s);}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "验收仓储", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(k.accept_today), 1),
          _cache[2] || (_cache[2] = createElementVNode("span", null, "今日验收", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(k.quick_bad), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "快检超标", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(k.stock_alert), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "临期", -1))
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
    (tab.value==='acc')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(accs.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["it", {bad:r.accept_result==='拒收退货'}]),
              onClick: $event => (open('到货验收','lc_acceptance_ys',r.id))
            }, [
              createElementVNode("div", _hoisted_12, [
                createElementVNode("div", _hoisted_13, toDisplayString(r.item_name) + " · " + toDisplayString(r.qty), 1),
                createElementVNode("div", _hoisted_14, toDisplayString(r.accept_no) + " · " + toDisplayString(r.supplier_name), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.accept_result==='合格入库'?'ok':'bad'])
              }, toDisplayString(r.accept_result), 3)
            ], 10, _hoisted_11))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='quick')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(quicks.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["it", {bad:r.check_result==='超标'}])
            }, [
              createElementVNode("div", _hoisted_16, [
                createElementVNode("div", _hoisted_17, toDisplayString(r.sample_name), 1),
                createElementVNode("div", _hoisted_18, toDisplayString(r.check_item) + " · " + toDisplayString(r.check_value), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.check_result==='合格'?'ok':'bad'])
              }, toDisplayString(r.check_result), 3)
            ], 2))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='stock')
      ? (openBlock(), createElementBlock("div", _hoisted_19, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(stocks.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.batch_no,
              class: normalizeClass(["it", {bad:r.days_left<0,warn:r.days_left>=0}])
            }, [
              createElementVNode("div", _hoisted_20, [
                createElementVNode("div", _hoisted_21, toDisplayString(r.item_name) + " · " + toDisplayString(r.qty), 1),
                createElementVNode("div", _hoisted_22, toDisplayString(r.batch_no) + " · 至 " + toDisplayString(r.expire_date), 1)
              ]),
              createElementVNode("span", _hoisted_23, toDisplayString(r.days_left) + " 天", 1)
            ], 2))
          }), 128)),
          (!stocks.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_24, "无临期批次"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_25, [
      createElementVNode("button", {
        class: "fb",
        onClick: _cache[0] || (_cache[0] = $event => (open('到货验收','lc_acceptance_ys',null)))
      }, "登记验收")
    ]),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_26, [
          createElementVNode("div", _hoisted_27, [
            createElementVNode("div", _hoisted_28, [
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
                }, null, 8, _hoisted_29))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-34298355"]]);

export { Page, Page as default };
