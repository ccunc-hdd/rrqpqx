const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, normalizeClass, withDirectives, withKeys, vModelText, Fragment, renderList, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "head" };
const _hoisted_3 = { class: "sub" };
const _hoisted_4 = { class: "acts" };
const _hoisted_5 = { class: "kpis" };
const _hoisted_6 = { class: "kpi orange" };
const _hoisted_7 = { class: "kpi red" };
const _hoisted_8 = { class: "kpi" };
const _hoisted_9 = { class: "panel" };
const _hoisted_10 = { class: "panel-head" };
const _hoisted_11 = { class: "tools" };
const _hoisted_12 = { class: "tb" };
const _hoisted_13 = ["onClick"];
const _hoisted_14 = ["onClick"];
const _hoisted_15 = {
  key: 0,
  class: "empty"
};
const _hoisted_16 = {
  key: 0,
  class: "mask"
};
const _hoisted_17 = { class: "modal" };
const _hoisted_18 = { class: "m-head" };
const _hoisted_19 = ["src"];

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

const today=new Date().toISOString().slice(0,10);
const userName=ref(''); const status=ref('临期'); const kw=ref(''); const list=ref([]);
const counts=reactive({expiring:0,expired:0,total:0});
const frame=ref(false); const fu=ref(''); const ft=ref('');
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){
  const [a,b]=await Promise.all([
    request({url:'/api/lc/data-service/api_ry_cert_alert_page',method:'post',data:{status:'临期',pageNum:1,pageSize:200}}),
    request({url:'/api/lc/data-service/api_ry_cert_alert_page',method:'post',data:{status:'已过期',pageNum:1,pageSize:200}})]);
  counts.expiring=rowsOf(a).length; counts.expired=rowsOf(b).length;
  const r=await request({url:'/api/lc/data-service/api_ry_cert_alert_page',method:'post',data:{status:status.value,pageNum:1,pageSize:200}});
  list.value=rowsOf(r).filter(x=>!kw.value||x.staff_name.includes(kw.value)||x.canteen_name.includes(kw.value));
  counts.total=list.value.length;
}
function setStatus(v){status.value=v;load();}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');frame.value=true;}
async function renew(row){try{await ElMessageBox.confirm('确认 '+row.staff_name+' 已完成换证？','换证确认',{type:'warning'});const r=await request({url:'/lowCode/data/lc_health_cert_ry/'+row.id,method:'put',data:{cert_status:'已换证'}});if(r.code!==200)throw new Error(r.msg||'操作失败');ElMessage.success('已标记换证');await load();}catch(e){if(e!=='cancel')ElMessage.error(e.message||'操作失败');}}
function exportCsv(){
  const head=['姓名','食堂','证号','有效期至','剩余天数','状态'];
  const rows=list.value.map(r=>[r.staff_name,r.canteen_name,r.cert_no,r.expire_date,r.days_left,r.cert_status]);
  const csv='\ufeff'+[head,...rows].map(a=>a.join(',')).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='健康证待处置清单.csv';a.click();URL.revokeObjectURL(a.href);
  ElMessage.success('已导出 '+rows.length+' 条');
}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[5] || (_cache[5] = createElementVNode("div", { class: "title" }, "健康证到期处置", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 过期即进入禁岗名单，晨检与排班环节拦截", 1)
      ]),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("button", {
          class: "btn",
          onClick: exportCsv
        }, "导出清单"),
        createElementVNode("button", {
          class: "btn primary",
          onClick: _cache[0] || (_cache[0] = $event => (openPage('健康证','lc_health_cert_ry',null)))
        }, "新增健康证")
      ])
    ]),
    createElementVNode("div", _hoisted_5, [
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(counts.expiring), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "临期（30 天内）", -1))
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(counts.expired), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "已过期（禁岗）", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("b", null, toDisplayString(counts.total), 1),
        _cache[8] || (_cache[8] = createElementVNode("span", null, "当前清单", -1))
      ])
    ]),
    createElementVNode("div", _hoisted_9, [
      createElementVNode("div", _hoisted_10, [
        _cache[9] || (_cache[9] = createElementVNode("span", null, "待处置清单", -1)),
        createElementVNode("div", _hoisted_11, [
          createElementVNode("button", {
            class: normalizeClass(["btn", {primary:status.value==='临期'}]),
            onClick: _cache[1] || (_cache[1] = $event => (setStatus('临期')))
          }, "临期", 2),
          createElementVNode("button", {
            class: normalizeClass(["btn", {primary:status.value==='已过期'}]),
            onClick: _cache[2] || (_cache[2] = $event => (setStatus('已过期')))
          }, "已过期", 2),
          withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((kw).value = $event)),
            class: "inp",
            placeholder: "姓名 / 食堂",
            onKeyup: withKeys(load, ["enter"])
          }, null, 544), [
            [vModelText, kw.value]
          ]),
          createElementVNode("button", {
            class: "btn",
            onClick: load
          }, "查询")
        ])
      ]),
      createElementVNode("table", _hoisted_12, [
        _cache[10] || (_cache[10] = createElementVNode("thead", null, [
          createElementVNode("tr", null, [
            createElementVNode("th", null, "姓名"),
            createElementVNode("th", null, "食堂"),
            createElementVNode("th", null, "证号"),
            createElementVNode("th", null, "有效期至"),
            createElementVNode("th", null, "剩余天数"),
            createElementVNode("th", null, "状态"),
            createElementVNode("th", null, "操作")
          ])
        ], -1)),
        createElementVNode("tbody", null, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (r) => {
            return (openBlock(), createElementBlock("tr", {
              key: r.id,
              class: normalizeClass({bad:r.days_left<0, warn:r.days_left>=0&&r.days_left<=30})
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
                }, "标记换证", 8, _hoisted_13),
                createElementVNode("a", {
                  onClick: $event => (openPage('健康证','lc_health_cert_ry',r.id))
                }, "查看", 8, _hoisted_14)
              ])
            ], 2))
          }), 128))
        ])
      ]),
      (!list.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_15, "该状态下没有待处置证照"))
        : createCommentVNode("", true)
    ]),
    (frame.value)
      ? (openBlock(), createElementBlock("div", _hoisted_16, [
          createElementVNode("div", _hoisted_17, [
            createElementVNode("div", _hoisted_18, [
              createElementVNode("span", null, toDisplayString(ft.value), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[4] || (_cache[4] = $event => (frame.value=false))
              }, "×")
            ]),
            (fu.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: fu.value,
                  class: "frame",
                  frameborder: "0"
                }, null, 8, _hoisted_19))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-5b17cc8b"]]);

export { Page, Page as default };
