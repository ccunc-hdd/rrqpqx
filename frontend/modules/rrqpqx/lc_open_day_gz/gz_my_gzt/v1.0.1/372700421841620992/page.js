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
const _hoisted_11 = ["onClick"];
const _hoisted_12 = {
  key: 0,
  class: "ep"
};
const _hoisted_13 = {
  key: 1,
  class: "pn"
};
const _hoisted_14 = {
  key: 0,
  class: "ep"
};
const _hoisted_15 = {
  key: 2,
  class: "pn"
};
const _hoisted_16 = { class: "rw" };
const _hoisted_17 = { class: "rw" };
const _hoisted_18 = {
  key: 3,
  class: "pn"
};
const _hoisted_19 = { class: "tg" };
const _hoisted_20 = {
  key: 0,
  class: "ep"
};
const _hoisted_21 = {
  key: 4,
  class: "mk"
};
const _hoisted_22 = { class: "md" };
const _hoisted_23 = { class: "mh" };
const _hoisted_24 = ["src"];

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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
const tab=ref('open'); const opens=ref([]); const complaints=ref([]); const survey=ref(null); const notices=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const openCnt=computed(()=>opens.value.filter(x=>x.session_status==='报名中').length);
const pending=computed(()=>complaints.value.filter(x=>x.handle_status!=='已归档').length);
const tabs=[{k:'open',n:'报名参与'},{k:'complaint',n:'我的投诉'},{k:'survey',n:'满意度'},{k:'public',n:'公示查阅'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
function newComplaint(){openPage('投诉举报','lc_complaint_gz',null);ElMessage.info('请填写投诉信息，匿名件请勾选匿名');}
async function load(){
  let uid='ALL';
  try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';uid=u.userId||'ALL';}catch(e){}
  const [o,c,s,p]=await Promise.all([
    request({url:'/api/lc/data-service/api_gz_my_open',method:'post',data:{userId:uid}}),
    request({url:'/api/lc/data-service/api_gz_my_complaint',method:'post',data:{userId:uid}}),
    request({url:'/api/lc/data-service/api_gz_survey_page',method:'post',data:{surveyStatus:'ALL',pageNum:1,pageSize:3}}),
    request({url:'/api/lc/data-service/api_gz_public_notice',method:'post',data:{pageNum:1,pageSize:30}})]);
  opens.value=rowsOf(o);complaints.value=rowsOf(c);notices.value=rowsOf(p);
  survey.value=rowsOf(s)[0]||null;
}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[5] || (_cache[5] = createElementVNode("div", { class: "t" }, "我的参与", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 家长共治入口", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('开放日','lc_open_day_gz',null)))
      }, "报名开放日")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(opens.value.length), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "开放日场次", -1)),
        createElementVNode("i", null, "可报名 " + toDisplayString(openCnt.value), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(complaints.value.length), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "我的投诉", -1)),
        createElementVNode("i", null, "办理中 " + toDisplayString(pending.value), 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(survey.value?.total_score || '—'), 1),
        _cache[8] || (_cache[8] = createElementVNode("span", null, "满意度公示", -1)),
        _cache[9] || (_cache[9] = createElementVNode("i", null, "最近学期", -1))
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
    (tab.value==='open')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(opens.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw",
              onClick: $event => (openPage('开放日','lc_open_day_gz',r.id))
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.session_name), 1),
                createElementVNode("span", null, toDisplayString(r.open_date) + " · " + toDisplayString(r.signup_cnt) + "/" + toDisplayString(r.quota) + " 人 · " + toDisplayString(r.reg_condition || r.condition), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.session_status==='报名中'?'ok':'wt'])
              }, toDisplayString(r.session_status), 3)
            ], 8, _hoisted_11))
          }), 128)),
          (!opens.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_12, "暂无场次"))
            : createCommentVNode("", true),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[1] || (_cache[1] = $event => (openPage('开放日','lc_open_day_gz',null)))
          }, "去报名")
        ]))
      : createCommentVNode("", true),
    (tab.value==='complaint')
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(complaints.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "rw"
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.complaint_no) + " · " + toDisplayString(r.target), 1),
                createElementVNode("span", null, toDisplayString(r.description), 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["tg", r.handle_status==='已归档'?'ok':'wt'])
              }, toDisplayString(r.handle_status), 3)
            ]))
          }), 128)),
          (!complaints.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_14, "暂无投诉"))
            : createCommentVNode("", true),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[2] || (_cache[2] = $event => (newComplaint()))
          }, "提交投诉")
        ]))
      : createCommentVNode("", true),
    (tab.value==='survey')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          createElementVNode("div", _hoisted_16, [
            createElementVNode("div", null, [
              createElementVNode("b", null, toDisplayString(survey.value?.term || '本学期') + " 满意度", 1),
              createElementVNode("span", null, "综合 " + toDisplayString(survey.value?.total_score || '—') + " 分 · 卫生 " + toDisplayString(survey.value?.hygiene_score || '—'), 1)
            ]),
            _cache[10] || (_cache[10] = createElementVNode("span", { class: "tg ok" }, "已统计", -1))
          ]),
          createElementVNode("div", _hoisted_17, [
            createElementVNode("div", null, [
              _cache[11] || (_cache[11] = createElementVNode("b", null, "整改承诺", -1)),
              createElementVNode("span", null, toDisplayString(survey.value?.promise || '待公布'), 1)
            ]),
            _cache[12] || (_cache[12] = createElementVNode("span", { class: "tg" }, "公开", -1))
          ]),
          createElementVNode("button", {
            class: "b",
            onClick: _cache[3] || (_cache[3] = $event => (openPage('满意度调查','lc_survey_gz',null)))
          }, "填写问卷")
        ]))
      : createCommentVNode("", true),
    (tab.value==='public')
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(notices.value, (r, i) => {
            return (openBlock(), createElementBlock("div", {
              key: i,
              class: "rw"
            }, [
              createElementVNode("div", null, [
                createElementVNode("b", null, toDisplayString(r.item_name), 1),
                createElementVNode("span", null, toDisplayString(r.detail), 1)
              ]),
              createElementVNode("span", _hoisted_19, toDisplayString(r.notice_type), 1)
            ]))
          }), 128)),
          (!notices.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_20, "暂无公示"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_21, [
          createElementVNode("div", _hoisted_22, [
            createElementVNode("div", _hoisted_23, [
              createElementVNode("span", null, toDisplayString(ft.value), 1),
              createElementVNode("button", {
                class: "x",
                onClick: _cache[4] || (_cache[4] = $event => (fr.value=false))
              }, "×")
            ]),
            (fu.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: fu.value,
                  class: "ifr",
                  frameborder: "0"
                }, null, 8, _hoisted_24))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-895ecd55"]]);

export { Page, Page as default };
