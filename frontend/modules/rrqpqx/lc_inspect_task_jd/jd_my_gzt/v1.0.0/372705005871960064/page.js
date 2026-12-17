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
const _hoisted_14 = ["onClick"];
const _hoisted_15 = {
  key: 0,
  class: "ep"
};
const _hoisted_16 = {
  key: 2,
  class: "pn"
};
const _hoisted_17 = {
  key: 3,
  class: "pn"
};
const _hoisted_18 = { class: "rw" };
const _hoisted_19 = {
  key: 4,
  class: "mk"
};
const _hoisted_20 = { class: "md" };
const _hoisted_21 = { class: "mh" };
const _hoisted_22 = ["src"];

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
const tab=ref('task'); const tasks=ref([]); const issues=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const todo=computed(()=>tasks.value.filter(x=>x.task_status==='待检查').length);
const review=computed(()=>issues.value.filter(x=>x.issue_status==='待复核').length);
const avgScore=computed(()=>tasks.value.length?'—':0);
const tabs=[{k:'task',n:'待检查任务'},{k:'issue',n:'问题复核'},{k:'sampling',n:'抽检结果'},{k:'record',n:'我的记录'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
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
      createElementVNode("div", null, [
        _cache[3] || (_cache[3] = createElementVNode("div", { class: "t" }, "我的检查", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 检查留痕、文书送达", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('检查任务','lc_inspect_task_jd',null)))
      }, "开始检查")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(tasks.value.length), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "我的检查任务", -1)),
        createElementVNode("i", null, "待检查 " + toDisplayString(todo.value), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(issues.value.length), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "问题", -1)),
        createElementVNode("i", null, "待复核 " + toDisplayString(review.value), 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(avgScore.value), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "平均得分", -1)),
        _cache[7] || (_cache[7] = createElementVNode("i", null, "本次检查", -1))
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
              class: "rw",
              onClick: $event => (openPage('检查任务','lc_inspect_task_jd',r.id))
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.target_school), 1),
                createElementVNode("span", null, toDisplayString(r.inspect_date) + " · " + toDisplayString(r.plan_no), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.task_status==='已签收'?'ok':'wt'])
              }, toDisplayString(r.task_status), 3)
            ], 8, _hoisted_11))
          }), 128)),
          (!tasks.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_12, "暂无待检查任务"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='issue')
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(issues.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw",
              onClick: $event => (openPage('问题清单','lc_issue_jd',r.id))
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.description), 1),
                createElementVNode("span", null, toDisplayString(r.severity) + " · 期限 " + toDisplayString(r.due_date), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.issue_status==='已销号'?'ok':'wt'])
              }, toDisplayString(r.issue_status), 3)
            ], 8, _hoisted_14))
          }), 128)),
          (!issues.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_15, "暂无待复核问题"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='sampling')
      ? (openBlock(), createElementBlock("div", _hoisted_16, [
          _cache[8] || (_cache[8] = createElementVNode("div", { class: "rw" }, [
            createElementVNode("div", null, [
              createElementVNode("b", null, "抽检与快检"),
              createElementVNode("span", null, "录入检测结果，不合格自动关联整改")
            ]),
            createElementVNode("span", { class: "tg" }, "待录入")
          ], -1)),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[1] || (_cache[1] = $event => (openPage('抽检快检','lc_sampling_jd',null)))
          }, "录入结果")
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          createElementVNode("div", _hoisted_18, [
            createElementVNode("div", null, [
              _cache[9] || (_cache[9] = createElementVNode("b", null, "检查记录", -1)),
              createElementVNode("span", null, "本人任务 " + toDisplayString(tasks.value.length) + " 条", 1)
            ]),
            _cache[10] || (_cache[10] = createElementVNode("span", { class: "tg" }, "UNIT", -1))
          ]),
          _cache[11] || (_cache[11] = createElementVNode("div", { class: "rw" }, [
            createElementVNode("div", null, [
              createElementVNode("b", null, "文书"),
              createElementVNode("span", null, "已出文书可在检查任务中查看")
            ]),
            createElementVNode("span", { class: "tg" }, "留痕")
          ], -1))
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_19, [
          createElementVNode("div", _hoisted_20, [
            createElementVNode("div", _hoisted_21, [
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
                }, null, 8, _hoisted_22))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9de3c799"]]);

export { Page, Page as default };
