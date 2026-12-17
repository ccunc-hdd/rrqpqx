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
const _hoisted_22 = {
  key: 3,
  class: "l"
};
const _hoisted_23 = { class: "mm" };
const _hoisted_24 = { class: "t1" };
const _hoisted_25 = { class: "t2" };
const _hoisted_26 = { class: "g" };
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
const today=new Date().toISOString().slice(0,10); const userName=ref(''); const tab=ref('plan');
const plans=ref([]); const records=ref([]); const complaints=ref([]); const surveys=ref([]);
const k=reactive({plan_week:0,complaint_pending:0,survey_score:0});
const fr=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'plan',n:'陪餐'},{k:'record',n:'记录'},{k:'complaint',n:'投诉'},{k:'survey',n:'满意度'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,p,rc,cp,sv]=await Promise.all([
 request({url:'/api/lc/data-service/api_gz_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_gz_plan_page',method:'post',data:{planStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_gz_record_page',method:'post',data:{recordStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_gz_complaint_page',method:'post',data:{handleStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_gz_survey_page',method:'post',data:{surveyStatus:'ALL',pageNum:1,pageSize:100}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 plans.value=rowsOf(p);records.value=rowsOf(rc);complaints.value=rowsOf(cp);surveys.value=rowsOf(sv);}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+('');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "共治公示", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(k.plan_week), 1),
          _cache[2] || (_cache[2] = createElementVNode("span", null, "待陪餐", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(k.complaint_pending), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "待办投诉", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(k.survey_score), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "满意度", -1))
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
    (tab.value==='plan')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(plans.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_11, [
                createElementVNode("div", _hoisted_12, toDisplayString(r.duty) + " · " + toDisplayString(r.diner), 1),
                createElementVNode("div", _hoisted_13, toDisplayString(r.dining_date) + " · " + toDisplayString(r.meal_time), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.plan_status==='已闭环'?'ok':'wt'])
              }, toDisplayString(r.plan_status), 3)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_14, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(records.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_15, [
                createElementVNode("div", _hoisted_16, toDisplayString(r.diner) + " · 菜品 " + toDisplayString(r.dish_score), 1),
                createElementVNode("div", _hoisted_17, toDisplayString(r.problem || '无异常'), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.record_status==='问题已闭环'?'ok':'wt'])
              }, toDisplayString(r.record_status), 3)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='complaint')
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(complaints.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["it", {bad:r.handle_status==='待受理'}])
            }, [
              createElementVNode("div", _hoisted_19, [
                createElementVNode("div", _hoisted_20, toDisplayString(r.target), 1),
                createElementVNode("div", _hoisted_21, toDisplayString(r.complaint_no) + " · " + toDisplayString(r.anonymous==='是'?'匿名':r.complainant), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.handle_status==='已归档'?'ok':'wt'])
              }, toDisplayString(r.handle_status), 3)
            ], 2))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='survey')
      ? (openBlock(), createElementBlock("div", _hoisted_22, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(surveys.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_23, [
                createElementVNode("div", _hoisted_24, toDisplayString(r.term), 1),
                createElementVNode("div", _hoisted_25, "综合 " + toDisplayString(r.total_score) + " · 卫生 " + toDisplayString(r.hygiene_score), 1)
              ]),
              createElementVNode("span", _hoisted_26, toDisplayString(r.survey_status), 1)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_27, [
      createElementVNode("button", {
        class: "fb",
        onClick: _cache[0] || (_cache[0] = $event => (open('集中用餐公示','lc_public_info_gz')))
      }, "发布公示")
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-749894ea"]]);

export { Page, Page as default };
