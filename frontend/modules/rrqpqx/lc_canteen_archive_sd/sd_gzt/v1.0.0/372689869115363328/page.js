const { ref, reactive, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, createVNode, withCtx, createTextVNode, Fragment, renderList, withKeys, withDirectives, createBlock, withModifiers, normalizeClass, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "sd-gzt" };
const _hoisted_2 = { class: "page-head" };
const _hoisted_3 = { class: "page-sub" };
const _hoisted_4 = { class: "head-actions" };
const _hoisted_5 = { class: "stat-row" };
const _hoisted_6 = { class: "stat-value" };
const _hoisted_7 = { class: "stat-sub" };
const _hoisted_8 = { class: "stat-value" };
const _hoisted_9 = { class: "stat-sub" };
const _hoisted_10 = { class: "stat-value" };
const _hoisted_11 = { class: "stat-value" };
const _hoisted_12 = { class: "stat-value" };
const _hoisted_13 = { class: "panel" };
const _hoisted_14 = { class: "panel-head" };
const _hoisted_15 = { class: "toolbar" };
const _hoisted_16 = { class: "pager" };
const _hoisted_17 = { class: "panel" };
const _hoisted_18 = { class: "panel-head" };
const _hoisted_19 = { class: "toolbar" };
const _hoisted_20 = { class: "pager" };
const _hoisted_21 = { class: "panel" };
const _hoisted_22 = { class: "panel-head" };
const _hoisted_23 = { class: "panel" };
const _hoisted_24 = { class: "panel-head" };
const _hoisted_25 = { class: "duty-grid" };
const _hoisted_26 = { class: "panel" };
const _hoisted_27 = { class: "panel" };
const _hoisted_28 = { class: "panel-head" };
const _hoisted_29 = ["src"];
const B = 'lc_canteen_archive_sd';
const archiveSize = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Plus, Warning  } = window.ElementPlusIconsVue || {};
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


const stage = ref('archive');
const today = new Date().toISOString().slice(0, 10);
const userName = ref('');
const scopeText = ref('本校口径');

const canteenTypes = ['学校食堂', '分校区食堂', '教学点食堂', '幼儿园食堂'];
const archiveStatuses = ['草稿', '待完善', '已启用', '已停用'];
const mealTimes = ['一餐', '两餐', '三餐', '一餐两点'];

const kpi = reactive({ canteen_cnt: 0, seat_total: 0, diner_total: 0, license_expiring: 0, license_expired: 0, post_vacancy: 0 });
const enabledCnt = computed(() => archives.value.filter(a => a.archive_status === '已启用').length);

const archives = ref([]);
const loading = ref(false);
const archivePage = ref(1);
const archiveTotal = ref(0);
const query = reactive({ canteenType: '', archiveStatus: '', keyword: '' });

const licenses = ref([]);
const licenseLoading = ref(false);
const licenseStatus = ref('临期');
const licensePage = ref(1);
const licenseTotal = ref(0);

const supplies = ref([]);
const shops = ref([]);
const vacancies = ref([]);
const regulations = ref([]);

const editDlg = ref(false);
const saving = ref(false);
const form = ref({});
const frameDlg = ref(false);
const frameUrl = ref('');
const frameTitle = ref('');
function rowsOf(res) { const d = (res && res.data) || res || {}; return d.rows || d.records || (Array.isArray(d) ? d : []) }
function totalOf(res) { const d = (res && res.data) || res || {}; return d.total || rowsOf(res).length }

async function loadKpi() {
  try {
    const res = await request({ url: '/api/lc/data-service/api_sd_overview', method: 'post', data: {} });
    const d = rowsOf(res)[0] || {};
    Object.keys(kpi).forEach(k => { if (d[k] !== undefined && d[k] !== null) kpi[k] = Number(d[k]); });
  } catch (e) { /* 统计失败不阻断页面 */ }
}

async function loadArchive(page = 1) {
  archivePage.value = page;
  loading.value = true;
  try {
    const res = await request({
      url: '/api/lc/data-service/api_sd_archive_page', method: 'post',
      data: { canteenType: query.canteenType || 'ALL', archiveStatus: query.archiveStatus || 'ALL', keyword: query.keyword || 'ALL', pageNum: page, pageSize: archiveSize }
    });
    archives.value = rowsOf(res);
    archiveTotal.value = totalOf(res);
  } finally { loading.value = false; }
}

async function loadLicense(page = 1) {
  licensePage.value = page;
  licenseLoading.value = true;
  try {
    const res = await request({
      url: '/api/lc/data-service/api_sd_license_alert_page', method: 'post',
      data: { status: licenseStatus.value, days: licenseStatus.value === '临期' ? 90 : 0, pageNum: page, pageSize: 10 }
    });
    licenses.value = rowsOf(res);
    licenseTotal.value = totalOf(res);
  } finally { licenseLoading.value = false; }
}

async function loadSupply() {
  const res = await request({ url: '/lowCode/data/' + 'lc_supply_mode_sd' + '/list', method: 'get', params: { pageNum: 1, pageSize: 200 } });
  supplies.value = (res.rows || res.data || []).slice(0, 200);
}
async function loadShop() {
  const res = await request({ url: '/lowCode/data/' + 'lc_school_shop_sd' + '/list', method: 'get', params: { pageNum: 1, pageSize: 200 } });
  shops.value = (res.rows || res.data || []).slice(0, 200);
}
async function loadDuty() {
  const [v, r] = await Promise.all([
    request({ url: '/api/lc/data-service/api_sd_staff_vacancy', method: 'post', data: {} }),
    request({ url: '/lowCode/data/' + 'lc_fs_regulation_sd' + '/list', method: 'get', params: { pageNum: 1, pageSize: 100 } })
  ]);
  vacancies.value = rowsOf(v);
  regulations.value = rowsOf(r).slice(0, 100);
}

function openDetail(row) {
  openPage('食堂档案', B, row.id);
}
function openPage(title, table, id) {
  frameTitle.value = title;
  frameUrl.value = '/dynamic/' + table + '/list' + (id ? '?id=' + id : '');
  frameDlg.value = true;
}
function openEdit(row) {
  form.value = row ? { ...row } : { canteen_type: '学校食堂', archive_status: '草稿', meal_times: '三餐' };
  editDlg.value = true;
}
async function save() {
  const f = form.value;
  if (!f.canteen_name || !f.school_name || !f.address || !f.duty_person || !f.duty_phone) { ElMessage.warning('请填写食堂名称、学校、地址、责任人与电话'); return }
  saving.value = true;
  try {
    const body = { ...f };
    const res = f.id
      ? await request({ url: '/lowCode/data/' + B + '/' + f.id, method: 'put', data: body })
      : await request({ url: '/lowCode/data/' + B, method: 'post', data: body });
    if (res.code !== 200) throw new Error(res.msg || '保存失败')
    ElMessage.success('已保存');
    editDlg.value = false;
    await Promise.all([loadArchive(archivePage.value), loadKpi()]);
  } catch (e) { ElMessage.error(e.message || '保存失败'); } finally { saving.value = false; }
}
async function renewLicense(row) {
  try {
    await ElMessageBox.confirm('确认已办理 ' + row.license_name + ' 换证？旧证将标记为已换证。', '换证确认', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/lc_canteen_license_sd/' + row.id, method: 'put', data: { license_status: '已换证' } });
    if (res.code !== 200) throw new Error(res.msg || '操作失败')
    ElMessage.success('已标记换证');
    await Promise.all([loadLicense(licensePage.value), loadKpi()]);
  } catch (e) { if (e !== 'cancel') ElMessage.error(e.message || '操作失败'); }
}
function licenseRowClass({ row }) { return row.days_left < 0 ? 'row-danger' : (row.days_left <= 30 ? 'row-warn' : '') }

onMounted(async () => {
  try {
    const u = JSON.parse(localStorage.getItem('userInfo') || '{}');
    userName.value = u.nickName || u.userName || '';
  } catch (e) { /* ignore */ }
  await Promise.all([loadKpi(), loadArchive(1), loadLicense(1), loadSupply(), loadShop(), loadDuty()]);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_link = resolveComponent("el-link");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", null, [
        _cache[37] || (_cache[37] = createElementVNode("div", { class: "page-title" }, "食堂档案与资质总览", -1)),
        createElementVNode("div", _hoisted_3, toDisplayString(userName.value) + " · " + toDisplayString(scopeText.value) + " · " + toDisplayString(unref(today)), 1)
      ]),
      createElementVNode("div", _hoisted_4, [
        createVNode(_component_el_button, {
          icon: unref(Plus),
          onClick: _cache[0] || (_cache[0] = $event => (openEdit(null)))
        }, {
          default: withCtx(() => [...(_cache[38] || (_cache[38] = [
            createTextVNode("新增食堂", -1)
          ]))]),
          _: 1
        }, 8, ["icon"]),
        createVNode(_component_el_button, {
          type: "primary",
          icon: unref(Warning),
          onClick: _cache[1] || (_cache[1] = $event => (stage.value='license'))
        }, {
          default: withCtx(() => [
            createTextVNode("证照预警 " + toDisplayString(kpi.license_expiring + kpi.license_expired), 1)
          ]),
          _: 1
        }, 8, ["icon"])
      ])
    ]),
    createElementVNode("div", _hoisted_5, [
      createElementVNode("div", {
        class: "stat-card blue",
        onClick: _cache[2] || (_cache[2] = $event => (stage.value='archive'))
      }, [
        _cache[39] || (_cache[39] = createElementVNode("div", { class: "stat-label" }, "食堂总数", -1)),
        createElementVNode("div", _hoisted_6, toDisplayString(kpi.canteen_cnt), 1),
        createElementVNode("div", _hoisted_7, "已启用 " + toDisplayString(enabledCnt.value) + " 个", 1)
      ]),
      createElementVNode("div", {
        class: "stat-card cyan",
        onClick: _cache[3] || (_cache[3] = $event => (stage.value='archive'))
      }, [
        _cache[40] || (_cache[40] = createElementVNode("div", { class: "stat-label" }, "餐位总数", -1)),
        createElementVNode("div", _hoisted_8, toDisplayString(kpi.seat_total), 1),
        createElementVNode("div", _hoisted_9, "最大供餐 " + toDisplayString(kpi.diner_total) + " 人", 1)
      ]),
      createElementVNode("div", {
        class: "stat-card orange",
        onClick: _cache[4] || (_cache[4] = $event => (stage.value='license'))
      }, [
        _cache[41] || (_cache[41] = createElementVNode("div", { class: "stat-label" }, "证照临期", -1)),
        createElementVNode("div", _hoisted_10, toDisplayString(kpi.license_expiring), 1),
        _cache[42] || (_cache[42] = createElementVNode("div", { class: "stat-sub" }, "90 天内到期", -1))
      ]),
      createElementVNode("div", {
        class: "stat-card red",
        onClick: _cache[5] || (_cache[5] = $event => (stage.value='license'))
      }, [
        _cache[43] || (_cache[43] = createElementVNode("div", { class: "stat-label" }, "证照过期", -1)),
        createElementVNode("div", _hoisted_11, toDisplayString(kpi.license_expired), 1),
        _cache[44] || (_cache[44] = createElementVNode("div", { class: "stat-sub" }, "限制下单与供餐", -1))
      ]),
      createElementVNode("div", {
        class: "stat-card green",
        onClick: _cache[6] || (_cache[6] = $event => (stage.value='duty'))
      }, [
        _cache[45] || (_cache[45] = createElementVNode("div", { class: "stat-label" }, "岗位空缺", -1)),
        createElementVNode("div", _hoisted_12, toDisplayString(kpi.post_vacancy), 1),
        _cache[46] || (_cache[46] = createElementVNode("div", { class: "stat-sub" }, "学校数", -1))
      ])
    ]),
    createVNode(_component_el_tabs, {
      modelValue: stage.value,
      "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((stage).value = $event)),
      class: "stage-tabs"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_tab_pane, {
          label: "食堂档案",
          name: "archive"
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_13, [
              createElementVNode("div", _hoisted_14, [
                _cache[48] || (_cache[48] = createElementVNode("span", null, "食堂档案", -1)),
                createElementVNode("div", _hoisted_15, [
                  createVNode(_component_el_select, {
                    modelValue: query.canteenType,
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((query.canteenType) = $event)),
                    size: "small",
                    clearable: "",
                    placeholder: "食堂类型",
                    style: {"width":"140px"},
                    onChange: _cache[8] || (_cache[8] = $event => (loadArchive(1)))
                  }, {
                    default: withCtx(() => [
                      (openBlock(), createElementBlock(Fragment, null, renderList(canteenTypes, (t) => {
                        return createVNode(_component_el_option, {
                          key: t,
                          label: t,
                          value: t
                        }, null, 8, ["label", "value"])
                      }), 64))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createVNode(_component_el_select, {
                    modelValue: query.archiveStatus,
                    "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((query.archiveStatus) = $event)),
                    size: "small",
                    clearable: "",
                    placeholder: "档案状态",
                    style: {"width":"120px"},
                    onChange: _cache[10] || (_cache[10] = $event => (loadArchive(1)))
                  }, {
                    default: withCtx(() => [
                      (openBlock(), createElementBlock(Fragment, null, renderList(archiveStatuses, (s) => {
                        return createVNode(_component_el_option, {
                          key: s,
                          label: s,
                          value: s
                        }, null, 8, ["label", "value"])
                      }), 64))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createVNode(_component_el_input, {
                    modelValue: query.keyword,
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((query.keyword) = $event)),
                    size: "small",
                    placeholder: "食堂/学校名称",
                    style: {"width":"180px"},
                    clearable: "",
                    onKeyup: _cache[12] || (_cache[12] = withKeys($event => (loadArchive(1)), ["enter"]))
                  }, null, 8, ["modelValue"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    onClick: _cache[13] || (_cache[13] = $event => (loadArchive(1)))
                  }, {
                    default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                      createTextVNode("查询", -1)
                    ]))]),
                    _: 1
                  })
                ])
              ]),
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: archives.value,
                size: "small",
                height: "420",
                onRowClick: openDetail
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "canteen_name",
                    label: "食堂名称",
                    "min-width": "150",
                    "show-overflow-tooltip": ""
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_link, {
                        type: "primary",
                        onClick: withModifiers($event => (openDetail(row)), ["stop"])
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(row.canteen_name), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "school_name",
                    label: "学校",
                    "min-width": "140",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "canteen_type",
                    label: "类型",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "seat_count",
                    label: "餐位",
                    width: "80",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "max_diners",
                    label: "供餐人数",
                    width: "100",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "duty_person",
                    label: "责任人",
                    width: "100"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "archive_status",
                    label: "状态",
                    width: "90"
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_tag, {
                        size: "small",
                        effect: "plain",
                        type: row.archive_status === '已启用' ? 'success' : (row.archive_status === '已停用' ? 'info' : 'warning')
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(row.archive_status), 1)
                        ]),
                        _: 2
                      }, 1032, ["type"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "操作",
                    width: "130",
                    fixed: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        onClick: withModifiers($event => (openDetail(row)), ["stop"])
                      }, {
                        default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                          createTextVNode("查看", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"]),
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        onClick: withModifiers($event => (openEdit(row)), ["stop"])
                      }, {
                        default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                          createTextVNode("编辑", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, loading.value]
              ]),
              createElementVNode("div", _hoisted_16, [
                createVNode(_component_el_pagination, {
                  "current-page": archivePage.value,
                  "onUpdate:currentPage": _cache[14] || (_cache[14] = $event => ((archivePage).value = $event)),
                  "page-size": archiveSize,
                  total: archiveTotal.value,
                  layout: "total, prev, pager, next",
                  small: "",
                  onCurrentChange: loadArchive
                }, null, 8, ["current-page", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_tab_pane, {
          label: "证照预警",
          name: "license"
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_17, [
              createElementVNode("div", _hoisted_18, [
                _cache[53] || (_cache[53] = createElementVNode("span", null, "证照预警", -1)),
                createElementVNode("div", _hoisted_19, [
                  createVNode(_component_el_radio_group, {
                    modelValue: licenseStatus.value,
                    "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((licenseStatus).value = $event)),
                    size: "small",
                    onChange: _cache[16] || (_cache[16] = $event => (loadLicense(1)))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_radio_button, { label: "临期" }, {
                        default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                          createTextVNode("临期", -1)
                        ]))]),
                        _: 1
                      }),
                      createVNode(_component_el_radio_button, { label: "已过期" }, {
                        default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                          createTextVNode("已过期", -1)
                        ]))]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ])
              ]),
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: licenses.value,
                size: "small",
                height: "420",
                "row-class-name": licenseRowClass
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "license_name",
                    label: "证照名称",
                    "min-width": "150",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "canteen_name",
                    label: "所属食堂",
                    "min-width": "140",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "expire_date",
                    label: "有效期至",
                    width: "120"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "days_left",
                    label: "剩余天数",
                    width: "100",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: normalizeClass(row.days_left < 0 ? 'danger-text' : (row.days_left <= 30 ? 'warn-text' : ''))
                      }, toDisplayString(row.days_left), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "license_status",
                    label: "状态",
                    width: "100"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "操作",
                    width: "170",
                    fixed: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        onClick: $event => (openPage('食堂证照', 'lc_canteen_license_sd', row.id))
                      }, {
                        default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                          createTextVNode("查看", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"]),
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        onClick: $event => (renewLicense(row))
                      }, {
                        default: withCtx(() => [...(_cache[55] || (_cache[55] = [
                          createTextVNode("标记换证", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, licenseLoading.value]
              ]),
              createElementVNode("div", _hoisted_20, [
                createVNode(_component_el_pagination, {
                  "current-page": licensePage.value,
                  "onUpdate:currentPage": _cache[17] || (_cache[17] = $event => ((licensePage).value = $event)),
                  "page-size": 10,
                  total: licenseTotal.value,
                  layout: "total, prev, pager, next",
                  small: "",
                  onCurrentChange: loadLicense
                }, null, 8, ["current-page", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_tab_pane, {
          label: "供餐模式",
          name: "supply"
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", _hoisted_22, [
                _cache[57] || (_cache[57] = createElementVNode("span", null, "供餐模式与承包委托", -1)),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: _cache[18] || (_cache[18] = $event => (openPage('供餐模式与承包委托', 'lc_supply_mode_sd', null)))
                }, {
                  default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                    createTextVNode("进入维护", -1)
                  ]))]),
                  _: 1
                })
              ]),
              createVNode(_component_el_table, {
                data: supplies.value,
                size: "small",
                height: "420"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "canteen_name",
                    label: "食堂",
                    "min-width": "140",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "school_name",
                    label: "学校",
                    "min-width": "140",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "supply_mode",
                    label: "供餐模式",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "operate_unit",
                    label: "经营单位",
                    "min-width": "160",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "contract_end",
                    label: "合同结束",
                    width: "120"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "mode_status",
                    label: "状态",
                    width: "100"
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_tag, {
                        size: "small",
                        effect: "plain",
                        type: row.mode_status === '临期预警' ? 'warning' : (row.mode_status === '已终止' ? 'info' : 'success')
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(row.mode_status), 1)
                        ]),
                        _: 2
                      }, 1032, ["type"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_tab_pane, {
          label: "校内经营",
          name: "shop"
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_23, [
              createElementVNode("div", _hoisted_24, [
                _cache[59] || (_cache[59] = createElementVNode("span", null, "校内食品经营单位", -1)),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: _cache[19] || (_cache[19] = $event => (openPage('校内食品经营单位', 'lc_school_shop_sd', null)))
                }, {
                  default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                    createTextVNode("进入维护", -1)
                  ]))]),
                  _: 1
                })
              ]),
              createVNode(_component_el_table, {
                data: shops.value,
                size: "small",
                height: "420"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "shop_name",
                    label: "经营单位",
                    "min-width": "160",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "shop_type",
                    label: "类型",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "license_no",
                    label: "许可证号",
                    width: "150"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "ban_check",
                    label: "禁售比对",
                    width: "110"
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_tag, {
                        size: "small",
                        type: row.ban_check === '存在禁售' ? 'danger' : 'success',
                        effect: "plain"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(row.ban_check), 1)
                        ]),
                        _: 2
                      }, 1032, ["type"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "last_check_result",
                    label: "最近检查",
                    width: "100"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "shop_status",
                    label: "经营状态",
                    width: "100"
                  })
                ]),
                _: 1
              }, 8, ["data"])
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_tab_pane, {
          label: "责任与制度",
          name: "duty"
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_25, [
              createElementVNode("div", _hoisted_26, [
                _cache[60] || (_cache[60] = createElementVNode("div", { class: "panel-head" }, [
                  createElementVNode("span", null, "岗位空缺学校"),
                  createElementVNode("span", { class: "hint" }, "总监与安全员未配齐")
                ], -1)),
                createVNode(_component_el_table, {
                  data: vacancies.value,
                  size: "small",
                  height: "300"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "school_name",
                      label: "学校",
                      "min-width": "140",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "post_type",
                      label: "岗位",
                      width: "110"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "vacancy_cnt",
                      label: "空缺数",
                      width: "80",
                      align: "right"
                    })
                  ]),
                  _: 1
                }, 8, ["data"])
              ]),
              createElementVNode("div", _hoisted_27, [
                createElementVNode("div", _hoisted_28, [
                  _cache[62] || (_cache[62] = createElementVNode("span", null, "食品安全制度", -1)),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    onClick: _cache[20] || (_cache[20] = $event => (openPage('食品安全制度', 'lc_fs_regulation_sd', null)))
                  }, {
                    default: withCtx(() => [...(_cache[61] || (_cache[61] = [
                      createTextVNode("进入维护", -1)
                    ]))]),
                    _: 1
                  })
                ]),
                createVNode(_component_el_table, {
                  data: regulations.value,
                  size: "small",
                  height: "300"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "reg_name",
                      label: "制度名称",
                      "min-width": "170",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "reg_type",
                      label: "类别",
                      width: "130"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "version_no",
                      label: "版本",
                      width: "80"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "publish_status",
                      label: "状态",
                      width: "90"
                    })
                  ]),
                  _: 1
                }, 8, ["data"])
              ])
            ])
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: editDlg.value,
      "onUpdate:modelValue": _cache[35] || (_cache[35] = $event => ((editDlg).value = $event)),
      title: form.value.id ? '编辑食堂档案' : '新增食堂档案',
      width: "90%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[34] || (_cache[34] = $event => (editDlg.value = false))
        }, {
          default: withCtx(() => [...(_cache[63] || (_cache[63] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: saving.value,
          onClick: save
        }, {
          default: withCtx(() => [...(_cache[64] || (_cache[64] = [
            createTextVNode("保存", -1)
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
                createVNode(_component_el_col, { span: 8 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "食堂名称",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.value.canteen_name,
                          "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((form.value.canteen_name) = $event)),
                          placeholder: "如 第一中学一号食堂"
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
                      label: "学校名称",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.value.school_name,
                          "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((form.value.school_name) = $event))
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 8 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, { label: "所属校区" }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.value.campus,
                          "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((form.value.campus) = $event))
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
                      label: "食堂类型",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_select, {
                          modelValue: form.value.canteen_type,
                          "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((form.value.canteen_type) = $event)),
                          style: {"width":"100%"}
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createElementBlock(Fragment, null, renderList(canteenTypes, (t) => {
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
                    createVNode(_component_el_form_item, { label: "餐位数" }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input_number, {
                          modelValue: form.value.seat_count,
                          "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((form.value.seat_count) = $event)),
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
                    createVNode(_component_el_form_item, { label: "最大供餐人数" }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input_number, {
                          modelValue: form.value.max_diners,
                          "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((form.value.max_diners) = $event)),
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
                      label: "供餐餐次",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_select, {
                          modelValue: form.value.meal_times,
                          "onUpdate:modelValue": _cache[28] || (_cache[28] = $event => ((form.value.meal_times) = $event)),
                          style: {"width":"100%"}
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createElementBlock(Fragment, null, renderList(mealTimes, (m) => {
                              return createVNode(_component_el_option, {
                                key: m,
                                label: m,
                                value: m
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
                    createVNode(_component_el_form_item, {
                      label: "食品安全责任人",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.value.duty_person,
                          "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((form.value.duty_person) = $event))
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
                      label: "责任人电话",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.value.duty_phone,
                          "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((form.value.duty_phone) = $event))
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 16 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "食堂地址",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.value.address,
                          "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((form.value.address) = $event))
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
                      label: "档案状态",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_select, {
                          modelValue: form.value.archive_status,
                          "onUpdate:modelValue": _cache[32] || (_cache[32] = $event => ((form.value.archive_status) = $event)),
                          style: {"width":"100%"}
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createElementBlock(Fragment, null, renderList(archiveStatuses, (s) => {
                              return createVNode(_component_el_option, {
                                key: s,
                                label: s,
                                value: s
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
                createVNode(_component_el_col, { span: 24 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, { label: "变更说明" }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.value.change_note,
                          "onUpdate:modelValue": _cache[33] || (_cache[33] = $event => ((form.value.change_note) = $event)),
                          type: "textarea",
                          rows: 2,
                          placeholder: "修改面积、餐位、供餐人数、餐次等关键项时必填"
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
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: frameDlg.value,
      "onUpdate:modelValue": _cache[36] || (_cache[36] = $event => ((frameDlg).value = $event)),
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
            }, null, 8, _hoisted_29))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-7879cbd6"]]);

export { Page, Page as default };
