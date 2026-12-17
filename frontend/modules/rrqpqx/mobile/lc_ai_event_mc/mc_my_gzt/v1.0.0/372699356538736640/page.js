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
const _hoisted_15 = { class: "g" };
const _hoisted_16 = {
  key: 0,
  class: "e"
};
const _hoisted_17 = {
  key: 1,
  class: "l"
};
const _hoisted_18 = ["onClick"];
const _hoisted_19 = { class: "mm" };
const _hoisted_20 = { class: "t1" };
const _hoisted_21 = { class: "t2" };
const _hoisted_22 = {
  key: 0,
  class: "e"
};
const _hoisted_23 = {
  key: 2,
  class: "l"
};
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "mm" };
const _hoisted_26 = { class: "t1" };
const _hoisted_27 = { class: "t2" };
const _hoisted_28 = {
  key: 3,
  class: "l"
};
const _hoisted_29 = { class: "it" };
const _hoisted_30 = { class: "mm" };
const _hoisted_31 = { class: "t2" };
const _hoisted_32 = { class: "it" };
const _hoisted_33 = { class: "mm" };
const _hoisted_34 = { class: "t2" };
const _hoisted_35 = {
  key: 4,
  class: "mk"
};
const _hoisted_36 = { class: "bx full" };
const _hoisted_37 = { class: "bh" };
const _hoisted_38 = ["src"];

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
const tab=ref('event'); const events=ref([]); const orders=ref([]); const patrols=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const overdue=computed(()=>orders.value.filter(x=>x.order_status==='已升级').length);
const tabs=[{k:'event',n:'告警'},{k:'order',n:'工单'},{k:'patrol',n:'巡查'},{k:'record',n:'记录'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function load(){
  let uid='ALL';
  try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';uid=u.userId||'ALL';}catch(e){}
  const [e,o,p]=await Promise.all([
    request({url:'/api/lc/data-service/api_mc_my_event',method:'post',data:{owner:uid}}),
    request({url:'/api/lc/data-service/api_mc_my_order',method:'post',data:{owner:uid}}),
    request({url:'/lowCode/data/lc_patrol_mc/list',method:'get',params:{pageNum:1,pageSize:50}})]);
  events.value=rowsOf(e);orders.value=rowsOf(o);patrols.value=((p.rows||p.data)||[]);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "我的值守", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(events.value.length), 1),
          _cache[2] || (_cache[2] = createElementVNode("span", null, "告警", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(orders.value.length), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "工单", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(overdue.value), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "超时", -1))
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
    (tab.value==='event')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(events.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('AI告警事件','lc_ai_event_mc',r.id))
            }, [
              createElementVNode("div", _hoisted_12, [
                createElementVNode("div", _hoisted_13, toDisplayString(r.violation_type), 1),
                createElementVNode("div", _hoisted_14, toDisplayString(r.event_time) + " · " + toDisplayString(r.severity), 1)
              ]),
              createElementVNode("span", _hoisted_15, toDisplayString(r.event_status), 1)
            ], 8, _hoisted_11))
          }), 128)),
          (!events.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_16, "暂无告警"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='order')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('告警工单','lc_alarm_order_mc',r.id))
            }, [
              createElementVNode("div", _hoisted_19, [
                createElementVNode("div", _hoisted_20, toDisplayString(r.order_no), 1),
                createElementVNode("div", _hoisted_21, toDisplayString(r.alarm_source) + " · 时限 " + toDisplayString(r.limit_hours) + "h", 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.order_status==='已销号'?'ok':'bad'])
              }, toDisplayString(r.order_status), 3)
            ], 8, _hoisted_18))
          }), 128)),
          (!orders.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_22, "暂无工单"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='patrol')
      ? (openBlock(), createElementBlock("div", _hoisted_23, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(patrols.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('巡查记录','lc_patrol_mc',r.id))
            }, [
              createElementVNode("div", _hoisted_25, [
                createElementVNode("div", _hoisted_26, toDisplayString(r.area), 1),
                createElementVNode("div", _hoisted_27, toDisplayString(r.problem || '无异常'), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.patrol_result==='正常'?'ok':'bad'])
              }, toDisplayString(r.patrol_result), 3)
            ], 8, _hoisted_24))
          }), 128)),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[0] || (_cache[0] = $event => (open('巡查记录','lc_patrol_mc',null)))
          }, "开始巡查")
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_28, [
          createElementVNode("div", _hoisted_29, [
            createElementVNode("div", _hoisted_30, [
              _cache[6] || (_cache[6] = createElementVNode("div", { class: "t1" }, "处置记录", -1)),
              createElementVNode("div", _hoisted_31, "工单 " + toDisplayString(orders.value.length) + " 条", 1)
            ])
          ]),
          createElementVNode("div", _hoisted_32, [
            createElementVNode("div", _hoisted_33, [
              _cache[7] || (_cache[7] = createElementVNode("div", { class: "t1" }, "巡查记录", -1)),
              createElementVNode("div", _hoisted_34, toDisplayString(patrols.value.length) + " 条", 1)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_35, [
          createElementVNode("div", _hoisted_36, [
            createElementVNode("div", _hoisted_37, [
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
                }, null, 8, _hoisted_38))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-5a58e24f"]]);

export { Page, Page as default };
