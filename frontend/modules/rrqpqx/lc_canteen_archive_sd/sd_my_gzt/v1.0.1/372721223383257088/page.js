const { ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, createVNode, withCtx, createTextVNode, Fragment, renderList, normalizeClass, createBlock, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "sd-my" };
const _hoisted_2 = { class: "page-head" };
const _hoisted_3 = { class: "page-sub" };
const _hoisted_4 = { class: "head-actions" };
const _hoisted_5 = { class: "stat-row" };
const _hoisted_6 = { class: "stat-card blue" };
const _hoisted_7 = { class: "stat-value" };
const _hoisted_8 = { class: "stat-sub" };
const _hoisted_9 = { class: "stat-card cyan" };
const _hoisted_10 = { class: "stat-value" };
const _hoisted_11 = { class: "stat-sub" };
const _hoisted_12 = { class: "stat-card orange" };
const _hoisted_13 = { class: "stat-value" };
const _hoisted_14 = { class: "stat-sub" };
const _hoisted_15 = { class: "stat-card green" };
const _hoisted_16 = { class: "stat-value" };
const _hoisted_17 = { class: "stat-sub" };
const _hoisted_18 = { class: "stage-tabs" };
const _hoisted_19 = ["onClick"];
const _hoisted_20 = { class: "stage-count" };
const _hoisted_21 = {
  key: 0,
  class: "panel"
};
const _hoisted_22 = { class: "todo-main" };
const _hoisted_23 = { class: "todo-title" };
const _hoisted_24 = { class: "todo-desc" };
const _hoisted_25 = { class: "canteen-card" };
const _hoisted_26 = { class: "canteen-name" };
const _hoisted_27 = { class: "canteen-meta" };
const _hoisted_28 = { class: "canteen-meta" };
const _hoisted_29 = { class: "canteen-meta" };
const _hoisted_30 = {
  key: 1,
  class: "panel"
};
const _hoisted_31 = { class: "panel-head" };
const _hoisted_32 = {
  key: 2,
  class: "panel"
};
const _hoisted_33 = { class: "license-grid" };
const _hoisted_34 = { class: "license-top" };
const _hoisted_35 = { class: "license-name" };
const _hoisted_36 = { class: "license-meta" };
const _hoisted_37 = { class: "license-meta" };
const _hoisted_38 = { class: "license-days" };
const _hoisted_39 = { class: "license-ops" };
const _hoisted_40 = {
  key: 0,
  class: "empty"
};
const _hoisted_41 = {
  key: 3,
  class: "record-grid"
};
const _hoisted_42 = { class: "panel" };
const _hoisted_43 = { class: "tl-title" };
const _hoisted_44 = { class: "tl-desc" };
const _hoisted_45 = {
  key: 0,
  class: "empty"
};
const _hoisted_46 = { class: "panel" };
const _hoisted_47 = { class: "panel-head" };
const _hoisted_48 = ["src"];

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Edit, Upload  } = window.ElementPlusIconsVue || {};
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
const changes = ref([]);

const zoneTypes = ['粗加工', '切配', '烹饪', '备餐', '洗消', '库房', '更衣室', '其他'];
const archiveDlg = ref(false);
const zoneDlg = ref(false);
const saving = ref(false);
const form = ref({});
const zoneForm = ref({});
const frameDlg = ref(false);
const frameUrl = ref('');
const frameTitle = ref('');

const stallTotal = computed(() => zones.value.reduce((s, z) => s + Number(z.stall_count || 0), 0));
const expiringCnt = computed(() => licenses.value.filter(l => Number(l.days_left) <= 30).length);
const completeness = computed(() => {
  const need = ['canteen_name', 'school_name', 'address', 'seat_count', 'max_diners', 'duty_person', 'duty_phone'];
  const done = need.filter(k => canteen.value[k] !== undefined && canteen.value[k] !== null && canteen.value[k] !== '').length;
  return Math.round(done / need.length * 100)
});
const todo = computed(() => {
  const list = [];
  if (!canteen.value.id) list.push({ key: 'archive', title: '尚未建立食堂档案', desc: '请先补充食堂名称、地址、餐位与责任人信息' });
  else {
    if (!canteen.value.seat_count) list.push({ key: 'seat', title: '缺少餐位数', desc: '餐位数用于核算供餐能力与生均面积' });
    if (!canteen.value.duty_phone) list.push({ key: 'phone', title: '缺少责任人电话', desc: '对外公示的责任人联系方式' });
  }
  if (!zones.value.length) list.push({ key: 'zone', title: '尚未维护功能分区', desc: '按粗加工、切配、烹饪、备餐、洗消、库房逐项建立' });
  if (!licenses.value.length) list.push({ key: 'license', title: '尚未上传证照', desc: '食品经营许可证为供餐前置条件' });
  return list
});
const stages = computed(() => [
  { key: 'before', label: '建档前', count: todo.value.length },
  { key: 'maintain', label: '资料维护中', count: zones.value.length },
  { key: 'license', label: '资质证照', count: licenses.value.length },
  { key: 'record', label: '我的记录', count: changes.value.length }
]);

function rowsOf(res) { const d = (res && res.data) || res || {}; return d.rows || d.records || (Array.isArray(d) ? d : []) }

async function loadAll() {
  const res = await request({ url: '/api/lc/data-service/api_sd_my_canteen', method: 'post', data: { userId: userId.value || 'ALL' } });
  const list = rowsOf(res);
  canteen.value = list[0] || {};
  if (canteen.value.id) {
    const [z, l] = await Promise.all([
      request({ url: '/api/lc/data-service/api_sd_my_zones', method: 'post', data: { canteenId: canteen.value.id } }),
      request({ url: '/api/lc/data-service/api_sd_my_license', method: 'post', data: { canteenId: canteen.value.id } })
    ]);
    zones.value = rowsOf(z);
    licenses.value = rowsOf(l);
    changes.value = [
      { time: today, title: '档案信息核对', desc: '当前档案状态：' + (canteen.value.archive_status || '—') + '；变更说明：' + (canteen.value.change_note || '无') }
    ];
  }
}

function openArchive() { form.value = { ...canteen.value }; archiveDlg.value = true; }
function openZone(row) { zoneForm.value = row ? { ...row } : { zone_status: '正常', stall_count: 0 }; zoneDlg.value = true; }
function openPage(title, table, id) {
  frameTitle.value = title;
  frameUrl.value = '/dynamic/' + table + '/list' + (id ? '?id=' + id : '');
  frameDlg.value = true;
}

async function saveArchive() {
  const f = form.value;
  if (!f.canteen_name || !f.school_name || !f.address || !f.duty_person || !f.duty_phone) { ElMessage.warning('请填写食堂名称、学校、地址、责任人与电话'); return }
  saving.value = true;
  try {
    const res = f.id
      ? await request({ url: '/lowCode/data/lc_canteen_archive_sd/' + f.id, method: 'put', data: f })
      : await request({ url: '/lowCode/data/lc_canteen_archive_sd', method: 'post', data: f });
    if (res.code !== 200) throw new Error(res.msg || '提交失败')
    ElMessage.success('已提交');
    archiveDlg.value = false;
    await loadAll();
  } catch (e) { ElMessage.error(e.message || '提交失败'); } finally { saving.value = false; }
}

async function saveZone() {
  const f = zoneForm.value;
  if (!f.zone_name || !f.zone_type) { ElMessage.warning('请填写分区名称与类型'); return }
  saving.value = true;
  try {
    if (f.id) {
      const res = await request({ url: '/lowCode/data/lc_canteen_zone_sd/' + f.id, method: 'put', data: f });
      if (res.code !== 200) throw new Error(res.msg || '保存失败')
    } else {
      const res = await request({ url: '/lowCode/data/lc_canteen_zone_sd', method: 'post', data: f });
      if (res.code !== 200) throw new Error(res.msg || '保存失败')
    }
    ElMessage.success('已保存');
    zoneDlg.value = false;
    await loadAll();
  } catch (e) { ElMessage.error(e.message || '保存失败'); } finally { saving.value = false; }
}

onMounted(async () => {
  try {
    const u = JSON.parse(localStorage.getItem('userInfo') || '{}');
    userName.value = u.nickName || u.userName || '';
    userId.value = u.userId || u.id || null;
  } catch (e) { /* ignore */ }
  await loadAll();
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_timeline_item = resolveComponent("el-timeline-item");
  const _component_el_timeline = resolveComponent("el-timeline");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[25] || (_cache[25] = createElementVNode("div", { class: "page-title" }, "我的食堂", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(canteen.value.school_name || '未绑定食堂') + " · " + toDisplayString(unref(today)), 1)
      ]),
      createElementVNode("div", _hoisted_4, [
        createVNode(_component_el_button, {
          icon: unref(Edit),
          onClick: _cache[0] || (_cache[0] = $event => (openArchive()))
        }, {
          default: withCtx(() => [...(_cache[26] || (_cache[26] = [
            createTextVNode("完善档案", -1)
          ]))]),
          _: 1
        }, 8, ["icon"]),
        createVNode(_component_el_button, {
          type: "primary",
          icon: unref(Upload),
          onClick: _cache[1] || (_cache[1] = $event => (openPage('食堂证照', 'lc_canteen_license_sd', null)))
        }, {
          default: withCtx(() => [...(_cache[27] || (_cache[27] = [
            createTextVNode("上传证照", -1)
          ]))]),
          _: 1
        }, 8, ["icon"])
      ])
    ]),
    createElementVNode("div", _hoisted_5, [
      createElementVNode("div", _hoisted_6, [
        _cache[28] || (_cache[28] = createElementVNode("div", { class: "stat-label" }, "档案完整度", -1)),
        createElementVNode("div", _hoisted_7, toDisplayString(completeness.value) + "%", 1),
        createElementVNode("div", _hoisted_8, "待完善 " + toDisplayString(todo.value.length) + " 项", 1)
      ]),
      createElementVNode("div", _hoisted_9, [
        _cache[29] || (_cache[29] = createElementVNode("div", { class: "stat-label" }, "功能分区", -1)),
        createElementVNode("div", _hoisted_10, toDisplayString(zones.value.length), 1),
        createElementVNode("div", _hoisted_11, "含档口 " + toDisplayString(stallTotal.value) + " 个", 1)
      ]),
      createElementVNode("div", _hoisted_12, [
        _cache[30] || (_cache[30] = createElementVNode("div", { class: "stat-label" }, "证照数", -1)),
        createElementVNode("div", _hoisted_13, toDisplayString(licenses.value.length), 1),
        createElementVNode("div", _hoisted_14, "临期 " + toDisplayString(expiringCnt.value) + " 份", 1)
      ]),
      createElementVNode("div", _hoisted_15, [
        _cache[31] || (_cache[31] = createElementVNode("div", { class: "stat-label" }, "餐位 / 供餐", -1)),
        createElementVNode("div", _hoisted_16, toDisplayString(canteen.value.seat_count || 0), 1),
        createElementVNode("div", _hoisted_17, "最大 " + toDisplayString(canteen.value.max_diners || 0) + " 人", 1)
      ])
    ]),
    createElementVNode("div", _hoisted_18, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(stages.value, (s) => {
        return (openBlock(), createElementBlock("div", {
          key: s.key,
          class: normalizeClass(["stage-tab", { active: stage.value === s.key }]),
          onClick: $event => (stage.value = s.key)
        }, [
          createElementVNode("span", null, toDisplayString(s.label), 1),
          createElementVNode("span", _hoisted_20, toDisplayString(s.count), 1)
        ], 10, _hoisted_19))
      }), 128))
    ]),
    (stage.value === 'before')
      ? (openBlock(), createElementBlock("div", _hoisted_21, [
          _cache[33] || (_cache[33] = createElementVNode("div", { class: "panel-head" }, [
            createElementVNode("span", null, "建档前 · 待完善事项"),
            createElementVNode("span", { class: "hint" }, "档案启用前需逐项补齐")
          ], -1)),
          (!todo.value.length)
            ? (openBlock(), createBlock(_component_el_alert, {
                key: 0,
                type: "success",
                closable: false,
                title: "档案信息已齐全，无需补充"
              }))
            : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(todo.value, (t) => {
            return (openBlock(), createElementBlock("div", {
              key: t.key,
              class: "todo-row"
            }, [
              createElementVNode("div", _hoisted_22, [
                createElementVNode("div", _hoisted_23, toDisplayString(t.title), 1),
                createElementVNode("div", _hoisted_24, toDisplayString(t.desc), 1)
              ]),
              createVNode(_component_el_button, {
                size: "small",
                type: "primary",
                plain: "",
                onClick: _cache[2] || (_cache[2] = $event => (openArchive()))
              }, {
                default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                  createTextVNode("去完善", -1)
                ]))]),
                _: 1
              })
            ]))
          }), 128)),
          createElementVNode("div", _hoisted_25, [
            createElementVNode("div", _hoisted_26, toDisplayString(canteen.value.canteen_name || '未建立食堂档案'), 1),
            createElementVNode("div", _hoisted_27, toDisplayString(canteen.value.address || '—'), 1),
            createElementVNode("div", _hoisted_28, "状态：" + toDisplayString(canteen.value.archive_status || '—') + " · 类型：" + toDisplayString(canteen.value.canteen_type || '—'), 1),
            createElementVNode("div", _hoisted_29, "责任人：" + toDisplayString(canteen.value.duty_person || '—') + " " + toDisplayString(canteen.value.duty_phone || ''), 1)
          ])
        ]))
      : createCommentVNode("", true),
    (stage.value === 'maintain')
      ? (openBlock(), createElementBlock("div", _hoisted_30, [
          createElementVNode("div", _hoisted_31, [
            _cache[35] || (_cache[35] = createElementVNode("span", null, "资料维护中 · 功能分区", -1)),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: _cache[3] || (_cache[3] = $event => (openZone()))
            }, {
              default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                createTextVNode("新增分区", -1)
              ]))]),
              _: 1
            })
          ]),
          createVNode(_component_el_table, {
            data: zones.value,
            size: "small",
            height: "380"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "zone_name",
                label: "分区名称",
                "min-width": "140"
              }),
              createVNode(_component_el_table_column, {
                prop: "zone_type",
                label: "分区类型",
                width: "110"
              }),
              createVNode(_component_el_table_column, {
                prop: "zone_area",
                label: "面积（㎡）",
                width: "110",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "stall_count",
                label: "档口",
                width: "80",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "stove_count",
                label: "灶台",
                width: "80",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "zone_seat_count",
                label: "餐位",
                width: "80",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "zone_status",
                label: "状态",
                width: "90"
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "90",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    onClick: $event => (openZone(row))
                  }, {
                    default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                      createTextVNode("编辑", -1)
                    ]))]),
                    _: 1
                  }, 8, ["onClick"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])
        ]))
      : createCommentVNode("", true),
    (stage.value === 'license')
      ? (openBlock(), createElementBlock("div", _hoisted_32, [
          _cache[38] || (_cache[38] = createElementVNode("div", { class: "panel-head" }, [
            createElementVNode("span", null, "资质证照"),
            createElementVNode("span", { class: "hint" }, "到期前 30 天标红，过期不可供餐")
          ], -1)),
          createElementVNode("div", _hoisted_33, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(licenses.value, (l) => {
              return (openBlock(), createElementBlock("div", {
                key: l.id,
                class: normalizeClass(["license-card", { danger: l.days_left < 0, warn: l.days_left >= 0 && l.days_left <= 30 }])
              }, [
                createElementVNode("div", _hoisted_34, [
                  createElementVNode("span", _hoisted_35, toDisplayString(l.license_name), 1),
                  createVNode(_component_el_tag, {
                    size: "small",
                    type: l.days_left < 0 ? 'danger' : (l.days_left <= 30 ? 'warning' : 'success'),
                    effect: "plain"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(l.license_status), 1)
                    ]),
                    _: 2
                  }, 1032, ["type"])
                ]),
                createElementVNode("div", _hoisted_36, toDisplayString(l.license_type) + " · " + toDisplayString(l.license_no), 1),
                createElementVNode("div", _hoisted_37, "有效期至 " + toDisplayString(l.expire_date), 1),
                createElementVNode("div", _hoisted_38, toDisplayString(l.days_left < 0 ? '已过期 ' + Math.abs(l.days_left) + ' 天' : '剩余 ' + l.days_left + ' 天'), 1),
                createElementVNode("div", _hoisted_39, [
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    onClick: $event => (openPage('食堂证照', 'lc_canteen_license_sd', l.id))
                  }, {
                    default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                      createTextVNode("上传扫描件", -1)
                    ]))]),
                    _: 1
                  }, 8, ["onClick"])
                ])
              ], 2))
            }), 128))
          ]),
          (!licenses.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_40, "暂无证照记录"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (stage.value === 'record')
      ? (openBlock(), createElementBlock("div", _hoisted_41, [
          createElementVNode("div", _hoisted_42, [
            _cache[39] || (_cache[39] = createElementVNode("div", { class: "panel-head" }, [
              createElementVNode("span", null, "档案变更记录")
            ], -1)),
            createVNode(_component_el_timeline, null, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(changes.value, (r, i) => {
                  return (openBlock(), createBlock(_component_el_timeline_item, {
                    key: i,
                    timestamp: r.time,
                    placement: "top"
                  }, {
                    default: withCtx(() => [
                      createElementVNode("div", _hoisted_43, toDisplayString(r.title), 1),
                      createElementVNode("div", _hoisted_44, toDisplayString(r.desc), 1)
                    ]),
                    _: 2
                  }, 1032, ["timestamp"]))
                }), 128))
              ]),
              _: 1
            }),
            (!changes.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_45, "暂无变更记录"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_46, [
            createElementVNode("div", _hoisted_47, [
              _cache[41] || (_cache[41] = createElementVNode("span", null, "我的提交", -1)),
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                onClick: _cache[4] || (_cache[4] = $event => (openPage('功能分区', 'lc_canteen_zone_sd', null)))
              }, {
                default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                  createTextVNode("查看全部", -1)
                ]))]),
                _: 1
              })
            ]),
            createVNode(_component_el_table, {
              data: zones.value,
              size: "small",
              height: "320"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "zone_name",
                  label: "分区",
                  "min-width": "130"
                }),
                createVNode(_component_el_table_column, {
                  prop: "zone_type",
                  label: "类型",
                  width: "100"
                }),
                createVNode(_component_el_table_column, {
                  prop: "zone_status",
                  label: "状态",
                  width: "90"
                })
              ]),
              _: 1
            }, 8, ["data"])
          ])
        ]))
      : createCommentVNode("", true),
    createVNode(_component_el_dialog, {
      modelValue: archiveDlg.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((archiveDlg).value = $event)),
      title: "完善食堂档案",
      width: "90%",
      top: "6vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[13] || (_cache[13] = $event => (archiveDlg.value = false))
        }, {
          default: withCtx(() => [...(_cache[42] || (_cache[42] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: saving.value,
          onClick: saveArchive
        }, {
          default: withCtx(() => [...(_cache[43] || (_cache[43] = [
            createTextVNode("提交", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: form.value,
          "label-width": "120px",
          class: "edit-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_row, { gutter: 16 }, {
              default: withCtx(() => [
                createVNode(_component_el_col, { span: 12 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "食堂名称",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.value.canteen_name,
                          "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.value.canteen_name) = $event))
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 12 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "学校名称",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.value.school_name,
                          "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.value.school_name) = $event))
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 12 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "食堂地址",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.value.address,
                          "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.value.address) = $event))
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 12 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, { label: "餐位数" }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input_number, {
                          modelValue: form.value.seat_count,
                          "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.value.seat_count) = $event)),
                          min: 0,
                          style: {"width":"100%"}
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 12 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, { label: "最大供餐人数" }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input_number, {
                          modelValue: form.value.max_diners,
                          "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.value.max_diners) = $event)),
                          min: 0,
                          style: {"width":"100%"}
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 12 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "食品安全责任人",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.value.duty_person,
                          "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.value.duty_person) = $event))
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 12 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "责任人电话",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.value.duty_phone,
                          "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.value.duty_phone) = $event))
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 24 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, { label: "变更说明" }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.value.change_note,
                          "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((form.value.change_note) = $event)),
                          type: "textarea",
                          rows: 2,
                          placeholder: "修改关键项时说明原因"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: zoneDlg.value,
      "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((zoneDlg).value = $event)),
      title: zoneForm.value.id ? '编辑分区' : '新增分区',
      width: "90%",
      top: "8vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[22] || (_cache[22] = $event => (zoneDlg.value = false))
        }, {
          default: withCtx(() => [...(_cache[44] || (_cache[44] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: saving.value,
          onClick: saveZone
        }, {
          default: withCtx(() => [...(_cache[45] || (_cache[45] = [
            createTextVNode("保存", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: zoneForm.value,
          "label-width": "110px"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_row, { gutter: 16 }, {
              default: withCtx(() => [
                createVNode(_component_el_col, { span: 12 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "分区名称",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: zoneForm.value.zone_name,
                          "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((zoneForm.value.zone_name) = $event))
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 12 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "分区类型",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_select, {
                          modelValue: zoneForm.value.zone_type,
                          "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((zoneForm.value.zone_type) = $event)),
                          style: {"width":"100%"}
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createElementBlock(Fragment, null, renderList(zoneTypes, (t) => {
                              return createVNode(_component_el_option, {
                                key: t,
                                label: t,
                                value: t
                              }, null, 8, ["label", "value"])
                            }), 64))
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 8 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, { label: "面积（㎡）" }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input_number, {
                          modelValue: zoneForm.value.zone_area,
                          "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((zoneForm.value.zone_area) = $event)),
                          min: 0,
                          style: {"width":"100%"}
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 8 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, { label: "档口数" }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input_number, {
                          modelValue: zoneForm.value.stall_count,
                          "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((zoneForm.value.stall_count) = $event)),
                          min: 0,
                          style: {"width":"100%"}
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 8 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, { label: "灶台数" }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input_number, {
                          modelValue: zoneForm.value.stove_count,
                          "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((zoneForm.value.stove_count) = $event)),
                          min: 0,
                          style: {"width":"100%"}
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 8 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, { label: "餐位数" }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input_number, {
                          modelValue: zoneForm.value.zone_seat_count,
                          "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((zoneForm.value.zone_seat_count) = $event)),
                          min: 0,
                          style: {"width":"100%"}
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 8 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "状态",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_select, {
                          modelValue: zoneForm.value.zone_status,
                          "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((zoneForm.value.zone_status) = $event)),
                          style: {"width":"100%"}
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_option, {
                              label: "正常",
                              value: "正常"
                            }),
                            createVNode(_component_el_option, {
                              label: "停用",
                              value: "停用"
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model"])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: frameDlg.value,
      "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((frameDlg).value = $event)),
      title: frameTitle.value,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (frameUrl.value)
          ? (openBlock(), createElementBlock("iframe", {
              key: 0,
              src: frameUrl.value,
              class: "frame",
              frameborder: "0"
            }, null, 8, _hoisted_48))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-053fa3ee"]]);

export { Page, Page as default };
