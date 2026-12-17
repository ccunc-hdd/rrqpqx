const { ref, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, createVNode, withKeys, unref, withCtx, createTextVNode, toDisplayString, withDirectives, Fragment, renderList, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "visitor" };
const _hoisted_2 = { class: "hero" };
const _hoisted_3 = { class: "hero-inner" };
const _hoisted_4 = { class: "search-row" };
const _hoisted_5 = { class: "body" };
const _hoisted_6 = { class: "stat-row" };
const _hoisted_7 = { class: "stat" };
const _hoisted_8 = { class: "stat-value" };
const _hoisted_9 = { class: "stat" };
const _hoisted_10 = { class: "stat-value" };
const _hoisted_11 = { class: "stat" };
const _hoisted_12 = { class: "stat-value" };
const _hoisted_13 = { class: "stat" };
const _hoisted_14 = { class: "stat-value" };
const _hoisted_15 = { class: "card-grid" };
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "card-top" };
const _hoisted_18 = { class: "card-name" };
const _hoisted_19 = { class: "card-school" };
const _hoisted_20 = { class: "card-row" };
const _hoisted_21 = { class: "v" };
const _hoisted_22 = { class: "card-row" };
const _hoisted_23 = { class: "v" };
const _hoisted_24 = { class: "card-row" };
const _hoisted_25 = { class: "v" };
const _hoisted_26 = { class: "card-foot" };
const _hoisted_27 = {
  key: 0,
  class: "empty"
};
const _hoisted_28 = {
  key: 0,
  class: "detail"
};
const _hoisted_29 = { class: "detail-title" };

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { Search  } = window.ElementPlusIconsVue || {};
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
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


const keyword = ref('');
const list = ref([]);
const total = ref(0);
const loading = ref(false);
const dlg = ref(false);
const current = ref(null);

const schoolCnt = computed(() => new Set(list.value.map(c => c.school_name)).size);
const seatTotal = computed(() => list.value.reduce((s, c) => s + Number(c.seat_count || 0), 0));
const dinerTotal = computed(() => list.value.reduce((s, c) => s + Number(c.max_diners || 0), 0));

function rowsOf(res) { const d = (res && res.data) || res || {}; return d.rows || d.records || (Array.isArray(d) ? d : []) }

async function load() {
  loading.value = true;
  try {
    const res = await request({ url: '/api/lc/data-service/api_sd_public_canteen', method: 'post', data: { schoolKeyword: keyword.value || 'ALL', pageNum: 1, pageSize: 200 } });
    list.value = rowsOf(res);
    total.value = list.value.length;
  } finally { loading.value = false; }
}
function openDetail(c) { current.value = c; dlg.value = true; }
onMounted(load);

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[3] || (_cache[3] = createElementVNode("div", { class: "hero-title" }, "学校食堂信息公示", -1)),
        _cache[4] || (_cache[4] = createElementVNode("div", { class: "hero-sub" }, "家长与社会公众可在此查询学校食堂地址、供餐规模、许可证与食品安全责任人（信息脱敏展示）", -1)),
        createElementVNode("div", _hoisted_4, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
            placeholder: "输入学校或食堂名称",
            clearable: "",
            size: "large",
            class: "search-input",
            onKeyup: withKeys(load, ["enter"])
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            type: "primary",
            size: "large",
            icon: unref(Search),
            onClick: load
          }, {
            default: withCtx(() => [...(_cache[2] || (_cache[2] = [
              createTextVNode("查询", -1)
            ]))]),
            _: 1
          }, 8, ["icon"])
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_5, [
      createElementVNode("div", _hoisted_6, [
        createElementVNode("div", _hoisted_7, [
          createElementVNode("div", _hoisted_8, toDisplayString(total.value), 1),
          _cache[5] || (_cache[5] = createElementVNode("div", { class: "stat-label" }, "已公示食堂", -1))
        ]),
        createElementVNode("div", _hoisted_9, [
          createElementVNode("div", _hoisted_10, toDisplayString(schoolCnt.value), 1),
          _cache[6] || (_cache[6] = createElementVNode("div", { class: "stat-label" }, "覆盖学校", -1))
        ]),
        createElementVNode("div", _hoisted_11, [
          createElementVNode("div", _hoisted_12, toDisplayString(seatTotal.value), 1),
          _cache[7] || (_cache[7] = createElementVNode("div", { class: "stat-label" }, "餐位总数", -1))
        ]),
        createElementVNode("div", _hoisted_13, [
          createElementVNode("div", _hoisted_14, toDisplayString(dinerTotal.value), 1),
          _cache[8] || (_cache[8] = createElementVNode("div", { class: "stat-label" }, "最大供餐人数", -1))
        ])
      ]),
      withDirectives((openBlock(), createElementBlock("div", _hoisted_15, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (c) => {
          return (openBlock(), createElementBlock("div", {
            key: c.canteen_name + c.school_name,
            class: "canteen-card",
            onClick: $event => (openDetail(c))
          }, [
            createElementVNode("div", _hoisted_17, [
              createElementVNode("span", _hoisted_18, toDisplayString(c.canteen_name), 1),
              createVNode(_component_el_tag, {
                size: "small",
                effect: "plain"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(c.canteen_type), 1)
                ]),
                _: 2
              }, 1024)
            ]),
            createElementVNode("div", _hoisted_19, toDisplayString(c.school_name), 1),
            createElementVNode("div", _hoisted_20, [
              _cache[9] || (_cache[9] = createElementVNode("span", { class: "k" }, "地址", -1)),
              createElementVNode("span", _hoisted_21, toDisplayString(c.address), 1)
            ]),
            createElementVNode("div", _hoisted_22, [
              _cache[10] || (_cache[10] = createElementVNode("span", { class: "k" }, "许可证号", -1)),
              createElementVNode("span", _hoisted_23, toDisplayString(c.license_no || '—'), 1)
            ]),
            createElementVNode("div", _hoisted_24, [
              _cache[11] || (_cache[11] = createElementVNode("span", { class: "k" }, "餐位 / 供餐", -1)),
              createElementVNode("span", _hoisted_25, toDisplayString(c.seat_count || 0) + " 位 / " + toDisplayString(c.max_diners || 0) + " 人", 1)
            ]),
            createElementVNode("div", _hoisted_26, [
              createElementVNode("span", null, "食品安全责任人：" + toDisplayString(c.duty_person), 1),
              _cache[12] || (_cache[12] = createElementVNode("span", { class: "link" }, "查看详情", -1))
            ])
          ], 8, _hoisted_16))
        }), 128))
      ])), [
        [_directive_loading, loading.value]
      ]),
      (!loading.value && !list.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_27, "未找到匹配的食堂，请更换关键词"))
        : createCommentVNode("", true),
      _cache[13] || (_cache[13] = createElementVNode("div", { class: "notice" }, [
        createElementVNode("div", { class: "notice-title" }, "公示说明"),
        createElementVNode("p", null, "1. 本页仅展示状态为“已启用”且持有有效许可证的学校食堂；证照过期或停用的食堂不在此公示。"),
        createElementVNode("p", null, "2. 责任人联系电话按脱敏规则展示（前三位与后四位），如需联系请通过学校公开电话。"),
        createElementVNode("p", null, "3. 公示内容由学校在管理端维护，变更后自动更新；如发现信息有误，可向学校或教育行政部门反映。")
      ], -1))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: dlg.value,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((dlg).value = $event)),
      title: "食堂公示详情",
      width: "80%",
      top: "8vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (current.value)
          ? (openBlock(), createElementBlock("div", _hoisted_28, [
              createElementVNode("div", _hoisted_29, toDisplayString(current.value.canteen_name), 1),
              createVNode(_component_el_descriptions, {
                column: 2,
                border: "",
                size: "small"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "学校" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(current.value.school_name), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "食堂类型" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(current.value.canteen_type), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, {
                    label: "地址",
                    span: 2
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(current.value.address), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "餐位数" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(current.value.seat_count), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "最大供餐人数" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(current.value.max_diners), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "食品经营许可证" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(current.value.license_no || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "食品安全责任人" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(current.value.duty_person), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, {
                    label: "监督电话",
                    span: 2
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(current.value.duty_phone_masked), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              _cache[14] || (_cache[14] = createElementVNode("div", { class: "detail-tip" }, "以上信息由学校填报并经教育行政部门核对，接受社会监督。", -1))
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-bca280a2"]]);

export { Page, Page as default };
