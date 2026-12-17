const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, createTextVNode, Fragment, renderList, normalizeClass, createCommentVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_6 = { class: "k c" };
const _hoisted_7 = { class: "tabs" };
const _hoisted_8 = ["onClick"];
const _hoisted_9 = {
  key: 0,
  class: "pn"
};
const _hoisted_10 = { class: "steps" };
const _hoisted_11 = {
  key: 1,
  class: "pn"
};
const _hoisted_12 = {
  key: 2,
  class: "pn"
};
const _hoisted_13 = ["onClick"];
const _hoisted_14 = {
  key: 0,
  class: "ep"
};
const _hoisted_15 = {
  key: 3,
  class: "pn"
};
const _hoisted_16 = ["href"];
const _hoisted_17 = {
  key: 0,
  class: "ep"
};
const _hoisted_18 = {
  key: 4,
  class: "mk"
};
const _hoisted_19 = { class: "md" };
const _hoisted_20 = { class: "mh" };
const _hoisted_21 = ["src"];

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
const tab=ref('report'); const events=ref([]); const teams=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const open=computed(()=>events.value.filter(x=>x.report_status!=='已终报').length);
const reportSteps=['发生了什么事（症状/人数）','在哪个食堂哪个餐次','可疑食品是什么','已采取什么措施'];
const guide=[{t:'立即上报',d:'2 小时内完成初报，同步通知校医与校长'},{t:'送医救治',d:'组织送医并登记人数与症状'},{t:'留样封存',d:'封存当餐留样，不得自行处理'},{t:'停餐与消杀',d:'暂停供餐并开展环境消杀'},{t:'家长告知',d:'按模板告知家长，避免信息混乱'}];
const tabs=[{k:'report',n:'立即上报'},{k:'guide',n:'处置指引'},{k:'mine',n:'我的事件'},{k:'team',n:'应急联系'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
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
      createElementVNode("div", null, [
        _cache[4] || (_cache[4] = createElementVNode("div", { class: "t" }, "我的应急", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 发现异常请立即上报", 1)
      ]),
      createElementVNode("button", {
        class: "b danger",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('事件报告','lc_event_yj',null)))
      }, "上报事件")
    ]),
    createElementVNode("div", _hoisted_4, [
      _cache[8] || (_cache[8] = createElementVNode("div", { class: "k r" }, [
        createElementVNode("b", null, [
          createTextVNode("2"),
          createElementVNode("span", { class: "u" }, "小时")
        ]),
        createElementVNode("span", null, "初报时限"),
        createElementVNode("i", null, "超时将被标红")
      ], -1)),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(events.value.length), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "我上报的事件", -1)),
        createElementVNode("i", null, "未终报 " + toDisplayString(open.value), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(teams.value.length), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "应急联系人", -1)),
        _cache[7] || (_cache[7] = createElementVNode("i", null, "可一键拨打", -1))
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
          _cache[9] || (_cache[9] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "立即上报"),
            createElementVNode("span", { class: "hint" }, "填完要点即生成事件编号并推送")
          ], -1)),
          createElementVNode("div", _hoisted_10, [
            (openBlock(), createElementBlock(Fragment, null, renderList(reportSteps, (s, i) => {
              return createElementVNode("div", {
                key: s,
                class: "st"
              }, [
                createElementVNode("b", null, toDisplayString(i+1), 1),
                createElementVNode("span", null, toDisplayString(s), 1)
              ])
            }), 64))
          ]),
          createElementVNode("button", {
            class: "b danger wide",
            onClick: _cache[1] || (_cache[1] = $event => (openPage('事件报告','lc_event_yj',null)))
          }, "去填写上报")
        ]))
      : createCommentVNode("", true),
    (tab.value==='guide')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          _cache[11] || (_cache[11] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "处置指引"),
            createElementVNode("span", { class: "hint" }, "按顺序执行，勿跳过留样封存")
          ], -1)),
          (openBlock(), createElementBlock(Fragment, null, renderList(guide, (s, i) => {
            return createElementVNode("div", {
              key: i,
              class: "rw"
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(i+1) + ". " + toDisplayString(s.t), 1),
                createElementVNode("span", null, toDisplayString(s.d), 1)
              ]),
              _cache[10] || (_cache[10] = createElementVNode("span", { class: "tg" }, "按预案", -1))
            ])
          }), 64)),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[2] || (_cache[2] = $event => (openPage('应急预案','lc_plan_yj',null)))
          }, "查看完整预案")
        ]))
      : createCommentVNode("", true),
    (tab.value==='mine')
      ? (openBlock(), createElementBlock("div", _hoisted_12, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(events.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw",
              onClick: $event => (openPage('事件报告','lc_event_yj',r.id))
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.event_no), 1),
                createElementVNode("span", null, toDisplayString(r.happen_time) + " · " + toDisplayString(r.place) + " · " + toDisplayString(r.event_level), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.report_status==='已终报'?'ok':'wt'])
              }, toDisplayString(r.report_status), 3)
            ], 8, _hoisted_13))
          }), 128)),
          (!events.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_14, "暂无上报记录"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='team')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(teams.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.post_name,
              class: "rw"
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.post_name) + " · " + toDisplayString(r.member_name), 1),
                createElementVNode("span", null, toDisplayString(r.duty_desc), 1)
              ]),
              createElementVNode("a", {
                href: 'tel:'+r.phone,
                class: "call"
              }, toDisplayString(r.phone), 9, _hoisted_16)
            ]))
          }), 128)),
          (!teams.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_17, "暂无联系人"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          createElementVNode("div", _hoisted_19, [
            createElementVNode("div", _hoisted_20, [
              createElementVNode("span", null, toDisplayString(ft.value), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[3] || (_cache[3] = $event => (fr.value=false))
              }, "×")
            ]),
            (fu.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: fu.value,
                  class: "ifr",
                  frameborder: "0"
                }, null, 8, _hoisted_21))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-17443d76"]]);

export { Page, Page as default };
