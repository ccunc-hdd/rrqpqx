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
const _hoisted_99 = { class: "wb-btn-row" };
const _hoisted_100 = { key: 1 };
const _hoisted_101 = { class: "wb-tab-content wb-lr-right" };
const _hoisted_102 = { class: "wb-lr-right-head" };
const _hoisted_103 = { key: 1 };
const _hoisted_104 = {
  key: 0,
  class: "wb-advanced-body"
};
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
const _hoisted_123 = { class: "wb-advanced-actions" };
const _hoisted_124 = {
  key: 3,
  class: "wb-advanced-body"
};
const _hoisted_125 = { class: "wb-advanced-item" };
const _hoisted_126 = { class: "wb-advanced-item" };
const _hoisted_127 = { class: "wb-advanced-item" };
const _hoisted_128 = { class: "wb-advanced-actions" };
const _hoisted_129 = {
  key: 4,
  class: "wb-advanced-body"
};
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
const _hoisted_140 = { class: "wb-advanced-actions" };
const _hoisted_141 = {
  key: 6,
  class: "wb-advanced-body"
};
const _hoisted_142 = { class: "wb-advanced-item" };
const _hoisted_143 = { class: "wb-advanced-item" };
const _hoisted_144 = { class: "wb-advanced-item" };
const _hoisted_145 = { class: "wb-advanced-actions" };
const workbenchName = '共治公示工作台';
const mainTableName = 'lc_public_info_gz';
const mainModelId = '372699970983301120';
const leftTableName = "lc_complaint_gz";
const leftModuleName = "投诉举报";
const leftListServiceCode = "";
const rightTableName = "lc_survey_gz";
const rightModuleName = "满意度调查";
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
const lc_complaint_gz_sourceOptions = ref([]);
const lc_complaint_gz_anonymousOptions = ref([]);
const lc_complaint_gz_handle_statusOptions = ref([]);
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
const activeNode = ref("lc_public_info_gz");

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
  const v = cellText("lc_public_info_gz", "column_name", "select", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_public_info_gz" || k === "集中用餐公示" || k === "372699970983301120") return { tableName: "lc_public_info_gz", moduleName: "集中用餐公示", id: "372699970983301120", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_dining_plan_gz" || k === "陪餐排班" || k === "372699969129418752") return { tableName: "lc_dining_plan_gz", moduleName: "陪餐排班", id: "372699969129418752", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_dining_record_gz" || k === "陪餐记录" || k === "372699969586597888") return { tableName: "lc_dining_record_gz", moduleName: "陪餐记录", id: "372699969586597888", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_open_day_gz" || k === "开放日" || k === "372699970052165632") return { tableName: "lc_open_day_gz", moduleName: "开放日", id: "372699970052165632", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_committee_gz" || k === "膳食委员会" || k === "372699970517733376") return { tableName: "lc_committee_gz", moduleName: "膳食委员会", id: "372699970517733376", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_volunteer_gz" || k === "学生监督员" || k === "372699972417753088") return { tableName: "lc_volunteer_gz", moduleName: "学生监督员", id: "372699972417753088", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_survey_gz" || k === "满意度调查" || k === "372699971918630912") return { tableName: "lc_survey_gz", moduleName: "满意度调查", id: "372699971918630912", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_public_info_gz") return "cat_372700015698776064"
  if (k === "lc_public_info_gz") return "cat_372700015698776064"
  if (k === "集中用餐公示") return "cat_372700015698776064"
  if (k === "集中用餐公示") return "cat_372700015698776064"
  if (k === "lc_dining_plan_gz") return "cat_372700015698776065"
  if (k === "lc_dining_plan_gz") return "cat_372700015698776065"
  if (k === "陪餐排班") return "cat_372700015698776065"
  if (k === "陪餐排班") return "cat_372700015698776065"
  if (k === "lc_dining_record_gz") return "cat_372700015698776065"
  if (k === "lc_dining_record_gz") return "cat_372700015698776065"
  if (k === "陪餐记录") return "cat_372700015698776065"
  if (k === "陪餐记录") return "cat_372700015698776065"
  if (k === "lc_open_day_gz") return "cat_372700015698776065"
  if (k === "lc_open_day_gz") return "cat_372700015698776065"
  if (k === "开放日") return "cat_372700015698776065"
  if (k === "开放日") return "cat_372700015698776065"
  if (k === "lc_committee_gz") return "cat_372700015702970368"
  if (k === "lc_committee_gz") return "cat_372700015702970368"
  if (k === "膳食委员会") return "cat_372700015702970368"
  if (k === "膳食委员会") return "cat_372700015702970368"
  if (k === "lc_volunteer_gz") return "cat_372700015702970368"
  if (k === "lc_volunteer_gz") return "cat_372700015702970368"
  if (k === "学生监督员") return "cat_372700015702970368"
  if (k === "学生监督员") return "cat_372700015702970368"
  if (k === "lc_survey_gz") return "cat_372700015702970369"
  if (k === "lc_survey_gz") return "cat_372700015702970369"
  if (k === "满意度调查") return "cat_372700015702970369"
  if (k === "满意度调查") return "cat_372700015702970369"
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
    loadPermForModel("372699970983301120", "lc_public_info_gz"),
    loadPermForModel("372699969129418752", "lc_dining_plan_gz"),
    loadPermForModel("372699969586597888", "lc_dining_record_gz"),
    loadPermForModel("372699970052165632", "lc_open_day_gz"),
    loadPermForModel("372699970517733376", "lc_committee_gz"),
    loadPermForModel("372699972417753088", "lc_volunteer_gz"),
    loadPermForModel("372699971918630912", "lc_survey_gz"),
    loadPermForModel("372699971436285952", "lc_complaint_gz"),
    loadPermForModel("372699971918630912", "lc_survey_gz")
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
    const data = await metadataStore.getCategoryTree("lc_public_info_gz_column_name", appId.value);
    fieldOptions["lc_public_info_gz.column_name"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_public_info_gz.column_name"] = [];
  }
  fieldOptions["lc_public_info_gz.channel"] = parseTextOptions("学校网站:学校网站,公众号:公众号,公示屏:公示屏,家长端:家长端");
  fieldOptions["lc_public_info_gz.publish_status"] = parseTextOptions("待维护:待维护,已发布:已发布,已更新:已更新,超期提示:超期提示");
  fieldOptions["lc_dining_plan_gz.meal_time"] = parseTextOptions("早餐:早餐,午餐:午餐,晚餐:晚餐");
  fieldOptions["lc_dining_plan_gz.duty"] = parseTextOptions("校长:校长,副校长:副校长,书记:书记,园长:园长,其他校级领导:其他校级领导");
  fieldOptions["lc_dining_plan_gz.plan_status"] = parseTextOptions("待排班:待排班,已排班:已排班,已陪餐:已陪餐,已闭环:已闭环");
  fieldOptions["lc_dining_record_gz.meal_time"] = parseTextOptions("早餐:早餐,午餐:午餐,晚餐:晚餐");
  fieldOptions["lc_dining_record_gz.record_status"] = parseTextOptions("待提交:待提交,已提交:已提交,问题已闭环:问题已闭环");
  fieldOptions["lc_open_day_gz.session_status"] = parseTextOptions("待报名:待报名,报名中:报名中,已结束:已结束");
  try {
    const data = await metadataStore.getCategoryTree("lc_committee_gz_member_role", appId.value);
    fieldOptions["lc_committee_gz.member_role"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_committee_gz.member_role"] = [];
  }
  fieldOptions["lc_committee_gz.implement_status"] = parseTextOptions("待征集:待征集,会议中:会议中,已决议:已决议,已落实:已落实");
  fieldOptions["lc_volunteer_gz.duty_status"] = parseTextOptions("待组建:待组建,在岗:在岗,已离任:已离任");
  fieldOptions["lc_complaint_gz.source"] = parseTextOptions("小程序:小程序,二维码:二维码,电话:电话,意见箱:意见箱");
  fieldOptions["lc_complaint_gz.anonymous"] = parseTextOptions("是:是,否:否");
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  lc_complaint_gz_sourceOptions.value = [{"id":"小程序","label":"小程序","name":"小程序"},{"id":"二维码","label":"二维码","name":"二维码"},{"id":"电话","label":"电话","name":"电话"},{"id":"意见箱","label":"意见箱","name":"意见箱"}];
  lc_complaint_gz_anonymousOptions.value = [{"id":"是","label":"是","name":"是"},{"id":"否","label":"否","name":"否"}];
  lc_complaint_gz_handle_statusOptions.value = [{"id":"待受理","label":"待受理","name":"待受理"},{"id":"办理中","label":"办理中","name":"办理中"},{"id":"已回复","label":"已回复","name":"已回复"},{"id":"已归档","label":"已归档","name":"已归档"}];
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_dining_record_gz") {

    {
      const v = form["dining_photo"];
      if (typeof v === 'string' && v) {
        try { form["dining_photo"] = JSON.parse(v); } catch (e) { form["dining_photo"] = []; }
      } else if (!v) {
        form["dining_photo"] = [];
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

subState["lc_public_info_gz"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_public_info_gz"] = [];
subState["lc_dining_plan_gz"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_dining_plan_gz"] = [];
subState["lc_dining_record_gz"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_dining_record_gz"] = [];
subState["lc_open_day_gz"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_open_day_gz"] = [];
subState["lc_committee_gz"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_committee_gz"] = [];
subState["lc_volunteer_gz"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_volunteer_gz"] = [];
subState["lc_survey_gz"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_survey_gz"] = [];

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
  return "lc_public_info_gz"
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
  expandedGroups["cat_372700015698776064"] = true;
  expandedGroups["cat_372700015698776065"] = true;
  expandedGroups["cat_372700015702970368"] = true;
  expandedGroups["cat_372700015702970369"] = true;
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
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_input = resolveComponent("el-input");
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
                _cache[180] || (_cache[180] = createElementVNode("span", { class: "wb-info-label" }, "发布渠道：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_public_info_gz", "channel", "select", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[181] || (_cache[181] = createElementVNode("span", { class: "wb-info-label" }, "发布日期：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_public_info_gz", "publish_date", "date-picker", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[182] || (_cache[182] = createElementVNode("span", { class: "wb-info-label" }, "查阅量：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_public_info_gz", "view_count", "input-number", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[183] || (_cache[183] = createElementVNode("span", { class: "wb-info-label" }, "公示状态：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_public_info_gz", "publish_status", "select", mainRecord.value)), 1)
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
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372700015698776064'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_372700015698776064')))
              }, [
                _cache[184] || (_cache[184] = createElementVNode("span", null, "公示", -1)),
                createElementVNode("span", _hoisted_16, toDisplayString(expandedGroups['cat_372700015698776064'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_17, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_public_info_gz' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_public_info_gz')))
                }, [...(_cache[185] || (_cache[185] = [
                  createElementVNode("span", null, "集中用餐公示", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372700015698776064'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372700015698776065'] !== false }]),
                onClick: _cache[2] || (_cache[2] = $event => (toggleGroup('cat_372700015698776065')))
              }, [
                _cache[186] || (_cache[186] = createElementVNode("span", null, "参与共治", -1)),
                createElementVNode("span", _hoisted_19, toDisplayString(expandedGroups['cat_372700015698776065'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_20, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_dining_plan_gz' }]),
                  onClick: _cache[3] || (_cache[3] = $event => (selectNavNode('lc_dining_plan_gz')))
                }, [...(_cache[187] || (_cache[187] = [
                  createElementVNode("span", null, "陪餐排班", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_dining_record_gz' }]),
                  onClick: _cache[4] || (_cache[4] = $event => (selectNavNode('lc_dining_record_gz')))
                }, [...(_cache[188] || (_cache[188] = [
                  createElementVNode("span", null, "陪餐记录", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_open_day_gz' }]),
                  onClick: _cache[5] || (_cache[5] = $event => (selectNavNode('lc_open_day_gz')))
                }, [...(_cache[189] || (_cache[189] = [
                  createElementVNode("span", null, "开放日", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372700015698776065'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372700015702970368'] !== false }]),
                onClick: _cache[6] || (_cache[6] = $event => (toggleGroup('cat_372700015702970368')))
              }, [
                _cache[190] || (_cache[190] = createElementVNode("span", null, "议事与监督", -1)),
                createElementVNode("span", _hoisted_22, toDisplayString(expandedGroups['cat_372700015702970368'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_23, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_committee_gz' }]),
                  onClick: _cache[7] || (_cache[7] = $event => (selectNavNode('lc_committee_gz')))
                }, [...(_cache[191] || (_cache[191] = [
                  createElementVNode("span", null, "膳食委员会", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_volunteer_gz' }]),
                  onClick: _cache[8] || (_cache[8] = $event => (selectNavNode('lc_volunteer_gz')))
                }, [...(_cache[192] || (_cache[192] = [
                  createElementVNode("span", null, "学生监督员", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372700015702970368'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_24, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372700015702970369'] !== false }]),
                onClick: _cache[9] || (_cache[9] = $event => (toggleGroup('cat_372700015702970369')))
              }, [
                _cache[193] || (_cache[193] = createElementVNode("span", null, "反馈", -1)),
                createElementVNode("span", _hoisted_25, toDisplayString(expandedGroups['cat_372700015702970369'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_26, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_survey_gz' }]),
                  onClick: _cache[10] || (_cache[10] = $event => (selectNavNode('lc_survey_gz')))
                }, [...(_cache[194] || (_cache[194] = [
                  createElementVNode("span", null, "满意度调查", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372700015702970369'] !== false]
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
                  _cache[195] || (_cache[195] = createElementVNode("span", null, "投诉举报", -1))
                ]),
                (modelPerms['lc_complaint_gz']?.canAdd === 1)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      type: "primary",
                      size: "small",
                      onClick: _cache[11] || (_cache[11] = $event => (openEditor('left', null)))
                    }, {
                      default: withCtx(() => [...(_cache[196] || (_cache[196] = [
                        createTextVNode(" 添加投诉举报 ", -1)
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
                      (modelPerms['lc_complaint_gz']?.canEdit === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            link: "",
                            type: "primary",
                            onClick: $event => (openEditor('left', row, null, 'edit'))
                          }, {
                            default: withCtx(() => [...(_cache[197] || (_cache[197] = [
                              createTextVNode("编辑", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true),
                      (modelPerms['lc_complaint_gz']?.canDelete === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 1,
                            link: "",
                            type: "danger",
                            onClick: $event => (removeLeftRow(row))
                          }, {
                            default: withCtx(() => [...(_cache[198] || (_cache[198] = [
                              createTextVNode("删除", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_32, [
                      createElementVNode("div", {
                        class: "wb-left-card-title",
                        title: (row && row['complaint_no'] != null ? row['complaint_no'] : '')
                      }, toDisplayString((row && row['complaint_no'] != null ? row['complaint_no'] : '') || '-'), 9, _hoisted_33)
                    ]),
                    createElementVNode("div", _hoisted_34, [
                      createElementVNode("span", {
                        class: normalizeClass(["wb-left-card-tag", leftCardTagClass((row && row['source'] != null ? row['source'] : ''))])
                      }, toDisplayString((row && row['source'] != null ? row['source'] : '')), 3),
                      createElementVNode("span", _hoisted_35, toDisplayString(leftCardProgress((row && row['complainant'] != null ? row['complainant'] : ''))), 1)
                    ]),
                    createElementVNode("div", _hoisted_36, toDisplayString((row && row['target'] != null ? row['target'] : '')), 1),
                    createElementVNode("div", _hoisted_37, toDisplayString((row && row['anonymous'] != null ? row['anonymous'] : '')), 1),
                    createElementVNode("div", _hoisted_38, toDisplayString((row && row['limit_days'] != null ? row['limit_days'] : '')), 1)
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
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_public_info_gz'].query['column_name'],
                        "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((subState['lc_public_info_gz'].query['column_name']) = $event)),
                        clearable: "",
                        placeholder: "请选择公示栏目",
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
                    createElementVNode("div", _hoisted_44, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_public_info_gz'].query['channel'],
                        "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((subState['lc_public_info_gz'].query['channel']) = $event)),
                        clearable: "",
                        placeholder: "请选择发布渠道",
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
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_public_info_gz'].query['publish_date'],
                        "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((subState['lc_public_info_gz'].query['publish_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择发布日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_46, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_public_info_gz'].query['publish_status'],
                        "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((subState['lc_public_info_gz'].query['publish_status']) = $event)),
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
                    ])
                  ]),
                  createElementVNode("div", _hoisted_47, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[18] || (_cache[18] = $event => (runSubQuery('lc_public_info_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[199] || (_cache[199] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[19] || (_cache[19] = $event => (resetSubQuery('lc_public_info_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[200] || (_cache[200] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[20] || (_cache[20] = $event => (openAdvancedQuery('lc_public_info_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[201] || (_cache[201] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_public_info_gz']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[21] || (_cache[21] = $event => (openEditor('sub', null, 'lc_public_info_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[202] || (_cache[202] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_public_info_gz']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_public_info_gz'),
                          onClick: _cache[22] || (_cache[22] = $event => (editSelected('lc_public_info_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[203] || (_cache[203] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_public_info_gz']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_public_info_gz'),
                          onClick: _cache[23] || (_cache[23] = $event => (removeSelected('lc_public_info_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[204] || (_cache[204] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_public_info_gz']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_public_info_gz'),
                          onClick: _cache[24] || (_cache[24] = $event => (viewSelected('lc_public_info_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[205] || (_cache[205] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_public_info_gz']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[25] || (_cache[25] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[206] || (_cache[206] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_public_info_gz']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[26] || (_cache[26] = $event => (exportSubList('lc_public_info_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[207] || (_cache[207] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_public_info_gz']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[27] || (_cache[27] = rows => onSubSelectionChange('lc_public_info_gz', rows))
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
                      label: "公示栏目",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_public_info_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_public_info_gz', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_public_info_gz", "column_name", "select", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_48, toDisplayString(cellText("lc_public_info_gz", "column_name", "select", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "发布渠道",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_public_info_gz", "channel", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "发布日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_public_info_gz", "publish_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "查阅量",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_public_info_gz", "view_count", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "公示状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_public_info_gz", "publish_status", "select", row)), 1)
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
                        (modelPerms['lc_public_info_gz']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_public_info_gz', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[208] || (_cache[208] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_public_info_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_public_info_gz', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[209] || (_cache[209] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_public_info_gz']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_public_info_gz', row.id, () => loadSubList('lc_public_info_gz')))
                            }, {
                              default: withCtx(() => [...(_cache[210] || (_cache[210] = [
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
                  [_directive_loading, subState['lc_public_info_gz']?.loading]
                ]),
                ((subState['lc_public_info_gz']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_public_info_gz'].total,
                      "current-page": subState['lc_public_info_gz'].page,
                      "onUpdate:currentPage": _cache[28] || (_cache[28] = $event => ((subState['lc_public_info_gz'].page) = $event)),
                      "page-size": subState['lc_public_info_gz'].pageSize,
                      onCurrentChange: _cache[29] || (_cache[29] = () => loadSubList('lc_public_info_gz'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_public_info_gz']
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
                        modelValue: subState['lc_dining_plan_gz'].query['week_no'],
                        "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((subState['lc_dining_plan_gz'].query['week_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入周次",
                        onKeyup: _cache[31] || (_cache[31] = withKeys($event => (runSubQuery('lc_dining_plan_gz')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_53, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_dining_plan_gz'].query['dining_date'],
                        "onUpdate:modelValue": _cache[32] || (_cache[32] = $event => ((subState['lc_dining_plan_gz'].query['dining_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择陪餐日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_54, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_dining_plan_gz'].query['meal_time'],
                        "onUpdate:modelValue": _cache[33] || (_cache[33] = $event => ((subState['lc_dining_plan_gz'].query['meal_time']) = $event)),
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
                    createElementVNode("div", _hoisted_55, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_dining_plan_gz'].query['diner'],
                        "onUpdate:modelValue": _cache[34] || (_cache[34] = $event => ((subState['lc_dining_plan_gz'].query['diner']) = $event)),
                        clearable: "",
                        placeholder: "请输入陪餐人",
                        onKeyup: _cache[35] || (_cache[35] = withKeys($event => (runSubQuery('lc_dining_plan_gz')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_56, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[36] || (_cache[36] = $event => (runSubQuery('lc_dining_plan_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[211] || (_cache[211] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[37] || (_cache[37] = $event => (resetSubQuery('lc_dining_plan_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[212] || (_cache[212] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[38] || (_cache[38] = $event => (openAdvancedQuery('lc_dining_plan_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[213] || (_cache[213] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_dining_plan_gz']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[39] || (_cache[39] = $event => (openEditor('sub', null, 'lc_dining_plan_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[214] || (_cache[214] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_dining_plan_gz']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_dining_plan_gz'),
                          onClick: _cache[40] || (_cache[40] = $event => (editSelected('lc_dining_plan_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[215] || (_cache[215] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_dining_plan_gz']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_dining_plan_gz'),
                          onClick: _cache[41] || (_cache[41] = $event => (removeSelected('lc_dining_plan_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[216] || (_cache[216] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_dining_plan_gz']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_dining_plan_gz'),
                          onClick: _cache[42] || (_cache[42] = $event => (viewSelected('lc_dining_plan_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[217] || (_cache[217] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_dining_plan_gz']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[43] || (_cache[43] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[218] || (_cache[218] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_dining_plan_gz']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[44] || (_cache[44] = $event => (exportSubList('lc_dining_plan_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[219] || (_cache[219] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_dining_plan_gz']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[45] || (_cache[45] = rows => onSubSelectionChange('lc_dining_plan_gz', rows))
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
                      label: "周次",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_dining_plan_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_dining_plan_gz', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_dining_plan_gz", "week_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_57, toDisplayString(cellText("lc_dining_plan_gz", "week_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "陪餐日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_dining_plan_gz", "dining_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "餐次",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_dining_plan_gz", "meal_time", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "陪餐人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_dining_plan_gz", "diner", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "职务",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_dining_plan_gz", "duty", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "排班状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_dining_plan_gz", "plan_status", "select", row)), 1)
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
                        (modelPerms['lc_dining_plan_gz']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_dining_plan_gz', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[220] || (_cache[220] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_dining_plan_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_dining_plan_gz', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[221] || (_cache[221] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_dining_plan_gz']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_dining_plan_gz', row.id, () => loadSubList('lc_dining_plan_gz')))
                            }, {
                              default: withCtx(() => [...(_cache[222] || (_cache[222] = [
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
                  [_directive_loading, subState['lc_dining_plan_gz']?.loading]
                ]),
                ((subState['lc_dining_plan_gz']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_dining_plan_gz'].total,
                      "current-page": subState['lc_dining_plan_gz'].page,
                      "onUpdate:currentPage": _cache[46] || (_cache[46] = $event => ((subState['lc_dining_plan_gz'].page) = $event)),
                      "page-size": subState['lc_dining_plan_gz'].pageSize,
                      onCurrentChange: _cache[47] || (_cache[47] = () => loadSubList('lc_dining_plan_gz'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_dining_plan_gz']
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
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_dining_record_gz'].query['dining_date'],
                        "onUpdate:modelValue": _cache[48] || (_cache[48] = $event => ((subState['lc_dining_record_gz'].query['dining_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择陪餐日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_62, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_dining_record_gz'].query['meal_time'],
                        "onUpdate:modelValue": _cache[49] || (_cache[49] = $event => ((subState['lc_dining_record_gz'].query['meal_time']) = $event)),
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
                    createElementVNode("div", _hoisted_63, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_dining_record_gz'].query['diner'],
                        "onUpdate:modelValue": _cache[50] || (_cache[50] = $event => ((subState['lc_dining_record_gz'].query['diner']) = $event)),
                        clearable: "",
                        placeholder: "请输入陪餐人",
                        onKeyup: _cache[51] || (_cache[51] = withKeys($event => (runSubQuery('lc_dining_record_gz')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_64, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_dining_record_gz'].query['record_status'],
                        "onUpdate:modelValue": _cache[52] || (_cache[52] = $event => ((subState['lc_dining_record_gz'].query['record_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择记录状态",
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
                      onClick: _cache[53] || (_cache[53] = $event => (runSubQuery('lc_dining_record_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[223] || (_cache[223] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[54] || (_cache[54] = $event => (resetSubQuery('lc_dining_record_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[224] || (_cache[224] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[55] || (_cache[55] = $event => (openAdvancedQuery('lc_dining_record_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[225] || (_cache[225] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_dining_record_gz']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[56] || (_cache[56] = $event => (openEditor('sub', null, 'lc_dining_record_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[226] || (_cache[226] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_dining_record_gz']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_dining_record_gz'),
                          onClick: _cache[57] || (_cache[57] = $event => (editSelected('lc_dining_record_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[227] || (_cache[227] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_dining_record_gz']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_dining_record_gz'),
                          onClick: _cache[58] || (_cache[58] = $event => (removeSelected('lc_dining_record_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[228] || (_cache[228] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_dining_record_gz']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_dining_record_gz'),
                          onClick: _cache[59] || (_cache[59] = $event => (viewSelected('lc_dining_record_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[229] || (_cache[229] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_dining_record_gz']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[60] || (_cache[60] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[230] || (_cache[230] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_dining_record_gz']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[61] || (_cache[61] = $event => (exportSubList('lc_dining_record_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[231] || (_cache[231] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_dining_record_gz']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[62] || (_cache[62] = rows => onSubSelectionChange('lc_dining_record_gz', rows))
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
                      label: "陪餐日期",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_dining_record_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_dining_record_gz', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_dining_record_gz", "dining_date", "date", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_66, toDisplayString(cellText("lc_dining_record_gz", "dining_date", "date", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "餐次",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_dining_record_gz", "meal_time", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "陪餐人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_dining_record_gz", "diner", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "菜品评价",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_dining_record_gz", "dish_score", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "卫生评价",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_dining_record_gz", "hygiene_score", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "记录状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_dining_record_gz", "record_status", "select", row)), 1)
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
                        (modelPerms['lc_dining_record_gz']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_dining_record_gz', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[232] || (_cache[232] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_dining_record_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_dining_record_gz', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[233] || (_cache[233] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_dining_record_gz']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_dining_record_gz', row.id, () => loadSubList('lc_dining_record_gz')))
                            }, {
                              default: withCtx(() => [...(_cache[234] || (_cache[234] = [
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
                  [_directive_loading, subState['lc_dining_record_gz']?.loading]
                ]),
                ((subState['lc_dining_record_gz']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_dining_record_gz'].total,
                      "current-page": subState['lc_dining_record_gz'].page,
                      "onUpdate:currentPage": _cache[63] || (_cache[63] = $event => ((subState['lc_dining_record_gz'].page) = $event)),
                      "page-size": subState['lc_dining_record_gz'].pageSize,
                      onCurrentChange: _cache[64] || (_cache[64] = () => loadSubList('lc_dining_record_gz'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_dining_record_gz']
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
                        modelValue: subState['lc_open_day_gz'].query['session_name'],
                        "onUpdate:modelValue": _cache[65] || (_cache[65] = $event => ((subState['lc_open_day_gz'].query['session_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入场次名称",
                        onKeyup: _cache[66] || (_cache[66] = withKeys($event => (runSubQuery('lc_open_day_gz')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_71, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_open_day_gz'].query['open_date'],
                        "onUpdate:modelValue": _cache[67] || (_cache[67] = $event => ((subState['lc_open_day_gz'].query['open_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择开放日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_72, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_open_day_gz'].query['session_status'],
                        "onUpdate:modelValue": _cache[68] || (_cache[68] = $event => ((subState['lc_open_day_gz'].query['session_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择场次状态",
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
                      onClick: _cache[69] || (_cache[69] = $event => (runSubQuery('lc_open_day_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[235] || (_cache[235] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[70] || (_cache[70] = $event => (resetSubQuery('lc_open_day_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[236] || (_cache[236] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[71] || (_cache[71] = $event => (openAdvancedQuery('lc_open_day_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[237] || (_cache[237] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_open_day_gz']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[72] || (_cache[72] = $event => (openEditor('sub', null, 'lc_open_day_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[238] || (_cache[238] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_open_day_gz']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_open_day_gz'),
                          onClick: _cache[73] || (_cache[73] = $event => (editSelected('lc_open_day_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[239] || (_cache[239] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_open_day_gz']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_open_day_gz'),
                          onClick: _cache[74] || (_cache[74] = $event => (removeSelected('lc_open_day_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[240] || (_cache[240] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_open_day_gz']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_open_day_gz'),
                          onClick: _cache[75] || (_cache[75] = $event => (viewSelected('lc_open_day_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[241] || (_cache[241] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_open_day_gz']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[76] || (_cache[76] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[242] || (_cache[242] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_open_day_gz']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[77] || (_cache[77] = $event => (exportSubList('lc_open_day_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[243] || (_cache[243] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_open_day_gz']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[78] || (_cache[78] = rows => onSubSelectionChange('lc_open_day_gz', rows))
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
                      label: "场次名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_open_day_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_open_day_gz', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_open_day_gz", "session_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_74, toDisplayString(cellText("lc_open_day_gz", "session_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "开放日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_open_day_gz", "open_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "名额",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_open_day_gz", "quota", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "报名条件",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_open_day_gz", "condition", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "已报名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_open_day_gz", "signup_cnt", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "场次状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_open_day_gz", "session_status", "select", row)), 1)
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
                        (modelPerms['lc_open_day_gz']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_open_day_gz', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[244] || (_cache[244] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_open_day_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_open_day_gz', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[245] || (_cache[245] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_open_day_gz']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_open_day_gz', row.id, () => loadSubList('lc_open_day_gz')))
                            }, {
                              default: withCtx(() => [...(_cache[246] || (_cache[246] = [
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
                  [_directive_loading, subState['lc_open_day_gz']?.loading]
                ]),
                ((subState['lc_open_day_gz']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_open_day_gz'].total,
                      "current-page": subState['lc_open_day_gz'].page,
                      "onUpdate:currentPage": _cache[79] || (_cache[79] = $event => ((subState['lc_open_day_gz'].page) = $event)),
                      "page-size": subState['lc_open_day_gz'].pageSize,
                      onCurrentChange: _cache[80] || (_cache[80] = () => loadSubList('lc_open_day_gz'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_open_day_gz']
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
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_committee_gz'].query['member_name'],
                        "onUpdate:modelValue": _cache[81] || (_cache[81] = $event => ((subState['lc_committee_gz'].query['member_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入委员姓名",
                        onKeyup: _cache[82] || (_cache[82] = withKeys($event => (runSubQuery('lc_committee_gz')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_79, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_committee_gz'].query['member_role'],
                        "onUpdate:modelValue": _cache[83] || (_cache[83] = $event => ((subState['lc_committee_gz'].query['member_role']) = $event)),
                        clearable: "",
                        placeholder: "请选择委员身份",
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
                    createElementVNode("div", _hoisted_80, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_committee_gz'].query['meeting_date'],
                        "onUpdate:modelValue": _cache[84] || (_cache[84] = $event => ((subState['lc_committee_gz'].query['meeting_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择会议日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_81, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_committee_gz'].query['implement_status'],
                        "onUpdate:modelValue": _cache[85] || (_cache[85] = $event => ((subState['lc_committee_gz'].query['implement_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择落实状态",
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
                  createElementVNode("div", _hoisted_82, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[86] || (_cache[86] = $event => (runSubQuery('lc_committee_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[247] || (_cache[247] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[87] || (_cache[87] = $event => (resetSubQuery('lc_committee_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[248] || (_cache[248] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[88] || (_cache[88] = $event => (openAdvancedQuery('lc_committee_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[249] || (_cache[249] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_committee_gz']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[89] || (_cache[89] = $event => (openEditor('sub', null, 'lc_committee_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[250] || (_cache[250] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_committee_gz']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_committee_gz'),
                          onClick: _cache[90] || (_cache[90] = $event => (editSelected('lc_committee_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[251] || (_cache[251] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_committee_gz']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_committee_gz'),
                          onClick: _cache[91] || (_cache[91] = $event => (removeSelected('lc_committee_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[252] || (_cache[252] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_committee_gz']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_committee_gz'),
                          onClick: _cache[92] || (_cache[92] = $event => (viewSelected('lc_committee_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[253] || (_cache[253] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_committee_gz']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[93] || (_cache[93] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[254] || (_cache[254] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_committee_gz']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[94] || (_cache[94] = $event => (exportSubList('lc_committee_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[255] || (_cache[255] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_committee_gz']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[95] || (_cache[95] = rows => onSubSelectionChange('lc_committee_gz', rows))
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
                      label: "委员姓名",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_committee_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_committee_gz', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_committee_gz", "member_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_83, toDisplayString(cellText("lc_committee_gz", "member_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "委员身份",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_committee_gz", "member_role", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "任期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_committee_gz", "term_range", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "分工",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_committee_gz", "duty_desc", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "会议日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_committee_gz", "meeting_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "落实状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_committee_gz", "implement_status", "select", row)), 1)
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
                        (modelPerms['lc_committee_gz']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_committee_gz', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[256] || (_cache[256] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_committee_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_committee_gz', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[257] || (_cache[257] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_committee_gz']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_committee_gz', row.id, () => loadSubList('lc_committee_gz')))
                            }, {
                              default: withCtx(() => [...(_cache[258] || (_cache[258] = [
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
                  [_directive_loading, subState['lc_committee_gz']?.loading]
                ]),
                ((subState['lc_committee_gz']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_committee_gz'].total,
                      "current-page": subState['lc_committee_gz'].page,
                      "onUpdate:currentPage": _cache[96] || (_cache[96] = $event => ((subState['lc_committee_gz'].page) = $event)),
                      "page-size": subState['lc_committee_gz'].pageSize,
                      onCurrentChange: _cache[97] || (_cache[97] = () => loadSubList('lc_committee_gz'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_committee_gz']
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
                        modelValue: subState['lc_volunteer_gz'].query['student_name'],
                        "onUpdate:modelValue": _cache[98] || (_cache[98] = $event => ((subState['lc_volunteer_gz'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[99] || (_cache[99] = withKeys($event => (runSubQuery('lc_volunteer_gz')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_88, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_volunteer_gz'].query['class_name'],
                        "onUpdate:modelValue": _cache[100] || (_cache[100] = $event => ((subState['lc_volunteer_gz'].query['class_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入班级",
                        onKeyup: _cache[101] || (_cache[101] = withKeys($event => (runSubQuery('lc_volunteer_gz')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_89, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_volunteer_gz'].query['term_range'],
                        "onUpdate:modelValue": _cache[102] || (_cache[102] = $event => ((subState['lc_volunteer_gz'].query['term_range']) = $event)),
                        clearable: "",
                        placeholder: "请输入任期",
                        onKeyup: _cache[103] || (_cache[103] = withKeys($event => (runSubQuery('lc_volunteer_gz')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_90, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_volunteer_gz'].query['duty_status'],
                        "onUpdate:modelValue": _cache[104] || (_cache[104] = $event => ((subState['lc_volunteer_gz'].query['duty_status']) = $event)),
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
                  createElementVNode("div", _hoisted_91, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[105] || (_cache[105] = $event => (runSubQuery('lc_volunteer_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[259] || (_cache[259] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[106] || (_cache[106] = $event => (resetSubQuery('lc_volunteer_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[260] || (_cache[260] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[107] || (_cache[107] = $event => (openAdvancedQuery('lc_volunteer_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[261] || (_cache[261] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_volunteer_gz']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[108] || (_cache[108] = $event => (openEditor('sub', null, 'lc_volunteer_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[262] || (_cache[262] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_volunteer_gz']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_volunteer_gz'),
                          onClick: _cache[109] || (_cache[109] = $event => (editSelected('lc_volunteer_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[263] || (_cache[263] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_volunteer_gz']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_volunteer_gz'),
                          onClick: _cache[110] || (_cache[110] = $event => (removeSelected('lc_volunteer_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[264] || (_cache[264] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_volunteer_gz']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_volunteer_gz'),
                          onClick: _cache[111] || (_cache[111] = $event => (viewSelected('lc_volunteer_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[265] || (_cache[265] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_volunteer_gz']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[112] || (_cache[112] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[266] || (_cache[266] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_volunteer_gz']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[113] || (_cache[113] = $event => (exportSubList('lc_volunteer_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[267] || (_cache[267] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_volunteer_gz']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[114] || (_cache[114] = rows => onSubSelectionChange('lc_volunteer_gz', rows))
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
                        (modelPerms['lc_volunteer_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_volunteer_gz', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_volunteer_gz", "student_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_92, toDisplayString(cellText("lc_volunteer_gz", "student_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "班级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_volunteer_gz", "class_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "职责",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_volunteer_gz", "duty_desc", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "任期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_volunteer_gz", "term_range", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "在岗状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_volunteer_gz", "duty_status", "select", row)), 1)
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
                        (modelPerms['lc_volunteer_gz']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_volunteer_gz', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[268] || (_cache[268] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_volunteer_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_volunteer_gz', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[269] || (_cache[269] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_volunteer_gz']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_volunteer_gz', row.id, () => loadSubList('lc_volunteer_gz')))
                            }, {
                              default: withCtx(() => [...(_cache[270] || (_cache[270] = [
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
                  [_directive_loading, subState['lc_volunteer_gz']?.loading]
                ]),
                ((subState['lc_volunteer_gz']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_volunteer_gz'].total,
                      "current-page": subState['lc_volunteer_gz'].page,
                      "onUpdate:currentPage": _cache[115] || (_cache[115] = $event => ((subState['lc_volunteer_gz'].page) = $event)),
                      "page-size": subState['lc_volunteer_gz'].pageSize,
                      onCurrentChange: _cache[116] || (_cache[116] = () => loadSubList('lc_volunteer_gz'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_volunteer_gz']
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
                        modelValue: subState['lc_survey_gz'].query['term'],
                        "onUpdate:modelValue": _cache[117] || (_cache[117] = $event => ((subState['lc_survey_gz'].query['term']) = $event)),
                        clearable: "",
                        placeholder: "请输入学期",
                        onKeyup: _cache[118] || (_cache[118] = withKeys($event => (runSubQuery('lc_survey_gz')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_97, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_survey_gz'].query['total_score'],
                        "onUpdate:modelValue": _cache[119] || (_cache[119] = $event => ((subState['lc_survey_gz'].query['total_score']) = $event)),
                        clearable: "",
                        placeholder: "请输入综合得分",
                        onKeyup: _cache[120] || (_cache[120] = withKeys($event => (runSubQuery('lc_survey_gz')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_98, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_survey_gz'].query['survey_status'],
                        "onUpdate:modelValue": _cache[121] || (_cache[121] = $event => ((subState['lc_survey_gz'].query['survey_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择问卷状态",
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
                  createElementVNode("div", _hoisted_99, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[122] || (_cache[122] = $event => (runSubQuery('lc_survey_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[271] || (_cache[271] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[123] || (_cache[123] = $event => (resetSubQuery('lc_survey_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[272] || (_cache[272] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[124] || (_cache[124] = $event => (openAdvancedQuery('lc_survey_gz')))
                    }, {
                      default: withCtx(() => [...(_cache[273] || (_cache[273] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_survey_gz']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[125] || (_cache[125] = $event => (openEditor('sub', null, 'lc_survey_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[274] || (_cache[274] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_survey_gz']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_survey_gz'),
                          onClick: _cache[126] || (_cache[126] = $event => (editSelected('lc_survey_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[275] || (_cache[275] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_survey_gz']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_survey_gz'),
                          onClick: _cache[127] || (_cache[127] = $event => (removeSelected('lc_survey_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[276] || (_cache[276] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_survey_gz']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_survey_gz'),
                          onClick: _cache[128] || (_cache[128] = $event => (viewSelected('lc_survey_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[277] || (_cache[277] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_survey_gz']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[129] || (_cache[129] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[278] || (_cache[278] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_survey_gz']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[130] || (_cache[130] = $event => (exportSubList('lc_survey_gz')))
                        }, {
                          default: withCtx(() => [...(_cache[279] || (_cache[279] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_survey_gz']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[131] || (_cache[131] = rows => onSubSelectionChange('lc_survey_gz', rows))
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
                        (modelPerms['lc_survey_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_survey_gz', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_survey_gz", "term", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_100, toDisplayString(cellText("lc_survey_gz", "term", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "口味得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_survey_gz", "taste_score", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "营养得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_survey_gz", "nutrition_score", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "价格得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_survey_gz", "price_score", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "卫生得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_survey_gz", "hygiene_score", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "服务得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_survey_gz", "service_score", "number", row)), 1)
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
                        (modelPerms['lc_survey_gz']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_survey_gz', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[280] || (_cache[280] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_survey_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_survey_gz', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[281] || (_cache[281] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_survey_gz']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_survey_gz', row.id, () => loadSubList('lc_survey_gz')))
                            }, {
                              default: withCtx(() => [...(_cache[282] || (_cache[282] = [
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
                  [_directive_loading, subState['lc_survey_gz']?.loading]
                ]),
                ((subState['lc_survey_gz']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_survey_gz'].total,
                      "current-page": subState['lc_survey_gz'].page,
                      "onUpdate:currentPage": _cache[132] || (_cache[132] = $event => ((subState['lc_survey_gz'].page) = $event)),
                      "page-size": subState['lc_survey_gz'].pageSize,
                      onCurrentChange: _cache[133] || (_cache[133] = () => loadSubList('lc_survey_gz'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_survey_gz']
        ]),
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true),
        withDirectives(createElementVNode("div", _hoisted_101, [
          createElementVNode("div", _hoisted_102, [
            _cache[284] || (_cache[284] = createElementVNode("span", null, "满意度调查", -1)),
            (selectedLeftId.value && modelPerms['lc_survey_gz']?.canAdd === 1)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  type: "primary",
                  size: "small",
                  onClick: _cache[134] || (_cache[134] = $event => (openEditor('right', null)))
                }, {
                  default: withCtx(() => [...(_cache[283] || (_cache[283] = [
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
                      label: "学期",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_survey_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_survey_gz', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_survey_gz", "term", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_103, toDisplayString(cellText("lc_survey_gz", "term", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "口味得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_survey_gz", "taste_score", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "营养得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_survey_gz", "nutrition_score", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "价格得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_survey_gz", "price_score", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "卫生得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_survey_gz", "hygiene_score", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "服务得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_survey_gz", "service_score", "number", row)), 1)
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
                        (modelPerms['lc_survey_gz']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[285] || (_cache[285] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_survey_gz']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[286] || (_cache[286] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_survey_gz']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_survey_gz', row.id, loadRightList))
                            }, {
                              default: withCtx(() => [...(_cache[287] || (_cache[287] = [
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
                      "onUpdate:currentPage": _cache[135] || (_cache[135] = $event => ((rightPage).value = $event)),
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
      "onUpdate:modelValue": _cache[178] || (_cache[178] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_public_info_gz')
          ? (openBlock(), createElementBlock("div", _hoisted_104, [
              createElementVNode("div", _hoisted_105, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_public_info_gz'].query['column_name'],
                  "onUpdate:modelValue": _cache[136] || (_cache[136] = $event => ((subState['lc_public_info_gz'].query['column_name']) = $event)),
                  clearable: "",
                  placeholder: "请选择公示栏目",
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
                createVNode(_component_el_select, {
                  modelValue: subState['lc_public_info_gz'].query['channel'],
                  "onUpdate:modelValue": _cache[137] || (_cache[137] = $event => ((subState['lc_public_info_gz'].query['channel']) = $event)),
                  clearable: "",
                  placeholder: "请选择发布渠道",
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
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_public_info_gz'].query['publish_date'],
                  "onUpdate:modelValue": _cache[138] || (_cache[138] = $event => ((subState['lc_public_info_gz'].query['publish_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择发布日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_108, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_public_info_gz'].query['publish_status'],
                  "onUpdate:modelValue": _cache[139] || (_cache[139] = $event => ((subState['lc_public_info_gz'].query['publish_status']) = $event)),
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
              createElementVNode("div", _hoisted_109, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[140] || (_cache[140] = $event => {runSubQuery('lc_public_info_gz'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[288] || (_cache[288] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[141] || (_cache[141] = $event => (resetSubQuery('lc_public_info_gz')))
                }, {
                  default: withCtx(() => [...(_cache[289] || (_cache[289] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_dining_plan_gz')
          ? (openBlock(), createElementBlock("div", _hoisted_110, [
              createElementVNode("div", _hoisted_111, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_dining_plan_gz'].query['week_no'],
                  "onUpdate:modelValue": _cache[142] || (_cache[142] = $event => ((subState['lc_dining_plan_gz'].query['week_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入周次"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_112, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_dining_plan_gz'].query['dining_date'],
                  "onUpdate:modelValue": _cache[143] || (_cache[143] = $event => ((subState['lc_dining_plan_gz'].query['dining_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择陪餐日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_113, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_dining_plan_gz'].query['meal_time'],
                  "onUpdate:modelValue": _cache[144] || (_cache[144] = $event => ((subState['lc_dining_plan_gz'].query['meal_time']) = $event)),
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
              createElementVNode("div", _hoisted_114, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_dining_plan_gz'].query['diner'],
                  "onUpdate:modelValue": _cache[145] || (_cache[145] = $event => ((subState['lc_dining_plan_gz'].query['diner']) = $event)),
                  clearable: "",
                  placeholder: "请输入陪餐人"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_115, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_dining_plan_gz'].query['duty'],
                  "onUpdate:modelValue": _cache[146] || (_cache[146] = $event => ((subState['lc_dining_plan_gz'].query['duty']) = $event)),
                  clearable: "",
                  placeholder: "请选择职务",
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
                createVNode(_component_el_select, {
                  modelValue: subState['lc_dining_plan_gz'].query['plan_status'],
                  "onUpdate:modelValue": _cache[147] || (_cache[147] = $event => ((subState['lc_dining_plan_gz'].query['plan_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择排班状态",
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
                  onClick: _cache[148] || (_cache[148] = $event => {runSubQuery('lc_dining_plan_gz'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[290] || (_cache[290] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[149] || (_cache[149] = $event => (resetSubQuery('lc_dining_plan_gz')))
                }, {
                  default: withCtx(() => [...(_cache[291] || (_cache[291] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_dining_record_gz')
          ? (openBlock(), createElementBlock("div", _hoisted_118, [
              createElementVNode("div", _hoisted_119, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_dining_record_gz'].query['dining_date'],
                  "onUpdate:modelValue": _cache[150] || (_cache[150] = $event => ((subState['lc_dining_record_gz'].query['dining_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择陪餐日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_120, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_dining_record_gz'].query['meal_time'],
                  "onUpdate:modelValue": _cache[151] || (_cache[151] = $event => ((subState['lc_dining_record_gz'].query['meal_time']) = $event)),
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
              createElementVNode("div", _hoisted_121, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_dining_record_gz'].query['diner'],
                  "onUpdate:modelValue": _cache[152] || (_cache[152] = $event => ((subState['lc_dining_record_gz'].query['diner']) = $event)),
                  clearable: "",
                  placeholder: "请输入陪餐人"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_122, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_dining_record_gz'].query['record_status'],
                  "onUpdate:modelValue": _cache[153] || (_cache[153] = $event => ((subState['lc_dining_record_gz'].query['record_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择记录状态",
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
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[154] || (_cache[154] = $event => {runSubQuery('lc_dining_record_gz'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[292] || (_cache[292] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[155] || (_cache[155] = $event => (resetSubQuery('lc_dining_record_gz')))
                }, {
                  default: withCtx(() => [...(_cache[293] || (_cache[293] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_open_day_gz')
          ? (openBlock(), createElementBlock("div", _hoisted_124, [
              createElementVNode("div", _hoisted_125, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_open_day_gz'].query['session_name'],
                  "onUpdate:modelValue": _cache[156] || (_cache[156] = $event => ((subState['lc_open_day_gz'].query['session_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入场次名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_126, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_open_day_gz'].query['open_date'],
                  "onUpdate:modelValue": _cache[157] || (_cache[157] = $event => ((subState['lc_open_day_gz'].query['open_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择开放日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_127, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_open_day_gz'].query['session_status'],
                  "onUpdate:modelValue": _cache[158] || (_cache[158] = $event => ((subState['lc_open_day_gz'].query['session_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择场次状态",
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
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[159] || (_cache[159] = $event => {runSubQuery('lc_open_day_gz'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[294] || (_cache[294] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[160] || (_cache[160] = $event => (resetSubQuery('lc_open_day_gz')))
                }, {
                  default: withCtx(() => [...(_cache[295] || (_cache[295] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_committee_gz')
          ? (openBlock(), createElementBlock("div", _hoisted_129, [
              createElementVNode("div", _hoisted_130, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_committee_gz'].query['member_name'],
                  "onUpdate:modelValue": _cache[161] || (_cache[161] = $event => ((subState['lc_committee_gz'].query['member_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入委员姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_131, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_committee_gz'].query['member_role'],
                  "onUpdate:modelValue": _cache[162] || (_cache[162] = $event => ((subState['lc_committee_gz'].query['member_role']) = $event)),
                  clearable: "",
                  placeholder: "请选择委员身份",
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
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_committee_gz'].query['meeting_date'],
                  "onUpdate:modelValue": _cache[163] || (_cache[163] = $event => ((subState['lc_committee_gz'].query['meeting_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择会议日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_133, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_committee_gz'].query['implement_status'],
                  "onUpdate:modelValue": _cache[164] || (_cache[164] = $event => ((subState['lc_committee_gz'].query['implement_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择落实状态",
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
                  onClick: _cache[165] || (_cache[165] = $event => {runSubQuery('lc_committee_gz'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[296] || (_cache[296] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[166] || (_cache[166] = $event => (resetSubQuery('lc_committee_gz')))
                }, {
                  default: withCtx(() => [...(_cache[297] || (_cache[297] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_volunteer_gz')
          ? (openBlock(), createElementBlock("div", _hoisted_135, [
              createElementVNode("div", _hoisted_136, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_volunteer_gz'].query['student_name'],
                  "onUpdate:modelValue": _cache[167] || (_cache[167] = $event => ((subState['lc_volunteer_gz'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_137, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_volunteer_gz'].query['class_name'],
                  "onUpdate:modelValue": _cache[168] || (_cache[168] = $event => ((subState['lc_volunteer_gz'].query['class_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入班级"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_138, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_volunteer_gz'].query['term_range'],
                  "onUpdate:modelValue": _cache[169] || (_cache[169] = $event => ((subState['lc_volunteer_gz'].query['term_range']) = $event)),
                  clearable: "",
                  placeholder: "请输入任期"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_139, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_volunteer_gz'].query['duty_status'],
                  "onUpdate:modelValue": _cache[170] || (_cache[170] = $event => ((subState['lc_volunteer_gz'].query['duty_status']) = $event)),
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
              createElementVNode("div", _hoisted_140, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[171] || (_cache[171] = $event => {runSubQuery('lc_volunteer_gz'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[298] || (_cache[298] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[172] || (_cache[172] = $event => (resetSubQuery('lc_volunteer_gz')))
                }, {
                  default: withCtx(() => [...(_cache[299] || (_cache[299] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_survey_gz')
          ? (openBlock(), createElementBlock("div", _hoisted_141, [
              createElementVNode("div", _hoisted_142, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_survey_gz'].query['term'],
                  "onUpdate:modelValue": _cache[173] || (_cache[173] = $event => ((subState['lc_survey_gz'].query['term']) = $event)),
                  clearable: "",
                  placeholder: "请输入学期"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_143, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_survey_gz'].query['total_score'],
                  "onUpdate:modelValue": _cache[174] || (_cache[174] = $event => ((subState['lc_survey_gz'].query['total_score']) = $event)),
                  clearable: "",
                  placeholder: "请输入综合得分"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_144, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_survey_gz'].query['survey_status'],
                  "onUpdate:modelValue": _cache[175] || (_cache[175] = $event => ((subState['lc_survey_gz'].query['survey_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择问卷状态",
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
                  onClick: _cache[176] || (_cache[176] = $event => {runSubQuery('lc_survey_gz'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[300] || (_cache[300] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[177] || (_cache[177] = $event => (resetSubQuery('lc_survey_gz')))
                }, {
                  default: withCtx(() => [...(_cache[301] || (_cache[301] = [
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
      "onUpdate:modelValue": _cache[179] || (_cache[179] = $event => ((formOpen).value = $event)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-2bfe4571"]]);

export { Page, Page as default };
