const { ref, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_15 = {
  key: 1,
  class: "l"
};
const _hoisted_16 = { class: "mm" };
const _hoisted_17 = { class: "t1" };
const _hoisted_18 = { class: "t2" };
const _hoisted_19 = { class: "g" };
const _hoisted_20 = {
  key: 2,
  class: "l"
};
const _hoisted_21 = { class: "it" };
const _hoisted_22 = { class: "mm" };
const _hoisted_23 = { class: "t1" };
const _hoisted_24 = { class: "t2" };
const _hoisted_25 = { class: "it" };
const _hoisted_26 = { class: "mm" };
const _hoisted_27 = { class: "t2" };
const _hoisted_28 = {
  key: 3,
  class: "l"
};
const _hoisted_29 = { class: "mm" };
const _hoisted_30 = { class: "t1" };
const _hoisted_31 = { class: "t2" };
const _hoisted_32 = { class: "g" };
const _hoisted_33 = {
  key: 4,
  class: "mk"
};
const _hoisted_34 = { class: "bx full" };
const _hoisted_35 = { class: "bh" };
const _hoisted_36 = ["src"];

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
const userName=ref(''); const tab=ref('open');
const opens=ref([]); const complaints=ref([]); const survey=ref(null); const notices=ref([]);
const fr=ref(false); const fu=ref(''); const ft=ref('');
const tabs=[{k:'open',n:'报名'},{k:'complaint',n:'投诉'},{k:'survey',n:'满意度'},{k:'public',n:'公示'}];
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
function open(t,table,id){ft.value=t;fu.value='/mobile/dynamic/'+table+'/list'+(id?'?id='+id:'');fr.value=true;}
async function load(){
  let uid='ALL';
  try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';uid=u.userId||'ALL';}catch(e){}
  const [o,c,s,p]=await Promise.all([
    request({url:'/api/lc/data-service/api_gz_my_open',method:'post',data:{userId:uid}}),
    request({url:'/api/lc/data-service/api_gz_my_complaint',method:'post',data:{userId:uid}}),
    request({url:'/api/lc/data-service/api_gz_survey_page',method:'post',data:{surveyStatus:'ALL',pageNum:1,pageSize:3}}),
    request({url:'/api/lc/data-service/api_gz_public_notice',method:'post',data:{pageNum:1,pageSize:30}})]);
  opens.value=rowsOf(o);complaints.value=rowsOf(c);notices.value=rowsOf(p);survey.value=rowsOf(s)[0]||null;}
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[6] || (_cache[6] = createElementVNode("div", { class: "t" }, "我的参与", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · 家长共治入口", 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(opens.value.length), 1),
          _cache[3] || (_cache[3] = createElementVNode("span", null, "开放日", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(complaints.value.length), 1),
          _cache[4] || (_cache[4] = createElementVNode("span", null, "我的投诉", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(survey.value?.total_score || '—'), 1),
          _cache[5] || (_cache[5] = createElementVNode("span", null, "满意度", -1))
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
    (tab.value==='open')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(opens.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it",
              onClick: $event => (open('开放日','lc_open_day_gz',r.id))
            }, [
              createElementVNode("div", _hoisted_12, [
                createElementVNode("div", _hoisted_13, toDisplayString(r.session_name), 1),
                createElementVNode("div", _hoisted_14, toDisplayString(r.open_date) + " · " + toDisplayString(r.signup_cnt) + "/" + toDisplayString(r.quota) + " 人", 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["g", r.session_status==='报名中'?'ok':'wt'])
              }, toDisplayString(r.session_status), 3)
            ], 8, _hoisted_11))
          }), 128)),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[0] || (_cache[0] = $event => (open('开放日','lc_open_day_gz',null)))
          }, "报名开放日")
        ]))
      : createCommentVNode("", true),
    (tab.value==='complaint')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(complaints.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_16, [
                createElementVNode("div", _hoisted_17, toDisplayString(r.complaint_no), 1),
                createElementVNode("div", _hoisted_18, toDisplayString(r.target) + " · " + toDisplayString(r.description), 1)
              ]),
              createElementVNode("span", _hoisted_19, toDisplayString(r.handle_status), 1)
            ]))
          }), 128)),
          createElementVNode("button", {
            class: "fb2",
            onClick: _cache[1] || (_cache[1] = $event => (open('投诉举报','lc_complaint_gz',null)))
          }, "提交投诉")
        ]))
      : createCommentVNode("", true),
    (tab.value==='survey')
      ? (openBlock(), createElementBlock("div", _hoisted_20, [
          createElementVNode("div", _hoisted_21, [
            createElementVNode("div", _hoisted_22, [
              createElementVNode("div", _hoisted_23, toDisplayString(survey.value?.term || '本学期'), 1),
              createElementVNode("div", _hoisted_24, "综合 " + toDisplayString(survey.value?.total_score || '—') + " · 卫生 " + toDisplayString(survey.value?.hygiene_score || '—'), 1)
            ]),
            _cache[7] || (_cache[7] = createElementVNode("span", { class: "g ok" }, "已统计", -1))
          ]),
          createElementVNode("div", _hoisted_25, [
            createElementVNode("div", _hoisted_26, [
              _cache[8] || (_cache[8] = createElementVNode("div", { class: "t1" }, "整改承诺", -1)),
              createElementVNode("div", _hoisted_27, toDisplayString(survey.value?.promise || '待公布'), 1)
            ]),
            _cache[9] || (_cache[9] = createElementVNode("span", { class: "g" }, "公开", -1))
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='public')
      ? (openBlock(), createElementBlock("div", _hoisted_28, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(notices.value, (r, i) => {
            return (openBlock(), createElementBlock("div", {
              key: i,
              class: "it"
            }, [
              createElementVNode("div", _hoisted_29, [
                createElementVNode("div", _hoisted_30, toDisplayString(r.item_name), 1),
                createElementVNode("div", _hoisted_31, toDisplayString(r.detail), 1)
              ]),
              createElementVNode("span", _hoisted_32, toDisplayString(r.notice_type), 1)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_33, [
          createElementVNode("div", _hoisted_34, [
            createElementVNode("div", _hoisted_35, [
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
                }, null, 8, _hoisted_36))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-77b6b3cf"]]);

export { Page, Page as default };
