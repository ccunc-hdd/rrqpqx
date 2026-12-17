const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createTextVNode, createCommentVNode, unref, withDirectives, vModelText, vModelSelect  } = window.__HC_VUE__ || {};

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
const _hoisted_4 = { class: "m-hero-stats" };
const _hoisted_5 = { class: "m-stat" };
const _hoisted_6 = { class: "m-stat" };
const _hoisted_7 = { class: "m-stat" };
const _hoisted_8 = { class: "m-tabs" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "m-card"
};
const _hoisted_11 = { class: "m-row-main" };
const _hoisted_12 = { class: "m-row-title" };
const _hoisted_13 = { class: "m-row-desc" };
const _hoisted_14 = {
  key: 0,
  class: "m-empty"
};
const _hoisted_15 = { class: "m-info" };
const _hoisted_16 = { class: "m-info-name" };
const _hoisted_17 = { class: "m-info-line" };
const _hoisted_18 = { class: "m-info-line" };
const _hoisted_19 = {
  key: 1,
  class: "m-card"
};
const _hoisted_20 = { class: "m-card-title" };
const _hoisted_21 = ["onClick"];
const _hoisted_22 = { class: "m-item-main" };
const _hoisted_23 = { class: "m-item-title" };
const _hoisted_24 = { class: "m-item-sub" };
const _hoisted_25 = { class: "m-tag" };
const _hoisted_26 = {
  key: 0,
  class: "m-empty"
};
const _hoisted_27 = {
  key: 2,
  class: "m-card"
};
const _hoisted_28 = ["onClick"];
const _hoisted_29 = { class: "m-item-main" };
const _hoisted_30 = { class: "m-item-title" };
const _hoisted_31 = { class: "m-item-sub" };
const _hoisted_32 = { class: "m-days" };
const _hoisted_33 = {
  key: 0,
  class: "m-empty"
};
const _hoisted_34 = {
  key: 3,
  class: "m-card"
};
const _hoisted_35 = { class: "m-record" };
const _hoisted_36 = { class: "m-item-title" };
const _hoisted_37 = { class: "m-item-sub" };
const _hoisted_38 = { class: "m-item-main" };
const _hoisted_39 = { class: "m-item-title" };
const _hoisted_40 = { class: "m-tag" };
const _hoisted_41 = { class: "m-fab" };
const _hoisted_42 = {
  key: 4,
  class: "m-modal"
};
const _hoisted_43 = { class: "m-modal-box" };
const _hoisted_44 = { class: "m-modal-head" };
const _hoisted_45 = { class: "m-modal-body" };
const _hoisted_46 = { class: "m-modal-foot" };
const _hoisted_47 = ["disabled"];
const _hoisted_48 = {
  key: 5,
  class: "m-modal"
};
const _hoisted_49 = { class: "m-modal-box" };
const _hoisted_50 = { class: "m-modal-head" };
const _hoisted_51 = { class: "m-modal-body" };
const _hoisted_52 = ["value"];
const _hoisted_53 = { class: "m-modal-foot" };
const _hoisted_54 = ["disabled"];
const _hoisted_55 = {
  key: 6,
  class: "m-modal"
};
const _hoisted_56 = { class: "m-modal-box full" };
const _hoisted_57 = { class: "m-modal-head" };
const _hoisted_58 = ["src"];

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
const userId = ref(null);
const stage = ref('before');
const canteen = ref({});
const zones = ref([]);
const licenses = ref([]);
const zoneTypes = ['粗加工', '切配', '烹饪', '备餐', '洗消', '库房'];
const archiveDlg = ref(false);
const zoneDlg = ref(false);
const saving = ref(false);
const form = ref({});
const zoneForm = ref({});
const frameDlg = ref(false);
const frameUrl = ref('');
const frameTitle = ref('');

const completeness = computed(() => {
  const need = ['canteen_name', 'school_name', 'address', 'seat_count', 'max_diners', 'duty_person', 'duty_phone'];
  const done = need.filter(k => canteen.value[k] !== undefined && canteen.value[k] !== null && canteen.value[k] !== '').length;
  return Math.round(done / need.length * 100)
});
const todo = computed(() => {
  const list = [];
  if (!canteen.value.id) list.push({ key: 'archive', title: '尚未建立食堂档案', desc: '补充名称、地址、餐位与责任人' });
  if (!zones.value.length) list.push({ key: 'zone', title: '尚未维护功能分区', desc: '按功能分区逐项建立' });
  if (!licenses.value.length) list.push({ key: 'license', title: '尚未上传证照', desc: '许可证为供餐前置条件' });
  return list
});
const stages = computed(() => [
  { key: 'before', label: '建档前', count: todo.value.length },
  { key: 'maintain', label: '资料', count: zones.value.length },
  { key: 'license', label: '证照', count: licenses.value.length },
  { key: 'record', label: '记录', count: 1 }
]);

function rowsOf(res) { const d = (res && res.data) || res || {}; return d.rows || d.records || (Array.isArray(d) ? d : []) }

async function loadAll() {
  const res = await request({ url: '/api/lc/data-service/api_sd_my_canteen', method: 'post', data: { userId: userId.value || 'ALL' } });
  canteen.value = rowsOf(res)[0] || {};
  if (canteen.value.id) {
    const [z, l] = await Promise.all([
      request({ url: '/api/lc/data-service/api_sd_my_zones', method: 'post', data: { canteenId: canteen.value.id } }),
      request({ url: '/api/lc/data-service/api_sd_my_license', method: 'post', data: { canteenId: canteen.value.id } })
    ]);
    zones.value = rowsOf(z);
    licenses.value = rowsOf(l);
  }
}
function openArchive() { form.value = { ...canteen.value }; archiveDlg.value = true; }
function openZone(row) { zoneForm.value = row ? { ...row } : { zone_status: '正常', stall_count: 0 }; zoneDlg.value = true; }
function openPage(title, table, id) { frameTitle.value = title; frameUrl.value = '/mobile/dynamic/' + table + '/list' + (id ? '?id=' + id : ''); frameDlg.value = true; }
async function saveArchive() {
  saving.value = true;
  try {
    const f = form.value;
    const res = f.id ? await request({ url: '/lowCode/data/lc_canteen_archive_sd/' + f.id, method: 'put', data: f })
      : await request({ url: '/lowCode/data/lc_canteen_archive_sd', method: 'post', data: f });
    if (res.code !== 200) throw new Error(res.msg)
    archiveDlg.value = false;
    await loadAll();
  } catch (e) { /* 轻提示由平台统一处理 */ } finally { saving.value = false; }
}
async function saveZone() {
  saving.value = true;
  try {
    const f = zoneForm.value;
    const res = f.id ? await request({ url: '/lowCode/data/lc_canteen_zone_sd/' + f.id, method: 'put', data: f })
      : await request({ url: '/lowCode/data/lc_canteen_zone_sd', method: 'post', data: f });
    if (res.code !== 200) throw new Error(res.msg)
    zoneDlg.value = false;
    await loadAll();
  } catch (e) { /* ignore */ } finally { saving.value = false; }
}
onMounted(async () => {
  try { const u = JSON.parse(localStorage.getItem('userInfo') || '{}'); userName.value = u.nickName || ''; userId.value = u.userId || null; } catch (e) { /* ignore */ }
  await loadAll();
});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[23] || (_cache[23] = createElementVNode("div", { class: "m-hero-title" }, "我的食堂", -1)),
      createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(canteen.value.school_name || '未绑定食堂'), 1),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(completeness.value) + "%", 1),
          _cache[20] || (_cache[20] = createElementVNode("span", null, "档案完整度", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(zones.value.length), 1),
          _cache[21] || (_cache[21] = createElementVNode("span", null, "功能分区", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(licenses.value.length), 1),
          _cache[22] || (_cache[22] = createElementVNode("span", null, "证照", -1))
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_8, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(stages.value, (s) => {
        return (openBlock(), createElementBlock("div", {
          key: s.key,
          class: normalizeClass(["m-tab", { on: stage.value === s.key }]),
          onClick: $event => (stage.value = s.key)
        }, [
          createTextVNode(toDisplayString(s.label), 1),
          createElementVNode("i", null, toDisplayString(s.count), 1)
        ], 10, _hoisted_9))
      }), 128))
    ]),
    (stage.value === 'before')
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          _cache[24] || (_cache[24] = createElementVNode("div", { class: "m-card-title" }, "建档前 · 待完善", -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(todo.value, (t) => {
            return (openBlock(), createElementBlock("div", {
              key: t.key,
              class: "m-row"
            }, [
              createElementVNode("div", _hoisted_11, [
                createElementVNode("div", _hoisted_12, toDisplayString(t.title), 1),
                createElementVNode("div", _hoisted_13, toDisplayString(t.desc), 1)
              ]),
              createElementVNode("button", {
                class: "m-btn-sm",
                onClick: _cache[0] || (_cache[0] = $event => (openArchive()))
              }, "去完善")
            ]))
          }), 128)),
          (!todo.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_14, "档案信息已齐全"))
            : createCommentVNode("", true),
          createElementVNode("div", _hoisted_15, [
            createElementVNode("div", _hoisted_16, toDisplayString(canteen.value.canteen_name || '未建立食堂档案'), 1),
            createElementVNode("div", _hoisted_17, toDisplayString(canteen.value.address || '—'), 1),
            createElementVNode("div", _hoisted_18, "责任人：" + toDisplayString(canteen.value.duty_person || '—'), 1)
          ])
        ]))
      : createCommentVNode("", true),
    (stage.value === 'maintain')
      ? (openBlock(), createElementBlock("div", _hoisted_19, [
          createElementVNode("div", _hoisted_20, [
            _cache[25] || (_cache[25] = createTextVNode("功能分区 ", -1)),
            createElementVNode("button", {
              class: "m-btn-sm",
              onClick: _cache[1] || (_cache[1] = $event => (openZone()))
            }, "新增")
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(zones.value, (z) => {
            return (openBlock(), createElementBlock("div", {
              key: z.id,
              class: "m-list-item",
              onClick: $event => (openZone(z))
            }, [
              createElementVNode("div", _hoisted_22, [
                createElementVNode("div", _hoisted_23, toDisplayString(z.zone_name), 1),
                createElementVNode("div", _hoisted_24, toDisplayString(z.zone_type) + " · " + toDisplayString(z.zone_area || 0) + " ㎡ · 档口 " + toDisplayString(z.stall_count || 0), 1)
              ]),
              createElementVNode("span", _hoisted_25, toDisplayString(z.zone_status), 1)
            ], 8, _hoisted_21))
          }), 128)),
          (!zones.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_26, "暂无分区"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (stage.value === 'license')
      ? (openBlock(), createElementBlock("div", _hoisted_27, [
          _cache[26] || (_cache[26] = createElementVNode("div", { class: "m-card-title" }, "资质证照", -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(licenses.value, (l) => {
            return (openBlock(), createElementBlock("div", {
              key: l.id,
              class: normalizeClass(["m-license", { bad: l.days_left < 0, warn: l.days_left >= 0 && l.days_left <= 30 }]),
              onClick: $event => (openPage('食堂证照', 'lc_canteen_license_sd', l.id))
            }, [
              createElementVNode("div", _hoisted_29, [
                createElementVNode("div", _hoisted_30, toDisplayString(l.license_name), 1),
                createElementVNode("div", _hoisted_31, toDisplayString(l.license_no) + " · 至 " + toDisplayString(l.expire_date), 1)
              ]),
              createElementVNode("span", _hoisted_32, toDisplayString(l.days_left < 0 ? '已过期' : l.days_left + ' 天'), 1)
            ], 10, _hoisted_28))
          }), 128)),
          (!licenses.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_33, "暂无证照"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (stage.value === 'record')
      ? (openBlock(), createElementBlock("div", _hoisted_34, [
          _cache[28] || (_cache[28] = createElementVNode("div", { class: "m-card-title" }, "我的记录", -1)),
          createElementVNode("div", _hoisted_35, [
            createElementVNode("div", _hoisted_36, "档案状态：" + toDisplayString(canteen.value.archive_status || '—'), 1),
            createElementVNode("div", _hoisted_37, toDisplayString(unref(today)), 1)
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(zones.value, (z) => {
            return (openBlock(), createElementBlock("div", {
              key: z.id,
              class: "m-list-item"
            }, [
              createElementVNode("div", _hoisted_38, [
                createElementVNode("div", _hoisted_39, toDisplayString(z.zone_name), 1),
                _cache[27] || (_cache[27] = createElementVNode("div", { class: "m-item-sub" }, "已提交分区", -1))
              ]),
              createElementVNode("span", _hoisted_40, toDisplayString(z.zone_status), 1)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_41, [
      createElementVNode("button", {
        class: "m-fab-btn",
        onClick: _cache[2] || (_cache[2] = $event => (openArchive()))
      }, "完善档案")
    ]),
    (archiveDlg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_42, [
          createElementVNode("div", _hoisted_43, [
            createElementVNode("div", _hoisted_44, [
              _cache[29] || (_cache[29] = createTextVNode("完善食堂档案", -1)),
              createElementVNode("button", {
                class: "m-close",
                onClick: _cache[3] || (_cache[3] = $event => (archiveDlg.value = false))
              }, "×")
            ]),
            createElementVNode("div", _hoisted_45, [
              _cache[30] || (_cache[30] = createElementVNode("label", null, "食堂名称", -1)),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.value.canteen_name) = $event)),
                class: "m-input"
              }, null, 512), [
                [vModelText, form.value.canteen_name]
              ]),
              _cache[31] || (_cache[31] = createElementVNode("label", null, "学校名称", -1)),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.value.school_name) = $event)),
                class: "m-input"
              }, null, 512), [
                [vModelText, form.value.school_name]
              ]),
              _cache[32] || (_cache[32] = createElementVNode("label", null, "食堂地址", -1)),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.value.address) = $event)),
                class: "m-input"
              }, null, 512), [
                [vModelText, form.value.address]
              ]),
              _cache[33] || (_cache[33] = createElementVNode("label", null, "餐位数", -1)),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.value.seat_count) = $event)),
                type: "number",
                class: "m-input"
              }, null, 512), [
                [
                  vModelText,
                  form.value.seat_count,
                  void 0,
                  { number: true }
                ]
              ]),
              _cache[34] || (_cache[34] = createElementVNode("label", null, "最大供餐人数", -1)),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.value.max_diners) = $event)),
                type: "number",
                class: "m-input"
              }, null, 512), [
                [
                  vModelText,
                  form.value.max_diners,
                  void 0,
                  { number: true }
                ]
              ]),
              _cache[35] || (_cache[35] = createElementVNode("label", null, "食品安全责任人", -1)),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.value.duty_person) = $event)),
                class: "m-input"
              }, null, 512), [
                [vModelText, form.value.duty_person]
              ]),
              _cache[36] || (_cache[36] = createElementVNode("label", null, "责任人电话", -1)),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.value.duty_phone) = $event)),
                class: "m-input"
              }, null, 512), [
                [vModelText, form.value.duty_phone]
              ])
            ]),
            createElementVNode("div", _hoisted_46, [
              createElementVNode("button", {
                class: "m-btn ghost",
                onClick: _cache[11] || (_cache[11] = $event => (archiveDlg.value = false))
              }, "取消"),
              createElementVNode("button", {
                class: "m-btn",
                disabled: saving.value,
                onClick: saveArchive
              }, "提交", 8, _hoisted_47)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (zoneDlg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_48, [
          createElementVNode("div", _hoisted_49, [
            createElementVNode("div", _hoisted_50, [
              createTextVNode(toDisplayString(zoneForm.value.id ? '编辑分区' : '新增分区'), 1),
              createElementVNode("button", {
                class: "m-close",
                onClick: _cache[12] || (_cache[12] = $event => (zoneDlg.value = false))
              }, "×")
            ]),
            createElementVNode("div", _hoisted_51, [
              _cache[37] || (_cache[37] = createElementVNode("label", null, "分区名称", -1)),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((zoneForm.value.zone_name) = $event)),
                class: "m-input"
              }, null, 512), [
                [vModelText, zoneForm.value.zone_name]
              ]),
              _cache[38] || (_cache[38] = createElementVNode("label", null, "分区类型", -1)),
              withDirectives(createElementVNode("select", {
                "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((zoneForm.value.zone_type) = $event)),
                class: "m-input"
              }, [
                (openBlock(), createElementBlock(Fragment, null, renderList(zoneTypes, (t) => {
                  return createElementVNode("option", {
                    key: t,
                    value: t
                  }, toDisplayString(t), 9, _hoisted_52)
                }), 64))
              ], 512), [
                [vModelSelect, zoneForm.value.zone_type]
              ]),
              _cache[39] || (_cache[39] = createElementVNode("label", null, "面积（㎡）", -1)),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((zoneForm.value.zone_area) = $event)),
                type: "number",
                class: "m-input"
              }, null, 512), [
                [
                  vModelText,
                  zoneForm.value.zone_area,
                  void 0,
                  { number: true }
                ]
              ]),
              _cache[40] || (_cache[40] = createElementVNode("label", null, "档口数", -1)),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((zoneForm.value.stall_count) = $event)),
                type: "number",
                class: "m-input"
              }, null, 512), [
                [
                  vModelText,
                  zoneForm.value.stall_count,
                  void 0,
                  { number: true }
                ]
              ]),
              _cache[41] || (_cache[41] = createElementVNode("label", null, "餐位数", -1)),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((zoneForm.value.zone_seat_count) = $event)),
                type: "number",
                class: "m-input"
              }, null, 512), [
                [
                  vModelText,
                  zoneForm.value.zone_seat_count,
                  void 0,
                  { number: true }
                ]
              ])
            ]),
            createElementVNode("div", _hoisted_53, [
              createElementVNode("button", {
                class: "m-btn ghost",
                onClick: _cache[18] || (_cache[18] = $event => (zoneDlg.value = false))
              }, "取消"),
              createElementVNode("button", {
                class: "m-btn",
                disabled: saving.value,
                onClick: saveZone
              }, "保存", 8, _hoisted_54)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (frameDlg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_55, [
          createElementVNode("div", _hoisted_56, [
            createElementVNode("div", _hoisted_57, [
              createTextVNode(toDisplayString(frameTitle.value), 1),
              createElementVNode("button", {
                class: "m-close",
                onClick: _cache[19] || (_cache[19] = $event => (frameDlg.value = false))
              }, "×")
            ]),
            (frameUrl.value)
              ? (openBlock(), createElementBlock("iframe", {
                  key: 0,
                  src: frameUrl.value,
                  class: "m-frame",
                  frameborder: "0"
                }, null, 8, _hoisted_58))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-a3c788ba"]]);

export { Page, Page as default };
