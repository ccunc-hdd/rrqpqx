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

const _hoisted_1 = { class: "mobile-form-container form-single-bg" };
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
const modelId = '372691994155290624';
const tableName = 'lc_morning_check_ry';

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

useMetadataStore();
const submitLoading = ref(false);
sessionStorage.getItem('App-Id');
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

const symptomOptions = ref([]);
const showsymptomPicker = ref(false);
const hand_cleanOptions = ref([]);
const showhand_cleanPicker = ref(false);
const uniformOptions = ref([]);
const showuniformPicker = ref(false);
const check_resultOptions = ref([]);
const showcheck_resultPicker = ref(false);
const check_statusOptions = ref([]);
const showcheck_statusPicker = ref(false);

const form = reactive({
  check_date: undefined,
  staff_name: undefined,
  canteen_name: undefined,
  temperature: undefined,
  symptom: undefined,
  hand_clean: undefined,
  uniform: undefined,
  check_result: undefined,
  abnormal_note: undefined,
  check_user: undefined,
  return_date: undefined,
  return_proof: [],
  check_status: undefined,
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
  symptomOptions.value = [{"id":"无","label":"无","name":"无"},{"id":"发热","label":"发热","name":"发热"},{"id":"咳嗽","label":"咳嗽","name":"咳嗽"},{"id":"腹泻","label":"腹泻","name":"腹泻"},{"id":"咽部炎症","label":"咽部炎症","name":"咽部炎症"},{"id":"手部伤口","label":"手部伤口","name":"手部伤口"},{"id":"皮肤疾病","label":"皮肤疾病","name":"皮肤疾病"}];
  hand_cleanOptions.value = [{"id":"已消毒","label":"已消毒","name":"已消毒"},{"id":"未消毒","label":"未消毒","name":"未消毒"}];
  uniformOptions.value = [{"id":"规范","label":"规范","name":"规范"},{"id":"不规范","label":"不规范","name":"不规范"}];
  check_resultOptions.value = [{"id":"正常","label":"正常","name":"正常"},{"id":"异常","label":"异常","name":"异常"}];
  check_statusOptions.value = [{"id":"未晨检","label":"未晨检","name":"未晨检"},{"id":"正常","label":"正常","name":"正常"},{"id":"异常","label":"异常","name":"异常"},{"id":"离岗","label":"离岗","name":"离岗"},{"id":"已复岗","label":"已复岗","name":"已复岗"}];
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
    const return_proofFiles = parseFiles(row.return_proof);
    for (const f of return_proofFiles) {
      if (f.id) {
        f.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + f.id;
      }
      f.status = 'done';
    }
    row.return_proof = return_proofFiles;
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
    if (Array.isArray(postData.return_proof)) {
      postData.return_proof = postData.return_proof.map(f => f.id || f).filter(Boolean).join(',');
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
              default: withCtx(() => [...(_cache[31] || (_cache[31] = [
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
      "onUpdate:modelValue": _cache[28] || (_cache[28] = $event => ((refreshing).value = $event)),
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
                  modelValue: form.check_date,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.check_date) = $event)),
                  label: "晨检日期",
                  placeholder: "请输入晨检日期",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  modelValue: form.staff_name,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.staff_name) = $event)),
                  label: "姓名",
                  placeholder: "请输入姓名",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  modelValue: form.canteen_name,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.canteen_name) = $event)),
                  label: "所属食堂",
                  placeholder: "请输入所属食堂",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  modelValue: form.temperature,
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.temperature) = $event)),
                  label: "体温",
                  placeholder: "请输入体温",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  readonly: "",
                  "is-link": "",
                  label: "症状",
                  "model-value": getLabel(symptomOptions.value, form.symptom),
                  placeholder: "请选择症状",
                  onClick: _cache[4] || (_cache[4] = $event => (!isReadOnly.value && (showsymptomPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showsymptomPicker.value,
                  "onUpdate:show": _cache[7] || (_cache[7] = $event => ((showsymptomPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: symptomOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[5] || (_cache[5] = (val) => { form.symptom = val.selectedValues[0]; showsymptomPicker.value = false; }),
                      onCancel: _cache[6] || (_cache[6] = $event => (showsymptomPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  readonly: "",
                  "is-link": "",
                  label: "手部消毒",
                  "model-value": getLabel(hand_cleanOptions.value, form.hand_clean),
                  placeholder: "请选择手部消毒",
                  onClick: _cache[8] || (_cache[8] = $event => (!isReadOnly.value && (showhand_cleanPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showhand_cleanPicker.value,
                  "onUpdate:show": _cache[11] || (_cache[11] = $event => ((showhand_cleanPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: hand_cleanOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[9] || (_cache[9] = (val) => { form.hand_clean = val.selectedValues[0]; showhand_cleanPicker.value = false; }),
                      onCancel: _cache[10] || (_cache[10] = $event => (showhand_cleanPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  readonly: "",
                  "is-link": "",
                  label: "工作服帽",
                  "model-value": getLabel(uniformOptions.value, form.uniform),
                  placeholder: "请选择工作服帽",
                  onClick: _cache[12] || (_cache[12] = $event => (!isReadOnly.value && (showuniformPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showuniformPicker.value,
                  "onUpdate:show": _cache[15] || (_cache[15] = $event => ((showuniformPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: uniformOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[13] || (_cache[13] = (val) => { form.uniform = val.selectedValues[0]; showuniformPicker.value = false; }),
                      onCancel: _cache[14] || (_cache[14] = $event => (showuniformPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  readonly: "",
                  "is-link": "",
                  label: "晨检结论",
                  "model-value": getLabel(check_resultOptions.value, form.check_result),
                  placeholder: "请选择晨检结论",
                  onClick: _cache[16] || (_cache[16] = $event => (!isReadOnly.value && (showcheck_resultPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showcheck_resultPicker.value,
                  "onUpdate:show": _cache[19] || (_cache[19] = $event => ((showcheck_resultPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: check_resultOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[17] || (_cache[17] = (val) => { form.check_result = val.selectedValues[0]; showcheck_resultPicker.value = false; }),
                      onCancel: _cache[18] || (_cache[18] = $event => (showcheck_resultPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  modelValue: form.abnormal_note,
                  "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((form.abnormal_note) = $event)),
                  label: "异常说明",
                  type: "textarea",
                  rows: "3",
                  autosize: "",
                  "show-word-limit": "",
                  maxlength: "200",
                  placeholder: "请输入异常说明",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  modelValue: form.check_user,
                  "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((form.check_user) = $event)),
                  label: "晨检人",
                  placeholder: "请输入晨检人",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  modelValue: form.return_date,
                  "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((form.return_date) = $event)),
                  label: "复岗日期",
                  placeholder: "请输入复岗日期",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, { label: "复岗证明" }, {
                  input: withCtx(() => [
                    createElementVNode("div", _hoisted_2, [
                      createVNode(_component_van_uploader, {
                        modelValue: form.return_proof,
                        "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((form.return_proof) = $event)),
                        accept: ".doc,.docx,.pdf,.xls,.xlsx,.txt,.zip",
                        disabled: isReadOnly.value,
                        deletable: !isReadOnly.value,
                        multiple: "",
                        "max-count": 9,
                        "after-read": (file) => onAfterRead(file, 'return_proof', false),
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
                                default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                                  createTextVNode("上传文档", -1)
                                ]))]),
                                _: 1
                              }))
                            : createCommentVNode("", true)
                        ]),
                        _: 1
                      }, 8, ["modelValue", "disabled", "deletable", "after-read"]),
                      (form.return_proof && form.return_proof.length > 0)
                        ? (openBlock(), createElementBlock("div", _hoisted_3, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(form.return_proof, (f, idx) => {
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
                                      onClick: $event => (form.return_proof.splice(idx, 1))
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
                  readonly: "",
                  "is-link": "",
                  label: "状态",
                  "model-value": getLabel(check_statusOptions.value, form.check_status),
                  placeholder: "请选择状态",
                  onClick: _cache[24] || (_cache[24] = $event => (!isReadOnly.value && (showcheck_statusPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showcheck_statusPicker.value,
                  "onUpdate:show": _cache[27] || (_cache[27] = $event => ((showcheck_statusPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: check_statusOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[25] || (_cache[25] = (val) => { form.check_status = val.selectedValues[0]; showcheck_statusPicker.value = false; }),
                      onCancel: _cache[26] || (_cache[26] = $event => (showcheck_statusPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"])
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
                    default: withCtx(() => [...(_cache[33] || (_cache[33] = [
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
      "onUpdate:show": _cache[29] || (_cache[29] = $event => ((showPreview).value = $event)),
      images: previewImages.value,
      teleport: "body"
    }, null, 8, ["show", "images"]),
    createVNode(_component_van_dialog, {
      show: errorVisible.value,
      "onUpdate:show": _cache[30] || (_cache[30] = $event => ((errorVisible).value = $event)),
      title: "提示",
      message: errorMsg.value,
      theme: "round-button"
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b8a6224a"]]);

export { Page, Page as default };
