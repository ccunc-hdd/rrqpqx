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
const _hoisted_11 = { class: "ph" };
const _hoisted_12 = ["onClick"];
const _hoisted_13 = {
  key: 0,
  class: "ep"
};
const _hoisted_14 = {
  key: 1,
  class: "pn"
};
const _hoisted_15 = { class: "ph" };
const _hoisted_16 = {
  key: 0,
  class: "ep"
};
const _hoisted_17 = {
  key: 2,
  class: "pn"
};
const _hoisted_18 = { class: "tbl" };
const _hoisted_19 = {
  key: 0,
  class: "ep"
};
const _hoisted_20 = {
  key: 3,
  class: "pn"
};
const _hoisted_21 = { class: "rw" };
const _hoisted_22 = {
  key: 4,
  class: "mk"
};
const _hoisted_23 = { class: "md" };
const _hoisted_24 = { class: "mh" };
const _hoisted_25 = ["src"];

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

const today=new Date().toISOString().slice(0,10); const userName=ref(''); const cls=ref('');
const tab=ref('book'); const books=ref([]); const pays=ref([]); const wastes=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const done=computed(()=>books.value.filter(x=>x.book_status==='已备餐').length);
const owe=computed(()=>pays.value.filter(x=>x.pay_status==='欠费').length);
const avgWaste=computed(()=>wastes.value.length?Math.round(wastes.value.reduce((s,x)=>s+Number(x.waste_rate||0),0)/wastes.value.length):0);
const tabs=[{k:'book',n:'明日报餐'},{k:'stop',n:'停餐登记'},{k:'fee',n:'本班餐费'},{k:'save',n:'光盘行动'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function load(){
  try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';cls.value=u.deptName||'';}catch(e){}
  const cn=cls.value||'ALL';
  const [b,p,w]=await Promise.all([
    request({url:'/api/lc/data-service/api_jc_my_book',method:'post',data:{className:cn}}),
    request({url:'/api/lc/data-service/api_jc_my_pay',method:'post',data:{className:cn}}),
    request({url:'/lowCode/data/lc_waste_stat_jc/list',method:'get',params:{pageNum:1,pageSize:50}})]);
  books.value=rowsOf(b);pays.value=rowsOf(p);wastes.value=((w.rows||w.data)||[]);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "我的班级就餐", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(cls.value) + " · " + toDisplayString(unref(today)), 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('就餐报送','lc_meal_book_jc',null)))
      }, "报送人数")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(books.value.length), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "报餐记录", -1)),
        createElementVNode("i", null, "已备餐 " + toDisplayString(done.value), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(pays.value.length), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "本班学生", -1)),
        createElementVNode("i", null, "欠费 " + toDisplayString(owe.value), 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(avgWaste.value) + "%", 1),
        _cache[8] || (_cache[8] = createElementVNode("span", null, "本班浪费率", -1))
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
          createElementVNode("div", _hoisted_11, [
            _cache[9] || (_cache[9] = createElementVNode("span", null, "明日报餐", -1)),
            createElementVNode("button", {
              class: "b",
              onClick: _cache[1] || (_cache[1] = $event => (openPage('就餐报送','lc_meal_book_jc',null)))
            }, "报送")
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(books.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw",
              onClick: $event => (openPage('就餐报送','lc_meal_book_jc',r.id))
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.meal_date) + " · " + toDisplayString(r.diner_count) + " 人", 1),
                createElementVNode("span", null, toDisplayString(r.class_name) + " · " + toDisplayString(r.meal_mode) + " · 停餐 " + toDisplayString(r.stop_count), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.book_status==='已备餐'?'ok':'wt'])
              }, toDisplayString(r.book_status), 3)
            ], 8, _hoisted_12))
          }), 128)),
          (!books.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_13, "暂无报餐记录"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='stop')
      ? (openBlock(), createElementBlock("div", _hoisted_14, [
          createElementVNode("div", _hoisted_15, [
            _cache[10] || (_cache[10] = createElementVNode("span", null, "停餐登记", -1)),
            createElementVNode("button", {
              class: "b",
              onClick: _cache[2] || (_cache[2] = $event => (openPage('就餐报送','lc_meal_book_jc',null)))
            }, "登记停餐")
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(books.value.filter(x=>x.stop_count>0), (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw"
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.class_name) + " · 停餐 " + toDisplayString(r.stop_count) + " 人", 1),
                createElementVNode("span", null, toDisplayString(r.meal_date), 1)
              ]),
              _cache[11] || (_cache[11] = createElementVNode("span", { class: "tg" }, "已扣减备餐", -1))
            ]))
          }), 128)),
          (!books.value.some(x=>x.stop_count>0))
            ? (openBlock(), createElementBlock("div", _hoisted_16, "暂无停餐"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='fee')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          createElementVNode("table", _hoisted_18, [
            _cache[12] || (_cache[12] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "学生"),
                createElementVNode("th", null, "应缴"),
                createElementVNode("th", null, "实缴"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(pays.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.student_name), 1),
                  createElementVNode("td", null, toDisplayString(r.should_pay), 1),
                  createElementVNode("td", null, toDisplayString(r.paid_amount), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.pay_status==='已缴清'?'ok':'wt'])
                    }, toDisplayString(r.pay_status), 3)
                  ])
                ]))
              }), 128))
            ])
          ]),
          (!pays.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_19, "暂无缴费记录"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='save')
      ? (openBlock(), createElementBlock("div", _hoisted_20, [
          createElementVNode("div", _hoisted_21, [
            createElementVNode("div", null, [
              _cache[13] || (_cache[13] = createElementVNode("b", null, "本班剩餐与光盘", -1)),
              createElementVNode("span", null, "浪费率均值 " + toDisplayString(avgWaste.value) + "%，参与光盘行动", 1)
            ]),
            _cache[14] || (_cache[14] = createElementVNode("span", { class: "tg" }, "积分榜", -1))
          ]),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[3] || (_cache[3] = $event => (openPage('剩餐统计','lc_waste_stat_jc',null)))
          }, "查看排名")
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_22, [
          createElementVNode("div", _hoisted_23, [
            createElementVNode("div", _hoisted_24, [
              createElementVNode("span", null, toDisplayString(ft.value), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[4] || (_cache[4] = $event => (fr.value=false))
              }, "×")
            ]),
            (fu.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: fu.value,
                  class: "ifr",
                  frameborder: "0"
                }, null, 8, _hoisted_25))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b4afa29f"]]);

export { Page, Page as default };
