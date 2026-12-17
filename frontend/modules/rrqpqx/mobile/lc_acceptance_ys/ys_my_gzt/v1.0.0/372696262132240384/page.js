const { ref, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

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
  key: 0,
  class: "e"
};
const _hoisted_16 = {
  key: 1,
  class: "l"
};
const _hoisted_17 = { class: "mm" };
const _hoisted_18 = { class: "t1" };
const _hoisted_19 = { class: "t2" };
const _hoisted_20 = {
  key: 2,
  class: "l"
};
const _hoisted_21 = { class: "mm" };
const _hoisted_22 = { class: "t1" };
const _hoisted_23 = { class: "t2" };
const _hoisted_24 = { class: "g" };
const _hoisted_25 = {
  key: 3,
  class: "l"
};
const _hoisted_26 = { class: "it" };
const _hoisted_27 = { class: "mm" };
const _hoisted_28 = { class: "t2" };
const _hoisted_29 = { class: "it" };
const _hoisted_30 = { class: "mm" };
const _hoisted_31 = { class: "t2" };
const _hoisted_32 = {
  key: 4,
  class: "mk"
};
const _hoisted_33 = { class: "bx full" };
const _hoisted_34 = { class: "bh" };
const _hoisted_35 = ["src"];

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
const today=new Date().toISOString().slice(0,10); const userName=ref('');
const tab=ref('today'); const accepts=ref([]); const quicks=ref([]); const stocks=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'today',n:'今日'},{k:'quick',n:'快检'},{k:'in',n:'入库'},{k:'record',n:'记录'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function load(){
  let uid='ALL',name='ALL';
  try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');uid=u.userId||'ALL';name=u.nickName||'ALL';}catch(e){}
  const [a,q,s]=await Promise.all([
    request({url:'/api/lc/data-service/api_ys_my_today',method:'post',data:{userId:uid}}),
    request({url:'/api/lc/data-service/api_ys_my_quick',method:'post',data:{checkUser:name}}),
    request({url:'/lowCode/data/lc_stock_in_ys/list',method:'get',params:{pageNum:1,pageSize:50}})]);
  accepts.value=rowsOf(a);quicks.value=rowsOf(q);stocks.value=((s.rows||s.data)||[]);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[7] || (_cache[7] = createElementVNode("div", { class: "t" }, "我的验收", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(accepts.value.length), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "验收", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(quicks.value.length), 1),
          _cache[5] || (_cache[5] = createElementVNode("span", null, "快检", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(stocks.value.length), 1),
          _cache[6] || (_cache[6] = createElementVNode("span", null, "入库", -1))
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
    (tab.value==='today')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(accepts.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('到货验收','lc_acceptance_ys',r.id))
            }, [
              createElementVNode("div", _hoisted_12, [
                createElementVNode("div", _hoisted_13, toDisplayString(r.item_name) + " · " + toDisplayString(r.qty), 1),
                createElementVNode("div", _hoisted_14, toDisplayString(r.accept_no), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.accept_result==='合格入库'?'ok':'bad'])
              }, toDisplayString(r.accept_result), 3)
            ], 8, _hoisted_11))
          }), 128)),
          (!accepts.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_15, "暂无到货"))
            : createCommentVNode("", true),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[0] || (_cache[0] = $event => (open('到货验收','lc_acceptance_ys',null)))
          }, "开始验收")
        ]))
      : createCommentVNode("", true),
    (tab.value==='quick')
      ? (openBlock(), createElementBlock("div", _hoisted_16, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(quicks.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_17, [
                createElementVNode("div", _hoisted_18, toDisplayString(r.sample_name), 1),
                createElementVNode("div", _hoisted_19, toDisplayString(r.check_item) + " · " + toDisplayString(r.check_date), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.check_result==='合格'?'ok':'bad'])
              }, toDisplayString(r.check_result), 3)
            ]))
          }), 128)),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[1] || (_cache[1] = $event => (open('快检记录','lc_quickcheck_ys',null)))
          }, "登记快检")
        ]))
      : createCommentVNode("", true),
    (tab.value==='in')
      ? (openBlock(), createElementBlock("div", _hoisted_20, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(stocks.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.batch_no,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_21, [
                createElementVNode("div", _hoisted_22, toDisplayString(r.item_name) + " · " + toDisplayString(r.qty), 1),
                createElementVNode("div", _hoisted_23, toDisplayString(r.batch_no) + " · " + toDisplayString(r.warehouse), 1)
              ]),
              createElementVNode("span", _hoisted_24, toDisplayString(r.stock_status), 1)
            ]))
          }), 128)),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[2] || (_cache[2] = $event => (open('入库批次','lc_stock_in_ys',null)))
          }, "办理入库")
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_25, [
          createElementVNode("div", _hoisted_26, [
            createElementVNode("div", _hoisted_27, [
              _cache[8] || (_cache[8] = createElementVNode("div", { class: "t1" }, "验收记录", -1)),
              createElementVNode("div", _hoisted_28, "共 " + toDisplayString(accepts.value.length) + " 条", 1)
            ])
          ]),
          createElementVNode("div", _hoisted_29, [
            createElementVNode("div", _hoisted_30, [
              _cache[9] || (_cache[9] = createElementVNode("div", { class: "t1" }, "快检记录", -1)),
              createElementVNode("div", _hoisted_31, "共 " + toDisplayString(quicks.value.length) + " 条", 1)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_32, [
          createElementVNode("div", _hoisted_33, [
            createElementVNode("div", _hoisted_34, [
              createTextVNode(toDisplayString(ft.value), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[3] || (_cache[3] = $event => (fr.value=false))
              }, "×")
            ]),
            (fu.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: fu.value,
                  class: "ifr",
                  frameborder: "0"
                }, null, 8, _hoisted_35))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8daf2fd4"]]);

export { Page, Page as default };
