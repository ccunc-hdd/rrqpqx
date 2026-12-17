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
const _hoisted_11 = ["onClick"];
const _hoisted_12 = {
  key: 0,
  class: "ep"
};
const _hoisted_13 = {
  key: 1,
  class: "pn"
};
const _hoisted_14 = {
  key: 0,
  class: "ep"
};
const _hoisted_15 = {
  key: 2,
  class: "pn"
};
const _hoisted_16 = { class: "tg" };
const _hoisted_17 = {
  key: 0,
  class: "ep"
};
const _hoisted_18 = {
  key: 3,
  class: "pn"
};
const _hoisted_19 = { class: "rw" };
const _hoisted_20 = { class: "rw" };
const _hoisted_21 = {
  key: 4,
  class: "mk"
};
const _hoisted_22 = { class: "md" };
const _hoisted_23 = { class: "mh" };
const _hoisted_24 = ["src"];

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
const tab=ref('today'); const accepts=ref([]); const quicks=ref([]); const stocks=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const rejectCnt=computed(()=>accepts.value.filter(x=>x.accept_result==='拒收退货').length);
const badCnt=computed(()=>quicks.value.filter(x=>x.check_result==='超标').length);
const stockCnt=computed(()=>stocks.value.length);
const tabs=[{k:'today',n:'今日到货'},{k:'quick',n:'快检'},{k:'in',n:'入库批次'},{k:'record',n:'我的记录'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function load(){
  let uid='ALL',name='ALL';
  try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');uid=u.userId||'ALL';name=u.nickName||'ALL';}catch(e){}
  const [a,q,s]=await Promise.all([
    request({url:'/api/lc/data-service/api_ys_my_today',method:'post',data:{userId:uid}}),
    request({url:'/api/lc/data-service/api_ys_my_quick',method:'post',data:{checkUser:name}}),
    request({url:'/lowCode/data/lc_stock_in_ys/list',method:'get',params:{pageNum:1,pageSize:100}})]);
  accepts.value=rowsOf(a); quicks.value=rowsOf(q); stocks.value=((s.rows||s.data)||[]).slice(0,50);
}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[4] || (_cache[4] = createElementVNode("div", { class: "t" }, "我的验收", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 今日到货逐批验收", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('到货验收','lc_acceptance_ys',null)))
      }, "开始验收")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(accepts.value.length), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "我的验收", -1)),
        createElementVNode("i", null, "拒收 " + toDisplayString(rejectCnt.value), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(quicks.value.length), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "我的快检", -1)),
        createElementVNode("i", null, "超标 " + toDisplayString(badCnt.value), 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(stockCnt.value), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "今日入库", -1)),
        _cache[8] || (_cache[8] = createElementVNode("i", null, "批次", -1))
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
              class: "rw",
              onClick: $event => (openPage('到货验收','lc_acceptance_ys',r.id))
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.item_name) + " · " + toDisplayString(r.qty), 1),
                createElementVNode("span", null, toDisplayString(r.accept_no) + " · " + toDisplayString(r.supplier_name), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.accept_result==='合格入库'?'ok':'bad'])
              }, toDisplayString(r.accept_result), 3)
            ], 8, _hoisted_11))
          }), 128)),
          (!accepts.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_12, "今日暂无到货"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='quick')
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(quicks.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw"
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.sample_name) + " · " + toDisplayString(r.check_item), 1),
                createElementVNode("span", null, toDisplayString(r.check_date), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.check_result==='合格'?'ok':'bad'])
              }, toDisplayString(r.check_result), 3)
            ]))
          }), 128)),
          (!quicks.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_14, "暂无快检记录"))
            : createCommentVNode("", true),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[1] || (_cache[1] = $event => (openPage('快检记录','lc_quickcheck_ys',null)))
          }, "登记快检")
        ]))
      : createCommentVNode("", true),
    (tab.value==='in')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(stocks.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.batch_no,
              class: "rw"
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.item_name) + " · " + toDisplayString(r.qty), 1),
                createElementVNode("span", null, toDisplayString(r.batch_no) + " · " + toDisplayString(r.warehouse), 1)
              ]),
              createElementVNode("span", _hoisted_16, toDisplayString(r.stock_status), 1)
            ]))
          }), 128)),
          (!stocks.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_17, "今日暂无入库"))
            : createCommentVNode("", true),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[2] || (_cache[2] = $event => (openPage('入库批次','lc_stock_in_ys',null)))
          }, "办理入库")
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          createElementVNode("div", _hoisted_19, [
            createElementVNode("div", null, [
              _cache[9] || (_cache[9] = createElementVNode("b", null, "验收记录", -1)),
              createElementVNode("span", null, "本人共 " + toDisplayString(accepts.value.length) + " 条，拒收 " + toDisplayString(rejectCnt.value) + " 条", 1)
            ]),
            _cache[10] || (_cache[10] = createElementVNode("span", { class: "tg" }, "SELF", -1))
          ]),
          createElementVNode("div", _hoisted_20, [
            createElementVNode("div", null, [
              _cache[11] || (_cache[11] = createElementVNode("b", null, "快检记录", -1)),
              createElementVNode("span", null, "本人共 " + toDisplayString(quicks.value.length) + " 条", 1)
            ]),
            _cache[12] || (_cache[12] = createElementVNode("span", { class: "tg" }, "SELF", -1))
          ])
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_21, [
          createElementVNode("div", _hoisted_22, [
            createElementVNode("div", _hoisted_23, [
              createElementVNode("span", null, toDisplayString(ft.value), 1),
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
                }, null, 8, _hoisted_24))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-fcbb5987"]]);

export { Page, Page as default };
