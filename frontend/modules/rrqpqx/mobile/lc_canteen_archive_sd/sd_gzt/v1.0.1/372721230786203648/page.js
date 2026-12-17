const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, withDirectives, withKeys, vModelText, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-page" };
const _hoisted_2 = { class: "m-hero" };
const _hoisted_3 = { class: "m-hero-sub" };
const _hoisted_4 = { class: "m-kpis" };
const _hoisted_5 = { class: "m-kpi" };
const _hoisted_6 = { class: "m-kpi" };
const _hoisted_7 = { class: "m-kpi warn" };
const _hoisted_8 = { class: "m-kpi bad" };
const _hoisted_9 = { class: "m-tabs" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = {
  key: 0,
  class: "m-list"
};
const _hoisted_12 = { class: "m-search" };
const _hoisted_13 = ["onClick"];
const _hoisted_14 = { class: "m-item-main" };
const _hoisted_15 = { class: "m-item-title" };
const _hoisted_16 = { class: "m-item-sub" };
const _hoisted_17 = { class: "m-item-sub" };
const _hoisted_18 = {
  key: 0,
  class: "m-empty"
};
const _hoisted_19 = {
  key: 1,
  class: "m-list"
};
const _hoisted_20 = { class: "m-seg" };
const _hoisted_21 = ["onClick"];
const _hoisted_22 = { class: "m-item-main" };
const _hoisted_23 = { class: "m-item-title" };
const _hoisted_24 = { class: "m-item-sub" };
const _hoisted_25 = { class: "m-days" };
const _hoisted_26 = {
  key: 0,
  class: "m-empty"
};
const _hoisted_27 = {
  key: 2,
  class: "m-list"
};
const _hoisted_28 = { class: "m-card" };
const _hoisted_29 = { class: "m-item-main" };
const _hoisted_30 = { class: "m-item-title" };
const _hoisted_31 = { class: "m-item-sub" };
const _hoisted_32 = { class: "m-tag wait" };
const _hoisted_33 = {
  key: 0,
  class: "m-empty"
};
const _hoisted_34 = { class: "m-fab" };
const _hoisted_35 = {
  key: 3,
  class: "m-modal"
};
const _hoisted_36 = { class: "m-modal-box" };
const _hoisted_37 = { class: "m-modal-head" };
const _hoisted_38 = { class: "m-modal-body" };
const _hoisted_39 = { class: "m-detail-row" };
const _hoisted_40 = { class: "m-detail-row" };
const _hoisted_41 = { class: "m-detail-row" };
const _hoisted_42 = { class: "m-detail-row" };
const _hoisted_43 = { class: "m-detail-row" };
const _hoisted_44 = { class: "m-detail-row" };
const _hoisted_45 = { class: "m-modal-foot" };
const _hoisted_46 = {
  key: 4,
  class: "m-modal"
};
const _hoisted_47 = { class: "m-modal-box full" };
const _hoisted_48 = { class: "m-modal-head" };
const _hoisted_49 = ["src"];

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


const today = new Date().toISOString().slice(0, 10);
const userName = ref('');
const stage = ref('archive');
const keyword = ref('');
const licenseStatus = ref('临期');
const archives = ref([]);
const licenses = ref([]);
const vacancies = ref([]);
const kpi = reactive({ canteen_cnt: 0, seat_total: 0, license_expiring: 0, license_expired: 0 });
const dlg = ref(false);
const current = ref({});
const frameDlg = ref(false);
const frameUrl = ref('');
const frameTitle = ref('');

const tabs = [
  { key: 'archive', label: '档案' },
  { key: 'license', label: '证照预警' },
  { key: 'duty', label: '岗位空缺' }
];
function rowsOf(res) { const d = (res && res.data) || res || {}; return d.rows || d.records || (Array.isArray(d) ? d : []) }

async function loadKpi() {
  const res = await request({ url: '/api/lc/data-service/api_sd_overview', method: 'post', data: {} });
  const d = rowsOf(res)[0] || {};
  Object.keys(kpi).forEach(k => { if (d[k] !== undefined) kpi[k] = Number(d[k]); });
}
async function loadArchive() {
  const res = await request({ url: '/api/lc/data-service/api_sd_archive_page', method: 'post', data: { canteenType: 'ALL', archiveStatus: 'ALL', keyword: keyword.value || 'ALL', pageNum: 1, pageSize: 100 } });
  archives.value = rowsOf(res);
}
async function loadLicense() {
  const res = await request({ url: '/api/lc/data-service/api_sd_license_alert_page', method: 'post', data: { status: licenseStatus.value, days: 90, pageNum: 1, pageSize: 100 } });
  licenses.value = rowsOf(res);
}
async function loadVacancy() {
  const res = await request({ url: '/api/lc/data-service/api_sd_staff_vacancy', method: 'post', data: { postType: 'ALL' } });
  vacancies.value = rowsOf(res);
}
function switchStage(k) { stage.value = k; }
function setLicense(v) { licenseStatus.value = v; loadLicense(); }
function openDetail(row) { current.value = row; dlg.value = true; }
function openPage(title, table, id) { frameTitle.value = title; frameUrl.value = '/mobile/dynamic/' + table + '/list' + (id ? '?id=' + id : ''); frameDlg.value = true; }
onMounted(async () => {
  try { const u = JSON.parse(localStorage.getItem('userInfo') || '{}'); userName.value = u.nickName || ''; } catch (e) { /* ignore */ }
  await Promise.all([loadKpi(), loadArchive(), loadLicense(), loadVacancy()]);
});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[12] || (_cache[12] = createElementVNode("div", { class: "m-hero-title" }, "食堂档案与资质", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(unref(today)), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(kpi.canteen_cnt), 1),
          _cache[8] || (_cache[8] = createElementVNode("span", null, "食堂", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(kpi.seat_total), 1),
          _cache[9] || (_cache[9] = createElementVNode("span", null, "餐位", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(kpi.license_expiring), 1),
          _cache[10] || (_cache[10] = createElementVNode("span", null, "临期", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("b", null, toDisplayString(kpi.license_expired), 1),
          _cache[11] || (_cache[11] = createElementVNode("span", null, "过期", -1))
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_9, [
      (openBlock(), createElementBlock(Fragment, null, renderList(tabs, (t) => {
        return createElementVNode("div", {
          key: t.key,
          class: normalizeClass(["m-tab", { on: stage.value === t.key }]),
          onClick: $event => (switchStage(t.key))
        }, toDisplayString(t.label), 11, _hoisted_10)
      }), 64))
    ]),
    (stage.value === 'archive')
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          createElementVNode("div", _hoisted_12, [
            withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
              class: "m-input",
              placeholder: "搜索食堂或学校",
              onKeyup: withKeys(loadArchive, ["enter"])
            }, null, 544), [
              [vModelText, keyword.value]
            ]),
            createElementVNode("button", {
              class: "m-btn-sm",
              onClick: loadArchive
            }, "查询")
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(archives.value, (a) => {
            return (openBlock(), createElementBlock("div", {
              key: a.id,
              class: "m-item",
              onClick: $event => (openDetail(a))
            }, [
              createElementVNode("div", _hoisted_14, [
                createElementVNode("div", _hoisted_15, toDisplayString(a.canteen_name), 1),
                createElementVNode("div", _hoisted_16, toDisplayString(a.school_name) + " · " + toDisplayString(a.canteen_type), 1),
                createElementVNode("div", _hoisted_17, "餐位 " + toDisplayString(a.seat_count || 0) + " · 供餐 " + toDisplayString(a.max_diners || 0) + " 人", 1)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["m-tag", a.archive_status === '已启用' ? 'ok' : 'wait'])
              }, toDisplayString(a.archive_status), 3)
            ], 8, _hoisted_13))
          }), 128)),
          (!archives.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_18, "暂无食堂档案"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (stage.value === 'license')
      ? (openBlock(), createElementBlock("div", _hoisted_19, [
          createElementVNode("div", _hoisted_20, [
            createElementVNode("div", {
              class: normalizeClass(["m-seg-item", { on: licenseStatus.value === '临期' }]),
              onClick: _cache[1] || (_cache[1] = $event => (setLicense('临期')))
            }, "临期", 2),
            createElementVNode("div", {
              class: normalizeClass(["m-seg-item", { on: licenseStatus.value === '已过期' }]),
              onClick: _cache[2] || (_cache[2] = $event => (setLicense('已过期')))
            }, "已过期", 2)
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(licenses.value, (l) => {
            return (openBlock(), createElementBlock("div", {
              key: l.id,
              class: normalizeClass(["m-item", { bad: l.days_left < 0, warn: l.days_left >= 0 && l.days_left <= 30 }]),
              onClick: $event => (openPage('食堂证照','lc_canteen_license_sd',l.id))
            }, [
              createElementVNode("div", _hoisted_22, [
                createElementVNode("div", _hoisted_23, toDisplayString(l.license_name), 1),
                createElementVNode("div", _hoisted_24, toDisplayString(l.canteen_name) + " · 至 " + toDisplayString(l.expire_date), 1)
              ]),
              createElementVNode("span", _hoisted_25, toDisplayString(l.days_left < 0 ? '已过期' : l.days_left + ' 天'), 1)
            ], 10, _hoisted_21))
          }), 128)),
          (!licenses.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_26, "暂无预警证照"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (stage.value === 'duty')
      ? (openBlock(), createElementBlock("div", _hoisted_27, [
          createElementVNode("div", _hoisted_28, [
            _cache[13] || (_cache[13] = createElementVNode("div", { class: "m-card-title" }, "岗位空缺", -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(vacancies.value, (v, i) => {
              return (openBlock(), createElementBlock("div", {
                key: i,
                class: "m-item"
              }, [
                createElementVNode("div", _hoisted_29, [
                  createElementVNode("div", _hoisted_30, toDisplayString(v.school_name), 1),
                  createElementVNode("div", _hoisted_31, toDisplayString(v.post_type), 1)
                ]),
                createElementVNode("span", _hoisted_32, "缺 " + toDisplayString(v.vacancy_cnt), 1)
              ]))
            }), 128)),
            (!vacancies.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_33, "岗位已配齐"))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_34, [
      createElementVNode("button", {
        class: "m-fab-btn",
        onClick: _cache[3] || (_cache[3] = $event => (openPage('食堂档案','lc_canteen_archive_sd',null)))
      }, "进入档案维护")
    ]),
    (dlg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_35, [
          createElementVNode("div", _hoisted_36, [
            createElementVNode("div", _hoisted_37, [
              createTextVNode(toDisplayString(current.value.canteen_name), 1),
              createElementVNode("button", {
                class: "m-close",
                onClick: _cache[4] || (_cache[4] = $event => (dlg.value = false))
              }, "×")
            ]),
            createElementVNode("div", _hoisted_38, [
              createElementVNode("div", _hoisted_39, [
                _cache[14] || (_cache[14] = createElementVNode("span", null, "学校", -1)),
                createElementVNode("b", null, toDisplayString(current.value.school_name), 1)
              ]),
              createElementVNode("div", _hoisted_40, [
                _cache[15] || (_cache[15] = createElementVNode("span", null, "类型", -1)),
                createElementVNode("b", null, toDisplayString(current.value.canteen_type), 1)
              ]),
              createElementVNode("div", _hoisted_41, [
                _cache[16] || (_cache[16] = createElementVNode("span", null, "餐位 / 供餐", -1)),
                createElementVNode("b", null, toDisplayString(current.value.seat_count) + " / " + toDisplayString(current.value.max_diners), 1)
              ]),
              createElementVNode("div", _hoisted_42, [
                _cache[17] || (_cache[17] = createElementVNode("span", null, "责任人", -1)),
                createElementVNode("b", null, toDisplayString(current.value.duty_person), 1)
              ]),
              createElementVNode("div", _hoisted_43, [
                _cache[18] || (_cache[18] = createElementVNode("span", null, "电话", -1)),
                createElementVNode("b", null, toDisplayString(current.value.duty_phone), 1)
              ]),
              createElementVNode("div", _hoisted_44, [
                _cache[19] || (_cache[19] = createElementVNode("span", null, "状态", -1)),
                createElementVNode("b", null, toDisplayString(current.value.archive_status), 1)
              ])
            ]),
            createElementVNode("div", _hoisted_45, [
              createElementVNode("button", {
                class: "m-btn ghost",
                onClick: _cache[5] || (_cache[5] = $event => (dlg.value = false))
              }, "关闭"),
              createElementVNode("button", {
                class: "m-btn",
                onClick: _cache[6] || (_cache[6] = $event => (openPage('食堂档案','lc_canteen_archive_sd',current.value.id)))
              }, "查看档案")
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (frameDlg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_46, [
          createElementVNode("div", _hoisted_47, [
            createElementVNode("div", _hoisted_48, [
              createTextVNode(toDisplayString(frameTitle.value), 1),
              createElementVNode("button", {
                class: "m-close",
                onClick: _cache[7] || (_cache[7] = $event => (frameDlg.value = false))
              }, "×")
            ]),
            (frameUrl.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: frameUrl.value,
                  class: "m-frame",
                  frameborder: "0"
                }, null, 8, _hoisted_49))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d716af7f"]]);

export { Page, Page as default };
