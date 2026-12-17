const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, withDirectives, withKeys, vModelText, createCommentVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_7 = { class: "k r" };
const _hoisted_8 = { class: "k c" };
const _hoisted_9 = { class: "tabs" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = {
  key: 0,
  class: "pn"
};
const _hoisted_12 = { class: "ph" };
const _hoisted_13 = { class: "tl" };
const _hoisted_14 = { class: "tbl" };
const _hoisted_15 = {
  key: 1,
  class: "pn"
};
const _hoisted_16 = { class: "tbl" };
const _hoisted_17 = {
  key: 2,
  class: "pn"
};
const _hoisted_18 = { class: "tbl" };
const _hoisted_19 = {
  key: 3,
  class: "pn"
};
const _hoisted_20 = { class: "tbl" };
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
const tab=ref('book'); const kw=ref(''); const books=ref([]); const pays=ref([]); const refunds=ref([]); const wastes=ref([]);
const k=reactive({book_today:0,diner_total:0,pay_rate:0,refund_cnt:0,subsidy_cnt:0,waste_rate:0});
const tabs=[{k:'book',n:'就餐报送'},{k:'pay',n:'缴费台账'},{k:'refund',n:'退费'},{k:'waste',n:'反浪费'}];
const fr=ref(false); const fu=ref(''); const ft=ref('');
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,b,p,rf,w]=await Promise.all([
 request({url:'/api/lc/data-service/api_jc_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_jc_book_page',method:'post',data:{bookStatus:'ALL',keyword:kw.value||'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jc_pay_page',method:'post',data:{payStatus:'ALL',keyword:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jc_refund_page',method:'post',data:{refundStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jc_waste_rank',method:'post',data:{}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 books.value=rowsOf(b);pays.value=rowsOf(p);refunds.value=rowsOf(rf);wastes.value=rowsOf(w);}
async function loadBook(){const r=await request({url:'/api/lc/data-service/api_jc_book_page',method:'post',data:{bookStatus:'ALL',keyword:kw.value||'ALL',pageNum:1,pageSize:100}});books.value=rowsOf(r);}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+('');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[3] || (_cache[3] = createElementVNode("div", { class: "t" }, "就餐服务总览", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 餐费全部用于学生就餐", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('缴费台账','lc_fee_pay_jc')))
      }, "登记缴费")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(k.diner_total), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "近期待就餐人次", -1)),
        createElementVNode("i", null, "报送班级 " + toDisplayString(k.book_today), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(k.pay_rate) + "%", 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "缴费率", -1)),
        _cache[6] || (_cache[6] = createElementVNode("i", null, "实缴 / 应缴", -1))
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(k.refund_cnt), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "待办退费", -1)),
        _cache[8] || (_cache[8] = createElementVNode("i", null, "未到账", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("b", null, toDisplayString(k.waste_rate) + "%", 1),
        _cache[9] || (_cache[9] = createElementVNode("span", null, "平均浪费率", -1)),
        createElementVNode("i", null, "补助 " + toDisplayString(k.subsidy_cnt) + " 人", 1)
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
    (tab.value==='book')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          createElementVNode("div", _hoisted_12, [
            _cache[10] || (_cache[10] = createElementVNode("span", null, "就餐报送", -1)),
            createElementVNode("div", _hoisted_13, [
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((kw).value = $event)),
                class: "ip",
                placeholder: "班级",
                onKeyup: withKeys(loadBook, ["enter"])
              }, null, 544), [
                [vModelText, kw.value]
              ]),
              createElementVNode("button", {
                class: "b",
                onClick: loadBook
              }, "查询")
            ])
          ]),
          createElementVNode("table", _hoisted_14, [
            _cache[11] || (_cache[11] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "就餐日期"),
                createElementVNode("th", null, "班级"),
                createElementVNode("th", null, "方式"),
                createElementVNode("th", null, "人数"),
                createElementVNode("th", null, "停餐"),
                createElementVNode("th", null, "报送人"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(books.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.meal_date), 1),
                  createElementVNode("td", null, toDisplayString(r.class_name), 1),
                  createElementVNode("td", null, toDisplayString(r.meal_mode), 1),
                  createElementVNode("td", null, toDisplayString(r.diner_count), 1),
                  createElementVNode("td", null, toDisplayString(r.stop_count), 1),
                  createElementVNode("td", null, toDisplayString(r.reporter), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.book_status==='已备餐'?'ok':'wt'])
                    }, toDisplayString(r.book_status), 3)
                  ])
                ]))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='pay')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          _cache[13] || (_cache[13] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "缴费台账"),
            createElementVNode("span", { class: "hint" }, "欠费自动进入名单")
          ], -1)),
          createElementVNode("table", _hoisted_16, [
            _cache[12] || (_cache[12] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "学生"),
                createElementVNode("th", null, "班级"),
                createElementVNode("th", null, "应缴"),
                createElementVNode("th", null, "实缴"),
                createElementVNode("th", null, "方式"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(pays.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:r.pay_status==='欠费'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.student_name), 1),
                  createElementVNode("td", null, toDisplayString(r.class_name), 1),
                  createElementVNode("td", null, toDisplayString(r.should_pay), 1),
                  createElementVNode("td", null, toDisplayString(r.paid_amount), 1),
                  createElementVNode("td", null, toDisplayString(r.pay_channel), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.pay_status==='已缴清'?'ok':'wt'])
                    }, toDisplayString(r.pay_status), 3)
                  ])
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='refund')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          _cache[15] || (_cache[15] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "退费记录"),
            createElementVNode("span", { class: "hint" }, "按标准比例核算，到账后登记")
          ], -1)),
          createElementVNode("table", _hoisted_18, [
            _cache[14] || (_cache[14] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "学生"),
                createElementVNode("th", null, "班级"),
                createElementVNode("th", null, "原因"),
                createElementVNode("th", null, "金额"),
                createElementVNode("th", null, "审批人"),
                createElementVNode("th", null, "到账"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(refunds.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, toDisplayString(r.student_name), 1),
                  createElementVNode("td", null, toDisplayString(r.class_name), 1),
                  createElementVNode("td", null, toDisplayString(r.refund_reason), 1),
                  createElementVNode("td", null, toDisplayString(r.refund_amount), 1),
                  createElementVNode("td", null, toDisplayString(r.approver), 1),
                  createElementVNode("td", null, toDisplayString(r.arrive_date), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.refund_status==='已到账'?'ok':'wt'])
                    }, toDisplayString(r.refund_status), 3)
                  ])
                ]))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='waste')
      ? (openBlock(), createElementBlock("div", _hoisted_19, [
          _cache[17] || (_cache[17] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "浪费率排名"),
            createElementVNode("span", { class: "hint" }, "高浪费菜品优先调整")
          ], -1)),
          createElementVNode("table", _hoisted_20, [
            _cache[16] || (_cache[16] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "班级"),
                createElementVNode("th", null, "菜品"),
                createElementVNode("th", null, "剩餐量(kg)"),
                createElementVNode("th", null, "浪费率")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(wastes.value, (r, i) => {
                return (openBlock(), createElementBlock("tr", {
                  key: i,
                  class: normalizeClass({bad:r.waste_rate>=8})
                }, [
                  createElementVNode("td", null, toDisplayString(r.class_name), 1),
                  createElementVNode("td", null, toDisplayString(r.dish_name), 1),
                  createElementVNode("td", null, toDisplayString(r.waste_qty), 1),
                  createElementVNode("td", null, toDisplayString(r.waste_rate) + "%", 1)
                ], 2))
              }), 128))
            ])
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
                onClick: _cache[2] || (_cache[2] = $event => (fr.value=false))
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d609e42d"]]);

export { Page, Page as default };
