const { ref, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_7 = { class: "tb" };
const _hoisted_8 = ["onClick"];
const _hoisted_9 = {
  key: 0,
  class: "l"
};
const _hoisted_10 = { class: "card" };
const _hoisted_11 = {
  key: 1,
  class: "l"
};
const _hoisted_12 = { class: "mm" };
const _hoisted_13 = { class: "t1" };
const _hoisted_14 = { class: "t2" };
const _hoisted_15 = {
  key: 2,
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
  key: 3,
  class: "l"
};
const _hoisted_22 = { class: "mm" };
const _hoisted_23 = { class: "t1" };
const _hoisted_24 = { class: "t2" };
const _hoisted_25 = ["href"];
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
const userName=ref(''); const tab=ref('report');
const events=ref([]); const teams=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const reportSteps=['发生了什么事（症状/人数）','在哪个食堂哪个餐次','可疑食品是什么','已采取什么措施'];
const guide=[{t:'立即上报',d:'2 小时内完成初报'},{t:'送医救治',d:'组织送医并登记'},{t:'留样封存',d:'封存当餐留样不得处理'},{t:'停餐与消杀',d:'暂停供餐并消杀'},{t:'家长告知',d:'按模板告知家长'}];
const tabs=[{k:'report',n:'上报'},{k:'guide',n:'指引'},{k:'mine',n:'我的'},{k:'team',n:'联系'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function load(){
  let uid='ALL';
  try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';uid=u.userId||'ALL';}catch(e){}
  const [e,t]=await Promise.all([
    request({url:'/api/lc/data-service/api_yj_my_event',method:'post',data:{userId:uid}}),
    request({url:'/api/lc/data-service/api_yj_team',method:'post',data:{}})]);
  events.value=rowsOf(e);teams.value=rowsOf(t);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[6] || (_cache[6] = createElementVNode("div", { class: "t" }, "我的应急", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · 发现异常立即上报", 1),
      createElementVNode("div", _hoisted_4, [
        _cache[5] || (_cache[5] = createElementVNode("div", { class: "ki" }, [
          createElementVNode("b", null, "2h"),
          createElementVNode("span", null, "初报时限")
        ], -1)),
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(events.value.length), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "我的上报", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(teams.value.length), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "联系人", -1))
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_7, [
      (openBlock(), createElementBlock(Fragment, null, renderList(tabs, (x) => {
        return createElementVNode("div", {
          key: x.k,
          class: normalizeClass(["tt", {on:tab.value===x.k}]),
          onClick: $event => (tab.value=x.k)
        }, toDisplayString(x.n), 11, _hoisted_8)
      }), 64))
    ]),
    (tab.value==='report')
      ? (openBlock(), createElementBlock("div", _hoisted_9, [
          createElementVNode("div", _hoisted_10, [
            _cache[7] || (_cache[7] = createElementVNode("b", null, "立即上报", -1)),
            _cache[8] || (_cache[8] = createElementVNode("p", null, "填写 4 个要点即生成事件编号并推送校长与两部门。", -1)),
            (openBlock(), createElementBlock(Fragment, null, renderList(reportSteps, (s, i) => {
              return createElementVNode("div", {
                class: "stp",
                key: i
              }, [
                createElementVNode("em", null, toDisplayString(i+1), 1),
                createElementVNode("span", null, toDisplayString(s), 1)
              ])
            }), 64))
          ]),
          createElementVNode("button", {
            class: "fb2 danger",
            onClick: _cache[0] || (_cache[0] = $event => (open('事件报告','lc_event_yj',null)))
          }, "去填写上报")
        ]))
      : createCommentVNode("", true),
    (tab.value==='guide')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          (openBlock(), createElementBlock(Fragment, null, renderList(guide, (s, i) => {
            return createElementVNode("div", {
              key: i,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_12, [
                createElementVNode("div", _hoisted_13, toDisplayString(i+1) + ". " + toDisplayString(s.t), 1),
                createElementVNode("div", _hoisted_14, toDisplayString(s.d), 1)
              ])
            ])
          }), 64)),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[1] || (_cache[1] = $event => (open('应急预案','lc_plan_yj',null)))
          }, "查看完整预案")
        ]))
      : createCommentVNode("", true),
    (tab.value==='mine')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(events.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('事件报告','lc_event_yj',r.id))
            }, [
              createElementVNode("div", _hoisted_17, [
                createElementVNode("div", _hoisted_18, toDisplayString(r.event_no), 1),
                createElementVNode("div", _hoisted_19, toDisplayString(r.place) + " · " + toDisplayString(r.event_level), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.report_status==='已终报'?'ok':'wt'])
              }, toDisplayString(r.report_status), 3)
            ], 8, _hoisted_16))
          }), 128)),
          (!events.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_20, "暂无上报"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='team')
      ? (openBlock(), createElementBlock("div", _hoisted_21, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(teams.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.post_name,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_22, [
                createElementVNode("div", _hoisted_23, toDisplayString(r.post_name) + " · " + toDisplayString(r.member_name), 1),
                createElementVNode("div", _hoisted_24, toDisplayString(r.duty_desc), 1)
              ]),
              createElementVNode("a", {
                href: 'tel:'+r.phone,
                class: "call"
              }, toDisplayString(r.phone), 9, _hoisted_25)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_26, [
          createElementVNode("div", _hoisted_27, [
            createElementVNode("div", _hoisted_28, [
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
                }, null, 8, _hoisted_29))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-98f156be"]]);

export { Page, Page as default };
