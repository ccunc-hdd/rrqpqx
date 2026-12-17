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
const _hoisted_17 = ["onClick"];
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
const tab=ref('event'); const events=ref([]); const orders=ref([]); const patrols=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const serious=computed(()=>events.value.filter(x=>x.severity==='严重').length);
const overdue=computed(()=>orders.value.filter(x=>x.order_status==='已升级').length);
const found=computed(()=>patrols.value.filter(x=>x.patrol_result==='发现违规').length);
const done=computed(()=>orders.value.filter(x=>x.order_status==='已销号').length);
const tabs=[{k:'event',n:'今日告警'},{k:'order',n:'我的工单'},{k:'patrol',n:'今日巡查'},{k:'record',n:'处置记录'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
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
      createElementVNode("div", null, [
        _cache[3] || (_cache[3] = createElementVNode("div", { class: "t" }, "我的值守", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 限时处置、超时升级", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('告警工单','lc_alarm_order_mc',null)))
      }, "去处置")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(events.value.length), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "今日告警", -1)),
        createElementVNode("i", null, "严重 " + toDisplayString(serious.value), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(orders.value.length), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "我的工单", -1)),
        createElementVNode("i", null, "超时 " + toDisplayString(overdue.value), 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(patrols.value.length), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "今日巡查", -1)),
        createElementVNode("i", null, "发现问题 " + toDisplayString(found.value), 1)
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
              class: "rw",
              onClick: $event => (openPage('AI告警事件','lc_ai_event_mc',r.id))
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.violation_type), 1),
                createElementVNode("span", null, toDisplayString(r.event_time) + " · " + toDisplayString(r.severity), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.severity==='严重'?'bad':'wt'])
              }, toDisplayString(r.event_status), 3)
            ], 8, _hoisted_11))
          }), 128)),
          (!events.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_12, "今日暂无告警"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='order')
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw",
              onClick: $event => (openPage('告警工单','lc_alarm_order_mc',r.id))
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.order_no), 1),
                createElementVNode("span", null, toDisplayString(r.alarm_source) + " · 时限 " + toDisplayString(r.limit_hours) + " 小时", 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.order_status==='已销号'?'ok':'bad'])
              }, toDisplayString(r.order_status), 3)
            ], 8, _hoisted_14))
          }), 128)),
          (!orders.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_15, "暂无工单"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='patrol')
      ? (openBlock(), createElementBlock("div", _hoisted_16, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(patrols.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw",
              onClick: $event => (openPage('巡查记录','lc_patrol_mc',r.id))
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.area), 1),
                createElementVNode("span", null, toDisplayString(r.patrol_date) + " · " + toDisplayString(r.problem || '无异常'), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.patrol_result==='正常'?'ok':'bad'])
              }, toDisplayString(r.patrol_result), 3)
            ], 8, _hoisted_17))
          }), 128)),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[1] || (_cache[1] = $event => (openPage('巡查记录','lc_patrol_mc',null)))
          }, "开始巡查")
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          createElementVNode("div", _hoisted_19, [
            createElementVNode("div", null, [
              _cache[7] || (_cache[7] = createElementVNode("b", null, "处置记录", -1)),
              createElementVNode("span", null, "本人工单 " + toDisplayString(orders.value.length) + " 条，已销号 " + toDisplayString(done.value) + " 条", 1)
            ]),
            _cache[8] || (_cache[8] = createElementVNode("span", { class: "tg" }, "SELF", -1))
          ]),
          createElementVNode("div", _hoisted_20, [
            createElementVNode("div", null, [
              _cache[9] || (_cache[9] = createElementVNode("b", null, "巡查记录", -1)),
              createElementVNode("span", null, "本人巡查 " + toDisplayString(patrols.value.length) + " 条", 1)
            ]),
            _cache[10] || (_cache[10] = createElementVNode("span", { class: "tg" }, "SELF", -1))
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-0ad1663f"]]);

export { Page, Page as default };
