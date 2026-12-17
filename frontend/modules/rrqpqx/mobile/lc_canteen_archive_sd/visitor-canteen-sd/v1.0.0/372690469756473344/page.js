const { ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, withDirectives, withKeys, vModelText, toDisplayString, Fragment, renderList, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-page" };
const _hoisted_2 = { class: "m-hero" };
const _hoisted_3 = { class: "m-search" };
const _hoisted_4 = { class: "m-stats" };
const _hoisted_5 = { class: "m-stat" };
const _hoisted_6 = { class: "m-stat" };
const _hoisted_7 = { class: "m-list" };
const _hoisted_8 = ["onClick"];
const _hoisted_9 = { class: "m-card-top" };
const _hoisted_10 = { class: "m-name" };
const _hoisted_11 = { class: "m-tag" };
const _hoisted_12 = { class: "m-school" };
const _hoisted_13 = { class: "m-line" };
const _hoisted_14 = { class: "m-line" };
const _hoisted_15 = { class: "m-line" };
const _hoisted_16 = { class: "m-foot" };
const _hoisted_17 = {
  key: 0,
  class: "m-empty"
};
const _hoisted_18 = {
  key: 0,
  class: "m-modal"
};
const _hoisted_19 = { class: "m-modal-box" };
const _hoisted_20 = { class: "m-modal-head" };
const _hoisted_21 = { class: "m-modal-body" };
const _hoisted_22 = { class: "m-detail" };
const _hoisted_23 = { class: "m-detail" };
const _hoisted_24 = { class: "m-detail" };
const _hoisted_25 = { class: "m-detail" };
const _hoisted_26 = { class: "m-detail" };
const _hoisted_27 = { class: "m-detail" };
const _hoisted_28 = { class: "m-detail" };
const _hoisted_29 = { class: "m-modal-foot" };

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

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
const dlg = ref(false);
const current = ref({});
const seatTotal = computed(() => list.value.reduce((s, c) => s + Number(c.seat_count || 0), 0));
function rowsOf(res) { const d = (res && res.data) || res || {}; return d.rows || d.records || (Array.isArray(d) ? d : []) }
async function load() {
  const res = await request({ url: '/api/lc/data-service/api_sd_public_canteen', method: 'post', data: { schoolKeyword: keyword.value || 'ALL', pageNum: 1, pageSize: 200 } });
  list.value = rowsOf(res);
}
function openDetail(c) { current.value = c; dlg.value = true; }
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[3] || (_cache[3] = createElementVNode("div", { class: "m-hero-title" }, "学校食堂信息公示", -1)),
      _cache[4] || (_cache[4] = createElementVNode("div", { class: "m-hero-sub" }, "地址、供餐规模、许可证与食品安全责任人（脱敏）", -1)),
      createElementVNode("div", _hoisted_3, [
        withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
          class: "m-input",
          placeholder: "输入学校或食堂名称",
          onKeyup: withKeys(load, ["enter"])
        }, null, 544), [
          [vModelText, keyword.value]
        ]),
        createElementVNode("button", {
          class: "m-btn-sm",
          onClick: load
        }, "查询")
      ])
    ]),
    createElementVNode("div", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        createElementVNode("b", null, toDisplayString(list.value.length), 1),
        _cache[5] || (_cache[5] = createElementVNode("span", null, "已公示食堂", -1))
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("b", null, toDisplayString(seatTotal.value), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", null, "餐位总数", -1))
      ])
    ]),
    createElementVNode("div", _hoisted_7, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (c) => {
        return (openBlock(), createElementBlock("div", {
          key: c.canteen_name + c.school_name,
          class: "m-card",
          onClick: $event => (openDetail(c))
        }, [
          createElementVNode("div", _hoisted_9, [
            createElementVNode("span", _hoisted_10, toDisplayString(c.canteen_name), 1),
            createElementVNode("span", _hoisted_11, toDisplayString(c.canteen_type), 1)
          ]),
          createElementVNode("div", _hoisted_12, toDisplayString(c.school_name), 1),
          createElementVNode("div", _hoisted_13, toDisplayString(c.address), 1),
          createElementVNode("div", _hoisted_14, "许可证号：" + toDisplayString(c.license_no || '—'), 1),
          createElementVNode("div", _hoisted_15, "餐位 / 供餐：" + toDisplayString(c.seat_count || 0) + " 位 / " + toDisplayString(c.max_diners || 0) + " 人", 1),
          createElementVNode("div", _hoisted_16, [
            createElementVNode("span", null, "责任人：" + toDisplayString(c.duty_person), 1),
            _cache[7] || (_cache[7] = createElementVNode("span", { class: "m-link" }, "查看详情", -1))
          ])
        ], 8, _hoisted_8))
      }), 128)),
      (!list.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_17, "未找到匹配的食堂"))
        : createCommentVNode("", true)
    ]),
    _cache[16] || (_cache[16] = createElementVNode("div", { class: "m-notice" }, [
      createElementVNode("div", { class: "m-notice-title" }, "公示说明"),
      createElementVNode("p", null, "仅公示已启用且持有有效许可证的食堂；电话按前三位与后四位脱敏；信息由学校维护，变更自动更新。")
    ], -1)),
    (dlg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_18, [
          createElementVNode("div", _hoisted_19, [
            createElementVNode("div", _hoisted_20, [
              createTextVNode(toDisplayString(current.value.canteen_name), 1),
              createElementVNode("button", {
                class: "m-close",
                onClick: _cache[1] || (_cache[1] = $event => (dlg.value = false))
              }, "×")
            ]),
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", _hoisted_22, [
                _cache[8] || (_cache[8] = createElementVNode("span", null, "学校", -1)),
                createElementVNode("b", null, toDisplayString(current.value.school_name), 1)
              ]),
              createElementVNode("div", _hoisted_23, [
                _cache[9] || (_cache[9] = createElementVNode("span", null, "类型", -1)),
                createElementVNode("b", null, toDisplayString(current.value.canteen_type), 1)
              ]),
              createElementVNode("div", _hoisted_24, [
                _cache[10] || (_cache[10] = createElementVNode("span", null, "地址", -1)),
                createElementVNode("b", null, toDisplayString(current.value.address), 1)
              ]),
              createElementVNode("div", _hoisted_25, [
                _cache[11] || (_cache[11] = createElementVNode("span", null, "餐位 / 供餐", -1)),
                createElementVNode("b", null, toDisplayString(current.value.seat_count) + " / " + toDisplayString(current.value.max_diners), 1)
              ]),
              createElementVNode("div", _hoisted_26, [
                _cache[12] || (_cache[12] = createElementVNode("span", null, "许可证", -1)),
                createElementVNode("b", null, toDisplayString(current.value.license_no || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_27, [
                _cache[13] || (_cache[13] = createElementVNode("span", null, "责任人", -1)),
                createElementVNode("b", null, toDisplayString(current.value.duty_person), 1)
              ]),
              createElementVNode("div", _hoisted_28, [
                _cache[14] || (_cache[14] = createElementVNode("span", null, "监督电话", -1)),
                createElementVNode("b", null, toDisplayString(current.value.duty_phone_masked), 1)
              ]),
              _cache[15] || (_cache[15] = createElementVNode("div", { class: "m-tip" }, "以上信息由学校填报并经教育行政部门核对，接受社会监督。", -1))
            ]),
            createElementVNode("div", _hoisted_29, [
              createElementVNode("button", {
                class: "m-btn",
                onClick: _cache[2] || (_cache[2] = $event => (dlg.value = false))
              }, "关闭")
            ])
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-25b1b581"]]);

export { Page, Page as default };
