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
const _hoisted_17 = { class: "tg" };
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
const tab=ref('daily'); const dailies=ref([]); const hazards=ref([]); const weeklies=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const todayDone=computed(()=>dailies.value.some(x=>x.check_date===today));
const pending=computed(()=>hazards.value.filter(x=>x.task_status==='待复核').length);
const tabs=[{k:'daily',n:'今日管控'},{k:'hazard',n:'我的隐患'},{k:'weekly',n:'周排查'},{k:'record',n:'我的记录'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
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
      createElementVNode("div", null, [
        _cache[4] || (_cache[4] = createElementVNode("div", { class: "t" }, "我的自查", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 日管控每日一条", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('日管控','lc_daily_zt',null)))
      }, "填报日管控")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(dailies.value.length), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "我的日管控", -1)),
        createElementVNode("i", null, "今日 " + toDisplayString(todayDone.value ? '已完成' : '未完成'), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(hazards.value.length), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "我的整改", -1)),
        createElementVNode("i", null, "待复核 " + toDisplayString(pending.value), 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(weeklies.value.length), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "本周排查问题", -1))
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
          _cache[8] || (_cache[8] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "今日管控"),
            createElementVNode("span", { class: "hint" }, "重大问题立即上报校长与教育行政部门")
          ], -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(dailies.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw",
              onClick: $event => (openPage('日管控','lc_daily_zt',r.id))
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.check_item), 1),
                createElementVNode("span", null, toDisplayString(r.check_date) + " · " + toDisplayString(r.problem || '无异常'), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.record_status==='已上报'?'bad':(r.record_status==='已提交'?'ok':'wt')])
              }, toDisplayString(r.record_status), 3)
            ], 8, _hoisted_11))
          }), 128)),
          (!dailies.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_12, "今日尚未填报"))
            : createCommentVNode("", true),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[1] || (_cache[1] = $event => (openPage('日管控','lc_daily_zt',null)))
          }, "去填报")
        ]))
      : createCommentVNode("", true),
    (tab.value==='hazard')
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(hazards.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw",
              onClick: $event => (openPage('整改任务','lc_rectify_zt',r.id))
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.hazard_no) + " · " + toDisplayString(r.hazard_level), 1),
                createElementVNode("span", null, "期限 " + toDisplayString(r.due_date) + " · 进度 " + toDisplayString(r.progress) + "%", 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.task_status==='已销号'?'ok':'wt'])
              }, toDisplayString(r.task_status), 3)
            ], 8, _hoisted_14))
          }), 128)),
          (!hazards.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_15, "暂无整改任务"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='weekly')
      ? (openBlock(), createElementBlock("div", _hoisted_16, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(weeklies.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw"
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.week_no), 1),
                createElementVNode("span", null, toDisplayString(r.problem) + " · " + toDisplayString(r.owner), 1)
              ]),
              createElementVNode("span", _hoisted_17, toDisplayString(r.weekly_status), 1)
            ]))
          }), 128)),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[2] || (_cache[2] = $event => (openPage('周排查','lc_weekly_zt',null)))
          }, "查看底稿")
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          createElementVNode("div", _hoisted_19, [
            createElementVNode("div", null, [
              _cache[9] || (_cache[9] = createElementVNode("b", null, "日管控记录", -1)),
              createElementVNode("span", null, "共 " + toDisplayString(dailies.value.length) + " 条", 1)
            ]),
            _cache[10] || (_cache[10] = createElementVNode("span", { class: "tg" }, "SELF", -1))
          ]),
          createElementVNode("div", _hoisted_20, [
            createElementVNode("div", null, [
              _cache[11] || (_cache[11] = createElementVNode("b", null, "整改记录", -1)),
              createElementVNode("span", null, "共 " + toDisplayString(hazards.value.length) + " 条", 1)
            ]),
            _cache[12] || (_cache[12] = createElementVNode("span", { class: "tg" }, "SELF", -1))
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
                onClick: _cache[3] || (_cache[3] = $event => (fr.value=false))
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8e01afdb"]]);

export { Page, Page as default };
