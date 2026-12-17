const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_7 = { class: "ki" };
const _hoisted_8 = { class: "tb" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "l"
};
const _hoisted_11 = ["onClick"];
const _hoisted_12 = { class: "mm" };
const _hoisted_13 = { class: "t1" };
const _hoisted_14 = { class: "t2" };
const _hoisted_15 = { class: "t3" };
const _hoisted_16 = {
  key: 0,
  class: "e"
};
const _hoisted_17 = {
  key: 1,
  class: "l"
};
const _hoisted_18 = ["onClick"];
const _hoisted_19 = { class: "mm" };
const _hoisted_20 = { class: "t1" };
const _hoisted_21 = { class: "t2" };
const _hoisted_22 = {
  key: 0,
  class: "e"
};
const _hoisted_23 = {
  key: 2,
  class: "l"
};
const _hoisted_24 = { class: "mm" };
const _hoisted_25 = { class: "t1" };
const _hoisted_26 = { class: "t2" };
const _hoisted_27 = {
  key: 3,
  class: "l"
};
const _hoisted_28 = { class: "it" };
const _hoisted_29 = { class: "mm" };
const _hoisted_30 = { class: "t2" };
const _hoisted_31 = { class: "it" };
const _hoisted_32 = { class: "mm" };
const _hoisted_33 = { class: "t2" };
const _hoisted_34 = {
  key: 4,
  class: "mk"
};
const _hoisted_35 = { class: "bx full" };
const _hoisted_36 = { class: "bh" };
const _hoisted_37 = ["src"];

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const userName=ref(''); const cls=ref(''); const tab=ref('menu');
const menus=ref([]); const allergens=ref([]); const students=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const pending=computed(()=>allergens.value.filter(a=>a.teacher_confirm!=='已确认').length);
const tabs=computed(()=>[{k:'menu',n:'本周食谱'},{k:'allergen',n:'过敏('+pending.value+')'},{k:'health',n:'监测'},{k:'record',n:'记录'}]);
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function confirm(a){try{await ElMessageBox.confirm('确认 '+a.student_name+' 的过敏申报？','班主任确认',{type:'info'});const r=await request({url:'/lowCode/data/lc_allergen_sp/'+a.id,method:'put',data:{teacher_confirm:'已确认'}});if(r.code!==200)throw new Error(r.msg||'失败');ElMessage.success('已确认');await load();}catch(e){if(e!=='cancel')ElMessage.error(e.message||'失败');}}
async function load(){
  const [m,a,s]=await Promise.all([
    request({url:'/api/lc/data-service/api_sp_my_menu',method:'post',data:{className:'ALL'}}),
    request({url:'/api/lc/data-service/api_sp_my_allergen',method:'post',data:{className:'ALL'}}),
    request({url:'/lowCode/data/lc_student_health_sp/list',method:'get',params:{pageNum:1,pageSize:50}})]);
  menus.value=rowsOf(m); allergens.value=rowsOf(a); students.value=((s.rows||s.data)||[]);}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';cls.value=u.deptName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "我的班级食谱", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(cls.value || '本班'), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(menus.value.length), 1),
          _cache[2] || (_cache[2] = createElementVNode("span", null, "食谱", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(pending.value), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "待确认", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(students.value.length), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "监测", -1))
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_8, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(tabs.value, (x) => {
        return (openBlock(), createElementBlock("div", {
          key: x.k,
          class: normalizeClass(["tt", {on:tab.value===x.k}]),
          onClick: $event => (tab.value=x.k)
        }, toDisplayString(x.n), 11, _hoisted_9))
      }), 128))
    ]),
    (tab.value==='menu')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(menus.value, (m) => {
            return (openBlock(), createElementBlock("div", {
              key: m.id,
              class: "it",
              onClick: $event => (open('带量食谱','lc_menu_plan_sp',m.id))
            }, [
              createElementVNode("div", _hoisted_12, [
                createElementVNode("div", _hoisted_13, toDisplayString(m.menu_name), 1),
                createElementVNode("div", _hoisted_14, toDisplayString(m.serve_date) + " · " + toDisplayString(m.meal_time), 1),
                createElementVNode("div", _hoisted_15, toDisplayString(m.dish_summary), 1)
              ])
            ], 8, _hoisted_11))
          }), 128)),
          (!menus.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_16, "暂无生效食谱"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='allergen')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(allergens.value, (a) => {
            return (openBlock(), createElementBlock("div", {
              key: a.id,
              class: "it",
              onClick: $event => (confirm(a))
            }, [
              createElementVNode("div", _hoisted_19, [
                createElementVNode("div", _hoisted_20, toDisplayString(a.student_name), 1),
                createElementVNode("div", _hoisted_21, toDisplayString(a.allergen) + " · " + toDisplayString(a.special_need), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", a.teacher_confirm==='已确认'?'ok':'wt'])
              }, toDisplayString(a.teacher_confirm), 3)
            ], 8, _hoisted_18))
          }), 128)),
          (!allergens.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_22, "本班暂无申报"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='health')
      ? (openBlock(), createElementBlock("div", _hoisted_23, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(students.value, (s) => {
            return (openBlock(), createElementBlock("div", {
              key: s.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_24, [
                createElementVNode("div", _hoisted_25, toDisplayString(s.student_name), 1),
                createElementVNode("div", _hoisted_26, "身高 " + toDisplayString(s.height) + " · 体重 " + toDisplayString(s.weight) + " · BMI " + toDisplayString(s.bmi), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", s.focus_type==='正常'?'ok':'bad'])
              }, toDisplayString(s.focus_type), 3)
            ]))
          }), 128)),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[0] || (_cache[0] = $event => (open('学生营养监测','lc_student_health_sp',null)))
          }, "录入体检数据")
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_27, [
          createElementVNode("div", _hoisted_28, [
            createElementVNode("div", _hoisted_29, [
              _cache[6] || (_cache[6] = createElementVNode("div", { class: "t1" }, "过敏确认", -1)),
              createElementVNode("div", _hoisted_30, "已确认 " + toDisplayString(allergens.value.length - pending.value) + " / " + toDisplayString(allergens.value.length), 1)
            ])
          ]),
          createElementVNode("div", _hoisted_31, [
            createElementVNode("div", _hoisted_32, [
              _cache[7] || (_cache[7] = createElementVNode("div", { class: "t1" }, "体检录入", -1)),
              createElementVNode("div", _hoisted_33, "共 " + toDisplayString(students.value.length) + " 名学生", 1)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_34, [
          createElementVNode("div", _hoisted_35, [
            createElementVNode("div", _hoisted_36, [
              createTextVNode(toDisplayString(ft.value), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[1] || (_cache[1] = $event => (fr.value=false))
              }, "×")
            ]),
            (fu.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: fu.value,
                  class: "ifr",
                  frameborder: "0"
                }, null, 8, _hoisted_37))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c891b86b"]]);

export { Page, Page as default };
