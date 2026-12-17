const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, createStaticVNode, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_11 = {
  key: 1,
  class: "l"
};
const _hoisted_12 = ["onClick"];
const _hoisted_13 = { class: "mm" };
const _hoisted_14 = { class: "t1" };
const _hoisted_15 = { class: "t2" };
const _hoisted_16 = {
  key: 2,
  class: "l"
};
const _hoisted_17 = { class: "mm" };
const _hoisted_18 = { class: "t1" };
const _hoisted_19 = { class: "t2" };
const _hoisted_20 = { class: "g" };
const _hoisted_21 = {
  key: 3,
  class: "l"
};
const _hoisted_22 = { class: "it" };
const _hoisted_23 = { class: "mm" };
const _hoisted_24 = { class: "t2" };
const _hoisted_25 = { class: "it" };
const _hoisted_26 = { class: "mm" };
const _hoisted_27 = { class: "t2" };
const _hoisted_28 = {
  key: 4,
  class: "mk"
};
const _hoisted_29 = { class: "bx full" };
const _hoisted_30 = { class: "bh" };
const _hoisted_31 = ["src"];

// --- Browser Console & Prototype Safeguards ---

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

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
const today=new Date().toISOString().slice(0,10); const userName=ref('');
const tab=ref('before'); const ccps=ref([]); const samples=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const bad=computed(()=>ccps.value.filter(x=>x.check_result==='超限').length);
const tabs=[{k:'before',n:'班前'},{k:'ccp',n:'打卡'},{k:'sample',n:'留样'},{k:'record',n:'记录'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function load(){
  let uid='ALL',name='ALL';
  try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');uid=u.userId||'ALL';name=u.nickName||'ALL';}catch(e){}
  const [c,s]=await Promise.all([
    request({url:'/api/lc/data-service/api_jg_my_ccp',method:'post',data:{userId:uid}}),
    request({url:'/api/lc/data-service/api_jg_my_sample',method:'post',data:{sampleUser:name}})]);
  ccps.value=rowsOf(c); samples.value=rowsOf(s);}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[6] || (_cache[6] = createElementVNode("div", { class: "t" }, "我的岗位", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(ccps.value.length), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "打卡", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(samples.value.length), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "留样", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(bad.value), 1),
          _cache[5] || (_cache[5] = createElementVNode("span", null, "超限", -1))
        ])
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
    (tab.value==='before')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [...(_cache[7] || (_cache[7] = [
          createStaticVNode("<div class=\"it\" data-v-da63fd52><div class=\"mm\" data-v-da63fd52><div class=\"t1\" data-v-da63fd52>晨检与授权</div><div class=\"t2\" data-v-da63fd52>未通过晨检或未授权不得进入专间</div></div><span class=\"g ok\" data-v-da63fd52>已通过</span></div><div class=\"it\" data-v-da63fd52><div class=\"mm\" data-v-da63fd52><div class=\"t1\" data-v-da63fd52>设备与环境</div><div class=\"t2\" data-v-da63fd52>设备故障提示停用</div></div><span class=\"g\" data-v-da63fd52>正常</span></div>", 2)
        ]))]))
      : createCommentVNode("", true),
    (tab.value==='ccp')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(ccps.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: normalizeClass(["it", {bad:r.check_result==='超限'}]),
              onClick: $event => (open('关键控制点打卡','lc_ccp_jg',r.id))
            }, [
              createElementVNode("div", _hoisted_13, [
                createElementVNode("div", _hoisted_14, toDisplayString(r.process_stage) + " · " + toDisplayString(r.control_item), 1),
                createElementVNode("div", _hoisted_15, toDisplayString(r.actual_value), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.check_result==='合格'?'ok':'bad'])
              }, toDisplayString(r.check_result), 3)
            ], 10, _hoisted_12))
          }), 128)),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[0] || (_cache[0] = $event => (open('关键控制点打卡','lc_ccp_jg',null)))
          }, "去打卡")
        ]))
      : createCommentVNode("", true),
    (tab.value==='sample')
      ? (openBlock(), createElementBlock("div", _hoisted_16, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(samples.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_17, [
                createElementVNode("div", _hoisted_18, toDisplayString(r.dish_name) + " · " + toDisplayString(r.sample_weight) + "g", 1),
                createElementVNode("div", _hoisted_19, toDisplayString(r.sample_date), 1)
              ]),
              createElementVNode("span", _hoisted_20, toDisplayString(r.sample_status), 1)
            ]))
          }), 128)),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[1] || (_cache[1] = $event => (open('留样记录','lc_sample_jg',null)))
          }, "登记留样")
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_21, [
          createElementVNode("div", _hoisted_22, [
            createElementVNode("div", _hoisted_23, [
              _cache[8] || (_cache[8] = createElementVNode("div", { class: "t1" }, "打卡记录", -1)),
              createElementVNode("div", _hoisted_24, "共 " + toDisplayString(ccps.value.length) + " 条", 1)
            ])
          ]),
          createElementVNode("div", _hoisted_25, [
            createElementVNode("div", _hoisted_26, [
              _cache[9] || (_cache[9] = createElementVNode("div", { class: "t1" }, "留样记录", -1)),
              createElementVNode("div", _hoisted_27, "共 " + toDisplayString(samples.value.length) + " 条", 1)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_28, [
          createElementVNode("div", _hoisted_29, [
            createElementVNode("div", _hoisted_30, [
              createTextVNode(toDisplayString(ft.value), 1),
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
                }, null, 8, _hoisted_31))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-da63fd52"]]);

export { Page, Page as default };
