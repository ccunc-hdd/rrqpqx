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
const _hoisted_26 = { class: "f" };
const _hoisted_27 = {
  key: 4,
  class: "mk"
};
const _hoisted_28 = { class: "bx full" };
const _hoisted_29 = { class: "bh" };
const _hoisted_30 = ["src"];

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
const plans=ref([]); const tasks=ref([]); const issues=ref([]); const scores=ref([]);
const k=reactive({plan_done:0,issue_open:0,avg_score:0});
const fr=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'plan',n:'计划'},{k:'task',n:'任务'},{k:'issue',n:'问题'},{k:'score',n:'考核'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,p,t,i,s]=await Promise.all([
 request({url:'/api/lc/data-service/api_jd_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_jd_plan_page',method:'post',data:{planStatus:'ALL',keyword:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jd_task_page',method:'post',data:{taskStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jd_issue_page',method:'post',data:{issueStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_jd_score_page',method:'post',data:{scoreStatus:'ALL',pageNum:1,pageSize:100}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 plans.value=rowsOf(p);tasks.value=rowsOf(t);issues.value=rowsOf(i);scores.value=rowsOf(s);}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+('');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "监督检查", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(k.plan_done) + "%", 1),
          _cache[2] || (_cache[2] = createElementVNode("span", null, "计划完成", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(k.issue_open), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "未销号", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(k.avg_score), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "考核均分", -1))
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
                createElementVNode("div", _hoisted_12, toDisplayString(r.plan_name), 1),
                createElementVNode("div", _hoisted_13, toDisplayString(r.target_school) + " · " + toDisplayString(r.plan_date), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.plan_status==='已完成'?'ok':'wt'])
              }, toDisplayString(r.plan_status), 3)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='task')
      ? (openBlock(), createElementBlock("div", _hoisted_14, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(tasks.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["it", {bad:r.conclusion==='不符合'}])
            }, [
              createElementVNode("div", _hoisted_15, [
                createElementVNode("div", _hoisted_16, toDisplayString(r.target_school), 1),
                createElementVNode("div", _hoisted_17, toDisplayString(r.inspect_date) + " · " + toDisplayString(r.score) + " 分 · " + toDisplayString(r.conclusion), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.task_status==='已签收'?'ok':'wt'])
              }, toDisplayString(r.task_status), 3)
            ], 2))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='issue')
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(issues.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["it", {bad:r.severity==='严重'}])
            }, [
              createElementVNode("div", _hoisted_19, [
                createElementVNode("div", _hoisted_20, toDisplayString(r.description), 1),
                createElementVNode("div", _hoisted_21, toDisplayString(r.severity) + " · 期限 " + toDisplayString(r.due_date), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.issue_status==='已销号'?'ok':'wt'])
              }, toDisplayString(r.issue_status), 3)
            ], 2))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='score')
      ? (openBlock(), createElementBlock("div", _hoisted_22, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(scores.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_23, [
                createElementVNode("div", _hoisted_24, toDisplayString(r.target_school), 1),
                createElementVNode("div", _hoisted_25, toDisplayString(r.total_score) + " 分 · 排名 " + toDisplayString(r.rank_no), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.grade==='优秀'?'ok':(r.grade==='不合格'?'bad':'wt')])
              }, toDisplayString(r.grade), 3)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_26, [
      createElementVNode("button", {
        class: "fb",
        onClick: _cache[0] || (_cache[0] = $event => (open('检查任务','lc_inspect_task_jd')))
      }, "新建检查")
    ]),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_27, [
          createElementVNode("div", _hoisted_28, [
            createElementVNode("div", _hoisted_29, [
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
                }, null, 8, _hoisted_30))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-0df3c0fc"]]);

export { Page, Page as default };
