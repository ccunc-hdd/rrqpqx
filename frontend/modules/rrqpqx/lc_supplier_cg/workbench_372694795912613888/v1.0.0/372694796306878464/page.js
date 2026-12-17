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
const _hoisted_24 = { class: "wb-nav-group" };
const _hoisted_25 = { class: "wb-nav-caret" };
const _hoisted_26 = { class: "wb-nav-group-body" };
const _hoisted_27 = { class: "wb-left-list-panel" };
const _hoisted_28 = { class: "wb-left-list-head" };
const _hoisted_29 = { class: "wb-left-list-title" };
const _hoisted_30 = { class: "wb-left-cards" };
const _hoisted_31 = ["onClick"];
const _hoisted_32 = { class: "wb-left-card-top" };
const _hoisted_33 = ["title"];
const _hoisted_34 = { class: "wb-left-card-mid" };
const _hoisted_35 = { class: "wb-left-card-progress" };
const _hoisted_36 = { class: "wb-left-card-meta" };
const _hoisted_37 = { class: "wb-left-card-meta" };
const _hoisted_38 = { class: "wb-left-card-meta" };
const _hoisted_39 = { class: "wb-content" };
const _hoisted_40 = { class: "wb-tab-content" };
const _hoisted_41 = { class: "wb-list-toolbar" };
const _hoisted_42 = { class: "wb-query-row" };
const _hoisted_43 = { class: "wb-query-item" };
const _hoisted_44 = { class: "wb-query-item" };
const _hoisted_45 = { class: "wb-query-item" };
const _hoisted_46 = { class: "wb-query-item" };
const _hoisted_47 = { class: "wb-btn-row" };
const _hoisted_48 = { key: 1 };
const _hoisted_49 = { class: "wb-tab-content" };
const _hoisted_50 = { class: "wb-list-toolbar" };
const _hoisted_51 = { class: "wb-query-row" };
const _hoisted_52 = { class: "wb-query-item" };
const _hoisted_53 = { class: "wb-query-item" };
const _hoisted_54 = { class: "wb-query-item" };
const _hoisted_55 = { class: "wb-query-item" };
const _hoisted_56 = { class: "wb-btn-row" };
const _hoisted_57 = { key: 1 };
const _hoisted_58 = { class: "wb-tab-content" };
const _hoisted_59 = { class: "wb-list-toolbar" };
const _hoisted_60 = { class: "wb-query-row" };
const _hoisted_61 = { class: "wb-query-item" };
const _hoisted_62 = { class: "wb-query-item" };
const _hoisted_63 = { class: "wb-query-item" };
const _hoisted_64 = { class: "wb-query-item" };
const _hoisted_65 = { class: "wb-btn-row" };
const _hoisted_66 = { key: 1 };
const _hoisted_67 = { class: "wb-tab-content" };
const _hoisted_68 = { class: "wb-list-toolbar" };
const _hoisted_69 = { class: "wb-query-row" };
const _hoisted_70 = { class: "wb-query-item" };
const _hoisted_71 = { class: "wb-query-item" };
const _hoisted_72 = { class: "wb-query-item" };
const _hoisted_73 = { class: "wb-query-item" };
const _hoisted_74 = { class: "wb-btn-row" };
const _hoisted_75 = { key: 1 };
const _hoisted_76 = { class: "wb-tab-content" };
const _hoisted_77 = { class: "wb-list-toolbar" };
const _hoisted_78 = { class: "wb-query-row" };
const _hoisted_79 = { class: "wb-query-item" };
const _hoisted_80 = { class: "wb-query-item" };
const _hoisted_81 = { class: "wb-query-item" };
const _hoisted_82 = { class: "wb-query-item" };
const _hoisted_83 = { class: "wb-btn-row" };
const _hoisted_84 = { key: 1 };
const _hoisted_85 = { class: "wb-tab-content" };
const _hoisted_86 = { class: "wb-list-toolbar" };
const _hoisted_87 = { class: "wb-query-row" };
const _hoisted_88 = { class: "wb-query-item" };
const _hoisted_89 = { class: "wb-query-item" };
const _hoisted_90 = { class: "wb-query-item" };
const _hoisted_91 = { class: "wb-query-item" };
const _hoisted_92 = { class: "wb-btn-row" };
const _hoisted_93 = { key: 1 };
const _hoisted_94 = { class: "wb-tab-content wb-lr-right" };
const _hoisted_95 = { class: "wb-lr-right-head" };
const _hoisted_96 = { key: 1 };
const _hoisted_97 = {
  key: 0,
  class: "wb-advanced-body"
};
const _hoisted_98 = { class: "wb-advanced-item" };
const _hoisted_99 = { class: "wb-advanced-item" };
const _hoisted_100 = { class: "wb-advanced-item" };
const _hoisted_101 = { class: "wb-advanced-item" };
const _hoisted_102 = { class: "wb-advanced-item" };
const _hoisted_103 = { class: "wb-advanced-item" };
const _hoisted_104 = { class: "wb-advanced-actions" };
const _hoisted_105 = {
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_106 = { class: "wb-advanced-item" };
const _hoisted_107 = { class: "wb-advanced-item" };
const _hoisted_108 = { class: "wb-advanced-item" };
const _hoisted_109 = { class: "wb-advanced-item" };
const _hoisted_110 = { class: "wb-advanced-item" };
const _hoisted_111 = { class: "wb-advanced-item" };
const _hoisted_112 = { class: "wb-advanced-actions" };
const _hoisted_113 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_114 = { class: "wb-advanced-item" };
const _hoisted_115 = { class: "wb-advanced-item" };
const _hoisted_116 = { class: "wb-advanced-item" };
const _hoisted_117 = { class: "wb-advanced-item" };
const _hoisted_118 = { class: "wb-advanced-item" };
const _hoisted_119 = { class: "wb-advanced-actions" };
const _hoisted_120 = {
  key: 3,
  class: "wb-advanced-body"
};
const _hoisted_121 = { class: "wb-advanced-item" };
const _hoisted_122 = { class: "wb-advanced-item" };
const _hoisted_123 = { class: "wb-advanced-item" };
const _hoisted_124 = { class: "wb-advanced-item" };
const _hoisted_125 = { class: "wb-advanced-item" };
const _hoisted_126 = { class: "wb-advanced-actions" };
const _hoisted_127 = {
  key: 4,
  class: "wb-advanced-body"
};
const _hoisted_128 = { class: "wb-advanced-item" };
const _hoisted_129 = { class: "wb-advanced-item" };
const _hoisted_130 = { class: "wb-advanced-item" };
const _hoisted_131 = { class: "wb-advanced-item" };
const _hoisted_132 = { class: "wb-advanced-item" };
const _hoisted_133 = { class: "wb-advanced-item" };
const _hoisted_134 = { class: "wb-advanced-actions" };
const _hoisted_135 = {
  key: 5,
  class: "wb-advanced-body"
};
const _hoisted_136 = { class: "wb-advanced-item" };
const _hoisted_137 = { class: "wb-advanced-item" };
const _hoisted_138 = { class: "wb-advanced-item" };
const _hoisted_139 = { class: "wb-advanced-item" };
const _hoisted_140 = { class: "wb-advanced-item" };
const _hoisted_141 = { class: "wb-advanced-item" };
const _hoisted_142 = { class: "wb-advanced-actions" };
const workbenchName = '食材采购工作台';
const mainTableName = 'lc_supplier_cg';
const mainModelId = '372694749209038848';
const leftTableName = "lc_purchase_order_cg";
const leftModuleName = "采购订单";
const leftListServiceCode = "";
const rightTableName = "lc_purchase_plan_cg";
const rightModuleName = "采购计划";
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
const metadataStore = useMetadataStore();
const appId = ref(sessionStorage.getItem('App-Id'));
const currentId = computed(() => props.id ?? route.query?.id ?? route.query?.mainId ?? route.params?.id);
const lc_purchase_order_cg_order_statusOptions = ref([]);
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
const activeNode = ref("lc_supplier_cg");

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
  const v = cellText("lc_supplier_cg", "supplier_name", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_supplier_cg" || k === "供应商" || k === "372694749209038848") return { tableName: "lc_supplier_cg", moduleName: "供应商", id: "372694749209038848", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_supplier_assess_cg" || k === "供应商考评" || k === "372694749653635072") return { tableName: "lc_supplier_assess_cg", moduleName: "供应商考评", id: "372694749653635072", oneToOne: false, listServiceCode: "api_wb_372694795912613888_list_lc_supplier_assess_cg", linkMode: "relation", relateFieldName: "assessments", fkColumnName: "" }
  if (k === "lc_purchase_plan_cg" || k === "采购计划" || k === "372694750077259776") return { tableName: "lc_purchase_plan_cg", moduleName: "采购计划", id: "372694750077259776", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_purchase_contract_cg" || k === "采购合同" || k === "372694751432019968") return { tableName: "lc_purchase_contract_cg", moduleName: "采购合同", id: "372694751432019968", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_central_bid_cg" || k === "集采批次" || k === "372694751855644672") return { tableName: "lc_central_bid_cg", moduleName: "集采批次", id: "372694751855644672", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_ticket_cg" || k === "索证索票" || k === "372694752275075072") return { tableName: "lc_ticket_cg", moduleName: "索证索票", id: "372694752275075072", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_supplier_cg") return "cat_372694795916808192"
  if (k === "lc_supplier_cg") return "cat_372694795916808192"
  if (k === "供应商") return "cat_372694795916808192"
  if (k === "供应商") return "cat_372694795916808192"
  if (k === "lc_supplier_assess_cg") return "cat_372694795916808192"
  if (k === "lc_supplier_assess_cg") return "cat_372694795916808192"
  if (k === "供应商考评") return "cat_372694795916808192"
  if (k === "供应商考评") return "cat_372694795916808192"
  if (k === "lc_purchase_plan_cg") return "cat_372694795916808193"
  if (k === "lc_purchase_plan_cg") return "cat_372694795916808193"
  if (k === "采购计划") return "cat_372694795916808193"
  if (k === "采购计划") return "cat_372694795916808193"
  if (k === "lc_purchase_contract_cg") return "cat_372694795921002496"
  if (k === "lc_purchase_contract_cg") return "cat_372694795921002496"
  if (k === "采购合同") return "cat_372694795921002496"
  if (k === "采购合同") return "cat_372694795921002496"
  if (k === "lc_central_bid_cg") return "cat_372694795921002496"
  if (k === "lc_central_bid_cg") return "cat_372694795921002496"
  if (k === "集采批次") return "cat_372694795921002496"
  if (k === "集采批次") return "cat_372694795921002496"
  if (k === "lc_ticket_cg") return "cat_372694795921002497"
  if (k === "lc_ticket_cg") return "cat_372694795921002497"
  if (k === "索证索票") return "cat_372694795921002497"
  if (k === "索证索票") return "cat_372694795921002497"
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
    loadPermForModel("372694749209038848", "lc_supplier_cg"),
    loadPermForModel("372694749653635072", "lc_supplier_assess_cg"),
    loadPermForModel("372694750077259776", "lc_purchase_plan_cg"),
    loadPermForModel("372694751432019968", "lc_purchase_contract_cg"),
    loadPermForModel("372694751855644672", "lc_central_bid_cg"),
    loadPermForModel("372694752275075072", "lc_ticket_cg"),
    loadPermForModel("372694750995812352", "lc_purchase_order_cg"),
    loadPermForModel("372694750077259776", "lc_purchase_plan_cg")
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
  try {
    const data = await metadataStore.getCategoryTree("lc_supplier_cg_supplier_type", appId.value);
    fieldOptions["lc_supplier_cg.supplier_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_supplier_cg.supplier_type"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_supplier_cg_food_category", appId.value);
    fieldOptions["lc_supplier_cg.food_category"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_supplier_cg.food_category"] = [];
  }
  fieldOptions["lc_supplier_assess_cg.grade"] = parseTextOptions("A:A,B:B,C:C,D:D");
  fieldOptions["lc_purchase_plan_cg.demand_source"] = parseTextOptions("食谱推算:食谱推算,库存补充:库存补充,临时需求:临时需求");
  fieldOptions["lc_purchase_contract_cg.contract_status"] = parseTextOptions("草稿:草稿,生效中:生效中,已到期:已到期,已终止:已终止");
  fieldOptions["lc_central_bid_cg.category"] = parseTextOptions("米:米,面:面,油:油,肉:肉,蛋:蛋,奶:奶");
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  lc_purchase_order_cg_order_statusOptions.value = [{"id":"待发货","label":"待发货","name":"待发货"},{"id":"配送中","label":"配送中","name":"配送中"},{"id":"已到货","label":"已到货","name":"已到货"},{"id":"已验收","label":"已验收","name":"已验收"},{"id":"已取消","label":"已取消","name":"已取消"}];
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_ticket_cg") {

    {
      const v = form["ticket_file"];
      if (typeof v === 'string' && v) {
        try { form["ticket_file"] = JSON.parse(v); } catch (e) { form["ticket_file"] = []; }
      } else if (!v) {
        form["ticket_file"] = [];
      }
    }
  }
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

subState["lc_supplier_cg"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_supplier_cg"] = [];
subState["lc_supplier_assess_cg"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_supplier_assess_cg"] = [];
subState["lc_purchase_plan_cg"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_purchase_plan_cg"] = [];
subState["lc_purchase_contract_cg"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_purchase_contract_cg"] = [];
subState["lc_central_bid_cg"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_central_bid_cg"] = [];
subState["lc_ticket_cg"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_ticket_cg"] = [];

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
  return "lc_supplier_cg"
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
  expandedGroups["cat_372694795916808192"] = true;
  expandedGroups["cat_372694795916808193"] = true;
  expandedGroups["cat_372694795921002496"] = true;
  expandedGroups["cat_372694795921002497"] = true;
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
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_date_picker = resolveComponent("el-date-picker");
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
                _cache[175] || (_cache[175] = createElementVNode("span", { class: "wb-info-label" }, "供应商类型：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_supplier_cg", "supplier_type", "select", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[176] || (_cache[176] = createElementVNode("span", { class: "wb-info-label" }, "统一社会信用代码：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_supplier_cg", "credit_code", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[177] || (_cache[177] = createElementVNode("span", { class: "wb-info-label" }, "许可证号：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_supplier_cg", "license_no", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[178] || (_cache[178] = createElementVNode("span", { class: "wb-info-label" }, "许可证有效期至：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_supplier_cg", "license_expire", "date-picker", mainRecord.value)), 1)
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
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372694795916808192'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_372694795916808192')))
              }, [
                _cache[179] || (_cache[179] = createElementVNode("span", null, "供应商", -1)),
                createElementVNode("span", _hoisted_16, toDisplayString(expandedGroups['cat_372694795916808192'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_17, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_supplier_cg' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_supplier_cg')))
                }, [...(_cache[180] || (_cache[180] = [
                  createElementVNode("span", null, "供应商", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_supplier_assess_cg' }]),
                  onClick: _cache[2] || (_cache[2] = $event => (selectNavNode('lc_supplier_assess_cg')))
                }, [...(_cache[181] || (_cache[181] = [
                  createElementVNode("span", null, "供应商考评", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372694795916808192'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372694795916808193'] !== false }]),
                onClick: _cache[3] || (_cache[3] = $event => (toggleGroup('cat_372694795916808193')))
              }, [
                _cache[182] || (_cache[182] = createElementVNode("span", null, "计划与订单", -1)),
                createElementVNode("span", _hoisted_19, toDisplayString(expandedGroups['cat_372694795916808193'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_20, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_purchase_plan_cg' }]),
                  onClick: _cache[4] || (_cache[4] = $event => (selectNavNode('lc_purchase_plan_cg')))
                }, [...(_cache[183] || (_cache[183] = [
                  createElementVNode("span", null, "采购计划", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372694795916808193'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372694795921002496'] !== false }]),
                onClick: _cache[5] || (_cache[5] = $event => (toggleGroup('cat_372694795921002496')))
              }, [
                _cache[184] || (_cache[184] = createElementVNode("span", null, "合同与集采", -1)),
                createElementVNode("span", _hoisted_22, toDisplayString(expandedGroups['cat_372694795921002496'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_23, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_purchase_contract_cg' }]),
                  onClick: _cache[6] || (_cache[6] = $event => (selectNavNode('lc_purchase_contract_cg')))
                }, [...(_cache[185] || (_cache[185] = [
                  createElementVNode("span", null, "采购合同", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_central_bid_cg' }]),
                  onClick: _cache[7] || (_cache[7] = $event => (selectNavNode('lc_central_bid_cg')))
                }, [...(_cache[186] || (_cache[186] = [
                  createElementVNode("span", null, "集采批次", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372694795921002496'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_24, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372694795921002497'] !== false }]),
                onClick: _cache[8] || (_cache[8] = $event => (toggleGroup('cat_372694795921002497')))
              }, [
                _cache[187] || (_cache[187] = createElementVNode("span", null, "索证索票", -1)),
                createElementVNode("span", _hoisted_25, toDisplayString(expandedGroups['cat_372694795921002497'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_26, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_ticket_cg' }]),
                  onClick: _cache[9] || (_cache[9] = $event => (selectNavNode('lc_ticket_cg')))
                }, [...(_cache[188] || (_cache[188] = [
                  createElementVNode("span", null, "索证索票", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372694795921002497'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_27, [
              createElementVNode("div", _hoisted_28, [
                createElementVNode("div", _hoisted_29, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Grid))
                    ]),
                    _: 1
                  }),
                  _cache[189] || (_cache[189] = createElementVNode("span", null, "采购订单", -1))
                ]),
                (modelPerms['lc_purchase_order_cg']?.canAdd === 1)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      type: "primary",
                      size: "small",
                      onClick: _cache[10] || (_cache[10] = $event => (openEditor('left', null)))
                    }, {
                      default: withCtx(() => [...(_cache[190] || (_cache[190] = [
                        createTextVNode(" 添加采购订单 ", -1)
                      ]))]),
                      _: 1
                    }))
                  : createCommentVNode("", true)
              ]),
              withDirectives((openBlock(), createElementBlock("div", _hoisted_30, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(leftRows.value, (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row?.id,
                    class: normalizeClass(["wb-left-card", { active: String(selectedLeftId.value) === String(row?.id) }]),
                    onClick: $event => (onLeftRowClick(row))
                  }, [
                    createElementVNode("div", {
                      class: "wb-left-card-ops",
                      onClick: _cache[11] || (_cache[11] = withModifiers(() => {}, ["stop"]))
                    }, [
                      (modelPerms['lc_purchase_order_cg']?.canEdit === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            link: "",
                            type: "primary",
                            onClick: $event => (openEditor('left', row, null, 'edit'))
                          }, {
                            default: withCtx(() => [...(_cache[191] || (_cache[191] = [
                              createTextVNode("编辑", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true),
                      (modelPerms['lc_purchase_order_cg']?.canDelete === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 1,
                            link: "",
                            type: "danger",
                            onClick: $event => (removeLeftRow(row))
                          }, {
                            default: withCtx(() => [...(_cache[192] || (_cache[192] = [
                              createTextVNode("删除", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_32, [
                      createElementVNode("div", {
                        class: "wb-left-card-title",
                        title: (row && row['order_no'] != null ? row['order_no'] : '')
                      }, toDisplayString((row && row['order_no'] != null ? row['order_no'] : '') || '-'), 9, _hoisted_33)
                    ]),
                    createElementVNode("div", _hoisted_34, [
                      createElementVNode("span", {
                        class: normalizeClass(["wb-left-card-tag", leftCardTagClass((row && row['supplier_name'] != null ? row['supplier_name'] : ''))])
                      }, toDisplayString((row && row['supplier_name'] != null ? row['supplier_name'] : '')), 3),
                      createElementVNode("span", _hoisted_35, toDisplayString(leftCardProgress((row && row['item_name'] != null ? row['item_name'] : ''))), 1)
                    ]),
                    createElementVNode("div", _hoisted_36, toDisplayString((row && row['spec'] != null ? row['spec'] : '')), 1),
                    createElementVNode("div", _hoisted_37, toDisplayString((row && row['qty'] != null ? row['qty'] : '')), 1),
                    createElementVNode("div", _hoisted_38, toDisplayString((row && row['price'] != null ? row['price'] : '')), 1)
                  ], 10, _hoisted_31))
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
                    "onUpdate:currentPage": _cache[12] || (_cache[12] = $event => ((leftPage).value = $event)),
                    "page-size": leftPageSize,
                    onCurrentChange: loadLeftList
                  }, null, 8, ["total", "current-page"]))
                : createCommentVNode("", true)
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_39, [
        withDirectives(createElementVNode("div", _hoisted_40, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_41, [
                  createElementVNode("div", _hoisted_42, [
                    createElementVNode("div", _hoisted_43, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_supplier_cg'].query['supplier_name'],
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((subState['lc_supplier_cg'].query['supplier_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入供应商名称",
                        onKeyup: _cache[14] || (_cache[14] = withKeys($event => (runSubQuery('lc_supplier_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_44, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_supplier_cg'].query['supplier_type'],
                        "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((subState['lc_supplier_cg'].query['supplier_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择供应商类型",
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
                    createElementVNode("div", _hoisted_45, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_supplier_cg'].query['credit_code'],
                        "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((subState['lc_supplier_cg'].query['credit_code']) = $event)),
                        clearable: "",
                        placeholder: "请输入统一社会信用代码",
                        onKeyup: _cache[17] || (_cache[17] = withKeys($event => (runSubQuery('lc_supplier_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_46, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_supplier_cg'].query['license_expire'],
                        "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((subState['lc_supplier_cg'].query['license_expire']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择许可证有效期至",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_47, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[19] || (_cache[19] = $event => (runSubQuery('lc_supplier_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[193] || (_cache[193] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[20] || (_cache[20] = $event => (resetSubQuery('lc_supplier_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[194] || (_cache[194] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[21] || (_cache[21] = $event => (openAdvancedQuery('lc_supplier_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[195] || (_cache[195] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_supplier_cg']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[22] || (_cache[22] = $event => (openEditor('sub', null, 'lc_supplier_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[196] || (_cache[196] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_supplier_cg']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_supplier_cg'),
                          onClick: _cache[23] || (_cache[23] = $event => (editSelected('lc_supplier_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[197] || (_cache[197] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_supplier_cg']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_supplier_cg'),
                          onClick: _cache[24] || (_cache[24] = $event => (removeSelected('lc_supplier_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[198] || (_cache[198] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_supplier_cg']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_supplier_cg'),
                          onClick: _cache[25] || (_cache[25] = $event => (viewSelected('lc_supplier_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[199] || (_cache[199] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_supplier_cg']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[26] || (_cache[26] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[200] || (_cache[200] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_supplier_cg']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[27] || (_cache[27] = $event => (exportSubList('lc_supplier_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[201] || (_cache[201] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_supplier_cg']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[28] || (_cache[28] = rows => onSubSelectionChange('lc_supplier_cg', rows))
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
                      label: "供应商名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_supplier_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_supplier_cg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_supplier_cg", "supplier_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_48, toDisplayString(cellText("lc_supplier_cg", "supplier_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "供应商类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_supplier_cg", "supplier_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "统一社会信用代码",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_supplier_cg", "credit_code", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "许可证号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_supplier_cg", "license_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "许可证有效期至",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_supplier_cg", "license_expire", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "供应品类",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_supplier_cg", "food_category", "select", row)), 1)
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
                        (modelPerms['lc_supplier_cg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_supplier_cg', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[202] || (_cache[202] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_supplier_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_supplier_cg', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[203] || (_cache[203] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_supplier_cg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_supplier_cg', row.id, () => loadSubList('lc_supplier_cg')))
                            }, {
                              default: withCtx(() => [...(_cache[204] || (_cache[204] = [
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
                  [_directive_loading, subState['lc_supplier_cg']?.loading]
                ]),
                ((subState['lc_supplier_cg']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_supplier_cg'].total,
                      "current-page": subState['lc_supplier_cg'].page,
                      "onUpdate:currentPage": _cache[29] || (_cache[29] = $event => ((subState['lc_supplier_cg'].page) = $event)),
                      "page-size": subState['lc_supplier_cg'].pageSize,
                      onCurrentChange: _cache[30] || (_cache[30] = () => loadSubList('lc_supplier_cg'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_supplier_cg']
        ]),
        withDirectives(createElementVNode("div", _hoisted_49, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_50, [
                  createElementVNode("div", _hoisted_51, [
                    createElementVNode("div", _hoisted_52, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_supplier_assess_cg'].query['supplier_name'],
                        "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((subState['lc_supplier_assess_cg'].query['supplier_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入供应商名称",
                        onKeyup: _cache[32] || (_cache[32] = withKeys($event => (runSubQuery('lc_supplier_assess_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_53, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_supplier_assess_cg'].query['assess_period'],
                        "onUpdate:modelValue": _cache[33] || (_cache[33] = $event => ((subState['lc_supplier_assess_cg'].query['assess_period']) = $event)),
                        clearable: "",
                        placeholder: "请输入考评期间",
                        onKeyup: _cache[34] || (_cache[34] = withKeys($event => (runSubQuery('lc_supplier_assess_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_54, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_supplier_assess_cg'].query['score'],
                        "onUpdate:modelValue": _cache[35] || (_cache[35] = $event => ((subState['lc_supplier_assess_cg'].query['score']) = $event)),
                        clearable: "",
                        placeholder: "请输入综合得分",
                        onKeyup: _cache[36] || (_cache[36] = withKeys($event => (runSubQuery('lc_supplier_assess_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_55, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_supplier_assess_cg'].query['grade'],
                        "onUpdate:modelValue": _cache[37] || (_cache[37] = $event => ((subState['lc_supplier_assess_cg'].query['grade']) = $event)),
                        clearable: "",
                        placeholder: "请选择等级",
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
                  createElementVNode("div", _hoisted_56, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[38] || (_cache[38] = $event => (runSubQuery('lc_supplier_assess_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[205] || (_cache[205] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[39] || (_cache[39] = $event => (resetSubQuery('lc_supplier_assess_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[206] || (_cache[206] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[40] || (_cache[40] = $event => (openAdvancedQuery('lc_supplier_assess_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[207] || (_cache[207] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_supplier_assess_cg']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[41] || (_cache[41] = $event => (openEditor('sub', null, 'lc_supplier_assess_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[208] || (_cache[208] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_supplier_assess_cg']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_supplier_assess_cg'),
                          onClick: _cache[42] || (_cache[42] = $event => (editSelected('lc_supplier_assess_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[209] || (_cache[209] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_supplier_assess_cg']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_supplier_assess_cg'),
                          onClick: _cache[43] || (_cache[43] = $event => (removeSelected('lc_supplier_assess_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[210] || (_cache[210] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_supplier_assess_cg']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_supplier_assess_cg'),
                          onClick: _cache[44] || (_cache[44] = $event => (viewSelected('lc_supplier_assess_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[211] || (_cache[211] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_supplier_assess_cg']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[45] || (_cache[45] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[212] || (_cache[212] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_supplier_assess_cg']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[46] || (_cache[46] = $event => (exportSubList('lc_supplier_assess_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[213] || (_cache[213] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_supplier_assess_cg']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[47] || (_cache[47] = rows => onSubSelectionChange('lc_supplier_assess_cg', rows))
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
                      label: "供应商名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_supplier_assess_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_supplier_assess_cg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_supplier_assess_cg", "supplier_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_57, toDisplayString(cellText("lc_supplier_assess_cg", "supplier_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "考评期间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_supplier_assess_cg", "assess_period", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "综合得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_supplier_assess_cg", "score", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "等级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_supplier_assess_cg", "grade", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "供货及时率",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_supplier_assess_cg", "timely_rate", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "验收合格率",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_supplier_assess_cg", "pass_rate", "number", row)), 1)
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
                        (modelPerms['lc_supplier_assess_cg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_supplier_assess_cg', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[214] || (_cache[214] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_supplier_assess_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_supplier_assess_cg', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[215] || (_cache[215] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_supplier_assess_cg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_supplier_assess_cg', row.id, () => loadSubList('lc_supplier_assess_cg')))
                            }, {
                              default: withCtx(() => [...(_cache[216] || (_cache[216] = [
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
                  [_directive_loading, subState['lc_supplier_assess_cg']?.loading]
                ]),
                ((subState['lc_supplier_assess_cg']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_supplier_assess_cg'].total,
                      "current-page": subState['lc_supplier_assess_cg'].page,
                      "onUpdate:currentPage": _cache[48] || (_cache[48] = $event => ((subState['lc_supplier_assess_cg'].page) = $event)),
                      "page-size": subState['lc_supplier_assess_cg'].pageSize,
                      onCurrentChange: _cache[49] || (_cache[49] = () => loadSubList('lc_supplier_assess_cg'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_supplier_assess_cg']
        ]),
        withDirectives(createElementVNode("div", _hoisted_58, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_59, [
                  createElementVNode("div", _hoisted_60, [
                    createElementVNode("div", _hoisted_61, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_purchase_plan_cg'].query['plan_name'],
                        "onUpdate:modelValue": _cache[50] || (_cache[50] = $event => ((subState['lc_purchase_plan_cg'].query['plan_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入计划名称",
                        onKeyup: _cache[51] || (_cache[51] = withKeys($event => (runSubQuery('lc_purchase_plan_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_62, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_purchase_plan_cg'].query['week_no'],
                        "onUpdate:modelValue": _cache[52] || (_cache[52] = $event => ((subState['lc_purchase_plan_cg'].query['week_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入周次",
                        onKeyup: _cache[53] || (_cache[53] = withKeys($event => (runSubQuery('lc_purchase_plan_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_63, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_purchase_plan_cg'].query['canteen_name'],
                        "onUpdate:modelValue": _cache[54] || (_cache[54] = $event => ((subState['lc_purchase_plan_cg'].query['canteen_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入所属食堂",
                        onKeyup: _cache[55] || (_cache[55] = withKeys($event => (runSubQuery('lc_purchase_plan_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_64, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_purchase_plan_cg'].query['demand_source'],
                        "onUpdate:modelValue": _cache[56] || (_cache[56] = $event => ((subState['lc_purchase_plan_cg'].query['demand_source']) = $event)),
                        clearable: "",
                        placeholder: "请选择需求来源",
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
                  createElementVNode("div", _hoisted_65, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[57] || (_cache[57] = $event => (runSubQuery('lc_purchase_plan_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[217] || (_cache[217] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[58] || (_cache[58] = $event => (resetSubQuery('lc_purchase_plan_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[218] || (_cache[218] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[59] || (_cache[59] = $event => (openAdvancedQuery('lc_purchase_plan_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[219] || (_cache[219] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_purchase_plan_cg']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[60] || (_cache[60] = $event => (openEditor('sub', null, 'lc_purchase_plan_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[220] || (_cache[220] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_plan_cg']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_purchase_plan_cg'),
                          onClick: _cache[61] || (_cache[61] = $event => (editSelected('lc_purchase_plan_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[221] || (_cache[221] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_plan_cg']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_purchase_plan_cg'),
                          onClick: _cache[62] || (_cache[62] = $event => (removeSelected('lc_purchase_plan_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[222] || (_cache[222] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_plan_cg']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_purchase_plan_cg'),
                          onClick: _cache[63] || (_cache[63] = $event => (viewSelected('lc_purchase_plan_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[223] || (_cache[223] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_plan_cg']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[64] || (_cache[64] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[224] || (_cache[224] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_plan_cg']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[65] || (_cache[65] = $event => (exportSubList('lc_purchase_plan_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[225] || (_cache[225] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_purchase_plan_cg']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[66] || (_cache[66] = rows => onSubSelectionChange('lc_purchase_plan_cg', rows))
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
                      label: "计划名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_purchase_plan_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_purchase_plan_cg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_purchase_plan_cg", "plan_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_66, toDisplayString(cellText("lc_purchase_plan_cg", "plan_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "周次",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_plan_cg", "week_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "所属食堂",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_plan_cg", "canteen_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "需求来源",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_plan_cg", "demand_source", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "预算金额",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_plan_cg", "est_amount", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "审批人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_plan_cg", "approver", "input", row)), 1)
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
                        (modelPerms['lc_purchase_plan_cg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_purchase_plan_cg', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[226] || (_cache[226] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_purchase_plan_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_purchase_plan_cg', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[227] || (_cache[227] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_purchase_plan_cg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_purchase_plan_cg', row.id, () => loadSubList('lc_purchase_plan_cg')))
                            }, {
                              default: withCtx(() => [...(_cache[228] || (_cache[228] = [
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
                  [_directive_loading, subState['lc_purchase_plan_cg']?.loading]
                ]),
                ((subState['lc_purchase_plan_cg']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_purchase_plan_cg'].total,
                      "current-page": subState['lc_purchase_plan_cg'].page,
                      "onUpdate:currentPage": _cache[67] || (_cache[67] = $event => ((subState['lc_purchase_plan_cg'].page) = $event)),
                      "page-size": subState['lc_purchase_plan_cg'].pageSize,
                      onCurrentChange: _cache[68] || (_cache[68] = () => loadSubList('lc_purchase_plan_cg'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_purchase_plan_cg']
        ]),
        withDirectives(createElementVNode("div", _hoisted_67, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_68, [
                  createElementVNode("div", _hoisted_69, [
                    createElementVNode("div", _hoisted_70, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_purchase_contract_cg'].query['contract_no'],
                        "onUpdate:modelValue": _cache[69] || (_cache[69] = $event => ((subState['lc_purchase_contract_cg'].query['contract_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入合同号",
                        onKeyup: _cache[70] || (_cache[70] = withKeys($event => (runSubQuery('lc_purchase_contract_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_71, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_purchase_contract_cg'].query['supplier_name'],
                        "onUpdate:modelValue": _cache[71] || (_cache[71] = $event => ((subState['lc_purchase_contract_cg'].query['supplier_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入供应商",
                        onKeyup: _cache[72] || (_cache[72] = withKeys($event => (runSubQuery('lc_purchase_contract_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_72, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_purchase_contract_cg'].query['start_date'],
                        "onUpdate:modelValue": _cache[73] || (_cache[73] = $event => ((subState['lc_purchase_contract_cg'].query['start_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择合同开始",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_73, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_purchase_contract_cg'].query['end_date'],
                        "onUpdate:modelValue": _cache[74] || (_cache[74] = $event => ((subState['lc_purchase_contract_cg'].query['end_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择合同结束",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_74, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[75] || (_cache[75] = $event => (runSubQuery('lc_purchase_contract_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[229] || (_cache[229] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[76] || (_cache[76] = $event => (resetSubQuery('lc_purchase_contract_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[230] || (_cache[230] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[77] || (_cache[77] = $event => (openAdvancedQuery('lc_purchase_contract_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[231] || (_cache[231] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_purchase_contract_cg']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[78] || (_cache[78] = $event => (openEditor('sub', null, 'lc_purchase_contract_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[232] || (_cache[232] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_contract_cg']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_purchase_contract_cg'),
                          onClick: _cache[79] || (_cache[79] = $event => (editSelected('lc_purchase_contract_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[233] || (_cache[233] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_contract_cg']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_purchase_contract_cg'),
                          onClick: _cache[80] || (_cache[80] = $event => (removeSelected('lc_purchase_contract_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[234] || (_cache[234] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_contract_cg']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_purchase_contract_cg'),
                          onClick: _cache[81] || (_cache[81] = $event => (viewSelected('lc_purchase_contract_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[235] || (_cache[235] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_contract_cg']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[82] || (_cache[82] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[236] || (_cache[236] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_contract_cg']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[83] || (_cache[83] = $event => (exportSubList('lc_purchase_contract_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[237] || (_cache[237] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_purchase_contract_cg']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[84] || (_cache[84] = rows => onSubSelectionChange('lc_purchase_contract_cg', rows))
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
                      label: "合同号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_purchase_contract_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_purchase_contract_cg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_purchase_contract_cg", "contract_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_75, toDisplayString(cellText("lc_purchase_contract_cg", "contract_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "供应商",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_contract_cg", "supplier_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "账期(天)",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_contract_cg", "payment_days", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "合同开始",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_contract_cg", "start_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "合同结束",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_contract_cg", "end_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "合同状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_contract_cg", "contract_status", "select", row)), 1)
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
                        (modelPerms['lc_purchase_contract_cg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_purchase_contract_cg', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[238] || (_cache[238] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_purchase_contract_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_purchase_contract_cg', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[239] || (_cache[239] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_purchase_contract_cg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_purchase_contract_cg', row.id, () => loadSubList('lc_purchase_contract_cg')))
                            }, {
                              default: withCtx(() => [...(_cache[240] || (_cache[240] = [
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
                  [_directive_loading, subState['lc_purchase_contract_cg']?.loading]
                ]),
                ((subState['lc_purchase_contract_cg']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_purchase_contract_cg'].total,
                      "current-page": subState['lc_purchase_contract_cg'].page,
                      "onUpdate:currentPage": _cache[85] || (_cache[85] = $event => ((subState['lc_purchase_contract_cg'].page) = $event)),
                      "page-size": subState['lc_purchase_contract_cg'].pageSize,
                      onCurrentChange: _cache[86] || (_cache[86] = () => loadSubList('lc_purchase_contract_cg'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_purchase_contract_cg']
        ]),
        withDirectives(createElementVNode("div", _hoisted_76, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_77, [
                  createElementVNode("div", _hoisted_78, [
                    createElementVNode("div", _hoisted_79, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_central_bid_cg'].query['batch_no'],
                        "onUpdate:modelValue": _cache[87] || (_cache[87] = $event => ((subState['lc_central_bid_cg'].query['batch_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入批次号",
                        onKeyup: _cache[88] || (_cache[88] = withKeys($event => (runSubQuery('lc_central_bid_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_80, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_central_bid_cg'].query['category'],
                        "onUpdate:modelValue": _cache[89] || (_cache[89] = $event => ((subState['lc_central_bid_cg'].query['category']) = $event)),
                        clearable: "",
                        placeholder: "请选择品类",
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
                    createElementVNode("div", _hoisted_81, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_central_bid_cg'].query['win_supplier'],
                        "onUpdate:modelValue": _cache[90] || (_cache[90] = $event => ((subState['lc_central_bid_cg'].query['win_supplier']) = $event)),
                        clearable: "",
                        placeholder: "请输入中标供应商",
                        onKeyup: _cache[91] || (_cache[91] = withKeys($event => (runSubQuery('lc_central_bid_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_82, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_central_bid_cg'].query['win_price'],
                        "onUpdate:modelValue": _cache[92] || (_cache[92] = $event => ((subState['lc_central_bid_cg'].query['win_price']) = $event)),
                        clearable: "",
                        placeholder: "请输入中标价",
                        onKeyup: _cache[93] || (_cache[93] = withKeys($event => (runSubQuery('lc_central_bid_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_83, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[94] || (_cache[94] = $event => (runSubQuery('lc_central_bid_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[241] || (_cache[241] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[95] || (_cache[95] = $event => (resetSubQuery('lc_central_bid_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[242] || (_cache[242] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[96] || (_cache[96] = $event => (openAdvancedQuery('lc_central_bid_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[243] || (_cache[243] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_central_bid_cg']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[97] || (_cache[97] = $event => (openEditor('sub', null, 'lc_central_bid_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[244] || (_cache[244] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_central_bid_cg']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_central_bid_cg'),
                          onClick: _cache[98] || (_cache[98] = $event => (editSelected('lc_central_bid_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[245] || (_cache[245] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_central_bid_cg']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_central_bid_cg'),
                          onClick: _cache[99] || (_cache[99] = $event => (removeSelected('lc_central_bid_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[246] || (_cache[246] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_central_bid_cg']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_central_bid_cg'),
                          onClick: _cache[100] || (_cache[100] = $event => (viewSelected('lc_central_bid_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[247] || (_cache[247] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_central_bid_cg']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[101] || (_cache[101] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[248] || (_cache[248] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_central_bid_cg']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[102] || (_cache[102] = $event => (exportSubList('lc_central_bid_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[249] || (_cache[249] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_central_bid_cg']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[103] || (_cache[103] = rows => onSubSelectionChange('lc_central_bid_cg', rows))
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
                      label: "批次号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_central_bid_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_central_bid_cg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_central_bid_cg", "batch_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_84, toDisplayString(cellText("lc_central_bid_cg", "batch_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "品类",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_central_bid_cg", "category", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "中标供应商",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_central_bid_cg", "win_supplier", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "中标价",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_central_bid_cg", "win_price", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "配送范围",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_central_bid_cg", "delivery_scope", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "生效日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_central_bid_cg", "effect_date", "date", row)), 1)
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
                        (modelPerms['lc_central_bid_cg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_central_bid_cg', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[250] || (_cache[250] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_central_bid_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_central_bid_cg', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[251] || (_cache[251] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_central_bid_cg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_central_bid_cg', row.id, () => loadSubList('lc_central_bid_cg')))
                            }, {
                              default: withCtx(() => [...(_cache[252] || (_cache[252] = [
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
                  [_directive_loading, subState['lc_central_bid_cg']?.loading]
                ]),
                ((subState['lc_central_bid_cg']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_central_bid_cg'].total,
                      "current-page": subState['lc_central_bid_cg'].page,
                      "onUpdate:currentPage": _cache[104] || (_cache[104] = $event => ((subState['lc_central_bid_cg'].page) = $event)),
                      "page-size": subState['lc_central_bid_cg'].pageSize,
                      onCurrentChange: _cache[105] || (_cache[105] = () => loadSubList('lc_central_bid_cg'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_central_bid_cg']
        ]),
        withDirectives(createElementVNode("div", _hoisted_85, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_86, [
                  createElementVNode("div", _hoisted_87, [
                    createElementVNode("div", _hoisted_88, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_ticket_cg'].query['batch_no'],
                        "onUpdate:modelValue": _cache[106] || (_cache[106] = $event => ((subState['lc_ticket_cg'].query['batch_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入批次号",
                        onKeyup: _cache[107] || (_cache[107] = withKeys($event => (runSubQuery('lc_ticket_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_89, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_ticket_cg'].query['supplier_name'],
                        "onUpdate:modelValue": _cache[108] || (_cache[108] = $event => ((subState['lc_ticket_cg'].query['supplier_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入供应商",
                        onKeyup: _cache[109] || (_cache[109] = withKeys($event => (runSubQuery('lc_ticket_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_90, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_ticket_cg'].query['item_name'],
                        "onUpdate:modelValue": _cache[110] || (_cache[110] = $event => ((subState['lc_ticket_cg'].query['item_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入品名",
                        onKeyup: _cache[111] || (_cache[111] = withKeys($event => (runSubQuery('lc_ticket_cg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_91, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_ticket_cg'].query['produce_date'],
                        "onUpdate:modelValue": _cache[112] || (_cache[112] = $event => ((subState['lc_ticket_cg'].query['produce_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择生产日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_92, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[113] || (_cache[113] = $event => (runSubQuery('lc_ticket_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[253] || (_cache[253] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[114] || (_cache[114] = $event => (resetSubQuery('lc_ticket_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[254] || (_cache[254] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[115] || (_cache[115] = $event => (openAdvancedQuery('lc_ticket_cg')))
                    }, {
                      default: withCtx(() => [...(_cache[255] || (_cache[255] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_ticket_cg']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[116] || (_cache[116] = $event => (openEditor('sub', null, 'lc_ticket_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[256] || (_cache[256] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_ticket_cg']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_ticket_cg'),
                          onClick: _cache[117] || (_cache[117] = $event => (editSelected('lc_ticket_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[257] || (_cache[257] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_ticket_cg']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_ticket_cg'),
                          onClick: _cache[118] || (_cache[118] = $event => (removeSelected('lc_ticket_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[258] || (_cache[258] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_ticket_cg']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_ticket_cg'),
                          onClick: _cache[119] || (_cache[119] = $event => (viewSelected('lc_ticket_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[259] || (_cache[259] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_ticket_cg']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[120] || (_cache[120] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[260] || (_cache[260] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_ticket_cg']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[121] || (_cache[121] = $event => (exportSubList('lc_ticket_cg')))
                        }, {
                          default: withCtx(() => [...(_cache[261] || (_cache[261] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_ticket_cg']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[122] || (_cache[122] = rows => onSubSelectionChange('lc_ticket_cg', rows))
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
                      label: "批次号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_ticket_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_ticket_cg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_ticket_cg", "batch_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_93, toDisplayString(cellText("lc_ticket_cg", "batch_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "供应商",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_ticket_cg", "supplier_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "许可证号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_ticket_cg", "license_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "品名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_ticket_cg", "item_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "规格",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_ticket_cg", "spec", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "数量",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_ticket_cg", "qty", "number", row)), 1)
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
                        (modelPerms['lc_ticket_cg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_ticket_cg', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[262] || (_cache[262] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_ticket_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_ticket_cg', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[263] || (_cache[263] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_ticket_cg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_ticket_cg', row.id, () => loadSubList('lc_ticket_cg')))
                            }, {
                              default: withCtx(() => [...(_cache[264] || (_cache[264] = [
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
                  [_directive_loading, subState['lc_ticket_cg']?.loading]
                ]),
                ((subState['lc_ticket_cg']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_ticket_cg'].total,
                      "current-page": subState['lc_ticket_cg'].page,
                      "onUpdate:currentPage": _cache[123] || (_cache[123] = $event => ((subState['lc_ticket_cg'].page) = $event)),
                      "page-size": subState['lc_ticket_cg'].pageSize,
                      onCurrentChange: _cache[124] || (_cache[124] = () => loadSubList('lc_ticket_cg'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_ticket_cg']
        ]),
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true),
        withDirectives(createElementVNode("div", _hoisted_94, [
          createElementVNode("div", _hoisted_95, [
            _cache[266] || (_cache[266] = createElementVNode("span", null, "采购计划", -1)),
            (selectedLeftId.value && modelPerms['lc_purchase_plan_cg']?.canAdd === 1)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  type: "primary",
                  size: "small",
                  onClick: _cache[125] || (_cache[125] = $event => (openEditor('right', null)))
                }, {
                  default: withCtx(() => [...(_cache[265] || (_cache[265] = [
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
                      label: "计划名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_purchase_plan_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_purchase_plan_cg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_purchase_plan_cg", "plan_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_96, toDisplayString(cellText("lc_purchase_plan_cg", "plan_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "周次",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_plan_cg", "week_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "所属食堂",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_plan_cg", "canteen_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "需求来源",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_plan_cg", "demand_source", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "预算金额",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_plan_cg", "est_amount", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "审批人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_plan_cg", "approver", "input", row)), 1)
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
                        (modelPerms['lc_purchase_plan_cg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[267] || (_cache[267] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_purchase_plan_cg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[268] || (_cache[268] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_purchase_plan_cg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_purchase_plan_cg', row.id, loadRightList))
                            }, {
                              default: withCtx(() => [...(_cache[269] || (_cache[269] = [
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
      "onUpdate:modelValue": _cache[173] || (_cache[173] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_supplier_cg')
          ? (openBlock(), createElementBlock("div", _hoisted_97, [
              createElementVNode("div", _hoisted_98, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_supplier_cg'].query['supplier_name'],
                  "onUpdate:modelValue": _cache[127] || (_cache[127] = $event => ((subState['lc_supplier_cg'].query['supplier_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入供应商名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_99, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_supplier_cg'].query['supplier_type'],
                  "onUpdate:modelValue": _cache[128] || (_cache[128] = $event => ((subState['lc_supplier_cg'].query['supplier_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择供应商类型",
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
                createVNode(_component_el_input, {
                  modelValue: subState['lc_supplier_cg'].query['credit_code'],
                  "onUpdate:modelValue": _cache[129] || (_cache[129] = $event => ((subState['lc_supplier_cg'].query['credit_code']) = $event)),
                  clearable: "",
                  placeholder: "请输入统一社会信用代码"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_101, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_supplier_cg'].query['license_expire'],
                  "onUpdate:modelValue": _cache[130] || (_cache[130] = $event => ((subState['lc_supplier_cg'].query['license_expire']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择许可证有效期至",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_102, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_supplier_cg'].query['food_category'],
                  "onUpdate:modelValue": _cache[131] || (_cache[131] = $event => ((subState['lc_supplier_cg'].query['food_category']) = $event)),
                  clearable: "",
                  placeholder: "请选择供应品类",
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
              createElementVNode("div", _hoisted_103, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_supplier_cg'].query['supplier_status'],
                  "onUpdate:modelValue": _cache[132] || (_cache[132] = $event => ((subState['lc_supplier_cg'].query['supplier_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择供应商状态",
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
              createElementVNode("div", _hoisted_104, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[133] || (_cache[133] = $event => {runSubQuery('lc_supplier_cg'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[270] || (_cache[270] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[134] || (_cache[134] = $event => (resetSubQuery('lc_supplier_cg')))
                }, {
                  default: withCtx(() => [...(_cache[271] || (_cache[271] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_supplier_assess_cg')
          ? (openBlock(), createElementBlock("div", _hoisted_105, [
              createElementVNode("div", _hoisted_106, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_supplier_assess_cg'].query['supplier_name'],
                  "onUpdate:modelValue": _cache[135] || (_cache[135] = $event => ((subState['lc_supplier_assess_cg'].query['supplier_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入供应商名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_107, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_supplier_assess_cg'].query['assess_period'],
                  "onUpdate:modelValue": _cache[136] || (_cache[136] = $event => ((subState['lc_supplier_assess_cg'].query['assess_period']) = $event)),
                  clearable: "",
                  placeholder: "请输入考评期间"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_108, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_supplier_assess_cg'].query['score'],
                  "onUpdate:modelValue": _cache[137] || (_cache[137] = $event => ((subState['lc_supplier_assess_cg'].query['score']) = $event)),
                  clearable: "",
                  placeholder: "请输入综合得分"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_109, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_supplier_assess_cg'].query['grade'],
                  "onUpdate:modelValue": _cache[138] || (_cache[138] = $event => ((subState['lc_supplier_assess_cg'].query['grade']) = $event)),
                  clearable: "",
                  placeholder: "请选择等级",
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
              createElementVNode("div", _hoisted_110, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_supplier_assess_cg'].query['conclusion'],
                  "onUpdate:modelValue": _cache[139] || (_cache[139] = $event => ((subState['lc_supplier_assess_cg'].query['conclusion']) = $event)),
                  clearable: "",
                  placeholder: "请选择考评结论",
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
              createElementVNode("div", _hoisted_111, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_supplier_assess_cg'].query['assess_date'],
                  "onUpdate:modelValue": _cache[140] || (_cache[140] = $event => ((subState['lc_supplier_assess_cg'].query['assess_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择考评日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_112, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[141] || (_cache[141] = $event => {runSubQuery('lc_supplier_assess_cg'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[272] || (_cache[272] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[142] || (_cache[142] = $event => (resetSubQuery('lc_supplier_assess_cg')))
                }, {
                  default: withCtx(() => [...(_cache[273] || (_cache[273] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_purchase_plan_cg')
          ? (openBlock(), createElementBlock("div", _hoisted_113, [
              createElementVNode("div", _hoisted_114, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_purchase_plan_cg'].query['plan_name'],
                  "onUpdate:modelValue": _cache[143] || (_cache[143] = $event => ((subState['lc_purchase_plan_cg'].query['plan_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入计划名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_115, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_purchase_plan_cg'].query['week_no'],
                  "onUpdate:modelValue": _cache[144] || (_cache[144] = $event => ((subState['lc_purchase_plan_cg'].query['week_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入周次"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_116, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_purchase_plan_cg'].query['canteen_name'],
                  "onUpdate:modelValue": _cache[145] || (_cache[145] = $event => ((subState['lc_purchase_plan_cg'].query['canteen_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入所属食堂"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_117, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_purchase_plan_cg'].query['demand_source'],
                  "onUpdate:modelValue": _cache[146] || (_cache[146] = $event => ((subState['lc_purchase_plan_cg'].query['demand_source']) = $event)),
                  clearable: "",
                  placeholder: "请选择需求来源",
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
              createElementVNode("div", _hoisted_118, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_purchase_plan_cg'].query['plan_status'],
                  "onUpdate:modelValue": _cache[147] || (_cache[147] = $event => ((subState['lc_purchase_plan_cg'].query['plan_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择计划状态",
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
              createElementVNode("div", _hoisted_119, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[148] || (_cache[148] = $event => {runSubQuery('lc_purchase_plan_cg'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[274] || (_cache[274] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[149] || (_cache[149] = $event => (resetSubQuery('lc_purchase_plan_cg')))
                }, {
                  default: withCtx(() => [...(_cache[275] || (_cache[275] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_purchase_contract_cg')
          ? (openBlock(), createElementBlock("div", _hoisted_120, [
              createElementVNode("div", _hoisted_121, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_purchase_contract_cg'].query['contract_no'],
                  "onUpdate:modelValue": _cache[150] || (_cache[150] = $event => ((subState['lc_purchase_contract_cg'].query['contract_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入合同号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_122, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_purchase_contract_cg'].query['supplier_name'],
                  "onUpdate:modelValue": _cache[151] || (_cache[151] = $event => ((subState['lc_purchase_contract_cg'].query['supplier_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入供应商"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_123, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_purchase_contract_cg'].query['start_date'],
                  "onUpdate:modelValue": _cache[152] || (_cache[152] = $event => ((subState['lc_purchase_contract_cg'].query['start_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择合同开始",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_124, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_purchase_contract_cg'].query['end_date'],
                  "onUpdate:modelValue": _cache[153] || (_cache[153] = $event => ((subState['lc_purchase_contract_cg'].query['end_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择合同结束",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_125, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_purchase_contract_cg'].query['contract_status'],
                  "onUpdate:modelValue": _cache[154] || (_cache[154] = $event => ((subState['lc_purchase_contract_cg'].query['contract_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择合同状态",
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
              createElementVNode("div", _hoisted_126, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[155] || (_cache[155] = $event => {runSubQuery('lc_purchase_contract_cg'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[276] || (_cache[276] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[156] || (_cache[156] = $event => (resetSubQuery('lc_purchase_contract_cg')))
                }, {
                  default: withCtx(() => [...(_cache[277] || (_cache[277] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_central_bid_cg')
          ? (openBlock(), createElementBlock("div", _hoisted_127, [
              createElementVNode("div", _hoisted_128, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_central_bid_cg'].query['batch_no'],
                  "onUpdate:modelValue": _cache[157] || (_cache[157] = $event => ((subState['lc_central_bid_cg'].query['batch_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入批次号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_129, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_central_bid_cg'].query['category'],
                  "onUpdate:modelValue": _cache[158] || (_cache[158] = $event => ((subState['lc_central_bid_cg'].query['category']) = $event)),
                  clearable: "",
                  placeholder: "请选择品类",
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
                  modelValue: subState['lc_central_bid_cg'].query['win_supplier'],
                  "onUpdate:modelValue": _cache[159] || (_cache[159] = $event => ((subState['lc_central_bid_cg'].query['win_supplier']) = $event)),
                  clearable: "",
                  placeholder: "请输入中标供应商"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_131, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_central_bid_cg'].query['win_price'],
                  "onUpdate:modelValue": _cache[160] || (_cache[160] = $event => ((subState['lc_central_bid_cg'].query['win_price']) = $event)),
                  clearable: "",
                  placeholder: "请输入中标价"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_132, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_central_bid_cg'].query['effect_date'],
                  "onUpdate:modelValue": _cache[161] || (_cache[161] = $event => ((subState['lc_central_bid_cg'].query['effect_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择生效日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_133, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_central_bid_cg'].query['bid_status'],
                  "onUpdate:modelValue": _cache[162] || (_cache[162] = $event => ((subState['lc_central_bid_cg'].query['bid_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择批次状态",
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
              createElementVNode("div", _hoisted_134, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[163] || (_cache[163] = $event => {runSubQuery('lc_central_bid_cg'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[278] || (_cache[278] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[164] || (_cache[164] = $event => (resetSubQuery('lc_central_bid_cg')))
                }, {
                  default: withCtx(() => [...(_cache[279] || (_cache[279] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_ticket_cg')
          ? (openBlock(), createElementBlock("div", _hoisted_135, [
              createElementVNode("div", _hoisted_136, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_ticket_cg'].query['batch_no'],
                  "onUpdate:modelValue": _cache[165] || (_cache[165] = $event => ((subState['lc_ticket_cg'].query['batch_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入批次号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_137, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_ticket_cg'].query['supplier_name'],
                  "onUpdate:modelValue": _cache[166] || (_cache[166] = $event => ((subState['lc_ticket_cg'].query['supplier_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入供应商"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_138, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_ticket_cg'].query['item_name'],
                  "onUpdate:modelValue": _cache[167] || (_cache[167] = $event => ((subState['lc_ticket_cg'].query['item_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入品名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_139, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_ticket_cg'].query['produce_date'],
                  "onUpdate:modelValue": _cache[168] || (_cache[168] = $event => ((subState['lc_ticket_cg'].query['produce_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择生产日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_140, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_ticket_cg'].query['ticket_type'],
                  "onUpdate:modelValue": _cache[169] || (_cache[169] = $event => ((subState['lc_ticket_cg'].query['ticket_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择票证类型",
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
              createElementVNode("div", _hoisted_141, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_ticket_cg'].query['complete_flag'],
                  "onUpdate:modelValue": _cache[170] || (_cache[170] = $event => ((subState['lc_ticket_cg'].query['complete_flag']) = $event)),
                  clearable: "",
                  placeholder: "请选择齐备情况",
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
              createElementVNode("div", _hoisted_142, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[171] || (_cache[171] = $event => {runSubQuery('lc_ticket_cg'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[280] || (_cache[280] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[172] || (_cache[172] = $event => (resetSubQuery('lc_ticket_cg')))
                }, {
                  default: withCtx(() => [...(_cache[281] || (_cache[281] = [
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
      "onUpdate:modelValue": _cache[174] || (_cache[174] = $event => ((formOpen).value = $event)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8ac755ae"]]);

export { Page, Page as default };
