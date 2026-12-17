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
const _hoisted_11 = { class: "mm" };
const _hoisted_12 = { class: "t1" };
const _hoisted_13 = { class: "t2" };
const _hoisted_14 = {
  key: 1,
  class: "l"
};
const _hoisted_15 = { class: "mm" };
const _hoisted_16 = { class: "t1" };
const _hoisted_17 = { class: "t2" };
const _hoisted_18 = {
  key: 2,
  class: "l"
};
const _hoisted_19 = { class: "mm" };
const _hoisted_20 = { class: "t1" };
const _hoisted_21 = { class: "t2" };
const _hoisted_22 = { class: "g" };
const _hoisted_23 = {
  key: 3,
  class: "l"
};
const _hoisted_24 = { class: "mm" };
const _hoisted_25 = { class: "t1" };
const _hoisted_26 = { class: "t2" };
const _hoisted_27 = { class: "f" };
const _hoisted_28 = {
  key: 4,
  class: "mk"
};
const _hoisted_29 = { class: "bx full" };
const _hoisted_30 = { class: "bh" };
const _hoisted_31 = ["src"];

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
const today=new Date().toISOString().slice(0,10); const userName=ref(''); const tab=ref('book');
const books=ref([]); const pays=ref([]); const refunds=ref([]); const wastes=ref([]);
const k=reactive({diner_total:0,pay_rate:0,waste_rate:0});
const fr=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'book',n:'报餐'},{k:'pay',n:'缴费'},{k:'refund',n:'退费'},{k:'waste',n:'反浪费'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,b,p,rf,w]=await Promise.all([
 request({url:'/api/lc/data-service/api_jc_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_jc_book_page',method:'post',data:{bookStatus:'ALL',keyword:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jc_pay_page',method:'post',data:{payStatus:'ALL',keyword:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jc_refund_page',method:'post',data:{refundStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jc_waste_rank',method:'post',data:{}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 books.value=rowsOf(b);pays.value=rowsOf(p);refunds.value=rowsOf(rf);wastes.value=rowsOf(w);}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+('');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "就餐服务", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(k.diner_total), 1),
          _cache[2] || (_cache[2] = createElementVNode("span", null, "就餐人次", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(k.pay_rate) + "%", 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "缴费率", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(k.waste_rate) + "%", 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "浪费率", -1))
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
    (tab.value==='book')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(books.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_11, [
                createElementVNode("div", _hoisted_12, toDisplayString(r.class_name) + " · " + toDisplayString(r.diner_count) + " 人", 1),
                createElementVNode("div", _hoisted_13, toDisplayString(r.meal_date) + " · " + toDisplayString(r.meal_mode), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.book_status==='已备餐'?'ok':'wt'])
              }, toDisplayString(r.book_status), 3)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='pay')
      ? (openBlock(), createElementBlock("div", _hoisted_14, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(pays.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["it", {bad:r.pay_status==='欠费'}])
            }, [
              createElementVNode("div", _hoisted_15, [
                createElementVNode("div", _hoisted_16, toDisplayString(r.student_name), 1),
                createElementVNode("div", _hoisted_17, toDisplayString(r.class_name) + " · " + toDisplayString(r.paid_amount) + "/" + toDisplayString(r.should_pay), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.pay_status==='已缴清'?'ok':'wt'])
              }, toDisplayString(r.pay_status), 3)
            ], 2))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='refund')
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(refunds.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_19, [
                createElementVNode("div", _hoisted_20, toDisplayString(r.student_name) + " · " + toDisplayString(r.refund_amount), 1),
                createElementVNode("div", _hoisted_21, toDisplayString(r.refund_reason), 1)
              ]),
              createElementVNode("span", _hoisted_22, toDisplayString(r.refund_status), 1)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='waste')
      ? (openBlock(), createElementBlock("div", _hoisted_23, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(wastes.value, (r, i) => {
            return (openBlock(), createElementBlock("div", {
              key: i,
              class: normalizeClass(["it", {bad:r.waste_rate>=8}])
            }, [
              createElementVNode("div", _hoisted_24, [
                createElementVNode("div", _hoisted_25, toDisplayString(r.dish_name), 1),
                createElementVNode("div", _hoisted_26, toDisplayString(r.class_name) + " · 剩餐 " + toDisplayString(r.waste_qty) + "kg", 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.waste_rate>=8?'bad':'ok'])
              }, toDisplayString(r.waste_rate) + "%", 3)
            ], 2))
          }), 128))
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_27, [
      createElementVNode("button", {
        class: "fb",
        onClick: _cache[0] || (_cache[0] = $event => (open('缴费台账','lc_fee_pay_jc')))
      }, "登记缴费")
    ]),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_28, [
          createElementVNode("div", _hoisted_29, [
            createElementVNode("div", _hoisted_30, [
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
                }, null, 8, _hoisted_31))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d6f684f0"]]);

export { Page, Page as default };
