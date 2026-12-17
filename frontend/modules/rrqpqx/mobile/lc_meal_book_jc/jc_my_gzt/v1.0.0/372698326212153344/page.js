const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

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
  key: 0,
  class: "e"
};
const _hoisted_20 = {
  key: 2,
  class: "l"
};
const _hoisted_21 = { class: "mm" };
const _hoisted_22 = { class: "t1" };
const _hoisted_23 = { class: "t2" };
const _hoisted_24 = {
  key: 3,
  class: "l"
};
const _hoisted_25 = { class: "it" };
const _hoisted_26 = { class: "mm" };
const _hoisted_27 = { class: "t2" };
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
const userName=ref(''); const cls=ref(''); const tab=ref('book');
const books=ref([]); const pays=ref([]); const wastes=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const avgWaste=computed(()=>wastes.value.length?Math.round(wastes.value.reduce((s,x)=>s+Number(x.waste_rate||0),0)/wastes.value.length):0);
const tabs=[{k:'book',n:'报餐'},{k:'stop',n:'停餐'},{k:'fee',n:'餐费'},{k:'save',n:'光盘'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function load(){
  try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';cls.value=u.deptName||'';}catch(e){}
  const cn=cls.value||'ALL';
  const [b,p,w]=await Promise.all([
    request({url:'/api/lc/data-service/api_jc_my_book',method:'post',data:{className:cn}}),
    request({url:'/api/lc/data-service/api_jc_my_pay',method:'post',data:{className:cn}}),
    request({url:'/lowCode/data/lc_waste_stat_jc/list',method:'get',params:{pageNum:1,pageSize:30}})]);
  books.value=rowsOf(b);pays.value=rowsOf(p);wastes.value=((w.rows||w.data)||[]);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[6] || (_cache[6] = createElementVNode("div", { class: "t" }, "我的班级就餐", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(cls.value || '本班'), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(books.value.length), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "报餐", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(pays.value.length), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "学生", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(avgWaste.value) + "%", 1),
          _cache[5] || (_cache[5] = createElementVNode("span", null, "浪费率", -1))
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
              class: "it",
              onClick: $event => (open('就餐报送','lc_meal_book_jc',r.id))
            }, [
              createElementVNode("div", _hoisted_12, [
                createElementVNode("div", _hoisted_13, toDisplayString(r.meal_date) + " · " + toDisplayString(r.diner_count) + " 人", 1),
                createElementVNode("div", _hoisted_14, toDisplayString(r.meal_mode), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.book_status==='已备餐'?'ok':'wt'])
              }, toDisplayString(r.book_status), 3)
            ], 8, _hoisted_11))
          }), 128)),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[0] || (_cache[0] = $event => (open('就餐报送','lc_meal_book_jc',null)))
          }, "报送人数")
        ]))
      : createCommentVNode("", true),
    (tab.value==='stop')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(books.value.filter(x=>x.stop_count>0), (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_16, [
                createElementVNode("div", _hoisted_17, toDisplayString(r.class_name), 1),
                createElementVNode("div", _hoisted_18, "停餐 " + toDisplayString(r.stop_count) + " 人 · " + toDisplayString(r.meal_date), 1)
              ]),
              _cache[7] || (_cache[7] = createElementVNode("span", { class: "g" }, "已扣减", -1))
            ]))
          }), 128)),
          (!books.value.some(x=>x.stop_count>0))
            ? (openBlock(), createElementBlock("div", _hoisted_19, "暂无停餐"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='fee')
      ? (openBlock(), createElementBlock("div", _hoisted_20, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(pays.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_21, [
                createElementVNode("div", _hoisted_22, toDisplayString(r.student_name), 1),
                createElementVNode("div", _hoisted_23, toDisplayString(r.paid_amount) + "/" + toDisplayString(r.should_pay), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.pay_status==='已缴清'?'ok':'wt'])
              }, toDisplayString(r.pay_status), 3)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='save')
      ? (openBlock(), createElementBlock("div", _hoisted_24, [
          createElementVNode("div", _hoisted_25, [
            createElementVNode("div", _hoisted_26, [
              _cache[8] || (_cache[8] = createElementVNode("div", { class: "t1" }, "光盘行动", -1)),
              createElementVNode("div", _hoisted_27, "本班浪费率均值 " + toDisplayString(avgWaste.value) + "%", 1)
            ]),
            _cache[9] || (_cache[9] = createElementVNode("span", { class: "g ok" }, "积分榜", -1))
          ]),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[1] || (_cache[1] = $event => (open('剩餐统计','lc_waste_stat_jc',null)))
          }, "查看排名")
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_28, [
          createElementVNode("div", _hoisted_29, [
            createElementVNode("div", _hoisted_30, [
              createTextVNode(toDisplayString(ft.value), 1),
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
                }, null, 8, _hoisted_31))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b6069d04"]]);

export { Page, Page as default };
