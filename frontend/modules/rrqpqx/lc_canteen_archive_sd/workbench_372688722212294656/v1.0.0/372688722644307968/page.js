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
const _hoisted_55 = { class: "wb-btn-row" };
const _hoisted_56 = { key: 1 };
const _hoisted_57 = { class: "wb-tab-content" };
const _hoisted_58 = { class: "wb-list-toolbar" };
const _hoisted_59 = { class: "wb-query-row" };
const _hoisted_60 = { class: "wb-query-item" };
const _hoisted_61 = { class: "wb-query-item" };
const _hoisted_62 = { class: "wb-query-item" };
const _hoisted_63 = { class: "wb-query-item" };
const _hoisted_64 = { class: "wb-btn-row" };
const _hoisted_65 = { key: 1 };
const _hoisted_66 = { class: "wb-tab-content" };
const _hoisted_67 = { class: "wb-list-toolbar" };
const _hoisted_68 = { class: "wb-query-row" };
const _hoisted_69 = { class: "wb-query-item" };
const _hoisted_70 = { class: "wb-query-item" };
const _hoisted_71 = { class: "wb-query-item" };
const _hoisted_72 = { class: "wb-query-item" };
const _hoisted_73 = { class: "wb-btn-row" };
const _hoisted_74 = { key: 1 };
const _hoisted_75 = { class: "wb-tab-content" };
const _hoisted_76 = { class: "wb-list-toolbar" };
const _hoisted_77 = { class: "wb-query-row" };
const _hoisted_78 = { class: "wb-query-item" };
const _hoisted_79 = { class: "wb-query-item" };
const _hoisted_80 = { class: "wb-query-item" };
const _hoisted_81 = { class: "wb-query-item" };
const _hoisted_82 = { class: "wb-btn-row" };
const _hoisted_83 = { key: 1 };
const _hoisted_84 = { class: "wb-tab-content" };
const _hoisted_85 = { class: "wb-list-toolbar" };
const _hoisted_86 = { class: "wb-query-row" };
const _hoisted_87 = { class: "wb-query-item" };
const _hoisted_88 = { class: "wb-query-item" };
const _hoisted_89 = { class: "wb-query-item" };
const _hoisted_90 = { class: "wb-query-item" };
const _hoisted_91 = { class: "wb-btn-row" };
const _hoisted_92 = { key: 1 };
const _hoisted_93 = { class: "wb-tab-content" };
const _hoisted_94 = { class: "wb-list-toolbar" };
const _hoisted_95 = { class: "wb-query-row" };
const _hoisted_96 = { class: "wb-query-item" };
const _hoisted_97 = { class: "wb-query-item" };
const _hoisted_98 = { class: "wb-query-item" };
const _hoisted_99 = { class: "wb-query-item" };
const _hoisted_100 = { class: "wb-btn-row" };
const _hoisted_101 = { key: 1 };
const _hoisted_102 = { class: "wb-tab-content wb-lr-right" };
const _hoisted_103 = { class: "wb-lr-right-head" };
const _hoisted_104 = { key: 1 };
const _hoisted_105 = {
  key: 0,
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
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_114 = { class: "wb-advanced-item" };
const _hoisted_115 = { class: "wb-advanced-item" };
const _hoisted_116 = { class: "wb-advanced-item" };
const _hoisted_117 = { class: "wb-advanced-actions" };
const _hoisted_118 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_119 = { class: "wb-advanced-item" };
const _hoisted_120 = { class: "wb-advanced-item" };
const _hoisted_121 = { class: "wb-advanced-item" };
const _hoisted_122 = { class: "wb-advanced-item" };
const _hoisted_123 = { class: "wb-advanced-item" };
const _hoisted_124 = { class: "wb-advanced-actions" };
const _hoisted_125 = {
  key: 3,
  class: "wb-advanced-body"
};
const _hoisted_126 = { class: "wb-advanced-item" };
const _hoisted_127 = { class: "wb-advanced-item" };
const _hoisted_128 = { class: "wb-advanced-item" };
const _hoisted_129 = { class: "wb-advanced-item" };
const _hoisted_130 = { class: "wb-advanced-actions" };
const _hoisted_131 = {
  key: 4,
  class: "wb-advanced-body"
};
const _hoisted_132 = { class: "wb-advanced-item" };
const _hoisted_133 = { class: "wb-advanced-item" };
const _hoisted_134 = { class: "wb-advanced-item" };
const _hoisted_135 = { class: "wb-advanced-item" };
const _hoisted_136 = { class: "wb-advanced-item" };
const _hoisted_137 = { class: "wb-advanced-item" };
const _hoisted_138 = { class: "wb-advanced-actions" };
const _hoisted_139 = {
  key: 5,
  class: "wb-advanced-body"
};
const _hoisted_140 = { class: "wb-advanced-item" };
const _hoisted_141 = { class: "wb-advanced-item" };
const _hoisted_142 = { class: "wb-advanced-item" };
const _hoisted_143 = { class: "wb-advanced-item" };
const _hoisted_144 = { class: "wb-advanced-actions" };
const _hoisted_145 = {
  key: 6,
  class: "wb-advanced-body"
};
const _hoisted_146 = { class: "wb-advanced-item" };
const _hoisted_147 = { class: "wb-advanced-item" };
const _hoisted_148 = { class: "wb-advanced-item" };
const _hoisted_149 = { class: "wb-advanced-item" };
const _hoisted_150 = { class: "wb-advanced-actions" };
const workbenchName = '食堂档案与资质工作台';
const mainTableName = 'lc_canteen_archive_sd';
const mainModelId = '372688409501765632';
const leftTableName = "lc_supply_mode_sd";
const leftModuleName = "供餐模式与承包委托";
const leftListServiceCode = "";
const rightTableName = "lc_canteen_license_sd";
const rightModuleName = "食堂证照";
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
const lc_supply_mode_sd_supply_modeOptions = ref([]);
const lc_supply_mode_sd_mode_statusOptions = ref([]);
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
const activeNode = ref("lc_canteen_archive_sd");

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
  const v = cellText("lc_canteen_archive_sd", "canteen_name", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_canteen_archive_sd" || k === "食堂档案" || k === "372688409501765632") return { tableName: "lc_canteen_archive_sd", moduleName: "食堂档案", id: "372688409501765632", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_outsource_unit_sd" || k === "校外供餐单位" || k === "372688410797805568") return { tableName: "lc_outsource_unit_sd", moduleName: "校外供餐单位", id: "372688410797805568", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_school_shop_sd" || k === "校内食品经营单位" || k === "372688411666026496") return { tableName: "lc_school_shop_sd", moduleName: "校内食品经营单位", id: "372688411666026496", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_fs_org_staff_sd" || k === "机构与人员备案" || k === "372688412504887296") return { tableName: "lc_fs_org_staff_sd", moduleName: "机构与人员备案", id: "372688412504887296", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_canteen_license_sd" || k === "食堂证照" || k === "372688412928512000") return { tableName: "lc_canteen_license_sd", moduleName: "食堂证照", id: "372688412928512000", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_fs_regulation_sd" || k === "食品安全制度" || k === "372688413373108224") return { tableName: "lc_fs_regulation_sd", moduleName: "食品安全制度", id: "372688413373108224", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_fs_ledger_tpl_sd" || k === "台账模板" || k === "372688413792538624") return { tableName: "lc_fs_ledger_tpl_sd", moduleName: "台账模板", id: "372688413792538624", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_canteen_archive_sd") return "cat_372688722216488960"
  if (k === "lc_canteen_archive_sd") return "cat_372688722216488960"
  if (k === "食堂档案") return "cat_372688722216488960"
  if (k === "食堂档案") return "cat_372688722216488960"
  if (k === "lc_outsource_unit_sd") return "cat_372688722216488960"
  if (k === "lc_outsource_unit_sd") return "cat_372688722216488960"
  if (k === "校外供餐单位") return "cat_372688722216488960"
  if (k === "校外供餐单位") return "cat_372688722216488960"
  if (k === "lc_school_shop_sd") return "cat_372688722220683264"
  if (k === "lc_school_shop_sd") return "cat_372688722220683264"
  if (k === "校内食品经营单位") return "cat_372688722220683264"
  if (k === "校内食品经营单位") return "cat_372688722220683264"
  if (k === "lc_fs_org_staff_sd") return "cat_372688722224877568"
  if (k === "lc_fs_org_staff_sd") return "cat_372688722224877568"
  if (k === "机构与人员备案") return "cat_372688722224877568"
  if (k === "机构与人员备案") return "cat_372688722224877568"
  if (k === "lc_canteen_license_sd") return "cat_372688722224877568"
  if (k === "lc_canteen_license_sd") return "cat_372688722224877568"
  if (k === "食堂证照") return "cat_372688722224877568"
  if (k === "食堂证照") return "cat_372688722224877568"
  if (k === "lc_fs_regulation_sd") return "cat_372688722224877569"
  if (k === "lc_fs_regulation_sd") return "cat_372688722224877569"
  if (k === "食品安全制度") return "cat_372688722224877569"
  if (k === "食品安全制度") return "cat_372688722224877569"
  if (k === "lc_fs_ledger_tpl_sd") return "cat_372688722224877569"
  if (k === "lc_fs_ledger_tpl_sd") return "cat_372688722224877569"
  if (k === "台账模板") return "cat_372688722224877569"
  if (k === "台账模板") return "cat_372688722224877569"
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
    loadPermForModel("372688409501765632", "lc_canteen_archive_sd"),
    loadPermForModel("372688410797805568", "lc_outsource_unit_sd"),
    loadPermForModel("372688411666026496", "lc_school_shop_sd"),
    loadPermForModel("372688412504887296", "lc_fs_org_staff_sd"),
    loadPermForModel("372688412928512000", "lc_canteen_license_sd"),
    loadPermForModel("372688413373108224", "lc_fs_regulation_sd"),
    loadPermForModel("372688413792538624", "lc_fs_ledger_tpl_sd"),
    loadPermForModel("372688410374180864", "lc_supply_mode_sd"),
    loadPermForModel("372688412928512000", "lc_canteen_license_sd")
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
    const data = await metadataStore.getCategoryTree("lc_canteen_archive_sd_canteen_type", appId.value);
    fieldOptions["lc_canteen_archive_sd.canteen_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_canteen_archive_sd.canteen_type"] = [];
  }
  fieldOptions["lc_school_shop_sd.shop_type"] = parseTextOptions("小卖部:小卖部,超市:超市,便利店:便利店,自动售货机:自动售货机");
  try {
    const data = await metadataStore.getCategoryTree("lc_fs_org_staff_sd_post_type", appId.value);
    fieldOptions["lc_fs_org_staff_sd.post_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_fs_org_staff_sd.post_type"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_canteen_license_sd_license_type", appId.value);
    fieldOptions["lc_canteen_license_sd.license_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_canteen_license_sd.license_type"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_fs_regulation_sd_reg_type", appId.value);
    fieldOptions["lc_fs_regulation_sd.reg_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_fs_regulation_sd.reg_type"] = [];
  }
  fieldOptions["lc_fs_regulation_sd.publish_status"] = parseTextOptions("草稿:草稿,已发布:已发布,已废止:已废止,已归档:已归档");
  fieldOptions["lc_fs_ledger_tpl_sd.tpl_type"] = parseTextOptions("晨检:晨检,验收:验收,留样:留样,消毒:消毒,温控:温控,废弃物:废弃物");
  fieldOptions["lc_fs_ledger_tpl_sd.period"] = parseTextOptions("每餐:每餐,每日:每日,每周:每周,每月:每月");
  fieldOptions["lc_fs_ledger_tpl_sd.archive_mode"] = parseTextOptions("按月归档:按月归档,按学期归档:按学期归档");
  fieldOptions["lc_fs_ledger_tpl_sd.tpl_status"] = parseTextOptions("启用:启用,停用:停用");
  try {
    const data = await metadataStore.getCategoryTree("lc_supply_mode_sd_supply_mode", appId.value);
    fieldOptions["lc_supply_mode_sd.supply_mode"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_supply_mode_sd.supply_mode"] = [];
  }
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  metadataStore.getCategoryTree('lc_supply_mode_sd_supply_mode', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes('select')) {
      lc_supply_mode_sd_supply_modeOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      lc_supply_mode_sd_supply_modeOptions.value = data || [];
    }
  });
  lc_supply_mode_sd_mode_statusOptions.value = [{"id":"草稿","label":"草稿","name":"草稿"},{"id":"待审核","label":"待审核","name":"待审核"},{"id":"生效中","label":"生效中","name":"生效中"},{"id":"临期预警","label":"临期预警","name":"临期预警"},{"id":"已终止","label":"已终止","name":"已终止"}];
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_canteen_archive_sd") {

    {
      const v = form["photo"];
      if (typeof v === 'string' && v) {
        try { form["photo"] = JSON.parse(v); } catch (e) { form["photo"] = []; }
      } else if (!v) {
        form["photo"] = [];
      }
    }
  } else   if (tableName === "lc_canteen_archive_sd") {

    {
      const v = form["photo"];
      if (typeof v === 'string' && v) {
        try { form["photo"] = JSON.parse(v); } catch (e) { form["photo"] = []; }
      } else if (!v) {
        form["photo"] = [];
      }
    }
  } else   if (tableName === "lc_canteen_license_sd") {

    {
      const v = form["license_file"];
      if (typeof v === 'string' && v) {
        try { form["license_file"] = JSON.parse(v); } catch (e) { form["license_file"] = []; }
      } else if (!v) {
        form["license_file"] = [];
      }
    }
  } else   if (tableName === "lc_fs_regulation_sd") {

    {
      const v = form["reg_file"];
      if (typeof v === 'string' && v) {
        try { form["reg_file"] = JSON.parse(v); } catch (e) { form["reg_file"] = []; }
      } else if (!v) {
        form["reg_file"] = [];
      }
    }
  } else   if (tableName === "lc_supply_mode_sd") {

    {
      const v = form["tender_file"];
      if (typeof v === 'string' && v) {
        try { form["tender_file"] = JSON.parse(v); } catch (e) { form["tender_file"] = []; }
      } else if (!v) {
        form["tender_file"] = [];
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

subState["lc_canteen_archive_sd"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_canteen_archive_sd"] = [];
subState["lc_outsource_unit_sd"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_outsource_unit_sd"] = [];
subState["lc_school_shop_sd"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_school_shop_sd"] = [];
subState["lc_fs_org_staff_sd"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_fs_org_staff_sd"] = [];
subState["lc_canteen_license_sd"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_canteen_license_sd"] = [];
subState["lc_fs_regulation_sd"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_fs_regulation_sd"] = [];
subState["lc_fs_ledger_tpl_sd"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_fs_ledger_tpl_sd"] = [];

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
  return "lc_canteen_archive_sd"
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
  expandedGroups["cat_372688722216488960"] = true;
  expandedGroups["cat_372688722220683264"] = true;
  expandedGroups["cat_372688722224877568"] = true;
  expandedGroups["cat_372688722224877569"] = true;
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
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_date_picker = resolveComponent("el-date-picker");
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
                _cache[187] || (_cache[187] = createElementVNode("span", { class: "wb-info-label" }, "学校名称：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_canteen_archive_sd", "school_name", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[188] || (_cache[188] = createElementVNode("span", { class: "wb-info-label" }, "所属校区：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_canteen_archive_sd", "campus", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[189] || (_cache[189] = createElementVNode("span", { class: "wb-info-label" }, "食堂类型：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_canteen_archive_sd", "canteen_type", "select", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[190] || (_cache[190] = createElementVNode("span", { class: "wb-info-label" }, "食堂地址：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_canteen_archive_sd", "address", "input", mainRecord.value)), 1)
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
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372688722216488960'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_372688722216488960')))
              }, [
                _cache[191] || (_cache[191] = createElementVNode("span", null, "档案与供餐", -1)),
                createElementVNode("span", _hoisted_16, toDisplayString(expandedGroups['cat_372688722216488960'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_17, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_canteen_archive_sd' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_canteen_archive_sd')))
                }, [...(_cache[192] || (_cache[192] = [
                  createElementVNode("span", null, "食堂档案", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_outsource_unit_sd' }]),
                  onClick: _cache[2] || (_cache[2] = $event => (selectNavNode('lc_outsource_unit_sd')))
                }, [...(_cache[193] || (_cache[193] = [
                  createElementVNode("span", null, "校外供餐单位", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372688722216488960'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372688722220683264'] !== false }]),
                onClick: _cache[3] || (_cache[3] = $event => (toggleGroup('cat_372688722220683264')))
              }, [
                _cache[194] || (_cache[194] = createElementVNode("span", null, "校内经营", -1)),
                createElementVNode("span", _hoisted_19, toDisplayString(expandedGroups['cat_372688722220683264'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_20, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_school_shop_sd' }]),
                  onClick: _cache[4] || (_cache[4] = $event => (selectNavNode('lc_school_shop_sd')))
                }, [...(_cache[195] || (_cache[195] = [
                  createElementVNode("span", null, "校内食品经营单位", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372688722220683264'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372688722224877568'] !== false }]),
                onClick: _cache[5] || (_cache[5] = $event => (toggleGroup('cat_372688722224877568')))
              }, [
                _cache[196] || (_cache[196] = createElementVNode("span", null, "责任与资质", -1)),
                createElementVNode("span", _hoisted_22, toDisplayString(expandedGroups['cat_372688722224877568'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_23, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_fs_org_staff_sd' }]),
                  onClick: _cache[6] || (_cache[6] = $event => (selectNavNode('lc_fs_org_staff_sd')))
                }, [...(_cache[197] || (_cache[197] = [
                  createElementVNode("span", null, "机构与人员备案", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_canteen_license_sd' }]),
                  onClick: _cache[7] || (_cache[7] = $event => (selectNavNode('lc_canteen_license_sd')))
                }, [...(_cache[198] || (_cache[198] = [
                  createElementVNode("span", null, "食堂证照", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372688722224877568'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_24, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372688722224877569'] !== false }]),
                onClick: _cache[8] || (_cache[8] = $event => (toggleGroup('cat_372688722224877569')))
              }, [
                _cache[199] || (_cache[199] = createElementVNode("span", null, "制度台账", -1)),
                createElementVNode("span", _hoisted_25, toDisplayString(expandedGroups['cat_372688722224877569'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_26, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_fs_regulation_sd' }]),
                  onClick: _cache[9] || (_cache[9] = $event => (selectNavNode('lc_fs_regulation_sd')))
                }, [...(_cache[200] || (_cache[200] = [
                  createElementVNode("span", null, "食品安全制度", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_fs_ledger_tpl_sd' }]),
                  onClick: _cache[10] || (_cache[10] = $event => (selectNavNode('lc_fs_ledger_tpl_sd')))
                }, [...(_cache[201] || (_cache[201] = [
                  createElementVNode("span", null, "台账模板", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372688722224877569'] !== false]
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
                  _cache[202] || (_cache[202] = createElementVNode("span", null, "供餐模式与承包委托", -1))
                ]),
                (modelPerms['lc_supply_mode_sd']?.canAdd === 1)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      type: "primary",
                      size: "small",
                      onClick: _cache[11] || (_cache[11] = $event => (openEditor('left', null)))
                    }, {
                      default: withCtx(() => [...(_cache[203] || (_cache[203] = [
                        createTextVNode(" 添加供餐模式与承包委托 ", -1)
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
                      onClick: _cache[12] || (_cache[12] = withModifiers(() => {}, ["stop"]))
                    }, [
                      (modelPerms['lc_supply_mode_sd']?.canEdit === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            link: "",
                            type: "primary",
                            onClick: $event => (openEditor('left', row, null, 'edit'))
                          }, {
                            default: withCtx(() => [...(_cache[204] || (_cache[204] = [
                              createTextVNode("编辑", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true),
                      (modelPerms['lc_supply_mode_sd']?.canDelete === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 1,
                            link: "",
                            type: "danger",
                            onClick: $event => (removeLeftRow(row))
                          }, {
                            default: withCtx(() => [...(_cache[205] || (_cache[205] = [
                              createTextVNode("删除", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_32, [
                      createElementVNode("div", {
                        class: "wb-left-card-title",
                        title: (row && row['school_name'] != null ? row['school_name'] : '')
                      }, toDisplayString((row && row['school_name'] != null ? row['school_name'] : '') || '-'), 9, _hoisted_33)
                    ]),
                    createElementVNode("div", _hoisted_34, [
                      createElementVNode("span", {
                        class: normalizeClass(["wb-left-card-tag", leftCardTagClass((row && row['canteen_name'] != null ? row['canteen_name'] : ''))])
                      }, toDisplayString((row && row['canteen_name'] != null ? row['canteen_name'] : '')), 3),
                      createElementVNode("span", _hoisted_35, toDisplayString(leftCardProgress((row && row['supply_mode'] != null ? row['supply_mode'] : ''))), 1)
                    ]),
                    createElementVNode("div", _hoisted_36, toDisplayString((row && row['operate_unit'] != null ? row['operate_unit'] : '')), 1),
                    createElementVNode("div", _hoisted_37, toDisplayString((row && row['license_no'] != null ? row['license_no'] : '')), 1),
                    createElementVNode("div", _hoisted_38, toDisplayString((row && row['license_expire'] != null ? row['license_expire'] : '')), 1)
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
                    "onUpdate:currentPage": _cache[13] || (_cache[13] = $event => ((leftPage).value = $event)),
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
                        modelValue: subState['lc_canteen_archive_sd'].query['canteen_name'],
                        "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((subState['lc_canteen_archive_sd'].query['canteen_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入食堂名称",
                        onKeyup: _cache[15] || (_cache[15] = withKeys($event => (runSubQuery('lc_canteen_archive_sd')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_44, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_canteen_archive_sd'].query['school_name'],
                        "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((subState['lc_canteen_archive_sd'].query['school_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学校名称",
                        onKeyup: _cache[17] || (_cache[17] = withKeys($event => (runSubQuery('lc_canteen_archive_sd')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_45, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_canteen_archive_sd'].query['canteen_type'],
                        "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((subState['lc_canteen_archive_sd'].query['canteen_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择食堂类型",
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
                    createElementVNode("div", _hoisted_46, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_canteen_archive_sd'].query['meal_times'],
                        "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((subState['lc_canteen_archive_sd'].query['meal_times']) = $event)),
                        clearable: "",
                        placeholder: "请选择供餐餐次",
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
                  createElementVNode("div", _hoisted_47, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[20] || (_cache[20] = $event => (runSubQuery('lc_canteen_archive_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[206] || (_cache[206] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[21] || (_cache[21] = $event => (resetSubQuery('lc_canteen_archive_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[207] || (_cache[207] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[22] || (_cache[22] = $event => (openAdvancedQuery('lc_canteen_archive_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[208] || (_cache[208] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_canteen_archive_sd']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[23] || (_cache[23] = $event => (openEditor('sub', null, 'lc_canteen_archive_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[209] || (_cache[209] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_canteen_archive_sd']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_canteen_archive_sd'),
                          onClick: _cache[24] || (_cache[24] = $event => (editSelected('lc_canteen_archive_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[210] || (_cache[210] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_canteen_archive_sd']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_canteen_archive_sd'),
                          onClick: _cache[25] || (_cache[25] = $event => (removeSelected('lc_canteen_archive_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[211] || (_cache[211] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_canteen_archive_sd']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_canteen_archive_sd'),
                          onClick: _cache[26] || (_cache[26] = $event => (viewSelected('lc_canteen_archive_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[212] || (_cache[212] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_canteen_archive_sd']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[27] || (_cache[27] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[213] || (_cache[213] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_canteen_archive_sd']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[28] || (_cache[28] = $event => (exportSubList('lc_canteen_archive_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[214] || (_cache[214] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_canteen_archive_sd']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[29] || (_cache[29] = rows => onSubSelectionChange('lc_canteen_archive_sd', rows))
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
                      label: "食堂名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_canteen_archive_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_canteen_archive_sd', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_canteen_archive_sd", "canteen_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_48, toDisplayString(cellText("lc_canteen_archive_sd", "canteen_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学校名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_archive_sd", "school_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "所属校区",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_archive_sd", "campus", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "食堂类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_archive_sd", "canteen_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "食堂地址",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_archive_sd", "address", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "建筑面积",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_archive_sd", "build_area", "number", row)), 1)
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
                        (modelPerms['lc_canteen_archive_sd']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_canteen_archive_sd', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[215] || (_cache[215] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_canteen_archive_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_canteen_archive_sd', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[216] || (_cache[216] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_canteen_archive_sd']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_canteen_archive_sd', row.id, () => loadSubList('lc_canteen_archive_sd')))
                            }, {
                              default: withCtx(() => [...(_cache[217] || (_cache[217] = [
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
                  [_directive_loading, subState['lc_canteen_archive_sd']?.loading]
                ]),
                ((subState['lc_canteen_archive_sd']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_canteen_archive_sd'].total,
                      "current-page": subState['lc_canteen_archive_sd'].page,
                      "onUpdate:currentPage": _cache[30] || (_cache[30] = $event => ((subState['lc_canteen_archive_sd'].page) = $event)),
                      "page-size": subState['lc_canteen_archive_sd'].pageSize,
                      onCurrentChange: _cache[31] || (_cache[31] = () => loadSubList('lc_canteen_archive_sd'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_canteen_archive_sd']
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
                        modelValue: subState['lc_outsource_unit_sd'].query['unit_name'],
                        "onUpdate:modelValue": _cache[32] || (_cache[32] = $event => ((subState['lc_outsource_unit_sd'].query['unit_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入单位名称",
                        onKeyup: _cache[33] || (_cache[33] = withKeys($event => (runSubQuery('lc_outsource_unit_sd')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_53, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_outsource_unit_sd'].query['plate_no'],
                        "onUpdate:modelValue": _cache[34] || (_cache[34] = $event => ((subState['lc_outsource_unit_sd'].query['plate_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入车牌号",
                        onKeyup: _cache[35] || (_cache[35] = withKeys($event => (runSubQuery('lc_outsource_unit_sd')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_54, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_outsource_unit_sd'].query['unit_status'],
                        "onUpdate:modelValue": _cache[36] || (_cache[36] = $event => ((subState['lc_outsource_unit_sd'].query['unit_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择单位状态",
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
                  createElementVNode("div", _hoisted_55, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[37] || (_cache[37] = $event => (runSubQuery('lc_outsource_unit_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[218] || (_cache[218] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[38] || (_cache[38] = $event => (resetSubQuery('lc_outsource_unit_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[219] || (_cache[219] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[39] || (_cache[39] = $event => (openAdvancedQuery('lc_outsource_unit_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[220] || (_cache[220] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_outsource_unit_sd']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[40] || (_cache[40] = $event => (openEditor('sub', null, 'lc_outsource_unit_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[221] || (_cache[221] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outsource_unit_sd']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_outsource_unit_sd'),
                          onClick: _cache[41] || (_cache[41] = $event => (editSelected('lc_outsource_unit_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[222] || (_cache[222] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outsource_unit_sd']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_outsource_unit_sd'),
                          onClick: _cache[42] || (_cache[42] = $event => (removeSelected('lc_outsource_unit_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[223] || (_cache[223] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outsource_unit_sd']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_outsource_unit_sd'),
                          onClick: _cache[43] || (_cache[43] = $event => (viewSelected('lc_outsource_unit_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[224] || (_cache[224] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outsource_unit_sd']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[44] || (_cache[44] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[225] || (_cache[225] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outsource_unit_sd']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[45] || (_cache[45] = $event => (exportSubList('lc_outsource_unit_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[226] || (_cache[226] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_outsource_unit_sd']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[46] || (_cache[46] = rows => onSubSelectionChange('lc_outsource_unit_sd', rows))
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
                      label: "单位名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_outsource_unit_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_outsource_unit_sd', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_outsource_unit_sd", "unit_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_56, toDisplayString(cellText("lc_outsource_unit_sd", "unit_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "许可证号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outsource_unit_sd", "license_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "许可证有效期至",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outsource_unit_sd", "license_expire", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "车牌号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outsource_unit_sd", "plate_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "每餐份数",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outsource_unit_sd", "meal_count", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "评价得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outsource_unit_sd", "eval_score", "number", row)), 1)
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
                        (modelPerms['lc_outsource_unit_sd']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_outsource_unit_sd', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[227] || (_cache[227] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_outsource_unit_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_outsource_unit_sd', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[228] || (_cache[228] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_outsource_unit_sd']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_outsource_unit_sd', row.id, () => loadSubList('lc_outsource_unit_sd')))
                            }, {
                              default: withCtx(() => [...(_cache[229] || (_cache[229] = [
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
                  [_directive_loading, subState['lc_outsource_unit_sd']?.loading]
                ]),
                ((subState['lc_outsource_unit_sd']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_outsource_unit_sd'].total,
                      "current-page": subState['lc_outsource_unit_sd'].page,
                      "onUpdate:currentPage": _cache[47] || (_cache[47] = $event => ((subState['lc_outsource_unit_sd'].page) = $event)),
                      "page-size": subState['lc_outsource_unit_sd'].pageSize,
                      onCurrentChange: _cache[48] || (_cache[48] = () => loadSubList('lc_outsource_unit_sd'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_outsource_unit_sd']
        ]),
        withDirectives(createElementVNode("div", _hoisted_57, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_58, [
                  createElementVNode("div", _hoisted_59, [
                    createElementVNode("div", _hoisted_60, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_school_shop_sd'].query['shop_name'],
                        "onUpdate:modelValue": _cache[49] || (_cache[49] = $event => ((subState['lc_school_shop_sd'].query['shop_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入经营单位",
                        onKeyup: _cache[50] || (_cache[50] = withKeys($event => (runSubQuery('lc_school_shop_sd')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_61, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_school_shop_sd'].query['shop_type'],
                        "onUpdate:modelValue": _cache[51] || (_cache[51] = $event => ((subState['lc_school_shop_sd'].query['shop_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择经营类型",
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
                    createElementVNode("div", _hoisted_62, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_school_shop_sd'].query['ban_check'],
                        "onUpdate:modelValue": _cache[52] || (_cache[52] = $event => ((subState['lc_school_shop_sd'].query['ban_check']) = $event)),
                        clearable: "",
                        placeholder: "请选择禁售比对结果",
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
                    createElementVNode("div", _hoisted_63, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_school_shop_sd'].query['last_check_result'],
                        "onUpdate:modelValue": _cache[53] || (_cache[53] = $event => ((subState['lc_school_shop_sd'].query['last_check_result']) = $event)),
                        clearable: "",
                        placeholder: "请选择最近检查结论",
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
                  createElementVNode("div", _hoisted_64, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[54] || (_cache[54] = $event => (runSubQuery('lc_school_shop_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[230] || (_cache[230] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[55] || (_cache[55] = $event => (resetSubQuery('lc_school_shop_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[231] || (_cache[231] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[56] || (_cache[56] = $event => (openAdvancedQuery('lc_school_shop_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[232] || (_cache[232] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_school_shop_sd']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[57] || (_cache[57] = $event => (openEditor('sub', null, 'lc_school_shop_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[233] || (_cache[233] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_school_shop_sd']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_school_shop_sd'),
                          onClick: _cache[58] || (_cache[58] = $event => (editSelected('lc_school_shop_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[234] || (_cache[234] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_school_shop_sd']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_school_shop_sd'),
                          onClick: _cache[59] || (_cache[59] = $event => (removeSelected('lc_school_shop_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[235] || (_cache[235] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_school_shop_sd']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_school_shop_sd'),
                          onClick: _cache[60] || (_cache[60] = $event => (viewSelected('lc_school_shop_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[236] || (_cache[236] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_school_shop_sd']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[61] || (_cache[61] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[237] || (_cache[237] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_school_shop_sd']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[62] || (_cache[62] = $event => (exportSubList('lc_school_shop_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[238] || (_cache[238] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_school_shop_sd']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[63] || (_cache[63] = rows => onSubSelectionChange('lc_school_shop_sd', rows))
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
                      label: "经营单位",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_school_shop_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_school_shop_sd', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_school_shop_sd", "shop_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_65, toDisplayString(cellText("lc_school_shop_sd", "shop_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "经营类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_school_shop_sd", "shop_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "许可证号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_school_shop_sd", "license_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "经营面积",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_school_shop_sd", "shop_area", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "从业人员数",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_school_shop_sd", "staff_count", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "负责人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_school_shop_sd", "manager", "input", row)), 1)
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
                        (modelPerms['lc_school_shop_sd']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_school_shop_sd', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[239] || (_cache[239] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_school_shop_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_school_shop_sd', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[240] || (_cache[240] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_school_shop_sd']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_school_shop_sd', row.id, () => loadSubList('lc_school_shop_sd')))
                            }, {
                              default: withCtx(() => [...(_cache[241] || (_cache[241] = [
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
                  [_directive_loading, subState['lc_school_shop_sd']?.loading]
                ]),
                ((subState['lc_school_shop_sd']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_school_shop_sd'].total,
                      "current-page": subState['lc_school_shop_sd'].page,
                      "onUpdate:currentPage": _cache[64] || (_cache[64] = $event => ((subState['lc_school_shop_sd'].page) = $event)),
                      "page-size": subState['lc_school_shop_sd'].pageSize,
                      onCurrentChange: _cache[65] || (_cache[65] = () => loadSubList('lc_school_shop_sd'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_school_shop_sd']
        ]),
        withDirectives(createElementVNode("div", _hoisted_66, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_67, [
                  createElementVNode("div", _hoisted_68, [
                    createElementVNode("div", _hoisted_69, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_fs_org_staff_sd'].query['school_name'],
                        "onUpdate:modelValue": _cache[66] || (_cache[66] = $event => ((subState['lc_fs_org_staff_sd'].query['school_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学校名称",
                        onKeyup: _cache[67] || (_cache[67] = withKeys($event => (runSubQuery('lc_fs_org_staff_sd')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_70, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_fs_org_staff_sd'].query['post_type'],
                        "onUpdate:modelValue": _cache[68] || (_cache[68] = $event => ((subState['lc_fs_org_staff_sd'].query['post_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择岗位类型",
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
                    createElementVNode("div", _hoisted_71, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_fs_org_staff_sd'].query['staff_name'],
                        "onUpdate:modelValue": _cache[69] || (_cache[69] = $event => ((subState['lc_fs_org_staff_sd'].query['staff_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入姓名",
                        onKeyup: _cache[70] || (_cache[70] = withKeys($event => (runSubQuery('lc_fs_org_staff_sd')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_72, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_fs_org_staff_sd'].query['duty_status'],
                        "onUpdate:modelValue": _cache[71] || (_cache[71] = $event => ((subState['lc_fs_org_staff_sd'].query['duty_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择在岗状态",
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
                  createElementVNode("div", _hoisted_73, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[72] || (_cache[72] = $event => (runSubQuery('lc_fs_org_staff_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[242] || (_cache[242] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[73] || (_cache[73] = $event => (resetSubQuery('lc_fs_org_staff_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[243] || (_cache[243] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[74] || (_cache[74] = $event => (openAdvancedQuery('lc_fs_org_staff_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[244] || (_cache[244] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_fs_org_staff_sd']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[75] || (_cache[75] = $event => (openEditor('sub', null, 'lc_fs_org_staff_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[245] || (_cache[245] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_org_staff_sd']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_fs_org_staff_sd'),
                          onClick: _cache[76] || (_cache[76] = $event => (editSelected('lc_fs_org_staff_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[246] || (_cache[246] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_org_staff_sd']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_fs_org_staff_sd'),
                          onClick: _cache[77] || (_cache[77] = $event => (removeSelected('lc_fs_org_staff_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[247] || (_cache[247] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_org_staff_sd']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_fs_org_staff_sd'),
                          onClick: _cache[78] || (_cache[78] = $event => (viewSelected('lc_fs_org_staff_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[248] || (_cache[248] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_org_staff_sd']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[79] || (_cache[79] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[249] || (_cache[249] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_org_staff_sd']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[80] || (_cache[80] = $event => (exportSubList('lc_fs_org_staff_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[250] || (_cache[250] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_fs_org_staff_sd']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[81] || (_cache[81] = rows => onSubSelectionChange('lc_fs_org_staff_sd', rows))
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
                      label: "学校名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_fs_org_staff_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_fs_org_staff_sd', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_fs_org_staff_sd", "school_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_74, toDisplayString(cellText("lc_fs_org_staff_sd", "school_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "机构名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fs_org_staff_sd", "org_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "岗位类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fs_org_staff_sd", "post_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fs_org_staff_sd", "staff_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "任命日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fs_org_staff_sd", "appoint_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "联系电话",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fs_org_staff_sd", "phone", "input", row)), 1)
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
                        (modelPerms['lc_fs_org_staff_sd']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_fs_org_staff_sd', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[251] || (_cache[251] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fs_org_staff_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_fs_org_staff_sd', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[252] || (_cache[252] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fs_org_staff_sd']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_fs_org_staff_sd', row.id, () => loadSubList('lc_fs_org_staff_sd')))
                            }, {
                              default: withCtx(() => [...(_cache[253] || (_cache[253] = [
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
                  [_directive_loading, subState['lc_fs_org_staff_sd']?.loading]
                ]),
                ((subState['lc_fs_org_staff_sd']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_fs_org_staff_sd'].total,
                      "current-page": subState['lc_fs_org_staff_sd'].page,
                      "onUpdate:currentPage": _cache[82] || (_cache[82] = $event => ((subState['lc_fs_org_staff_sd'].page) = $event)),
                      "page-size": subState['lc_fs_org_staff_sd'].pageSize,
                      onCurrentChange: _cache[83] || (_cache[83] = () => loadSubList('lc_fs_org_staff_sd'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_fs_org_staff_sd']
        ]),
        withDirectives(createElementVNode("div", _hoisted_75, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_76, [
                  createElementVNode("div", _hoisted_77, [
                    createElementVNode("div", _hoisted_78, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_canteen_license_sd'].query['license_type'],
                        "onUpdate:modelValue": _cache[84] || (_cache[84] = $event => ((subState['lc_canteen_license_sd'].query['license_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择证照类型",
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
                    createElementVNode("div", _hoisted_79, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_canteen_license_sd'].query['license_name'],
                        "onUpdate:modelValue": _cache[85] || (_cache[85] = $event => ((subState['lc_canteen_license_sd'].query['license_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入证照名称",
                        onKeyup: _cache[86] || (_cache[86] = withKeys($event => (runSubQuery('lc_canteen_license_sd')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_80, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_canteen_license_sd'].query['license_no'],
                        "onUpdate:modelValue": _cache[87] || (_cache[87] = $event => ((subState['lc_canteen_license_sd'].query['license_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入证号",
                        onKeyup: _cache[88] || (_cache[88] = withKeys($event => (runSubQuery('lc_canteen_license_sd')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_81, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_canteen_license_sd'].query['canteen_name'],
                        "onUpdate:modelValue": _cache[89] || (_cache[89] = $event => ((subState['lc_canteen_license_sd'].query['canteen_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入所属食堂",
                        onKeyup: _cache[90] || (_cache[90] = withKeys($event => (runSubQuery('lc_canteen_license_sd')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_82, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[91] || (_cache[91] = $event => (runSubQuery('lc_canteen_license_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[254] || (_cache[254] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[92] || (_cache[92] = $event => (resetSubQuery('lc_canteen_license_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[255] || (_cache[255] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[93] || (_cache[93] = $event => (openAdvancedQuery('lc_canteen_license_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[256] || (_cache[256] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_canteen_license_sd']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[94] || (_cache[94] = $event => (openEditor('sub', null, 'lc_canteen_license_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[257] || (_cache[257] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_canteen_license_sd']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_canteen_license_sd'),
                          onClick: _cache[95] || (_cache[95] = $event => (editSelected('lc_canteen_license_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[258] || (_cache[258] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_canteen_license_sd']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_canteen_license_sd'),
                          onClick: _cache[96] || (_cache[96] = $event => (removeSelected('lc_canteen_license_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[259] || (_cache[259] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_canteen_license_sd']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_canteen_license_sd'),
                          onClick: _cache[97] || (_cache[97] = $event => (viewSelected('lc_canteen_license_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[260] || (_cache[260] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_canteen_license_sd']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[98] || (_cache[98] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[261] || (_cache[261] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_canteen_license_sd']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[99] || (_cache[99] = $event => (exportSubList('lc_canteen_license_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[262] || (_cache[262] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_canteen_license_sd']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[100] || (_cache[100] = rows => onSubSelectionChange('lc_canteen_license_sd', rows))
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
                      label: "证照类型",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_canteen_license_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_canteen_license_sd', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_canteen_license_sd", "license_type", "select", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_83, toDisplayString(cellText("lc_canteen_license_sd", "license_type", "select", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "证照名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_license_sd", "license_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "证号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_license_sd", "license_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "所属食堂",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_license_sd", "canteen_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "发证机关",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_license_sd", "issue_org", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "有效期至",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_license_sd", "expire_date", "date", row)), 1)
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
                        (modelPerms['lc_canteen_license_sd']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_canteen_license_sd', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[263] || (_cache[263] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_canteen_license_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_canteen_license_sd', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[264] || (_cache[264] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_canteen_license_sd']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_canteen_license_sd', row.id, () => loadSubList('lc_canteen_license_sd')))
                            }, {
                              default: withCtx(() => [...(_cache[265] || (_cache[265] = [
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
                  [_directive_loading, subState['lc_canteen_license_sd']?.loading]
                ]),
                ((subState['lc_canteen_license_sd']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_canteen_license_sd'].total,
                      "current-page": subState['lc_canteen_license_sd'].page,
                      "onUpdate:currentPage": _cache[101] || (_cache[101] = $event => ((subState['lc_canteen_license_sd'].page) = $event)),
                      "page-size": subState['lc_canteen_license_sd'].pageSize,
                      onCurrentChange: _cache[102] || (_cache[102] = () => loadSubList('lc_canteen_license_sd'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_canteen_license_sd']
        ]),
        withDirectives(createElementVNode("div", _hoisted_84, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_85, [
                  createElementVNode("div", _hoisted_86, [
                    createElementVNode("div", _hoisted_87, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_fs_regulation_sd'].query['reg_name'],
                        "onUpdate:modelValue": _cache[103] || (_cache[103] = $event => ((subState['lc_fs_regulation_sd'].query['reg_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入制度名称",
                        onKeyup: _cache[104] || (_cache[104] = withKeys($event => (runSubQuery('lc_fs_regulation_sd')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_88, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_fs_regulation_sd'].query['reg_type'],
                        "onUpdate:modelValue": _cache[105] || (_cache[105] = $event => ((subState['lc_fs_regulation_sd'].query['reg_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择制度类别",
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
                    createElementVNode("div", _hoisted_89, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_fs_regulation_sd'].query['publish_status'],
                        "onUpdate:modelValue": _cache[106] || (_cache[106] = $event => ((subState['lc_fs_regulation_sd'].query['publish_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择发布状态",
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
                    createElementVNode("div", _hoisted_90, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_fs_regulation_sd'].query['publish_date'],
                        "onUpdate:modelValue": _cache[107] || (_cache[107] = $event => ((subState['lc_fs_regulation_sd'].query['publish_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择发布日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_91, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[108] || (_cache[108] = $event => (runSubQuery('lc_fs_regulation_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[266] || (_cache[266] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[109] || (_cache[109] = $event => (resetSubQuery('lc_fs_regulation_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[267] || (_cache[267] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[110] || (_cache[110] = $event => (openAdvancedQuery('lc_fs_regulation_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[268] || (_cache[268] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_fs_regulation_sd']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[111] || (_cache[111] = $event => (openEditor('sub', null, 'lc_fs_regulation_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[269] || (_cache[269] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_regulation_sd']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_fs_regulation_sd'),
                          onClick: _cache[112] || (_cache[112] = $event => (editSelected('lc_fs_regulation_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[270] || (_cache[270] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_regulation_sd']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_fs_regulation_sd'),
                          onClick: _cache[113] || (_cache[113] = $event => (removeSelected('lc_fs_regulation_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[271] || (_cache[271] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_regulation_sd']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_fs_regulation_sd'),
                          onClick: _cache[114] || (_cache[114] = $event => (viewSelected('lc_fs_regulation_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[272] || (_cache[272] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_regulation_sd']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[115] || (_cache[115] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[273] || (_cache[273] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_regulation_sd']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[116] || (_cache[116] = $event => (exportSubList('lc_fs_regulation_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[274] || (_cache[274] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_fs_regulation_sd']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[117] || (_cache[117] = rows => onSubSelectionChange('lc_fs_regulation_sd', rows))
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
                      label: "制度名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_fs_regulation_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_fs_regulation_sd', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_fs_regulation_sd", "reg_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_92, toDisplayString(cellText("lc_fs_regulation_sd", "reg_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "制度类别",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fs_regulation_sd", "reg_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "版本号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fs_regulation_sd", "version_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "发布状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fs_regulation_sd", "publish_status", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "发布日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fs_regulation_sd", "publish_date", "date", row)), 1)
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
                        (modelPerms['lc_fs_regulation_sd']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_fs_regulation_sd', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[275] || (_cache[275] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fs_regulation_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_fs_regulation_sd', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[276] || (_cache[276] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fs_regulation_sd']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_fs_regulation_sd', row.id, () => loadSubList('lc_fs_regulation_sd')))
                            }, {
                              default: withCtx(() => [...(_cache[277] || (_cache[277] = [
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
                  [_directive_loading, subState['lc_fs_regulation_sd']?.loading]
                ]),
                ((subState['lc_fs_regulation_sd']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_fs_regulation_sd'].total,
                      "current-page": subState['lc_fs_regulation_sd'].page,
                      "onUpdate:currentPage": _cache[118] || (_cache[118] = $event => ((subState['lc_fs_regulation_sd'].page) = $event)),
                      "page-size": subState['lc_fs_regulation_sd'].pageSize,
                      onCurrentChange: _cache[119] || (_cache[119] = () => loadSubList('lc_fs_regulation_sd'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_fs_regulation_sd']
        ]),
        withDirectives(createElementVNode("div", _hoisted_93, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_94, [
                  createElementVNode("div", _hoisted_95, [
                    createElementVNode("div", _hoisted_96, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_fs_ledger_tpl_sd'].query['tpl_name'],
                        "onUpdate:modelValue": _cache[120] || (_cache[120] = $event => ((subState['lc_fs_ledger_tpl_sd'].query['tpl_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入台账名称",
                        onKeyup: _cache[121] || (_cache[121] = withKeys($event => (runSubQuery('lc_fs_ledger_tpl_sd')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_97, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_fs_ledger_tpl_sd'].query['tpl_type'],
                        "onUpdate:modelValue": _cache[122] || (_cache[122] = $event => ((subState['lc_fs_ledger_tpl_sd'].query['tpl_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择台账类别",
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
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_fs_ledger_tpl_sd'].query['period'],
                        "onUpdate:modelValue": _cache[123] || (_cache[123] = $event => ((subState['lc_fs_ledger_tpl_sd'].query['period']) = $event)),
                        clearable: "",
                        placeholder: "请选择生成周期",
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
                    createElementVNode("div", _hoisted_99, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_fs_ledger_tpl_sd'].query['tpl_status'],
                        "onUpdate:modelValue": _cache[124] || (_cache[124] = $event => ((subState['lc_fs_ledger_tpl_sd'].query['tpl_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择模板状态",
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
                  createElementVNode("div", _hoisted_100, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[125] || (_cache[125] = $event => (runSubQuery('lc_fs_ledger_tpl_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[278] || (_cache[278] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[126] || (_cache[126] = $event => (resetSubQuery('lc_fs_ledger_tpl_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[279] || (_cache[279] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[127] || (_cache[127] = $event => (openAdvancedQuery('lc_fs_ledger_tpl_sd')))
                    }, {
                      default: withCtx(() => [...(_cache[280] || (_cache[280] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_fs_ledger_tpl_sd']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[128] || (_cache[128] = $event => (openEditor('sub', null, 'lc_fs_ledger_tpl_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[281] || (_cache[281] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_ledger_tpl_sd']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_fs_ledger_tpl_sd'),
                          onClick: _cache[129] || (_cache[129] = $event => (editSelected('lc_fs_ledger_tpl_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[282] || (_cache[282] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_ledger_tpl_sd']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_fs_ledger_tpl_sd'),
                          onClick: _cache[130] || (_cache[130] = $event => (removeSelected('lc_fs_ledger_tpl_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[283] || (_cache[283] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_ledger_tpl_sd']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_fs_ledger_tpl_sd'),
                          onClick: _cache[131] || (_cache[131] = $event => (viewSelected('lc_fs_ledger_tpl_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[284] || (_cache[284] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_ledger_tpl_sd']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[132] || (_cache[132] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[285] || (_cache[285] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_fs_ledger_tpl_sd']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[133] || (_cache[133] = $event => (exportSubList('lc_fs_ledger_tpl_sd')))
                        }, {
                          default: withCtx(() => [...(_cache[286] || (_cache[286] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_fs_ledger_tpl_sd']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[134] || (_cache[134] = rows => onSubSelectionChange('lc_fs_ledger_tpl_sd', rows))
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
                      label: "台账名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_fs_ledger_tpl_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_fs_ledger_tpl_sd', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_fs_ledger_tpl_sd", "tpl_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_101, toDisplayString(cellText("lc_fs_ledger_tpl_sd", "tpl_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "台账类别",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fs_ledger_tpl_sd", "tpl_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "生成周期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fs_ledger_tpl_sd", "period", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "归档方式",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fs_ledger_tpl_sd", "archive_mode", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "模板状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_fs_ledger_tpl_sd", "tpl_status", "select", row)), 1)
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
                        (modelPerms['lc_fs_ledger_tpl_sd']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_fs_ledger_tpl_sd', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[287] || (_cache[287] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fs_ledger_tpl_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_fs_ledger_tpl_sd', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[288] || (_cache[288] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_fs_ledger_tpl_sd']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_fs_ledger_tpl_sd', row.id, () => loadSubList('lc_fs_ledger_tpl_sd')))
                            }, {
                              default: withCtx(() => [...(_cache[289] || (_cache[289] = [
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
                  [_directive_loading, subState['lc_fs_ledger_tpl_sd']?.loading]
                ]),
                ((subState['lc_fs_ledger_tpl_sd']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_fs_ledger_tpl_sd'].total,
                      "current-page": subState['lc_fs_ledger_tpl_sd'].page,
                      "onUpdate:currentPage": _cache[135] || (_cache[135] = $event => ((subState['lc_fs_ledger_tpl_sd'].page) = $event)),
                      "page-size": subState['lc_fs_ledger_tpl_sd'].pageSize,
                      onCurrentChange: _cache[136] || (_cache[136] = () => loadSubList('lc_fs_ledger_tpl_sd'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_fs_ledger_tpl_sd']
        ]),
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true),
        withDirectives(createElementVNode("div", _hoisted_102, [
          createElementVNode("div", _hoisted_103, [
            _cache[291] || (_cache[291] = createElementVNode("span", null, "食堂证照", -1)),
            (selectedLeftId.value && modelPerms['lc_canteen_license_sd']?.canAdd === 1)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  type: "primary",
                  size: "small",
                  onClick: _cache[137] || (_cache[137] = $event => (openEditor('right', null)))
                }, {
                  default: withCtx(() => [...(_cache[290] || (_cache[290] = [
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
                      label: "证照类型",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_canteen_license_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_canteen_license_sd', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_canteen_license_sd", "license_type", "select", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_104, toDisplayString(cellText("lc_canteen_license_sd", "license_type", "select", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "证照名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_license_sd", "license_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "证号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_license_sd", "license_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "所属食堂",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_license_sd", "canteen_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "发证机关",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_license_sd", "issue_org", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "有效期至",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_canteen_license_sd", "expire_date", "date", row)), 1)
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
                        (modelPerms['lc_canteen_license_sd']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[292] || (_cache[292] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_canteen_license_sd']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[293] || (_cache[293] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_canteen_license_sd']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_canteen_license_sd', row.id, loadRightList))
                            }, {
                              default: withCtx(() => [...(_cache[294] || (_cache[294] = [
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
                      "onUpdate:currentPage": _cache[138] || (_cache[138] = $event => ((rightPage).value = $event)),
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
      "onUpdate:modelValue": _cache[185] || (_cache[185] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_canteen_archive_sd')
          ? (openBlock(), createElementBlock("div", _hoisted_105, [
              createElementVNode("div", _hoisted_106, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_canteen_archive_sd'].query['canteen_name'],
                  "onUpdate:modelValue": _cache[139] || (_cache[139] = $event => ((subState['lc_canteen_archive_sd'].query['canteen_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入食堂名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_107, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_canteen_archive_sd'].query['school_name'],
                  "onUpdate:modelValue": _cache[140] || (_cache[140] = $event => ((subState['lc_canteen_archive_sd'].query['school_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学校名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_108, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_canteen_archive_sd'].query['canteen_type'],
                  "onUpdate:modelValue": _cache[141] || (_cache[141] = $event => ((subState['lc_canteen_archive_sd'].query['canteen_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择食堂类型",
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
              createElementVNode("div", _hoisted_109, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_canteen_archive_sd'].query['meal_times'],
                  "onUpdate:modelValue": _cache[142] || (_cache[142] = $event => ((subState['lc_canteen_archive_sd'].query['meal_times']) = $event)),
                  clearable: "",
                  placeholder: "请选择供餐餐次",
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
                createVNode(_component_el_input, {
                  modelValue: subState['lc_canteen_archive_sd'].query['duty_person'],
                  "onUpdate:modelValue": _cache[143] || (_cache[143] = $event => ((subState['lc_canteen_archive_sd'].query['duty_person']) = $event)),
                  clearable: "",
                  placeholder: "请输入食品安全责任人"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_111, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_canteen_archive_sd'].query['archive_status'],
                  "onUpdate:modelValue": _cache[144] || (_cache[144] = $event => ((subState['lc_canteen_archive_sd'].query['archive_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择档案状态",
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
              createElementVNode("div", _hoisted_112, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[145] || (_cache[145] = $event => {runSubQuery('lc_canteen_archive_sd'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[295] || (_cache[295] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[146] || (_cache[146] = $event => (resetSubQuery('lc_canteen_archive_sd')))
                }, {
                  default: withCtx(() => [...(_cache[296] || (_cache[296] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_outsource_unit_sd')
          ? (openBlock(), createElementBlock("div", _hoisted_113, [
              createElementVNode("div", _hoisted_114, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_outsource_unit_sd'].query['unit_name'],
                  "onUpdate:modelValue": _cache[147] || (_cache[147] = $event => ((subState['lc_outsource_unit_sd'].query['unit_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入单位名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_115, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_outsource_unit_sd'].query['plate_no'],
                  "onUpdate:modelValue": _cache[148] || (_cache[148] = $event => ((subState['lc_outsource_unit_sd'].query['plate_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入车牌号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_116, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_outsource_unit_sd'].query['unit_status'],
                  "onUpdate:modelValue": _cache[149] || (_cache[149] = $event => ((subState['lc_outsource_unit_sd'].query['unit_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择单位状态",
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
              createElementVNode("div", _hoisted_117, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[150] || (_cache[150] = $event => {runSubQuery('lc_outsource_unit_sd'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[297] || (_cache[297] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[151] || (_cache[151] = $event => (resetSubQuery('lc_outsource_unit_sd')))
                }, {
                  default: withCtx(() => [...(_cache[298] || (_cache[298] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_school_shop_sd')
          ? (openBlock(), createElementBlock("div", _hoisted_118, [
              createElementVNode("div", _hoisted_119, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_school_shop_sd'].query['shop_name'],
                  "onUpdate:modelValue": _cache[152] || (_cache[152] = $event => ((subState['lc_school_shop_sd'].query['shop_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入经营单位"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_120, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_school_shop_sd'].query['shop_type'],
                  "onUpdate:modelValue": _cache[153] || (_cache[153] = $event => ((subState['lc_school_shop_sd'].query['shop_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择经营类型",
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
              createElementVNode("div", _hoisted_121, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_school_shop_sd'].query['ban_check'],
                  "onUpdate:modelValue": _cache[154] || (_cache[154] = $event => ((subState['lc_school_shop_sd'].query['ban_check']) = $event)),
                  clearable: "",
                  placeholder: "请选择禁售比对结果",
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
                createVNode(_component_el_select, {
                  modelValue: subState['lc_school_shop_sd'].query['last_check_result'],
                  "onUpdate:modelValue": _cache[155] || (_cache[155] = $event => ((subState['lc_school_shop_sd'].query['last_check_result']) = $event)),
                  clearable: "",
                  placeholder: "请选择最近检查结论",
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
              createElementVNode("div", _hoisted_123, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_school_shop_sd'].query['shop_status'],
                  "onUpdate:modelValue": _cache[156] || (_cache[156] = $event => ((subState['lc_school_shop_sd'].query['shop_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择经营状态",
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
              createElementVNode("div", _hoisted_124, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[157] || (_cache[157] = $event => {runSubQuery('lc_school_shop_sd'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[299] || (_cache[299] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[158] || (_cache[158] = $event => (resetSubQuery('lc_school_shop_sd')))
                }, {
                  default: withCtx(() => [...(_cache[300] || (_cache[300] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_fs_org_staff_sd')
          ? (openBlock(), createElementBlock("div", _hoisted_125, [
              createElementVNode("div", _hoisted_126, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_fs_org_staff_sd'].query['school_name'],
                  "onUpdate:modelValue": _cache[159] || (_cache[159] = $event => ((subState['lc_fs_org_staff_sd'].query['school_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学校名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_127, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_fs_org_staff_sd'].query['post_type'],
                  "onUpdate:modelValue": _cache[160] || (_cache[160] = $event => ((subState['lc_fs_org_staff_sd'].query['post_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择岗位类型",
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
              createElementVNode("div", _hoisted_128, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_fs_org_staff_sd'].query['staff_name'],
                  "onUpdate:modelValue": _cache[161] || (_cache[161] = $event => ((subState['lc_fs_org_staff_sd'].query['staff_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_129, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_fs_org_staff_sd'].query['duty_status'],
                  "onUpdate:modelValue": _cache[162] || (_cache[162] = $event => ((subState['lc_fs_org_staff_sd'].query['duty_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择在岗状态",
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
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[163] || (_cache[163] = $event => {runSubQuery('lc_fs_org_staff_sd'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[301] || (_cache[301] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[164] || (_cache[164] = $event => (resetSubQuery('lc_fs_org_staff_sd')))
                }, {
                  default: withCtx(() => [...(_cache[302] || (_cache[302] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_canteen_license_sd')
          ? (openBlock(), createElementBlock("div", _hoisted_131, [
              createElementVNode("div", _hoisted_132, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_canteen_license_sd'].query['license_type'],
                  "onUpdate:modelValue": _cache[165] || (_cache[165] = $event => ((subState['lc_canteen_license_sd'].query['license_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择证照类型",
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
              createElementVNode("div", _hoisted_133, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_canteen_license_sd'].query['license_name'],
                  "onUpdate:modelValue": _cache[166] || (_cache[166] = $event => ((subState['lc_canteen_license_sd'].query['license_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入证照名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_134, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_canteen_license_sd'].query['license_no'],
                  "onUpdate:modelValue": _cache[167] || (_cache[167] = $event => ((subState['lc_canteen_license_sd'].query['license_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入证号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_135, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_canteen_license_sd'].query['canteen_name'],
                  "onUpdate:modelValue": _cache[168] || (_cache[168] = $event => ((subState['lc_canteen_license_sd'].query['canteen_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入所属食堂"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_136, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_canteen_license_sd'].query['expire_date'],
                  "onUpdate:modelValue": _cache[169] || (_cache[169] = $event => ((subState['lc_canteen_license_sd'].query['expire_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择有效期至",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_137, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_canteen_license_sd'].query['license_status'],
                  "onUpdate:modelValue": _cache[170] || (_cache[170] = $event => ((subState['lc_canteen_license_sd'].query['license_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择证照状态",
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
              createElementVNode("div", _hoisted_138, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[171] || (_cache[171] = $event => {runSubQuery('lc_canteen_license_sd'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[303] || (_cache[303] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[172] || (_cache[172] = $event => (resetSubQuery('lc_canteen_license_sd')))
                }, {
                  default: withCtx(() => [...(_cache[304] || (_cache[304] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_fs_regulation_sd')
          ? (openBlock(), createElementBlock("div", _hoisted_139, [
              createElementVNode("div", _hoisted_140, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_fs_regulation_sd'].query['reg_name'],
                  "onUpdate:modelValue": _cache[173] || (_cache[173] = $event => ((subState['lc_fs_regulation_sd'].query['reg_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入制度名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_141, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_fs_regulation_sd'].query['reg_type'],
                  "onUpdate:modelValue": _cache[174] || (_cache[174] = $event => ((subState['lc_fs_regulation_sd'].query['reg_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择制度类别",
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
                createVNode(_component_el_select, {
                  modelValue: subState['lc_fs_regulation_sd'].query['publish_status'],
                  "onUpdate:modelValue": _cache[175] || (_cache[175] = $event => ((subState['lc_fs_regulation_sd'].query['publish_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择发布状态",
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
              createElementVNode("div", _hoisted_143, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_fs_regulation_sd'].query['publish_date'],
                  "onUpdate:modelValue": _cache[176] || (_cache[176] = $event => ((subState['lc_fs_regulation_sd'].query['publish_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择发布日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_144, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[177] || (_cache[177] = $event => {runSubQuery('lc_fs_regulation_sd'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[305] || (_cache[305] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[178] || (_cache[178] = $event => (resetSubQuery('lc_fs_regulation_sd')))
                }, {
                  default: withCtx(() => [...(_cache[306] || (_cache[306] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_fs_ledger_tpl_sd')
          ? (openBlock(), createElementBlock("div", _hoisted_145, [
              createElementVNode("div", _hoisted_146, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_fs_ledger_tpl_sd'].query['tpl_name'],
                  "onUpdate:modelValue": _cache[179] || (_cache[179] = $event => ((subState['lc_fs_ledger_tpl_sd'].query['tpl_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入台账名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_147, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_fs_ledger_tpl_sd'].query['tpl_type'],
                  "onUpdate:modelValue": _cache[180] || (_cache[180] = $event => ((subState['lc_fs_ledger_tpl_sd'].query['tpl_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择台账类别",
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
              createElementVNode("div", _hoisted_148, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_fs_ledger_tpl_sd'].query['period'],
                  "onUpdate:modelValue": _cache[181] || (_cache[181] = $event => ((subState['lc_fs_ledger_tpl_sd'].query['period']) = $event)),
                  clearable: "",
                  placeholder: "请选择生成周期",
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
              createElementVNode("div", _hoisted_149, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_fs_ledger_tpl_sd'].query['tpl_status'],
                  "onUpdate:modelValue": _cache[182] || (_cache[182] = $event => ((subState['lc_fs_ledger_tpl_sd'].query['tpl_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择模板状态",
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
              createElementVNode("div", _hoisted_150, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[183] || (_cache[183] = $event => {runSubQuery('lc_fs_ledger_tpl_sd'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[307] || (_cache[307] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[184] || (_cache[184] = $event => (resetSubQuery('lc_fs_ledger_tpl_sd')))
                }, {
                  default: withCtx(() => [...(_cache[308] || (_cache[308] = [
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
      "onUpdate:modelValue": _cache[186] || (_cache[186] = $event => ((formOpen).value = $event)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d6120350"]]);

export { Page, Page as default };
