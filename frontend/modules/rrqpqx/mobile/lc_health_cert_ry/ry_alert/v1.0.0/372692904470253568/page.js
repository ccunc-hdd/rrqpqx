const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, Fragment, renderList, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "mp" };
const _hoisted_2 = { class: "hero" };
const _hoisted_3 = { class: "kpis" };
const _hoisted_4 = { class: "k" };
const _hoisted_5 = { class: "k" };
const _hoisted_6 = { class: "k" };
const _hoisted_7 = { class: "seg" };
const _hoisted_8 = { class: "list" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = { class: "m" };
const _hoisted_11 = { class: "t1" };
const _hoisted_12 = { class: "t2" };
const _hoisted_13 = { class: "days" };
const _hoisted_14 = {
  key: 0,
  class: "empty"
};
const _hoisted_15 = {
  key: 0,
  class: "mask"
};
const _hoisted_16 = { class: "box" };
const _hoisted_17 = { class: "bh" };
const _hoisted_18 = { class: "bd" };
const _hoisted_19 = { class: "row" };
const _hoisted_20 = { class: "row" };
const _hoisted_21 = { class: "row" };
const _hoisted_22 = { class: "row" };
const _hoisted_23 = { class: "row" };
const _hoisted_24 = { class: "bf" };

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

const st=ref('临期'); const list=ref([]); const dlg=ref(false); const cur=ref({});
const c=reactive({expiring:0,expired:0});
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){
  const [a,b,cur2]=await Promise.all([
    request({url:'/api/lc/data-service/api_ry_cert_alert_page',method:'post',data:{status:'临期',pageNum:1,pageSize:200}}),
    request({url:'/api/lc/data-service/api_ry_cert_alert_page',method:'post',data:{status:'已过期',pageNum:1,pageSize:200}}),
    request({url:'/api/lc/data-service/api_ry_cert_alert_page',method:'post',data:{status:st.value,pageNum:1,pageSize:200}})]);
  c.expiring=rowsOf(a).length; c.expired=rowsOf(b).length; list.value=rowsOf(cur2);
}
function setS(v){st.value=v;load();}
function openDetail(r){cur.value=r;dlg.value=true;}
async function renew(r){try{await ElMessageBox.confirm('确认已换证？','换证确认',{type:'warning'});const res=await request({url:'/lowCode/data/lc_health_cert_ry/'+r.id,method:'put',data:{cert_status:'已换证'}});if(res.code!==200)throw new Error(res.msg);ElMessage.success('已标记换证');dlg.value=false;await load();}catch(e){if(e!=='cancel')ElMessage.error(e.message||'失败');}}
function exportCsv(){const head=['姓名','食堂','证号','有效期至','剩余天数','状态'];const rows=list.value.map(r=>[r.staff_name,r.canteen_name,r.cert_no,r.expire_date,r.days_left,r.cert_status]);const csv='\ufeff'+[head,...rows].map(a=>a.join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='健康证待处置清单.csv';a.click();ElMessage.success('已导出');}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[8] || (_cache[8] = createElementVNode("div", { class: "ht" }, "健康证到期处置", -1)),
      _cache[9] || (_cache[9] = createElementVNode("div", { class: "hs" }, "过期即禁岗，晨检与排班拦截", -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createElementVNode("b", null, toDisplayString(c.expiring), 1),
          _cache[5] || (_cache[5] = createElementVNode("span", null, "临期", -1))
        ]),
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(c.expired), 1),
          _cache[6] || (_cache[6] = createElementVNode("span", null, "已过期", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(list.value.length), 1),
          _cache[7] || (_cache[7] = createElementVNode("span", null, "当前清单", -1))
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_7, [
      createElementVNode("div", {
        class: normalizeClass(["seg-i", {on:st.value==='临期'}]),
        onClick: _cache[0] || (_cache[0] = $event => (setS('临期')))
      }, "临期", 2),
      createElementVNode("div", {
        class: normalizeClass(["seg-i", {on:st.value==='已过期'}]),
        onClick: _cache[1] || (_cache[1] = $event => (setS('已过期')))
      }, "已过期", 2)
    ]),
    createElementVNode("div", _hoisted_8, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (r) => {
        return (openBlock(), createElementBlock("div", {
          key: r.id,
          class: normalizeClass(["item", {bad:r.days_left<0,warn:r.days_left>=0&&r.days_left<=30}]),
          onClick: $event => (openDetail(r))
        }, [
          createElementVNode("div", _hoisted_10, [
            createElementVNode("div", _hoisted_11, toDisplayString(r.staff_name), 1),
            createElementVNode("div", _hoisted_12, toDisplayString(r.canteen_name) + " · 至 " + toDisplayString(r.expire_date), 1)
          ]),
          createElementVNode("span", _hoisted_13, toDisplayString(r.days_left) + " 天", 1)
        ], 10, _hoisted_9))
      }), 128)),
      (!list.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_14, "暂无待处置"))
        : createCommentVNode("", true)
    ]),
    createElementVNode("div", { class: "fab" }, [
      createElementVNode("button", {
        class: "fb",
        onClick: exportCsv
      }, "导出清单")
    ]),
    (dlg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          createElementVNode("div", _hoisted_16, [
            createElementVNode("div", _hoisted_17, [
              createTextVNode(toDisplayString(cur.value.staff_name), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[2] || (_cache[2] = $event => (dlg.value=false))
              }, "×")
            ]),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", _hoisted_19, [
                _cache[10] || (_cache[10] = createElementVNode("span", null, "食堂", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.canteen_name), 1)
              ]),
              createElementVNode("div", _hoisted_20, [
                _cache[11] || (_cache[11] = createElementVNode("span", null, "证号", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.cert_no), 1)
              ]),
              createElementVNode("div", _hoisted_21, [
                _cache[12] || (_cache[12] = createElementVNode("span", null, "有效期至", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.expire_date), 1)
              ]),
              createElementVNode("div", _hoisted_22, [
                _cache[13] || (_cache[13] = createElementVNode("span", null, "剩余", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.days_left) + " 天", 1)
              ]),
              createElementVNode("div", _hoisted_23, [
                _cache[14] || (_cache[14] = createElementVNode("span", null, "状态", -1)),
                createElementVNode("b", null, toDisplayString(cur.value.cert_status), 1)
              ])
            ]),
            createElementVNode("div", _hoisted_24, [
              createElementVNode("button", {
                class: "btn ghost",
                onClick: _cache[3] || (_cache[3] = $event => (dlg.value=false))
              }, "关闭"),
              createElementVNode("button", {
                class: "btn",
                onClick: _cache[4] || (_cache[4] = $event => (renew(cur.value)))
              }, "标记换证")
            ])
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-54ffd7c3"]]);

export { Page, Page as default };
