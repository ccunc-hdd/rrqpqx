const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createTextVNode, createCommentVNode, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "mp" };
const _hoisted_2 = { class: "hero" };
const _hoisted_3 = { class: "hs" };
const _hoisted_4 = { class: "kpis" };
const _hoisted_5 = { class: "k" };
const _hoisted_6 = { class: "k" };
const _hoisted_7 = { class: "k" };
const _hoisted_8 = { class: "tabs" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "card"
};
const _hoisted_11 = { class: "info" };
const _hoisted_12 = { class: "t1" };
const _hoisted_13 = { class: "t2" };
const _hoisted_14 = { class: "t2" };
const _hoisted_15 = {
  key: 1,
  class: "card"
};
const _hoisted_16 = { class: "li" };
const _hoisted_17 = { class: "li" };
const _hoisted_18 = {
  key: 2,
  class: "card"
};
const _hoisted_19 = { class: "ct" };
const _hoisted_20 = { class: "bar" };
const _hoisted_21 = { class: "t2" };
const _hoisted_22 = {
  key: 0,
  class: "empty"
};
const _hoisted_23 = {
  key: 3,
  class: "card"
};
const _hoisted_24 = {
  key: 0,
  class: "empty"
};
const _hoisted_25 = {
  key: 4,
  class: "mask"
};
const _hoisted_26 = { class: "box full" };
const _hoisted_27 = { class: "bh" };
const _hoisted_28 = ["src"];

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

const stage=ref('before'); const p=ref({}); const train=ref([]); const sche=ref([]); const todayCheck=ref({});
const frame=ref(false); const fu=ref(''); const ft=ref('');
const checks=computed(()=>[{t:'健康证有效',ok:true},{t:'培训学时达标',ok:train.value.length>0&&train.value.every(x=>x.pass_status==='已达标')},{t:'上岗核验通过',ok:p.value.check_result==='通过'}]);
const stages=computed(()=>[{k:'before',n:'入职前',c:checks.value.filter(c=>!c.ok).length},{k:'daily',n:'在岗',c:1},{k:'train',n:'培训',c:train.value.length},{k:'schedule',n:'排班',c:sche.value.length}]);
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');frame.value=true;}
onMounted(async()=>{
  let uid='ALL';try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');uid=u.userId||'ALL';}catch(e){}
  const pr=await request({url:'/api/lc/data-service/api_ry_my_profile',method:'post',data:{userId:uid}});p.value=rowsOf(pr)[0]||{};
  const nm=p.value.staff_name||'ALL';
  const [a,b]=await Promise.all([request({url:'/api/lc/data-service/api_ry_my_train',method:'post',data:{staffName:nm}}),request({url:'/api/lc/data-service/api_ry_my_schedule',method:'post',data:{staffName:nm}})]);
  train.value=rowsOf(a); sche.value=rowsOf(b);
});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[6] || (_cache[6] = createElementVNode("div", { class: "ht" }, "我的健康与培训", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(p.value.staff_name || '未绑定') + " · " + toDisplayString(p.value.canteen_name || '—'), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(p.value.duty_status || '—'), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "在岗状态", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(train.value.length), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "课程", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(sche.value.length), 1),
          _cache[5] || (_cache[5] = createElementVNode("span", null, "排班", -1))
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_8, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(stages.value, (s) => {
        return (openBlock(), createElementBlock("div", {
          key: s.k,
          class: normalizeClass(["tab", {on:stage.value===s.k}]),
          onClick: $event => (stage.value=s.k)
        }, [
          createTextVNode(toDisplayString(s.n), 1),
          createElementVNode("i", null, toDisplayString(s.c), 1)
        ], 10, _hoisted_9))
      }), 128))
    ]),
    (stage.value==='before')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (c, i) => {
            return (openBlock(), createElementBlock("div", {
              key: i,
              class: "li"
            }, [
              createElementVNode("i", {
                class: normalizeClass(["fa", c.ok?'fa-check-circle ok':'fa-exclamation-circle warn'])
              }, null, 2),
              createElementVNode("span", null, toDisplayString(c.t), 1)
            ]))
          }), 128)),
          createElementVNode("div", _hoisted_11, [
            createElementVNode("div", _hoisted_12, toDisplayString(p.value.staff_name), 1),
            createElementVNode("div", _hoisted_13, toDisplayString(p.value.post_type) + " · 入职 " + toDisplayString(p.value.hire_date), 1),
            createElementVNode("div", _hoisted_14, toDisplayString(p.value.id_card_masked), 1)
          ]),
          createElementVNode("button", {
            class: "btn",
            onClick: _cache[0] || (_cache[0] = $event => (open('从业人员档案','lc_staff_ry',p.value.id)))
          }, "补充我的资料")
        ]))
      : createCommentVNode("", true),
    (stage.value==='daily')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          createElementVNode("div", _hoisted_16, [
            _cache[7] || (_cache[7] = createElementVNode("i", { class: "fa fa-clock ok" }, null, -1)),
            createElementVNode("span", null, "今日晨检：" + toDisplayString(todayCheck.value.check_status || '未晨检'), 1)
          ]),
          createElementVNode("div", _hoisted_17, [
            _cache[8] || (_cache[8] = createElementVNode("i", { class: "fa fa-thermometer ok" }, null, -1)),
            createElementVNode("span", null, "体温 " + toDisplayString(todayCheck.value.temperature || '—') + " · " + toDisplayString(todayCheck.value.check_result || '—'), 1)
          ]),
          _cache[9] || (_cache[9] = createElementVNode("div", { class: "tip" }, "异常须转离岗就诊，复岗需上传证明并由食堂负责人确认。", -1)),
          createElementVNode("button", {
            class: "btn",
            onClick: _cache[1] || (_cache[1] = $event => (open('晨检记录','lc_morning_check_ry',null)))
          }, "查看晨检记录")
        ]))
      : createCommentVNode("", true),
    (stage.value==='train')
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(train.value, (t) => {
            return (openBlock(), createElementBlock("div", {
              key: t.id,
              class: "course"
            }, [
              createElementVNode("div", _hoisted_19, [
                createElementVNode("b", null, toDisplayString(t.course_name), 1),
                createElementVNode("span", {
                  class: normalizeClass(["tag", t.pass_status==='已达标'?'ok':'warn'])
                }, toDisplayString(t.pass_status), 3)
              ]),
              createElementVNode("div", _hoisted_20, [
                createElementVNode("i", {
                  style: normalizeStyle({width:(t.progress||0)+'%'})
                }, null, 4)
              ]),
              createElementVNode("div", _hoisted_21, "学时 " + toDisplayString(t.hours_done||0) + " / " + toDisplayString(t.course_hours||0), 1)
            ]))
          }), 128)),
          (!train.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_22, "暂无课程"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (stage.value==='schedule')
      ? (openBlock(), createElementBlock("div", _hoisted_23, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(sche.value, (s) => {
            return (openBlock(), createElementBlock("div", {
              key: s.id,
              class: "li"
            }, [
              _cache[10] || (_cache[10] = createElementVNode("i", { class: "fa fa-calendar ok" }, null, -1)),
              createElementVNode("span", null, toDisplayString(s.week_no) + " " + toDisplayString(s.shift_name) + " · " + toDisplayString(s.post_type) + " · " + toDisplayString(s.check_status), 1)
            ]))
          }), 128)),
          (!sche.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_24, "暂无排班"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (frame.value)
      ? (openBlock(), createElementBlock("div", _hoisted_25, [
          createElementVNode("div", _hoisted_26, [
            createElementVNode("div", _hoisted_27, [
              createTextVNode(toDisplayString(ft.value), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[2] || (_cache[2] = $event => (frame.value=false))
              }, "×")
            ]),
            (fu.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: fu.value,
                  class: "fr",
                  frameborder: "0"
                }, null, 8, _hoisted_28))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8ef023ee"]]);

export { Page, Page as default };
