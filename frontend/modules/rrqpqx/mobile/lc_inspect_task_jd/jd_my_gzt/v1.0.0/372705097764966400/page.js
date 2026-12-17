const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, createCommentVNode, createStaticVNode, createTextVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_17 = ["onClick"];
const _hoisted_18 = { class: "mm" };
const _hoisted_19 = { class: "t1" };
const _hoisted_20 = { class: "t2" };
const _hoisted_21 = {
  key: 2,
  class: "l"
};
const _hoisted_22 = {
  key: 3,
  class: "l"
};
const _hoisted_23 = { class: "it" };
const _hoisted_24 = { class: "mm" };
const _hoisted_25 = { class: "t2" };
const _hoisted_26 = {
  key: 4,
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
const today=new Date().toISOString().slice(0,10); const userName=ref('');
const tab=ref('task'); const tasks=ref([]); const issues=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const todo=computed(()=>tasks.value.filter(x=>x.task_status==='待检查').length);
const tabs=[{k:'task',n:'任务'},{k:'issue',n:'复核'},{k:'sampling',n:'抽检'},{k:'record',n:'记录'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function load(){
  let name='ALL',uid='ALL';
  try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';name=u.nickName||'ALL';uid=u.userId||'ALL';}catch(e){}
  const [t,i]=await Promise.all([
    request({url:'/api/lc/data-service/api_jd_my_task',method:'post',data:{inspector:name}}),
    request({url:'/api/lc/data-service/api_jd_my_issue',method:'post',data:{owner:uid}})]);
  tasks.value=rowsOf(t);issues.value=rowsOf(i);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "我的检查", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(tasks.value.length), 1),
          _cache[2] || (_cache[2] = createElementVNode("span", null, "任务", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(issues.value.length), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "问题", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(todo.value), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "待检查", -1))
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
    (tab.value==='task')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(tasks.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('检查任务','lc_inspect_task_jd',r.id))
            }, [
              createElementVNode("div", _hoisted_12, [
                createElementVNode("div", _hoisted_13, toDisplayString(r.target_school), 1),
                createElementVNode("div", _hoisted_14, toDisplayString(r.inspect_date) + " · " + toDisplayString(r.plan_no), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.task_status==='已签收'?'ok':'wt'])
              }, toDisplayString(r.task_status), 3)
            ], 8, _hoisted_11))
          }), 128)),
          (!tasks.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_15, "暂无任务"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='issue')
      ? (openBlock(), createElementBlock("div", _hoisted_16, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(issues.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('问题清单','lc_issue_jd',r.id))
            }, [
              createElementVNode("div", _hoisted_18, [
                createElementVNode("div", _hoisted_19, toDisplayString(r.description), 1),
                createElementVNode("div", _hoisted_20, toDisplayString(r.severity) + " · 期限 " + toDisplayString(r.due_date), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.issue_status==='已销号'?'ok':'wt'])
              }, toDisplayString(r.issue_status), 3)
            ], 8, _hoisted_17))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (tab.value==='sampling')
      ? (openBlock(), createElementBlock("div", _hoisted_21, [
          _cache[6] || (_cache[6] = createStaticVNode("<div class=\"it\" data-v-b12e1984><div class=\"mm\" data-v-b12e1984><div class=\"t1\" data-v-b12e1984>抽检与快检</div><div class=\"t2\" data-v-b12e1984>不合格自动关联整改</div></div><span class=\"g\" data-v-b12e1984>待录入</span></div>", 1)),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[0] || (_cache[0] = $event => (open('抽检快检','lc_sampling_jd',null)))
          }, "录入结果")
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_22, [
          createElementVNode("div", _hoisted_23, [
            createElementVNode("div", _hoisted_24, [
              _cache[7] || (_cache[7] = createElementVNode("div", { class: "t1" }, "检查记录", -1)),
              createElementVNode("div", _hoisted_25, "共 " + toDisplayString(tasks.value.length) + " 条", 1)
            ])
          ]),
          _cache[8] || (_cache[8] = createElementVNode("div", { class: "it" }, [
            createElementVNode("div", { class: "mm" }, [
              createElementVNode("div", { class: "t1" }, "文书"),
              createElementVNode("div", { class: "t2" }, "在检查任务中查看")
            ])
          ], -1))
        ]))
      : createCommentVNode("", true),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b12e1984"]]);

export { Page, Page as default };
