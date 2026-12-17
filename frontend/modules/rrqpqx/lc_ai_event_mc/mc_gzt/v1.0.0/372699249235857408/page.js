const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "pg" };
const _hoisted_2 = { class: "hd" };
const _hoisted_3 = { class: "s" };
const _hoisted_4 = { class: "ks" };
const _hoisted_5 = { class: "k" };
const _hoisted_6 = { class: "k o" };
const _hoisted_7 = { class: "k r" };
const _hoisted_8 = { class: "k c" };
const _hoisted_9 = { class: "tabs" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = {
  key: 0,
  class: "pn"
};
const _hoisted_12 = { class: "tbl" };
const _hoisted_13 = {
  key: 1,
  class: "pn"
};
const _hoisted_14 = { class: "tbl" };
const _hoisted_15 = {
  key: 2,
  class: "pn"
};
const _hoisted_16 = { class: "tbl" };
const _hoisted_17 = {
  key: 3,
  class: "pn"
};
const _hoisted_18 = { class: "tbl" };
const _hoisted_19 = {
  key: 4,
  class: "mk"
};
const _hoisted_20 = { class: "md" };
const _hoisted_21 = { class: "mh" };
const _hoisted_22 = ["src"];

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
const tab=ref('event'); const events=ref([]); const orders=ref([]); const devices=ref([]); const sensors=ref([]);
const k=reactive({device_total:0,online_rate:0,event_today:0,order_pending:0,overdue_cnt:0,iot_alarm:0});
const tabs=[{k:'event',n:'AI告警'},{k:'order',n:'工单'},{k:'device',n:'设备'},{k:'iot',n:'物联'}];
const fr=ref(false); const fu=ref(''); const ft=ref('');
function rowsOf(r){const d=(r&&r.data)||r||{};return d.rows||d.records||(Array.isArray(d)?d:[])}
async function load(){const [o,e,od,dv,io]=await Promise.all([
 request({url:'/api/lc/data-service/api_mc_overview',method:'post',data:{}}),
 request({url:'/api/lc/data-service/api_mc_event_page',method:'post',data:{eventStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_mc_order_page',method:'post',data:{orderStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_mc_device_page',method:'post',data:{onlineStatus:'ALL',pageNum:1,pageSize:100}}),
 request({url:'/api/lc/data-service/api_mc_iot_alert',method:'post',data:{}})]);
 const dd=rowsOf(o)[0]||{};Object.keys(k).forEach(x=>{if(dd[x]!==undefined)k[x]=Number(dd[x]);});
 events.value=rowsOf(e);orders.value=rowsOf(od);devices.value=rowsOf(dv);sensors.value=rowsOf(io);}
function openPage(t,table,id){ft.value=t;fu.value='/dynamic/'+table+'/list'+('');fr.value=true;}
onMounted(async()=>{try{const u=JSON.parse(localStorage.getItem('userInfo')||'{}');userName.value=u.nickName||'';}catch(e){}await load();});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[2] || (_cache[2] = createElementVNode("div", { class: "t" }, "明厨亮灶总览", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)) + " · 告警限时处置，超时自动升级", 1)
      ]),
      createElementVNode("button", {
        class: "b p",
        onClick: _cache[0] || (_cache[0] = $event => (openPage('告警工单','lc_alarm_order_mc')))
      }, "新建工单")
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(k.device_total), 1),
        _cache[3] || (_cache[3] = createElementVNode("span", null, "视频设备", -1)),
        createElementVNode("i", null, "在线率 " + toDisplayString(k.online_rate) + "%", 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(k.event_today), 1),
        _cache[4] || (_cache[4] = createElementVNode("span", null, "AI 告警事件", -1)),
        _cache[5] || (_cache[5] = createElementVNode("i", null, "含已闭环", -1))
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("b", null, toDisplayString(k.overdue_cnt), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "超时升级", -1)),
        createElementVNode("i", null, "待处置 " + toDisplayString(k.order_pending), 1)
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("b", null, toDisplayString(k.iot_alarm), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", null, "物联超限", -1)),
        _cache[8] || (_cache[8] = createElementVNode("i", null, "含离线", -1))
      ])
    ]),
    createElementVNode("div", _hoisted_9, [
      (openBlock(), createElementBlock(Fragment, null, renderList(tabs, (x) => {
        return createElementVNode("div", {
          key: x.k,
          class: normalizeClass(["tt", {on:tab.value===x.k}]),
          onClick: $event => (tab.value=x.k)
        }, toDisplayString(x.n), 11, _hoisted_10)
      }), 64))
    ]),
    (tab.value==='event')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          _cache[10] || (_cache[10] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "AI 告警事件"),
            createElementVNode("span", { class: "hint" }, "同类重复自动提高级别")
          ], -1)),
          createElementVNode("table", _hoisted_12, [
            _cache[9] || (_cache[9] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "时间"),
                createElementVNode("th", null, "食堂"),
                createElementVNode("th", null, "违规类型"),
                createElementVNode("th", null, "严重程度"),
                createElementVNode("th", null, "设备"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(events.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:r.severity==='严重'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.event_time), 1),
                  createElementVNode("td", null, toDisplayString(r.canteen_name), 1),
                  createElementVNode("td", null, toDisplayString(r.violation_type), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.severity==='严重'?'bad':(r.severity==='较重'?'wt':'')])
                    }, toDisplayString(r.severity), 3)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.device_no), 1),
                  createElementVNode("td", null, toDisplayString(r.event_status), 1)
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='order')
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          _cache[12] || (_cache[12] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "告警工单"),
            createElementVNode("span", { class: "hint" }, "销号需复核通过")
          ], -1)),
          createElementVNode("table", _hoisted_14, [
            _cache[11] || (_cache[11] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "工单号"),
                createElementVNode("th", null, "来源"),
                createElementVNode("th", null, "责任人"),
                createElementVNode("th", null, "时限(h)"),
                createElementVNode("th", null, "复核"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:r.order_status==='已升级'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.order_no), 1),
                  createElementVNode("td", null, toDisplayString(r.alarm_source), 1),
                  createElementVNode("td", null, toDisplayString(r.owner), 1),
                  createElementVNode("td", null, toDisplayString(r.limit_hours), 1),
                  createElementVNode("td", null, toDisplayString(r.review_result), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.order_status==='已销号'?'ok':'wt'])
                    }, toDisplayString(r.order_status), 3)
                  ])
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='device')
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          _cache[14] || (_cache[14] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "视频设备"),
            createElementVNode("span", { class: "hint" }, "离线 5 分钟自动派单")
          ], -1)),
          createElementVNode("table", _hoisted_16, [
            _cache[13] || (_cache[13] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "设备编号"),
                createElementVNode("th", null, "食堂"),
                createElementVNode("th", null, "覆盖区域"),
                createElementVNode("th", null, "协议"),
                createElementVNode("th", null, "状态"),
                createElementVNode("th", null, "责任人")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(devices.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.id,
                  class: normalizeClass({bad:r.online_status!=='在线'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.device_no), 1),
                  createElementVNode("td", null, toDisplayString(r.canteen_name), 1),
                  createElementVNode("td", null, toDisplayString(r.cover_area), 1),
                  createElementVNode("td", null, toDisplayString(r.protocol), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.online_status==='在线'?'ok':'bad'])
                    }, toDisplayString(r.online_status), 3)
                  ]),
                  createElementVNode("td", null, toDisplayString(r.owner), 1)
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (tab.value==='iot')
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          _cache[16] || (_cache[16] = createElementVNode("div", { class: "ph" }, [
            createElementVNode("span", null, "物联超限"),
            createElementVNode("span", { class: "hint" }, "超限或离线均告警")
          ], -1)),
          createElementVNode("table", _hoisted_18, [
            _cache[15] || (_cache[15] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "传感器"),
                createElementVNode("th", null, "类型"),
                createElementVNode("th", null, "位置"),
                createElementVNode("th", null, "当前值"),
                createElementVNode("th", null, "阈值上限"),
                createElementVNode("th", null, "状态")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(sensors.value, (r) => {
                return (openBlock(), createElementBlock("tr", {
                  key: r.sensor_no,
                  class: normalizeClass({bad:r.sensor_status==='超限'})
                }, [
                  createElementVNode("td", null, toDisplayString(r.sensor_no), 1),
                  createElementVNode("td", null, toDisplayString(r.sensor_type), 1),
                  createElementVNode("td", null, toDisplayString(r.location), 1),
                  createElementVNode("td", null, toDisplayString(r.current_value), 1),
                  createElementVNode("td", null, toDisplayString(r.threshold_max), 1),
                  createElementVNode("td", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["tg", r.sensor_status==='正常'?'ok':'bad'])
                    }, toDisplayString(r.sensor_status), 3)
                  ])
                ], 2))
              }), 128))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (fr.value)
      ? (openBlock(), createElementBlock("div", _hoisted_19, [
          createElementVNode("div", _hoisted_20, [
            createElementVNode("div", _hoisted_21, [
              createElementVNode("span", null, toDisplayString(ft.value), 1),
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
                }, null, 8, _hoisted_22))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-295cf6ff"]]);

export { Page, Page as default };
