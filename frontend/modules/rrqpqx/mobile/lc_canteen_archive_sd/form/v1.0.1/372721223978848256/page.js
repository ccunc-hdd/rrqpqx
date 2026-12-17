const { computed, ref, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, withCtx, createBlock, createTextVNode, createCommentVNode, createElementVNode, Fragment, renderList, toDisplayString  } = window.__HC_VUE__ || {};
const { useRouter, useRoute  } = window.__HC_VUE_ROUTER__ || {};
import * as vant from '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "mobile-form-container form-double-bg" };
const _hoisted_2 = { style: {"width":"100%"} };
const _hoisted_3 = {
  key: 0,
  class: "mobile-file-list"
};
const _hoisted_4 = { class: "file-name" };
const _hoisted_5 = {
  key: 0,
  style: {"margin":"16px"}
};
const modelId = '372688409501765632';
const tableName = 'lc_canteen_archive_sd';

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined },
  mode: { type: String, default: undefined }
},
  emits: ['success', 'cancel', 'switch-mode'],
  setup(__props, { emit: __emit }) {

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


const props = __props;

const router = useRouter();
const route = useRoute();
const emit = __emit;

const currentMode = computed(() => props.mode || route.query?.mode || 'add');
const currentId = computed(() => props.id || route.query?.id);
const isReadOnly = computed(() => ['view', 'audit'].includes(currentMode.value));
const modeText = computed(() => {
  const map = { add: '新增', edit: '修改', view: '详情', audit: '审核' };
  return map[currentMode.value] || '表单';
});

const metadataStore = useMetadataStore();
const submitLoading = ref(false);
const appId = sessionStorage.getItem('App-Id');
// 默认无权，权限加载完成后再显示提交按钮
const modelPerm = reactive({
  loaded: false,
  canView: 0,
  canAdd: 0,
  canEdit: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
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
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isReadOnly.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});
const refreshing = ref(false);
const showPreview = ref(false);
const previewImages = ref([]);
const errorVisible = ref(false);
const errorMsg = ref('');

const canteen_typeOptions = ref([]);
const showcanteen_typePicker = ref(false);
const meal_timesOptions = ref([]);
const showmeal_timesPicker = ref(false);
const energy_conditionOptions = ref([]);
const showenergy_conditionPicker = ref(false);
const drainage_conditionOptions = ref([]);
const showdrainage_conditionPicker = ref(false);
const archive_statusOptions = ref([]);
const showarchive_statusPicker = ref(false);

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
  photo: [],
  zones: undefined,
});

onMounted(async () => {
  await loadModelPermission();
  loadOptions();
  if (currentId.value && currentMode.value !== 'add') {
    loadDetail();
  }
});

const loadOptions = async () => {
  const promises = [];
  promises.push(metadataStore.getCategoryTree('lc_canteen_archive_sd_canteen_type', appId).then(data => {
    canteen_typeOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
  }));
  meal_timesOptions.value = [{"id":"一餐","label":"一餐","name":"一餐"},{"id":"两餐","label":"两餐","name":"两餐"},{"id":"三餐","label":"三餐","name":"三餐"},{"id":"一餐两点","label":"一餐两点","name":"一餐两点"}];
  energy_conditionOptions.value = [{"id":"管道燃气","label":"管道燃气","name":"管道燃气"},{"id":"瓶装液化气","label":"瓶装液化气","name":"瓶装液化气"},{"id":"电","label":"电","name":"电"},{"id":"其他","label":"其他","name":"其他"}];
  drainage_conditionOptions.value = [{"id":"通畅","label":"通畅","name":"通畅"},{"id":"待改造","label":"待改造","name":"待改造"}];
  archive_statusOptions.value = [{"id":"草稿","label":"草稿","name":"草稿"},{"id":"待完善","label":"待完善","name":"待完善"},{"id":"已启用","label":"已启用","name":"已启用"},{"id":"已停用","label":"已停用","name":"已停用"}];
  await Promise.all(promises);
};

const onRefresh = async () => {
  await loadOptions();
  if (currentId.value && currentMode.value !== 'add') {
    await loadDetail();
  }
  refreshing.value = false;
  // `showToast` handled correctly internally by project framework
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

const parseFiles = (val) => {
  if (!val) return [];
  let list = [];
  if (typeof val === 'string') {
    if (val.startsWith('[')) {
      try { list = safeJsonParse(val); } catch (e) { list = []; }
    } else {
      list = val.split(',').filter(Boolean).map(i => ({ id: i }));
    }
  } else {
    list = Array.isArray(val) ? val : [val];
  }
  return list.map(i => {
    const obj = typeof i === 'object' ? { ...i } : { id: i };
    return obj;
  });
};

const loadDetail = async () => {
  const res = await request({ url: `/lowCode/data/${tableName}/${currentId.value}`, method: 'get' });
  if (res.code === 200 && res.data) {
    const row = res.data;
    const attachmentFiles = parseFiles(row.attachment);
    for (const f of attachmentFiles) {
      if (f.id) {
        f.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + f.id;
      }
      f.status = 'done';
    }
    row.attachment = attachmentFiles;
    const photoFiles = parseFiles(row.photo);
    for (const f of photoFiles) {
      if (f.id) {
        f.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + f.id;
      }
      f.status = 'done';
    }
    row.photo = photoFiles;
    Object.assign(form, row);
  }
};

const onSubmit = async () => {
  const requiredPerm = currentMode.value === 'edit' ? modelPerm.canEdit : modelPerm.canAdd;
  if (!modelPerm.loaded || requiredPerm !== 1) {
    vant.showToast(currentMode.value === 'edit' ? '没有修改权限' : '没有新增权限');
    return;
  }
  submitLoading.value = true;
  try {
    const isEdit = currentMode.value === 'edit';
    const postData = reactive({ ...form });
    if (Array.isArray(postData.attachment)) {
      postData.attachment = postData.attachment.map(f => f.id || f).filter(Boolean).join(',');
    }
    if (Array.isArray(postData.photo)) {
      postData.photo = postData.photo.map(f => f.id || f).filter(Boolean).join(',');
    }
    const res = await request({
      url: isEdit ? `/lowCode/data/${tableName}/${currentId.value}` : `/lowCode/data/${tableName}`,
      method: isEdit ? 'put' : 'post',
      data: postData
    });
    if (res.code === 200) {
      const success = vant.showSuccessToast || vant.showToast || (vant.Toast ? vant.Toast.success : null);
      if (success) success('保存成功');
      emit('success');
      if (!props.mode) router.back();
    }
  } catch (error) {
    console.error(error);
    errorMsg.value = error.message || '保存失败';
    errorVisible.value = true;
  } finally {
    submitLoading.value = false;
  }
};

const onBack = () => {
  if (props.mode) emit('cancel');
  else router.back();
};

const handleEdit = () => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    vant.showToast('没有修改权限');
    return;
  }
  emit('switch-mode', 'edit');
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

const onAfterRead = async (file, columnName, isImageField) => {
  const files = Array.isArray(file) ? file : [file];
  for (const f of files) {
    f.status = 'uploading';
    f.message = '上传中...';
    const formData = new FormData();
    formData.append('file', f.file);
    try {
      const res = await request({
        url: `/lowCode/file/upload/${tableName}`,
        method: 'post',
        data: formData,
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.code === 200) {
        const serverFile = res.data;
        if (serverFile.id) {
          serverFile.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + serverFile.id;
        }
        Object.assign(f, serverFile);
        if (isImageField) ;
        f.status = 'done';
      } else {
        f.status = 'failed';
        f.message = res.msg || '上传失败';
      }
    } catch (error) {
      f.status = 'failed';
      f.message = '上传出错';
    }
  }
};

return (_ctx, _cache) => {
  const _component_van_button = resolveComponent("van-button");
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_uploader = resolveComponent("van-uploader");
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_form = resolveComponent("van-form");
  const _component_van_pull_refresh = resolveComponent("van-pull-refresh");
  const _component_van_image_preview = resolveComponent("van-image-preview");
  const _component_van_dialog = resolveComponent("van-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: modeText.value,
      "left-arrow": "",
      onClickLeft: onBack
    }, {
      right: withCtx(() => [
        (currentMode.value === 'view' && modelPerm.canEdit === 1)
          ? (openBlock(), createBlock(_component_van_button, {
              key: 0,
              size: "small",
              type: "primary",
              plain: "",
              onClick: handleEdit
            }, {
              default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                createTextVNode("编辑", -1)
              ]))]),
              _: 1
            }))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["title"]),
    createVNode(_component_van_pull_refresh, {
      modelValue: refreshing.value,
      "onUpdate:modelValue": _cache[34] || (_cache[34] = $event => ((refreshing).value = $event)),
      onRefresh: onRefresh,
      style: {"min-height":"calc(100vh - 46px)"}
    }, {
      default: withCtx(() => [
        createVNode(_component_van_form, {
          onSubmit: onSubmit,
          class: "custom-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_van_cell_group, {
              inset: "",
              class: "form-group"
            }, {
              default: withCtx(() => [
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.canteen_name,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.canteen_name) = $event)),
                  label: "食堂名称",
                  placeholder: "请输入食堂名称",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.school_name,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.school_name) = $event)),
                  label: "学校名称",
                  placeholder: "请输入学校名称",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.campus,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.campus) = $event)),
                  label: "所属校区",
                  placeholder: "请输入所属校区",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "食堂类型",
                  "model-value": getLabel(canteen_typeOptions.value, form.canteen_type),
                  placeholder: "请选择食堂类型",
                  onClick: _cache[3] || (_cache[3] = $event => (!isReadOnly.value && (showcanteen_typePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showcanteen_typePicker.value,
                  "onUpdate:show": _cache[6] || (_cache[6] = $event => ((showcanteen_typePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: canteen_typeOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[4] || (_cache[4] = (val) => { form.canteen_type = val.selectedValues[0]; showcanteen_typePicker.value = false; }),
                      onCancel: _cache[5] || (_cache[5] = $event => (showcanteen_typePicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.address,
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.address) = $event)),
                  label: "食堂地址",
                  placeholder: "请输入食堂地址",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.open_date,
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.open_date) = $event)),
                  label: "开办时间",
                  placeholder: "请输入开办时间",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.build_area,
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.build_area) = $event)),
                  label: "建筑面积",
                  placeholder: "请输入建筑面积",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.seat_count,
                  "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.seat_count) = $event)),
                  label: "餐位数",
                  placeholder: "请输入餐位数",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.max_diners,
                  "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.max_diners) = $event)),
                  label: "最大供餐人数",
                  placeholder: "请输入最大供餐人数",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "供餐餐次",
                  "model-value": getLabel(meal_timesOptions.value, form.meal_times),
                  placeholder: "请选择供餐餐次",
                  onClick: _cache[12] || (_cache[12] = $event => (!isReadOnly.value && (showmeal_timesPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showmeal_timesPicker.value,
                  "onUpdate:show": _cache[15] || (_cache[15] = $event => ((showmeal_timesPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: meal_timesOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[13] || (_cache[13] = (val) => { form.meal_times = val.selectedValues[0]; showmeal_timesPicker.value = false; }),
                      onCancel: _cache[14] || (_cache[14] = $event => (showmeal_timesPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.layout_desc,
                  "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.layout_desc) = $event)),
                  label: "加工间布局",
                  type: "textarea",
                  rows: "3",
                  autosize: "",
                  "show-word-limit": "",
                  maxlength: "200",
                  placeholder: "请输入加工间布局",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "能源条件",
                  "model-value": getLabel(energy_conditionOptions.value, form.energy_condition),
                  placeholder: "请选择能源条件",
                  onClick: _cache[17] || (_cache[17] = $event => (!isReadOnly.value && (showenergy_conditionPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showenergy_conditionPicker.value,
                  "onUpdate:show": _cache[20] || (_cache[20] = $event => ((showenergy_conditionPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: energy_conditionOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[18] || (_cache[18] = (val) => { form.energy_condition = val.selectedValues[0]; showenergy_conditionPicker.value = false; }),
                      onCancel: _cache[19] || (_cache[19] = $event => (showenergy_conditionPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "排水条件",
                  "model-value": getLabel(drainage_conditionOptions.value, form.drainage_condition),
                  placeholder: "请选择排水条件",
                  onClick: _cache[21] || (_cache[21] = $event => (!isReadOnly.value && (showdrainage_conditionPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showdrainage_conditionPicker.value,
                  "onUpdate:show": _cache[24] || (_cache[24] = $event => ((showdrainage_conditionPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: drainage_conditionOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[22] || (_cache[22] = (val) => { form.drainage_condition = val.selectedValues[0]; showdrainage_conditionPicker.value = false; }),
                      onCancel: _cache[23] || (_cache[23] = $event => (showdrainage_conditionPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.duty_person,
                  "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((form.duty_person) = $event)),
                  label: "食品安全责任人",
                  placeholder: "请输入食品安全责任人",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.duty_phone,
                  "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((form.duty_phone) = $event)),
                  label: "责任人电话",
                  placeholder: "请输入责任人电话",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "档案状态",
                  "model-value": getLabel(archive_statusOptions.value, form.archive_status),
                  placeholder: "请选择档案状态",
                  onClick: _cache[27] || (_cache[27] = $event => (!isReadOnly.value && (showarchive_statusPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showarchive_statusPicker.value,
                  "onUpdate:show": _cache[30] || (_cache[30] = $event => ((showarchive_statusPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: archive_statusOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[28] || (_cache[28] = (val) => { form.archive_status = val.selectedValues[0]; showarchive_statusPicker.value = false; }),
                      onCancel: _cache[29] || (_cache[29] = $event => (showarchive_statusPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.change_note,
                  "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((form.change_note) = $event)),
                  label: "变更说明",
                  type: "textarea",
                  rows: "3",
                  autosize: "",
                  "show-word-limit": "",
                  maxlength: "200",
                  placeholder: "请输入变更说明",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  label: "平面图"
                }, {
                  input: withCtx(() => [
                    createElementVNode("div", _hoisted_2, [
                      createVNode(_component_van_uploader, {
                        modelValue: form.photo,
                        "onUpdate:modelValue": _cache[32] || (_cache[32] = $event => ((form.photo) = $event)),
                        accept: ".doc,.docx,.pdf,.xls,.xlsx,.txt,.zip",
                        disabled: isReadOnly.value,
                        deletable: !isReadOnly.value,
                        multiple: "",
                        "max-count": 9,
                        "after-read": (file) => onAfterRead(file, 'photo', false),
                        "preview-image": false
                      }, {
                        default: withCtx(() => [
                          (!isReadOnly.value)
                            ? (openBlock(), createBlock(_component_van_button, {
                                key: 0,
                                icon: "plus",
                                type: "primary",
                                size: "small",
                                plain: ""
                              }, {
                                default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                                  createTextVNode("上传文档", -1)
                                ]))]),
                                _: 1
                              }))
                            : createCommentVNode("", true)
                        ]),
                        _: 1
                      }, 8, ["modelValue", "disabled", "deletable", "after-read"]),
                      (form.photo && form.photo.length > 0)
                        ? (openBlock(), createElementBlock("div", _hoisted_3, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(form.photo, (f, idx) => {
                              return (openBlock(), createElementBlock("div", {
                                key: idx,
                                class: "mobile-file-item"
                              }, [
                                createVNode(_component_van_icon, {
                                  name: "description",
                                  class: "file-icon"
                                }),
                                createElementVNode("span", _hoisted_4, toDisplayString(f.name || '附件' + (idx+1)), 1),
                                (!isReadOnly.value)
                                  ? (openBlock(), createBlock(_component_van_icon, {
                                      key: 0,
                                      name: "clear",
                                      class: "file-delete",
                                      onClick: $event => (form.photo.splice(idx, 1))
                                    }, null, 8, ["onClick"]))
                                  : createCommentVNode("", true)
                              ]))
                            }), 128))
                          ]))
                        : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.zones,
                  "onUpdate:modelValue": _cache[33] || (_cache[33] = $event => ((form.zones) = $event)),
                  label: "功能分区",
                  placeholder: "请输入功能分区",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"])
              ]),
              _: 1
            }),
            (canSubmit.value)
              ? (openBlock(), createElementBlock("div", _hoisted_5, [
                  createVNode(_component_van_button, {
                    round: "",
                    block: "",
                    type: "primary",
                    "native-type": "submit",
                    loading: submitLoading.value
                  }, {
                    default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                      createTextVNode("提交", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading"])
                ]))
              : createCommentVNode("", true)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_van_image_preview, {
      show: showPreview.value,
      "onUpdate:show": _cache[35] || (_cache[35] = $event => ((showPreview).value = $event)),
      images: previewImages.value,
      teleport: "body"
    }, null, 8, ["show", "images"]),
    createVNode(_component_van_dialog, {
      show: errorVisible.value,
      "onUpdate:show": _cache[36] || (_cache[36] = $event => ((errorVisible).value = $event)),
      title: "提示",
      message: errorMsg.value,
      theme: "round-button"
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-7e345d34"]]);

export { Page, Page as default };
