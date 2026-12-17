const { ref, reactive, onMounted, computed, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, withModifiers, createTextVNode, createCommentVNode, toDisplayString, normalizeClass, normalizeStyle, unref  } = window.__HC_VUE__ || {};
import * as vant from '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "mobile-list-container" };
const _hoisted_2 = { class: "ml-topbar" };
const _hoisted_3 = { class: "custom-title" };
const _hoisted_4 = { class: "custom-label" };
const _hoisted_5 = { class: "custom-label" };
const _hoisted_6 = { class: "custom-label" };
const _hoisted_7 = { class: "ml-drawer-head" };
const _hoisted_8 = { class: "ml-cat-list" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "ml-cat-empty"
};
const _hoisted_11 = { class: "ml-drawer-head" };
const _hoisted_12 = { class: "ml-adv-body" };
const _hoisted_13 = { class: "ml-adv-field" };
const _hoisted_14 = { class: "ml-adv-field" };
const _hoisted_15 = { class: "ml-adv-field" };
const _hoisted_16 = { class: "ml-adv-actions" };
const tableName = 'lc_complaint_gz';
const modelId = '372699971436285952';
// 默认无权，权限加载完成后再显示按钮

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
const DynamicRenderer = window.DynamicRenderer || (window.__HC_VUE__ ? window.__HC_VUE__.resolveComponent("DynamicRenderer") : "DynamicRenderer");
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


const metadataStore = useMetadataStore();
const dataList = ref([]);
const loading = ref(false);
const finished = ref(false);
const refreshing = ref(false);
const queryParams = reactive({
  complaint_no: '',
  source: '',
  target: '',
  anonymous: '',
  handle_status: '',
  pageNum: 1,
  pageSize: 20
});

// 通用工具：把树形选项展平（分类抽屉 / 选择器共用）
const flattenOptions = (list, depth) => {
  const out = [];
  (list || []).forEach(n => {
    out.push({ id: n.id, label: n.name || n.label || n.id, _depth: depth || 0 });
    if (n.children && n.children.length) out.push(...flattenOptions(n.children, (depth || 0) + 1));
  });
  return out;
};


const sourceOptions = ref([]);
const category_idOptions = ref([]);
const anonymousOptions = ref([]);
const handle_statusOptions = ref([]);

const showDetail = ref(false);
const currentId = ref(null);
const formMode = ref('view');

const modelPerm = reactive({
  loaded: false,
  canList: 0,
  canView: 0,
  canAdd: 0,
  canEdit: 0,
  canDelete: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      Object.keys(modelPerm).forEach((key) => {
        if (key === 'loaded') return;
        if (res.data[key] !== undefined && res.data[key] !== null) {
          modelPerm[key] = Number(res.data[key]) === 1 ? 1 : 0;
        }
      });
      if (res.data.canList == null) {
        modelPerm.canList = Number(res.data.canView) === 1 ? 1 : 0;
      }
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerm.loaded = true;
  }
};

const confirmVisible = ref(false);
const confirmMsg = ref('');
const confirmAction = ref(null);

onMounted(async () => {
  const appId = sessionStorage.getItem('App-Id');
  sourceOptions.value = [{"id":"小程序","label":"小程序","name":"小程序"},{"id":"二维码","label":"二维码","name":"二维码"},{"id":"电话","label":"电话","name":"电话"},{"id":"意见箱","label":"意见箱","name":"意见箱"}];
  metadataStore.getCategoryTree(tableName + '_category_id', appId).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group'].includes('cascader')) {
      category_idOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      category_idOptions.value = data || [];
    }
  });
  anonymousOptions.value = [{"id":"是","label":"是","name":"是"},{"id":"否","label":"否","name":"否"}];
  handle_statusOptions.value = [{"id":"待受理","label":"待受理","name":"待受理"},{"id":"办理中","label":"办理中","name":"办理中"},{"id":"已回复","label":"已回复","name":"已回复"},{"id":"已归档","label":"已归档","name":"已归档"}];
  await loadModelPermission();
  onRefresh();
});

/** 收集请求参数：空值不下发，范围字段拼为 begin,end */
const buildQueryParams = () => {
  const params = { pageNum: queryParams.pageNum, pageSize: queryParams.pageSize };
  if (queryParams.complaint_no !== '' && queryParams.complaint_no != null) params.complaint_no = queryParams.complaint_no;
  if (queryParams.source !== '' && queryParams.source != null) params.source = queryParams.source;
  if (queryParams.target !== '' && queryParams.target != null) params.target = queryParams.target;
  if (queryParams.anonymous !== '' && queryParams.anonymous != null) params.anonymous = queryParams.anonymous;
  if (queryParams.handle_status !== '' && queryParams.handle_status != null) params.handle_status = queryParams.handle_status;
  return params;
};

const onLoad = async () => {
  loading.value = true;
  if (queryParams.pageNum === 1) {
    dataList.value = [];
    refreshing.value = false;
  }
  try {
    const res = await request({ url: `/lowCode/data/${tableName}/list`, method: 'get', params: buildQueryParams() });
    if (res.code === 200) {
      dataList.value.push(...res.rows);
      if (dataList.value.length >= (res.total || 0)) finished.value = true;
      queryParams.pageNum++;
    }
  } finally {
    loading.value = false;
  }
};

const onSearch = () => {
  onRefresh();
};

const onRefresh = () => {
  // 已有请求在加载中（如首次 van-list 自动加载）时跳过，避免并发重复请求
  if (loading.value) {
    refreshing.value = false;
    return;
  }
  queryParams.pageNum = 1;
  finished.value = false;
  loading.value = true;
  onLoad();
};

const catDrawerVisible = ref(false);
const flatTreeOptions = computed(() => flattenOptions(sourceOptions.value));
const selectCat = (id) => {
  queryParams.source = id;
  catDrawerVisible.value = false;
  onRefresh();
};

const advDrawerVisible = ref(false);
const showAnonymousPicker = ref(false);
const pickerColumnsAnonymous = computed(() => flattenOptions(anonymousOptions.value).map(o => ({ text: o.label, value: o.id })));
const showHandleStatusPicker = ref(false);
const pickerColumnsHandleStatus = computed(() => flattenOptions(handle_statusOptions.value).map(o => ({ text: o.label, value: o.id })));
const applyAdvanced = () => {
  advDrawerVisible.value = false;
  onRefresh();
};
const resetAdvanced = () => {
  queryParams.target = '';
  queryParams.anonymous = '';
  queryParams.handle_status = '';
};


const handleAdd = () => {
  if (!modelPerm.loaded || modelPerm.canAdd !== 1) {
    vant.showToast('没有新增权限');
    return;
  }
  currentId.value = null;
  formMode.value = 'add';
  showDetail.value = true;
};

const handleView = (item) => {
  if (!modelPerm.loaded || modelPerm.canView !== 1) {
    vant.showToast('没有查看详情权限');
    return;
  }
  currentId.value = item.id;
  formMode.value = 'view';
  showDetail.value = true;
};

/** 详情弹窗内切换表单模式（如详情页点「编辑」） */
const handleSwitchMode = (mode) => {
  formMode.value = mode;
};

const handleUpdate = (item) => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    vant.showToast('没有修改权限');
    return;
  }
  currentId.value = item.id;
  formMode.value = 'edit';
  showDetail.value = true;
};

const handleDelete = (item) => {
  if (!modelPerm.loaded || modelPerm.canDelete !== 1) {
    vant.showToast('没有删除权限');
    return;
  }
  confirmMsg.value = '确定要删除该数据吗？';
  confirmAction.value = async () => {
    const res = await request({ url: `/lowCode/data/${tableName}/${item.id}`, method: 'delete' });
    if (res.code === 200) {
      const success = vant.showSuccessToast || vant.showToast || (vant.Toast ? vant.Toast.success : null);
      if (success) success('删除成功');
      onRefresh();
    }
  };
  confirmVisible.value = true;
};



const onConfirmAction = () => {
  if (confirmAction.value) confirmAction.value();
};

const handleSuccess = () => {
  showDetail.value = false;
  onRefresh();
};

const getFormPath = () => {
  const path = `/dynamic/${tableName}/form`;
  const appId = sessionStorage.getItem('App-Id');
  const base = appId ? `/app/${appId}` : '';
  return `${base}/mobile${path}`;
};

const getLabel = (options, value) => {
  if (!options || !Array.isArray(options) || value === undefined || value === null) return value;
  const findItem = (list, val) => {
    for (const item of list) {
      if (String(item.id) === String(val)) return item;
      if (item.children && item.children.length > 0) {
        const found = findItem(item.children, val);
        if (found) return found;
      }
    }
    return null;
  };
  const item = findItem(options, value);
  return item ? item.name : value;
};

return (_ctx, _cache) => {
  const _component_van_search = resolveComponent("van-search");
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_cell = resolveComponent("van-cell");
  const _component_van_list = resolveComponent("van-list");
  const _component_van_pull_refresh = resolveComponent("van-pull-refresh");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_dialog = resolveComponent("van-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createVNode(_component_van_search, {
        modelValue: queryParams.complaint_no,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((queryParams.complaint_no) = $event)),
        placeholder: "请输入投诉编号",
        onSearch: onSearch
      }, null, 8, ["modelValue"]),
      createElementVNode("div", {
        class: "ml-topbar-btn",
        onClick: _cache[1] || (_cache[1] = $event => (catDrawerVisible.value = true))
      }, [
        createVNode(_component_van_icon, { name: "apps-o" }),
        _cache[23] || (_cache[23] = createElementVNode("span", null, "分类", -1))
      ]),
      createElementVNode("div", {
        class: "ml-topbar-btn",
        onClick: _cache[2] || (_cache[2] = $event => (advDrawerVisible.value = true))
      }, [
        createVNode(_component_van_icon, { name: "filter-o" }),
        _cache[24] || (_cache[24] = createElementVNode("span", null, "筛选", -1))
      ])
    ]),
    createVNode(_component_van_pull_refresh, {
      modelValue: refreshing.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((refreshing).value = $event)),
      onRefresh: onRefresh
    }, {
      default: withCtx(() => [
        createVNode(_component_van_list, {
          loading: loading.value,
          "onUpdate:loading": _cache[4] || (_cache[4] = $event => ((loading).value = $event)),
          finished: finished.value,
          "finished-text": "没有更多了",
          onLoad: onLoad
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(dataList.value, (item) => {
              return (openBlock(), createBlock(_component_van_cell, {
                key: item.id,
                class: "list-item",
                onClick: $event => (handleView(item))
              }, {
                title: withCtx(() => [
                  createElementVNode("span", _hoisted_3, toDisplayString(item.complaint_no || '业务单据'), 1)
                ]),
                label: withCtx(() => [
                  createElementVNode("div", _hoisted_4, "投诉来源: " + toDisplayString(getLabel(sourceOptions.value, item.source) || '无'), 1),
                  createElementVNode("div", _hoisted_5, "投诉人: " + toDisplayString(item.complainant || '无'), 1),
                  createElementVNode("div", _hoisted_6, "投诉对象: " + toDisplayString(item.target || '无'), 1)
                ]),
                value: withCtx(() => [
                  createElementVNode("div", {
                    class: "item-ops",
                    onClick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
                  }, [
                    (modelPerm.canEdit === 1)
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 0,
                          size: "mini",
                          type: "primary",
                          plain: "",
                          onClick: $event => (handleUpdate(item))
                        }, {
                          default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : createCommentVNode("", true),
                    (modelPerm.canDelete === 1)
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 1,
                          size: "mini",
                          type: "danger",
                          plain: "",
                          onClick: $event => (handleDelete(item))
                        }, {
                          default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : createCommentVNode("", true)
                  ])
                ]),
                _: 2
              }, 1032, ["onClick"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["loading", "finished"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    (modelPerm.canAdd === 1)
      ? (openBlock(), createBlock(_component_van_button, {
          key: 0,
          icon: "plus",
          type: "primary",
          round: "",
          class: "add-btn",
          onClick: handleAdd
        }))
      : createCommentVNode("", true),
    createVNode(_component_van_popup, {
      show: catDrawerVisible.value,
      "onUpdate:show": _cache[8] || (_cache[8] = $event => ((catDrawerVisible).value = $event)),
      position: "left",
      style: { width: '78%', height: '100%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_7, [
          _cache[27] || (_cache[27] = createElementVNode("span", null, "分类筛选", -1)),
          createVNode(_component_van_icon, {
            name: "cross",
            onClick: _cache[6] || (_cache[6] = $event => (catDrawerVisible.value = false))
          })
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("div", {
            class: normalizeClass(["ml-cat-item", { active: queryParams.source === '' }]),
            onClick: _cache[7] || (_cache[7] = $event => (selectCat('')))
          }, "全部", 2),
          (openBlock(true), createElementBlock(Fragment, null, renderList(flatTreeOptions.value, (cat) => {
            return (openBlock(), createElementBlock("div", {
              key: cat.id,
              class: normalizeClass(["ml-cat-item", { active: String(queryParams.source) === String(cat.id) }]),
              style: normalizeStyle({ paddingLeft: (14 + cat._depth * 16) + 'px' }),
              onClick: $event => (selectCat(cat.id))
            }, toDisplayString(cat.label), 15, _hoisted_9))
          }), 128)),
          (!flatTreeOptions.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_10, "暂无分类数据"))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: advDrawerVisible.value,
      "onUpdate:show": _cache[19] || (_cache[19] = $event => ((advDrawerVisible).value = $event)),
      position: "right",
      style: { width: '86%', height: '100%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_11, [
          _cache[28] || (_cache[28] = createElementVNode("span", null, "高级查询", -1)),
          createVNode(_component_van_icon, {
            name: "cross",
            onClick: _cache[9] || (_cache[9] = $event => (advDrawerVisible.value = false))
          })
        ]),
        createElementVNode("div", _hoisted_12, [
          createElementVNode("div", _hoisted_13, [
            _cache[29] || (_cache[29] = createElementVNode("div", { class: "ml-adv-label" }, "投诉对象", -1)),
            createVNode(_component_van_field, {
              modelValue: queryParams.target,
              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((queryParams.target) = $event)),
              placeholder: "请输入投诉对象"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_14, [
            _cache[30] || (_cache[30] = createElementVNode("div", { class: "ml-adv-label" }, "是否匿名", -1)),
            createVNode(_component_van_field, {
              "model-value": getLabel(anonymousOptions.value, queryParams.anonymous),
              readonly: "",
              "is-link": "",
              placeholder: "请选择是否匿名",
              onClick: _cache[11] || (_cache[11] = $event => (showAnonymousPicker.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showAnonymousPicker.value,
            "onUpdate:show": _cache[14] || (_cache[14] = $event => ((showAnonymousPicker).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_picker, {
                columns: pickerColumnsAnonymous.value,
                title: '选择是否匿名',
                onConfirm: _cache[12] || (_cache[12] = (val) => { queryParams.anonymous = val.selectedValues[0]; showAnonymousPicker.value = false; }),
                onCancel: _cache[13] || (_cache[13] = $event => (showAnonymousPicker.value = false))
              }, null, 8, ["columns"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_15, [
            _cache[31] || (_cache[31] = createElementVNode("div", { class: "ml-adv-label" }, "办理状态", -1)),
            createVNode(_component_van_field, {
              "model-value": getLabel(handle_statusOptions.value, queryParams.handle_status),
              readonly: "",
              "is-link": "",
              placeholder: "请选择办理状态",
              onClick: _cache[15] || (_cache[15] = $event => (showHandleStatusPicker.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showHandleStatusPicker.value,
            "onUpdate:show": _cache[18] || (_cache[18] = $event => ((showHandleStatusPicker).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_picker, {
                columns: pickerColumnsHandleStatus.value,
                title: '选择办理状态',
                onConfirm: _cache[16] || (_cache[16] = (val) => { queryParams.handle_status = val.selectedValues[0]; showHandleStatusPicker.value = false; }),
                onCancel: _cache[17] || (_cache[17] = $event => (showHandleStatusPicker.value = false))
              }, null, 8, ["columns"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_16, [
            createVNode(_component_van_button, {
              block: "",
              plain: "",
              onClick: resetAdvanced
            }, {
              default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                createTextVNode("重置", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_button, {
              block: "",
              type: "primary",
              onClick: applyAdvanced
            }, {
              default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                createTextVNode("查询", -1)
              ]))]),
              _: 1
            })
          ])
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: showDetail.value,
      "onUpdate:show": _cache[21] || (_cache[21] = $event => ((showDetail).value = $event)),
      position: "right",
      style: { width: '100%', height: '100%' }
    }, {
      default: withCtx(() => [
        (showDetail.value)
          ? (openBlock(), createBlock(unref(DynamicRenderer), {
              key: 0,
              path: getFormPath(),
              id: currentId.value,
              mode: formMode.value,
              onSuccess: handleSuccess,
              onCancel: _cache[20] || (_cache[20] = $event => (showDetail.value = false)),
              onSwitchMode: handleSwitchMode
            }, null, 8, ["path", "id", "mode"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_dialog, {
      show: confirmVisible.value,
      "onUpdate:show": _cache[22] || (_cache[22] = $event => ((confirmVisible).value = $event)),
      title: "提示",
      message: confirmMsg.value,
      "show-cancel-button": "",
      onConfirm: onConfirmAction
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-05db9df6"]]);

export { Page, Page as default };
