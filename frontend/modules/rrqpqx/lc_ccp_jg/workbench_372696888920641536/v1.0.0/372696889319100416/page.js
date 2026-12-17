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
const _hoisted_91 = { class: "wb-tab-content" };
const _hoisted_92 = { class: "wb-list-toolbar" };
const _hoisted_93 = { class: "wb-query-row" };
const _hoisted_94 = { class: "wb-query-item" };
const _hoisted_95 = { class: "wb-query-item" };
const _hoisted_96 = { class: "wb-query-item" };
const _hoisted_97 = { class: "wb-query-item" };
const _hoisted_98 = { class: "wb-btn-row" };
const _hoisted_99 = { key: 1 };
const _hoisted_100 = { class: "wb-tab-content wb-lr-right" };
const _hoisted_101 = { class: "wb-lr-right-head" };
const _hoisted_102 = { key: 1 };
const _hoisted_103 = {
  key: 0,
  class: "wb-advanced-body"
};
const _hoisted_104 = { class: "wb-advanced-item" };
const _hoisted_105 = { class: "wb-advanced-item" };
const _hoisted_106 = { class: "wb-advanced-item" };
const _hoisted_107 = { class: "wb-advanced-item" };
const _hoisted_108 = { class: "wb-advanced-item" };
const _hoisted_109 = { class: "wb-advanced-actions" };
const _hoisted_110 = {
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_111 = { class: "wb-advanced-item" };
const _hoisted_112 = { class: "wb-advanced-item" };
const _hoisted_113 = { class: "wb-advanced-item" };
const _hoisted_114 = { class: "wb-advanced-item" };
const _hoisted_115 = { class: "wb-advanced-item" };
const _hoisted_116 = { class: "wb-advanced-actions" };
const _hoisted_117 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_118 = { class: "wb-advanced-item" };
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
const _hoisted_130 = { class: "wb-advanced-item" };
const _hoisted_131 = { class: "wb-advanced-item" };
const _hoisted_132 = { class: "wb-advanced-actions" };
const _hoisted_133 = {
  key: 4,
  class: "wb-advanced-body"
};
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
const _hoisted_144 = { class: "wb-advanced-item" };
const _hoisted_145 = { class: "wb-advanced-actions" };
const _hoisted_146 = {
  key: 6,
  class: "wb-advanced-body"
};
const _hoisted_147 = { class: "wb-advanced-item" };
const _hoisted_148 = { class: "wb-advanced-item" };
const _hoisted_149 = { class: "wb-advanced-item" };
const _hoisted_150 = { class: "wb-advanced-item" };
const _hoisted_151 = { class: "wb-advanced-actions" };
const workbenchName = '加工管控工作台';
const mainTableName = 'lc_ccp_jg';
const mainModelId = '372696845706727424';
const leftTableName = "lc_meal_serve_jg";
const leftModuleName = "备餐分餐";
const leftListServiceCode = "";
const rightTableName = "lc_sample_jg";
const rightModuleName = "留样记录";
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
const lc_meal_serve_jg_meal_timeOptions = ref([]);
const lc_meal_serve_jg_serve_resultOptions = ref([]);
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
const activeNode = ref("lc_ccp_jg");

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
  const v = cellText("lc_ccp_jg", "check_date", "date-picker", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_ccp_jg" || k === "关键控制点打卡" || k === "372696845706727424") return { tableName: "lc_ccp_jg", moduleName: "关键控制点打卡", id: "372696845706727424", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_additive_jg" || k === "添加剂台账" || k === "372696846142935040") return { tableName: "lc_additive_jg", moduleName: "添加剂台账", id: "372696846142935040", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_sample_jg" || k === "留样记录" || k === "372696846566559744") return { tableName: "lc_sample_jg", moduleName: "留样记录", id: "372696846566559744", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_disinfect_jg" || k === "清洗消毒" || k === "372696847027933184") return { tableName: "lc_disinfect_jg", moduleName: "清洗消毒", id: "372696847027933184", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_waste_jg" || k === "餐厨废弃物" || k === "372696847879376896") return { tableName: "lc_waste_jg", moduleName: "餐厨废弃物", id: "372696847879376896", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_env_jg" || k === "环境卫生检查" || k === "372696848311390208") return { tableName: "lc_env_jg", moduleName: "环境卫生检查", id: "372696848311390208", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_equipment_jg" || k === "设施设备台账" || k === "372696848739209216") return { tableName: "lc_equipment_jg", moduleName: "设施设备台账", id: "372696848739209216", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_ccp_jg") return "cat_372696888920641537"
  if (k === "lc_ccp_jg") return "cat_372696888920641537"
  if (k === "关键控制点打卡") return "cat_372696888920641537"
  if (k === "关键控制点打卡") return "cat_372696888920641537"
  if (k === "lc_additive_jg") return "cat_372696888924835840"
  if (k === "lc_additive_jg") return "cat_372696888924835840"
  if (k === "添加剂台账") return "cat_372696888924835840"
  if (k === "添加剂台账") return "cat_372696888924835840"
  if (k === "lc_sample_jg") return "cat_372696888924835840"
  if (k === "lc_sample_jg") return "cat_372696888924835840"
  if (k === "留样记录") return "cat_372696888924835840"
  if (k === "留样记录") return "cat_372696888924835840"
  if (k === "lc_disinfect_jg") return "cat_372696888924835840"
  if (k === "lc_disinfect_jg") return "cat_372696888924835840"
  if (k === "清洗消毒") return "cat_372696888924835840"
  if (k === "清洗消毒") return "cat_372696888924835840"
  if (k === "lc_waste_jg") return "cat_372696888924835841"
  if (k === "lc_waste_jg") return "cat_372696888924835841"
  if (k === "餐厨废弃物") return "cat_372696888924835841"
  if (k === "餐厨废弃物") return "cat_372696888924835841"
  if (k === "lc_env_jg") return "cat_372696888924835841"
  if (k === "lc_env_jg") return "cat_372696888924835841"
  if (k === "环境卫生检查") return "cat_372696888924835841"
  if (k === "环境卫生检查") return "cat_372696888924835841"
  if (k === "lc_equipment_jg") return "cat_372696888924835841"
  if (k === "lc_equipment_jg") return "cat_372696888924835841"
  if (k === "设施设备台账") return "cat_372696888924835841"
  if (k === "设施设备台账") return "cat_372696888924835841"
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
    loadPermForModel("372696845706727424", "lc_ccp_jg"),
    loadPermForModel("372696846142935040", "lc_additive_jg"),
    loadPermForModel("372696846566559744", "lc_sample_jg"),
    loadPermForModel("372696847027933184", "lc_disinfect_jg"),
    loadPermForModel("372696847879376896", "lc_waste_jg"),
    loadPermForModel("372696848311390208", "lc_env_jg"),
    loadPermForModel("372696848739209216", "lc_equipment_jg"),
    loadPermForModel("372696847455752192", "lc_meal_serve_jg"),
    loadPermForModel("372696846566559744", "lc_sample_jg")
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
    const data = await metadataStore.getCategoryTree("lc_ccp_jg_process_stage", appId.value);
    fieldOptions["lc_ccp_jg.process_stage"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_ccp_jg.process_stage"] = [];
  }
  fieldOptions["lc_sample_jg.meal_time"] = parseTextOptions("早餐:早餐,午餐:午餐,晚餐:晚餐,加餐:加餐");
  fieldOptions["lc_disinfect_jg.meal_time"] = parseTextOptions("早餐:早餐,午餐:午餐,晚餐:晚餐,加餐:加餐");
  fieldOptions["lc_disinfect_jg.disinfect_type"] = parseTextOptions("热力消毒:热力消毒,化学消毒:化学消毒,消毒柜:消毒柜");
  fieldOptions["lc_env_jg.area"] = parseTextOptions("地面墙面:地面墙面,排水沟:排水沟,垃圾桶:垃圾桶,更衣室:更衣室,卫生间:卫生间,通风排烟:通风排烟,库房:库房");
  fieldOptions["lc_env_jg.check_result"] = parseTextOptions("正常:正常,异常:异常");
  fieldOptions["lc_env_jg.rect_status"] = parseTextOptions("无需整改:无需整改,整改中:整改中,已闭环:已闭环");
  fieldOptions["lc_equipment_jg.equip_type"] = parseTextOptions("冷藏冷冻:冷藏冷冻,消毒设备:消毒设备,燃气灶具:燃气灶具,通风排烟:通风排烟,消防设施:消防设施,其他:其他");
  fieldOptions["lc_equipment_jg.equip_status"] = parseTextOptions("正常:正常,待保养:待保养,故障停用:故障停用");
  fieldOptions["lc_meal_serve_jg.meal_time"] = parseTextOptions("早餐:早餐,午餐:午餐,晚餐:晚餐,加餐:加餐");
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  lc_meal_serve_jg_meal_timeOptions.value = [{"id":"早餐","label":"早餐","name":"早餐"},{"id":"午餐","label":"午餐","name":"午餐"},{"id":"晚餐","label":"晚餐","name":"晚餐"},{"id":"加餐","label":"加餐","name":"加餐"}];
  lc_meal_serve_jg_serve_resultOptions.value = [{"id":"正常","label":"正常","name":"正常"},{"id":"超时","label":"超时","name":"超时"},{"id":"低温","label":"低温","name":"低温"}];
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_ccp_jg") {

    {
      const v = form["check_photo"];
      if (typeof v === 'string' && v) {
        try { form["check_photo"] = JSON.parse(v); } catch (e) { form["check_photo"] = []; }
      } else if (!v) {
        form["check_photo"] = [];
      }
    }
  } else   if (tableName === "lc_ccp_jg") {

    {
      const v = form["check_photo"];
      if (typeof v === 'string' && v) {
        try { form["check_photo"] = JSON.parse(v); } catch (e) { form["check_photo"] = []; }
      } else if (!v) {
        form["check_photo"] = [];
      }
    }
  } else   if (tableName === "lc_sample_jg") {

    {
      const v = form["sample_photo"];
      if (typeof v === 'string' && v) {
        try { form["sample_photo"] = JSON.parse(v); } catch (e) { form["sample_photo"] = []; }
      } else if (!v) {
        form["sample_photo"] = [];
      }
    }
  } else   if (tableName === "lc_waste_jg") {

    {
      const v = form["handover_file"];
      if (typeof v === 'string' && v) {
        try { form["handover_file"] = JSON.parse(v); } catch (e) { form["handover_file"] = []; }
      } else if (!v) {
        form["handover_file"] = [];
      }
    }
  } else   if (tableName === "lc_env_jg") {

    {
      const v = form["check_photo"];
      if (typeof v === 'string' && v) {
        try { form["check_photo"] = JSON.parse(v); } catch (e) { form["check_photo"] = []; }
      } else if (!v) {
        form["check_photo"] = [];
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

subState["lc_ccp_jg"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_ccp_jg"] = [];
subState["lc_additive_jg"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_additive_jg"] = [];
subState["lc_sample_jg"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_sample_jg"] = [];
subState["lc_disinfect_jg"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_disinfect_jg"] = [];
subState["lc_waste_jg"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_waste_jg"] = [];
subState["lc_env_jg"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_env_jg"] = [];
subState["lc_equipment_jg"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_equipment_jg"] = [];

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
  return "lc_ccp_jg"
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
  expandedGroups["cat_372696888920641537"] = true;
  expandedGroups["cat_372696888924835840"] = true;
  expandedGroups["cat_372696888924835841"] = true;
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
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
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
                _cache[190] || (_cache[190] = createElementVNode("span", { class: "wb-info-label" }, "加工环节：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_ccp_jg", "process_stage", "select", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[191] || (_cache[191] = createElementVNode("span", { class: "wb-info-label" }, "控制项：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_ccp_jg", "control_item", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[192] || (_cache[192] = createElementVNode("span", { class: "wb-info-label" }, "标准值：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_ccp_jg", "standard_value", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[193] || (_cache[193] = createElementVNode("span", { class: "wb-info-label" }, "实测值：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_ccp_jg", "actual_value", "input", mainRecord.value)), 1)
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
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372696888920641537'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_372696888920641537')))
              }, [
                _cache[194] || (_cache[194] = createElementVNode("span", null, "过程记录", -1)),
                createElementVNode("span", _hoisted_16, toDisplayString(expandedGroups['cat_372696888920641537'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_17, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_ccp_jg' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_ccp_jg')))
                }, [...(_cache[195] || (_cache[195] = [
                  createElementVNode("span", null, "关键控制点打卡", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372696888920641537'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372696888924835840'] !== false }]),
                onClick: _cache[2] || (_cache[2] = $event => (toggleGroup('cat_372696888924835840')))
              }, [
                _cache[196] || (_cache[196] = createElementVNode("span", null, "专项管理", -1)),
                createElementVNode("span", _hoisted_19, toDisplayString(expandedGroups['cat_372696888924835840'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_20, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_additive_jg' }]),
                  onClick: _cache[3] || (_cache[3] = $event => (selectNavNode('lc_additive_jg')))
                }, [...(_cache[197] || (_cache[197] = [
                  createElementVNode("span", null, "添加剂台账", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_sample_jg' }]),
                  onClick: _cache[4] || (_cache[4] = $event => (selectNavNode('lc_sample_jg')))
                }, [...(_cache[198] || (_cache[198] = [
                  createElementVNode("span", null, "留样记录", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_disinfect_jg' }]),
                  onClick: _cache[5] || (_cache[5] = $event => (selectNavNode('lc_disinfect_jg')))
                }, [...(_cache[199] || (_cache[199] = [
                  createElementVNode("span", null, "清洗消毒", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372696888924835840'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372696888924835841'] !== false }]),
                onClick: _cache[6] || (_cache[6] = $event => (toggleGroup('cat_372696888924835841')))
              }, [
                _cache[200] || (_cache[200] = createElementVNode("span", null, "保障", -1)),
                createElementVNode("span", _hoisted_22, toDisplayString(expandedGroups['cat_372696888924835841'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_23, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_waste_jg' }]),
                  onClick: _cache[7] || (_cache[7] = $event => (selectNavNode('lc_waste_jg')))
                }, [...(_cache[201] || (_cache[201] = [
                  createElementVNode("span", null, "餐厨废弃物", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_env_jg' }]),
                  onClick: _cache[8] || (_cache[8] = $event => (selectNavNode('lc_env_jg')))
                }, [...(_cache[202] || (_cache[202] = [
                  createElementVNode("span", null, "环境卫生检查", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_equipment_jg' }]),
                  onClick: _cache[9] || (_cache[9] = $event => (selectNavNode('lc_equipment_jg')))
                }, [...(_cache[203] || (_cache[203] = [
                  createElementVNode("span", null, "设施设备台账", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372696888924835841'] !== false]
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
                  _cache[204] || (_cache[204] = createElementVNode("span", null, "备餐分餐", -1))
                ]),
                (modelPerms['lc_meal_serve_jg']?.canAdd === 1)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      type: "primary",
                      size: "small",
                      onClick: _cache[10] || (_cache[10] = $event => (openEditor('left', null)))
                    }, {
                      default: withCtx(() => [...(_cache[205] || (_cache[205] = [
                        createTextVNode(" 添加备餐分餐 ", -1)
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
                      onClick: _cache[11] || (_cache[11] = withModifiers(() => {}, ["stop"]))
                    }, [
                      (modelPerms['lc_meal_serve_jg']?.canEdit === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            link: "",
                            type: "primary",
                            onClick: $event => (openEditor('left', row, null, 'edit'))
                          }, {
                            default: withCtx(() => [...(_cache[206] || (_cache[206] = [
                              createTextVNode("编辑", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true),
                      (modelPerms['lc_meal_serve_jg']?.canDelete === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 1,
                            link: "",
                            type: "danger",
                            onClick: $event => (removeLeftRow(row))
                          }, {
                            default: withCtx(() => [...(_cache[207] || (_cache[207] = [
                              createTextVNode("删除", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_29, [
                      createElementVNode("div", {
                        class: "wb-left-card-title",
                        title: (row && row['serve_date'] != null ? row['serve_date'] : '')
                      }, toDisplayString((row && row['serve_date'] != null ? row['serve_date'] : '') || '-'), 9, _hoisted_30)
                    ]),
                    createElementVNode("div", _hoisted_31, [
                      createElementVNode("span", {
                        class: normalizeClass(["wb-left-card-tag", leftCardTagClass((row && row['meal_time'] != null ? row['meal_time'] : ''))])
                      }, toDisplayString((row && row['meal_time'] != null ? row['meal_time'] : '')), 3),
                      createElementVNode("span", _hoisted_32, toDisplayString(leftCardProgress((row && row['center_temp'] != null ? row['center_temp'] : ''))), 1)
                    ]),
                    createElementVNode("div", _hoisted_33, toDisplayString((row && row['cook_time'] != null ? row['cook_time'] : '')), 1),
                    createElementVNode("div", _hoisted_34, toDisplayString((row && row['serve_start'] != null ? row['serve_start'] : '')), 1),
                    createElementVNode("div", _hoisted_35, toDisplayString((row && row['serve_end'] != null ? row['serve_end'] : '')), 1)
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
                    "onUpdate:currentPage": _cache[12] || (_cache[12] = $event => ((leftPage).value = $event)),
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
                        modelValue: subState['lc_ccp_jg'].query['check_date'],
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((subState['lc_ccp_jg'].query['check_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择打卡日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_41, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_ccp_jg'].query['process_stage'],
                        "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((subState['lc_ccp_jg'].query['process_stage']) = $event)),
                        clearable: "",
                        placeholder: "请选择加工环节",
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
                    createElementVNode("div", _hoisted_42, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_ccp_jg'].query['control_item'],
                        "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((subState['lc_ccp_jg'].query['control_item']) = $event)),
                        clearable: "",
                        placeholder: "请输入控制项",
                        onKeyup: _cache[16] || (_cache[16] = withKeys($event => (runSubQuery('lc_ccp_jg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_43, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_ccp_jg'].query['check_user'],
                        "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((subState['lc_ccp_jg'].query['check_user']) = $event)),
                        clearable: "",
                        placeholder: "请输入打卡人",
                        onKeyup: _cache[18] || (_cache[18] = withKeys($event => (runSubQuery('lc_ccp_jg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_44, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[19] || (_cache[19] = $event => (runSubQuery('lc_ccp_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[208] || (_cache[208] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[20] || (_cache[20] = $event => (resetSubQuery('lc_ccp_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[209] || (_cache[209] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[21] || (_cache[21] = $event => (openAdvancedQuery('lc_ccp_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[210] || (_cache[210] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_ccp_jg']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[22] || (_cache[22] = $event => (openEditor('sub', null, 'lc_ccp_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[211] || (_cache[211] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_ccp_jg']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_ccp_jg'),
                          onClick: _cache[23] || (_cache[23] = $event => (editSelected('lc_ccp_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[212] || (_cache[212] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_ccp_jg']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_ccp_jg'),
                          onClick: _cache[24] || (_cache[24] = $event => (removeSelected('lc_ccp_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[213] || (_cache[213] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_ccp_jg']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_ccp_jg'),
                          onClick: _cache[25] || (_cache[25] = $event => (viewSelected('lc_ccp_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[214] || (_cache[214] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_ccp_jg']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[26] || (_cache[26] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[215] || (_cache[215] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_ccp_jg']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[27] || (_cache[27] = $event => (exportSubList('lc_ccp_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[216] || (_cache[216] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_ccp_jg']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[28] || (_cache[28] = rows => onSubSelectionChange('lc_ccp_jg', rows))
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
                      label: "打卡日期",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_ccp_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_ccp_jg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_ccp_jg", "check_date", "date", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_45, toDisplayString(cellText("lc_ccp_jg", "check_date", "date", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "加工环节",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_ccp_jg", "process_stage", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "控制项",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_ccp_jg", "control_item", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "标准值",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_ccp_jg", "standard_value", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "实测值",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_ccp_jg", "actual_value", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "打卡人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_ccp_jg", "check_user", "input", row)), 1)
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
                        (modelPerms['lc_ccp_jg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_ccp_jg', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[217] || (_cache[217] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_ccp_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_ccp_jg', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[218] || (_cache[218] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_ccp_jg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_ccp_jg', row.id, () => loadSubList('lc_ccp_jg')))
                            }, {
                              default: withCtx(() => [...(_cache[219] || (_cache[219] = [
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
                  [_directive_loading, subState['lc_ccp_jg']?.loading]
                ]),
                ((subState['lc_ccp_jg']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_ccp_jg'].total,
                      "current-page": subState['lc_ccp_jg'].page,
                      "onUpdate:currentPage": _cache[29] || (_cache[29] = $event => ((subState['lc_ccp_jg'].page) = $event)),
                      "page-size": subState['lc_ccp_jg'].pageSize,
                      onCurrentChange: _cache[30] || (_cache[30] = () => loadSubList('lc_ccp_jg'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_ccp_jg']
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
                        modelValue: subState['lc_additive_jg'].query['additive_name'],
                        "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((subState['lc_additive_jg'].query['additive_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入添加剂名称",
                        onKeyup: _cache[32] || (_cache[32] = withKeys($event => (runSubQuery('lc_additive_jg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_50, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_additive_jg'].query['batch_no'],
                        "onUpdate:modelValue": _cache[33] || (_cache[33] = $event => ((subState['lc_additive_jg'].query['batch_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入进货批次",
                        onKeyup: _cache[34] || (_cache[34] = withKeys($event => (runSubQuery('lc_additive_jg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_51, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_additive_jg'].query['dish_name'],
                        "onUpdate:modelValue": _cache[35] || (_cache[35] = $event => ((subState['lc_additive_jg'].query['dish_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入使用菜品",
                        onKeyup: _cache[36] || (_cache[36] = withKeys($event => (runSubQuery('lc_additive_jg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_52, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_additive_jg'].query['take_date'],
                        "onUpdate:modelValue": _cache[37] || (_cache[37] = $event => ((subState['lc_additive_jg'].query['take_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择领用日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_53, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[38] || (_cache[38] = $event => (runSubQuery('lc_additive_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[220] || (_cache[220] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[39] || (_cache[39] = $event => (resetSubQuery('lc_additive_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[221] || (_cache[221] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[40] || (_cache[40] = $event => (openAdvancedQuery('lc_additive_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[222] || (_cache[222] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_additive_jg']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[41] || (_cache[41] = $event => (openEditor('sub', null, 'lc_additive_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[223] || (_cache[223] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_additive_jg']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_additive_jg'),
                          onClick: _cache[42] || (_cache[42] = $event => (editSelected('lc_additive_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[224] || (_cache[224] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_additive_jg']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_additive_jg'),
                          onClick: _cache[43] || (_cache[43] = $event => (removeSelected('lc_additive_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[225] || (_cache[225] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_additive_jg']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_additive_jg'),
                          onClick: _cache[44] || (_cache[44] = $event => (viewSelected('lc_additive_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[226] || (_cache[226] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_additive_jg']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[45] || (_cache[45] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[227] || (_cache[227] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_additive_jg']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[46] || (_cache[46] = $event => (exportSubList('lc_additive_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[228] || (_cache[228] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_additive_jg']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[47] || (_cache[47] = rows => onSubSelectionChange('lc_additive_jg', rows))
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
                      label: "添加剂名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_additive_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_additive_jg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_additive_jg", "additive_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_54, toDisplayString(cellText("lc_additive_jg", "additive_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "规格",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_additive_jg", "spec", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "生产企业",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_additive_jg", "producer", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "许可证号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_additive_jg", "license_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "进货批次",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_additive_jg", "batch_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "库存量",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_additive_jg", "stock_qty", "number", row)), 1)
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
                        (modelPerms['lc_additive_jg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_additive_jg', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[229] || (_cache[229] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_additive_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_additive_jg', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[230] || (_cache[230] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_additive_jg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_additive_jg', row.id, () => loadSubList('lc_additive_jg')))
                            }, {
                              default: withCtx(() => [...(_cache[231] || (_cache[231] = [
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
                  [_directive_loading, subState['lc_additive_jg']?.loading]
                ]),
                ((subState['lc_additive_jg']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_additive_jg'].total,
                      "current-page": subState['lc_additive_jg'].page,
                      "onUpdate:currentPage": _cache[48] || (_cache[48] = $event => ((subState['lc_additive_jg'].page) = $event)),
                      "page-size": subState['lc_additive_jg'].pageSize,
                      onCurrentChange: _cache[49] || (_cache[49] = () => loadSubList('lc_additive_jg'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_additive_jg']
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
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_sample_jg'].query['sample_date'],
                        "onUpdate:modelValue": _cache[50] || (_cache[50] = $event => ((subState['lc_sample_jg'].query['sample_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择留样日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_59, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_sample_jg'].query['meal_time'],
                        "onUpdate:modelValue": _cache[51] || (_cache[51] = $event => ((subState['lc_sample_jg'].query['meal_time']) = $event)),
                        clearable: "",
                        placeholder: "请选择餐次",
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
                    createElementVNode("div", _hoisted_60, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_sample_jg'].query['dish_name'],
                        "onUpdate:modelValue": _cache[52] || (_cache[52] = $event => ((subState['lc_sample_jg'].query['dish_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入菜品名称",
                        onKeyup: _cache[53] || (_cache[53] = withKeys($event => (runSubQuery('lc_sample_jg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_61, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_sample_jg'].query['sample_user'],
                        "onUpdate:modelValue": _cache[54] || (_cache[54] = $event => ((subState['lc_sample_jg'].query['sample_user']) = $event)),
                        clearable: "",
                        placeholder: "请输入留样人",
                        onKeyup: _cache[55] || (_cache[55] = withKeys($event => (runSubQuery('lc_sample_jg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_62, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[56] || (_cache[56] = $event => (runSubQuery('lc_sample_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[232] || (_cache[232] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[57] || (_cache[57] = $event => (resetSubQuery('lc_sample_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[233] || (_cache[233] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[58] || (_cache[58] = $event => (openAdvancedQuery('lc_sample_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[234] || (_cache[234] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_sample_jg']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[59] || (_cache[59] = $event => (openEditor('sub', null, 'lc_sample_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[235] || (_cache[235] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_sample_jg']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_sample_jg'),
                          onClick: _cache[60] || (_cache[60] = $event => (editSelected('lc_sample_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[236] || (_cache[236] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_sample_jg']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_sample_jg'),
                          onClick: _cache[61] || (_cache[61] = $event => (removeSelected('lc_sample_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[237] || (_cache[237] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_sample_jg']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_sample_jg'),
                          onClick: _cache[62] || (_cache[62] = $event => (viewSelected('lc_sample_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[238] || (_cache[238] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_sample_jg']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[63] || (_cache[63] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[239] || (_cache[239] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_sample_jg']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[64] || (_cache[64] = $event => (exportSubList('lc_sample_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[240] || (_cache[240] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_sample_jg']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[65] || (_cache[65] = rows => onSubSelectionChange('lc_sample_jg', rows))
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
                      label: "留样日期",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_sample_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_sample_jg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_sample_jg", "sample_date", "date", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_63, toDisplayString(cellText("lc_sample_jg", "sample_date", "date", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "餐次",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_sample_jg", "meal_time", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "菜品名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_sample_jg", "dish_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "留样量(克)",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_sample_jg", "sample_weight", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "留样人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_sample_jg", "sample_user", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "留样柜温度",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_sample_jg", "cabinet_temp", "number", row)), 1)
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
                        (modelPerms['lc_sample_jg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_sample_jg', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[241] || (_cache[241] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_sample_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_sample_jg', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[242] || (_cache[242] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_sample_jg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_sample_jg', row.id, () => loadSubList('lc_sample_jg')))
                            }, {
                              default: withCtx(() => [...(_cache[243] || (_cache[243] = [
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
                  [_directive_loading, subState['lc_sample_jg']?.loading]
                ]),
                ((subState['lc_sample_jg']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_sample_jg'].total,
                      "current-page": subState['lc_sample_jg'].page,
                      "onUpdate:currentPage": _cache[66] || (_cache[66] = $event => ((subState['lc_sample_jg'].page) = $event)),
                      "page-size": subState['lc_sample_jg'].pageSize,
                      onCurrentChange: _cache[67] || (_cache[67] = () => loadSubList('lc_sample_jg'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_sample_jg']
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
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_disinfect_jg'].query['disinfect_date'],
                        "onUpdate:modelValue": _cache[68] || (_cache[68] = $event => ((subState['lc_disinfect_jg'].query['disinfect_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择消毒日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_68, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_disinfect_jg'].query['meal_time'],
                        "onUpdate:modelValue": _cache[69] || (_cache[69] = $event => ((subState['lc_disinfect_jg'].query['meal_time']) = $event)),
                        clearable: "",
                        placeholder: "请选择餐次",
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
                    createElementVNode("div", _hoisted_69, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_disinfect_jg'].query['tableware'],
                        "onUpdate:modelValue": _cache[70] || (_cache[70] = $event => ((subState['lc_disinfect_jg'].query['tableware']) = $event)),
                        clearable: "",
                        placeholder: "请输入餐用具",
                        onKeyup: _cache[71] || (_cache[71] = withKeys($event => (runSubQuery('lc_disinfect_jg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_70, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_disinfect_jg'].query['disinfect_type'],
                        "onUpdate:modelValue": _cache[72] || (_cache[72] = $event => ((subState['lc_disinfect_jg'].query['disinfect_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择消毒方式",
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
                  createElementVNode("div", _hoisted_71, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[73] || (_cache[73] = $event => (runSubQuery('lc_disinfect_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[244] || (_cache[244] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[74] || (_cache[74] = $event => (resetSubQuery('lc_disinfect_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[245] || (_cache[245] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[75] || (_cache[75] = $event => (openAdvancedQuery('lc_disinfect_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[246] || (_cache[246] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_disinfect_jg']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[76] || (_cache[76] = $event => (openEditor('sub', null, 'lc_disinfect_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[247] || (_cache[247] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_disinfect_jg']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_disinfect_jg'),
                          onClick: _cache[77] || (_cache[77] = $event => (editSelected('lc_disinfect_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[248] || (_cache[248] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_disinfect_jg']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_disinfect_jg'),
                          onClick: _cache[78] || (_cache[78] = $event => (removeSelected('lc_disinfect_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[249] || (_cache[249] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_disinfect_jg']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_disinfect_jg'),
                          onClick: _cache[79] || (_cache[79] = $event => (viewSelected('lc_disinfect_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[250] || (_cache[250] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_disinfect_jg']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[80] || (_cache[80] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[251] || (_cache[251] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_disinfect_jg']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[81] || (_cache[81] = $event => (exportSubList('lc_disinfect_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[252] || (_cache[252] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_disinfect_jg']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[82] || (_cache[82] = rows => onSubSelectionChange('lc_disinfect_jg', rows))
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
                      label: "消毒日期",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_disinfect_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_disinfect_jg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_disinfect_jg", "disinfect_date", "date", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_72, toDisplayString(cellText("lc_disinfect_jg", "disinfect_date", "date", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "餐次",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_disinfect_jg", "meal_time", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "餐用具",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_disinfect_jg", "tableware", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "数量",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_disinfect_jg", "qty", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "消毒方式",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_disinfect_jg", "disinfect_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "消毒温度",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_disinfect_jg", "disinfect_temp", "number", row)), 1)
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
                        (modelPerms['lc_disinfect_jg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_disinfect_jg', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[253] || (_cache[253] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_disinfect_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_disinfect_jg', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[254] || (_cache[254] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_disinfect_jg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_disinfect_jg', row.id, () => loadSubList('lc_disinfect_jg')))
                            }, {
                              default: withCtx(() => [...(_cache[255] || (_cache[255] = [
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
                  [_directive_loading, subState['lc_disinfect_jg']?.loading]
                ]),
                ((subState['lc_disinfect_jg']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_disinfect_jg'].total,
                      "current-page": subState['lc_disinfect_jg'].page,
                      "onUpdate:currentPage": _cache[83] || (_cache[83] = $event => ((subState['lc_disinfect_jg'].page) = $event)),
                      "page-size": subState['lc_disinfect_jg'].pageSize,
                      onCurrentChange: _cache[84] || (_cache[84] = () => loadSubList('lc_disinfect_jg'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_disinfect_jg']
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
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_waste_jg'].query['record_date'],
                        "onUpdate:modelValue": _cache[85] || (_cache[85] = $event => ((subState['lc_waste_jg'].query['record_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择登记日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_77, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_waste_jg'].query['collect_unit'],
                        "onUpdate:modelValue": _cache[86] || (_cache[86] = $event => ((subState['lc_waste_jg'].query['collect_unit']) = $event)),
                        clearable: "",
                        placeholder: "请输入收运单位",
                        onKeyup: _cache[87] || (_cache[87] = withKeys($event => (runSubQuery('lc_waste_jg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_78, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_waste_jg'].query['destination'],
                        "onUpdate:modelValue": _cache[88] || (_cache[88] = $event => ((subState['lc_waste_jg'].query['destination']) = $event)),
                        clearable: "",
                        placeholder: "请输入去向",
                        onKeyup: _cache[89] || (_cache[89] = withKeys($event => (runSubQuery('lc_waste_jg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_79, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_waste_jg'].query['disposal_type'],
                        "onUpdate:modelValue": _cache[90] || (_cache[90] = $event => ((subState['lc_waste_jg'].query['disposal_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择处置方式",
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
                  createElementVNode("div", _hoisted_80, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[91] || (_cache[91] = $event => (runSubQuery('lc_waste_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[256] || (_cache[256] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[92] || (_cache[92] = $event => (resetSubQuery('lc_waste_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[257] || (_cache[257] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[93] || (_cache[93] = $event => (openAdvancedQuery('lc_waste_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[258] || (_cache[258] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_waste_jg']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[94] || (_cache[94] = $event => (openEditor('sub', null, 'lc_waste_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[259] || (_cache[259] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_waste_jg']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_waste_jg'),
                          onClick: _cache[95] || (_cache[95] = $event => (editSelected('lc_waste_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[260] || (_cache[260] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_waste_jg']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_waste_jg'),
                          onClick: _cache[96] || (_cache[96] = $event => (removeSelected('lc_waste_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[261] || (_cache[261] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_waste_jg']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_waste_jg'),
                          onClick: _cache[97] || (_cache[97] = $event => (viewSelected('lc_waste_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[262] || (_cache[262] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_waste_jg']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[98] || (_cache[98] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[263] || (_cache[263] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_waste_jg']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[99] || (_cache[99] = $event => (exportSubList('lc_waste_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[264] || (_cache[264] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_waste_jg']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[100] || (_cache[100] = rows => onSubSelectionChange('lc_waste_jg', rows))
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
                      label: "登记日期",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_waste_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_waste_jg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_waste_jg", "record_date", "date", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_81, toDisplayString(cellText("lc_waste_jg", "record_date", "date", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "产生量(公斤)",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_waste_jg", "produce_qty", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "收运量(公斤)",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_waste_jg", "collect_qty", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "收运单位",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_waste_jg", "collect_unit", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "收运人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_waste_jg", "collect_user", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "去向",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_waste_jg", "destination", "input", row)), 1)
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
                        (modelPerms['lc_waste_jg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_waste_jg', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[265] || (_cache[265] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_waste_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_waste_jg', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[266] || (_cache[266] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_waste_jg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_waste_jg', row.id, () => loadSubList('lc_waste_jg')))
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
                  [_directive_loading, subState['lc_waste_jg']?.loading]
                ]),
                ((subState['lc_waste_jg']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_waste_jg'].total,
                      "current-page": subState['lc_waste_jg'].page,
                      "onUpdate:currentPage": _cache[101] || (_cache[101] = $event => ((subState['lc_waste_jg'].page) = $event)),
                      "page-size": subState['lc_waste_jg'].pageSize,
                      onCurrentChange: _cache[102] || (_cache[102] = () => loadSubList('lc_waste_jg'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_waste_jg']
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
                        modelValue: subState['lc_env_jg'].query['check_date'],
                        "onUpdate:modelValue": _cache[103] || (_cache[103] = $event => ((subState['lc_env_jg'].query['check_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择检查日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_86, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_env_jg'].query['area'],
                        "onUpdate:modelValue": _cache[104] || (_cache[104] = $event => ((subState['lc_env_jg'].query['area']) = $event)),
                        clearable: "",
                        placeholder: "请选择检查区域",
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
                    createElementVNode("div", _hoisted_87, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_env_jg'].query['check_item'],
                        "onUpdate:modelValue": _cache[105] || (_cache[105] = $event => ((subState['lc_env_jg'].query['check_item']) = $event)),
                        clearable: "",
                        placeholder: "请输入检查项",
                        onKeyup: _cache[106] || (_cache[106] = withKeys($event => (runSubQuery('lc_env_jg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_88, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_env_jg'].query['check_result'],
                        "onUpdate:modelValue": _cache[107] || (_cache[107] = $event => ((subState['lc_env_jg'].query['check_result']) = $event)),
                        clearable: "",
                        placeholder: "请选择检查结论",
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
                  createElementVNode("div", _hoisted_89, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[108] || (_cache[108] = $event => (runSubQuery('lc_env_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[268] || (_cache[268] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[109] || (_cache[109] = $event => (resetSubQuery('lc_env_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[269] || (_cache[269] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[110] || (_cache[110] = $event => (openAdvancedQuery('lc_env_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[270] || (_cache[270] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_env_jg']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[111] || (_cache[111] = $event => (openEditor('sub', null, 'lc_env_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[271] || (_cache[271] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_env_jg']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_env_jg'),
                          onClick: _cache[112] || (_cache[112] = $event => (editSelected('lc_env_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[272] || (_cache[272] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_env_jg']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_env_jg'),
                          onClick: _cache[113] || (_cache[113] = $event => (removeSelected('lc_env_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[273] || (_cache[273] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_env_jg']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_env_jg'),
                          onClick: _cache[114] || (_cache[114] = $event => (viewSelected('lc_env_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[274] || (_cache[274] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_env_jg']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[115] || (_cache[115] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[275] || (_cache[275] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_env_jg']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[116] || (_cache[116] = $event => (exportSubList('lc_env_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[276] || (_cache[276] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_env_jg']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[117] || (_cache[117] = rows => onSubSelectionChange('lc_env_jg', rows))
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
                      label: "检查日期",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_env_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_env_jg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_env_jg", "check_date", "date", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_90, toDisplayString(cellText("lc_env_jg", "check_date", "date", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "检查区域",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_env_jg", "area", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "检查项",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_env_jg", "check_item", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "检查结论",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_env_jg", "check_result", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "整改状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_env_jg", "rect_status", "select", row)), 1)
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
                        (modelPerms['lc_env_jg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_env_jg', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[277] || (_cache[277] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_env_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_env_jg', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[278] || (_cache[278] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_env_jg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_env_jg', row.id, () => loadSubList('lc_env_jg')))
                            }, {
                              default: withCtx(() => [...(_cache[279] || (_cache[279] = [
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
                  [_directive_loading, subState['lc_env_jg']?.loading]
                ]),
                ((subState['lc_env_jg']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_env_jg'].total,
                      "current-page": subState['lc_env_jg'].page,
                      "onUpdate:currentPage": _cache[118] || (_cache[118] = $event => ((subState['lc_env_jg'].page) = $event)),
                      "page-size": subState['lc_env_jg'].pageSize,
                      onCurrentChange: _cache[119] || (_cache[119] = () => loadSubList('lc_env_jg'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_env_jg']
        ]),
        withDirectives(createElementVNode("div", _hoisted_91, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_92, [
                  createElementVNode("div", _hoisted_93, [
                    createElementVNode("div", _hoisted_94, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_equipment_jg'].query['equip_name'],
                        "onUpdate:modelValue": _cache[120] || (_cache[120] = $event => ((subState['lc_equipment_jg'].query['equip_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入设备名称",
                        onKeyup: _cache[121] || (_cache[121] = withKeys($event => (runSubQuery('lc_equipment_jg')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_95, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_equipment_jg'].query['equip_type'],
                        "onUpdate:modelValue": _cache[122] || (_cache[122] = $event => ((subState['lc_equipment_jg'].query['equip_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择设备类别",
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
                    createElementVNode("div", _hoisted_96, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_equipment_jg'].query['next_maintain'],
                        "onUpdate:modelValue": _cache[123] || (_cache[123] = $event => ((subState['lc_equipment_jg'].query['next_maintain']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择下次保养",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_97, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_equipment_jg'].query['equip_status'],
                        "onUpdate:modelValue": _cache[124] || (_cache[124] = $event => ((subState['lc_equipment_jg'].query['equip_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择设备状态",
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
                  createElementVNode("div", _hoisted_98, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[125] || (_cache[125] = $event => (runSubQuery('lc_equipment_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[280] || (_cache[280] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[126] || (_cache[126] = $event => (resetSubQuery('lc_equipment_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[281] || (_cache[281] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[127] || (_cache[127] = $event => (openAdvancedQuery('lc_equipment_jg')))
                    }, {
                      default: withCtx(() => [...(_cache[282] || (_cache[282] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_equipment_jg']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[128] || (_cache[128] = $event => (openEditor('sub', null, 'lc_equipment_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[283] || (_cache[283] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_equipment_jg']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_equipment_jg'),
                          onClick: _cache[129] || (_cache[129] = $event => (editSelected('lc_equipment_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[284] || (_cache[284] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_equipment_jg']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_equipment_jg'),
                          onClick: _cache[130] || (_cache[130] = $event => (removeSelected('lc_equipment_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[285] || (_cache[285] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_equipment_jg']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_equipment_jg'),
                          onClick: _cache[131] || (_cache[131] = $event => (viewSelected('lc_equipment_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[286] || (_cache[286] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_equipment_jg']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[132] || (_cache[132] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[287] || (_cache[287] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_equipment_jg']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[133] || (_cache[133] = $event => (exportSubList('lc_equipment_jg')))
                        }, {
                          default: withCtx(() => [...(_cache[288] || (_cache[288] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_equipment_jg']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[134] || (_cache[134] = rows => onSubSelectionChange('lc_equipment_jg', rows))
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
                      label: "设备名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_equipment_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_equipment_jg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_equipment_jg", "equip_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_99, toDisplayString(cellText("lc_equipment_jg", "equip_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "设备类别",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_equipment_jg", "equip_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "安装位置",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_equipment_jg", "location", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "维保周期(天)",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_equipment_jg", "maintain_cycle", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "下次保养",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_equipment_jg", "next_maintain", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "设备状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_equipment_jg", "equip_status", "select", row)), 1)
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
                        (modelPerms['lc_equipment_jg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_equipment_jg', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[289] || (_cache[289] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_equipment_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_equipment_jg', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[290] || (_cache[290] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_equipment_jg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_equipment_jg', row.id, () => loadSubList('lc_equipment_jg')))
                            }, {
                              default: withCtx(() => [...(_cache[291] || (_cache[291] = [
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
                  [_directive_loading, subState['lc_equipment_jg']?.loading]
                ]),
                ((subState['lc_equipment_jg']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_equipment_jg'].total,
                      "current-page": subState['lc_equipment_jg'].page,
                      "onUpdate:currentPage": _cache[135] || (_cache[135] = $event => ((subState['lc_equipment_jg'].page) = $event)),
                      "page-size": subState['lc_equipment_jg'].pageSize,
                      onCurrentChange: _cache[136] || (_cache[136] = () => loadSubList('lc_equipment_jg'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_equipment_jg']
        ]),
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true),
        withDirectives(createElementVNode("div", _hoisted_100, [
          createElementVNode("div", _hoisted_101, [
            _cache[293] || (_cache[293] = createElementVNode("span", null, "留样记录", -1)),
            (selectedLeftId.value && modelPerms['lc_sample_jg']?.canAdd === 1)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  type: "primary",
                  size: "small",
                  onClick: _cache[137] || (_cache[137] = $event => (openEditor('right', null)))
                }, {
                  default: withCtx(() => [...(_cache[292] || (_cache[292] = [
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
                      label: "留样日期",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_sample_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_sample_jg', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_sample_jg", "sample_date", "date", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_102, toDisplayString(cellText("lc_sample_jg", "sample_date", "date", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "餐次",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_sample_jg", "meal_time", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "菜品名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_sample_jg", "dish_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "留样量(克)",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_sample_jg", "sample_weight", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "留样人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_sample_jg", "sample_user", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "留样柜温度",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_sample_jg", "cabinet_temp", "number", row)), 1)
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
                        (modelPerms['lc_sample_jg']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[294] || (_cache[294] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_sample_jg']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[295] || (_cache[295] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_sample_jg']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_sample_jg', row.id, loadRightList))
                            }, {
                              default: withCtx(() => [...(_cache[296] || (_cache[296] = [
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
      "onUpdate:modelValue": _cache[188] || (_cache[188] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_ccp_jg')
          ? (openBlock(), createElementBlock("div", _hoisted_103, [
              createElementVNode("div", _hoisted_104, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_ccp_jg'].query['check_date'],
                  "onUpdate:modelValue": _cache[139] || (_cache[139] = $event => ((subState['lc_ccp_jg'].query['check_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择打卡日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_105, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_ccp_jg'].query['process_stage'],
                  "onUpdate:modelValue": _cache[140] || (_cache[140] = $event => ((subState['lc_ccp_jg'].query['process_stage']) = $event)),
                  clearable: "",
                  placeholder: "请选择加工环节",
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
              createElementVNode("div", _hoisted_106, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_ccp_jg'].query['control_item'],
                  "onUpdate:modelValue": _cache[141] || (_cache[141] = $event => ((subState['lc_ccp_jg'].query['control_item']) = $event)),
                  clearable: "",
                  placeholder: "请输入控制项"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_107, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_ccp_jg'].query['check_user'],
                  "onUpdate:modelValue": _cache[142] || (_cache[142] = $event => ((subState['lc_ccp_jg'].query['check_user']) = $event)),
                  clearable: "",
                  placeholder: "请输入打卡人"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_108, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_ccp_jg'].query['check_result'],
                  "onUpdate:modelValue": _cache[143] || (_cache[143] = $event => ((subState['lc_ccp_jg'].query['check_result']) = $event)),
                  clearable: "",
                  placeholder: "请选择结论",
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
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[144] || (_cache[144] = $event => {runSubQuery('lc_ccp_jg'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[297] || (_cache[297] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[145] || (_cache[145] = $event => (resetSubQuery('lc_ccp_jg')))
                }, {
                  default: withCtx(() => [...(_cache[298] || (_cache[298] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_additive_jg')
          ? (openBlock(), createElementBlock("div", _hoisted_110, [
              createElementVNode("div", _hoisted_111, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_additive_jg'].query['additive_name'],
                  "onUpdate:modelValue": _cache[146] || (_cache[146] = $event => ((subState['lc_additive_jg'].query['additive_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入添加剂名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_112, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_additive_jg'].query['batch_no'],
                  "onUpdate:modelValue": _cache[147] || (_cache[147] = $event => ((subState['lc_additive_jg'].query['batch_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入进货批次"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_113, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_additive_jg'].query['dish_name'],
                  "onUpdate:modelValue": _cache[148] || (_cache[148] = $event => ((subState['lc_additive_jg'].query['dish_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入使用菜品"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_114, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_additive_jg'].query['take_date'],
                  "onUpdate:modelValue": _cache[149] || (_cache[149] = $event => ((subState['lc_additive_jg'].query['take_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择领用日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_115, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_additive_jg'].query['record_status'],
                  "onUpdate:modelValue": _cache[150] || (_cache[150] = $event => ((subState['lc_additive_jg'].query['record_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择登记状态",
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
              createElementVNode("div", _hoisted_116, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[151] || (_cache[151] = $event => {runSubQuery('lc_additive_jg'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[299] || (_cache[299] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[152] || (_cache[152] = $event => (resetSubQuery('lc_additive_jg')))
                }, {
                  default: withCtx(() => [...(_cache[300] || (_cache[300] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_sample_jg')
          ? (openBlock(), createElementBlock("div", _hoisted_117, [
              createElementVNode("div", _hoisted_118, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_sample_jg'].query['sample_date'],
                  "onUpdate:modelValue": _cache[153] || (_cache[153] = $event => ((subState['lc_sample_jg'].query['sample_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择留样日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_119, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_sample_jg'].query['meal_time'],
                  "onUpdate:modelValue": _cache[154] || (_cache[154] = $event => ((subState['lc_sample_jg'].query['meal_time']) = $event)),
                  clearable: "",
                  placeholder: "请选择餐次",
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
                createVNode(_component_el_input, {
                  modelValue: subState['lc_sample_jg'].query['dish_name'],
                  "onUpdate:modelValue": _cache[155] || (_cache[155] = $event => ((subState['lc_sample_jg'].query['dish_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入菜品名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_121, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_sample_jg'].query['sample_user'],
                  "onUpdate:modelValue": _cache[156] || (_cache[156] = $event => ((subState['lc_sample_jg'].query['sample_user']) = $event)),
                  clearable: "",
                  placeholder: "请输入留样人"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_122, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_sample_jg'].query['destroy_time'],
                  "onUpdate:modelValue": _cache[157] || (_cache[157] = $event => ((subState['lc_sample_jg'].query['destroy_time']) = $event)),
                  clearable: "",
                  placeholder: "请输入销毁时间"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_123, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_sample_jg'].query['sample_status'],
                  "onUpdate:modelValue": _cache[158] || (_cache[158] = $event => ((subState['lc_sample_jg'].query['sample_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择留样状态",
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
                  onClick: _cache[159] || (_cache[159] = $event => {runSubQuery('lc_sample_jg'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[301] || (_cache[301] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[160] || (_cache[160] = $event => (resetSubQuery('lc_sample_jg')))
                }, {
                  default: withCtx(() => [...(_cache[302] || (_cache[302] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_disinfect_jg')
          ? (openBlock(), createElementBlock("div", _hoisted_125, [
              createElementVNode("div", _hoisted_126, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_disinfect_jg'].query['disinfect_date'],
                  "onUpdate:modelValue": _cache[161] || (_cache[161] = $event => ((subState['lc_disinfect_jg'].query['disinfect_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择消毒日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_127, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_disinfect_jg'].query['meal_time'],
                  "onUpdate:modelValue": _cache[162] || (_cache[162] = $event => ((subState['lc_disinfect_jg'].query['meal_time']) = $event)),
                  clearable: "",
                  placeholder: "请选择餐次",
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
                  modelValue: subState['lc_disinfect_jg'].query['tableware'],
                  "onUpdate:modelValue": _cache[163] || (_cache[163] = $event => ((subState['lc_disinfect_jg'].query['tableware']) = $event)),
                  clearable: "",
                  placeholder: "请输入餐用具"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_129, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_disinfect_jg'].query['disinfect_type'],
                  "onUpdate:modelValue": _cache[164] || (_cache[164] = $event => ((subState['lc_disinfect_jg'].query['disinfect_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择消毒方式",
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
                  modelValue: subState['lc_disinfect_jg'].query['oper_user'],
                  "onUpdate:modelValue": _cache[165] || (_cache[165] = $event => ((subState['lc_disinfect_jg'].query['oper_user']) = $event)),
                  clearable: "",
                  placeholder: "请输入操作人"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_131, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_disinfect_jg'].query['disinfect_result'],
                  "onUpdate:modelValue": _cache[166] || (_cache[166] = $event => ((subState['lc_disinfect_jg'].query['disinfect_result']) = $event)),
                  clearable: "",
                  placeholder: "请选择消毒结论",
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
              createElementVNode("div", _hoisted_132, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[167] || (_cache[167] = $event => {runSubQuery('lc_disinfect_jg'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[303] || (_cache[303] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[168] || (_cache[168] = $event => (resetSubQuery('lc_disinfect_jg')))
                }, {
                  default: withCtx(() => [...(_cache[304] || (_cache[304] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_waste_jg')
          ? (openBlock(), createElementBlock("div", _hoisted_133, [
              createElementVNode("div", _hoisted_134, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_waste_jg'].query['record_date'],
                  "onUpdate:modelValue": _cache[169] || (_cache[169] = $event => ((subState['lc_waste_jg'].query['record_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择登记日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_135, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_waste_jg'].query['collect_unit'],
                  "onUpdate:modelValue": _cache[170] || (_cache[170] = $event => ((subState['lc_waste_jg'].query['collect_unit']) = $event)),
                  clearable: "",
                  placeholder: "请输入收运单位"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_136, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_waste_jg'].query['destination'],
                  "onUpdate:modelValue": _cache[171] || (_cache[171] = $event => ((subState['lc_waste_jg'].query['destination']) = $event)),
                  clearable: "",
                  placeholder: "请输入去向"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_137, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_waste_jg'].query['disposal_type'],
                  "onUpdate:modelValue": _cache[172] || (_cache[172] = $event => ((subState['lc_waste_jg'].query['disposal_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择处置方式",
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
                  onClick: _cache[173] || (_cache[173] = $event => {runSubQuery('lc_waste_jg'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[305] || (_cache[305] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[174] || (_cache[174] = $event => (resetSubQuery('lc_waste_jg')))
                }, {
                  default: withCtx(() => [...(_cache[306] || (_cache[306] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_env_jg')
          ? (openBlock(), createElementBlock("div", _hoisted_139, [
              createElementVNode("div", _hoisted_140, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_env_jg'].query['check_date'],
                  "onUpdate:modelValue": _cache[175] || (_cache[175] = $event => ((subState['lc_env_jg'].query['check_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择检查日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_141, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_env_jg'].query['area'],
                  "onUpdate:modelValue": _cache[176] || (_cache[176] = $event => ((subState['lc_env_jg'].query['area']) = $event)),
                  clearable: "",
                  placeholder: "请选择检查区域",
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
                createVNode(_component_el_input, {
                  modelValue: subState['lc_env_jg'].query['check_item'],
                  "onUpdate:modelValue": _cache[177] || (_cache[177] = $event => ((subState['lc_env_jg'].query['check_item']) = $event)),
                  clearable: "",
                  placeholder: "请输入检查项"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_143, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_env_jg'].query['check_result'],
                  "onUpdate:modelValue": _cache[178] || (_cache[178] = $event => ((subState['lc_env_jg'].query['check_result']) = $event)),
                  clearable: "",
                  placeholder: "请选择检查结论",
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
              createElementVNode("div", _hoisted_144, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_env_jg'].query['rect_status'],
                  "onUpdate:modelValue": _cache[179] || (_cache[179] = $event => ((subState['lc_env_jg'].query['rect_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择整改状态",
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
              createElementVNode("div", _hoisted_145, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[180] || (_cache[180] = $event => {runSubQuery('lc_env_jg'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[307] || (_cache[307] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[181] || (_cache[181] = $event => (resetSubQuery('lc_env_jg')))
                }, {
                  default: withCtx(() => [...(_cache[308] || (_cache[308] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_equipment_jg')
          ? (openBlock(), createElementBlock("div", _hoisted_146, [
              createElementVNode("div", _hoisted_147, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_equipment_jg'].query['equip_name'],
                  "onUpdate:modelValue": _cache[182] || (_cache[182] = $event => ((subState['lc_equipment_jg'].query['equip_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入设备名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_148, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_equipment_jg'].query['equip_type'],
                  "onUpdate:modelValue": _cache[183] || (_cache[183] = $event => ((subState['lc_equipment_jg'].query['equip_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择设备类别",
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
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_equipment_jg'].query['next_maintain'],
                  "onUpdate:modelValue": _cache[184] || (_cache[184] = $event => ((subState['lc_equipment_jg'].query['next_maintain']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择下次保养",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_150, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_equipment_jg'].query['equip_status'],
                  "onUpdate:modelValue": _cache[185] || (_cache[185] = $event => ((subState['lc_equipment_jg'].query['equip_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择设备状态",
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
              createElementVNode("div", _hoisted_151, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[186] || (_cache[186] = $event => {runSubQuery('lc_equipment_jg'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[309] || (_cache[309] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[187] || (_cache[187] = $event => (resetSubQuery('lc_equipment_jg')))
                }, {
                  default: withCtx(() => [...(_cache[310] || (_cache[310] = [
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
      "onUpdate:modelValue": _cache[189] || (_cache[189] = $event => ((formOpen).value = $event)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-4b942dd9"]]);

export { Page, Page as default };
