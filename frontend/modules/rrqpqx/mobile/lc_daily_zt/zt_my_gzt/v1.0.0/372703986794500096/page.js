const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "mm" };
const _hoisted_18 = { class: "t1" };
const _hoisted_19 = { class: "t2" };
const _hoisted_20 = {
  key: 0,
  class: "e"
};
const _hoisted_21 = {
  key: 2,
  class: "l"
};
const _hoisted_22 = { class: "mm" };
const _hoisted_23 = { class: "t1" };
const _hoisted_24 = { class: "t2" };
const _hoisted_25 = { class: "g" };
const _hoisted_26 = {
  key: 3,
  class: "l"
};
const _hoisted_27 = { class: "it" };
const _hoisted_28 = { class: "mm" };
const _hoisted_29 = { class: "t2" };
const _hoisted_30 = { class: "it" };
const _hoisted_31 = { class: "mm" };
const _hoisted_32 = { class: "t2" };
const _hoisted_33 = {
  key: 4,
  class: "mk"
};
const _hoisted_34 = { class: "bx full" };
const _hoisted_35 = { class: "bh" };
const _hoisted_36 = ["src"];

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
const tab=ref('daily'); const dailies=ref([]); const hazards=ref([]); const weeklies=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const todayDone=computed(()=>dailies.value.some(x=>x.check_date===today));
const tabs=[{k:'daily',n:'今日'},{k:'hazard',n:'隐患'},{k:'weekly',n:'排查'},{k:'record',n:'记录'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function load(){
  let uid='ALL';
  try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';uid=u.userId||'ALL';}catch(e){}
  const [d,h,w]=await Promise.all([
    request({url:'/api/lc/data-service/api_zt_my_daily',method:'post',data:{userId:uid}}),
    request({url:'/api/lc/data-service/api_zt_my_hazard',method:'post',data:{userId:uid}}),
    request({url:'/api/lc/data-service/api_zt_weekly_page',method:'post',data:{weeklyStatus:'ALL',pageNum:1,pageSize:20}})]);
  dailies.value=rowsOf(d);hazards.value=rowsOf(h);weeklies.value=rowsOf(w);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[6] || (_cache[6] = createElementVNode("div", { class: "t" }, "我的自查", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(dailies.value.length), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "日管控", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(hazards.value.length), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "整改", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(todayDone.value?'已完成':'未完成'), 1),
          _cache[5] || (_cache[5] = createElementVNode("span", null, "今日", -1))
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
    (tab.value==='daily')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(dailies.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('日管控','lc_daily_zt',r.id))
            }, [
              createElementVNode("div", _hoisted_12, [
                createElementVNode("div", _hoisted_13, toDisplayString(r.check_item), 1),
                createElementVNode("div", _hoisted_14, toDisplayString(r.check_date) + " · " + toDisplayString(r.problem || '无异常'), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.record_status==='已提交'?'ok':'wt'])
              }, toDisplayString(r.record_status), 3)
            ], 8, _hoisted_11))
          }), 128)),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[0] || (_cache[0] = $event => (open('日管控','lc_daily_zt',null)))
          }, "去填报")
        ]))
      : createCommentVNode("", true),
    (tab.value==='hazard')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(hazards.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('整改任务','lc_rectify_zt',r.id))
            }, [
              createElementVNode("div", _hoisted_17, [
                createElementVNode("div", _hoisted_18, toDisplayString(r.hazard_no), 1),
                createElementVNode("div", _hoisted_19, toDisplayString(r.owner) + " · 进度 " + toDisplayString(r.progress) + "%", 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.task_status==='已销号'?'ok':'wt'])
              }, toDisplayString(r.task_status), 3)
            ], 8, _hoisted_16))
          }), 128)),
          (!hazards.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_20, "暂无任务"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='weekly')
      ? (openBlock(), createElementBlock("div", _hoisted_21, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(weeklies.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_22, [
                createElementVNode("div", _hoisted_23, toDisplayString(r.week_no), 1),
                createElementVNode("div", _hoisted_24, toDisplayString(r.problem), 1)
              ]),
              createElementVNode("span", _hoisted_25, toDisplayString(r.weekly_status), 1)
            ]))
          }), 128)),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[1] || (_cache[1] = $event => (open('周排查','lc_weekly_zt',null)))
          }, "查看底稿")
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_26, [
          createElementVNode("div", _hoisted_27, [
            createElementVNode("div", _hoisted_28, [
              _cache[7] || (_cache[7] = createElementVNode("div", { class: "t1" }, "日管控记录", -1)),
              createElementVNode("div", _hoisted_29, "共 " + toDisplayString(dailies.value.length) + " 条", 1)
            ])
          ]),
          createElementVNode("div", _hoisted_30, [
            createElementVNode("div", _hoisted_31, [
              _cache[8] || (_cache[8] = createElementVNode("div", { class: "t1" }, "整改记录", -1)),
              createElementVNode("div", _hoisted_32, "共 " + toDisplayString(hazards.value.length) + " 条", 1)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_33, [
          createElementVNode("div", _hoisted_34, [
            createElementVNode("div", _hoisted_35, [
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
                }, null, 8, _hoisted_36))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-48c1ad99"]]);

export { Page, Page as default };
