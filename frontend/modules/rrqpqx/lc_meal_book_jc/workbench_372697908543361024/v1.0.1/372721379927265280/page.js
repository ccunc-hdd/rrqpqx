const { ref, computed, reactive, watch, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, createCommentVNode, withDirectives, vShow, createVNode, withCtx, unref, createBlock, createTextVNode, Fragment, renderList, withModifiers, withKeys  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  key: 0,
  class: "wb-header"
};
const _hoisted_2 = { class: "wb-header-bar" };
const _hoisted_3 = { class: "wb-header-title-text" };
const _hoisted_4 = { class: "wb-header-fields" };
const _hoisted_5 = { class: "wb-info-item" };
const _hoisted_6 = { class: "wb-info-value" };
const _hoisted_7 = { class: "wb-info-item" };
const _hoisted_8 = { class: "wb-info-value" };
const _hoisted_9 = { class: "wb-info-item" };
const _hoisted_10 = { class: "wb-info-value" };
const _hoisted_11 = { class: "wb-info-item" };
const _hoisted_12 = { class: "wb-info-value" };
const _hoisted_13 = { class: "wb-body" };
const _hoisted_14 = {
  key: 0,
  class: "wb-left-nav"
};
const _hoisted_15 = { class: "wb-nav-group" };
const _hoisted_16 = { class: "wb-nav-caret" };
const _hoisted_17 = { class: "wb-nav-group-body" };
const _hoisted_18 = { class: "wb-nav-group" };
const _hoisted_19 = { class: "wb-nav-caret" };
const _hoisted_20 = { class: "wb-nav-group-body" };
const _hoisted_21 = { class: "wb-nav-group" };
const _hoisted_22 = { class: "wb-nav-caret" };
const _hoisted_23 = { class: "wb-nav-group-body" };
const _hoisted_24 = { class: "wb-left-list-panel" };
const _hoisted_25 = { class: "wb-left-list-head" };
const _hoisted_26 = { class: "wb-left-list-title" };
const _hoisted_27 = { class: "wb-left-cards" };
const _hoisted_28 = ["onClick"];
const _hoisted_29 = { class: "wb-left-card-top" };
const _hoisted_30 = ["title"];
const _hoisted_31 = { class: "wb-left-card-mid" };
const _hoisted_32 = { class: "wb-left-card-progress" };
const _hoisted_33 = { class: "wb-left-card-meta" };
const _hoisted_34 = { class: "wb-left-card-meta" };
const _hoisted_35 = { class: "wb-left-card-meta" };
const _hoisted_36 = { class: "wb-content" };
const _hoisted_37 = { class: "wb-tab-content" };
const _hoisted_38 = { class: "wb-list-toolbar" };
const _hoisted_39 = { class: "wb-query-row" };
const _hoisted_40 = { class: "wb-query-item" };
const _hoisted_41 = { class: "wb-query-item" };
const _hoisted_42 = { class: "wb-query-item" };
const _hoisted_43 = { class: "wb-query-item" };
const _hoisted_44 = { class: "wb-btn-row" };
const _hoisted_45 = { key: 1 };
const _hoisted_46 = { class: "wb-tab-content" };
const _hoisted_47 = { class: "wb-list-toolbar" };
const _hoisted_48 = { class: "wb-query-row" };
const _hoisted_49 = { class: "wb-query-item" };
const _hoisted_50 = { class: "wb-query-item" };
const _hoisted_51 = { class: "wb-query-item" };
const _hoisted_52 = { class: "wb-query-item" };
const _hoisted_53 = { class: "wb-btn-row" };
const _hoisted_54 = { key: 1 };
const _hoisted_55 = { class: "wb-tab-content" };
const _hoisted_56 = { class: "wb-list-toolbar" };
const _hoisted_57 = { class: "wb-query-row" };
const _hoisted_58 = { class: "wb-query-item" };
const _hoisted_59 = { class: "wb-query-item" };
const _hoisted_60 = { class: "wb-query-item" };
const _hoisted_61 = { class: "wb-query-item" };
const _hoisted_62 = { class: "wb-btn-row" };
const _hoisted_63 = { key: 1 };
const _hoisted_64 = { class: "wb-tab-content" };
const _hoisted_65 = { class: "wb-list-toolbar" };
const _hoisted_66 = { class: "wb-query-row" };
const _hoisted_67 = { class: "wb-query-item" };
const _hoisted_68 = { class: "wb-query-item" };
const _hoisted_69 = { class: "wb-query-item" };
const _hoisted_70 = { class: "wb-query-item" };
const _hoisted_71 = { class: "wb-btn-row" };
const _hoisted_72 = { key: 1 };
const _hoisted_73 = { class: "wb-tab-content" };
const _hoisted_74 = { class: "wb-list-toolbar" };
const _hoisted_75 = { class: "wb-query-row" };
const _hoisted_76 = { class: "wb-query-item" };
const _hoisted_77 = { class: "wb-query-item" };
const _hoisted_78 = { class: "wb-query-item" };
const _hoisted_79 = { class: "wb-query-item" };
const _hoisted_80 = { class: "wb-btn-row" };
const _hoisted_81 = { key: 1 };
const _hoisted_82 = { class: "wb-tab-content" };
const _hoisted_83 = { class: "wb-list-toolbar" };
const _hoisted_84 = { class: "wb-query-row" };
const _hoisted_85 = { class: "wb-query-item" };
const _hoisted_86 = { class: "wb-query-item" };
const _hoisted_87 = { class: "wb-query-item" };
const _hoisted_88 = { class: "wb-query-item" };
const _hoisted_89 = { class: "wb-btn-row" };
const _hoisted_90 = { key: 1 };
const _hoisted_91 = { class: "wb-tab-content wb-lr-right" };
const _hoisted_92 = { class: "wb-lr-right-head" };
const _hoisted_93 = { key: 1 };
const _hoisted_94 = {
  key: 0,
  class: "wb-advanced-body"
};
const _hoisted_95 = { class: "wb-advanced-item" };
const _hoisted_96 = { class: "wb-advanced-item" };
const _hoisted_97 = { class: "wb-advanced-item" };
const _hoisted_98 = { class: "wb-advanced-item" };
const _hoisted_99 = { class: "wb-advanced-item" };
const _hoisted_100 = { class: "wb-advanced-actions" };
const _hoisted_101 = {
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_102 = { class: "wb-advanced-item" };
const _hoisted_103 = { class: "wb-advanced-item" };
const _hoisted_104 = { class: "wb-advanced-item" };
const _hoisted_105 = { class: "wb-advanced-item" };
const _hoisted_106 = { class: "wb-advanced-item" };
const _hoisted_107 = { class: "wb-advanced-actions" };
const _hoisted_108 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_109 = { class: "wb-advanced-item" };
const _hoisted_110 = { class: "wb-advanced-item" };
const _hoisted_111 = { class: "wb-advanced-item" };
const _hoisted_112 = { class: "wb-advanced-item" };
const _hoisted_113 = { class: "wb-advanced-item" };
const _hoisted_114 = { class: "wb-advanced-item" };
const _hoisted_115 = { class: "wb-advanced-actions" };
const _hoisted_116 = {
  key: 3,
  class: "wb-advanced-body"
};
const _hoisted_117 = { class: "wb-advanced-item" };
const _hoisted_118 = { class: "wb-advanced-item" };
const _hoisted_119 = { class: "wb-advanced-item" };
const _hoisted_120 = { class: "wb-advanced-item" };
const _hoisted_121 = { class: "wb-advanced-item" };
const _hoisted_122 = { class: "wb-advanced-actions" };
const _hoisted_123 = {
  key: 4,
  class: "wb-advanced-body"
};
const _hoisted_124 = { class: "wb-advanced-item" };
const _hoisted_125 = { class: "wb-advanced-item" };
const _hoisted_126 = { class: "wb-advanced-item" };
const _hoisted_127 = { class: "wb-advanced-item" };
const _hoisted_128 = { class: "wb-advanced-item" };
const _hoisted_129 = { class: "wb-advanced-item" };
const _hoisted_130 = { class: "wb-advanced-item" };
const _hoisted_131 = { class: "wb-advanced-actions" };
const _hoisted_132 = {
  key: 5,
  class: "wb-advanced-body"
};
const _hoisted_133 = { class: "wb-advanced-item" };
const _hoisted_134 = { class: "wb-advanced-item" };
const _hoisted_135 = { class: "wb-advanced-item" };
const _hoisted_136 = { class: "wb-advanced-item" };
const _hoisted_137 = { class: "wb-advanced-item" };
const _hoisted_138 = { class: "wb-advanced-actions" };
const workbenchName = '就餐服务餐费工作台';
const mainTableName = 'lc_meal_book_jc';
const mainModelId = '372697874728882176';
const leftTableName = "lc_meal_consume_jc";
const leftModuleName = "消费流水";
const leftListServiceCode = "";
const rightTableName = "lc_fee_pay_jc";
const rightModuleName = "缴费台账";
const rightListServiceCode = "";
const leftPageSize = 8;
const rightPageSize = 10;

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined }
},
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Grid  } = window.ElementPlusIconsVue || {};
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


const SELECT_TYPES = ['select', 'cascader', 'checkbox', 'radio', 'tree-select', 'transfer', 'checkbox-group', 'select-multiple'];
const props = __props;
const route = useRoute();
useMetadataStore();
ref(sessionStorage.getItem('App-Id'));
const currentId = computed(() => props.id ?? route.query?.id ?? route.query?.mainId ?? route.params?.id);
const lc_meal_consume_jc_pay_typeOptions = ref([]);
const lc_meal_consume_jc_flow_statusOptions = ref([]);
const modelPerms = reactive({});
const formModes = reactive({});
const queryNode = computed(() => {
  const q = route.query || {};
  const raw = q.node || q.panel || q.menu || '';
  return Array.isArray(raw) ? String(raw[0] || '') : String(raw || '')
});
const soloMode = computed(() => {
  const q = route.query || {};
  const raw = q.only ?? q.solo ?? q.embed;
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === true || v === 1 || v === '1' || v === 'true'
});
const activeNode = ref("lc_meal_book_jc");

const mainRecord = ref({});
const mainForm = ref({});
ref(false);
const selectedLeftId = ref(null);
const expandedGroups = reactive({});
const subState = reactive({});
const subSelection = reactive({});
const leftRows = ref([]);
const leftLoading = ref(false);
const leftTotal = ref(0);
const leftPage = ref(1);
const rightRows = ref([]);
const rightLoading = ref(false);
const rightTotal = ref(0);
const rightPage = ref(1);
const leftDetailForm = ref({});
ref(false);
const singleDetailForm = ref({});
ref(false);
const formOpen = ref(false);
const formTitle = ref('');
const formMode = ref('add');
const formId = ref(null);
const formTableName = ref('');
const formExtra = ref({});
const advancedVisible = ref(false);
const advancedTable = ref('');

const headerTitle = computed(() => {
  const v = cellText("lc_meal_book_jc", "meal_date", "date-picker", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_meal_book_jc" || k === "就餐报送" || k === "372697874728882176") return { tableName: "lc_meal_book_jc", moduleName: "就餐报送", id: "372697874728882176", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_fee_standard_jc" || k === "餐费标准" || k === "372697875584520192") return { tableName: "lc_fee_standard_jc", moduleName: "餐费标准", id: "372697875584520192", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_fee_pay_jc" || k === "缴费台账" || k === "372697876024922112") return { tableName: "lc_fee_pay_jc", moduleName: "缴费台账", id: "372697876024922112", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_fee_refund_jc" || k === "退费记录" || k === "372697876461129728") return { tableName: "lc_fee_refund_jc", moduleName: "退费记录", id: "372697876461129728", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_subsidy_jc" || k === "补助名单" || k === "372697876901531648") return { tableName: "lc_subsidy_jc", moduleName: "补助名单", id: "372697876901531648", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_waste_stat_jc" || k === "剩餐统计" || k === "372697877325156352") return { tableName: "lc_waste_stat_jc", moduleName: "剩餐统计", id: "372697877325156352", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_meal_book_jc") return "cat_372697908547555328"
  if (k === "lc_meal_book_jc") return "cat_372697908547555328"
  if (k === "就餐报送") return "cat_372697908547555328"
  if (k === "就餐报送") return "cat_372697908547555328"
  if (k === "lc_fee_standard_jc") return "cat_372697908547555329"
  if (k === "lc_fee_standard_jc") return "cat_372697908547555329"
  if (k === "餐费标准") return "cat_372697908547555329"
  if (k === "餐费标准") return "cat_372697908547555329"
  if (k === "lc_fee_pay_jc") return "cat_372697908547555329"
  if (k === "lc_fee_pay_jc") return "cat_372697908547555329"
  if (k === "缴费台账") return "cat_372697908547555329"
  if (k === "缴费台账") return "cat_372697908547555329"
  if (k === "lc_fee_refund_jc") return "cat_372697908547555329"
  if (k === "lc_fee_refund_jc") return "cat_372697908547555329"
  if (k === "退费记录") return "cat_372697908547555329"
  if (k === "退费记录") return "cat_372697908547555329"
  if (k === "lc_subsidy_jc") return "cat_372697908551749632"
  if (k === "lc_subsidy_jc") return "cat_372697908551749632"
  if (k === "补助名单") return "cat_372697908551749632"
  if (k === "补助名单") return "cat_372697908551749632"
  if (k === "lc_waste_stat_jc") return "cat_372697908551749632"
  if (k === "lc_waste_stat_jc") return "cat_372697908551749632"
  if (k === "剩餐统计") return "cat_372697908551749632"
  if (k === "剩餐统计") return "cat_372697908551749632"
  return ''
}

function isKnownNode(key) {
  const k = String(key || '');
  if (!k) return false
  if (k === 'main' || k === 'lr_panel' || k === 'single_sub') return true
  return !!subOf(k)
}

function cellText(tableName, columnName, componentType, record) {
  if (!record) return '—'
  const raw = record[columnName];
  if (raw === null || raw === undefined || raw === '') return '—'
  if (SELECT_TYPES.includes(componentType)) {
    const label = getLabel(fieldOptions[String(tableName) + '.' + String(columnName)] || [], raw);
    return label == null || label === '' ? formatValue(raw) : label
  }
  return formatValue(raw)
}

function emptyPerm() {
  return { loaded: false, canView: 0, canAdd: 0, canEdit: 0, canDelete: 0, canImport: 0, canExport: 0 }
}

function hasPerm(tableName, key) {
  if (!tableName) return false
  const p = modelPerms[tableName];
  return !!(p && p.loaded && Number(p[key]) === 1)
}

async function loadPermForModel(modelId, tableName) {
  if (!modelId || !tableName) return
  if (!modelPerms[tableName]) modelPerms[tableName] = emptyPerm();
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const p = modelPerms[tableName]
      ;['canView', 'canAdd', 'canEdit', 'canDelete', 'canImport', 'canExport'].forEach(k => {
        if (res.data[k] !== undefined && res.data[k] !== null) {
          p[k] = Number(res.data[k]) === 1 ? 1 : 0;
        }
      });
      if (res.data.canList != null && res.data.canView == null) {
        p.canView = Number(res.data.canList) === 1 ? 1 : 0;
      }
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerms[tableName].loaded = true;
  }
}

async function loadAllModelPermissions() {
  await Promise.all([
    loadPermForModel(mainModelId, mainTableName),
    loadPermForModel("372697874728882176", "lc_meal_book_jc"),
    loadPermForModel("372697875584520192", "lc_fee_standard_jc"),
    loadPermForModel("372697876024922112", "lc_fee_pay_jc"),
    loadPermForModel("372697876461129728", "lc_fee_refund_jc"),
    loadPermForModel("372697876901531648", "lc_subsidy_jc"),
    loadPermForModel("372697877325156352", "lc_waste_stat_jc"),
    loadPermForModel("372697875169284096", "lc_meal_consume_jc"),
    loadPermForModel("372697876024922112", "lc_fee_pay_jc")
  ]);
}

function parseTextOptions(raw) {
  if (raw == null) return []
  const text = String(raw).trim();
  if (!text || text === '[]') return []
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      return parsed.map(item => {
        if (item == null || typeof item !== 'object') {
          const s = String(item);
          return { id: s, label: s, name: s }
        }
        const id = item.id ?? item.value ?? '';
        const label = item.label || item.name || String(id);
        const node = { id, label, name: item.name || label };
        if (Array.isArray(item.children) && item.children.length) {
          node.children = parseTextOptions(JSON.stringify(item.children));
        }
        return node
      })
    }
  } catch (e) { /* ignore */ }
  return text.split(',').map(item => {
    const parts = item.split(':');
    const id = (parts[0] || '').trim();
    const label = (parts.length > 1 ? parts.slice(1).join(':') : parts[0] || '').trim();
    return { id, label, name: label }
  }).filter(o => o.id !== '' || o.label !== '')
}

async function loadAllFieldOptions() {
  fieldOptions["lc_meal_book_jc.meal_mode"] = parseTextOptions("包餐:包餐,选餐:选餐,临时加餐:临时加餐");
  fieldOptions["lc_fee_standard_jc.standard_status"] = parseTextOptions("草稿:草稿,已生效:已生效,已停用:已停用");
  fieldOptions["lc_fee_pay_jc.pay_channel"] = parseTextOptions("线上缴费:线上缴费,学校代收:学校代收,银行代扣:银行代扣");
  fieldOptions["lc_fee_refund_jc.refund_reason"] = parseTextOptions("停餐:停餐,转学:转学,请假:请假,其他:其他");
  fieldOptions["lc_subsidy_jc.grant_type"] = parseTextOptions("直接供餐:直接供餐,资金拨付:资金拨付");
  fieldOptions["lc_subsidy_jc.public_status"] = parseTextOptions("待公示:待公示,已公示:已公示");
  fieldOptions["lc_meal_consume_jc.pay_type"] = parseTextOptions("校园卡:校园卡,人脸识别:人脸识别,二维码:二维码");
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  lc_meal_consume_jc_pay_typeOptions.value = [{"id":"校园卡","label":"校园卡","name":"校园卡"},{"id":"人脸识别","label":"人脸识别","name":"人脸识别"},{"id":"二维码","label":"二维码","name":"二维码"}];
  lc_meal_consume_jc_flow_statusOptions.value = [{"id":"正常","label":"正常","name":"正常"},{"id":"重复扣费","label":"重复扣费","name":"重复扣费"},{"id":"疑似盗刷","label":"疑似盗刷","name":"疑似盗刷"},{"id":"已申诉","label":"已申诉","name":"已申诉"}];
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
  // no switch/upload fields
  return form
}

function getLabel(options, value) {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = JSON.parse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (!node || typeof node !== 'object') continue
      if (String(node.id ?? node.value) === String(val)) return node.name || node.label
      if (Array.isArray(node.children) && node.children.length > 0) {
        for (const child of node.children) {
          if (child != null) stack.push(child);
        }
      }
    }
    return val
  };
  if (Array.isArray(valArr)) return valArr.map(v => getValueLabel(v)).join(', ')
  return getValueLabel(valArr)
}

subState["lc_meal_book_jc"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_meal_book_jc"] = [];
subState["lc_fee_standard_jc"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_fee_standard_jc"] = [];
subState["lc_fee_pay_jc"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_fee_pay_jc"] = [];
subState["lc_fee_refund_jc"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_fee_refund_jc"] = [];
subState["lc_subsidy_jc"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_subsidy_jc"] = [];
subState["lc_waste_stat_jc"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_waste_stat_jc"] = [];

function selectNavNode(key) {
  const next = resolveNodeKey(key);
  activeNode.value = next;
  const gk = groupKeyOf(next);
  if (gk) expandedGroups[gk] = true;
  refreshActivePanel();
}

function resolveNodeKey(raw) {
  if (!raw && raw !== 0) return defaultNodeKey()
  const key = String(raw);
  const sub = subOf(key);
  if (sub) return sub.tableName
  if ((key === leftTableName || key === leftModuleName || key === 'lr_panel')) return 'lr_panel'
  if (key === 'main') return 'main'
  return defaultNodeKey()
}

function defaultNodeKey() {
  return "lc_meal_book_jc"
}

function applyRouteNode() {
  const raw = queryNode.value;
  if (!raw) {
    activeNode.value = defaultNodeKey();
    refreshActivePanel();
    return
  }
  selectNavNode(raw);
}

function toggleGroup(key) {
  expandedGroups[key] = expandedGroups[key] === false;
}

function formatValue(v) {
  if (v === null || v === undefined || v === '') return '—'
  if (typeof v === 'object') { try { return JSON.stringify(v) } catch (e) { return String(v) } }
  return v
}

function buildRelateQuery(linkMode, fkColumn, relateField, parentId, parentTable) {
  // 无父级或无有效关联条件时，返回不可能命中的条件，禁止查全表
  const empty = { id: -1 };
  if (!parentId) return empty
  if (linkMode === 'fk' && fkColumn) {
    return { [fkColumn]: parentId }
  }
  // relation：走中间表（bind 只写中间表，不能靠父行字段拼 id）
  if (linkMode === 'relation' && relateField && parentTable) {
    return {
      relateMainTable: parentTable,
      relateMainId: parentId,
      relateFieldName: relateField
    }
  }
  return empty
}

/** 专用列表数据服务参数：mainId + 查询条件（不再走默认 /lowCode/data 列表） */
function buildListServiceParams(mainId, query) {
  if (!mainId) return null
  return { mainId, ...cleanQuery(query) }
}

/** 解析数据服务列表结果：AjaxResult.data 内为 TableDataInfo，兼容顶层 rows */
function normalizeServiceListResult(res) {
  if (!res) return { rows: [], total: 0 }
  let payload = res;
  if (res.data != null && (Array.isArray(res.data) || Array.isArray(res.data.rows) || res.data.total != null)) {
    payload = res.data;
  }
  let rows = [];
  if (Array.isArray(payload)) {
    rows = payload;
  } else if (Array.isArray(payload?.rows)) {
    rows = payload.rows;
  } else if (Array.isArray(res.rows)) {
    rows = res.rows;
  }
  rows = rows.filter(r => r != null);
  const total = Array.isArray(payload)
    ? rows.length
    : (Number(payload?.total ?? res.total) || rows.length || 0);
  return { rows, total }
}

async function fetchListByService(serviceCode, params, page, pageSize) {
  if (!serviceCode) {
    console.warn('缺少 listServiceCode，跳过默认全表查询');
    return { rows: [], total: 0 }
  }
  if (!params || params.mainId == null || params.mainId === '') {
    return { rows: [], total: 0 }
  }
  const res = await request({
    url: '/api/lc/data-service/' + serviceCode,
    method: 'get',
    params: { ...params, pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return normalizeServiceListResult(res)
}

async function fetchList(tableName, params, page, pageSize) {
  const res = await request({
    url: '/lowCode/data/' + tableName + '/list',
    method: 'get',
    params: { ...(params || {}), pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return { rows: res.rows || [], total: res.total || 0 }
}

async function loadMainRecord() {
  if (!currentId.value) {
    mainRecord.value = {};
    mainForm.value = {};
    return
  }
  try {
    const res = await request({ url: '/lowCode/data/' + mainTableName + '/' + currentId.value, method: 'get' });
    if (res.code === 200 && res.data) {
      mainRecord.value = res.data;
      mainForm.value = normalizeLoadedForm(mainTableName, res.data);
    }
  } catch (e) { console.error(e); }
}

function cleanQuery(query) {
  const out = {};
  Object.keys(query || {}).forEach(k => {
    const v = query[k];
    if (v !== undefined && v !== null && v !== '') out[k] = v;
  });
  return out
}

function asSub(tableName) {
  return subOf(tableName)
}

async function loadSubList(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.rows = [];
    state.total = 0;
    return
  }
  state.loading = true;
  try {
    // 子模块列表必须按关联主模块过滤，只走专用数据服务，禁止 /lowCode/data/.../list
    const data = await fetchListByService(sub.listServiceCode, buildListServiceParams(currentId.value, state.query), state.page, state.pageSize);
    state.rows = data.rows;
    state.total = data.total;
  } catch (e) {
    console.error(e);
    state.rows = [];
    state.total = 0;
  } finally { state.loading = false; }
}

async function loadSubForm(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.form = normalizeLoadedForm(sub.tableName, {});
    return
  }
  state.loading = true;
  try {
    if (sub.linkMode === 'relation' && sub.relateFieldName) {
      const relRes = await request({
        url: '/lowCode/data/' + mainTableName + '/' + currentId.value + '/relations/' + sub.relateFieldName,
        method: 'get'
      });
      const relateId = (relRes.code === 200 && Array.isArray(relRes.data) && relRes.data[0])
        ? (relRes.data[0].relateId || relRes.data[0].relate_id)
        : null;
      if (!relateId) {
        state.form = normalizeLoadedForm(sub.tableName, {});
        return
      }
      const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + relateId, method: 'get' });
      state.form = normalizeLoadedForm(sub.tableName, (res.code === 200 && res.data) ? res.data : {});
      return
    }
    const params = buildRelateQuery(sub.linkMode, sub.fkColumnName, sub.relateFieldName, currentId.value, mainTableName);
    const data = await fetchList(sub.tableName, params, 1, 1);
    state.form = normalizeLoadedForm(sub.tableName, data.rows[0] || {});
  } catch (e) {
    console.error(e);
    state.form = normalizeLoadedForm(sub.tableName, {});
  } finally { state.loading = false; }
}

async function loadSubPanel(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!subState[sub.tableName]) {
    subState[sub.tableName] = {
      rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false,
      form: {}, query: {}
    };
    subSelection[sub.tableName] = [];
  }
  formModes[sub.tableName] = 'view';
  if (sub.oneToOne) await loadSubForm(sub.tableName);
  else await loadSubList(sub.tableName);
}

function runSubQuery(tableName) {
  const sub = asSub(tableName);
  if (!sub) return
  const state = subState[sub.tableName];
  if (state) state.page = 1;
  loadSubList(sub.tableName);
}

function resetSubQuery(tableName) {
  const sub = asSub(tableName);
  if (!sub) return
  const state = subState[sub.tableName];
  if (state) {
    state.query = {};
    state.page = 1;
  }
  loadSubList(sub.tableName);
}

function openAdvancedQuery(tableName) {
  advancedTable.value = tableName;
  advancedVisible.value = true;
}

function onSubSelectionChange(tableName, rows) {
  subSelection[tableName] = rows || [];
}

function hasSingleSelection(tableName) {
  return (subSelection[tableName] || []).length === 1
}

function hasSelection(tableName) {
  return (subSelection[tableName] || []).length > 0
}

async function removeSelected(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!hasPerm(sub.tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  const rows = subSelection[sub.tableName] || [];
  if (!rows.length) {
    ElMessage.warning('请选择要删除的数据');
    return
  }
  const ids = rows.map(r => r.id).filter(Boolean);
  if (!ids.length) return
  try {
    await ElMessageBox.confirm('确认删除选中的 ' + ids.length + ' 条记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + ids.join(','), method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      subSelection[sub.tableName] = [];
      await loadSubList(sub.tableName);
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function editSelected(tableName) {
  const row = (subSelection[tableName] || [])[0];
  if (!row) return
  openEditor('sub', row, tableName, 'edit');
}

function viewSelected(tableName) {
  const row = (subSelection[tableName] || [])[0];
  if (!row) return
  openEditor('sub', row, tableName, 'view');
}

function exportSubList(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!hasPerm(sub.tableName, 'canExport')) {
    ElMessage.warning('没有导出权限');
    return
  }
  if (!sub.listServiceCode || !currentId.value) {
    ElMessage.warning('暂无可导出的关联数据');
    return
  }
  const state = subState[sub.tableName];
  const params = new URLSearchParams({
    ...buildListServiceParams(currentId.value, state?.query),
    pageNum: 1,
    pageSize: 10000
  });
  window.open('/api/lc/data-service/' + sub.listServiceCode + '?' + params.toString(), '_blank');
}

async function openDetailView(tableName, row) {
  if (!tableName || !row?.id) return
  const sub = subOf(tableName);
  if (sub) {
    openEditor('sub', row, sub.tableName, 'view');
    return
  }
  if (rightTableName === tableName) {
    openEditor('right', row, null, 'view');
    return
  }
  if (leftTableName === tableName) {
    openEditor('left', row, null, 'view');
    return
  }
  ElMessage.warning('没有查看权限');
}

async function loadLeftList() {
  const serviceCode = leftListServiceCode ;
  if (!currentId.value) {
    leftRows.value = [];
    leftTotal.value = 0;
    return
  }
  leftLoading.value = true;
  try {
    const data = await fetchListByService(serviceCode, buildListServiceParams(currentId.value, {}), leftPage.value, leftPageSize);
    leftRows.value = data.rows;
    leftTotal.value = data.total;
    // 当前就在左右列表/单子模块面板时，才自动选中第一条；否则保持分类节点选中
    const leftPanelActive = activeNode.value === 'lr_panel' || activeNode.value === 'single_sub';
    if (!selectedLeftId.value && data.rows.length && leftPanelActive) {
      onLeftRowClick(data.rows[0]);
    }
  } catch (e) {
    console.error(e);
    leftRows.value = [];
    leftTotal.value = 0;
  } finally { leftLoading.value = false; }
}

async function loadRightList() {
  if (!selectedLeftId.value) {
    rightRows.value = [];
    rightTotal.value = 0;
    return
  }
  rightLoading.value = true;
  try {
    const data = await fetchListByService(
      rightListServiceCode,
      buildListServiceParams(selectedLeftId.value, {}),
      rightPage.value,
      rightPageSize
    );
    rightRows.value = data.rows;
    rightTotal.value = data.total;
  } catch (e) {
    console.error(e);
    rightRows.value = [];
    rightTotal.value = 0;
  } finally { rightLoading.value = false; }
}

async function loadSingleDetail() {
  if (!selectedLeftId.value || true) {
    singleDetailForm.value = {};
    return
  }
}

function onLeftRowClick(row) {
  selectedLeftId.value = row?.id;
  formModes[leftTableName] = 'view';
  {
    selectNavNode('lr_panel');
    rightPage.value = 1;
    loadRightList();
  }
}

function leftCardTagClass(v) {
  const s = v == null ? '' : String(v);
  if (/高|urgent|high/i.test(s)) return 'tag-high'
  if (/中|important|medium/i.test(s)) return 'tag-mid'
  if (/低|normal|low/i.test(s)) return 'tag-low'
  return 'tag-default'
}

function leftCardProgress(v) {
  const s = v == null ? '' : String(v);
  if (!s) return ''
  if (/%$/.test(s)) return s
  if (/^\d+(\.\d+)?$/.test(s)) return s + '%'
  return s
}

async function removeLeftRow(row) {
  const id = row?.id;
  if (!id) return
  const tableName = leftTableName ;
  await removeRow(tableName, id, async () => {
    if (String(selectedLeftId.value) === String(id)) {
      selectedLeftId.value = null;
      rightRows.value = [];
      leftDetailForm.value = {};
      singleDetailForm.value = {};
    }
    await loadLeftList();
  });
}

function openEditor(mode, row, tableNameArg, pageMode) {
  let tableName = '';
  let title = '编辑';
  const extra = { _panelMode: mode };
  const sub = mode === 'sub' ? subOf(tableNameArg) : null;
  if (mode === 'sub' && sub) {
    tableName = sub.tableName;
    title = (row ? '修改' : '新增') + (sub.moduleName || '');
    extra._subTableName = sub.tableName;
    if (!row && currentId.value) {
      if (sub.linkMode === 'fk' && sub.fkColumnName) {
        extra._fkColumn = sub.fkColumnName;
        extra._fkValue = currentId.value;
      } else if (sub.linkMode === 'relation' && sub.relateFieldName) {
        extra._relateMainTable = mainTableName;
        extra._relateMainId = currentId.value;
        extra._relateFieldName = sub.relateFieldName;
      } else if (sub.linkMode === 'reverse' && sub.relateFieldName) {
        extra._reverseFieldName = sub.relateFieldName;
        extra._reverseRelateTable = mainTableName;
        extra._reverseRelateId = currentId.value;
      }
    }
  } else if (mode === 'left') {
    tableName = leftTableName;
    title = (row ? '修改' : '新增') + (leftModuleName);
    if (!row && currentId.value) ;
  } else if (mode === 'right') {
    tableName = rightTableName;
    title = (row ? '修改' : '新增') + (rightModuleName);
    if (!row && selectedLeftId.value) ;
  }
  if (!tableName) {
    ElMessage.warning('未配置目标模块');
    return
  }
  if ((mode === 'sub' || mode === 'left') && !currentId.value) {
    ElMessage.warning('请先选择主数据');
    return
  }
  if (mode === 'right' && !selectedLeftId.value) {
    ElMessage.warning('请先选择左侧数据');
    return
  }
  const resolvedMode = pageMode || (row?.id ? 'edit' : 'add');
  if (resolvedMode === 'view') {
    if (!hasPerm(tableName, 'canView')) {
      ElMessage.warning('没有查看权限');
      return
    }
    title = '查看' + (title.replace(/^(修改|新增)/, '') || '');
  } else if (resolvedMode === 'edit') {
    if (!hasPerm(tableName, 'canEdit')) {
      ElMessage.warning('没有修改权限');
      return
    }
  } else if (!hasPerm(tableName, 'canAdd')) {
    ElMessage.warning('没有新增权限');
    return
  }
  formTableName.value = tableName;
  formMode.value = resolvedMode;
  formId.value = row?.id || null;
  formTitle.value = title;
  formExtra.value = extra;
  formOpen.value = true;
}

function getFormPath() {
  if (!formTableName.value) return ''
  const path = '/dynamic/' + formTableName.value + '/form';
  const aid = sessionStorage.getItem('App-Id');
  return aid ? ('/app/' + aid + path) : path
}

function handleFormSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = id;
}

async function reloadAfterForm(extra) {
  const ctx = extra || formExtra.value || {};
  if (ctx._panelMode === 'sub' && ctx._subTableName) {
    const sub = subOf(ctx._subTableName);
    if (sub) await loadSubPanel(sub.tableName);
  } else if (ctx._panelMode === 'left') {
    await loadLeftList();
  } else if (ctx._panelMode === 'right') {
    await loadRightList();
  }
}

async function handleFormSuccess(entryId) {
  const extra = formExtra.value || {};
  const tableName = formTableName.value;
  const wasAdd = formMode.value === 'add';
  formOpen.value = false;
  if (wasAdd && entryId) {
    // relation：写入父模块关联（子→孙 时父=子模块；主→子 时父=主模块）
    if (extra._relateMainTable && extra._relateMainId && extra._relateFieldName) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: extra._relateMainTable,
            mainId: extra._relateMainId,
            fieldName: extra._relateFieldName,
            relateTable: tableName,
            relateIds: [entryId]
          }
        });
      } catch (e) {
        console.error('绑定关联失败:', e);
      }
    }
    // 反向：相关字段在子表，中间表 main=新建子记录，relate=当前父记录
    if (extra._reverseFieldName && extra._reverseRelateTable && extra._reverseRelateId) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: tableName,
            mainId: entryId,
            fieldName: extra._reverseFieldName,
            relateTable: extra._reverseRelateTable,
            relateIds: [extra._reverseRelateId]
          }
        });
      } catch (e) {
        console.error('绑定反向关联失败:', e);
      }
    }
    // fk：回写子/孙表外键列
    if (extra._fkColumn && extra._fkValue) {
      try {
        await request({
          url: '/lowCode/data/' + tableName + '/' + entryId,
          method: 'put',
          data: { id: entryId, [extra._fkColumn]: extra._fkValue }
        });
      } catch (e) {
        console.error('回写外键失败:', e);
      }
    }
  }
  // 绑到主表时刷新主记录；绑到左侧子表时刷新右侧孙列表（走中间表查询）
  if (extra._relateMainTable && String(extra._relateMainTable) === String(mainTableName)) {
    await loadMainRecord();
  }
  await reloadAfterForm(extra);
}

async function handleFormDialogClose() {
  await reloadAfterForm(formExtra.value);
}

async function removeRow(tableName, id, reloadFn) {
  if (!tableName || !id) return
  if (!hasPerm(tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  try {
    await ElMessageBox.confirm('确认删除该记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + tableName + '/' + id, method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      if (typeof reloadFn === 'function') await reloadFn();
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function refreshActivePanel() {
  const key = String(activeNode.value || '');
  if (!key || key === 'main') return
  if (key === 'lr_panel') {
    loadLeftList();
    if (selectedLeftId.value) {
      loadRightList();
    }
    return
  }
  if (key === 'single_sub') {
    loadLeftList();
    if (selectedLeftId.value) loadSingleDetail();
    return
  }
  const sub = subOf(key);
  if (sub) loadSubPanel(sub.tableName);
}

watch(currentId, async () => {
  selectedLeftId.value = null;
  await loadMainRecord();
  await loadLeftList();
  refreshActivePanel();
});

watch(queryNode, () => {
  applyRouteNode();
});

onMounted(async () => {
  expandedGroups["cat_372697908547555328"] = true;
  expandedGroups["cat_372697908547555329"] = true;
  expandedGroups["cat_372697908551749632"] = true;
  await loadAllModelPermissions();
  await loadAllFieldOptions();
  await loadMainRecord();
  applyRouteNode();
  await loadLeftList();
  refreshActivePanel();
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", {
    class: normalizeClass(["wb-detail", { 'wb-solo': soloMode.value }])
  }, [
    (!soloMode.value)
      ? (openBlock(), createElementBlock("div", _hoisted_1, [
          createElementVNode("div", _hoisted_2, [
            createElementVNode("div", _hoisted_3, toDisplayString(headerTitle.value), 1),
            createElementVNode("div", _hoisted_4, [
              createElementVNode("div", _hoisted_5, [
                _cache[174] || (_cache[174] = createElementVNode("span", { class: "wb-info-label" }, "班级：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_meal_book_jc", "class_name", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[175] || (_cache[175] = createElementVNode("span", { class: "wb-info-label" }, "就餐方式：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_meal_book_jc", "meal_mode", "select", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[176] || (_cache[176] = createElementVNode("span", { class: "wb-info-label" }, "就餐人数：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_meal_book_jc", "diner_count", "input-number", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[177] || (_cache[177] = createElementVNode("span", { class: "wb-info-label" }, "停餐人数：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_meal_book_jc", "stop_count", "input-number", mainRecord.value)), 1)
              ])
            ])
          ])
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_13, [
      (!soloMode.value)
        ? (openBlock(), createElementBlock("div", _hoisted_14, [
            createElementVNode("div", _hoisted_15, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372697908547555328'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_372697908547555328')))
              }, [
                _cache[178] || (_cache[178] = createElementVNode("span", null, "就餐", -1)),
                createElementVNode("span", _hoisted_16, toDisplayString(expandedGroups['cat_372697908547555328'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_17, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_meal_book_jc' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_meal_book_jc')))
                }, [...(_cache[179] || (_cache[179] = [
                  createElementVNode("span", null, "就餐报送", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372697908547555328'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372697908547555329'] !== false }]),
                onClick: _cache[2] || (_cache[2] = $event => (toggleGroup('cat_372697908547555329')))
              }, [
                _cache[180] || (_cache[180] = createElementVNode("span", null, "费用", -1)),
                createElementVNode("span", _hoisted_19, toDisplayString(expandedGroups['cat_372697908547555329'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_20, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_fee_standard_jc' }]),
                  onClick: _cache[3] || (_cache[3] = $event => (selectNavNode('lc_fee_standard_jc')))
                }, [...(_cache[181] || (_cache[181] = [
                  createElementVNode("span", null, "餐费标准", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_fee_pay_jc' }]),
                  onClick: _cache[4] || (_cache[4] = $event => (selectNavNode('lc_fee_pay_jc')))
                }, [...(_cache[182] || (_cache[182] = [
                  createElementVNode("span", null, "缴费台账", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_fee_refund_jc' }]),
                  onClick: _cache[5] || (_cache[5] = $event => (selectNavNode('lc_fee_refund_jc')))
                }, [...(_cache[183] || (_cache[183] = [
                  createElementVNode("span", null, "退费记录", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372697908547555329'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372697908551749632'] !== false }]),
                onClick: _cache[6] || (_cache[6] = $event => (toggleGroup('cat_372697908551749632')))
              }, [
                _cache[184] || (_cache[184] = createElementVNode("span", null, "补助与浪费", -1)),
                createElementVNode("span", _hoisted_22, toDisplayString(expandedGroups['cat_372697908551749632'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_23, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_subsidy_jc' }]),
                  onClick: _cache[7] || (_cache[7] = $event => (selectNavNode('lc_subsidy_jc')))
                }, [...(_cache[185] || (_cache[185] = [
                  createElementVNode("span", null, "补助名单", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_waste_stat_jc' }]),
                  onClick: _cache[8] || (_cache[8] = $event => (selectNavNode('lc_waste_stat_jc')))
                }, [...(_cache[186] || (_cache[186] = [
                  createElementVNode("span", null, "剩餐统计", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372697908551749632'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_24, [
              createElementVNode("div", _hoisted_25, [
                createElementVNode("div", _hoisted_26, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Grid))
                    ]),
                    _: 1
                  }),
                  _cache[187] || (_cache[187] = createElementVNode("span", null, "消费流水", -1))
                ]),
                (modelPerms['lc_meal_consume_jc']?.canAdd === 1)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      type: "primary",
                      size: "small",
                      onClick: _cache[9] || (_cache[9] = $event => (openEditor('left', null)))
                    }, {
                      default: withCtx(() => [...(_cache[188] || (_cache[188] = [
                        createTextVNode(" 添加消费流水 ", -1)
                      ]))]),
                      _: 1
                    }))
                  : createCommentVNode("", true)
              ]),
              withDirectives((openBlock(), createElementBlock("div", _hoisted_27, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(leftRows.value, (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row?.id,
                    class: normalizeClass(["wb-left-card", { active: String(selectedLeftId.value) === String(row?.id) }]),
                    onClick: $event => (onLeftRowClick(row))
                  }, [
                    createElementVNode("div", {
                      class: "wb-left-card-ops",
                      onClick: _cache[10] || (_cache[10] = withModifiers(() => {}, ["stop"]))
                    }, [
                      (modelPerms['lc_meal_consume_jc']?.canEdit === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            link: "",
                            type: "primary",
                            onClick: $event => (openEditor('left', row, null, 'edit'))
                          }, {
                            default: withCtx(() => [...(_cache[189] || (_cache[189] = [
                              createTextVNode("编辑", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true),
                      (modelPerms['lc_meal_consume_jc']?.canDelete === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 1,
                            link: "",
                            type: "danger",
                            onClick: $event => (removeLeftRow(row))
                          }, {
                            default: withCtx(() => [...(_cache[190] || (_cache[190] = [
                              createTextVNode("删除", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_29, [
                      createElementVNode("div", {
                        class: "wb-left-card-title",
                        title: (row && row['consume_time'] != null ? row['consume_time'] : '')
                      }, toDisplayString((row && row['consume_time'] != null ? row['consume_time'] : '') || '-'), 9, _hoisted_30)
                    ]),
                    createElementVNode("div", _hoisted_31, [
                      createElementVNode("span", {
                        class: normalizeClass(["wb-left-card-tag", leftCardTagClass((row && row['diner_name'] != null ? row['diner_name'] : ''))])
                      }, toDisplayString((row && row['diner_name'] != null ? row['diner_name'] : '')), 3),
                      createElementVNode("span", _hoisted_32, toDisplayString(leftCardProgress((row && row['class_name'] != null ? row['class_name'] : ''))), 1)
                    ]),
                    createElementVNode("div", _hoisted_33, toDisplayString((row && row['window_no'] != null ? row['window_no'] : '')), 1),
                    createElementVNode("div", _hoisted_34, toDisplayString((row && row['pay_type'] != null ? row['pay_type'] : '')), 1),
                    createElementVNode("div", _hoisted_35, toDisplayString((row && row['dish_name'] != null ? row['dish_name'] : '')), 1)
                  ], 10, _hoisted_28))
                }), 128)),
                (!leftLoading.value && !(leftRows.value || []).length)
                  ? (openBlock(), createBlock(_component_el_empty, {
                      key: 0,
                      "image-size": 48,
                      description: "暂无数据"
                    }))
                  : createCommentVNode("", true)
              ])), [
                [_directive_loading, leftLoading.value]
              ]),
              (leftTotal.value > 0)
                ? (openBlock(), createBlock(_component_el_pagination, {
                    key: 0,
                    class: "wb-pager",
                    small: "",
                    layout: "prev, pager, next",
                    total: leftTotal.value,
                    "current-page": leftPage.value,
                    "onUpdate:currentPage": _cache[11] || (_cache[11] = $event => ((leftPage).value = $event)),
                    "page-size": leftPageSize,
                    onCurrentChange: loadLeftList
                  }, null, 8, ["total", "current-page"]))
                : createCommentVNode("", true)
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_36, [
        withDirectives(createElementVNode("div", _hoisted_37, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_38, [
                  createElementVNode("div", _hoisted_39, [
                    createElementVNode("div", _hoisted_40, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_meal_book_jc'].query['meal_date'],
                        "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((subState['lc_meal_book_jc'].query['meal_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择就餐日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_41, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_meal_book_jc'].query['class_name'],
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((subState['lc_meal_book_jc'].query['class_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入班级",
                        onKeyup: _cache[14] || (_cache[14] = withKeys($event => (runSubQuery('lc_meal_book_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_42, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_meal_book_jc'].query['meal_mode'],
                        "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((subState['lc_meal_book_jc'].query['meal_mode']) = $event)),
                        clearable: "",
                        placeholder: "请选择就餐方式",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_43, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_meal_book_jc'].query['diner_count'],
                        "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((subState['lc_meal_book_jc'].query['diner_count']) = $event)),
                        clearable: "",
                        placeholder: "请输入就餐人数",
                        onKeyup: _cache[17] || (_cache[17] = withKeys($event => (runSubQuery('lc_meal_book_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_44, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[18] || (_cache[18] = $event => (runSubQuery('lc_meal_book_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[191] || (_cache[191] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[19] || (_cache[19] = $event => (resetSubQuery('lc_meal_book_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[192] || (_cache[192] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[20] || (_cache[20] = $event => (openAdvancedQuery('lc_meal_book_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[193] || (_cache[193] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_meal_book_jc']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[21] || (_cache[21] = $event => (openEditor('sub', null, 'lc_meal_book_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[194] || (_cache[194] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_meal_book_jc']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_meal_book_jc'),
                          onClick: _cache[22] || (_cache[22] = $event => (editSelected('lc_meal_book_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[195] || (_cache[195] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_meal_book_jc']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_meal_book_jc'),
                          onClick: _cache[23] || (_cache[23] = $event => (removeSelected('lc_meal_book_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[196] || (_cache[196] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_meal_book_jc']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_meal_book_jc'),
                          onClick: _cache[24] || (_cache[24] = $event => (viewSelected('lc_meal_book_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[197] || (_cache[197] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_meal_book_jc']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[25] || (_cache[25] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[198] || (_cache[198] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_meal_book_jc']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[26] || (_cache[26] = $event => (exportSubList('lc_meal_book_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[199] || (_cache[199] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_meal_book_jc']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[27] || (_cache[27] = rows => onSubSelectionChange('lc_meal_book_jc', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "就餐日期",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_meal_book_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_meal_book_jc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_meal_book_jc", "meal_date", "date", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_45, toDisplayString(cellText("lc_meal_book_jc", "meal_date", "date", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "班级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_meal_book_jc", "class_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "就餐方式",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_meal_book_jc", "meal_mode", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "就餐人数",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_meal_book_jc", "diner_count", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "停餐人数",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_meal_book_jc", "stop_count", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "报送人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_meal_book_jc", "reporter", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_meal_book_jc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_meal_book_jc', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[200] || (_cache[200] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_meal_book_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_meal_book_jc', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[201] || (_cache[201] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_meal_book_jc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_meal_book_jc', row.id, () => loadSubList('lc_meal_book_jc')))
                            }, {
                              default: withCtx(() => [...(_cache[202] || (_cache[202] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_meal_book_jc']?.loading]
                ]),
                ((subState['lc_meal_book_jc']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_meal_book_jc'].total,
                      "current-page": subState['lc_meal_book_jc'].page,
                      "onUpdate:currentPage": _cache[28] || (_cache[28] = $event => ((subState['lc_meal_book_jc'].page) = $event)),
                      "page-size": subState['lc_meal_book_jc'].pageSize,
                      onCurrentChange: _cache[29] || (_cache[29] = () => loadSubList('lc_meal_book_jc'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_meal_book_jc']
        ]),
        withDirectives(createElementVNode("div", _hoisted_46, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_47, [
                  createElementVNode("div", _hoisted_48, [
                    createElementVNode("div", _hoisted_49, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_fee_standard_jc'].query['term'],
                        "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((subState['lc_fee_standard_jc'].query['term']) = $event)),
                        clearable: "",
                        placeholder: "请输入学期",
                        onKeyup: _cache[31] || (_cache[31] = withKeys($event => (runSubQuery('lc_fee_standard_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_50, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_fee_standard_jc'].query['fee_amount'],
                        "onUpdate:modelValue": _cache[32] || (_cache[32] = $event => ((subState['lc_fee_standard_jc'].query['fee_amount']) = $event)),
                        clearable: "",
                        placeholder: "请输入收费标准(元)",
                        onKeyup: _cache[33] || (_cache[33] = withKeys($event => (runSubQuery('lc_fee_standard_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_51, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_fee_standard_jc'].query['fee_item'],
                        "onUpdate:modelValue": _cache[34] || (_cache[34] = $event => ((subState['lc_fee_standard_jc'].query['fee_item']) = $event)),
                        clearable: "",
                        placeholder: "请输入收费项目",
                        onKeyup: _cache[35] || (_cache[35] = withKeys($event => (runSubQuery('lc_fee_standard_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_52, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_fee_standard_jc'].query['effect_date'],
                        "onUpdate:modelValue": _cache[36] || (_cache[36] = $event => ((subState['lc_fee_standard_jc'].query['effect_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择生效日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_53, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[37] || (_cache[37] = $event => (runSubQuery('lc_fee_standard_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[203] || (_cache[203] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[38] || (_cache[38] = $event => (resetSubQuery('lc_fee_standard_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[204] || (_cache[204] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[39] || (_cache[39] = $event => (openAdvancedQuery('lc_fee_standard_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[205] || (_cache[205] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_fee_standard_jc']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[40] || (_cache[40] = $event => (openEditor('sub', null, 'lc_fee_standard_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[206] || (_cache[206] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_standard_jc']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_fee_standard_jc'),
                          onClick: _cache[41] || (_cache[41] = $event => (editSelected('lc_fee_standard_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[207] || (_cache[207] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_standard_jc']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_fee_standard_jc'),
                          onClick: _cache[42] || (_cache[42] = $event => (removeSelected('lc_fee_standard_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[208] || (_cache[208] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_standard_jc']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_fee_standard_jc'),
                          onClick: _cache[43] || (_cache[43] = $event => (viewSelected('lc_fee_standard_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[209] || (_cache[209] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_standard_jc']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[44] || (_cache[44] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[210] || (_cache[210] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_standard_jc']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[45] || (_cache[45] = $event => (exportSubList('lc_fee_standard_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[211] || (_cache[211] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_fee_standard_jc']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[46] || (_cache[46] = rows => onSubSelectionChange('lc_fee_standard_jc', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学期",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_fee_standard_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_fee_standard_jc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_fee_standard_jc", "term", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_54, toDisplayString(cellText("lc_fee_standard_jc", "term", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "收费标准(元)",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_standard_jc", "fee_amount", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "收费项目",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_standard_jc", "fee_item", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "退费比例(%)",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_standard_jc", "refund_rate", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "生效日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_standard_jc", "effect_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "标准状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_standard_jc", "standard_status", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_fee_standard_jc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_fee_standard_jc', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[212] || (_cache[212] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fee_standard_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_fee_standard_jc', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[213] || (_cache[213] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fee_standard_jc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_fee_standard_jc', row.id, () => loadSubList('lc_fee_standard_jc')))
                            }, {
                              default: withCtx(() => [...(_cache[214] || (_cache[214] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_fee_standard_jc']?.loading]
                ]),
                ((subState['lc_fee_standard_jc']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_fee_standard_jc'].total,
                      "current-page": subState['lc_fee_standard_jc'].page,
                      "onUpdate:currentPage": _cache[47] || (_cache[47] = $event => ((subState['lc_fee_standard_jc'].page) = $event)),
                      "page-size": subState['lc_fee_standard_jc'].pageSize,
                      onCurrentChange: _cache[48] || (_cache[48] = () => loadSubList('lc_fee_standard_jc'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_fee_standard_jc']
        ]),
        withDirectives(createElementVNode("div", _hoisted_55, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_56, [
                  createElementVNode("div", _hoisted_57, [
                    createElementVNode("div", _hoisted_58, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_fee_pay_jc'].query['student_name'],
                        "onUpdate:modelValue": _cache[49] || (_cache[49] = $event => ((subState['lc_fee_pay_jc'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[50] || (_cache[50] = withKeys($event => (runSubQuery('lc_fee_pay_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_59, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_fee_pay_jc'].query['class_name'],
                        "onUpdate:modelValue": _cache[51] || (_cache[51] = $event => ((subState['lc_fee_pay_jc'].query['class_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入班级",
                        onKeyup: _cache[52] || (_cache[52] = withKeys($event => (runSubQuery('lc_fee_pay_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_60, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_fee_pay_jc'].query['term'],
                        "onUpdate:modelValue": _cache[53] || (_cache[53] = $event => ((subState['lc_fee_pay_jc'].query['term']) = $event)),
                        clearable: "",
                        placeholder: "请输入学期",
                        onKeyup: _cache[54] || (_cache[54] = withKeys($event => (runSubQuery('lc_fee_pay_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_61, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_fee_pay_jc'].query['pay_channel'],
                        "onUpdate:modelValue": _cache[55] || (_cache[55] = $event => ((subState['lc_fee_pay_jc'].query['pay_channel']) = $event)),
                        clearable: "",
                        placeholder: "请选择缴费方式",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_62, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[56] || (_cache[56] = $event => (runSubQuery('lc_fee_pay_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[215] || (_cache[215] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[57] || (_cache[57] = $event => (resetSubQuery('lc_fee_pay_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[216] || (_cache[216] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[58] || (_cache[58] = $event => (openAdvancedQuery('lc_fee_pay_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[217] || (_cache[217] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_fee_pay_jc']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[59] || (_cache[59] = $event => (openEditor('sub', null, 'lc_fee_pay_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[218] || (_cache[218] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_pay_jc']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_fee_pay_jc'),
                          onClick: _cache[60] || (_cache[60] = $event => (editSelected('lc_fee_pay_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[219] || (_cache[219] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_pay_jc']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_fee_pay_jc'),
                          onClick: _cache[61] || (_cache[61] = $event => (removeSelected('lc_fee_pay_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[220] || (_cache[220] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_pay_jc']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_fee_pay_jc'),
                          onClick: _cache[62] || (_cache[62] = $event => (viewSelected('lc_fee_pay_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[221] || (_cache[221] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_pay_jc']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[63] || (_cache[63] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[222] || (_cache[222] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_pay_jc']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[64] || (_cache[64] = $event => (exportSubList('lc_fee_pay_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[223] || (_cache[223] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_fee_pay_jc']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[65] || (_cache[65] = rows => onSubSelectionChange('lc_fee_pay_jc', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_fee_pay_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_fee_pay_jc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_fee_pay_jc", "student_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_63, toDisplayString(cellText("lc_fee_pay_jc", "student_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "班级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_pay_jc", "class_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_pay_jc", "term", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "应缴金额",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_pay_jc", "should_pay", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "实缴金额",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_pay_jc", "paid_amount", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "缴费方式",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_pay_jc", "pay_channel", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_fee_pay_jc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_fee_pay_jc', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[224] || (_cache[224] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fee_pay_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_fee_pay_jc', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[225] || (_cache[225] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fee_pay_jc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_fee_pay_jc', row.id, () => loadSubList('lc_fee_pay_jc')))
                            }, {
                              default: withCtx(() => [...(_cache[226] || (_cache[226] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_fee_pay_jc']?.loading]
                ]),
                ((subState['lc_fee_pay_jc']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_fee_pay_jc'].total,
                      "current-page": subState['lc_fee_pay_jc'].page,
                      "onUpdate:currentPage": _cache[66] || (_cache[66] = $event => ((subState['lc_fee_pay_jc'].page) = $event)),
                      "page-size": subState['lc_fee_pay_jc'].pageSize,
                      onCurrentChange: _cache[67] || (_cache[67] = () => loadSubList('lc_fee_pay_jc'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_fee_pay_jc']
        ]),
        withDirectives(createElementVNode("div", _hoisted_64, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_65, [
                  createElementVNode("div", _hoisted_66, [
                    createElementVNode("div", _hoisted_67, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_fee_refund_jc'].query['student_name'],
                        "onUpdate:modelValue": _cache[68] || (_cache[68] = $event => ((subState['lc_fee_refund_jc'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[69] || (_cache[69] = withKeys($event => (runSubQuery('lc_fee_refund_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_68, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_fee_refund_jc'].query['class_name'],
                        "onUpdate:modelValue": _cache[70] || (_cache[70] = $event => ((subState['lc_fee_refund_jc'].query['class_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入班级",
                        onKeyup: _cache[71] || (_cache[71] = withKeys($event => (runSubQuery('lc_fee_refund_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_69, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_fee_refund_jc'].query['refund_reason'],
                        "onUpdate:modelValue": _cache[72] || (_cache[72] = $event => ((subState['lc_fee_refund_jc'].query['refund_reason']) = $event)),
                        clearable: "",
                        placeholder: "请选择退费原因",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_70, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_fee_refund_jc'].query['arrive_date'],
                        "onUpdate:modelValue": _cache[73] || (_cache[73] = $event => ((subState['lc_fee_refund_jc'].query['arrive_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择到账时间",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_71, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[74] || (_cache[74] = $event => (runSubQuery('lc_fee_refund_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[227] || (_cache[227] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[75] || (_cache[75] = $event => (resetSubQuery('lc_fee_refund_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[228] || (_cache[228] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[76] || (_cache[76] = $event => (openAdvancedQuery('lc_fee_refund_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[229] || (_cache[229] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_fee_refund_jc']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[77] || (_cache[77] = $event => (openEditor('sub', null, 'lc_fee_refund_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[230] || (_cache[230] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_refund_jc']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_fee_refund_jc'),
                          onClick: _cache[78] || (_cache[78] = $event => (editSelected('lc_fee_refund_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[231] || (_cache[231] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_refund_jc']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_fee_refund_jc'),
                          onClick: _cache[79] || (_cache[79] = $event => (removeSelected('lc_fee_refund_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[232] || (_cache[232] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_refund_jc']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_fee_refund_jc'),
                          onClick: _cache[80] || (_cache[80] = $event => (viewSelected('lc_fee_refund_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[233] || (_cache[233] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_refund_jc']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[81] || (_cache[81] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[234] || (_cache[234] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fee_refund_jc']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[82] || (_cache[82] = $event => (exportSubList('lc_fee_refund_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[235] || (_cache[235] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_fee_refund_jc']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[83] || (_cache[83] = rows => onSubSelectionChange('lc_fee_refund_jc', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_fee_refund_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_fee_refund_jc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_fee_refund_jc", "student_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_72, toDisplayString(cellText("lc_fee_refund_jc", "student_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "班级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_refund_jc", "class_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "退费原因",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_refund_jc", "refund_reason", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "退费金额",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_refund_jc", "refund_amount", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "审批人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_refund_jc", "approver", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "到账时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_refund_jc", "arrive_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_fee_refund_jc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_fee_refund_jc', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[236] || (_cache[236] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fee_refund_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_fee_refund_jc', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[237] || (_cache[237] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fee_refund_jc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_fee_refund_jc', row.id, () => loadSubList('lc_fee_refund_jc')))
                            }, {
                              default: withCtx(() => [...(_cache[238] || (_cache[238] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_fee_refund_jc']?.loading]
                ]),
                ((subState['lc_fee_refund_jc']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_fee_refund_jc'].total,
                      "current-page": subState['lc_fee_refund_jc'].page,
                      "onUpdate:currentPage": _cache[84] || (_cache[84] = $event => ((subState['lc_fee_refund_jc'].page) = $event)),
                      "page-size": subState['lc_fee_refund_jc'].pageSize,
                      onCurrentChange: _cache[85] || (_cache[85] = () => loadSubList('lc_fee_refund_jc'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_fee_refund_jc']
        ]),
        withDirectives(createElementVNode("div", _hoisted_73, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_74, [
                  createElementVNode("div", _hoisted_75, [
                    createElementVNode("div", _hoisted_76, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_subsidy_jc'].query['student_name'],
                        "onUpdate:modelValue": _cache[86] || (_cache[86] = $event => ((subState['lc_subsidy_jc'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[87] || (_cache[87] = withKeys($event => (runSubQuery('lc_subsidy_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_77, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_subsidy_jc'].query['class_name'],
                        "onUpdate:modelValue": _cache[88] || (_cache[88] = $event => ((subState['lc_subsidy_jc'].query['class_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入班级",
                        onKeyup: _cache[89] || (_cache[89] = withKeys($event => (runSubQuery('lc_subsidy_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_78, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_subsidy_jc'].query['policy_name'],
                        "onUpdate:modelValue": _cache[90] || (_cache[90] = $event => ((subState['lc_subsidy_jc'].query['policy_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入补助政策",
                        onKeyup: _cache[91] || (_cache[91] = withKeys($event => (runSubQuery('lc_subsidy_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_79, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_subsidy_jc'].query['subsidy_std'],
                        "onUpdate:modelValue": _cache[92] || (_cache[92] = $event => ((subState['lc_subsidy_jc'].query['subsidy_std']) = $event)),
                        clearable: "",
                        placeholder: "请输入补助标准(元)",
                        onKeyup: _cache[93] || (_cache[93] = withKeys($event => (runSubQuery('lc_subsidy_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_80, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[94] || (_cache[94] = $event => (runSubQuery('lc_subsidy_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[239] || (_cache[239] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[95] || (_cache[95] = $event => (resetSubQuery('lc_subsidy_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[240] || (_cache[240] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[96] || (_cache[96] = $event => (openAdvancedQuery('lc_subsidy_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[241] || (_cache[241] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_subsidy_jc']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[97] || (_cache[97] = $event => (openEditor('sub', null, 'lc_subsidy_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[242] || (_cache[242] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_subsidy_jc']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_subsidy_jc'),
                          onClick: _cache[98] || (_cache[98] = $event => (editSelected('lc_subsidy_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[243] || (_cache[243] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_subsidy_jc']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_subsidy_jc'),
                          onClick: _cache[99] || (_cache[99] = $event => (removeSelected('lc_subsidy_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[244] || (_cache[244] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_subsidy_jc']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_subsidy_jc'),
                          onClick: _cache[100] || (_cache[100] = $event => (viewSelected('lc_subsidy_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[245] || (_cache[245] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_subsidy_jc']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[101] || (_cache[101] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[246] || (_cache[246] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_subsidy_jc']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[102] || (_cache[102] = $event => (exportSubList('lc_subsidy_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[247] || (_cache[247] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_subsidy_jc']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[103] || (_cache[103] = rows => onSubSelectionChange('lc_subsidy_jc', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_subsidy_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_subsidy_jc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_subsidy_jc", "student_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_81, toDisplayString(cellText("lc_subsidy_jc", "student_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "班级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_subsidy_jc", "class_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "补助政策",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_subsidy_jc", "policy_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "补助标准(元)",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_subsidy_jc", "subsidy_std", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "发放方式",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_subsidy_jc", "grant_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "公示状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_subsidy_jc", "public_status", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_subsidy_jc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_subsidy_jc', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[248] || (_cache[248] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_subsidy_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_subsidy_jc', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[249] || (_cache[249] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_subsidy_jc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_subsidy_jc', row.id, () => loadSubList('lc_subsidy_jc')))
                            }, {
                              default: withCtx(() => [...(_cache[250] || (_cache[250] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_subsidy_jc']?.loading]
                ]),
                ((subState['lc_subsidy_jc']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_subsidy_jc'].total,
                      "current-page": subState['lc_subsidy_jc'].page,
                      "onUpdate:currentPage": _cache[104] || (_cache[104] = $event => ((subState['lc_subsidy_jc'].page) = $event)),
                      "page-size": subState['lc_subsidy_jc'].pageSize,
                      onCurrentChange: _cache[105] || (_cache[105] = () => loadSubList('lc_subsidy_jc'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_subsidy_jc']
        ]),
        withDirectives(createElementVNode("div", _hoisted_82, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_83, [
                  createElementVNode("div", _hoisted_84, [
                    createElementVNode("div", _hoisted_85, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_waste_stat_jc'].query['stat_date'],
                        "onUpdate:modelValue": _cache[106] || (_cache[106] = $event => ((subState['lc_waste_stat_jc'].query['stat_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择统计日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_86, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_waste_stat_jc'].query['class_name'],
                        "onUpdate:modelValue": _cache[107] || (_cache[107] = $event => ((subState['lc_waste_stat_jc'].query['class_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入班级",
                        onKeyup: _cache[108] || (_cache[108] = withKeys($event => (runSubQuery('lc_waste_stat_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_87, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_waste_stat_jc'].query['dish_name'],
                        "onUpdate:modelValue": _cache[109] || (_cache[109] = $event => ((subState['lc_waste_stat_jc'].query['dish_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入菜品",
                        onKeyup: _cache[110] || (_cache[110] = withKeys($event => (runSubQuery('lc_waste_stat_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_88, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_waste_stat_jc'].query['waste_qty'],
                        "onUpdate:modelValue": _cache[111] || (_cache[111] = $event => ((subState['lc_waste_stat_jc'].query['waste_qty']) = $event)),
                        clearable: "",
                        placeholder: "请输入剩餐量(公斤)",
                        onKeyup: _cache[112] || (_cache[112] = withKeys($event => (runSubQuery('lc_waste_stat_jc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_89, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[113] || (_cache[113] = $event => (runSubQuery('lc_waste_stat_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[251] || (_cache[251] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[114] || (_cache[114] = $event => (resetSubQuery('lc_waste_stat_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[252] || (_cache[252] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[115] || (_cache[115] = $event => (openAdvancedQuery('lc_waste_stat_jc')))
                    }, {
                      default: withCtx(() => [...(_cache[253] || (_cache[253] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_waste_stat_jc']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[116] || (_cache[116] = $event => (openEditor('sub', null, 'lc_waste_stat_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[254] || (_cache[254] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_waste_stat_jc']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_waste_stat_jc'),
                          onClick: _cache[117] || (_cache[117] = $event => (editSelected('lc_waste_stat_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[255] || (_cache[255] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_waste_stat_jc']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_waste_stat_jc'),
                          onClick: _cache[118] || (_cache[118] = $event => (removeSelected('lc_waste_stat_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[256] || (_cache[256] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_waste_stat_jc']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_waste_stat_jc'),
                          onClick: _cache[119] || (_cache[119] = $event => (viewSelected('lc_waste_stat_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[257] || (_cache[257] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_waste_stat_jc']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[120] || (_cache[120] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[258] || (_cache[258] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_waste_stat_jc']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[121] || (_cache[121] = $event => (exportSubList('lc_waste_stat_jc')))
                        }, {
                          default: withCtx(() => [...(_cache[259] || (_cache[259] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_waste_stat_jc']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[122] || (_cache[122] = rows => onSubSelectionChange('lc_waste_stat_jc', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "统计日期",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_waste_stat_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_waste_stat_jc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_waste_stat_jc", "stat_date", "date", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_90, toDisplayString(cellText("lc_waste_stat_jc", "stat_date", "date", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "班级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_waste_stat_jc", "class_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "菜品",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_waste_stat_jc", "dish_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "就餐人次",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_waste_stat_jc", "diner_count", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "剩餐量(公斤)",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_waste_stat_jc", "waste_qty", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "浪费率(%)",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_waste_stat_jc", "waste_rate", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_waste_stat_jc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_waste_stat_jc', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[260] || (_cache[260] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_waste_stat_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_waste_stat_jc', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[261] || (_cache[261] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_waste_stat_jc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_waste_stat_jc', row.id, () => loadSubList('lc_waste_stat_jc')))
                            }, {
                              default: withCtx(() => [...(_cache[262] || (_cache[262] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_waste_stat_jc']?.loading]
                ]),
                ((subState['lc_waste_stat_jc']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_waste_stat_jc'].total,
                      "current-page": subState['lc_waste_stat_jc'].page,
                      "onUpdate:currentPage": _cache[123] || (_cache[123] = $event => ((subState['lc_waste_stat_jc'].page) = $event)),
                      "page-size": subState['lc_waste_stat_jc'].pageSize,
                      onCurrentChange: _cache[124] || (_cache[124] = () => loadSubList('lc_waste_stat_jc'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_waste_stat_jc']
        ]),
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true),
        withDirectives(createElementVNode("div", _hoisted_91, [
          createElementVNode("div", _hoisted_92, [
            _cache[264] || (_cache[264] = createElementVNode("span", null, "缴费台账", -1)),
            (selectedLeftId.value && modelPerms['lc_fee_pay_jc']?.canAdd === 1)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  type: "primary",
                  size: "small",
                  onClick: _cache[125] || (_cache[125] = $event => (openEditor('right', null)))
                }, {
                  default: withCtx(() => [...(_cache[263] || (_cache[263] = [
                    createTextVNode("添加", -1)
                  ]))]),
                  _: 1
                }))
              : createCommentVNode("", true)
          ]),
          (selectedLeftId.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: rightRows.value,
                  style: {"width":"100%"},
                  border: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_fee_pay_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_fee_pay_jc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_fee_pay_jc", "student_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_93, toDisplayString(cellText("lc_fee_pay_jc", "student_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "班级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_pay_jc", "class_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_pay_jc", "term", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "应缴金额",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_pay_jc", "should_pay", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "实缴金额",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_pay_jc", "paid_amount", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "缴费方式",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fee_pay_jc", "pay_channel", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_fee_pay_jc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[265] || (_cache[265] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fee_pay_jc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[266] || (_cache[266] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fee_pay_jc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_fee_pay_jc', row.id, loadRightList))
                            }, {
                              default: withCtx(() => [...(_cache[267] || (_cache[267] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, rightLoading.value]
                ]),
                (rightTotal.value > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: rightTotal.value,
                      "current-page": rightPage.value,
                      "onUpdate:currentPage": _cache[126] || (_cache[126] = $event => ((rightPage).value = $event)),
                      "page-size": rightPageSize,
                      onCurrentChange: loadRightList
                    }, null, 8, ["total", "current-page"]))
                  : createCommentVNode("", true)
              ], 64))
            : createCommentVNode("", true),
          (!selectedLeftId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 1,
                description: "请在左侧选择一条数据",
                "image-size": 72
              }))
            : createCommentVNode("", true)
        ], 512), [
          [vShow, activeNode.value === 'lr_panel']
        ])
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: advancedVisible.value,
      "onUpdate:modelValue": _cache[172] || (_cache[172] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_meal_book_jc')
          ? (openBlock(), createElementBlock("div", _hoisted_94, [
              createElementVNode("div", _hoisted_95, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_meal_book_jc'].query['meal_date'],
                  "onUpdate:modelValue": _cache[127] || (_cache[127] = $event => ((subState['lc_meal_book_jc'].query['meal_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择就餐日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_96, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_meal_book_jc'].query['class_name'],
                  "onUpdate:modelValue": _cache[128] || (_cache[128] = $event => ((subState['lc_meal_book_jc'].query['class_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入班级"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_97, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_meal_book_jc'].query['meal_mode'],
                  "onUpdate:modelValue": _cache[129] || (_cache[129] = $event => ((subState['lc_meal_book_jc'].query['meal_mode']) = $event)),
                  clearable: "",
                  placeholder: "请选择就餐方式",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_98, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_meal_book_jc'].query['diner_count'],
                  "onUpdate:modelValue": _cache[130] || (_cache[130] = $event => ((subState['lc_meal_book_jc'].query['diner_count']) = $event)),
                  clearable: "",
                  placeholder: "请输入就餐人数"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_99, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_meal_book_jc'].query['book_status'],
                  "onUpdate:modelValue": _cache[131] || (_cache[131] = $event => ((subState['lc_meal_book_jc'].query['book_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择报送状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_100, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[132] || (_cache[132] = $event => {runSubQuery('lc_meal_book_jc'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[268] || (_cache[268] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[133] || (_cache[133] = $event => (resetSubQuery('lc_meal_book_jc')))
                }, {
                  default: withCtx(() => [...(_cache[269] || (_cache[269] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_fee_standard_jc')
          ? (openBlock(), createElementBlock("div", _hoisted_101, [
              createElementVNode("div", _hoisted_102, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_fee_standard_jc'].query['term'],
                  "onUpdate:modelValue": _cache[134] || (_cache[134] = $event => ((subState['lc_fee_standard_jc'].query['term']) = $event)),
                  clearable: "",
                  placeholder: "请输入学期"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_103, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_fee_standard_jc'].query['fee_amount'],
                  "onUpdate:modelValue": _cache[135] || (_cache[135] = $event => ((subState['lc_fee_standard_jc'].query['fee_amount']) = $event)),
                  clearable: "",
                  placeholder: "请输入收费标准(元)"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_104, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_fee_standard_jc'].query['fee_item'],
                  "onUpdate:modelValue": _cache[136] || (_cache[136] = $event => ((subState['lc_fee_standard_jc'].query['fee_item']) = $event)),
                  clearable: "",
                  placeholder: "请输入收费项目"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_105, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_fee_standard_jc'].query['effect_date'],
                  "onUpdate:modelValue": _cache[137] || (_cache[137] = $event => ((subState['lc_fee_standard_jc'].query['effect_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择生效日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_106, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_fee_standard_jc'].query['standard_status'],
                  "onUpdate:modelValue": _cache[138] || (_cache[138] = $event => ((subState['lc_fee_standard_jc'].query['standard_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择标准状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_107, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[139] || (_cache[139] = $event => {runSubQuery('lc_fee_standard_jc'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[270] || (_cache[270] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[140] || (_cache[140] = $event => (resetSubQuery('lc_fee_standard_jc')))
                }, {
                  default: withCtx(() => [...(_cache[271] || (_cache[271] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_fee_pay_jc')
          ? (openBlock(), createElementBlock("div", _hoisted_108, [
              createElementVNode("div", _hoisted_109, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_fee_pay_jc'].query['student_name'],
                  "onUpdate:modelValue": _cache[141] || (_cache[141] = $event => ((subState['lc_fee_pay_jc'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_110, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_fee_pay_jc'].query['class_name'],
                  "onUpdate:modelValue": _cache[142] || (_cache[142] = $event => ((subState['lc_fee_pay_jc'].query['class_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入班级"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_111, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_fee_pay_jc'].query['term'],
                  "onUpdate:modelValue": _cache[143] || (_cache[143] = $event => ((subState['lc_fee_pay_jc'].query['term']) = $event)),
                  clearable: "",
                  placeholder: "请输入学期"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_112, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_fee_pay_jc'].query['pay_channel'],
                  "onUpdate:modelValue": _cache[144] || (_cache[144] = $event => ((subState['lc_fee_pay_jc'].query['pay_channel']) = $event)),
                  clearable: "",
                  placeholder: "请选择缴费方式",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_113, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_fee_pay_jc'].query['pay_date'],
                  "onUpdate:modelValue": _cache[145] || (_cache[145] = $event => ((subState['lc_fee_pay_jc'].query['pay_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择缴费日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_114, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_fee_pay_jc'].query['pay_status'],
                  "onUpdate:modelValue": _cache[146] || (_cache[146] = $event => ((subState['lc_fee_pay_jc'].query['pay_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择缴费状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_115, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[147] || (_cache[147] = $event => {runSubQuery('lc_fee_pay_jc'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[272] || (_cache[272] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[148] || (_cache[148] = $event => (resetSubQuery('lc_fee_pay_jc')))
                }, {
                  default: withCtx(() => [...(_cache[273] || (_cache[273] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_fee_refund_jc')
          ? (openBlock(), createElementBlock("div", _hoisted_116, [
              createElementVNode("div", _hoisted_117, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_fee_refund_jc'].query['student_name'],
                  "onUpdate:modelValue": _cache[149] || (_cache[149] = $event => ((subState['lc_fee_refund_jc'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_118, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_fee_refund_jc'].query['class_name'],
                  "onUpdate:modelValue": _cache[150] || (_cache[150] = $event => ((subState['lc_fee_refund_jc'].query['class_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入班级"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_119, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_fee_refund_jc'].query['refund_reason'],
                  "onUpdate:modelValue": _cache[151] || (_cache[151] = $event => ((subState['lc_fee_refund_jc'].query['refund_reason']) = $event)),
                  clearable: "",
                  placeholder: "请选择退费原因",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_120, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_fee_refund_jc'].query['arrive_date'],
                  "onUpdate:modelValue": _cache[152] || (_cache[152] = $event => ((subState['lc_fee_refund_jc'].query['arrive_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择到账时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_121, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_fee_refund_jc'].query['refund_status'],
                  "onUpdate:modelValue": _cache[153] || (_cache[153] = $event => ((subState['lc_fee_refund_jc'].query['refund_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择退费状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_122, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[154] || (_cache[154] = $event => {runSubQuery('lc_fee_refund_jc'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[274] || (_cache[274] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[155] || (_cache[155] = $event => (resetSubQuery('lc_fee_refund_jc')))
                }, {
                  default: withCtx(() => [...(_cache[275] || (_cache[275] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_subsidy_jc')
          ? (openBlock(), createElementBlock("div", _hoisted_123, [
              createElementVNode("div", _hoisted_124, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_subsidy_jc'].query['student_name'],
                  "onUpdate:modelValue": _cache[156] || (_cache[156] = $event => ((subState['lc_subsidy_jc'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_125, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_subsidy_jc'].query['class_name'],
                  "onUpdate:modelValue": _cache[157] || (_cache[157] = $event => ((subState['lc_subsidy_jc'].query['class_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入班级"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_126, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_subsidy_jc'].query['policy_name'],
                  "onUpdate:modelValue": _cache[158] || (_cache[158] = $event => ((subState['lc_subsidy_jc'].query['policy_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入补助政策"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_127, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_subsidy_jc'].query['subsidy_std'],
                  "onUpdate:modelValue": _cache[159] || (_cache[159] = $event => ((subState['lc_subsidy_jc'].query['subsidy_std']) = $event)),
                  clearable: "",
                  placeholder: "请输入补助标准(元)"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_128, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_subsidy_jc'].query['grant_type'],
                  "onUpdate:modelValue": _cache[160] || (_cache[160] = $event => ((subState['lc_subsidy_jc'].query['grant_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择发放方式",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_129, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_subsidy_jc'].query['public_status'],
                  "onUpdate:modelValue": _cache[161] || (_cache[161] = $event => ((subState['lc_subsidy_jc'].query['public_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择公示状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_130, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_subsidy_jc'].query['term'],
                  "onUpdate:modelValue": _cache[162] || (_cache[162] = $event => ((subState['lc_subsidy_jc'].query['term']) = $event)),
                  clearable: "",
                  placeholder: "请输入学期"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_131, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[163] || (_cache[163] = $event => {runSubQuery('lc_subsidy_jc'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[276] || (_cache[276] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[164] || (_cache[164] = $event => (resetSubQuery('lc_subsidy_jc')))
                }, {
                  default: withCtx(() => [...(_cache[277] || (_cache[277] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_waste_stat_jc')
          ? (openBlock(), createElementBlock("div", _hoisted_132, [
              createElementVNode("div", _hoisted_133, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_waste_stat_jc'].query['stat_date'],
                  "onUpdate:modelValue": _cache[165] || (_cache[165] = $event => ((subState['lc_waste_stat_jc'].query['stat_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择统计日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_134, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_waste_stat_jc'].query['class_name'],
                  "onUpdate:modelValue": _cache[166] || (_cache[166] = $event => ((subState['lc_waste_stat_jc'].query['class_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入班级"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_135, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_waste_stat_jc'].query['dish_name'],
                  "onUpdate:modelValue": _cache[167] || (_cache[167] = $event => ((subState['lc_waste_stat_jc'].query['dish_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入菜品"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_136, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_waste_stat_jc'].query['waste_qty'],
                  "onUpdate:modelValue": _cache[168] || (_cache[168] = $event => ((subState['lc_waste_stat_jc'].query['waste_qty']) = $event)),
                  clearable: "",
                  placeholder: "请输入剩餐量(公斤)"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_137, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_waste_stat_jc'].query['waste_rate'],
                  "onUpdate:modelValue": _cache[169] || (_cache[169] = $event => ((subState['lc_waste_stat_jc'].query['waste_rate']) = $event)),
                  clearable: "",
                  placeholder: "请输入浪费率(%)"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_138, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[170] || (_cache[170] = $event => {runSubQuery('lc_waste_stat_jc'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[278] || (_cache[278] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[171] || (_cache[171] = $event => (resetSubQuery('lc_waste_stat_jc')))
                }, {
                  default: withCtx(() => [...(_cache[279] || (_cache[279] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[173] || (_cache[173] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      draggable: "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "form-dialog",
      "show-close": false,
      onClose: handleFormDialogClose
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: getFormPath(),
              mode: formMode.value,
              id: formId.value,
              onSuccess: handleFormSuccess,
              onSwitchMode: handleFormSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-47005e0b"]]);

export { Page, Page as default };
