const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, createTextVNode, createCommentVNode, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "my" };
const _hoisted_2 = { class: "head" };
const _hoisted_3 = { class: "sub" };
const _hoisted_4 = { class: "kpis" };
const _hoisted_5 = { class: "kpi" };
const _hoisted_6 = { class: "kpi" };
const _hoisted_7 = { class: "kpi" };
const _hoisted_8 = { class: "kpi" };
const _hoisted_9 = { class: "tabs" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = {
  key: 0,
  class: "panel"
};
const _hoisted_12 = { class: "card" };
const _hoisted_13 = { class: "c-name" };
const _hoisted_14 = { class: "c-line" };
const _hoisted_15 = { class: "c-line" };
const _hoisted_16 = {
  key: 1,
  class: "panel"
};
const _hoisted_17 = { class: "panel-head" };
const _hoisted_18 = { class: "card" };
const _hoisted_19 = { class: "c-line" };
const _hoisted_20 = { class: "c-line" };
const _hoisted_21 = { class: "c-line" };
const _hoisted_22 = {
  key: 2,
  class: "panel"
};
const _hoisted_23 = { class: "c-top" };
const _hoisted_24 = { class: "bar" };
const _hoisted_25 = { class: "c-meta" };
const _hoisted_26 = {
  key: 0,
  class: "empty"
};
const _hoisted_27 = {
  key: 3,
  class: "panel"
};
const _hoisted_28 = { class: "tb" };
const _hoisted_29 = {
  key: 0,
  class: "empty"
};
const _hoisted_30 = {
  key: 4,
  class: "mask"
};
const _hoisted_31 = { class: "modal" };
const _hoisted_32 = { class: "m-head" };
const _hoisted_33 = ["src"];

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

const today=new Date().toISOString().slice(0,10);
const stage=ref('before'); const profile=ref({}); const train=ref([]); const schedules=ref([]); const todayCheck=ref({});
const frame=ref(false); const fu=ref(''); const ft=ref('');
const passCnt=computed(()=>train.value.filter(t=>t.pass_status==='已达标').length);
const avgProgress=computed(()=>train.value.length?Math.round(train.value.reduce((s,t)=>s+Number(t.progress||0),0)/train.value.length):0);
const stages=computed(()=>[{k:'before',n:'入职前',c:3-(profile.value.check_result==='通过'?3:0)},{k:'daily',n:'在岗每日',c:todayCheck.value.check_status?1:0},{k:'train',n:'培训与考核',c:train.value.length},{k:'schedule',n:'我的排班',c:schedules.value.length}]);
const checks=computed(()=>[
 {t:'健康证有效',d:'由食堂负责人登记健康证并在到期前提醒',ok:true},
 {t:'培训学时达标',d:'按岗位完成必修课与年度学时',ok:avgProgress.value>=100},
 {t:'上岗核验通过',d:'健康证、培训与从业禁止核查结果',ok:profile.value.check_result==='通过'}]);
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');frame.value=true;}
function openLearn(){stage.value='train';if(!train.value.length)openPage('学习记录','lc_train_record_ry',null);}
onMounted(async()=>{
  let uid='ALL';try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');uid=u.userId||'ALL';}catch(e){}
  const p=await request({url:'/api/lc/data-service/api_ry_my_profile',method:'post',data:{userId:uid}});
  profile.value=rowsOf(p)[0]||{};
  const name=profile.value.staff_name||'ALL';
  const [tr,sc]=await Promise.all([
    request({url:'/api/lc/data-service/api_ry_my_train',method:'post',data:{staffName:name}}),
    request({url:'/api/lc/data-service/api_ry_my_schedule',method:'post',data:{staffName:name}})]);
  train.value=rowsOf(tr); schedules.value=rowsOf(sc);
});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[4] || (_cache[4] = createElementVNode("div", { class: "title" }, "我的健康与培训", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(profile.value.staff_name || '未绑定人员') + " · " + toDisplayString(profile.value.canteen_name || '—') + " · " + toDisplayString(unref(today)), 1)
      ]),
      createElementVNode("button", {
        class: "btn primary",
        onClick: _cache[0] || (_cache[0] = $event => (openLearn()))
      }, "继续学习")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(profile.value.duty_status || '—'), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "在岗状态", -1)),
        createElementVNode("i", null, "核验：" + toDisplayString(profile.value.check_result || '待核验'), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(train.value.length), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "我的课程", -1)),
        createElementVNode("i", null, "已达标 " + toDisplayString(passCnt.value), 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(schedules.value.length), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "本周排班", -1)),
        _cache[8] || (_cache[8] = createElementVNode("i", null, "已发布", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("b", null, toDisplayString(avgProgress.value) + "%", 1),
        _cache[9] || (_cache[9] = createElementVNode("span", null, "学时进度", -1)),
        _cache[10] || (_cache[10] = createElementVNode("i", null, "按岗位要求", -1))
      ])
    ]),
    createElementVNode("div", _hoisted_9, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(stages.value, (s) => {
        return (openBlock(), createElementBlock("div", {
          key: s.k,
          class: normalizeClass(["tab", {on:stage.value===s.k}]),
          onClick: $event => (stage.value=s.k)
        }, [
          createTextVNode(toDisplayString(s.n), 1),
          createElementVNode("i", null, toDisplayString(s.c), 1)
        ], 10, _hoisted_10))
      }), 128))
    ]),
    (stage.value==='before')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          _cache[11] || (_cache[11] = createElementVNode("div", { class: "panel-head" }, [
            createElementVNode("span", null, "入职前 · 上岗条件"),
            createElementVNode("span", { class: "hint" }, "三项核验通过后方可上岗")
          ], -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (c, i) => {
            return (openBlock(), createElementBlock("div", {
              key: i,
              class: "row"
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(c.t), 1),
                createElementVNode("span", null, toDisplayString(c.d), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tag", c.ok?'ok':'warn'])
              }, toDisplayString(c.ok?'已通过':'待补充'), 3)
            ]))
          }), 128)),
          createElementVNode("div", _hoisted_12, [
            createElementVNode("div", _hoisted_13, toDisplayString(profile.value.staff_name), 1),
            createElementVNode("div", _hoisted_14, "岗位：" + toDisplayString(profile.value.post_type) + " · 入职：" + toDisplayString(profile.value.hire_date), 1),
            createElementVNode("div", _hoisted_15, "身份证：" + toDisplayString(profile.value.id_card_masked), 1),
            createElementVNode("button", {
              class: "btn",
              onClick: _cache[1] || (_cache[1] = $event => (openPage('从业人员档案','lc_staff_ry',profile.value.id)))
            }, "补充我的资料")
          ])
        ]))
      : createCommentVNode("", true),
    (stage.value==='daily')
      ? (openBlock(), createElementBlock("div", _hoisted_16, [
          createElementVNode("div", _hoisted_17, [
            _cache[12] || (_cache[12] = createElementVNode("span", null, "在岗每日 · 我的晨检", -1)),
            createElementVNode("button", {
              class: "btn",
              onClick: _cache[2] || (_cache[2] = $event => (openPage('晨检记录','lc_morning_check_ry',null)))
            }, "查看晨检记录")
          ]),
          createElementVNode("div", _hoisted_18, [
            createElementVNode("div", _hoisted_19, "今日状态：" + toDisplayString(todayCheck.value.check_status || '未晨检'), 1),
            createElementVNode("div", _hoisted_20, "体温：" + toDisplayString(todayCheck.value.temperature || '—') + " · 结论：" + toDisplayString(todayCheck.value.check_result || '—'), 1),
            createElementVNode("div", _hoisted_21, "复岗日期：" + toDisplayString(todayCheck.value.return_date || '—'), 1)
          ]),
          _cache[13] || (_cache[13] = createElementVNode("div", { class: "tip" }, "异常须转离岗就诊，复岗需上传证明并由食堂负责人确认。", -1))
        ]))
      : createCommentVNode("", true),
    (stage.value==='train')
      ? (openBlock(), createElementBlock("div", _hoisted_22, [
          _cache[14] || (_cache[14] = createElementVNode("div", { class: "panel-head" }, [
            createElementVNode("span", null, "培训与考核"),
            createElementVNode("span", { class: "hint" }, "年度学时未达标将提醒")
          ], -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(train.value, (t) => {
            return (openBlock(), createElementBlock("div", {
              key: t.id,
              class: "course"
            }, [
              createElementVNode("div", _hoisted_23, [
                createElementVNode("b", null, toDisplayString(t.course_name), 1),
                createElementVNode("span", {
                  class: normalizeClass(["tag", t.pass_status==='已达标'?'ok':'warn'])
                }, toDisplayString(t.pass_status), 3)
              ]),
              createElementVNode("div", _hoisted_24, [
                createElementVNode("i", {
                  style: normalizeStyle({width:(t.progress||0)+'%'})
                }, null, 4)
              ]),
              createElementVNode("div", _hoisted_25, "学时 " + toDisplayString(t.hours_done || 0) + " / " + toDisplayString(t.course_hours || 0) + " · 完成 " + toDisplayString(t.finish_date || '—'), 1)
            ]))
          }), 128)),
          (!train.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_26, "暂无课程"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (stage.value==='schedule')
      ? (openBlock(), createElementBlock("div", _hoisted_27, [
          _cache[16] || (_cache[16] = createElementVNode("div", { class: "panel-head" }, [
            createElementVNode("span", null, "我的排班"),
            createElementVNode("span", { class: "hint" }, "排班校验健康证与授权")
          ], -1)),
          createElementVNode("table", _hoisted_28, [
            _cache[15] || (_cache[15] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "周次"),
                createElementVNode("th", null, "班次"),
                createElementVNode("th", null, "岗位"),
                createElementVNode("th", null, "替班"),
                createElementVNode("th", null, "校验")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(schedules.value, (s) => {
                return (openBlock(), createElementBlock("tr", {
                  key: s.id
                }, [
                  createElementVNode("td", null, toDisplayString(s.week_no), 1),
                  createElementVNode("td", null, toDisplayString(s.shift_name), 1),
                  createElementVNode("td", null, toDisplayString(s.post_type), 1),
                  createElementVNode("td", null, toDisplayString(s.backup_name || '—'), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tag", s.check_status==='通过'?'ok':'warn'])
                    }, toDisplayString(s.check_status), 3)
                  ])
                ]))
              }), 128))
            ])
          ]),
          (!schedules.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_29, "暂无排班"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (frame.value)
      ? (openBlock(), createElementBlock("div", _hoisted_30, [
          createElementVNode("div", _hoisted_31, [
            createElementVNode("div", _hoisted_32, [
              createElementVNode("span", null, toDisplayString(ft.value), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[3] || (_cache[3] = $event => (frame.value=false))
              }, "×")
            ]),
            (fu.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: fu.value,
                  class: "frame",
                  frameborder: "0"
                }, null, 8, _hoisted_33))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-f7306b5a"]]);

export { Page, Page as default };
