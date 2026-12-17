const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, withDirectives, withKeys, vModelText, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "ry-page" };
const _hoisted_2 = { class: "head" };
const _hoisted_3 = { class: "sub" };
const _hoisted_4 = { class: "kpis" };
const _hoisted_5 = { class: "kpi blue" };
const _hoisted_6 = { class: "kpi orange" };
const _hoisted_7 = { class: "kpi red" };
const _hoisted_8 = { class: "kpi cyan" };
const _hoisted_9 = { class: "kpi green" };
const _hoisted_10 = { class: "tabs" };
const _hoisted_11 = ["onClick"];
const _hoisted_12 = {
  key: 0,
  class: "panel"
};
const _hoisted_13 = { class: "panel-head" };
const _hoisted_14 = { class: "tools" };
const _hoisted_15 = { class: "tb" };
const _hoisted_16 = ["onClick"];
const _hoisted_17 = ["onClick"];
const _hoisted_18 = {
  key: 1,
  class: "panel"
};
const _hoisted_19 = { class: "panel-head" };
const _hoisted_20 = { class: "tb" };
const _hoisted_21 = ["onClick"];
const _hoisted_22 = {
  key: 0,
  class: "empty"
};
const _hoisted_23 = {
  key: 2,
  class: "panel"
};
const _hoisted_24 = { class: "panel-head" };
const _hoisted_25 = { class: "tools" };
const _hoisted_26 = { class: "tb" };
const _hoisted_27 = ["onClick"];
const _hoisted_28 = {
  key: 0,
  class: "empty"
};
const _hoisted_29 = {
  key: 3,
  class: "mask"
};
const _hoisted_30 = { class: "modal" };
const _hoisted_31 = { class: "m-head" };
const _hoisted_32 = ["src"];

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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

const today = new Date().toISOString().slice(0,10);
const userName = ref(''); const tab = ref('staff'); const kw = ref('');
const kpi = reactive({ staff_cnt:0,on_duty_cnt:0,cert_expiring:0,cert_expired:0,morning_done:0,morning_abnormal:0,hour_not_pass:0 });
const staff = ref([]); const morning = ref([]); const certs = ref([]); const certStatus = ref('临期');
const frame = ref(false); const frameUrl = ref(''); const frameTitle = ref('');
const tabs = [{k:'staff',n:'人员档案'},{k:'morning',n:'今日晨检'},{k:'cert',n:'证照预警'}];
function rowsOf(res){const d=(res&&res.data)||res||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function loadKpi(){const r=await request({url:'/api/lc/data-service/api_ry_overview',method:'post',data:{}});const d=rowsOf(r)[0]||{};Object.keys(kpi).forEach(k=>{if(d[k]!==undefined)kpi[k]=Number(d[k]);});}
async function loadStaff(){const r=await request({url:'/api/lc/data-service/api_ry_staff_page',method:'post',data:{postType:'ALL',dutyStatus:'ALL',keyword:kw.value||'ALL',pageNum:1,pageSize:100}});staff.value=rowsOf(r);}
async function loadMorning(){const r=await request({url:'/api/lc/data-service/api_ry_morning_today',method:'post',data:{canteenName:'ALL'}});morning.value=rowsOf(r);}
async function loadCert(){const r=await request({url:'/api/lc/data-service/api_ry_cert_alert_page',method:'post',data:{status:certStatus.value,pageNum:1,pageSize:100}});certs.value=rowsOf(r);}
function setCert(v){certStatus.value=v;loadCert();}
function openPage(t,table,id){frameTitle.value=t;frameUrl.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');frame.value=true;}
async function renew(row){try{await ElMessageBox.confirm('确认 '+row.staff_name+' 已完成换证？旧证将标记为已换证。','换证确认',{type:'warning'});const r=await request({url:'/lowCode/data/lc_health_cert_ry/'+row.id,method:'put',data:{cert_status:'已换证'}});if(r.code!==200)throw new Error(r.msg||'操作失败');ElMessage.success('已标记换证');await Promise.all([loadCert(),loadKpi()]);}catch(e){if(e!=='cancel')ElMessage.error(e.message||'操作失败');}}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await Promise.all([loadKpi(),loadStaff(),loadMorning(),loadCert()]);});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[5] || (_cache[5] = createElementVNode("div", { class: "title" }, "从业人员健康总览", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 晨检未完成自动提醒", 1)
      ]),
      createElementVNode("button", {
        class: "btn primary",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('晨检记录','lc_morning_check_ry',null)))
      }, "登记晨检")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(kpi.staff_cnt), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "从业人员", -1)),
        createElementVNode("i", null, "在岗 " + toDisplayString(kpi.on_duty_cnt), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(kpi.cert_expiring), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "健康证临期", -1)),
        _cache[8] || (_cache[8] = createElementVNode("i", null, "30 天内", -1))
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(kpi.cert_expired), 1),
        _cache[9] || (_cache[9] = createElementVNode("span", null, "已过期（禁岗）", -1)),
        _cache[10] || (_cache[10] = createElementVNode("i", null, "不可排班", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("b", null, toDisplayString(kpi.morning_done), 1),
        _cache[11] || (_cache[11] = createElementVNode("span", null, "今日已晨检", -1)),
        createElementVNode("i", null, "异常 " + toDisplayString(kpi.morning_abnormal), 1)
      ]),
      createElementVNode("div", _hoisted_9, [
        createElementVNode("b", null, toDisplayString(kpi.hour_not_pass), 1),
        _cache[12] || (_cache[12] = createElementVNode("span", null, "学时未达标", -1)),
        _cache[13] || (_cache[13] = createElementVNode("i", null, "需补学", -1))
      ])
    ]),
    createElementVNode("div", _hoisted_10, [
      (openBlock(), createElementBlock(Fragment, null, renderList(tabs, (t) => {
        return createElementVNode("div", {
          key: t.k,
          class: normalizeClass(["tab", {on:tab.value===t.k}]),
          onClick: $event => (tab.value=t.k)
        }, toDisplayString(t.n), 11, _hoisted_11)
      }), 64))
    ]),
    (tab.value==='staff')
      ? (openBlock(), createElementBlock("div", _hoisted_12, [
          createElementVNode("div", _hoisted_13, [
            _cache[14] || (_cache[14] = createElementVNode("span", null, "人员档案", -1)),
            createElementVNode("div", _hoisted_14, [
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((kw).value = $event)),
                class: "inp",
                placeholder: "姓名 / 食堂",
                onKeyup: withKeys(loadStaff, ["enter"])
              }, null, 544), [
                [vModelText, kw.value]
              ]),
              createElementVNode("button", {
                class: "btn",
                onClick: loadStaff
              }, "查询")
            ])
          ]),
          createElementVNode("table", _hoisted_15, [
            _cache[15] || (_cache[15] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "姓名"),
                createElementVNode("th", null, "食堂"),
                createElementVNode("th", null, "岗位"),
                createElementVNode("th", null, "入职"),
                createElementVNode("th", null, "核验"),
                createElementVNode("th", null, "状态"),
                createElementVNode("th", null, "操作")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(staff.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id
                }, [
                  createElementVNode("td", null, [
                    createElementVNode("a", {
                      onClick: $event => (openPage('从业人员档案','lc_staff_ry',r.id))
                    }, toDisplayString(r.staff_name), 9, _hoisted_16)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.canteen_name), 1),
                  createElementVNode("td", null, toDisplayString(r.post_type), 1),
                  createElementVNode("td", null, toDisplayString(r.hire_date), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tag", r.check_result==='通过'?'ok':'warn'])
                    }, toDisplayString(r.check_result), 3)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.duty_status), 1),
                  createElementVNode("td", null, [
                    createElementVNode("a", {
                      onClick: $event => (openPage('从业人员档案','lc_staff_ry',r.id))
                    }, "查看", 8, _hoisted_17)
                  ])
                ]))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='morning')
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          createElementVNode("div", _hoisted_19, [
            createElementVNode("span", null, "今日晨检（" + toDisplayString(morning.value.length) + " 条）", 1),
            _cache[16] || (_cache[16] = createElementVNode("span", { class: "hint" }, "异常人员须转离岗，复岗需证明", -1))
          ]),
          createElementVNode("table", _hoisted_20, [
            _cache[17] || (_cache[17] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "姓名"),
                createElementVNode("th", null, "食堂"),
                createElementVNode("th", null, "岗位"),
                createElementVNode("th", null, "体温"),
                createElementVNode("th", null, "结论"),
                createElementVNode("th", null, "晨检人"),
                createElementVNode("th", null, "操作")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(morning.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad: r.check_result==='异常'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.staff_name), 1),
                  createElementVNode("td", null, toDisplayString(r.canteen_name), 1),
                  createElementVNode("td", null, toDisplayString(r.post_type), 1),
                  createElementVNode("td", null, toDisplayString(r.temperature), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tag", r.check_result==='异常'?'bad':'ok'])
                    }, toDisplayString(r.check_result), 3)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.check_user), 1),
                  createElementVNode("td", null, [
                    createElementVNode("a", {
                      onClick: $event => (openPage('晨检记录','lc_morning_check_ry',r.id))
                    }, "处置", 8, _hoisted_21)
                  ])
                ], 2))
              }), 128))
            ])
          ]),
          (!morning.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_22, "今日尚未晨检，请尽快登记"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='cert')
      ? (openBlock(), createElementBlock("div", _hoisted_23, [
          createElementVNode("div", _hoisted_24, [
            _cache[18] || (_cache[18] = createElementVNode("span", null, "证照预警", -1)),
            createElementVNode("div", _hoisted_25, [
              createElementVNode("button", {
                class: normalizeClass(["btn", {primary:certStatus.value==='临期'}]),
                onClick: _cache[2] || (_cache[2] = $event => (setCert('临期')))
              }, "临期", 2),
              createElementVNode("button", {
                class: normalizeClass(["btn", {primary:certStatus.value==='已过期'}]),
                onClick: _cache[3] || (_cache[3] = $event => (setCert('已过期')))
              }, "已过期", 2)
            ])
          ]),
          createElementVNode("table", _hoisted_26, [
            _cache[19] || (_cache[19] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "姓名"),
                createElementVNode("th", null, "食堂"),
                createElementVNode("th", null, "证号"),
                createElementVNode("th", null, "有效期至"),
                createElementVNode("th", null, "剩余"),
                createElementVNode("th", null, "状态"),
                createElementVNode("th", null, "操作")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(certs.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad: r.days_left<0, warn: r.days_left>=0 && r.days_left<=30})
                }, [
                  createElementVNode("td", null, toDisplayString(r.staff_name), 1),
                  createElementVNode("td", null, toDisplayString(r.canteen_name), 1),
                  createElementVNode("td", null, toDisplayString(r.cert_no), 1),
                  createElementVNode("td", null, toDisplayString(r.expire_date), 1),
                  createElementVNode("td", null, toDisplayString(r.days_left), 1),
                  createElementVNode("td", null, toDisplayString(r.cert_status), 1),
                  createElementVNode("td", null, [
                    createElementVNode("a", {
                      onClick: $event => (renew(r))
                    }, "标记换证", 8, _hoisted_27)
                  ])
                ], 2))
              }), 128))
            ])
          ]),
          (!certs.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_28, "暂无预警证照"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (frame.value)
      ? (openBlock(), createElementBlock("div", _hoisted_29, [
          createElementVNode("div", _hoisted_30, [
            createElementVNode("div", _hoisted_31, [
              createElementVNode("span", null, toDisplayString(frameTitle.value), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[4] || (_cache[4] = $event => (frame.value=false))
              }, "×")
            ]),
            (frameUrl.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: frameUrl.value,
                  class: "frame",
                  frameborder: "0"
                }, null, 8, _hoisted_32))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-17987a97"]]);

export { Page, Page as default };
