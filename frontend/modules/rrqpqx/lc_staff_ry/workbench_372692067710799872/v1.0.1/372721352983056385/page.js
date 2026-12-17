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
const _hoisted_82 = { class: "wb-tab-content wb-lr-right" };
const _hoisted_83 = { class: "wb-lr-right-head" };
const _hoisted_84 = { key: 1 };
const _hoisted_85 = {
  key: 0,
  class: "wb-advanced-body"
};
const _hoisted_86 = { class: "wb-advanced-item" };
const _hoisted_87 = { class: "wb-advanced-item" };
const _hoisted_88 = { class: "wb-advanced-item" };
const _hoisted_89 = { class: "wb-advanced-item" };
const _hoisted_90 = { class: "wb-advanced-item" };
const _hoisted_91 = { class: "wb-advanced-item" };
const _hoisted_92 = { class: "wb-advanced-item" };
const _hoisted_93 = { class: "wb-advanced-actions" };
const _hoisted_94 = {
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_95 = { class: "wb-advanced-item" };
const _hoisted_96 = { class: "wb-advanced-item" };
const _hoisted_97 = { class: "wb-advanced-item" };
const _hoisted_98 = { class: "wb-advanced-item" };
const _hoisted_99 = { class: "wb-advanced-item" };
const _hoisted_100 = { class: "wb-advanced-actions" };
const _hoisted_101 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_102 = { class: "wb-advanced-item" };
const _hoisted_103 = { class: "wb-advanced-item" };
const _hoisted_104 = { class: "wb-advanced-item" };
const _hoisted_105 = { class: "wb-advanced-item" };
const _hoisted_106 = { class: "wb-advanced-item" };
const _hoisted_107 = { class: "wb-advanced-item" };
const _hoisted_108 = { class: "wb-advanced-actions" };
const _hoisted_109 = {
  key: 3,
  class: "wb-advanced-body"
};
const _hoisted_110 = { class: "wb-advanced-item" };
const _hoisted_111 = { class: "wb-advanced-item" };
const _hoisted_112 = { class: "wb-advanced-item" };
const _hoisted_113 = { class: "wb-advanced-item" };
const _hoisted_114 = { class: "wb-advanced-item" };
const _hoisted_115 = { class: "wb-advanced-item" };
const _hoisted_116 = { class: "wb-advanced-actions" };
const _hoisted_117 = {
  key: 4,
  class: "wb-advanced-body"
};
const _hoisted_118 = { class: "wb-advanced-item" };
const _hoisted_119 = { class: "wb-advanced-item" };
const _hoisted_120 = { class: "wb-advanced-item" };
const _hoisted_121 = { class: "wb-advanced-item" };
const _hoisted_122 = { class: "wb-advanced-item" };
const _hoisted_123 = { class: "wb-advanced-item" };
const _hoisted_124 = { class: "wb-advanced-item" };
const _hoisted_125 = { class: "wb-advanced-actions" };
const workbenchName = '从业人员健康工作台';
const mainTableName = 'lc_staff_ry';
const mainModelId = '372691993278681088';
const leftTableName = "lc_morning_check_ry";
const leftModuleName = "晨检记录";
const leftListServiceCode = "";
const rightTableName = "lc_health_cert_ry";
const rightModuleName = "健康证";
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
const lc_morning_check_ry_symptomOptions = ref([]);
const lc_morning_check_ry_hand_cleanOptions = ref([]);
const lc_morning_check_ry_uniformOptions = ref([]);
const lc_morning_check_ry_check_resultOptions = ref([]);
const lc_morning_check_ry_check_statusOptions = ref([]);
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
const activeNode = ref("lc_staff_ry");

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
  const v = cellText("lc_staff_ry", "staff_name", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_staff_ry" || k === "从业人员档案" || k === "372691993278681088") return { tableName: "lc_staff_ry", moduleName: "从业人员档案", id: "372691993278681088", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_health_cert_ry" || k === "健康证" || k === "372691993719083008") return { tableName: "lc_health_cert_ry", moduleName: "健康证", id: "372691993719083008", oneToOne: false, listServiceCode: "api_wb_372692067710799872_list_lc_health_cert_ry", linkMode: "relation", relateFieldName: "certs", fkColumnName: "" }
  if (k === "lc_train_course_ry" || k === "培训课程" || k === "372691994566332416") return { tableName: "lc_train_course_ry", moduleName: "培训课程", id: "372691994566332416", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_post_auth_ry" || k === "关键岗位授权" || k === "372691995874955264") return { tableName: "lc_post_auth_ry", moduleName: "关键岗位授权", id: "372691995874955264", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_schedule_ry" || k === "排班" || k === "372691996302774272") return { tableName: "lc_schedule_ry", moduleName: "排班", id: "372691996302774272", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_staff_ry") return "cat_372692067714994176"
  if (k === "lc_staff_ry") return "cat_372692067714994176"
  if (k === "从业人员档案") return "cat_372692067714994176"
  if (k === "从业人员档案") return "cat_372692067714994176"
  if (k === "lc_health_cert_ry") return "cat_372692067714994176"
  if (k === "lc_health_cert_ry") return "cat_372692067714994176"
  if (k === "健康证") return "cat_372692067714994176"
  if (k === "健康证") return "cat_372692067714994176"
  if (k === "lc_train_course_ry") return "cat_372692067719188480"
  if (k === "lc_train_course_ry") return "cat_372692067719188480"
  if (k === "培训课程") return "cat_372692067719188480"
  if (k === "培训课程") return "cat_372692067719188480"
  if (k === "lc_post_auth_ry") return "cat_372692067719188481"
  if (k === "lc_post_auth_ry") return "cat_372692067719188481"
  if (k === "关键岗位授权") return "cat_372692067719188481"
  if (k === "关键岗位授权") return "cat_372692067719188481"
  if (k === "lc_schedule_ry") return "cat_372692067719188481"
  if (k === "lc_schedule_ry") return "cat_372692067719188481"
  if (k === "排班") return "cat_372692067719188481"
  if (k === "排班") return "cat_372692067719188481"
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
    loadPermForModel("372691993278681088", "lc_staff_ry"),
    loadPermForModel("372691993719083008", "lc_health_cert_ry"),
    loadPermForModel("372691994566332416", "lc_train_course_ry"),
    loadPermForModel("372691995874955264", "lc_post_auth_ry"),
    loadPermForModel("372691996302774272", "lc_schedule_ry"),
    loadPermForModel("372691994155290624", "lc_morning_check_ry"),
    loadPermForModel("372691993719083008", "lc_health_cert_ry")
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
    const data = await metadataStore.getCategoryTree("lc_staff_ry_post_type", appId.value);
    fieldOptions["lc_staff_ry.post_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_staff_ry.post_type"] = [];
  }
  fieldOptions["lc_staff_ry.gender"] = parseTextOptions("男:男,女:女");
  try {
    const data = await metadataStore.getCategoryTree("lc_train_course_ry_course_type", appId.value);
    fieldOptions["lc_train_course_ry.course_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_train_course_ry.course_type"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_train_course_ry_post_type", appId.value);
    fieldOptions["lc_train_course_ry.post_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_train_course_ry.post_type"] = [];
  }
  fieldOptions["lc_train_course_ry.required_flag"] = parseTextOptions("必修:必修,选修:选修");
  fieldOptions["lc_train_course_ry.publish_status"] = parseTextOptions("草稿:草稿,已发布:已发布,已下架:已下架");
  fieldOptions["lc_post_auth_ry.auth_post"] = parseTextOptions("留样:留样,验收:验收,添加剂称量:添加剂称量,专间操作:专间操作");
  fieldOptions["lc_post_auth_ry.auth_status"] = parseTextOptions("待授权:待授权,已授权:已授权,已失效:已失效");
  fieldOptions["lc_schedule_ry.shift_name"] = parseTextOptions("早班:早班,中班:中班,晚班:晚班");
  fieldOptions["lc_schedule_ry.post_type"] = parseTextOptions("厨师:厨师,面点:面点,切配:切配,洗消:洗消,库管:库管,留样:留样,验收:验收");
  fieldOptions["lc_morning_check_ry.symptom"] = parseTextOptions("无:无,发热:发热,咳嗽:咳嗽,腹泻:腹泻,咽部炎症:咽部炎症,手部伤口:手部伤口,皮肤疾病:皮肤疾病");
  fieldOptions["lc_morning_check_ry.hand_clean"] = parseTextOptions("已消毒:已消毒,未消毒:未消毒");
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  lc_morning_check_ry_symptomOptions.value = [{"id":"无","label":"无","name":"无"},{"id":"发热","label":"发热","name":"发热"},{"id":"咳嗽","label":"咳嗽","name":"咳嗽"},{"id":"腹泻","label":"腹泻","name":"腹泻"},{"id":"咽部炎症","label":"咽部炎症","name":"咽部炎症"},{"id":"手部伤口","label":"手部伤口","name":"手部伤口"},{"id":"皮肤疾病","label":"皮肤疾病","name":"皮肤疾病"}];
  lc_morning_check_ry_hand_cleanOptions.value = [{"id":"已消毒","label":"已消毒","name":"已消毒"},{"id":"未消毒","label":"未消毒","name":"未消毒"}];
  lc_morning_check_ry_uniformOptions.value = [{"id":"规范","label":"规范","name":"规范"},{"id":"不规范","label":"不规范","name":"不规范"}];
  lc_morning_check_ry_check_resultOptions.value = [{"id":"正常","label":"正常","name":"正常"},{"id":"异常","label":"异常","name":"异常"}];
  lc_morning_check_ry_check_statusOptions.value = [{"id":"未晨检","label":"未晨检","name":"未晨检"},{"id":"正常","label":"正常","name":"正常"},{"id":"异常","label":"异常","name":"异常"},{"id":"离岗","label":"离岗","name":"离岗"},{"id":"已复岗","label":"已复岗","name":"已复岗"}];
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_health_cert_ry") {

    {
      const v = form["cert_photo"];
      if (typeof v === 'string' && v) {
        try { form["cert_photo"] = JSON.parse(v); } catch (e) { form["cert_photo"] = []; }
      } else if (!v) {
        form["cert_photo"] = [];
      }
    }
  } else   if (tableName === "lc_morning_check_ry") {

    {
      const v = form["return_proof"];
      if (typeof v === 'string' && v) {
        try { form["return_proof"] = JSON.parse(v); } catch (e) { form["return_proof"] = []; }
      } else if (!v) {
        form["return_proof"] = [];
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

subState["lc_staff_ry"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_staff_ry"] = [];
subState["lc_health_cert_ry"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_health_cert_ry"] = [];
subState["lc_train_course_ry"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_train_course_ry"] = [];
subState["lc_post_auth_ry"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_post_auth_ry"] = [];
subState["lc_schedule_ry"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_schedule_ry"] = [];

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
  return "lc_staff_ry"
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
  expandedGroups["cat_372692067714994176"] = true;
  expandedGroups["cat_372692067719188480"] = true;
  expandedGroups["cat_372692067719188481"] = true;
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
                _cache[147] || (_cache[147] = createElementVNode("span", { class: "wb-info-label" }, "身份证号：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_staff_ry", "id_card", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[148] || (_cache[148] = createElementVNode("span", { class: "wb-info-label" }, "所属食堂：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_staff_ry", "canteen_name", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[149] || (_cache[149] = createElementVNode("span", { class: "wb-info-label" }, "岗位工种：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_staff_ry", "post_type", "select", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[150] || (_cache[150] = createElementVNode("span", { class: "wb-info-label" }, "性别：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_staff_ry", "gender", "select", mainRecord.value)), 1)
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
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372692067714994176'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_372692067714994176')))
              }, [
                _cache[151] || (_cache[151] = createElementVNode("span", null, "人员与证照", -1)),
                createElementVNode("span", _hoisted_16, toDisplayString(expandedGroups['cat_372692067714994176'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_17, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_staff_ry' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_staff_ry')))
                }, [...(_cache[152] || (_cache[152] = [
                  createElementVNode("span", null, "从业人员档案", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_health_cert_ry' }]),
                  onClick: _cache[2] || (_cache[2] = $event => (selectNavNode('lc_health_cert_ry')))
                }, [...(_cache[153] || (_cache[153] = [
                  createElementVNode("span", null, "健康证", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372692067714994176'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372692067719188480'] !== false }]),
                onClick: _cache[3] || (_cache[3] = $event => (toggleGroup('cat_372692067719188480')))
              }, [
                _cache[154] || (_cache[154] = createElementVNode("span", null, "培训考核", -1)),
                createElementVNode("span", _hoisted_19, toDisplayString(expandedGroups['cat_372692067719188480'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_20, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_train_course_ry' }]),
                  onClick: _cache[4] || (_cache[4] = $event => (selectNavNode('lc_train_course_ry')))
                }, [...(_cache[155] || (_cache[155] = [
                  createElementVNode("span", null, "培训课程", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372692067719188480'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_372692067719188481'] !== false }]),
                onClick: _cache[5] || (_cache[5] = $event => (toggleGroup('cat_372692067719188481')))
              }, [
                _cache[156] || (_cache[156] = createElementVNode("span", null, "岗位与排班", -1)),
                createElementVNode("span", _hoisted_22, toDisplayString(expandedGroups['cat_372692067719188481'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_23, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_post_auth_ry' }]),
                  onClick: _cache[6] || (_cache[6] = $event => (selectNavNode('lc_post_auth_ry')))
                }, [...(_cache[157] || (_cache[157] = [
                  createElementVNode("span", null, "关键岗位授权", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_schedule_ry' }]),
                  onClick: _cache[7] || (_cache[7] = $event => (selectNavNode('lc_schedule_ry')))
                }, [...(_cache[158] || (_cache[158] = [
                  createElementVNode("span", null, "排班", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_372692067719188481'] !== false]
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
                  _cache[159] || (_cache[159] = createElementVNode("span", null, "晨检记录", -1))
                ]),
                (modelPerms['lc_morning_check_ry']?.canAdd === 1)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      type: "primary",
                      size: "small",
                      onClick: _cache[8] || (_cache[8] = $event => (openEditor('left', null)))
                    }, {
                      default: withCtx(() => [...(_cache[160] || (_cache[160] = [
                        createTextVNode(" 添加晨检记录 ", -1)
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
                      onClick: _cache[9] || (_cache[9] = withModifiers(() => {}, ["stop"]))
                    }, [
                      (modelPerms['lc_morning_check_ry']?.canEdit === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            link: "",
                            type: "primary",
                            onClick: $event => (openEditor('left', row, null, 'edit'))
                          }, {
                            default: withCtx(() => [...(_cache[161] || (_cache[161] = [
                              createTextVNode("编辑", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true),
                      (modelPerms['lc_morning_check_ry']?.canDelete === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 1,
                            link: "",
                            type: "danger",
                            onClick: $event => (removeLeftRow(row))
                          }, {
                            default: withCtx(() => [...(_cache[162] || (_cache[162] = [
                              createTextVNode("删除", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_29, [
                      createElementVNode("div", {
                        class: "wb-left-card-title",
                        title: (row && row['check_date'] != null ? row['check_date'] : '')
                      }, toDisplayString((row && row['check_date'] != null ? row['check_date'] : '') || '-'), 9, _hoisted_30)
                    ]),
                    createElementVNode("div", _hoisted_31, [
                      createElementVNode("span", {
                        class: normalizeClass(["wb-left-card-tag", leftCardTagClass((row && row['staff_name'] != null ? row['staff_name'] : ''))])
                      }, toDisplayString((row && row['staff_name'] != null ? row['staff_name'] : '')), 3),
                      createElementVNode("span", _hoisted_32, toDisplayString(leftCardProgress((row && row['canteen_name'] != null ? row['canteen_name'] : ''))), 1)
                    ]),
                    createElementVNode("div", _hoisted_33, toDisplayString((row && row['temperature'] != null ? row['temperature'] : '')), 1),
                    createElementVNode("div", _hoisted_34, toDisplayString((row && row['symptom'] != null ? row['symptom'] : '')), 1),
                    createElementVNode("div", _hoisted_35, toDisplayString((row && row['hand_clean'] != null ? row['hand_clean'] : '')), 1)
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
                    "onUpdate:currentPage": _cache[10] || (_cache[10] = $event => ((leftPage).value = $event)),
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
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_staff_ry'].query['staff_name'],
                        "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((subState['lc_staff_ry'].query['staff_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入姓名",
                        onKeyup: _cache[12] || (_cache[12] = withKeys($event => (runSubQuery('lc_staff_ry')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_41, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_staff_ry'].query['id_card'],
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((subState['lc_staff_ry'].query['id_card']) = $event)),
                        clearable: "",
                        placeholder: "请输入身份证号",
                        onKeyup: _cache[14] || (_cache[14] = withKeys($event => (runSubQuery('lc_staff_ry')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_42, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_staff_ry'].query['canteen_name'],
                        "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((subState['lc_staff_ry'].query['canteen_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入所属食堂",
                        onKeyup: _cache[16] || (_cache[16] = withKeys($event => (runSubQuery('lc_staff_ry')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_43, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_staff_ry'].query['post_type'],
                        "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((subState['lc_staff_ry'].query['post_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择岗位工种",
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
                  createElementVNode("div", _hoisted_44, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[18] || (_cache[18] = $event => (runSubQuery('lc_staff_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[163] || (_cache[163] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[19] || (_cache[19] = $event => (resetSubQuery('lc_staff_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[164] || (_cache[164] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[20] || (_cache[20] = $event => (openAdvancedQuery('lc_staff_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[165] || (_cache[165] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_staff_ry']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[21] || (_cache[21] = $event => (openEditor('sub', null, 'lc_staff_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[166] || (_cache[166] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_staff_ry']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_staff_ry'),
                          onClick: _cache[22] || (_cache[22] = $event => (editSelected('lc_staff_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[167] || (_cache[167] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_staff_ry']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_staff_ry'),
                          onClick: _cache[23] || (_cache[23] = $event => (removeSelected('lc_staff_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[168] || (_cache[168] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_staff_ry']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_staff_ry'),
                          onClick: _cache[24] || (_cache[24] = $event => (viewSelected('lc_staff_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[169] || (_cache[169] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_staff_ry']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[25] || (_cache[25] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[170] || (_cache[170] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_staff_ry']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[26] || (_cache[26] = $event => (exportSubList('lc_staff_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[171] || (_cache[171] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_staff_ry']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[27] || (_cache[27] = rows => onSubSelectionChange('lc_staff_ry', rows))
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
                      label: "姓名",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_staff_ry']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_staff_ry', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_staff_ry", "staff_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_45, toDisplayString(cellText("lc_staff_ry", "staff_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "身份证号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_staff_ry", "id_card", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "所属食堂",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_staff_ry", "canteen_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "岗位工种",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_staff_ry", "post_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "性别",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_staff_ry", "gender", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "健康状况",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_staff_ry", "health_status", "input", row)), 1)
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
                        (modelPerms['lc_staff_ry']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_staff_ry', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[172] || (_cache[172] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_staff_ry']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_staff_ry', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[173] || (_cache[173] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_staff_ry']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_staff_ry', row.id, () => loadSubList('lc_staff_ry')))
                            }, {
                              default: withCtx(() => [...(_cache[174] || (_cache[174] = [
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
                  [_directive_loading, subState['lc_staff_ry']?.loading]
                ]),
                ((subState['lc_staff_ry']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_staff_ry'].total,
                      "current-page": subState['lc_staff_ry'].page,
                      "onUpdate:currentPage": _cache[28] || (_cache[28] = $event => ((subState['lc_staff_ry'].page) = $event)),
                      "page-size": subState['lc_staff_ry'].pageSize,
                      onCurrentChange: _cache[29] || (_cache[29] = () => loadSubList('lc_staff_ry'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_staff_ry']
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
                        modelValue: subState['lc_health_cert_ry'].query['staff_name'],
                        "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((subState['lc_health_cert_ry'].query['staff_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入姓名",
                        onKeyup: _cache[31] || (_cache[31] = withKeys($event => (runSubQuery('lc_health_cert_ry')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_50, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_health_cert_ry'].query['canteen_name'],
                        "onUpdate:modelValue": _cache[32] || (_cache[32] = $event => ((subState['lc_health_cert_ry'].query['canteen_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入所属食堂",
                        onKeyup: _cache[33] || (_cache[33] = withKeys($event => (runSubQuery('lc_health_cert_ry')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_51, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_health_cert_ry'].query['cert_no'],
                        "onUpdate:modelValue": _cache[34] || (_cache[34] = $event => ((subState['lc_health_cert_ry'].query['cert_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入健康证编号",
                        onKeyup: _cache[35] || (_cache[35] = withKeys($event => (runSubQuery('lc_health_cert_ry')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_52, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_health_cert_ry'].query['expire_date'],
                        "onUpdate:modelValue": _cache[36] || (_cache[36] = $event => ((subState['lc_health_cert_ry'].query['expire_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择有效期至",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_53, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[37] || (_cache[37] = $event => (runSubQuery('lc_health_cert_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[175] || (_cache[175] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[38] || (_cache[38] = $event => (resetSubQuery('lc_health_cert_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[176] || (_cache[176] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[39] || (_cache[39] = $event => (openAdvancedQuery('lc_health_cert_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[177] || (_cache[177] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_health_cert_ry']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[40] || (_cache[40] = $event => (openEditor('sub', null, 'lc_health_cert_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[178] || (_cache[178] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_health_cert_ry']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_health_cert_ry'),
                          onClick: _cache[41] || (_cache[41] = $event => (editSelected('lc_health_cert_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[179] || (_cache[179] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_health_cert_ry']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_health_cert_ry'),
                          onClick: _cache[42] || (_cache[42] = $event => (removeSelected('lc_health_cert_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[180] || (_cache[180] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_health_cert_ry']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_health_cert_ry'),
                          onClick: _cache[43] || (_cache[43] = $event => (viewSelected('lc_health_cert_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[181] || (_cache[181] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_health_cert_ry']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[44] || (_cache[44] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[182] || (_cache[182] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_health_cert_ry']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[45] || (_cache[45] = $event => (exportSubList('lc_health_cert_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[183] || (_cache[183] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_health_cert_ry']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[46] || (_cache[46] = rows => onSubSelectionChange('lc_health_cert_ry', rows))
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
                      label: "姓名",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_health_cert_ry']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_health_cert_ry', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_health_cert_ry", "staff_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_54, toDisplayString(cellText("lc_health_cert_ry", "staff_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "所属食堂",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_health_cert_ry", "canteen_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "健康证编号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_health_cert_ry", "cert_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "发证机构",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_health_cert_ry", "issue_org", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "体检日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_health_cert_ry", "exam_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "有效期至",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_health_cert_ry", "expire_date", "date", row)), 1)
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
                        (modelPerms['lc_health_cert_ry']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_health_cert_ry', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[184] || (_cache[184] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_health_cert_ry']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_health_cert_ry', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[185] || (_cache[185] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_health_cert_ry']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_health_cert_ry', row.id, () => loadSubList('lc_health_cert_ry')))
                            }, {
                              default: withCtx(() => [...(_cache[186] || (_cache[186] = [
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
                  [_directive_loading, subState['lc_health_cert_ry']?.loading]
                ]),
                ((subState['lc_health_cert_ry']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_health_cert_ry'].total,
                      "current-page": subState['lc_health_cert_ry'].page,
                      "onUpdate:currentPage": _cache[47] || (_cache[47] = $event => ((subState['lc_health_cert_ry'].page) = $event)),
                      "page-size": subState['lc_health_cert_ry'].pageSize,
                      onCurrentChange: _cache[48] || (_cache[48] = () => loadSubList('lc_health_cert_ry'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_health_cert_ry']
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
                        modelValue: subState['lc_train_course_ry'].query['course_name'],
                        "onUpdate:modelValue": _cache[49] || (_cache[49] = $event => ((subState['lc_train_course_ry'].query['course_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入课程名称",
                        onKeyup: _cache[50] || (_cache[50] = withKeys($event => (runSubQuery('lc_train_course_ry')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_59, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_train_course_ry'].query['course_type'],
                        "onUpdate:modelValue": _cache[51] || (_cache[51] = $event => ((subState['lc_train_course_ry'].query['course_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择课程类别",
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
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_train_course_ry'].query['post_type'],
                        "onUpdate:modelValue": _cache[52] || (_cache[52] = $event => ((subState['lc_train_course_ry'].query['post_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择适用岗位",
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
                    createElementVNode("div", _hoisted_61, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_train_course_ry'].query['required_flag'],
                        "onUpdate:modelValue": _cache[53] || (_cache[53] = $event => ((subState['lc_train_course_ry'].query['required_flag']) = $event)),
                        clearable: "",
                        placeholder: "请选择是否必修",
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
                      onClick: _cache[54] || (_cache[54] = $event => (runSubQuery('lc_train_course_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[187] || (_cache[187] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[55] || (_cache[55] = $event => (resetSubQuery('lc_train_course_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[188] || (_cache[188] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[56] || (_cache[56] = $event => (openAdvancedQuery('lc_train_course_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[189] || (_cache[189] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_train_course_ry']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[57] || (_cache[57] = $event => (openEditor('sub', null, 'lc_train_course_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[190] || (_cache[190] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_train_course_ry']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_train_course_ry'),
                          onClick: _cache[58] || (_cache[58] = $event => (editSelected('lc_train_course_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[191] || (_cache[191] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_train_course_ry']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_train_course_ry'),
                          onClick: _cache[59] || (_cache[59] = $event => (removeSelected('lc_train_course_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[192] || (_cache[192] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_train_course_ry']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_train_course_ry'),
                          onClick: _cache[60] || (_cache[60] = $event => (viewSelected('lc_train_course_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[193] || (_cache[193] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_train_course_ry']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[61] || (_cache[61] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[194] || (_cache[194] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_train_course_ry']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[62] || (_cache[62] = $event => (exportSubList('lc_train_course_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[195] || (_cache[195] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_train_course_ry']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[63] || (_cache[63] = rows => onSubSelectionChange('lc_train_course_ry', rows))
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
                      label: "课程名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_train_course_ry']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_train_course_ry', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_train_course_ry", "course_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_63, toDisplayString(cellText("lc_train_course_ry", "course_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "课程类别",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_train_course_ry", "course_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "适用岗位",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_train_course_ry", "post_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学时",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_train_course_ry", "course_hours", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "是否必修",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_train_course_ry", "required_flag", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "发布状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_train_course_ry", "publish_status", "select", row)), 1)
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
                        (modelPerms['lc_train_course_ry']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_train_course_ry', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[196] || (_cache[196] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_train_course_ry']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_train_course_ry', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[197] || (_cache[197] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_train_course_ry']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_train_course_ry', row.id, () => loadSubList('lc_train_course_ry')))
                            }, {
                              default: withCtx(() => [...(_cache[198] || (_cache[198] = [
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
                  [_directive_loading, subState['lc_train_course_ry']?.loading]
                ]),
                ((subState['lc_train_course_ry']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_train_course_ry'].total,
                      "current-page": subState['lc_train_course_ry'].page,
                      "onUpdate:currentPage": _cache[64] || (_cache[64] = $event => ((subState['lc_train_course_ry'].page) = $event)),
                      "page-size": subState['lc_train_course_ry'].pageSize,
                      onCurrentChange: _cache[65] || (_cache[65] = () => loadSubList('lc_train_course_ry'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_train_course_ry']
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
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_post_auth_ry'].query['auth_post'],
                        "onUpdate:modelValue": _cache[66] || (_cache[66] = $event => ((subState['lc_post_auth_ry'].query['auth_post']) = $event)),
                        clearable: "",
                        placeholder: "请选择授权岗位",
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
                    createElementVNode("div", _hoisted_68, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_post_auth_ry'].query['staff_name'],
                        "onUpdate:modelValue": _cache[67] || (_cache[67] = $event => ((subState['lc_post_auth_ry'].query['staff_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入被授权人",
                        onKeyup: _cache[68] || (_cache[68] = withKeys($event => (runSubQuery('lc_post_auth_ry')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_69, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_post_auth_ry'].query['canteen_name'],
                        "onUpdate:modelValue": _cache[69] || (_cache[69] = $event => ((subState['lc_post_auth_ry'].query['canteen_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入所属食堂",
                        onKeyup: _cache[70] || (_cache[70] = withKeys($event => (runSubQuery('lc_post_auth_ry')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_70, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_post_auth_ry'].query['auth_date'],
                        "onUpdate:modelValue": _cache[71] || (_cache[71] = $event => ((subState['lc_post_auth_ry'].query['auth_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择授权日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_71, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[72] || (_cache[72] = $event => (runSubQuery('lc_post_auth_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[199] || (_cache[199] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[73] || (_cache[73] = $event => (resetSubQuery('lc_post_auth_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[200] || (_cache[200] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[74] || (_cache[74] = $event => (openAdvancedQuery('lc_post_auth_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[201] || (_cache[201] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_post_auth_ry']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[75] || (_cache[75] = $event => (openEditor('sub', null, 'lc_post_auth_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[202] || (_cache[202] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_post_auth_ry']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_post_auth_ry'),
                          onClick: _cache[76] || (_cache[76] = $event => (editSelected('lc_post_auth_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[203] || (_cache[203] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_post_auth_ry']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_post_auth_ry'),
                          onClick: _cache[77] || (_cache[77] = $event => (removeSelected('lc_post_auth_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[204] || (_cache[204] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_post_auth_ry']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_post_auth_ry'),
                          onClick: _cache[78] || (_cache[78] = $event => (viewSelected('lc_post_auth_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[205] || (_cache[205] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_post_auth_ry']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[79] || (_cache[79] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[206] || (_cache[206] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_post_auth_ry']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[80] || (_cache[80] = $event => (exportSubList('lc_post_auth_ry')))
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
                  data: subState['lc_post_auth_ry']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[81] || (_cache[81] = rows => onSubSelectionChange('lc_post_auth_ry', rows))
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
                      label: "授权岗位",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_post_auth_ry']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_post_auth_ry', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_post_auth_ry", "auth_post", "select", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_72, toDisplayString(cellText("lc_post_auth_ry", "auth_post", "select", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "被授权人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_post_auth_ry", "staff_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "所属食堂",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_post_auth_ry", "canteen_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "授权日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_post_auth_ry", "auth_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "有效期至",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_post_auth_ry", "expire_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "授权状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_post_auth_ry", "auth_status", "select", row)), 1)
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
                        (modelPerms['lc_post_auth_ry']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_post_auth_ry', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[208] || (_cache[208] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_post_auth_ry']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_post_auth_ry', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[209] || (_cache[209] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_post_auth_ry']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_post_auth_ry', row.id, () => loadSubList('lc_post_auth_ry')))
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
                  [_directive_loading, subState['lc_post_auth_ry']?.loading]
                ]),
                ((subState['lc_post_auth_ry']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_post_auth_ry'].total,
                      "current-page": subState['lc_post_auth_ry'].page,
                      "onUpdate:currentPage": _cache[82] || (_cache[82] = $event => ((subState['lc_post_auth_ry'].page) = $event)),
                      "page-size": subState['lc_post_auth_ry'].pageSize,
                      onCurrentChange: _cache[83] || (_cache[83] = () => loadSubList('lc_post_auth_ry'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_post_auth_ry']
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
                        modelValue: subState['lc_schedule_ry'].query['week_no'],
                        "onUpdate:modelValue": _cache[84] || (_cache[84] = $event => ((subState['lc_schedule_ry'].query['week_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入周次",
                        onKeyup: _cache[85] || (_cache[85] = withKeys($event => (runSubQuery('lc_schedule_ry')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_77, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_schedule_ry'].query['shift_name'],
                        "onUpdate:modelValue": _cache[86] || (_cache[86] = $event => ((subState['lc_schedule_ry'].query['shift_name']) = $event)),
                        clearable: "",
                        placeholder: "请选择班次",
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
                    createElementVNode("div", _hoisted_78, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_schedule_ry'].query['post_type'],
                        "onUpdate:modelValue": _cache[87] || (_cache[87] = $event => ((subState['lc_schedule_ry'].query['post_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择岗位",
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
                        modelValue: subState['lc_schedule_ry'].query['staff_name'],
                        "onUpdate:modelValue": _cache[88] || (_cache[88] = $event => ((subState['lc_schedule_ry'].query['staff_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入排班人员",
                        onKeyup: _cache[89] || (_cache[89] = withKeys($event => (runSubQuery('lc_schedule_ry')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_80, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[90] || (_cache[90] = $event => (runSubQuery('lc_schedule_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[211] || (_cache[211] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[91] || (_cache[91] = $event => (resetSubQuery('lc_schedule_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[212] || (_cache[212] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[92] || (_cache[92] = $event => (openAdvancedQuery('lc_schedule_ry')))
                    }, {
                      default: withCtx(() => [...(_cache[213] || (_cache[213] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_schedule_ry']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[93] || (_cache[93] = $event => (openEditor('sub', null, 'lc_schedule_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[214] || (_cache[214] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_schedule_ry']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_schedule_ry'),
                          onClick: _cache[94] || (_cache[94] = $event => (editSelected('lc_schedule_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[215] || (_cache[215] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_schedule_ry']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_schedule_ry'),
                          onClick: _cache[95] || (_cache[95] = $event => (removeSelected('lc_schedule_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[216] || (_cache[216] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_schedule_ry']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_schedule_ry'),
                          onClick: _cache[96] || (_cache[96] = $event => (viewSelected('lc_schedule_ry')))
                        }, {
                          default: withCtx(() => [...(_cache[217] || (_cache[217] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_schedule_ry']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[97] || (_cache[97] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[218] || (_cache[218] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_schedule_ry']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[98] || (_cache[98] = $event => (exportSubList('lc_schedule_ry')))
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
                  data: subState['lc_schedule_ry']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[99] || (_cache[99] = rows => onSubSelectionChange('lc_schedule_ry', rows))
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
                        (modelPerms['lc_schedule_ry']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_schedule_ry', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_schedule_ry", "week_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_81, toDisplayString(cellText("lc_schedule_ry", "week_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "班次",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_schedule_ry", "shift_name", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "岗位",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_schedule_ry", "post_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "排班人员",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_schedule_ry", "staff_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "替班人员",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_schedule_ry", "backup_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "所属食堂",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_schedule_ry", "canteen_name", "input", row)), 1)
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
                        (modelPerms['lc_schedule_ry']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_schedule_ry', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[220] || (_cache[220] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_schedule_ry']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_schedule_ry', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[221] || (_cache[221] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_schedule_ry']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_schedule_ry', row.id, () => loadSubList('lc_schedule_ry')))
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
                  [_directive_loading, subState['lc_schedule_ry']?.loading]
                ]),
                ((subState['lc_schedule_ry']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_schedule_ry'].total,
                      "current-page": subState['lc_schedule_ry'].page,
                      "onUpdate:currentPage": _cache[100] || (_cache[100] = $event => ((subState['lc_schedule_ry'].page) = $event)),
                      "page-size": subState['lc_schedule_ry'].pageSize,
                      onCurrentChange: _cache[101] || (_cache[101] = () => loadSubList('lc_schedule_ry'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_schedule_ry']
        ]),
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true),
        withDirectives(createElementVNode("div", _hoisted_82, [
          createElementVNode("div", _hoisted_83, [
            _cache[224] || (_cache[224] = createElementVNode("span", null, "健康证", -1)),
            (selectedLeftId.value && modelPerms['lc_health_cert_ry']?.canAdd === 1)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  type: "primary",
                  size: "small",
                  onClick: _cache[102] || (_cache[102] = $event => (openEditor('right', null)))
                }, {
                  default: withCtx(() => [...(_cache[223] || (_cache[223] = [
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
                      label: "姓名",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_health_cert_ry']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_health_cert_ry', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_health_cert_ry", "staff_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_84, toDisplayString(cellText("lc_health_cert_ry", "staff_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "所属食堂",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_health_cert_ry", "canteen_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "健康证编号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_health_cert_ry", "cert_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "发证机构",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_health_cert_ry", "issue_org", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "体检日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_health_cert_ry", "exam_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "有效期至",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_health_cert_ry", "expire_date", "date", row)), 1)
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
                        (modelPerms['lc_health_cert_ry']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[225] || (_cache[225] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_health_cert_ry']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[226] || (_cache[226] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_health_cert_ry']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_health_cert_ry', row.id, loadRightList))
                            }, {
                              default: withCtx(() => [...(_cache[227] || (_cache[227] = [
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
                      "onUpdate:currentPage": _cache[103] || (_cache[103] = $event => ((rightPage).value = $event)),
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
      "onUpdate:modelValue": _cache[145] || (_cache[145] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_staff_ry')
          ? (openBlock(), createElementBlock("div", _hoisted_85, [
              createElementVNode("div", _hoisted_86, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_staff_ry'].query['staff_name'],
                  "onUpdate:modelValue": _cache[104] || (_cache[104] = $event => ((subState['lc_staff_ry'].query['staff_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_87, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_staff_ry'].query['id_card'],
                  "onUpdate:modelValue": _cache[105] || (_cache[105] = $event => ((subState['lc_staff_ry'].query['id_card']) = $event)),
                  clearable: "",
                  placeholder: "请输入身份证号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_88, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_staff_ry'].query['canteen_name'],
                  "onUpdate:modelValue": _cache[106] || (_cache[106] = $event => ((subState['lc_staff_ry'].query['canteen_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入所属食堂"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_89, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_staff_ry'].query['post_type'],
                  "onUpdate:modelValue": _cache[107] || (_cache[107] = $event => ((subState['lc_staff_ry'].query['post_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择岗位工种",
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
                  modelValue: subState['lc_staff_ry'].query['hire_date'],
                  "onUpdate:modelValue": _cache[108] || (_cache[108] = $event => ((subState['lc_staff_ry'].query['hire_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择入职日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_91, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_staff_ry'].query['check_result'],
                  "onUpdate:modelValue": _cache[109] || (_cache[109] = $event => ((subState['lc_staff_ry'].query['check_result']) = $event)),
                  clearable: "",
                  placeholder: "请选择上岗核验结论",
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
              createElementVNode("div", _hoisted_92, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_staff_ry'].query['duty_status'],
                  "onUpdate:modelValue": _cache[110] || (_cache[110] = $event => ((subState['lc_staff_ry'].query['duty_status']) = $event)),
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
              createElementVNode("div", _hoisted_93, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[111] || (_cache[111] = $event => {runSubQuery('lc_staff_ry'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[228] || (_cache[228] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[112] || (_cache[112] = $event => (resetSubQuery('lc_staff_ry')))
                }, {
                  default: withCtx(() => [...(_cache[229] || (_cache[229] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_health_cert_ry')
          ? (openBlock(), createElementBlock("div", _hoisted_94, [
              createElementVNode("div", _hoisted_95, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_health_cert_ry'].query['staff_name'],
                  "onUpdate:modelValue": _cache[113] || (_cache[113] = $event => ((subState['lc_health_cert_ry'].query['staff_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_96, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_health_cert_ry'].query['canteen_name'],
                  "onUpdate:modelValue": _cache[114] || (_cache[114] = $event => ((subState['lc_health_cert_ry'].query['canteen_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入所属食堂"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_97, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_health_cert_ry'].query['cert_no'],
                  "onUpdate:modelValue": _cache[115] || (_cache[115] = $event => ((subState['lc_health_cert_ry'].query['cert_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入健康证编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_98, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_health_cert_ry'].query['expire_date'],
                  "onUpdate:modelValue": _cache[116] || (_cache[116] = $event => ((subState['lc_health_cert_ry'].query['expire_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择有效期至",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_99, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_health_cert_ry'].query['cert_status'],
                  "onUpdate:modelValue": _cache[117] || (_cache[117] = $event => ((subState['lc_health_cert_ry'].query['cert_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择证件状态",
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
                  onClick: _cache[118] || (_cache[118] = $event => {runSubQuery('lc_health_cert_ry'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[230] || (_cache[230] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[119] || (_cache[119] = $event => (resetSubQuery('lc_health_cert_ry')))
                }, {
                  default: withCtx(() => [...(_cache[231] || (_cache[231] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_train_course_ry')
          ? (openBlock(), createElementBlock("div", _hoisted_101, [
              createElementVNode("div", _hoisted_102, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_train_course_ry'].query['course_name'],
                  "onUpdate:modelValue": _cache[120] || (_cache[120] = $event => ((subState['lc_train_course_ry'].query['course_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入课程名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_103, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_train_course_ry'].query['course_type'],
                  "onUpdate:modelValue": _cache[121] || (_cache[121] = $event => ((subState['lc_train_course_ry'].query['course_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择课程类别",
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
                createVNode(_component_el_select, {
                  modelValue: subState['lc_train_course_ry'].query['post_type'],
                  "onUpdate:modelValue": _cache[122] || (_cache[122] = $event => ((subState['lc_train_course_ry'].query['post_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择适用岗位",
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
              createElementVNode("div", _hoisted_105, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_train_course_ry'].query['required_flag'],
                  "onUpdate:modelValue": _cache[123] || (_cache[123] = $event => ((subState['lc_train_course_ry'].query['required_flag']) = $event)),
                  clearable: "",
                  placeholder: "请选择是否必修",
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
                  modelValue: subState['lc_train_course_ry'].query['publish_status'],
                  "onUpdate:modelValue": _cache[124] || (_cache[124] = $event => ((subState['lc_train_course_ry'].query['publish_status']) = $event)),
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
              createElementVNode("div", _hoisted_107, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_train_course_ry'].query['publish_date'],
                  "onUpdate:modelValue": _cache[125] || (_cache[125] = $event => ((subState['lc_train_course_ry'].query['publish_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择发布日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_108, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[126] || (_cache[126] = $event => {runSubQuery('lc_train_course_ry'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[232] || (_cache[232] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[127] || (_cache[127] = $event => (resetSubQuery('lc_train_course_ry')))
                }, {
                  default: withCtx(() => [...(_cache[233] || (_cache[233] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_post_auth_ry')
          ? (openBlock(), createElementBlock("div", _hoisted_109, [
              createElementVNode("div", _hoisted_110, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_post_auth_ry'].query['auth_post'],
                  "onUpdate:modelValue": _cache[128] || (_cache[128] = $event => ((subState['lc_post_auth_ry'].query['auth_post']) = $event)),
                  clearable: "",
                  placeholder: "请选择授权岗位",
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
                createVNode(_component_el_input, {
                  modelValue: subState['lc_post_auth_ry'].query['staff_name'],
                  "onUpdate:modelValue": _cache[129] || (_cache[129] = $event => ((subState['lc_post_auth_ry'].query['staff_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入被授权人"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_112, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_post_auth_ry'].query['canteen_name'],
                  "onUpdate:modelValue": _cache[130] || (_cache[130] = $event => ((subState['lc_post_auth_ry'].query['canteen_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入所属食堂"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_113, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_post_auth_ry'].query['auth_date'],
                  "onUpdate:modelValue": _cache[131] || (_cache[131] = $event => ((subState['lc_post_auth_ry'].query['auth_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择授权日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_114, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_post_auth_ry'].query['expire_date'],
                  "onUpdate:modelValue": _cache[132] || (_cache[132] = $event => ((subState['lc_post_auth_ry'].query['expire_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择有效期至",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_115, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_post_auth_ry'].query['auth_status'],
                  "onUpdate:modelValue": _cache[133] || (_cache[133] = $event => ((subState['lc_post_auth_ry'].query['auth_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择授权状态",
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
                  onClick: _cache[134] || (_cache[134] = $event => {runSubQuery('lc_post_auth_ry'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[234] || (_cache[234] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[135] || (_cache[135] = $event => (resetSubQuery('lc_post_auth_ry')))
                }, {
                  default: withCtx(() => [...(_cache[235] || (_cache[235] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_schedule_ry')
          ? (openBlock(), createElementBlock("div", _hoisted_117, [
              createElementVNode("div", _hoisted_118, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_schedule_ry'].query['week_no'],
                  "onUpdate:modelValue": _cache[136] || (_cache[136] = $event => ((subState['lc_schedule_ry'].query['week_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入周次"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_119, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_schedule_ry'].query['shift_name'],
                  "onUpdate:modelValue": _cache[137] || (_cache[137] = $event => ((subState['lc_schedule_ry'].query['shift_name']) = $event)),
                  clearable: "",
                  placeholder: "请选择班次",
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
                createVNode(_component_el_select, {
                  modelValue: subState['lc_schedule_ry'].query['post_type'],
                  "onUpdate:modelValue": _cache[138] || (_cache[138] = $event => ((subState['lc_schedule_ry'].query['post_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择岗位",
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
                  modelValue: subState['lc_schedule_ry'].query['staff_name'],
                  "onUpdate:modelValue": _cache[139] || (_cache[139] = $event => ((subState['lc_schedule_ry'].query['staff_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入排班人员"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_122, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_schedule_ry'].query['canteen_name'],
                  "onUpdate:modelValue": _cache[140] || (_cache[140] = $event => ((subState['lc_schedule_ry'].query['canteen_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入所属食堂"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_123, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_schedule_ry'].query['check_status'],
                  "onUpdate:modelValue": _cache[141] || (_cache[141] = $event => ((subState['lc_schedule_ry'].query['check_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择校验结论",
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
                createVNode(_component_el_select, {
                  modelValue: subState['lc_schedule_ry'].query['schedule_status'],
                  "onUpdate:modelValue": _cache[142] || (_cache[142] = $event => ((subState['lc_schedule_ry'].query['schedule_status']) = $event)),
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
              createElementVNode("div", _hoisted_125, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[143] || (_cache[143] = $event => {runSubQuery('lc_schedule_ry'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[236] || (_cache[236] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[144] || (_cache[144] = $event => (resetSubQuery('lc_schedule_ry')))
                }, {
                  default: withCtx(() => [...(_cache[237] || (_cache[237] = [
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
      "onUpdate:modelValue": _cache[146] || (_cache[146] = $event => ((formOpen).value = $event)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-41e6104c"]]);

export { Page, Page as default };
