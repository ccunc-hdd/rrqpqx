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
const _hoisted_11 = { class: "rw" };
const _hoisted_12 = {
  key: 1,
  class: "pn"
};
const _hoisted_13 = ["onClick"];
const _hoisted_14 = {
  key: 0,
  class: "ep"
};
const _hoisted_15 = {
  key: 2,
  class: "pn"
};
const _hoisted_16 = {
  key: 0,
  class: "ep"
};
const _hoisted_17 = {
  key: 3,
  class: "pn"
};
const _hoisted_18 = { class: "rw" };
const _hoisted_19 = { class: "rw" };
const _hoisted_20 = {
  key: 4,
  class: "mk"
};
const _hoisted_21 = { class: "md" };
const _hoisted_22 = { class: "mh" };
const _hoisted_23 = ["src"];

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
const tab=ref('before'); const ccps=ref([]); const samples=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const badCnt=computed(()=>ccps.value.filter(x=>x.check_result==='超限').length);
const doneCnt=computed(()=>samples.value.filter(x=>x.sample_status==='已销毁').length);
const todayTodo=computed(()=>ccps.value.filter(x=>x.check_date===today).length>0?0:1);
const tabs=[{k:'before',n:'班前准备'},{k:'ccp',n:'岗位打卡'},{k:'sample',n:'留样'},{k:'record',n:'我的记录'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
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
      createElementVNode("div", null, [
        _cache[4] || (_cache[4] = createElementVNode("div", { class: "t" }, "我的岗位", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 本岗位打卡与记录", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('关键控制点打卡','lc_ccp_jg',null)))
      }, "去打卡")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(ccps.value.length), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "我的打卡", -1)),
        createElementVNode("i", null, "超限 " + toDisplayString(badCnt.value), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(samples.value.length), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "我的留样", -1)),
        createElementVNode("i", null, "已销毁 " + toDisplayString(doneCnt.value), 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(todayTodo.value), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "今日待办", -1)),
        _cache[8] || (_cache[8] = createElementVNode("i", null, "未完成环节", -1))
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
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          createElementVNode("div", _hoisted_11, [
            _cache[9] || (_cache[9] = createElementVNode("div", null, [
              createElementVNode("b", null, "晨检与授权"),
              createElementVNode("span", null, "未通过晨检或未授权不得进入专间")
            ], -1)),
            createElementVNode("span", {
              class: normalizeClass(["tg", todayTodo.value===0?'ok':'wt'])
            }, toDisplayString(todayTodo.value===0?'已完成':'待完成'), 3)
          ]),
          _cache[10] || (_cache[10] = createElementVNode("div", { class: "rw" }, [
            createElementVNode("div", null, [
              createElementVNode("b", null, "设备与环境"),
              createElementVNode("span", null, "设备故障在加工环节提示停用")
            ]),
            createElementVNode("span", { class: "tg" }, "正常")
          ], -1))
        ]))
      : createCommentVNode("", true),
    (tab.value==='ccp')
      ? (openBlock(), createElementBlock("div", _hoisted_12, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(ccps.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw",
              onClick: $event => (openPage('关键控制点打卡','lc_ccp_jg',r.id))
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.process_stage) + " · " + toDisplayString(r.control_item), 1),
                createElementVNode("span", null, toDisplayString(r.check_date) + " · 实测 " + toDisplayString(r.actual_value), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.check_result==='合格'?'ok':'bad'])
              }, toDisplayString(r.check_result), 3)
            ], 8, _hoisted_13))
          }), 128)),
          (!ccps.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_14, "今日暂无打卡"))
            : createCommentVNode("", true),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[1] || (_cache[1] = $event => (openPage('关键控制点打卡','lc_ccp_jg',null)))
          }, "补打卡")
        ]))
      : createCommentVNode("", true),
    (tab.value==='sample')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(samples.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw"
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.dish_name) + " · " + toDisplayString(r.sample_weight) + "g", 1),
                createElementVNode("span", null, toDisplayString(r.sample_date), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.sample_status==='已销毁'?'ok':'wt'])
              }, toDisplayString(r.sample_status), 3)
            ]))
          }), 128)),
          (!samples.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_16, "暂无留样"))
            : createCommentVNode("", true),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[2] || (_cache[2] = $event => (openPage('留样记录','lc_sample_jg',null)))
          }, "登记留样")
        ]))
      : createCommentVNode("", true),
    (tab.value==='record')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          createElementVNode("div", _hoisted_18, [
            createElementVNode("div", null, [
              _cache[11] || (_cache[11] = createElementVNode("b", null, "打卡记录", -1)),
              createElementVNode("span", null, "本人共 " + toDisplayString(ccps.value.length) + " 条，超限 " + toDisplayString(badCnt.value) + " 条", 1)
            ]),
            _cache[12] || (_cache[12] = createElementVNode("span", { class: "tg" }, "SELF", -1))
          ]),
          createElementVNode("div", _hoisted_19, [
            createElementVNode("div", null, [
              _cache[13] || (_cache[13] = createElementVNode("b", null, "留样记录", -1)),
              createElementVNode("span", null, "本人共 " + toDisplayString(samples.value.length) + " 条", 1)
            ]),
            _cache[14] || (_cache[14] = createElementVNode("span", { class: "tg" }, "SELF", -1))
          ])
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_20, [
          createElementVNode("div", _hoisted_21, [
            createElementVNode("div", _hoisted_22, [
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
                }, null, 8, _hoisted_23))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-14574c33"]]);

export { Page, Page as default };
