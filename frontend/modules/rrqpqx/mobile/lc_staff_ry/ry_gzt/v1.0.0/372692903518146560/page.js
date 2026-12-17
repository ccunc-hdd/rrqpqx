const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_8 = { class: "k" };
const _hoisted_9 = { class: "tabs" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = {
  key: 0,
  class: "list"
};
const _hoisted_12 = ["onClick"];
const _hoisted_13 = { class: "m" };
const _hoisted_14 = { class: "t1" };
const _hoisted_15 = { class: "t2" };
const _hoisted_16 = {
  key: 0,
  class: "empty"
};
const _hoisted_17 = {
  key: 1,
  class: "list"
};
const _hoisted_18 = ["onClick"];
const _hoisted_19 = { class: "m" };
const _hoisted_20 = { class: "t1" };
const _hoisted_21 = { class: "t2" };
const _hoisted_22 = {
  key: 0,
  class: "empty"
};
const _hoisted_23 = {
  key: 2,
  class: "list"
};
const _hoisted_24 = { class: "seg" };
const _hoisted_25 = ["onClick"];
const _hoisted_26 = { class: "m" };
const _hoisted_27 = { class: "t1" };
const _hoisted_28 = { class: "t2" };
const _hoisted_29 = { class: "days" };
const _hoisted_30 = {
  key: 0,
  class: "empty"
};
const _hoisted_31 = { class: "fab" };
const _hoisted_32 = {
  key: 3,
  class: "mask"
};
const _hoisted_33 = { class: "box full" };
const _hoisted_34 = { class: "bh" };
const _hoisted_35 = ["src"];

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

const today=new Date().toISOString().slice(0,10); const userName=ref('');
const tab=ref('staff'); const cs=ref('临期');
const kpi=reactive({staff_cnt:0,cert_expiring:0,morning_done:0,morning_abnormal:0});
const staff=ref([]); const morning=ref([]); const certs=ref([]);
const frame=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'staff',n:'人员'},{k:'morning',n:'晨检'},{k:'cert',n:'证照'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function loadKpi(){const r=await request({url:'/api/lc/data-service/api_ry_overview',method:'post',data:{}});const d=rowsOf(r)[0]||{};Object.keys(kpi).forEach(k=>{if(d[k]!==undefined)kpi[k]=Number(d[k]);});}
async function loadStaff(){const r=await request({url:'/api/lc/data-service/api_ry_staff_page',method:'post',data:{postType:'ALL',dutyStatus:'ALL',keyword:'ALL',pageNum:1,pageSize:100}});staff.value=rowsOf(r);}
async function loadMorning(){const r=await request({url:'/api/lc/data-service/api_ry_morning_today',method:'post',data:{canteenName:'ALL'}});morning.value=rowsOf(r);}
async function loadCert(){const r=await request({url:'/api/lc/data-service/api_ry_cert_alert_page',method:'post',data:{status:cs.value,pageNum:1,pageSize:100}});certs.value=rowsOf(r);}
function setC(v){cs.value=v;loadCert();}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');frame.value=true;}
async function renew(r){try{await ElMessageBox.confirm('确认 '+r.staff_name+' 已完成换证？','换证确认',{type:'warning'});const res=await request({url:'/lowCode/data/lc_health_cert_ry/'+r.id,method:'put',data:{cert_status:'已换证'}});if(res.code!==200)throw new Error(res.msg||'失败');ElMessage.success('已标记换证');await loadCert();}catch(e){if(e!=='cancel')ElMessage.error(e.message||'失败');}}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await Promise.all([loadKpi(),loadStaff(),loadMorning(),loadCert()]);});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[8] || (_cache[8] = createElementVNode("div", { class: "ht" }, "从业人员健康", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(kpi.staff_cnt), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "人员", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(kpi.cert_expiring), 1),
          _cache[5] || (_cache[5] = createElementVNode("span", null, "临期", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(kpi.morning_done), 1),
          _cache[6] || (_cache[6] = createElementVNode("span", null, "已晨检", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("b", null, toDisplayString(kpi.morning_abnormal), 1),
          _cache[7] || (_cache[7] = createElementVNode("span", null, "异常", -1))
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_9, [
      (openBlock(), createElementBlock(Fragment, null, renderList(tabs, (t) => {
        return createElementVNode("div", {
          key: t.k,
          class: normalizeClass(["tab", {on:tab.value===t.k}]),
          onClick: $event => (tab.value=t.k)
        }, toDisplayString(t.n), 11, _hoisted_10)
      }), 64))
    ]),
    (tab.value==='staff')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(staff.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "item",
              onClick: $event => (open('从业人员档案','lc_staff_ry',r.id))
            }, [
              createElementVNode("div", _hoisted_13, [
                createElementVNode("div", _hoisted_14, toDisplayString(r.staff_name), 1),
                createElementVNode("div", _hoisted_15, toDisplayString(r.canteen_name) + " · " + toDisplayString(r.post_type), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tag", r.duty_status==='在岗'?'ok':'warn'])
              }, toDisplayString(r.duty_status), 3)
            ], 8, _hoisted_12))
          }), 128)),
          (!staff.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_16, "暂无人员"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='morning')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(morning.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["item", {bad:r.check_result==='异常'}]),
              onClick: $event => (open('晨检记录','lc_morning_check_ry',r.id))
            }, [
              createElementVNode("div", _hoisted_19, [
                createElementVNode("div", _hoisted_20, toDisplayString(r.staff_name), 1),
                createElementVNode("div", _hoisted_21, toDisplayString(r.canteen_name) + " · 体温 " + toDisplayString(r.temperature), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tag", r.check_result==='异常'?'bad':'ok'])
              }, toDisplayString(r.check_result), 3)
            ], 10, _hoisted_18))
          }), 128)),
          (!morning.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_22, "今日尚未晨检"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='cert')
      ? (openBlock(), createElementBlock("div", _hoisted_23, [
          createElementVNode("div", _hoisted_24, [
            createElementVNode("div", {
              class: normalizeClass(["seg-i", {on:cs.value==='临期'}]),
              onClick: _cache[0] || (_cache[0] = $event => (setC('临期')))
            }, "临期", 2),
            createElementVNode("div", {
              class: normalizeClass(["seg-i", {on:cs.value==='已过期'}]),
              onClick: _cache[1] || (_cache[1] = $event => (setC('已过期')))
            }, "已过期", 2)
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(certs.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["item", {bad:r.days_left<0,warn:r.days_left>=0&&r.days_left<=30}]),
              onClick: $event => (renew(r))
            }, [
              createElementVNode("div", _hoisted_26, [
                createElementVNode("div", _hoisted_27, toDisplayString(r.staff_name), 1),
                createElementVNode("div", _hoisted_28, toDisplayString(r.canteen_name) + " · 至 " + toDisplayString(r.expire_date), 1)
              ]),
              createElementVNode("span", _hoisted_29, toDisplayString(r.days_left) + " 天", 1)
            ], 10, _hoisted_25))
          }), 128)),
          (!certs.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_30, "暂无预警"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_31, [
      createElementVNode("button", {
        class: "fb",
        onClick: _cache[2] || (_cache[2] = $event => (open('晨检记录','lc_morning_check_ry',null)))
      }, "登记晨检")
    ]),
    (frame.value)
      ? (openBlock(), createElementBlock("div", _hoisted_32, [
          createElementVNode("div", _hoisted_33, [
            createElementVNode("div", _hoisted_34, [
              createTextVNode(toDisplayString(ft.value), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[3] || (_cache[3] = $event => (frame.value=false))
              }, "×")
            ]),
            (fu.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: fu.value,
                  class: "fr",
                  frameborder: "0"
                }, null, 8, _hoisted_35))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-64323a93"]]);

export { Page, Page as default };
