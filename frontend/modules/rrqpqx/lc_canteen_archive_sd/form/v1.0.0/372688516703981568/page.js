const { computed, ref, reactive, onMounted, watch, resolveComponent, openBlock, createElementBlock, createVNode, createSlots, withCtx, toDisplayString, createBlock, Fragment, renderList, createTextVNode, createCommentVNode, createElementVNode  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "lc-form-wrapper" };
const _hoisted_2 = { class: "card-header" };
const _hoisted_3 = { class: "header-ops" };
const _hoisted_4 = { key: 0 };
const _hoisted_5 = { key: 0 };
const _hoisted_6 = { key: 0 };
const _hoisted_7 = { key: 0 };
const _hoisted_8 = { key: 0 };
const _hoisted_9 = { key: 0 };
const _hoisted_10 = { key: 0 };
const _hoisted_11 = { key: 0 };
const _hoisted_12 = { key: 0 };
const _hoisted_13 = { key: 0 };
const _hoisted_14 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_15 = { key: 0 };
const _hoisted_16 = { key: 0 };
const _hoisted_17 = { key: 0 };
const _hoisted_18 = { key: 0 };
const _hoisted_19 = { key: 0 };
const _hoisted_20 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_21 = {
  key: 0,
  class: "form-footer-actions"
};

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined },
  mode: { type: String, default: undefined } // add, edit, view, audit, copy
},
  emits: ['success', 'cancel', 'switch-mode'],
  setup(__props, { emit: __emit }) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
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

const props = __props;

const route = useRoute();
const router = useRouter();
const emit = __emit;

const normalizePageMode = (mode) => {
  const m = (mode ?? '').toString().toLowerCase().trim();
  if (['edit', 'update', 'modify'].includes(m)) return 'edit';
  if (['add', 'create', 'new'].includes(m)) return 'add';
  if (['copy', 'clone'].includes(m)) return 'copy';
  if (['view', 'detail', 'read'].includes(m)) return 'view';
  if (m === 'audit') return 'audit';
  return m || 'add';
};
const currentId = computed(() => {
  // 如果通过 Props 传入了模式，说明它是作为子表单操作，ID 必须来自 Props 或后续提交产生，绝不能读取全局路由
  if (props.mode) return props.id;
  return props.id || (route && route.path && route.path.includes('/dynamic/') ? route.query?.id : undefined);
});
const currentMode = computed(() => {
  const raw = props.mode || (route && route.path && route.path.includes('/dynamic/') ? route.query?.mode : undefined);
  if (raw != null && raw !== '') return normalizePageMode(raw);
  return currentId.value ? 'view' : 'add';
});

const formRef = ref();
const submitLoading = ref(false);
const modelId = ref('372688409501765632');
const tableName = ref('lc_canteen_archive_sd');
const appId = ref(sessionStorage.getItem('App-Id'));
// 默认无权，权限接口返回后再显示保存和编辑按钮
const modelPerm = reactive({
  loaded: false,
  canView: 0,
  canAdd: 0,
  canEdit: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId.value,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      modelPerm.canView = Number(res.data.canView) === 1 ? 1 : 0;
      modelPerm.canAdd = Number(res.data.canAdd) === 1 ? 1 : 0;
      modelPerm.canEdit = Number(res.data.canEdit) === 1 ? 1 : 0;
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerm.loaded = true;
  }
};


// === 选项卡状态 ===
const activeTabName = ref("detail");

const canteen_typeOptions = ref([]);
const meal_timesOptions = ref([]);
const energy_conditionOptions = ref([]);
const drainage_conditionOptions = ref([]);
const archive_statusOptions = ref([]);

const form = reactive({
  canteen_name: undefined,
  school_name: undefined,
  campus: undefined,
  canteen_type: undefined,
  address: undefined,
  open_date: undefined,
  build_area: undefined,
  seat_count: undefined,
  max_diners: undefined,
  meal_times: undefined,
  layout_desc: undefined,
  energy_condition: undefined,
  drainage_condition: undefined,
  duty_person: undefined,
  duty_phone: undefined,
  archive_status: undefined,
  change_note: undefined,
  photo: undefined,
  zones: undefined,
});

const rules = reactive({
  canteen_name: [{ required: true, message: '请输入食堂名称', trigger: 'blur' }],
  school_name: [{ required: true, message: '请输入学校名称', trigger: 'blur' }],
  canteen_type: [{ required: true, message: '请输入食堂类型', trigger: 'blur' }],
  address: [{ required: true, message: '请输入食堂地址', trigger: 'blur' }],
  meal_times: [{ required: true, message: '请输入供餐餐次', trigger: 'blur' }],
  duty_person: [{ required: true, message: '请输入食品安全责任人', trigger: 'blur' }],
  duty_phone: [{ required: true, message: '请输入责任人电话', trigger: 'blur' }],
  archive_status: [{ required: true, message: '请输入档案状态', trigger: 'blur' }],
});

const isReadOnly = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const isHideButtons = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isHideButtons.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});


const loadOptions = async () => {
  metadataStore.getCategoryTree('lc_canteen_archive_sd_canteen_type', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer'].includes('select')) {
      canteen_typeOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      canteen_typeOptions.value = data || [];
    }
  });
  meal_timesOptions.value = [{"id":"一餐","label":"一餐","name":"一餐"},{"id":"两餐","label":"两餐","name":"两餐"},{"id":"三餐","label":"三餐","name":"三餐"},{"id":"一餐两点","label":"一餐两点","name":"一餐两点"}];
  energy_conditionOptions.value = [{"id":"管道燃气","label":"管道燃气","name":"管道燃气"},{"id":"瓶装液化气","label":"瓶装液化气","name":"瓶装液化气"},{"id":"电","label":"电","name":"电"},{"id":"其他","label":"其他","name":"其他"}];
  drainage_conditionOptions.value = [{"id":"通畅","label":"通畅","name":"通畅"},{"id":"待改造","label":"待改造","name":"待改造"}];
  archive_statusOptions.value = [{"id":"草稿","label":"草稿","name":"草稿"},{"id":"待完善","label":"待完善","name":"待完善"},{"id":"已启用","label":"已启用","name":"已启用"},{"id":"已停用","label":"已停用","name":"已停用"}];
};

const loadDetail = async () => {
  try {
    const res = await request({
      url: `/lowCode/data/${tableName.value}/${currentId.value}`,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const row = res.data;
      if (row.attachment && typeof row.attachment === 'string') {
        try { row.attachment = safeJsonParse(row.attachment); } catch (e) { row.attachment = []; }
      } else if (!row.attachment) {
        row.attachment = [];
      }
      if (row.photo && typeof row.photo === 'string') {
        try { row.photo = safeJsonParse(row.photo); } catch (e) { row.photo = []; }
      } else if (!row.photo) {
        row.photo = [];
      }
      Object.assign(form, row);
    }
  } catch (error) {
    // console.error('加载详情失败', error);
  }
};

onMounted(async () => {
  await loadModelPermission();
  loadOptions();
  if (currentId.value && !['add', 'relate'].includes(currentMode.value)) {
    await loadDetail();
  }
});

watch(() => [currentId.value, currentMode.value], async ([newId, newMode]) => {
  if (newId && !['add', 'relate'].includes(newMode)) {
    await loadDetail();
  }
}, { immediate: false });

const onSubmit = async () => {
  if (!formRef.value) return;
  const requiredPerm = currentMode.value === 'edit' ? modelPerm.canEdit : modelPerm.canAdd;
  if (!modelPerm.loaded || requiredPerm !== 1) {
    ElMessage.warning(currentMode.value === 'edit' ? '没有修改权限' : '没有新增权限');
    return;
  }
  await formRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true;
      try {
        const postData = reactive({ ...form });
        if (Array.isArray(postData.attachment)) {
          postData.attachment = JSON.stringify(postData.attachment);
        }
        if (Array.isArray(postData.photo)) {
          postData.photo = JSON.stringify(postData.photo);
        }
        const isEdit = currentMode.value === 'edit';
        if (currentMode.value === 'copy') {
          delete postData.id;
        }
        const url = isEdit ? `/lowCode/data/${tableName.value}/${currentId.value}` : `/lowCode/data/${tableName.value}`;
        const method = isEdit ? 'put' : 'post';
        const res = await request({
          url,
          method,
          data: postData
        });

        if (res.code === 200) {
          const successText = isEdit ? '修改' : (currentMode.value === 'copy' ? '复制' : '提交');
          ElMessage.success(`${successText}成功`);
          const entryId = isEdit ? currentId.value : (res.data?.id || res.data || res.id);
          emit('success', entryId);
          // 如果是作为组件子项（有 props.mode）或者是关联新增/复制，则在此终止，防止对主路由产生副作用
          if (props.mode || ['relate', 'copy'].includes(currentMode.value)) return;

          emit('switch-mode', 'view', entryId);

          if (router && route && route.path && route.path.includes('/dynamic/')) {
            router.push({ path: route.path, query: { ...route.query, mode: 'view', id: entryId } });
          }
        } else {
          ElMessage.error(res.msg || '提交失败');
        }
      } catch (error) {
        // console.error('提交失败', error);
      } finally {
        submitLoading.value = false;
      }
    }
  });
};

const onReset = () => {
  formRef.value.resetFields();
};

const handleEdit = () => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    ElMessage.warning('没有修改权限');
    return;
  }
  emit('switch-mode', 'edit');
  // 只有非组件形式（无 props.mode）且路由匹配时，才允许修改全局 url
  if (!props.mode && router && route && route.path && route.path.includes('/dynamic/')) {
    router.push({ path: route.path, query: { ...route.query, mode: 'edit', id: currentId.value } });
  }
};

const safeJsonParse = (str) => {
  if (!str) return [];
  try {
    const trimmed = str.trim();
    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
      const processedStr = trimmed
        .replace(/:\s*(-?\d{15,})(?=\s*[,}\]])/g, ': "$1"')
        .replace(/([\[,]\s*)(-?\d{15,})(?=\s*[,}\]])/g, '$1"$2"');
      return JSON.parse(processedStr);
    }
    return trimmed;
  } catch (e) {
    try {
      return JSON.parse(str);
    } catch (err) {
      return [];
    }
  }
};

const getLabel = (options, value) => {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value;
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = safeJsonParse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (String(node.id || node.value) === String(val)) return node.name || node.label;
      if (node.children && node.children.length > 0) stack.push(...node.children);
    }
    return val;
  };
  if (Array.isArray(valArr)) {
    return valArr.map(v => getValueLabel(v)).join(', ');
  }
  return getValueLabel(valArr);
};

const getUploadAction = (tName) => {
  return `/lowCode/file/upload/${tName}`;
};

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_file_upload = resolveComponent("file-upload");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_RelatedField = resolveComponent("RelatedField");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_card = resolveComponent("el-card");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_el_card, { shadow: "hover" }, createSlots({
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: form,
          rules: rules,
          ref_key: "formRef",
          ref: formRef,
          "label-width": "160px",
          class: "lc-table-form",
          disabled: isReadOnly.value
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tabs, {
              modelValue: activeTabName.value,
              "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((activeTabName).value = $event)),
              "tab-position": "top"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, {
                  label: "内容详情",
                  name: "detail"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_row, { gutter: 0 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "食堂名称",
                              prop: "canteen_name"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(form.canteen_name), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.canteen_name,
                                      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.canteen_name) = $event)),
                                      placeholder: "请输入食堂名称"
                                    }, null, 8, ["modelValue"]))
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
                              prop: "school_name"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(form.school_name), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.school_name,
                                      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.school_name) = $event)),
                                      placeholder: "请输入学校名称"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "所属校区",
                              prop: "campus"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(form.campus), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.campus,
                                      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.campus) = $event)),
                                      placeholder: "请输入所属校区"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "食堂类型",
                              prop: "canteen_type"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(getLabel(canteen_typeOptions.value, form.canteen_type)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.canteen_type,
                                      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.canteen_type) = $event)),
                                      placeholder: "请选择食堂类型",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(canteen_typeOptions.value, (item) => {
                                          return (openBlock(), createBlock(_component_el_option, {
                                            key: item.id,
                                            label: item.label,
                                            value: item.id
                                          }, null, 8, ["label", "value"]))
                                        }), 128))
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"]))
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
                              prop: "address"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(form.address), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.address,
                                      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.address) = $event)),
                                      placeholder: "请输入食堂地址"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "开办时间",
                              prop: "open_date"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(form.open_date), 1))
                                  : (openBlock(), createBlock(_component_el_date_picker, {
                                      key: 1,
                                      modelValue: form.open_date,
                                      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.open_date) = $event)),
                                      type: "date",
                                      "value-format": "YYYY-MM-DD",
                                      placeholder: "选择日期",
                                      style: {"width":"100%"}
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "建筑面积",
                              prop: "build_area"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(form.build_area), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: form.build_area,
                                      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.build_area) = $event)),
                                      placeholder: "请输入建筑面积"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "餐位数",
                              prop: "seat_count"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(form.seat_count), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: form.seat_count,
                                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.seat_count) = $event)),
                                      placeholder: "请输入餐位数"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "最大供餐人数",
                              prop: "max_diners"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(form.max_diners), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: form.max_diners,
                                      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.max_diners) = $event)),
                                      placeholder: "请输入最大供餐人数"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "供餐餐次",
                              prop: "meal_times"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(getLabel(meal_timesOptions.value, form.meal_times)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.meal_times,
                                      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.meal_times) = $event)),
                                      placeholder: "请选择供餐餐次",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(meal_timesOptions.value, (item) => {
                                          return (openBlock(), createBlock(_component_el_option, {
                                            key: item.id,
                                            label: item.label,
                                            value: item.id
                                          }, null, 8, ["label", "value"]))
                                        }), 128))
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "加工间布局",
                              prop: "layout_desc"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("div", _hoisted_14, toDisplayString(form.layout_desc), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      type: "textarea",
                                      modelValue: form.layout_desc,
                                      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.layout_desc) = $event)),
                                      rows: 3,
                                      placeholder: "请输入加工间布局"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "能源条件",
                              prop: "energy_condition"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString(getLabel(energy_conditionOptions.value, form.energy_condition)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.energy_condition,
                                      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.energy_condition) = $event)),
                                      placeholder: "请选择能源条件",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(energy_conditionOptions.value, (item) => {
                                          return (openBlock(), createBlock(_component_el_option, {
                                            key: item.id,
                                            label: item.label,
                                            value: item.id
                                          }, null, 8, ["label", "value"]))
                                        }), 128))
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "排水条件",
                              prop: "drainage_condition"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_16, toDisplayString(getLabel(drainage_conditionOptions.value, form.drainage_condition)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.drainage_condition,
                                      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((form.drainage_condition) = $event)),
                                      placeholder: "请选择排水条件",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(drainage_conditionOptions.value, (item) => {
                                          return (openBlock(), createBlock(_component_el_option, {
                                            key: item.id,
                                            label: item.label,
                                            value: item.id
                                          }, null, 8, ["label", "value"]))
                                        }), 128))
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"]))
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
                              prop: "duty_person"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(form.duty_person), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.duty_person,
                                      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((form.duty_person) = $event)),
                                      placeholder: "请输入食品安全责任人"
                                    }, null, 8, ["modelValue"]))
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
                              prop: "duty_phone"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_18, toDisplayString(form.duty_phone), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.duty_phone,
                                      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((form.duty_phone) = $event)),
                                      placeholder: "请输入责任人电话"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "档案状态",
                              prop: "archive_status"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_19, toDisplayString(getLabel(archive_statusOptions.value, form.archive_status)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.archive_status,
                                      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((form.archive_status) = $event)),
                                      placeholder: "请选择档案状态",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(archive_statusOptions.value, (item) => {
                                          return (openBlock(), createBlock(_component_el_option, {
                                            key: item.id,
                                            label: item.label,
                                            value: item.id
                                          }, null, 8, ["label", "value"]))
                                        }), 128))
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "变更说明",
                              prop: "change_note"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("div", _hoisted_20, toDisplayString(form.change_note), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      type: "textarea",
                                      modelValue: form.change_note,
                                      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.change_note) = $event)),
                                      rows: 3,
                                      placeholder: "请输入变更说明"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "平面图",
                              prop: "photo"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_file_upload, {
                                  modelValue: form.photo,
                                  "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((form.photo) = $event)),
                                  action: getUploadAction('lc_canteen_archive_sd'),
                                  disabled: isReadOnly.value
                                }, null, 8, ["modelValue", "action", "disabled"])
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
                }),
                createVNode(_component_el_tab_pane, {
                  label: "功能分区",
                  name: "zones"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_row, { gutter: 0 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "功能分区",
                              prop: "zones"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: form.zones,
                                  "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((form.zones) = $event)),
                                  "table-name": "lc_canteen_archive_sd",
                                  "column-name": "zones",
                                  "dialog-type": "insert",
                                  "show-type": "table",
                                  placeholder: "请选择功能分区",
                                  disabled: isReadOnly.value
                                }, null, 8, ["modelValue", "disabled"])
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
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        }, 8, ["model", "rules", "disabled"]),
        (canSubmit.value)
          ? (openBlock(), createElementBlock("div", _hoisted_21, [
              createVNode(_component_el_button, {
                type: "primary",
                onClick: onSubmit,
                loading: submitLoading.value
              }, {
                default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                  createTextVNode("提交", -1)
                ]))]),
                _: 1
              }, 8, ["loading"]),
              createVNode(_component_el_button, { onClick: onReset }, {
                default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                  createTextVNode("重置", -1)
                ]))]),
                _: 1
              })
            ]))
          : createCommentVNode("", true)
      ]),
      _: 2
    }, [
      (modelPerm.canEdit === 1 && currentMode.value === 'view' && !['1', '2', 1, 2].includes(form?.audit_status))
        ? {
            name: "header",
            fn: withCtx(() => [
              createElementVNode("div", _hoisted_2, [
                createElementVNode("div", _hoisted_3, [
                  createVNode(_component_el_button, {
                    type: "primary",
                    onClick: handleEdit
                  }, {
                    default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                      createTextVNode("编辑", -1)
                    ]))]),
                    _: 1
                  })
                ])
              ])
            ]),
            key: "0"
          }
        : undefined
    ]), 1024)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-7e1e28fd"]]);

export { Page, Page as default };
