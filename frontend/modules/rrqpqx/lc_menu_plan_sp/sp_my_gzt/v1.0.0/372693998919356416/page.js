const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, createTextVNode, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "mp2" };
const _hoisted_2 = { class: "hd" };
const _hoisted_3 = { class: "s" };
const _hoisted_4 = { class: "ks" };
const _hoisted_5 = { class: "k" };
const _hoisted_6 = { class: "k o" };
const _hoisted_7 = { class: "k c" };
const _hoisted_8 = { class: "tb2" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "pn"
};
const _hoisted_11 = ["onClick"];
const _hoisted_12 = { class: "ct" };
const _hoisted_13 = { class: "tg ok" };
const _hoisted_14 = { class: "cl" };
const _hoisted_15 = { class: "cl2" };
const _hoisted_16 = {
  key: 0,
  class: "ep"
};
const _hoisted_17 = {
  key: 1,
  class: "pn"
};
const _hoisted_18 = ["onClick"];
const _hoisted_19 = {
  key: 0,
  class: "ep"
};
const _hoisted_20 = {
  key: 2,
  class: "pn"
};
const _hoisted_21 = { class: "tbl" };
const _hoisted_22 = {
  key: 3,
  class: "pn"
};
const _hoisted_23 = { class: "rw" };
const _hoisted_24 = { class: "rw" };
const _hoisted_25 = {
  key: 4,
  class: "mk"
};
const _hoisted_26 = { class: "md" };
const _hoisted_27 = { class: "mh" };
const _hoisted_28 = ["src"];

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
const cls=ref(''); const tab=ref('menu');
const menus=ref([]); const allergens=ref([]); const students=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const pending=computed(()=>allergens.value.filter(a=>a.teacher_confirm!=='已确认').length);
const tabs=computed(()=>[{k:'menu',n:'本周食谱',c:menus.value.length},{k:'allergen',n:'过敏与特殊餐',c:pending.value},{k:'health',n:'营养监测',c:students.value.length},{k:'record',n:'我的记录',c:2}]);
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function confirm(a){try{await ElMessageBox.confirm('确认 '+a.student_name+' 的过敏申报（'+a.allergen+'）？','班主任确认',{type:'info'});const r=await request({url:'/lowCode/data/lc_allergen_sp/'+a.id,method:'put',data:{teacher_confirm:'已确认'}});if(r.code!==200)throw new Error(r.msg||'操作失败');ElMessage.success('已确认');await loadAll();}catch(e){if(e!=='cancel')ElMessage.error(e.message||'操作失败');}}
async function loadAll(){
  const [m,a,s]=await Promise.all([
    request({url:'/api/lc/data-service/api_sp_my_menu',method:'post',data:{className:cls.value||'ALL'}}),
    request({url:'/api/lc/data-service/api_sp_my_allergen',method:'post',data:{className:cls.value||'ALL'}}),
    request({url:'/lowCode/data/lc_student_health_sp/list',method:'get',params:{pageNum:1,pageSize:100}})]);
  menus.value=rowsOf(m); allergens.value=rowsOf(a); students.value=((s.rows||s.data)||[]).slice(0,100);
}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';cls.value=u.deptName||'';}catch(e){}await loadAll();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[3] || (_cache[3] = createElementVNode("div", { class: "t" }, "我的班级食谱", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(cls.value) + " · " + toDisplayString(unref(today)), 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('过敏原与特殊餐','lc_allergen_sp',null)))
      }, "确认过敏申报")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(menus.value.length), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "本周食谱", -1))
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(pending.value), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "待确认过敏", -1))
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(students.value.length), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "本班监测", -1))
      ])
    ]),
    createElementVNode("div", _hoisted_8, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(tabs.value, (x) => {
        return (openBlock(), createElementBlock("div", {
          key: x.k,
          class: normalizeClass(["tt", {on:tab.value===x.k}]),
          onClick: $event => (tab.value=x.k)
        }, [
          createTextVNode(toDisplayString(x.n), 1),
          createElementVNode("i", null, toDisplayString(x.c), 1)
        ], 10, _hoisted_9))
      }), 128))
    ]),
    (tab.value==='menu')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(menus.value, (m) => {
            return (openBlock(), createElementBlock("div", {
              key: m.id,
              class: "cd",
              onClick: $event => (openPage('带量食谱','lc_menu_plan_sp',m.id))
            }, [
              createElementVNode("div", _hoisted_12, [
                createElementVNode("b", null, toDisplayString(m.menu_name), 1),
                createElementVNode("span", _hoisted_13, toDisplayString(m.menu_status), 1)
              ]),
              createElementVNode("div", _hoisted_14, toDisplayString(m.serve_date) + " · " + toDisplayString(m.meal_time), 1),
              createElementVNode("div", _hoisted_15, toDisplayString(m.dish_summary), 1)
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
              class: "rw",
              onClick: $event => (confirm(a))
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(a.student_name), 1),
                createElementVNode("span", null, toDisplayString(a.class_name) + " · " + toDisplayString(a.allergen) + " · " + toDisplayString(a.special_need), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", a.teacher_confirm==='已确认'?'ok':'wt'])
              }, toDisplayString(a.teacher_confirm), 3)
            ], 8, _hoisted_18))
          }), 128)),
          (!allergens.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_19, "本班暂无申报"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (tab.value==='health')
      ? (openBlock(), createElementBlock("div", _hoisted_20, [
          createElementVNode("table", _hoisted_21, [
            _cache[7] || (_cache[7] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "学生"),
                createElementVNode("th", null, "身高"),
                createElementVNode("th", null, "体重"),
                createElementVNode("th", null, "BMI"),
                createElementVNode("th", null, "关注")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(students.value, (s) => {
                return (openBlock(), createElementBlock("tr", {
                  key: s.id
                }, [
                  createElementVNode("td", null, toDisplayString(s.student_name), 1),
                  createElementVNode("td", null, toDisplayString(s.height), 1),
                  createElementVNode("td", null, toDisplayString(s.weight), 1),
                  createElementVNode("td", null, toDisplayString(s.bmi), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", s.focus_type==='正常'?'ok':'bad'])
                    }, toDisplayString(s.focus_type), 3)
                  ])
                ]))
              }), 128))
            ])
          ]),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[1] || (_cache[1] = $event => (openPage('学生营养监测','lc_student_health_sp',null)))
          }, "录入体检数据")
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_22, [
          createElementVNode("div", _hoisted_23, [
            createElementVNode("div", null, [
              _cache[8] || (_cache[8] = createElementVNode("b", null, "过敏确认记录", -1)),
              createElementVNode("span", null, "本班共 " + toDisplayString(allergens.value.length) + " 条，已确认 " + toDisplayString(allergens.value.length-pending.value) + " 条", 1)
            ]),
            _cache[9] || (_cache[9] = createElementVNode("span", { class: "tg" }, "SELF", -1))
          ]),
          createElementVNode("div", _hoisted_24, [
            createElementVNode("div", null, [
              _cache[10] || (_cache[10] = createElementVNode("b", null, "体检录入记录", -1)),
              createElementVNode("span", null, "本班共 " + toDisplayString(students.value.length) + " 名学生", 1)
            ]),
            _cache[11] || (_cache[11] = createElementVNode("span", { class: "tg" }, "SELF", -1))
          ])
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_25, [
          createElementVNode("div", _hoisted_26, [
            createElementVNode("div", _hoisted_27, [
              createElementVNode("span", null, toDisplayString(ft.value), 1),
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
                }, null, 8, _hoisted_28))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-bcb84e2c"]]);

export { Page, Page as default };
