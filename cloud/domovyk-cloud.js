// Domovyk — хмарна частина, пакет 1.2.11. Згенеровано build_cloud_bundle.py — не правити.
// Виконується оболонкою через new Function(); глобальні лише функції оболонки.
const __HTML = {"appStoreGoogle": "<!DOCTYPE html>\n<html lang=\"uk\">\n<head>\n<!--DOMOVYK_HEAD-->\n\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\"\n      content=\"width=device-width, initial-scale=1.0\">\n<base target=\"_top\">\n\n<title>Магазин застосунків</title>\n<link rel=\"stylesheet\"\n      href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css\">\n\n<style>\n\n    /* ====================================================================\n   common.css — спільні стилі для всіх сторінок\n   ==================================================================== */\n\n*, *::before, *::after { box-sizing: border-box; }\n\n/* ===== BASE ===== */\n\nbody {\n  margin: 0;\n  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n  background: #f5f5f5;\n  color: #333;\n}\n\n/* ===== PAGE HEADER ===== */\n\nheader {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #009688;\n  color: #fff;\n  padding: 12px 16px;\n  font-size: 1.1em;\n  font-weight: 600;\n}\n\n.header-back {\n  background: none;\n  border: none;\n  color: #fff;\n  font-size: 1em;\n  cursor: pointer;\n  padding: 0;\n  width: auto;\n  display: flex;\n  align-items: center;\n  opacity: .85;\n}\n\n.header-back:hover { opacity: 1; }\n\n/* ===== CONTAINER ===== */\n\n.container {\n  padding: 12px;\n}\n\n.container-narrow {\n  padding: 12px;\n  max-width: 600px;\n  margin: 0 auto;\n}\n\n/* ===== CARD ===== */\n\n.card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 16px;\n  box-shadow: 0 2px 6px rgba(0,0,0,.08);\n  margin-bottom: 12px;\n}\n\n.card h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n/* ===== BUTTONS ===== */\n\n.btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 14px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: .95em;\n  font-family: inherit;\n  transition: opacity .15s;\n  text-decoration: none;\n}\n\n.btn:hover    { opacity: .9; }\n.btn:active   { opacity: .8; }\n.btn:disabled { background: #aaa; cursor: not-allowed; opacity: 1; }\n\n.btn-primary   { background: #009688; color: #fff; }\n.btn-danger    { background: #e53935; color: #fff; }\n.btn-secondary { background: #e0e0e0; color: #333; }\n.btn-full      { width: 100%; }\n\n/* ===== FORM FIELDS ===== */\n\n.field {\n  margin-bottom: 16px;\n}\n\n.field label {\n  display: block;\n  margin-bottom: 6px;\n  font-size: .9em;\n  font-weight: 600;\n  color: #444;\n}\n\ninput,\nselect {\n  width: 100%;\n  padding: 10px;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  box-sizing: border-box;\n  font-size: 15px;\n  font-family: inherit;\n  color: #333;\n  background: #fff;\n}\n\ninput:focus,\nselect:focus {\n  outline: 2px solid #009688;\n  border-color: #009688;\n}\n\n/* ===== TOGGLE SWITCH ===== */\n\n.switch {\n  position: relative;\n  display: inline-block;\n  width: 46px;\n  height: 24px;\n  flex-shrink: 0;\n}\n\n.switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.slider {\n  position: absolute;\n  cursor: pointer;\n  inset: 0;\n  background: #cfd8dc;\n  transition: .2s;\n  border-radius: 999px;\n}\n\n.slider::before {\n  position: absolute;\n  content: \"\";\n  height: 18px;\n  width: 18px;\n  left: 3px;\n  top: 3px;\n  background: #fff;\n  transition: .2s;\n  border-radius: 50%;\n  box-shadow: 0 1px 3px rgba(0,0,0,.25);\n}\n\n.switch input:checked + .slider           { background: #009688; }\n.switch input:checked + .slider::before  { transform: translateX(22px); }\n\n/* ===== MODAL (show/hide via .show class) ===== */\n\n.modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0,0,0,.45);\n  display: none;\n  align-items: center;\n  justify-content: center;\n  z-index: 200;\n}\n\n.modal-backdrop.show { display: flex; }\n\n.modal {\n  position: relative;\n  background: #fff;\n  border-radius: 12px;\n  padding: 20px;\n  width: 92%;\n  max-width: 420px;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-sizing: border-box;\n  animation: modalIn .18s ease;\n}\n\n.modal h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n.modal-close {\n  position: absolute;\n  top: 8px;\n  right: 10px;\n  background: none;\n  border: none;\n  font-size: 20px;\n  cursor: pointer;\n  color: #667;\n  line-height: 1;\n  padding: 4px;\n  width: auto;\n}\n\n.modal-close:hover { color: #000; }\n\n.modal-actions {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n}\n\n.modal-actions .btn { flex: 1; }\n\n@keyframes modalIn {\n  from { transform: translateY(12px); opacity: 0; }\n  to   { transform: translateY(0);    opacity: 1; }\n}\n\n/* ===== PIN INPUT ===== */\n\n.pin-wrapper {\n  position: relative;\n  margin: 10px 0;\n}\n\n.pin-wrapper input {\n  padding-right: 44px;\n}\n\n.pin-toggle {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: #777;\n  cursor: pointer;\n  font-size: 1.1em;\n  padding: 0;\n  width: auto;\n}\n\n.pin-toggle:hover { color: #009688; }\n\n/* ===== PROGRESS ===== */\n\n.progress {\n  height: 10px;\n  background: #e0e0e0;\n  border-radius: 6px;\n  overflow: hidden;\n  margin: 10px 0;\n}\n\n.progress-bar {\n  height: 100%;\n  width: 0%;\n  background: #009688;\n  transition: width .2s;\n}\n\n/* ===== TOOLTIP ===== */\n\n.tooltip {\n  position: fixed;\n  bottom: 70px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: rgba(0,0,0,.85);\n  color: #fff;\n  padding: 8px 12px;\n  border-radius: 8px;\n  font-size: .85em;\n  max-width: 90%;\n  text-align: center;\n  z-index: 1000;\n  pointer-events: none;\n}\n\n/* ===== TOAST ===== */\n\n.toast {\n  position: fixed;\n  bottom: 20px;\n  left: 50%;\n  transform: translateX(-50%) translateY(20px);\n  background: #009688;\n  color: #fff;\n  padding: 12px 18px;\n  border-radius: 10px;\n  font-size: .95em;\n  opacity: 0;\n  pointer-events: none;\n  transition: all .4s ease;\n  z-index: 9999;\n}\n\n.toast.show {\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n\n.toast.error { background: #e53935; }\n\n/* ===== UTILITIES ===== */\n\n.hidden { display: none !important; }\n\n/* ===== RESPONSIVE ===== */\n\n@media (max-width: 600px) {\n  header { font-size: 1em; padding: 10px 14px; }\n  .container,\n  .container-narrow { padding: 8px; }\n}\n\n\n.store-toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 12px;\n}\n\n.folder-link {\n  font-size: .85em;\n  color: #009688;\n  text-decoration: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.folder-link:hover { text-decoration: underline; }\n\n.apps-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 12px;\n}\n\n.app-card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 14px;\n  box-shadow: 0 2px 6px rgba(0,0,0,.08);\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.app-card-head {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.app-card-head i {\n  font-size: 1.6em;\n  color: #009688;\n  width: 28px;\n  text-align: center;\n}\n\n.app-card-title {\n  font-weight: 600;\n}\n\n.app-card-sub {\n  font-size: .8em;\n  color: #777;\n}\n\n.instance-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 8px;\n  background: #f8fafc;\n  border-radius: 8px;\n}\n\n.instance-row .instance-name {\n  font-size: .9em;\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.instance-actions {\n  display: flex;\n  gap: 6px;\n  flex-shrink: 0;\n}\n\n.instance-actions button {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: #667;\n  font-size: 1em;\n  padding: 4px;\n  width: auto;\n}\n\n.instance-actions button:hover { color: #009688; }\n\n.empty-hint {\n  font-size: .85em;\n  color: #999;\n  text-align: center;\n  padding: 20px;\n}\n\n.conflict-warning {\n  font-size: .78em;\n  color: #e65100;\n  background: #fff3e0;\n  border-radius: 8px;\n  padding: 6px 8px;\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n}\n\n.manual-buttons {\n  display: flex;\n  gap: 6px;\n}\n\n.manual-buttons .btn {\n  flex: 1;\n  padding: 6px 8px;\n  font-size: .85em;\n}\n\n.field textarea {\n  width: 100%;\n  padding: 10px;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  box-sizing: border-box;\n  font-size: 14px;\n  font-family: inherit;\n  color: #333;\n  background: #fff;\n  resize: vertical;\n}\n\n.field textarea:focus {\n  outline: 2px solid #009688;\n  border-color: #009688;\n}\n\n#customAppPrompt,\n[data-field=\"code\"] {\n  font-family: 'Consolas', 'Courier New', monospace;\n  font-size: 12.5px;\n  background: #f8fafc;\n}\n\n.field-label-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 6px;\n}\n\n.field-label-row .icon-btn {\n  width: 28px;\n  height: 28px;\n  font-size: 13px;\n}\n\n</style>\n\n</head>\n\n<body>\n\n<header>\n  <button class=\"header-back\" onclick=\"goHome()\">\n    <i class=\"fas fa-arrow-left\"></i>\n  </button>\n  <i class=\"fas fa-store\"></i>\n  Магазин застосунків\n  <span data-i18n-slot></span>\n</header>\n<script>\n// «Назад» — на дешборд: сторінки хмари відкриваються повним переходом у фреймі Google, тож\n// history.back() там нікуди не веде. Усі сторінки на один рівень нижче дешборда\nfunction goHome() {\n  const u = <?!= JSON.stringify(APP_URL).split('/').join('\\\\/') ?>;\n  try { top.location.href = u; } catch (e) { location.href = u; }\n}\n</script>\n\n<div class=\"container\">\n\n  <div class=\"store-toolbar\">\n\n    <div class=\"field\" style=\"margin-bottom:0; min-width:220px; flex:1;\">\n      <label>Контролер</label>\n      <select id=\"controllerSelect\"></select>\n    </div>\n\n    <a class=\"folder-link\" id=\"folderLink\" href=\"#\" target=\"_blank\">\n      <i class=\"fas fa-folder-open\"></i>\n      Папка скриптів застосунків\n    </a>\n\n    <a class=\"folder-link\" href=\"#\" onclick=\"refreshDashboard(); return false;\" title=\"Оновити всі картки на дешборді негайно, не чекаючи тригера\">\n      <i class=\"fas fa-rotate\"></i>\n      Оновити дешборд\n    </a>\n\n  </div>\n\n  <div id=\"appsGrid\" class=\"apps-grid\"></div>\n\n  <div id=\"emptyHint\" class=\"empty-hint hidden\">\n    Застосунків поки немає — покладіть скрипт-проєкт застосунку\n    в папку вище, і після його першого запуску він з'явиться тут.\n  </div>\n\n</div>\n\n<!-- ===== Генерик-форма інстансу ===== -->\n<div class=\"modal-backdrop\" id=\"instanceModal\">\n  <div class=\"modal\">\n\n    <button class=\"modal-close\" onclick=\"closeInstanceModal()\">✕</button>\n\n    <h3 id=\"instanceModalTitle\">Налаштування</h3>\n\n    <div class=\"field\">\n      <label>Назва</label>\n      <input type=\"text\" id=\"instanceName\" placeholder=\"Назва інстансу\">\n    </div>\n\n    <div class=\"field\">\n      <label style=\"display:flex; align-items:center; justify-content:space-between;\">\n        Увімкнено\n        <label class=\"switch\">\n          <input type=\"checkbox\" id=\"instanceEnabled\" checked>\n          <span class=\"slider\"></span>\n        </label>\n      </label>\n    </div>\n\n    <div id=\"instanceFields\"></div>\n\n    <div class=\"modal-actions\">\n      <button class=\"btn btn-secondary\" onclick=\"closeInstanceModal()\">Скасувати</button>\n      <button class=\"btn btn-primary\" onclick=\"saveInstanceFromModal()\">Зберегти</button>\n    </div>\n\n  </div>\n</div>\n\n<div class=\"toast\" id=\"toast\"></div>\n\n<script>\n\nconst APP_URL = <?!= JSON.stringify(APP_URL).split('/').join('\\\\/') ?>;   // адреса з \\/ замість / — HtmlService вирізає подвійний слеш\n\n// Apps Script рендерить сторінку у вкладеному iframe\n// (userCodeAppPanel) — window.location.href навігує лише цей\n// iframe і зовні виглядає так, ніби клік нічого не робить.\n// top.location.href навігує весь браузерний таб.\nfunction navigateTop(url) {\n  try {\n    top.location.href = url;\n  } catch (e) {\n    window.location.href = url;\n  }\n}\n\nlet apps = [];\nlet currentControllerId = <?!= JSON.stringify(controllerId || \"\") ?>;\nlet valuesList = [];\nlet controlsList = [];\n\nlet modalAppId = null;\nlet modalInstance = null;\n\nfunction call(fn, ...args) {\n  return new Promise((resolve, reject) => {\n    __gsr\n      .withSuccessHandler(resolve)\n      .withFailureHandler(reject)\n      [fn](...args);\n  });\n}\n\nfunction showToast(text, isError) {\n  const toast = document.getElementById('toast');\n  toast.textContent = text;\n  toast.classList.toggle('error', !!isError);\n  toast.classList.add('show');\n  clearTimeout(showToast._t);\n  showToast._t = setTimeout(() => toast.classList.remove('show'), 2500);\n}\n\n// ===== КОНТРОЛЕРИ =====\n\nfunction fillControllers(controllers) {\n\n  const select = document.getElementById('controllerSelect');\n\n  try {\n    select.innerHTML = '';\n\n    if (!controllers.length) {\n      select.innerHTML = '<option value=\"\">Немає доступних контролерів</option>';\n      return;\n    }\n\n    controllers.forEach(c => {\n      const opt = document.createElement('option');\n      opt.value = c.id;\n      opt.textContent = `${c.name} (v${c.fwVersion})`;\n      select.appendChild(opt);\n    });\n\n    if (currentControllerId) {\n      select.value = currentControllerId;\n    }\n\n    if (!select.value) {\n      currentControllerId = select.value = controllers[0].id;\n    } else {\n      currentControllerId = select.value;\n    }\n\n    select.onchange = () => {\n      currentControllerId = select.value;\n      refreshAll();\n    };\n\n  } catch (e) {\n    console.error(e);\n    select.innerHTML = '<option value=\"\">Помилка завантаження</option>';\n  }\n}\n\n// ===== ДАНІ КОНТРОЛЕРА =====\n// Значення, керування й інстанси — одним викликом\n\nfunction applyControllerData(data) {\n  valuesList = data.values || [];\n  controlsList = data.controls || [];\n  appInstancesCache = data.instances || {};\n}\n\nasync function loadControllerData() {\n\n  if (!currentControllerId) {\n    applyControllerData({});\n    return;\n  }\n\n  applyControllerData(\n    await call('serverGetStoreControllerData', currentControllerId)\n  );\n}\n\nasync function refreshDashboard() {\n  try {\n    await call('serverRefreshAllPublishedStatuses');\n    showToast('Дешборд оновлено');\n  } catch (e) {\n    console.error(e);\n    showToast('Помилка оновлення дешборда', true);\n  }\n}\n\n// ===== РЕНДЕР =====\n\nfunction renderApps() {\n\n  const grid = document.getElementById('appsGrid');\n  const emptyHint = document.getElementById('emptyHint');\n\n  grid.innerHTML = '';\n\n  emptyHint.classList.toggle('hidden', apps.length > 0);\n\n  apps.forEach(app => {\n\n    const instances =\n      currentControllerId\n        ? appInstancesCache[app.id] || []\n        : [];\n\n    const card = document.createElement('div');\n    card.className = 'app-card';\n\n    card.innerHTML = `\n      <div class=\"app-card-head\">\n        <i class=\"fa-solid ${app.icon}\"></i>\n        <div>\n          <div class=\"app-card-title\">${app.name}</div>\n          <div class=\"app-card-sub\">${app.singleton ? 'Один інстанс на контролер' : 'Декілька інстансів'}</div>\n        </div>\n      </div>\n      ${app.conflictRisk ? `\n        <div class=\"conflict-warning\">\n          <i class=\"fas fa-triangle-exclamation\"></i>\n          <span>Ця автоматика керує реле сама. Не вмикайте її для того ж\n          control-ключа, що вже займає локальний застосунок на пристрої —\n          обидва можуть смикати те саме реле незалежно.</span>\n        </div>\n      ` : ''}\n      ${app.driveMoveError ? `\n        <div class=\"conflict-warning\">\n          <i class=\"fas fa-triangle-exclamation\"></i>\n          <span>Не вдалося перемістити файл застосунку в папку магазину: ${app.driveMoveError}</span>\n        </div>\n      ` : ''}\n      <div class=\"instances-container\"></div>\n      <div class=\"card-buttons\"></div>\n    `;\n\n    const instancesContainer = card.querySelector('.instances-container');\n    const buttonsContainer = card.querySelector('.card-buttons');\n\n    if (app.singleton) {\n\n      const inst = instances.find(i => i.id === 'default');\n\n      const btn = document.createElement('button');\n      btn.className = 'btn btn-primary btn-full';\n      btn.innerHTML = '<i class=\"fas fa-gear\"></i> Налаштування';\n      btn.onclick = () => app.hasCustomUI\n        ? openCustomApp(app)\n        : openInstanceModal(app, inst || { id: 'default', enabled: true });\n      buttonsContainer.appendChild(btn);\n\n      if (!app.hasCustomUI && inst) {\n        const row = document.createElement('div');\n        row.className = 'instance-row';\n        row.innerHTML = `\n          <span class=\"instance-name\">\n            ${inst.enabled === false ? '⏸ Вимкнено' : '✅ Увімкнено'}\n          </span>\n        `;\n        instancesContainer.appendChild(row);\n      }\n\n      if (app.manualControlField && inst && inst[app.manualControlField]) {\n        buttonsContainer.appendChild(\n          buildManualButtons(inst[app.manualControlField])\n        );\n      }\n\n    } else {\n\n      instances.forEach(inst => {\n\n        const row = document.createElement('div');\n        row.className = 'instance-row';\n\n        row.innerHTML = `\n          <span class=\"instance-name\">\n            ${inst.enabled === false ? '⏸' : '✅'} ${inst.name || inst.id}\n          </span>\n          <span class=\"instance-actions\">\n            <button title=\"Редагувати\"><i class=\"fas fa-pen\"></i></button>\n            <button title=\"Видалити\"><i class=\"fas fa-trash\"></i></button>\n          </span>\n        `;\n\n        const [editBtn, deleteBtn] = row.querySelectorAll('button');\n\n        editBtn.onclick = () => openInstanceModal(app, inst);\n        deleteBtn.onclick = () => deleteInstance(app, inst);\n\n        instancesContainer.appendChild(row);\n\n        if (app.manualControlField && inst[app.manualControlField]) {\n          instancesContainer.appendChild(\n            buildManualButtons(inst[app.manualControlField])\n          );\n        }\n      });\n\n      const addBtn = document.createElement('button');\n      addBtn.className = 'btn btn-secondary btn-full';\n      addBtn.innerHTML = '<i class=\"fas fa-plus\"></i> Додати';\n      addBtn.onclick = () => openInstanceModal(app, { enabled: true });\n      buttonsContainer.appendChild(addBtn);\n    }\n\n    grid.appendChild(card);\n  });\n}\n\n// ===== ІНСТАНСИ: ЗАВАНТАЖЕННЯ =====\n\nlet appInstancesCache = {};\n\nasync function loadAllInstances() {\n\n  if (!currentControllerId) {\n    appInstancesCache = {};\n    return;\n  }\n\n  // усі застосунки одним викликом (раніше — по виклику на кожен)\n  appInstancesCache =\n    await call('serverGetAllAppInstances', currentControllerId);\n}\n\n// ===== РУЧНЕ КЕРУВАННЯ (напр. device_control, charger) =====\n\nfunction buildManualButtons(controlKey) {\n\n  const wrap = document.createElement('div');\n  wrap.className = 'manual-buttons';\n\n  const onBtn = document.createElement('button');\n  onBtn.className = 'btn btn-primary';\n  onBtn.textContent = 'Увімк';\n  onBtn.onclick = () => sendManualControl(controlKey, 1);\n\n  const offBtn = document.createElement('button');\n  offBtn.className = 'btn btn-secondary';\n  offBtn.textContent = 'Вимк';\n  offBtn.onclick = () => sendManualControl(controlKey, 0);\n\n  wrap.appendChild(onBtn);\n  wrap.appendChild(offBtn);\n\n  return wrap;\n}\n\nasync function sendManualControl(controlKey, state) {\n\n  try {\n    // контролер читає payload.value.state — голе число давало state = 0\n    await call('serverqueueControl', currentControllerId, controlKey, { state: state });\n    showToast('Команду відправлено в чергу');\n  } catch (e) {\n    console.error(e);\n    showToast('Помилка відправлення команди', true);\n  }\n}\n\n// ===== КАСТОМНА СТОРІНКА (напр. energyGoogle) =====\n\nfunction openCustomApp(app) {\n\n  if (!currentControllerId) {\n    showToast('Оберіть контролер', true);\n    return;\n  }\n\n  const url =\n    APP_URL + '?page=' + encodeURIComponent(app.customPage) +\n    '&controllerId=' + encodeURIComponent(currentControllerId);\n\n  navigateTop(url);\n}\n\n// ===== ГЕНЕРИК-ФОРМА ІНСТАНСУ =====\n\nfunction fieldInputHtml(field, currentValue) {\n\n  const name = field.name;\n\n  if (field.kind === 'checkbox') {\n    const checked = currentValue !== undefined ? !!currentValue : !!field.default;\n    return `\n      <div class=\"field\">\n        <label style=\"display:flex; align-items:center; justify-content:space-between;\">\n          ${field.label || name}\n          <label class=\"switch\">\n            <input type=\"checkbox\" data-field=\"${name}\" ${checked ? 'checked' : ''}>\n            <span class=\"slider\"></span>\n          </label>\n        </label>\n      </div>\n    `;\n  }\n\n  if (field.kind === 'valueKey' || field.kind === 'controlKey') {\n\n    const options = field.kind === 'valueKey' ? valuesList : controlsList;\n    const selected = currentValue !== undefined ? currentValue : field.default;\n\n    const optionsHtml = ['<option value=\"\">— не обрано —</option>']\n      .concat(options.map(o => {\n        const label = o.label || o.key;\n        const isSelected = String(o.key) === String(selected) ? 'selected' : '';\n        return `<option value=\"${o.key}\" ${isSelected}>${label}</option>`;\n      }))\n      .join('');\n\n    return `\n      <div class=\"field\">\n        <label>${field.label || name}</label>\n        <select data-field=\"${name}\">${optionsHtml}</select>\n      </div>\n    `;\n  }\n\n  if (field.kind === 'textarea') {\n    const value = currentValue !== undefined ? currentValue : (field.default ?? '');\n    return `\n      <div class=\"field\">\n        <label>${field.label || name}</label>\n        <textarea data-field=\"${name}\" rows=\"4\">${value}</textarea>\n      </div>\n    `;\n  }\n\n  const type = field.kind === 'number' ? 'number' : 'text';\n  const value = currentValue !== undefined ? currentValue : (field.default ?? '');\n\n  return `\n    <div class=\"field\">\n      <label>${field.label || name}</label>\n      <input type=\"${type}\" ${type === 'number' ? 'step=\"any\"' : ''} data-field=\"${name}\" value=\"${value}\">\n    </div>\n  `;\n}\n\n// --------------------------------------------------\n// Конструктор додатків: живий промпт для AI-агента + перевірка\n// синтаксису вставленого коду перед збереженням.\n// --------------------------------------------------\n\nconst CUSTOM_APP_PROMPT_TEMPLATE_HEADER =\n`Напиши Google Apps Script функцію для розумного дому. Вимоги:\n\n1. Функція повинна називатись рівно так: function runCustomApp(ctx) { ... }\n2. Використовуй ЛИШЕ методи об'єкта ctx, наведені нижче.\n3. Без нескінченних циклів і без Utilities.sleep — функція виконується в спільному тригері раз на кілька хвилин.\n\nДоступний контекст (ctx):\n- ctx.controllerId: string — id контролера\n- ctx.instance: object — поточний конфіг цього інстансу (усі поля форми)\n- ctx.getValues(): [{key, label, value, valid}] — усі виміряні значення на цьому контролері\n- ctx.getControls(): [{key, label}] — усі доступні реле/control-ключі на цьому контролері\n- ctx.queueControl(key, state): ставить команду на реле в чергу (state — 0 або 1)\n- ctx.sendTelegram(text): надсилає повідомлення в Telegram\n- ctx.getState(): object|null — стан, збережений попереднім запуском (для пам'яті між тіками)\n- ctx.setState(obj): зберігає довільний JSON-стан до наступного запуску\n- ctx.publishStatus({value, status, online}): показує статус на дешборді (status: \"OK\"|\"WARN\"|\"ERROR\")\n\nКнопка \"Тест\" у магазині виконує цю саму функцію з живими поточними\nзначеннями, але queueControl/sendTelegram/setState/publishStatus лише\nлогуються (нічого не відправляється насправді) — це нормально, окремої\nтестової функції писати не потрібно.`;\n\nfunction buildCustomAppPrompt(instance) {\n\n  const valuesText = valuesList.length\n    ? valuesList.map(v =>\n        `- ${v.key} — ${v.label}` + (v.valid ? ` (поточне: ${v.value})` : ' (офлайн)')\n      ).join('\\n')\n    : '(немає даних — оберіть контролер)';\n\n  const controlsText = controlsList.length\n    ? controlsList.map(c => `- ${c.key} — ${c.label}`).join('\\n')\n    : '(немає даних — оберіть контролер)';\n\n  const description = (instance.description || '').trim() || '(опис ще не вказано)';\n\n  return CUSTOM_APP_PROMPT_TEMPLATE_HEADER + `\n\nЩо повинен робити додаток:\n${description}\n\nДоступні виміряні значення на цьому контролері:\n${valuesText}\n\nДоступні реле/control-параметри на цьому контролері:\n${controlsText}\n\nПоверни ЛИШЕ код функції runCustomApp, без пояснень.`;\n}\n\nfunction customAppFieldsHtml(instance) {\n  return `\n    <div class=\"field\">\n      <label>Опис: що повинен робити додаток</label>\n      <textarea data-field=\"description\" rows=\"3\"\n        placeholder=\"Напр.: якщо температура на вулиці нижче 2°C, вмикати реле підігріву труби\">${instance.description || ''}</textarea>\n    </div>\n\n    <div class=\"field\">\n      <div class=\"field-label-row\">\n        <label style=\"margin-bottom:0\">Промпт для AI-агента</label>\n        <button type=\"button\" class=\"icon-btn\" id=\"copyPromptBtn\" title=\"Копіювати\">\n          <i class=\"fas fa-copy\"></i>\n        </button>\n      </div>\n      <textarea id=\"customAppPrompt\" rows=\"10\" readonly></textarea>\n    </div>\n\n    <div class=\"field\">\n      <label>Код (вставте відповідь AI)</label>\n      <textarea data-field=\"code\" rows=\"8\"\n        placeholder=\"function runCustomApp(ctx) { ... }\">${instance.code || ''}</textarea>\n      <div id=\"customCodeError\" style=\"color:#e53935; font-size:.8em; margin-top:4px;\"></div>\n    </div>\n\n    <div class=\"field\">\n      <button type=\"button\" class=\"btn btn-secondary btn-full\" onclick=\"runCustomAppTest()\">\n        <i class=\"fas fa-flask\"></i> Тест (без реальних дій)\n      </button>\n      <div id=\"customAppTestResults\" style=\"\n        display:none; margin-top:8px; padding:8px; border-radius:8px;\n        background:#f8fafc; font-family:'Consolas','Courier New',monospace;\n        font-size:12px; white-space:pre-wrap;\"></div>\n    </div>\n  `;\n}\n\n// Сухий прогін коду прямо в браузері: ctx.queueControl/sendTelegram/\n// setState/publishStatus лише пишуть у лог, нічого реально не\n// відправляється — браузерний JS фізично не має доступу до\n// PropertiesService/UrlFetchApp тощо, тож це безпечно за визначенням.\nfunction runCustomAppTest() {\n\n  const resultsEl = document.getElementById('customAppTestResults');\n  resultsEl.style.display = 'block';\n\n  const code =\n    (document.querySelector('#instanceFields [data-field=\"code\"]').value || '').trim();\n\n  if (!code) {\n    resultsEl.textContent = 'Спершу вставте код.';\n    return;\n  }\n\n  const log = [];\n\n  const ctx = {\n    controllerId: currentControllerId,\n    instance: modalInstance,\n    getValues: () => valuesList,\n    getControls: () => controlsList,\n    queueControl: (key, state) => log.push(`🔌 queueControl(${JSON.stringify(key)}, ${JSON.stringify(state)})`),\n    sendTelegram: (text) => log.push(`💬 sendTelegram(${JSON.stringify(text)})`),\n    getState: () => null,\n    setState: (obj) => log.push(`💾 setState(${JSON.stringify(obj)})`),\n    publishStatus: (status) => log.push(`📊 publishStatus(${JSON.stringify(status)})`)\n  };\n\n  try {\n    const fn = new Function('ctx', code + '\\nreturn runCustomApp(ctx);');\n    const returnValue = fn(ctx);\n\n    log.push('✅ Виконано без помилок' +\n      (returnValue !== undefined ? ` (повернуто: ${JSON.stringify(returnValue)})` : ''));\n\n  } catch (e) {\n    log.push('❌ Помилка: ' + e.message);\n  }\n\n  resultsEl.textContent =\n    log.length ? log.join('\\n') : '(функція нічого не викликала з ctx)';\n}\n\nfunction wireCustomAppPromptPreview(instance) {\n\n  const descEl = document.querySelector('#instanceFields [data-field=\"description\"]');\n  const promptEl = document.getElementById('customAppPrompt');\n\n  function refresh() {\n    promptEl.value =\n      buildCustomAppPrompt(Object.assign({}, instance, { description: descEl.value }));\n  }\n\n  refresh();\n  descEl.addEventListener('input', refresh);\n\n  document.getElementById('copyPromptBtn').onclick = async () => {\n    try {\n      await navigator.clipboard.writeText(promptEl.value);\n    } catch (e) {\n      promptEl.removeAttribute('readonly');\n      promptEl.select();\n      document.execCommand('copy');\n      promptEl.setAttribute('readonly', 'true');\n    }\n    showToast('Промпт скопійовано');\n  };\n}\n\n// Спільні поля на кожній картці незалежно від типу (як\n// buildIconSettings/buildViewSettings/buildUnitSettings/\n// buildAlertSettings в локальному application.html).\nconst UNIT_OPTIONS = ['', '%', '°C', 'В', 'А', 'кВт', 'Вт'];\n\nfunction commonFieldsHtml(app, instance) {\n\n  const icon = instance.icon || app.icon || 'fa-circle';\n  const view = instance.view || app.defaultView || 'icon';\n  const unit = instance.unit || '';\n\n  let html = `\n    <div class=\"field\">\n      <label>Іконка (FontAwesome)</label>\n      <input type=\"text\" data-common=\"icon\" value=\"${icon}\" placeholder=\"fa-circle\">\n    </div>\n\n    <div class=\"field\">\n      <label>Відображення на дешборді</label>\n      <select data-common=\"view\">\n        <option value=\"card\"    ${view === 'card' ? 'selected' : ''}>Card</option>\n        <option value=\"icon\"    ${view === 'icon' ? 'selected' : ''}>Icon</option>\n        <option value=\"value\"   ${view === 'value' ? 'selected' : ''}>Value</option>\n        <option value=\"alert\"   ${view === 'alert' ? 'selected' : ''}>Alert</option>\n        <option value=\"weather\" ${view === 'weather' ? 'selected' : ''}>Weather</option>\n      </select>\n    </div>\n\n    <div class=\"field\">\n      <label>Одиниці виміру</label>\n      <select data-common=\"unit\">\n        ${UNIT_OPTIONS.map(u =>\n          `<option value=\"${u}\" ${u === unit ? 'selected' : ''}>${u || 'Без одиниць'}</option>`\n        ).join('')}\n      </select>\n    </div>\n  `;\n\n  if (app.hasAlert) {\n\n    const defaults = app.alertDefaults || {};\n\n    const alertText  = instance.alertText  !== undefined ? instance.alertText  : (defaults.alertText  || '');\n    const normalText = instance.normalText !== undefined ? instance.normalText : (defaults.normalText || '');\n    const night      = instance.night !== undefined ? instance.night : !!defaults.night;\n\n    html += `\n      <div class=\"field\">\n        <label>Текст алерта</label>\n        <input type=\"text\" data-common=\"alertText\" value=\"${alertText}\">\n      </div>\n\n      <div class=\"field\">\n        <label>Текст нормалізації</label>\n        <input type=\"text\" data-common=\"normalText\" value=\"${normalText}\">\n      </div>\n\n      <div class=\"field\">\n        <label style=\"display:flex; align-items:center; justify-content:space-between;\">\n          Дозволити вночі\n          <label class=\"switch\">\n            <input type=\"checkbox\" data-common=\"night\" ${night ? 'checked' : ''}>\n            <span class=\"slider\"></span>\n          </label>\n        </label>\n      </div>\n    `;\n  }\n\n  return html;\n}\n\nfunction openInstanceModal(app, instance) {\n\n  if (!currentControllerId) {\n    showToast('Оберіть контролер', true);\n    return;\n  }\n\n  modalAppId = app.id;\n  modalInstance = instance;\n\n  document.getElementById('instanceModalTitle').textContent = app.name;\n  document.getElementById('instanceName').value = instance.name || '';\n  document.getElementById('instanceName').closest('.field').style.display =\n    app.singleton ? 'none' : '';\n  document.getElementById('instanceEnabled').checked = instance.enabled !== false;\n\n  const fieldsContainer = document.getElementById('instanceFields');\n\n  if (app.id === 'custom_app') {\n\n    fieldsContainer.innerHTML =\n      customAppFieldsHtml(instance) + commonFieldsHtml(app, instance);\n\n    wireCustomAppPromptPreview(instance);\n\n  } else {\n\n    fieldsContainer.innerHTML =\n      (app.settingsSchema || [])\n        .filter(f => f.name !== 'enabled')\n        .map(f => fieldInputHtml(f, instance[f.name]))\n        .join('')\n      + commonFieldsHtml(app, instance);\n  }\n\n  document.getElementById('instanceModal').classList.add('show');\n}\n\nfunction closeInstanceModal() {\n  document.getElementById('instanceModal').classList.remove('show');\n  modalAppId = null;\n  modalInstance = null;\n}\n\nasync function saveInstanceFromModal() {\n\n  if (!modalAppId)\n    return;\n\n  const app = apps.find(a => a.id === modalAppId);\n\n  const instance = Object.assign({}, modalInstance, {\n    id: app.singleton ? 'default' : (modalInstance.id || undefined),\n    enabled: document.getElementById('instanceEnabled').checked\n  });\n\n  if (!app.singleton) {\n    instance.name = document.getElementById('instanceName').value.trim();\n  }\n\n  document.querySelectorAll('#instanceFields [data-field]').forEach(el => {\n\n    const name = el.dataset.field;\n    let value;\n\n    if (el.type === 'checkbox') {\n      value = el.checked;\n    } else if (el.tagName === 'SELECT') {\n      value = el.value ? Number(el.value) || el.value : null;\n    } else if (el.type === 'number') {\n      value = el.value === '' ? null : Number(el.value);\n    } else {\n      value = el.value;\n    }\n\n    instance[name] = value;\n  });\n\n  document.querySelectorAll('#instanceFields [data-common]').forEach(el => {\n\n    const name = el.dataset.common;\n\n    instance[name] = el.type === 'checkbox' ? el.checked : el.value;\n  });\n\n  if (app.id === 'custom_app') {\n\n    const errorEl = document.getElementById('customCodeError');\n    errorEl.textContent = '';\n\n    const code = (instance.code || '').trim();\n\n    if (code) {\n      try {\n        new Function('ctx', code + '\\nreturn runCustomApp(ctx);');\n      } catch (e) {\n        errorEl.textContent = 'Помилка синтаксису в коді: ' + e.message;\n        showToast('Виправте помилку в коді перед збереженням', true);\n        return;\n      }\n    }\n  }\n\n  try {\n    await call('serverSaveAppInstance', app.id, currentControllerId, instance);\n    showToast('Збережено');\n    closeInstanceModal();\n    await loadAllInstances();\n    renderApps();\n  } catch (e) {\n    console.error(e);\n    showToast('Помилка збереження', true);\n  }\n}\n\nasync function deleteInstance(app, instance) {\n\n  try {\n    await call('serverDeleteAppInstance', app.id, currentControllerId, instance.id);\n    showToast('Видалено');\n\n    // Оптимістично прибираємо з локального кешу одразу — не\n    // чекаємо мережевий round-trip, щоб рядок не \"висів\" на\n    // картці до наступного перезавантаження.\n    if (appInstancesCache[app.id]) {\n      appInstancesCache[app.id] =\n        appInstancesCache[app.id].filter(i => i.id !== instance.id);\n    }\n\n    renderApps();\n\n    await loadAllInstances();\n    renderApps();\n  } catch (e) {\n    console.error(e);\n    showToast('Помилка видалення', true);\n  }\n}\n\n// ===== ІНІЦІАЛІЗАЦІЯ =====\n\nasync function refreshAll() {\n\n  await loadControllerData();\n  renderApps();\n}\n\n// Deep-link з дешборда (\"Налаштування\" на картці): ?openApp=<appId>\n// &openInstance=<instanceId> одразу відкриває модалку цього інстансу.\nasync function openFromUrlParams() {\n\n  const params = new URLSearchParams(window.location.search);\n\n  const openAppId = params.get('openApp');\n  const openInstanceId = params.get('openInstance');\n\n  if (!openAppId)\n    return;\n\n  const app = apps.find(a => a.id === openAppId);\n\n  if (!app) {\n    showToast('Застосунок не знайдено в каталозі', true);\n    return;\n  }\n\n  if (app.hasCustomUI) {\n    openCustomApp(app);\n    return;\n  }\n\n  const instances = appInstancesCache[app.id] || [];\n\n  const instance =\n    instances.find(i => i.id === openInstanceId) ||\n    { id: openInstanceId || 'default', enabled: true };\n\n  openInstanceModal(app, instance);\n}\n\n// Усе для першого показу — одним викликом serverGetStoreBundle\nasync function init() {\n\n  try {\n    const bundle = await call('serverGetStoreBundle', currentControllerId);\n\n    currentControllerId = bundle.controllerId;\n    fillControllers(bundle.controllers);\n\n    apps = bundle.apps || [];\n    applyControllerData(bundle);\n\n    if (bundle.folderUrl)\n      document.getElementById('folderLink').href = bundle.folderUrl;\n\n  } catch (e) {\n    console.error(e);\n\n    const opt = document.createElement('option');\n    opt.value = '';\n    opt.textContent = 'Помилка завантаження: ' + (e && e.message ? e.message : e);\n\n    const select = document.getElementById('controllerSelect');\n    select.innerHTML = '';\n    select.appendChild(opt);\n  }\n\n  renderApps();\n  await openFromUrlParams();\n}\n\ninit();\n\n</script>\n\n</body>\n</html>\n", "assistantGoogle": "<!DOCTYPE html>\n<html lang=\"uk\">\n<head>\n<!--DOMOVYK_HEAD-->\n\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\"\n      content=\"width=device-width, initial-scale=1.0\">\n\n<title>Доступ до помічника</title>\n<link rel=\"stylesheet\"\n      href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css\">\n\n<style>\n\n    /* ====================================================================\n   common.css — спільні стилі для всіх сторінок\n   ==================================================================== */\n\n*, *::before, *::after { box-sizing: border-box; }\n\n/* ===== BASE ===== */\n\nbody {\n  margin: 0;\n  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n  background: #f5f5f5;\n  color: #333;\n}\n\n/* ===== PAGE HEADER ===== */\n\nheader {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #009688;\n  color: #fff;\n  padding: 12px 16px;\n  font-size: 1.1em;\n  font-weight: 600;\n}\n\n.header-back {\n  background: none;\n  border: none;\n  color: #fff;\n  font-size: 1em;\n  cursor: pointer;\n  padding: 0;\n  width: auto;\n  display: flex;\n  align-items: center;\n  opacity: .85;\n}\n\n.header-back:hover { opacity: 1; }\n\n/* ===== CONTAINER ===== */\n\n.container {\n  padding: 12px;\n}\n\n.container-narrow {\n  padding: 12px;\n  max-width: 600px;\n  margin: 0 auto;\n}\n\n/* ===== CARD ===== */\n\n.card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 16px;\n  box-shadow: 0 2px 6px rgba(0,0,0,.08);\n  margin-bottom: 12px;\n}\n\n.card h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n/* ===== BUTTONS ===== */\n\n.btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 14px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: .95em;\n  font-family: inherit;\n  transition: opacity .15s;\n  text-decoration: none;\n}\n\n.btn:hover    { opacity: .9; }\n.btn:active   { opacity: .8; }\n.btn:disabled { background: #aaa; cursor: not-allowed; opacity: 1; }\n\n.btn-primary   { background: #009688; color: #fff; }\n.btn-danger    { background: #e53935; color: #fff; }\n.btn-secondary { background: #e0e0e0; color: #333; }\n.btn-full      { width: 100%; }\n\n/* ===== FORM FIELDS ===== */\n\n.field {\n  margin-bottom: 16px;\n}\n\n.field label {\n  display: block;\n  margin-bottom: 6px;\n  font-size: .9em;\n  font-weight: 600;\n  color: #444;\n}\n\ninput,\nselect {\n  width: 100%;\n  padding: 10px;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  box-sizing: border-box;\n  font-size: 15px;\n  font-family: inherit;\n  color: #333;\n  background: #fff;\n}\n\ninput:focus,\nselect:focus {\n  outline: 2px solid #009688;\n  border-color: #009688;\n}\n\n/* ===== TOGGLE SWITCH ===== */\n\n.switch {\n  position: relative;\n  display: inline-block;\n  width: 46px;\n  height: 24px;\n  flex-shrink: 0;\n}\n\n.switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.slider {\n  position: absolute;\n  cursor: pointer;\n  inset: 0;\n  background: #cfd8dc;\n  transition: .2s;\n  border-radius: 999px;\n}\n\n.slider::before {\n  position: absolute;\n  content: \"\";\n  height: 18px;\n  width: 18px;\n  left: 3px;\n  top: 3px;\n  background: #fff;\n  transition: .2s;\n  border-radius: 50%;\n  box-shadow: 0 1px 3px rgba(0,0,0,.25);\n}\n\n.switch input:checked + .slider           { background: #009688; }\n.switch input:checked + .slider::before  { transform: translateX(22px); }\n\n/* ===== MODAL (show/hide via .show class) ===== */\n\n.modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0,0,0,.45);\n  display: none;\n  align-items: center;\n  justify-content: center;\n  z-index: 200;\n}\n\n.modal-backdrop.show { display: flex; }\n\n.modal {\n  position: relative;\n  background: #fff;\n  border-radius: 12px;\n  padding: 20px;\n  width: 92%;\n  max-width: 420px;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-sizing: border-box;\n  animation: modalIn .18s ease;\n}\n\n.modal h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n.modal-close {\n  position: absolute;\n  top: 8px;\n  right: 10px;\n  background: none;\n  border: none;\n  font-size: 20px;\n  cursor: pointer;\n  color: #667;\n  line-height: 1;\n  padding: 4px;\n  width: auto;\n}\n\n.modal-close:hover { color: #000; }\n\n.modal-actions {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n}\n\n.modal-actions .btn { flex: 1; }\n\n@keyframes modalIn {\n  from { transform: translateY(12px); opacity: 0; }\n  to   { transform: translateY(0);    opacity: 1; }\n}\n\n/* ===== PIN INPUT ===== */\n\n.pin-wrapper {\n  position: relative;\n  margin: 10px 0;\n}\n\n.pin-wrapper input {\n  padding-right: 44px;\n}\n\n.pin-toggle {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: #777;\n  cursor: pointer;\n  font-size: 1.1em;\n  padding: 0;\n  width: auto;\n}\n\n.pin-toggle:hover { color: #009688; }\n\n/* ===== PROGRESS ===== */\n\n.progress {\n  height: 10px;\n  background: #e0e0e0;\n  border-radius: 6px;\n  overflow: hidden;\n  margin: 10px 0;\n}\n\n.progress-bar {\n  height: 100%;\n  width: 0%;\n  background: #009688;\n  transition: width .2s;\n}\n\n/* ===== TOOLTIP ===== */\n\n.tooltip {\n  position: fixed;\n  bottom: 70px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: rgba(0,0,0,.85);\n  color: #fff;\n  padding: 8px 12px;\n  border-radius: 8px;\n  font-size: .85em;\n  max-width: 90%;\n  text-align: center;\n  z-index: 1000;\n  pointer-events: none;\n}\n\n/* ===== TOAST ===== */\n\n.toast {\n  position: fixed;\n  bottom: 20px;\n  left: 50%;\n  transform: translateX(-50%) translateY(20px);\n  background: #009688;\n  color: #fff;\n  padding: 12px 18px;\n  border-radius: 10px;\n  font-size: .95em;\n  opacity: 0;\n  pointer-events: none;\n  transition: all .4s ease;\n  z-index: 9999;\n}\n\n.toast.show {\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n\n.toast.error { background: #e53935; }\n\n/* ===== UTILITIES ===== */\n\n.hidden { display: none !important; }\n\n/* ===== RESPONSIVE ===== */\n\n@media (max-width: 600px) {\n  header { font-size: 1em; padding: 10px 14px; }\n  .container,\n  .container-narrow { padding: 8px; }\n}\n\n.container-narrow {\n  max-width: 640px;\n}\n\n.section-title {\n  font-weight: 600;\n  margin: 4px 0 10px;\n}\n\n.hint {\n  color: #666;\n  font-size: .85em;\n  margin: 4px 0 10px;\n}\n\n.field {\n  margin-bottom: 12px;\n}\n\n.field label {\n  display: block;\n  font-size: .95em;\n  margin-bottom: 4px;\n}\n\n.field input {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 10px;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  font-size: 1em;\n}\n\nbutton {\n  background: #009688;\n  color: #fff;\n  border: none;\n  padding: 10px 16px;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 1em;\n}\n\nbutton.danger {\n  background: #e53935;\n  padding: 6px 12px;\n  font-size: .9em;\n}\n\n.status {\n  margin-top: 10px;\n  color: #009688;\n  font-size: .9em;\n}\n\n.key-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 0;\n  border-bottom: 1px solid #eee;\n}\n\n.key-row .name {\n  flex: 1;\n}\n\n.key-row .meta {\n  color: #888;\n  font-size: .8em;\n}\n\n.newlink {\n  background: #e0f2f1;\n  border-radius: 8px;\n  padding: 12px;\n  margin-top: 12px;\n  word-break: break-all;\n  font-size: .9em;\n}\n\n.log-row {\n  font-size: .85em;\n  padding: 4px 0;\n  border-bottom: 1px solid #f0f0f0;\n}\n</style>\n\n</head>\n\n<body>\n\n<header>\n  <button class=\"header-back\" onclick=\"goHome()\">\n    <i class=\"fas fa-arrow-left\"></i>\n  </button>\n  <i class=\"fas fa-comments\"></i>\n  Доступ до помічника\n  <span data-i18n-slot></span>\n</header>\n<script>\n// «Назад» — на дешборд: сторінки хмари відкриваються повним переходом у фреймі Google, тож\n// history.back() там нікуди не веде. Усі сторінки на один рівень нижче дешборда\nfunction goHome() {\n  const u = <?!= JSON.stringify(APP_URL).split('/').join('\\\\/') ?>;\n  try { top.location.href = u; } catch (e) { location.href = u; }\n}\n</script>\n\n<div class=\"container container-narrow\">\n\n  <div class=\"card\">\n    <div class=\"section-title\">Люди з доступом</div>\n    <div class=\"hint\">\n      Кожна людина отримує власне посилання на чат-помічник. Відкрийте його на телефоні\n      й додайте на головний екран. Ім'я видно в журналі й у повідомленнях Telegram.\n    </div>\n\n    <div id=\"keys\">Завантаження…</div>\n\n    <div class=\"field\" style=\"margin-top:14px\">\n      <label>Нова людина</label>\n      <input id=\"newName\" maxlength=\"40\" placeholder=\"Наприклад: Дружина\">\n    </div>\n    <button onclick=\"addKey()\">Видати посилання</button>\n\n    <div id=\"newLink\"></div>\n  </div>\n\n  <div class=\"card\">\n    <div class=\"section-title\">Модель</div>\n    <div class=\"hint\">\n      Помічник працює через OpenRouter (openrouter.ai). Створіть там ключ і вставте його нижче.\n      Безкоштовні моделі мають денний ліміт запитів; запасна модель використовується,\n      коли основна недоступна.\n    </div>\n\n    <div class=\"field\">\n      <label>Ключ OpenRouter <span id=\"keyMask\" class=\"hint\"></span></label>\n      <input id=\"apiKey\" type=\"password\" autocomplete=\"off\" placeholder=\"sk-or-… (порожньо — лишити поточний)\">\n    </div>\n\n    <div class=\"field\">\n      <label>Модель</label>\n      <input id=\"model\">\n    </div>\n\n    <div class=\"field\">\n      <label>Запасна модель (порожньо — без запасної)</label>\n      <input id=\"fallbackModel\">\n    </div>\n\n    <div class=\"field\">\n      <label>Адреса хмари для посилань (/exec)</label>\n      <input id=\"baseUrl\" placeholder=\"Визначається автоматично після першого відкриття чату\">\n      <div class=\"hint\" id=\"detectedUrl\"></div>\n    </div>\n\n    <button onclick=\"saveConfig()\">Зберегти</button>\n    <div class=\"status\" id=\"cfgStatus\"></div>\n  </div>\n\n  <div class=\"card\">\n    <div class=\"section-title\">Журнал дій через помічника</div>\n    <div id=\"log\">Завантаження…</div>\n  </div>\n\n</div>\n\n<script>\n\nfunction call(fn, ...args) {\n  return new Promise((resolve, reject) => {\n    __gsr.withSuccessHandler(resolve).withFailureHandler(reject)[fn](...args);\n  });\n}\n\nfunction esc(s) {\n  return String(s == null ? '' : s).replace(/[&<>\"]/g,\n    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;' }[c]));\n}\n\nfunction when(iso) {\n  return iso ? new Date(iso).toLocaleString('uk-UA') : 'ще не користувався';\n}\n\nasync function loadKeys() {\n  const el = document.getElementById('keys');\n  try {\n    const keys = await call('serverAssistantListKeys');\n    if (!keys.length) {\n      el.innerHTML = '<div class=\"hint\">Посилань ще немає.</div>';\n      return;\n    }\n    el.innerHTML = keys.map(k =>\n      '<div class=\"key-row\"><div class=\"name\"><b>' + esc(k.name) + '</b>' +\n      '<div class=\"meta\">видано ' + esc(when(k.created)) + ' · востаннє: ' + esc(when(k.lastUsed)) + '</div></div>' +\n      '<button class=\"danger\" data-id=\"' + esc(k.id) + '\" data-name=\"' + esc(k.name) + '\">Відкликати</button></div>'\n    ).join('');\n    el.querySelectorAll('button[data-id]').forEach(b =>\n      b.onclick = () => revokeKey(b.dataset.id, b.dataset.name));\n  } catch (e) {\n    el.textContent = 'Помилка: ' + e.message;\n  }\n}\n\nasync function addKey() {\n  const name = document.getElementById('newName').value.trim();\n  if (!name) return;\n\n  const out = document.getElementById('newLink');\n  out.innerHTML = '';\n\n  try {\n    const r = await call('serverAssistantAddKey', name);\n    document.getElementById('newName').value = '';\n\n    out.innerHTML = r.url\n      ? '<div class=\"newlink\"><b>Посилання для «' + esc(r.name) + '»</b> — збережіть зараз, ' +\n        'повторно його не показати:<br><br><a href=\"' + esc(r.url) + '\" target=\"_blank\">' + esc(r.url) + '</a>' +\n        '<br><br><button id=\"copyBtn\">Скопіювати</button></div>'\n      : '<div class=\"newlink\">Ключ створено, але адреса хмари ще невідома. Вкажіть її в полі ' +\n        '«Адреса хмари» нижче й додайте до неї <b>?k=' + esc(r.key) + '</b></div>';\n\n    const cb = document.getElementById('copyBtn');\n    if (cb) cb.onclick = () => copyLink(r.url);\n\n    loadKeys();\n  } catch (e) {\n    out.textContent = 'Помилка: ' + e.message;\n  }\n}\n\nfunction copyLink(url) {\n  navigator.clipboard.writeText(url).then(\n    () => alert('Скопійовано'),\n    () => prompt('Скопіюйте посилання:', url));\n}\n\nasync function revokeKey(id, name) {\n  if (!confirm('Відкликати доступ для «' + name + '»? Посилання перестане працювати.')) return;\n  await call('serverAssistantRevokeKey', id);\n  loadKeys();\n}\n\nasync function loadConfig() {\n  try {\n    const c = await call('serverAssistantGetConfig');\n    document.getElementById('keyMask').textContent = c.hasApiKey ? '(задано: ' + c.apiKeyMask + ')' : '(не задано)';\n    document.getElementById('model').value = c.model;\n    document.getElementById('fallbackModel').value = c.fallbackModel;\n    document.getElementById('baseUrl').value = c.baseUrl;\n    document.getElementById('detectedUrl').textContent =\n      c.detectedUrl ? 'Визначено автоматично: ' + c.detectedUrl : '';\n  } catch (e) {\n    document.getElementById('cfgStatus').textContent = 'Помилка: ' + e.message;\n  }\n}\n\nasync function saveConfig() {\n  const st = document.getElementById('cfgStatus');\n  try {\n    await call('serverAssistantSaveConfig', {\n      apiKey: document.getElementById('apiKey').value.trim(),\n      model: document.getElementById('model').value.trim(),\n      fallbackModel: document.getElementById('fallbackModel').value.trim(),\n      baseUrl: document.getElementById('baseUrl').value.trim()\n    });\n    document.getElementById('apiKey').value = '';\n    st.textContent = 'Збережено';\n    loadConfig();\n  } catch (e) {\n    st.textContent = 'Помилка: ' + e.message;\n  }\n}\n\nasync function loadLog() {\n  const el = document.getElementById('log');\n  try {\n    const log = await call('serverAssistantGetLog');\n    el.innerHTML = log.length\n      ? log.map(l => '<div class=\"log-row\">' + esc(new Date(l.t).toLocaleString('uk-UA')) + ' · <b>' +\n          esc(l.who) + '</b>: ' + esc(l.text) + (l.result ? ' — ' + esc(l.result) : '') + '</div>').join('')\n      : '<div class=\"hint\">Дій ще не було.</div>';\n  } catch (e) {\n    el.textContent = 'Помилка: ' + e.message;\n  }\n}\n\nloadKeys();\nloadConfig();\nloadLog();\n\n</script>\n\n</body>\n</html>\n", "chart": "<!DOCTYPE html>\n<html lang=\"uk\">\n<head>\n<!--DOMOVYK_HEAD-->\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Графік</title>\n<link rel=\"icon\" type=\"image/png\" sizes=\"32x32\"\n      href=\"https://cdn-icons-png.flaticon.com/512/1946/1946488.png\">\n<link rel=\"stylesheet\"\n      href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css\">\n\n<script src=\"https://cdn.jsdelivr.net/npm/chart.js\"></script>\n<style>\n\n/* ====================================================================\n   common.css — спільні стилі для всіх сторінок\n   ==================================================================== */\n\n*, *::before, *::after { box-sizing: border-box; }\n\n/* ===== BASE ===== */\n\nbody {\n  margin: 0;\n  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n  background: #f5f5f5;\n  color: #333;\n}\n\n/* ===== PAGE HEADER ===== */\n\nheader {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #009688;\n  color: #fff;\n  padding: 12px 16px;\n  font-size: 1.1em;\n  font-weight: 600;\n}\n\n.header-back {\n  background: none;\n  border: none;\n  color: #fff;\n  font-size: 1em;\n  cursor: pointer;\n  padding: 0;\n  width: auto;\n  display: flex;\n  align-items: center;\n  opacity: .85;\n}\n\n.header-back:hover { opacity: 1; }\n\n/* ===== CONTAINER ===== */\n\n.container {\n  padding: 12px;\n}\n\n.container-narrow {\n  padding: 12px;\n  max-width: 600px;\n  margin: 0 auto;\n}\n\n/* ===== CARD ===== */\n\n.card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 16px;\n  box-shadow: 0 2px 6px rgba(0,0,0,.08);\n  margin-bottom: 12px;\n}\n\n.card h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n/* ===== BUTTONS ===== */\n\n.btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 14px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: .95em;\n  font-family: inherit;\n  transition: opacity .15s;\n  text-decoration: none;\n}\n\n.btn:hover    { opacity: .9; }\n.btn:active   { opacity: .8; }\n.btn:disabled { background: #aaa; cursor: not-allowed; opacity: 1; }\n\n.btn-primary   { background: #009688; color: #fff; }\n.btn-danger    { background: #e53935; color: #fff; }\n.btn-secondary { background: #e0e0e0; color: #333; }\n.btn-full      { width: 100%; }\n\n/* ===== FORM FIELDS ===== */\n\n.field {\n  margin-bottom: 16px;\n}\n\n.field label {\n  display: block;\n  margin-bottom: 6px;\n  font-size: .9em;\n  font-weight: 600;\n  color: #444;\n}\n\ninput,\nselect {\n  width: 100%;\n  padding: 10px;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  box-sizing: border-box;\n  font-size: 15px;\n  font-family: inherit;\n  color: #333;\n  background: #fff;\n}\n\ninput:focus,\nselect:focus {\n  outline: 2px solid #009688;\n  border-color: #009688;\n}\n\n/* ===== TOGGLE SWITCH ===== */\n\n.switch {\n  position: relative;\n  display: inline-block;\n  width: 46px;\n  height: 24px;\n  flex-shrink: 0;\n}\n\n.switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.slider {\n  position: absolute;\n  cursor: pointer;\n  inset: 0;\n  background: #cfd8dc;\n  transition: .2s;\n  border-radius: 999px;\n}\n\n.slider::before {\n  position: absolute;\n  content: \"\";\n  height: 18px;\n  width: 18px;\n  left: 3px;\n  top: 3px;\n  background: #fff;\n  transition: .2s;\n  border-radius: 50%;\n  box-shadow: 0 1px 3px rgba(0,0,0,.25);\n}\n\n.switch input:checked + .slider           { background: #009688; }\n.switch input:checked + .slider::before  { transform: translateX(22px); }\n\n/* ===== MODAL (show/hide via .show class) ===== */\n\n.modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0,0,0,.45);\n  display: none;\n  align-items: center;\n  justify-content: center;\n  z-index: 200;\n}\n\n.modal-backdrop.show { display: flex; }\n\n.modal {\n  position: relative;\n  background: #fff;\n  border-radius: 12px;\n  padding: 20px;\n  width: 92%;\n  max-width: 420px;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-sizing: border-box;\n  animation: modalIn .18s ease;\n}\n\n.modal h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n.modal-close {\n  position: absolute;\n  top: 8px;\n  right: 10px;\n  background: none;\n  border: none;\n  font-size: 20px;\n  cursor: pointer;\n  color: #667;\n  line-height: 1;\n  padding: 4px;\n  width: auto;\n}\n\n.modal-close:hover { color: #000; }\n\n.modal-actions {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n}\n\n.modal-actions .btn { flex: 1; }\n\n@keyframes modalIn {\n  from { transform: translateY(12px); opacity: 0; }\n  to   { transform: translateY(0);    opacity: 1; }\n}\n\n/* ===== PIN INPUT ===== */\n\n.pin-wrapper {\n  position: relative;\n  margin: 10px 0;\n}\n\n.pin-wrapper input {\n  padding-right: 44px;\n}\n\n.pin-toggle {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: #777;\n  cursor: pointer;\n  font-size: 1.1em;\n  padding: 0;\n  width: auto;\n}\n\n.pin-toggle:hover { color: #009688; }\n\n/* ===== PROGRESS ===== */\n\n.progress {\n  height: 10px;\n  background: #e0e0e0;\n  border-radius: 6px;\n  overflow: hidden;\n  margin: 10px 0;\n}\n\n.progress-bar {\n  height: 100%;\n  width: 0%;\n  background: #009688;\n  transition: width .2s;\n}\n\n/* ===== TOOLTIP ===== */\n\n.tooltip {\n  position: fixed;\n  bottom: 70px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: rgba(0,0,0,.85);\n  color: #fff;\n  padding: 8px 12px;\n  border-radius: 8px;\n  font-size: .85em;\n  max-width: 90%;\n  text-align: center;\n  z-index: 1000;\n  pointer-events: none;\n}\n\n/* ===== TOAST ===== */\n\n.toast {\n  position: fixed;\n  bottom: 20px;\n  left: 50%;\n  transform: translateX(-50%) translateY(20px);\n  background: #009688;\n  color: #fff;\n  padding: 12px 18px;\n  border-radius: 10px;\n  font-size: .95em;\n  opacity: 0;\n  pointer-events: none;\n  transition: all .4s ease;\n  z-index: 9999;\n}\n\n.toast.show {\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n\n.toast.error { background: #e53935; }\n\n/* ===== UTILITIES ===== */\n\n.hidden { display: none !important; }\n\n/* ===== RESPONSIVE ===== */\n\n@media (max-width: 600px) {\n  header { font-size: 1em; padding: 10px 14px; }\n  .container,\n  .container-narrow { padding: 8px; }\n}\n\n.toolbar {\n  display: flex;\n  gap: 10px;\n  margin-bottom: 12px;\n  align-items: center;\n  flex-wrap: wrap;\n}\n\ninput[type=\"date\"] {\n  width: auto;\n  padding: 8px 10px;\n}\n\ncanvas {\n  width: 100%;\n  height: 70vh;\n}\n</style>\n</head>\n\n<body>\n\n<header>\n  <button class=\"header-back\" onclick=\"goHome()\">\n    <i class=\"fas fa-arrow-left\"></i>\n  </button>\n  <i class=\"fas fa-chart-line\"></i>\n  <span id=\"title\">Графік</span>\n  <span data-i18n-slot></span>\n</header>\n<script>\n// «Назад» — на дешборд: сторінки хмари відкриваються повним переходом у фреймі Google, тож\n// history.back() там нікуди не веде. Усі сторінки на один рівень нижче дешборда\nfunction goHome() {\n  const u = <?!= JSON.stringify(APP_URL).split('/').join('\\\\/') ?>;\n  try { top.location.href = u; } catch (e) { location.href = u; }\n}\n</script>\n\n<div class=\"container\">\n\n  <div class=\"toolbar\">\n    <label style=\"font-size:.9em;color:#555;\">Дата:</label>\n    <input type=\"date\" id=\"datePicker\" onchange=\"loadChart()\">\n  </div>\n\n  <div class=\"card\">\n    <canvas id=\"chart\"></canvas>\n  </div>\n\n</div>\n\n<script>\n\nconst key = \"<?= key ?>\";\nconst label = \"<?= label ?>\";\n\ndocument.getElementById('title').textContent = label;\ndocument.title = label;\n\nfunction todayString() {\n  return new Date().toISOString().split('T')[0];\n}\n\nconst datePicker = document.getElementById('datePicker');\ndatePicker.value = todayString();\n\nconst ctx = document.getElementById('chart');\n\nconst chart = new Chart(ctx, {\n  type: 'line',\n  data: {\n    labels: [],\n    datasets: [{\n      label,\n      data: [],\n      borderWidth: 2,\n      tension: 0.2,\n      borderColor: '#009688',\n      backgroundColor: 'rgba(0,150,136,.08)',\n      fill: true\n    }]\n  },\n  options: {\n    responsive: true,\n    maintainAspectRatio: false,\n    scales: {\n      x: {\n        ticks: { maxTicksLimit: 10 }\n      }\n    }\n  }\n});\n\nasync function loadChart(usePickerDate = true)\n{\n  if (!key)\n    return;\n\n  let date = null;\n\n  if (usePickerDate)\n  {\n    date =\n      datePicker.value;\n  }\n\n  __gsr\n\n    .withSuccessHandler(points =>\n    {\n\n      chart.data.labels =\n        points.map(p =>\n          new Date(p.ts * 1000)\n            .toLocaleTimeString(\n              [],\n              {\n                hour: \"2-digit\",\n                minute: \"2-digit\"\n              }\n            )\n        );\n\n      chart.data.datasets[0].data =\n        points.map(p => p.value);\n\n      chart.update();\n\n    })\n\n    .withFailureHandler(err =>\n    {\n      alert(err);\n    })\n    .serverGetHistory(key, date);\n}\n\nloadChart(false);\n\n</script>\n\n</body>\n</html>\n", "chat": "<!DOCTYPE html>\n<html lang=\"uk\">\n<head>\n<!--DOMOVYK_HEAD-->\n<script>window.__I18N_INLINE = <?!= I18N ?>;</script>\n<base target=\"_top\">\n<meta charset=\"utf-8\">\n<link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css\">\n<style>\n  :root {\n    --bg: #f4f6f8; --card: #fff; --text: #1d2329; --muted: #6b7680;\n    --me: #1f6feb; --me-text: #fff; --line: #e3e7eb; --warn: #b54708; --ok: #1a7f37; --brand: #009688;\n  }\n  @media (prefers-color-scheme: dark) {\n    :root { --bg: #0f1419; --card: #1b2229; --text: #e6edf3; --muted: #8b98a5; --line: #2b343d; --me: #2f81f7; }\n  }\n  * { box-sizing: border-box; }\n  html, body { margin: 0; height: 100%; background: var(--bg); color: var(--text);\n    font: 16px/1.45 system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif; }\n  .app { display: flex; flex-direction: column; height: 100vh; height: 100dvh; max-width: 720px; margin: 0 auto; }\n  header { display: flex; align-items: center; gap: 10px; padding: 12px 16px; background: var(--card);\n    border-bottom: 1px solid var(--line); }\n  header h1 { font-size: 18px; margin: 0; flex: 1; display: flex; align-items: center; gap: 10px; }\n  header .logo { width: 34px; height: 34px; border-radius: 10px; background: var(--brand); color: #fff;\n    display: inline-flex; align-items: center; justify-content: center; font-size: 17px; flex-shrink: 0; }\n  header .who { color: var(--muted); font-size: 13px; }\n  header button { background: none; border: 1px solid var(--line); color: var(--text); border-radius: 8px;\n    padding: 6px 10px; font-size: 13px; }\n  #log { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 10px; }\n  .msg { max-width: 85%; padding: 10px 14px; border-radius: 16px; white-space: pre-wrap; word-wrap: break-word; }\n  .msg.user { align-self: flex-end; background: var(--me); color: var(--me-text); border-bottom-right-radius: 4px; }\n  .msg.assistant { align-self: flex-start; background: var(--card); border: 1px solid var(--line);\n    border-bottom-left-radius: 4px; }\n  .msg.note { align-self: center; background: none; color: var(--muted); font-size: 13px; padding: 2px 8px; }\n  .confirm { align-self: flex-start; max-width: 85%; background: var(--card); border: 2px solid var(--me);\n    border-radius: 14px; padding: 12px 14px; }\n  .confirm .warn { color: var(--warn); font-size: 14px; margin-top: 6px; }\n  .confirm .row { display: flex; gap: 8px; margin-top: 10px; }\n  .confirm button { flex: 1; padding: 10px; border-radius: 10px; font-size: 16px; border: 1px solid var(--line);\n    background: var(--bg); color: var(--text); }\n  .confirm button.yes { background: var(--ok); border-color: var(--ok); color: #fff; }\n  .confirm.done { border-color: var(--line); opacity: .75; }\n  .chips { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin: auto 0; }\n  .chips button { border: 1px solid var(--line); background: var(--card); color: var(--text); border-radius: 18px;\n    padding: 8px 14px; font-size: 15px; }\n  .typing { align-self: flex-start; color: var(--muted); font-size: 14px; padding: 4px 8px; }\n  footer { display: flex; align-items: flex-end; gap: 8px; padding: 10px 12px calc(10px + env(safe-area-inset-bottom));\n    background: var(--card); border-top: 1px solid var(--line); }\n  /* поле вводу: два рядки, росте з текстом, тягнеться за куток (до 45% екрана) */\n  textarea { flex: 1; resize: vertical; border: 1px solid var(--line); border-radius: 16px; padding: 12px 14px;\n    font: inherit; background: var(--bg); color: var(--text); min-height: 64px; max-height: 45vh; }\n  footer button { width: 44px; height: 44px; border-radius: 50%; border: none; font-size: 20px;\n    background: var(--me); color: #fff; flex-shrink: 0; }\n  footer button.mic { background: var(--bg); color: var(--text); border: 1px solid var(--line); }\n  footer button.mic.on { background: #d1242f; color: #fff; border-color: #d1242f; }\n  footer button:disabled { opacity: .5; }\n</style>\n</head>\n<body>\n<div class=\"app\">\n  <header>\n    <h1><span class=\"logo\"><i class=\"fas fa-house-signal\"></i></span>Будинок</h1>\n    <span class=\"who\" id=\"who\"></span>\n    <button onclick=\"newChat()\">Нова розмова</button>\n    <span data-i18n-slot></span>\n  </header>\n\n  <div id=\"log\"></div>\n\n  <footer>\n    <button class=\"mic\" id=\"mic\" title=\"Сказати голосом\" onclick=\"toggleMic()\"><i class=\"fas fa-microphone\"></i></button>\n    <textarea id=\"input\" rows=\"2\" placeholder=\"Запитайте про будинок…\"></textarea>\n    <button id=\"send\" title=\"Надіслати\" onclick=\"send()\"><i class=\"fas fa-paper-plane\"></i></button>\n  </footer>\n</div>\n\n<script>\nconst KEY = <?!= JSON.stringify(key).replace(/</g, '\\\\u003c') ?>;\nconst WHO = <?!= JSON.stringify(who).replace(/</g, '\\\\u003c') ?>;\nconst STORE = 'cloudless_chat_' + KEY.slice(0, 8);\nconst HISTORY_KEEP = 40;\n\nconst SUGGESTIONS = [\n  'Що зараз у будинку?',\n  'Щось не працює?',\n  'Яка була температура вчора?',\n  'Як увімкнути полив?',\n  'Постав зарядку машини на ніч з 23:00'\n];\n\nlet history = [];      // [{role, content}] — те, що бачить модель\nlet items = [];        // те, що на екрані: повідомлення, примітки, картки підтвердження\nlet busy = false;\n\ndocument.getElementById('who').textContent = WHO;\n\nfunction load() {\n  try { items = JSON.parse(localStorage.getItem(STORE) || '[]'); } catch (e) { items = []; }\n  history = items.filter(i => i.role === 'user' || i.role === 'assistant')\n                 .map(i => ({ role: i.role, content: i.text }));\n}\n\nfunction save() {\n  try { localStorage.setItem(STORE, JSON.stringify(items.slice(-HISTORY_KEEP))); } catch (e) { /* приватний режим */ }\n}\n\nfunction esc(s) {\n  return String(s).replace(/[&<>\"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;' }[c]));\n}\n\n// мінімальна розмітка відповіді: **жирний**\nfunction fmt(s) {\n  return esc(s).replace(/\\*\\*(.+?)\\*\\*/g, '<b>$1</b>');\n}\n\nfunction render() {\n  const log = document.getElementById('log');\n  log.innerHTML = '';\n\n  if (!items.length) {\n    const hello = document.createElement('div');\n    hello.className = 'msg note';\n    hello.textContent = 'Вітаю, ' + WHO + '! Запитайте, що відбувається в будинку, або попросіть щось зробити.';\n    log.appendChild(hello);\n\n    const chips = document.createElement('div');\n    chips.className = 'chips';\n    SUGGESTIONS.forEach(s => {\n      const b = document.createElement('button');\n      b.textContent = s;\n      b.onclick = () => { document.getElementById('input').value = s; send(); };\n      chips.appendChild(b);\n    });\n    log.appendChild(chips);\n  }\n\n  items.forEach((it, idx) => {\n    if (it.role === 'confirm') {\n      const c = document.createElement('div');\n      c.className = 'confirm' + (it.state ? ' done' : '');\n      c.innerHTML = '<div><b>' + esc(it.text) + '</b>?</div>' +\n        (it.warn ? '<div class=\"warn\">⚠️ ' + esc(it.warn) + '</div>' : '') +\n        (it.state ? '<div class=\"warn\" style=\"color:var(--muted)\">' +\n           (it.state === 'yes' ? 'Підтверджено' : it.state === 'no' ? 'Скасовано' : 'Застаріло') + '</div>'\n         : '<div class=\"row\"><button class=\"yes\">Так</button><button class=\"no\">Ні</button></div>');\n      if (!it.state) {\n        c.querySelector('.yes').onclick = () => confirmAction(idx, true);\n        c.querySelector('.no').onclick = () => confirmAction(idx, false);\n      }\n      log.appendChild(c);\n      return;\n    }\n    const d = document.createElement('div');\n    d.className = 'msg ' + it.role;\n    if (it.role === 'assistant') d.innerHTML = fmt(it.text); else d.textContent = it.text;\n    log.appendChild(d);\n  });\n\n  if (busy) {\n    const t = document.createElement('div');\n    t.className = 'typing';\n    t.textContent = 'Думаю…';\n    log.appendChild(t);\n  }\n\n  log.scrollTop = log.scrollHeight;\n  document.getElementById('send').disabled = busy;\n}\n\nfunction push(item) {\n  items.push(item);\n  if (item.role === 'user' || item.role === 'assistant')\n    history.push({ role: item.role, content: item.text });\n  save();\n  render();\n}\n\nfunction call(fn, ...args) {\n  return new Promise((resolve, reject) => {\n    __gsr.withSuccessHandler(resolve).withFailureHandler(reject)[fn](...args);\n  });\n}\n\nasync function send() {\n  const input = document.getElementById('input');\n  const text = input.value.trim();\n  if (!text || busy) return;\n  input.value = '';\n  autosize();\n\n  // непідтверджені картки — застарілі: людина пішла далі\n  items.forEach(i => { if (i.role === 'confirm' && !i.state) i.state = 'stale'; });\n\n  push({ role: 'user', text: text });\n  busy = true; render();\n\n  try {\n    const r = await call('assistantChat', KEY, history);\n    busy = false;\n    if (r.error) { push({ role: 'note', text: r.error }); return; }\n    if (r.reply) push({ role: 'assistant', text: r.reply });\n    if (r.confirm) push({ role: 'confirm', token: r.confirm.token, text: r.confirm.text, warn: r.confirm.warn });\n  } catch (e) {\n    busy = false;\n    push({ role: 'note', text: 'Немає зв\\'язку з будинком. Спробуйте ще раз.' });\n  }\n}\n\nasync function confirmAction(idx, accept) {\n  const it = items[idx];\n  if (!it || it.state || busy) return;\n  it.state = accept ? 'yes' : 'no';\n  busy = true; save(); render();\n\n  try {\n    const r = await call('assistantConfirm', KEY, it.token, accept);\n    busy = false;\n    // результат іде і в історію — модель знатиме, що дію виконано / скасовано\n    push({ role: 'assistant', text: r.reply || r.error || '' });\n  } catch (e) {\n    busy = false;\n    it.state = '';\n    push({ role: 'note', text: 'Немає зв\\'язку з будинком — натисніть ще раз.' });\n  }\n}\n\nfunction newChat() {\n  if (busy) return;\n  items = []; history = []; save(); render();\n}\n\n// ---------------------------------------------------------------- поле вводу\n\nconst inputEl = document.getElementById('input');\n\n// росте разом із текстом, але не стискає поле, розтягнуте вручну; після надсилання — назад\nfunction autosize() {\n  if (!inputEl.value) { inputEl.style.height = ''; return; }\n  const maxH = window.innerHeight * 0.45;\n  if (inputEl.scrollHeight > inputEl.clientHeight)\n    inputEl.style.height = Math.min(inputEl.scrollHeight + 2, maxH) + 'px';\n}\ninputEl.addEventListener('input', autosize);\ninputEl.addEventListener('keydown', e => {\n  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }\n});\n\n// ---------------------------------------------------------------- голос\n\nlet rec = null;\n\n// Apps Script віддає сторінку у вбудованому фреймі без дозволу на мікрофон — у такому разі\n// кнопку ховаємо: голос працює через мікрофон на клавіатурі телефона (Gboard / iOS)\nfunction hideMic() {\n  document.getElementById('mic').style.display = 'none';\n  inputEl.placeholder = 'Запитайте про будинок… (можна голосом — мікрофон на клавіатурі)';\n}\n(function () {\n  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;\n  const policy = document.permissionsPolicy || document.featurePolicy;\n  let allowed = true;\n  try { if (policy && policy.allowsFeature) allowed = policy.allowsFeature('microphone'); } catch (e) { /* немає API */ }\n  if (!SR || !allowed) hideMic();\n})();\n\nfunction toggleMic() {\n  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;\n  const btn = document.getElementById('mic');\n\n  if (!SR) { hideMic(); return; }\n  if (rec) { rec.stop(); return; }\n\n  rec = new SR();\n  rec.lang = 'uk-UA';\n  rec.interimResults = true;\n  rec.onresult = e => {\n    inputEl.value = Array.from(e.results).map(r => r[0].transcript).join('');\n    autosize();\n  };\n  rec.onerror = e => {\n    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {\n      hideMic();\n      push({ role: 'note', text: 'Тут мікрофон недоступний — натисніть мікрофон на клавіатурі телефона.' });\n    }\n  };\n  rec.onend = () => {\n    btn.classList.remove('on');\n    rec = null;\n    if (inputEl.value.trim()) send();\n  };\n  btn.classList.add('on');\n  rec.start();\n}\n\nload();\nrender();\n</script>\n</body>\n</html>\n", "common": "<!--DOMOVYK_HEAD-->/* ====================================================================\n   common.css — спільні стилі для всіх сторінок\n   ==================================================================== */\n\n*, *::before, *::after { box-sizing: border-box; }\n\n/* ===== BASE ===== */\n\nbody {\n  margin: 0;\n  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n  background: #f5f5f5;\n  color: #333;\n}\n\n/* ===== PAGE HEADER ===== */\n\nheader {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #009688;\n  color: #fff;\n  padding: 12px 16px;\n  font-size: 1.1em;\n  font-weight: 600;\n}\n\n.header-back {\n  background: none;\n  border: none;\n  color: #fff;\n  font-size: 1em;\n  cursor: pointer;\n  padding: 0;\n  width: auto;\n  display: flex;\n  align-items: center;\n  opacity: .85;\n}\n\n.header-back:hover { opacity: 1; }\n\n/* ===== CONTAINER ===== */\n\n.container {\n  padding: 12px;\n}\n\n.container-narrow {\n  padding: 12px;\n  max-width: 600px;\n  margin: 0 auto;\n}\n\n/* ===== CARD ===== */\n\n.card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 16px;\n  box-shadow: 0 2px 6px rgba(0,0,0,.08);\n  margin-bottom: 12px;\n}\n\n.card h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n/* ===== BUTTONS ===== */\n\n.btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 14px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: .95em;\n  font-family: inherit;\n  transition: opacity .15s;\n  text-decoration: none;\n}\n\n.btn:hover    { opacity: .9; }\n.btn:active   { opacity: .8; }\n.btn:disabled { background: #aaa; cursor: not-allowed; opacity: 1; }\n\n.btn-primary   { background: #009688; color: #fff; }\n.btn-danger    { background: #e53935; color: #fff; }\n.btn-secondary { background: #e0e0e0; color: #333; }\n.btn-full      { width: 100%; }\n\n/* ===== FORM FIELDS ===== */\n\n.field {\n  margin-bottom: 16px;\n}\n\n.field label {\n  display: block;\n  margin-bottom: 6px;\n  font-size: .9em;\n  font-weight: 600;\n  color: #444;\n}\n\ninput,\nselect {\n  width: 100%;\n  padding: 10px;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  box-sizing: border-box;\n  font-size: 15px;\n  font-family: inherit;\n  color: #333;\n  background: #fff;\n}\n\ninput:focus,\nselect:focus {\n  outline: 2px solid #009688;\n  border-color: #009688;\n}\n\n/* ===== TOGGLE SWITCH ===== */\n\n.switch {\n  position: relative;\n  display: inline-block;\n  width: 46px;\n  height: 24px;\n  flex-shrink: 0;\n}\n\n.switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.slider {\n  position: absolute;\n  cursor: pointer;\n  inset: 0;\n  background: #cfd8dc;\n  transition: .2s;\n  border-radius: 999px;\n}\n\n.slider::before {\n  position: absolute;\n  content: \"\";\n  height: 18px;\n  width: 18px;\n  left: 3px;\n  top: 3px;\n  background: #fff;\n  transition: .2s;\n  border-radius: 50%;\n  box-shadow: 0 1px 3px rgba(0,0,0,.25);\n}\n\n.switch input:checked + .slider           { background: #009688; }\n.switch input:checked + .slider::before  { transform: translateX(22px); }\n\n/* ===== MODAL (show/hide via .show class) ===== */\n\n.modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0,0,0,.45);\n  display: none;\n  align-items: center;\n  justify-content: center;\n  z-index: 200;\n}\n\n.modal-backdrop.show { display: flex; }\n\n.modal {\n  position: relative;\n  background: #fff;\n  border-radius: 12px;\n  padding: 20px;\n  width: 92%;\n  max-width: 420px;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-sizing: border-box;\n  animation: modalIn .18s ease;\n}\n\n.modal h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n.modal-close {\n  position: absolute;\n  top: 8px;\n  right: 10px;\n  background: none;\n  border: none;\n  font-size: 20px;\n  cursor: pointer;\n  color: #667;\n  line-height: 1;\n  padding: 4px;\n  width: auto;\n}\n\n.modal-close:hover { color: #000; }\n\n.modal-actions {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n}\n\n.modal-actions .btn { flex: 1; }\n\n@keyframes modalIn {\n  from { transform: translateY(12px); opacity: 0; }\n  to   { transform: translateY(0);    opacity: 1; }\n}\n\n/* ===== PIN INPUT ===== */\n\n.pin-wrapper {\n  position: relative;\n  margin: 10px 0;\n}\n\n.pin-wrapper input {\n  padding-right: 44px;\n}\n\n.pin-toggle {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: #777;\n  cursor: pointer;\n  font-size: 1.1em;\n  padding: 0;\n  width: auto;\n}\n\n.pin-toggle:hover { color: #009688; }\n\n/* ===== PROGRESS ===== */\n\n.progress {\n  height: 10px;\n  background: #e0e0e0;\n  border-radius: 6px;\n  overflow: hidden;\n  margin: 10px 0;\n}\n\n.progress-bar {\n  height: 100%;\n  width: 0%;\n  background: #009688;\n  transition: width .2s;\n}\n\n/* ===== TOOLTIP ===== */\n\n.tooltip {\n  position: fixed;\n  bottom: 70px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: rgba(0,0,0,.85);\n  color: #fff;\n  padding: 8px 12px;\n  border-radius: 8px;\n  font-size: .85em;\n  max-width: 90%;\n  text-align: center;\n  z-index: 1000;\n  pointer-events: none;\n}\n\n/* ===== TOAST ===== */\n\n.toast {\n  position: fixed;\n  bottom: 20px;\n  left: 50%;\n  transform: translateX(-50%) translateY(20px);\n  background: #009688;\n  color: #fff;\n  padding: 12px 18px;\n  border-radius: 10px;\n  font-size: .95em;\n  opacity: 0;\n  pointer-events: none;\n  transition: all .4s ease;\n  z-index: 9999;\n}\n\n.toast.show {\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n\n.toast.error { background: #e53935; }\n\n/* ===== UTILITIES ===== */\n\n.hidden { display: none !important; }\n\n/* ===== RESPONSIVE ===== */\n\n@media (max-width: 600px) {\n  header { font-size: 1em; padding: 10px 14px; }\n  .container,\n  .container-narrow { padding: 8px; }\n}\n", "energyGoogle": "<!DOCTYPE html>\n<html lang=\"uk\">\n<head>\n<!--DOMOVYK_HEAD-->\n\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\"\n      content=\"width=device-width, initial-scale=1.0\">\n\n<title>Енергоменеджер</title>\n<link rel=\"stylesheet\"\n      href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css\">\n\n<style>\n\n    /* ====================================================================\n   common.css — спільні стилі для всіх сторінок\n   ==================================================================== */\n\n*, *::before, *::after { box-sizing: border-box; }\n\n/* ===== BASE ===== */\n\nbody {\n  margin: 0;\n  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n  background: #f5f5f5;\n  color: #333;\n}\n\n/* ===== PAGE HEADER ===== */\n\nheader {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #009688;\n  color: #fff;\n  padding: 12px 16px;\n  font-size: 1.1em;\n  font-weight: 600;\n}\n\n.header-back {\n  background: none;\n  border: none;\n  color: #fff;\n  font-size: 1em;\n  cursor: pointer;\n  padding: 0;\n  width: auto;\n  display: flex;\n  align-items: center;\n  opacity: .85;\n}\n\n.header-back:hover { opacity: 1; }\n\n/* ===== CONTAINER ===== */\n\n.container {\n  padding: 12px;\n}\n\n.container-narrow {\n  padding: 12px;\n  max-width: 600px;\n  margin: 0 auto;\n}\n\n/* ===== CARD ===== */\n\n.card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 16px;\n  box-shadow: 0 2px 6px rgba(0,0,0,.08);\n  margin-bottom: 12px;\n}\n\n.card h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n/* ===== BUTTONS ===== */\n\n.btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 14px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: .95em;\n  font-family: inherit;\n  transition: opacity .15s;\n  text-decoration: none;\n}\n\n.btn:hover    { opacity: .9; }\n.btn:active   { opacity: .8; }\n.btn:disabled { background: #aaa; cursor: not-allowed; opacity: 1; }\n\n.btn-primary   { background: #009688; color: #fff; }\n.btn-danger    { background: #e53935; color: #fff; }\n.btn-secondary { background: #e0e0e0; color: #333; }\n.btn-full      { width: 100%; }\n\n/* ===== FORM FIELDS ===== */\n\n.field {\n  margin-bottom: 16px;\n}\n\n.field label {\n  display: block;\n  margin-bottom: 6px;\n  font-size: .9em;\n  font-weight: 600;\n  color: #444;\n}\n\ninput,\nselect {\n  width: 100%;\n  padding: 10px;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  box-sizing: border-box;\n  font-size: 15px;\n  font-family: inherit;\n  color: #333;\n  background: #fff;\n}\n\ninput:focus,\nselect:focus {\n  outline: 2px solid #009688;\n  border-color: #009688;\n}\n\n/* ===== TOGGLE SWITCH ===== */\n\n.switch {\n  position: relative;\n  display: inline-block;\n  width: 46px;\n  height: 24px;\n  flex-shrink: 0;\n}\n\n.switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.slider {\n  position: absolute;\n  cursor: pointer;\n  inset: 0;\n  background: #cfd8dc;\n  transition: .2s;\n  border-radius: 999px;\n}\n\n.slider::before {\n  position: absolute;\n  content: \"\";\n  height: 18px;\n  width: 18px;\n  left: 3px;\n  top: 3px;\n  background: #fff;\n  transition: .2s;\n  border-radius: 50%;\n  box-shadow: 0 1px 3px rgba(0,0,0,.25);\n}\n\n.switch input:checked + .slider           { background: #009688; }\n.switch input:checked + .slider::before  { transform: translateX(22px); }\n\n/* ===== MODAL (show/hide via .show class) ===== */\n\n.modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0,0,0,.45);\n  display: none;\n  align-items: center;\n  justify-content: center;\n  z-index: 200;\n}\n\n.modal-backdrop.show { display: flex; }\n\n.modal {\n  position: relative;\n  background: #fff;\n  border-radius: 12px;\n  padding: 20px;\n  width: 92%;\n  max-width: 420px;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-sizing: border-box;\n  animation: modalIn .18s ease;\n}\n\n.modal h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n.modal-close {\n  position: absolute;\n  top: 8px;\n  right: 10px;\n  background: none;\n  border: none;\n  font-size: 20px;\n  cursor: pointer;\n  color: #667;\n  line-height: 1;\n  padding: 4px;\n  width: auto;\n}\n\n.modal-close:hover { color: #000; }\n\n.modal-actions {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n}\n\n.modal-actions .btn { flex: 1; }\n\n@keyframes modalIn {\n  from { transform: translateY(12px); opacity: 0; }\n  to   { transform: translateY(0);    opacity: 1; }\n}\n\n/* ===== PIN INPUT ===== */\n\n.pin-wrapper {\n  position: relative;\n  margin: 10px 0;\n}\n\n.pin-wrapper input {\n  padding-right: 44px;\n}\n\n.pin-toggle {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: #777;\n  cursor: pointer;\n  font-size: 1.1em;\n  padding: 0;\n  width: auto;\n}\n\n.pin-toggle:hover { color: #009688; }\n\n/* ===== PROGRESS ===== */\n\n.progress {\n  height: 10px;\n  background: #e0e0e0;\n  border-radius: 6px;\n  overflow: hidden;\n  margin: 10px 0;\n}\n\n.progress-bar {\n  height: 100%;\n  width: 0%;\n  background: #009688;\n  transition: width .2s;\n}\n\n/* ===== TOOLTIP ===== */\n\n.tooltip {\n  position: fixed;\n  bottom: 70px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: rgba(0,0,0,.85);\n  color: #fff;\n  padding: 8px 12px;\n  border-radius: 8px;\n  font-size: .85em;\n  max-width: 90%;\n  text-align: center;\n  z-index: 1000;\n  pointer-events: none;\n}\n\n/* ===== TOAST ===== */\n\n.toast {\n  position: fixed;\n  bottom: 20px;\n  left: 50%;\n  transform: translateX(-50%) translateY(20px);\n  background: #009688;\n  color: #fff;\n  padding: 12px 18px;\n  border-radius: 10px;\n  font-size: .95em;\n  opacity: 0;\n  pointer-events: none;\n  transition: all .4s ease;\n  z-index: 9999;\n}\n\n.toast.show {\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n\n.toast.error { background: #e53935; }\n\n/* ===== UTILITIES ===== */\n\n.hidden { display: none !important; }\n\n/* ===== RESPONSIVE ===== */\n\n@media (max-width: 600px) {\n  header { font-size: 1em; padding: 10px 14px; }\n  .container,\n  .container-narrow { padding: 8px; }\n}\n\n.container-narrow {\n  max-width: 600px;\n}\n\n.field label {\n  font-size: 1em;\n}\n\n.status {\n  margin-top: 12px;\n  color: #009688;\n  font-size: .9em;\n}\n\nbutton {\n  margin-top: 20px;\n  background: #009688;\n  color: #fff;\n  border: none;\n  padding: 12px 18px;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 1em;\n}\n\n.setting-row select {\n  max-width: 220px;\n}\n\n.decision-panel {\n  margin: 10px 0 20px;\n  padding: 10px 12px;\n  border-radius: 8px;\n  background: #f2f2f2;\n  font-size: .9em;\n  white-space: pre-line;\n}\n\n.arrays-hint {\n  font-size: .85em;\n  color: #666;\n  margin: 4px 0 8px;\n}\n\n.array-row {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr)) auto;\n  gap: 6px;\n  align-items: end;\n  margin-bottom: 8px;\n}\n\n.array-row label {\n  display: block;\n  font-size: .75em;\n  color: #666;\n}\n\n.array-row input {\n  width: 100%;\n  box-sizing: border-box;\n}\n\n.array-row button,\n.btn-add-array {\n  margin-top: 0;\n  padding: 8px 10px;\n  font-size: .9em;\n}\n\n.btn-add-array {\n  background: #e0e0e0;\n  color: #333;\n}\n\n.setting-row.checkbox {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n</style>\n\n</head>\n\n<body>\n\n<header>\n  <button class=\"header-back\" onclick=\"goHome()\">\n    <i class=\"fas fa-arrow-left\"></i>\n  </button>\n  <i class=\"fas fa-bolt\"></i>\n  Енергоменеджер\n  <span data-i18n-slot></span>\n</header>\n<script>\n// «Назад» — на дешборд: сторінки хмари відкриваються повним переходом у фреймі Google, тож\n// history.back() там нікуди не веде. Усі сторінки на один рівень нижче дешборда\nfunction goHome() {\n  const u = <?!= JSON.stringify(APP_URL).split('/').join('\\\\/') ?>;\n  try { top.location.href = u; } catch (e) { location.href = u; }\n}\n</script>\n\n<div class=\"container container-narrow\">\n  <div class=\"card\">\n\n<div class=\"decision-panel\" id=\"decisionPanel\">\n  Завантаження стану...\n</div>\n\n<div class=\"settings-container\">\n\n  <div class=\"setting-row checkbox\">\n    <label>Увімкнено</label>\n    <input id=\"enabled\" type=\"checkbox\">\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Параметр SOC батареї</label>\n    <select id=\"socKey\"></select>\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Реле зарядки від мережі</label>\n    <select id=\"controlKey\"></select>\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Ємність батареї, кВт·год</label>\n    <input id=\"batteryCapacityKWh\" type=\"number\" step=\"0.1\" min=\"0\">\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Середнє споживання, кВт</label>\n    <input id=\"avgConsumptionKW\" type=\"number\" step=\"0.01\" min=\"0\">\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Загальна потужність сонячних панелей, Вт</label>\n    <input id=\"solarDesignPowerW\" type=\"number\" step=\"1\" min=\"0\">\n    <div class=\"arrays-hint\">\n      Сума потужностей усіх панелей. Напрямок, нахил і затінення вказувати не треба:\n      енергоменеджер щодня порівнює прогноз із реальною генерацією й сам підлаштовує\n      прогноз під ваш дах — погодинно (за 1–2 тижні).\n    </div>\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Цільовий SOC зупинки зарядки, %</label>\n    <input id=\"targetSocPercent\" type=\"number\" step=\"1\" min=\"0\" max=\"100\">\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Резерв SOC на відключення, %</label>\n    <input id=\"reserveSocPercent\" type=\"number\" step=\"1\" min=\"0\" max=\"100\">\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Батарея «повна» (для калібрування), %</label>\n    <input id=\"fullSocPercent\" type=\"number\" step=\"1\" min=\"50\" max=\"100\">\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Аварійний резерв, % (нижче — заряд удень за денним тарифом)</label>\n    <input id=\"hardReservePercent\" type=\"number\" step=\"1\" min=\"0\" max=\"100\">\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Тариф удень, грн/кВт·год</label>\n    <input id=\"tariffDay\" type=\"number\" step=\"0.01\" min=\"0\">\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Тариф уночі, грн/кВт·год</label>\n    <input id=\"tariffNight\" type=\"number\" step=\"0.01\" min=\"0\">\n  </div>\n\n  <button onclick=\"saveConfig()\">\n    Зберегти\n  </button>\n\n</div>\n\n    <div class=\"status\" id=\"status\"></div>\n\n  </div>\n\n  <div class=\"card\">\n\n    <h3><i class=\"fas fa-solar-panel\"></i> SmartESS</h3>\n\n    <div class=\"arrays-hint\" id=\"essInfo\">Завантаження...</div>\n\n    <div class=\"arrays-hint\">\n      Порожнє поле — не змінювати. Пароль хешується в браузері,\n      на сервер іде лише хеш. Збережені значення сторінка не показує.\n    </div>\n\n    <div class=\"settings-container\">\n\n      <div class=\"setting-row\">\n        <label>Логін</label>\n        <input id=\"essUser\" type=\"text\" autocomplete=\"off\">\n      </div>\n\n      <div class=\"setting-row\">\n        <label>Пароль</label>\n        <input id=\"essPassword\" type=\"password\" autocomplete=\"new-password\">\n      </div>\n\n      <div class=\"setting-row\">\n        <label>company-key</label>\n        <input id=\"essCompanyKey\" type=\"password\" autocomplete=\"off\">\n      </div>\n\n      <div class=\"setting-row\">\n        <label>Адреса API</label>\n        <input id=\"essUrl\" type=\"text\" autocomplete=\"off\"\n               placeholder=\"https://web.dessmonitor.com/public/\">\n      </div>\n\n      <button type=\"button\" onclick=\"saveEssCreds()\">\n        Зберегти облікові дані\n      </button>\n\n      <button type=\"button\" class=\"btn-add-array\" onclick=\"testEss()\">\n        <i class=\"fas fa-plug\"></i> Перевірити з'єднання\n      </button>\n\n      <button type=\"button\" class=\"btn-add-array\" onclick=\"deleteEssCreds()\">\n        <i class=\"fas fa-trash\"></i> Видалити облікові дані\n      </button>\n\n    </div>\n\n    <div class=\"status\" id=\"essStatus\"></div>\n\n    <div class=\"decision-panel\" id=\"essResult\" style=\"display:none\"></div>\n\n  </div>\n\n</div>\n\n<script>\n\nconst CONTROLLER_ID =\n  <?!= JSON.stringify(controllerId) ?>;\n\nfunction call(fn, ...args)\n{\n  return new Promise((resolve, reject) => {\n\n    __gsr\n      .withSuccessHandler(resolve)\n      .withFailureHandler(reject)\n      [fn](...args);\n  });\n}\n\nfunction renderDecisionPanel(status)\n{\n  const panel =\n    document.getElementById('decisionPanel');\n\n  if (!status)\n  {\n    panel.textContent =\n      'Рішень ще не приймалося (недостатньо даних або вимкнено).';\n    return;\n  }\n\n  const calib = status.calibration;\n  const rates = status.rates;\n\n  const updated =\n    (calib\n      ? '\\n\\nКалібрування прогнозу: ' +\n        (calib.active\n          ? 'коефіцієнт ' + calib.k.toFixed(2) + ' (за ' + calib.days + ' дн.)'\n          : 'накопичуємо дані, ' + calib.days + ' з 7 дн.')\n      : '') +\n    (rates\n      ? '\\nСпоживання для рішень: ніч ' + rates.nightKW.toFixed(2) +\n        ' кВт, день ' + rates.dayKW.toFixed(2) + ' кВт (' + rates.source + ')'\n      : '') +\n    '\\nОновлено: ' + new Date(status.updatedAt).toLocaleString('uk-UA');\n\n  // щоденний звіт (той самий текст, що йде в Telegram)\n  if (status.report)\n  {\n    panel.textContent =\n      (status.immediate ? '🔌 Зараз іде негайний заряд від мережі\\n\\n' : '') +\n      status.report + updated;\n    return;\n  }\n\n  const labels = {\n    immediate: '🔌 Зарядка від мережі: негайно',\n    night: '🌙 Заплановано зарядку по нічному тарифу',\n    solar: '☀️ Зарядка не потрібна — вистачить сонця'\n  };\n\n  panel.textContent =\n    (labels[status.decision] || status.decision) +\n    '\\nSOC: ' + status.socPercent.toFixed(0) + '%' +\n    ' · запас: ' + status.runwayHours.toFixed(1) + ' год' +\n    ' · прогноз сонця завтра: ' + status.forecastKWh.toFixed(1) + ' кВт·год' +\n    updated;\n}\n\nfunction arrayField(label, cls, value)\n{\n  return '<div><label>' + label + '</label>' +\n    '<input class=\"' + cls + '\" type=\"number\" step=\"1\" min=\"0\" value=\"' +\n    (value ?? '') + '\"></div>';\n}\n\n// Старі налаштування з масивами (нахил/азимут) лишаються в конфігу, поки користувач не\n// змінить загальну потужність: так прогноз і накопичене калібрування не зсуваються\nlet loadedArraysPowerW = null;\n\nfunction fillSelect(select, items, selectedKey, formatLabel)\n{\n  select.innerHTML = '';\n\n  const emptyOption =\n    document.createElement('option');\n\n  emptyOption.value = '';\n  emptyOption.textContent = '— не обрано —';\n  select.appendChild(emptyOption);\n\n  items.forEach(item => {\n\n    const opt =\n      document.createElement('option');\n\n    opt.value = item.key;\n    opt.textContent = formatLabel(item);\n\n    if (String(item.key) === String(selectedKey))\n      opt.selected = true;\n\n    select.appendChild(opt);\n  });\n}\n\nasync function saveConfig()\n{\n  const config = {\n    enabled:\n      document.getElementById('enabled').checked,\n\n    socKey:\n      document.getElementById('socKey').value || null,\n\n    controlKey:\n      document.getElementById('controlKey').value || null,\n\n    controlLabel:\n      (() => {\n        const select = document.getElementById('controlKey');\n        const opt = select.options[select.selectedIndex];\n        return opt ? opt.textContent : '';\n      })(),\n\n    batteryCapacityKWh:\n      Number(document.getElementById('batteryCapacityKWh').value),\n\n    avgConsumptionKW:\n      Number(document.getElementById('avgConsumptionKW').value),\n\n    solarDesignPowerW:\n      Number(document.getElementById('solarDesignPowerW').value),\n\n    targetSocPercent:\n      Number(document.getElementById('targetSocPercent').value),\n\n    reserveSocPercent:\n      Number(document.getElementById('reserveSocPercent').value),\n\n    fullSocPercent:\n      Number(document.getElementById('fullSocPercent').value),\n\n    hardReservePercent:\n      Number(document.getElementById('hardReservePercent').value),\n\n    tariffDay:\n      Number(document.getElementById('tariffDay').value),\n\n    tariffNight:\n      Number(document.getElementById('tariffNight').value)\n  };\n\n  // потужність змінили — старі масиви з нахилом/азимутом більше не діють\n  if (loadedArraysPowerW !== null && config.solarDesignPowerW !== loadedArraysPowerW)\n    config.solarArrays = [];\n\n  try\n  {\n    await call('serverSaveEnergyConfig', CONTROLLER_ID, config);\n\n    document.getElementById('status').textContent =\n      'Збережено';\n  }\n  catch (err)\n  {\n    console.error(err);\n\n    document.getElementById('status').textContent =\n      'Помилка';\n  }\n}\n\nasync function init()\n{\n  try\n  {\n    const [cfg, values, controls, status] =\n      await Promise.all([\n        call('serverGetEnergyConfig', CONTROLLER_ID),\n        call('serverGetValuesList', CONTROLLER_ID),\n        call('serverGetControlsListForEnergy', CONTROLLER_ID),\n        call('serverGetEnergyStatus', CONTROLLER_ID)\n      ]);\n\n    document.getElementById('enabled').checked =\n      !!cfg.enabled;\n\n    fillSelect(\n      document.getElementById('socKey'),\n      values,\n      cfg.socKey,\n      v => v.label + (v.valid ? ' (' + v.value + ')' : ' (offline)')\n    );\n\n    fillSelect(\n      document.getElementById('controlKey'),\n      controls,\n      cfg.controlKey,\n      c => c.label\n    );\n\n    document.getElementById('batteryCapacityKWh').value =\n      cfg.batteryCapacityKWh;\n\n    document.getElementById('avgConsumptionKW').value =\n      cfg.avgConsumptionKW || '';\n\n    const arrays = (cfg.solarArrays || []).filter(a => Number(a.powerW) > 0);\n    loadedArraysPowerW = arrays.length ? arrays.reduce((s, a) => s + Number(a.powerW), 0) : null;\n\n    document.getElementById('solarDesignPowerW').value =\n      loadedArraysPowerW ?? (cfg.solarDesignPowerW || '');\n\n    document.getElementById('targetSocPercent').value =\n      cfg.targetSocPercent;\n\n    document.getElementById('reserveSocPercent').value =\n      cfg.reserveSocPercent ?? 30;\n\n    document.getElementById('fullSocPercent').value =\n      cfg.fullSocPercent ?? 98;\n\n    document.getElementById('hardReservePercent').value =\n      cfg.hardReservePercent ?? 20;\n\n    document.getElementById('tariffDay').value =\n      cfg.tariffDay ?? 5.12;\n\n    document.getElementById('tariffNight').value =\n      cfg.tariffNight ?? 2.56;\n\n\n    renderDecisionPanel(status);\n  }\n  catch (err)\n  {\n    console.error(err);\n    document.getElementById('status').textContent =\n      'Помилка завантаження';\n  }\n}\n\ninit();\n\n// ================== SmartESS ==================\n\nfunction renderEssInfo(info)\n{\n  const ready = info.user && info.hasPassword && info.hasCompanyKey;\n\n  document.getElementById('essInfo').textContent =\n    ready\n      ? 'Облікові дані збережено ✓ — логін: ' + info.user\n      : 'Облікові дані не задано повністю' +\n        (info.user ? ' (логін: ' + info.user + ')' : '') +\n        (info.hasPassword ? '' : ' · немає пароля') +\n        (info.hasCompanyKey ? '' : ' · немає company-key');\n}\n\nfunction setEssStatus(text)\n{\n  document.getElementById('essStatus').textContent = text;\n}\n\nasync function sha1Hex(text)\n{\n  const buf =\n    await crypto.subtle.digest('SHA-1', new TextEncoder().encode(text));\n\n  return [...new Uint8Array(buf)]\n    .map(b => b.toString(16).padStart(2, '0'))\n    .join('');\n}\n\nasync function saveEssCreds()\n{\n  const password = document.getElementById('essPassword').value;\n\n  const update = {\n    user: document.getElementById('essUser').value,\n    pwdSha1: password ? await sha1Hex(password) : '',\n    companyKey: document.getElementById('essCompanyKey').value,\n    url: document.getElementById('essUrl').value\n  };\n\n  try\n  {\n    renderEssInfo(await call('serverSaveSmartEssCreds', update));\n\n    ['essUser', 'essPassword', 'essCompanyKey', 'essUrl']\n      .forEach(id => document.getElementById(id).value = '');\n\n    setEssStatus('Збережено');\n  }\n  catch (err)\n  {\n    console.error(err);\n    setEssStatus('Помилка: ' + (err.message || err));\n  }\n}\n\nasync function deleteEssCreds()\n{\n  if (!confirm('Видалити облікові дані SmartESS?'))\n    return;\n\n  try\n  {\n    renderEssInfo(await call('serverDeleteSmartEssCreds'));\n    setEssStatus('Видалено');\n  }\n  catch (err)\n  {\n    console.error(err);\n    setEssStatus('Помилка');\n  }\n}\n\nasync function testEss()\n{\n  const panel = document.getElementById('essResult');\n\n  setEssStatus('Перевіряю...');\n  panel.style.display = 'none';\n\n  try\n  {\n    const r = await call('serverTestSmartEss');\n\n    if (!r.ok)\n    {\n      setEssStatus('Не вдалося: ' + r.error);\n      return;\n    }\n\n    const lines = [\n      'Інвертори (' + r.devices.length + '):',\n      ...r.devices.map(d =>\n        '• ' + d.alias +\n        (d.offsetH ? ' — годинник зсунуто на ' + (d.offsetH > 0 ? '+' : '') + d.offsetH + ' год, враховую' : ''))\n    ];\n\n    if (r.today)\n      lines.push('', 'Сьогодні: ' + r.today);\n\n    panel.textContent = lines.join('\\n');\n    panel.style.display = '';\n    setEssStatus('З\\'єднання є');\n  }\n  catch (err)\n  {\n    console.error(err);\n    setEssStatus('Помилка: ' + (err.message || err));\n  }\n}\n\ncall('serverGetSmartEssInfo')\n  .then(renderEssInfo)\n  .catch(err => console.error(err));\n</script>\n\n</body>\n</html>\n", "indexGoogle": "<!DOCTYPE html>\n<html lang=\"uk\" class=\"gas-app\">\n<head>\n<!--DOMOVYK_HEAD-->\n  <meta charset=\"UTF-8\">\n  <title>Домовик</title>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <base target=\"_top\">\n  <link rel=\"stylesheet\"\n        href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css\">\n  <link rel=\"icon\" type=\"image/png\" sizes=\"32x32\"\n        href=\"https://cdn-icons-png.flaticon.com/512/1946/1946488.png\">\n\n  <style>\n    /* ====================================================================\n   common.css — спільні стилі для всіх сторінок\n   ==================================================================== */\n\n*, *::before, *::after { box-sizing: border-box; }\n\n/* ===== BASE ===== */\n\nbody {\n  margin: 0;\n  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n  background: #f5f5f5;\n  color: #333;\n}\n\n/* ===== PAGE HEADER ===== */\n\nheader {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #009688;\n  color: #fff;\n  padding: 12px 16px;\n  font-size: 1.1em;\n  font-weight: 600;\n}\n\n.header-back {\n  background: none;\n  border: none;\n  color: #fff;\n  font-size: 1em;\n  cursor: pointer;\n  padding: 0;\n  width: auto;\n  display: flex;\n  align-items: center;\n  opacity: .85;\n}\n\n.header-back:hover { opacity: 1; }\n\n/* ===== CONTAINER ===== */\n\n.container {\n  padding: 12px;\n}\n\n.container-narrow {\n  padding: 12px;\n  max-width: 600px;\n  margin: 0 auto;\n}\n\n/* ===== CARD ===== */\n\n.card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 16px;\n  box-shadow: 0 2px 6px rgba(0,0,0,.08);\n  margin-bottom: 12px;\n}\n\n.card h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n/* ===== BUTTONS ===== */\n\n.btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 14px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: .95em;\n  font-family: inherit;\n  transition: opacity .15s;\n  text-decoration: none;\n}\n\n.btn:hover    { opacity: .9; }\n.btn:active   { opacity: .8; }\n.btn:disabled { background: #aaa; cursor: not-allowed; opacity: 1; }\n\n.btn-primary   { background: #009688; color: #fff; }\n.btn-danger    { background: #e53935; color: #fff; }\n.btn-secondary { background: #e0e0e0; color: #333; }\n.btn-full      { width: 100%; }\n\n/* ===== FORM FIELDS ===== */\n\n.field {\n  margin-bottom: 16px;\n}\n\n.field label {\n  display: block;\n  margin-bottom: 6px;\n  font-size: .9em;\n  font-weight: 600;\n  color: #444;\n}\n\ninput,\nselect {\n  width: 100%;\n  padding: 10px;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  box-sizing: border-box;\n  font-size: 15px;\n  font-family: inherit;\n  color: #333;\n  background: #fff;\n}\n\ninput:focus,\nselect:focus {\n  outline: 2px solid #009688;\n  border-color: #009688;\n}\n\n/* ===== TOGGLE SWITCH ===== */\n\n.switch {\n  position: relative;\n  display: inline-block;\n  width: 46px;\n  height: 24px;\n  flex-shrink: 0;\n}\n\n.switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.slider {\n  position: absolute;\n  cursor: pointer;\n  inset: 0;\n  background: #cfd8dc;\n  transition: .2s;\n  border-radius: 999px;\n}\n\n.slider::before {\n  position: absolute;\n  content: \"\";\n  height: 18px;\n  width: 18px;\n  left: 3px;\n  top: 3px;\n  background: #fff;\n  transition: .2s;\n  border-radius: 50%;\n  box-shadow: 0 1px 3px rgba(0,0,0,.25);\n}\n\n.switch input:checked + .slider           { background: #009688; }\n.switch input:checked + .slider::before  { transform: translateX(22px); }\n\n/* ===== MODAL (show/hide via .show class) ===== */\n\n.modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0,0,0,.45);\n  display: none;\n  align-items: center;\n  justify-content: center;\n  z-index: 200;\n}\n\n.modal-backdrop.show { display: flex; }\n\n.modal {\n  position: relative;\n  background: #fff;\n  border-radius: 12px;\n  padding: 20px;\n  width: 92%;\n  max-width: 420px;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-sizing: border-box;\n  animation: modalIn .18s ease;\n}\n\n.modal h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n.modal-close {\n  position: absolute;\n  top: 8px;\n  right: 10px;\n  background: none;\n  border: none;\n  font-size: 20px;\n  cursor: pointer;\n  color: #667;\n  line-height: 1;\n  padding: 4px;\n  width: auto;\n}\n\n.modal-close:hover { color: #000; }\n\n.modal-actions {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n}\n\n.modal-actions .btn { flex: 1; }\n\n@keyframes modalIn {\n  from { transform: translateY(12px); opacity: 0; }\n  to   { transform: translateY(0);    opacity: 1; }\n}\n\n/* ===== PIN INPUT ===== */\n\n.pin-wrapper {\n  position: relative;\n  margin: 10px 0;\n}\n\n.pin-wrapper input {\n  padding-right: 44px;\n}\n\n.pin-toggle {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: #777;\n  cursor: pointer;\n  font-size: 1.1em;\n  padding: 0;\n  width: auto;\n}\n\n.pin-toggle:hover { color: #009688; }\n\n/* ===== PROGRESS ===== */\n\n.progress {\n  height: 10px;\n  background: #e0e0e0;\n  border-radius: 6px;\n  overflow: hidden;\n  margin: 10px 0;\n}\n\n.progress-bar {\n  height: 100%;\n  width: 0%;\n  background: #009688;\n  transition: width .2s;\n}\n\n/* ===== TOOLTIP ===== */\n\n.tooltip {\n  position: fixed;\n  bottom: 70px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: rgba(0,0,0,.85);\n  color: #fff;\n  padding: 8px 12px;\n  border-radius: 8px;\n  font-size: .85em;\n  max-width: 90%;\n  text-align: center;\n  z-index: 1000;\n  pointer-events: none;\n}\n\n/* ===== TOAST ===== */\n\n.toast {\n  position: fixed;\n  bottom: 20px;\n  left: 50%;\n  transform: translateX(-50%) translateY(20px);\n  background: #009688;\n  color: #fff;\n  padding: 12px 18px;\n  border-radius: 10px;\n  font-size: .95em;\n  opacity: 0;\n  pointer-events: none;\n  transition: all .4s ease;\n  z-index: 9999;\n}\n\n.toast.show {\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n\n.toast.error { background: #e53935; }\n\n/* ===== UTILITIES ===== */\n\n.hidden { display: none !important; }\n\n/* ===== RESPONSIVE ===== */\n\n@media (max-width: 600px) {\n  header { font-size: 1em; padding: 10px 14px; }\n  .container,\n  .container-narrow { padding: 8px; }\n}\n\n\n    html {\n      font-size: 16px;\n      -webkit-text-size-adjust: 100%;\n      text-size-adjust: 100%;\n    }\n\n    body {\n      background: #f5f5f5;\n      width: 100%;\n      max-width: 100%;\n      overflow-x: hidden;\n    }\n\n    h1 {\n      margin: 12px;\n      font-size: 1.4em;\n      text-align: center;\n      color: inherit;\n    }\n    /* заголовок і перемикач мови в одному рядку: перемикач не накриває дату */\n    .title-row { display: flex; align-items: center; gap: 8px; padding-right: 8px; }\n    .title-row h1 { flex: 1; min-width: 0; }\n\n    /* ===== STATUS BAR ===== */\n.status-bar {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 14px;\n  align-items: center;\n  padding: 6px 10px;\n  background: #ffffff;\n  border-bottom: 1px solid #ddd;\n  font-size: 1.2em;\n}\n\n/* sensor item */\n.stale-notes {\n  margin: 0 0 8px;\n}\n\n.stale-note {\n  font-size: .9em;\n  color: #8a6d00;\n  background: #fff8e1;\n  border-radius: 8px;\n  padding: 6px 10px;\n  margin-bottom: 6px;\n}\n\n.status-sensor {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: #009688;\n}\n\n.status-sensor.error {\n  color: #f44336;\n}\n\n.status-sensor.offline {\n  color: #9e9e9e;\n}\n\n.status-sensor.offline,\n.status-sensor.offline i,\n.status-sensor.offline span {\n    color: #999 !important;\n}\n\n    .status-icon {\n      color: #009688;\n      cursor: default;\n    }\n\n    .status-icon.error {\n      color: #f44336;\n    }\n\t\n.weather-title {\n  color: #009688;\n  font-weight: 600;\n}\n\n.weather-panel {\n  background: #ffffff;\n  margin: 10px;\n  padding: 10px;\n  border-radius: 8px;\n  box-shadow: 0 1px 3px rgba(0,0,0,0.08);\n}\n\t\n.weather-panel h2 i {\n  color: #009688;\n  margin-right: 4px;\n}\n\n.weather-panel h2 span {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-weight: normal;\n  font-size: 0.9em;\n  color: #555;\n}\n\n\n/* hourly forecast */\n.weather-hours {\n  display: flex;\n  gap: 8px;\n  overflow-x: auto;\n  padding-bottom: 6px;\n  scrollbar-width: thin;\n}\n\n/* scrollbar for webkit */\n.weather-hours::-webkit-scrollbar {\n  height: 6px;\n}\n.weather-hours::-webkit-scrollbar-thumb {\n  background: #ccc;\n  border-radius: 3px;\n}\n\n.weather-hour {\n  min-width: 46px;\n  flex-shrink: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 2px;\n  font-size: 0.75em;\n}\n\n\n\n.weather-ico {\n  font-size: 1.5em;\n  line-height: 1.2;\n}\n\n.weather-sun {\n  min-height: 1.2em;\n  color: #c77700;\n  font-weight: 600;\n}\n\n.weather-sun-note {\n  font-size: 0.75em;\n  color: #c77700;\n  margin-top: 2px;\n}\n\n.weather-hour img {\n  width: 28px;\n  height: 28px;\n}\n\n\n/* sensor values */\n.sensor-values {\n  display: flex;\n  gap: 20px;\n  font-size: 1.1em;\n}\n\n.sensor-values i {\n  color: #009688;\n  margin-right: 4px;\n}\n\n.control-section {\n  padding: 10px;\n}\n\n.control-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 12px;\n}\n\n\n\n.control-card {\n  background: #fff;\n  border-radius: 10px;\n  padding: 10px;\n  text-align: center;\n  box-shadow: 0 1px 4px rgba(0,0,0,.1);\n  cursor: pointer;\n  transition: transform .1s, box-shadow .1s;\n}\n\n.control-card:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 3px 8px rgba(0,0,0,.15);\n}\n\n.control-card i {\n  font-size: 1.8em;\n  color: #009688;\n}\n\n.control-card.active i {\n  color: #4caf50;\n}\n\n.control-card.off i {\n  color: #9e9e9e;\n}\n\n.control-label {\n  margin-top: 6px;\n  font-size: .9em;\n}\n\n.control-sub {\n  font-size: .8em;\n  color: #666;\n  margin-top: 4px;\n}\n.modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0,0,0,.4);\n  display: none;\n  align-items: center;\n  justify-content: center;\n  z-index: 200;\n}\n\n.modal-backdrop.show {\n  display: flex;\n}\n\n.modal {\n  position: relative; \n  box-sizing: border-box;   \n  background: #fff;\n  border-radius: 10px;\n  padding: 16px;\n  width: 90%;\n  max-width: 320px;\n  text-align: center;\n}\n\n\n.modal h3 {\n  margin: 0 0 14px;\n  font-size: 1em;\n}\n\n.modal-actions {\n  display: flex;\n  gap: 10px;\n}\n\n.modal-actions button {\n  flex: 1;\n  padding: 8px;\n  font-size: .9em;\n  border-radius: 6px;\n  border: none;\n  cursor: pointer;\n}\n\n.btn-no {\n  background: #e0e0e0;\n}\n\n.btn-no:focus {\n  outline: 2px solid #009688;\n}\n\n.btn-yes {\n  background: #009688;\n  color: #fff;\n}\n\n.btn-settings {\n  width: 100%;\n  padding: 8px;\n  font-size: .85em;\n  border-radius: 6px;\n  border: none;\n  cursor: pointer;\n  background: #009688;\n  color: #fff;               /* ← головна правка */\n  margin-bottom: 10px;\n}\n\n.btn-settings:hover {\n  background: #00796b;\n}\n\n.btn-settings:active {\n  background: #00695c;\n}\n\n\n.btn-settings i {\n  margin-right: 6px;\n}\n\n.apps-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));\n  gap: 10px;\n}\n\n\n\n.app-footer {\n  position: sticky;\n  bottom: 0;\n  z-index: 50;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 10px;\n  padding: 6px 10px;\n  background: #ffffff;\n  border-top: 1px solid #ddd;\n  font-size: 0.8em;\n  flex-wrap: wrap;\n  \n}\n\n\n\n.footer-update-btn {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 10px;\n  font-size: 0.85em;\n  border: none;\n  border-radius: 6px;\n  background: #009688;\n  color: #fff;\n  cursor: pointer;\n}\n\n.footer-update-btn i {\n  font-size: 0.9em;\n}\n\n.hidden {\n  display: none !important;\n}\n\n.tooltip {\n  position: fixed;\n  bottom: 70px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: rgba(0,0,0,0.85);\n  color: #fff;\n  padding: 8px 12px;\n  border-radius: 8px;\n  font-size: 0.85em;\n  max-width: 90%;\n  text-align: center;\n  z-index: 1000;\n  pointer-events: none;\n}\n\n.tooltip.hidden {\n  display: none;\n}\n\n.modal-close {\n  position: absolute;\n  top: 8px;\n  right: 10px;\n\n  background: none;\n  border: none;\n  font-size: 22px;\n  font-weight: bold;\n  cursor: pointer;\n\n  color: #667;\n}\n\n.modal-close:hover {\n  color: #000;\n}\n\n.app-card {\n  background: #fff;\n  border-radius: 10px;\n  padding: 10px;\n  box-shadow: 0 1px 4px rgba(0,0,0,.1);\n  border-left: 4px solid #009688;\n}\n\n.app-card.offline {\n  opacity: 0.6;\n  border-left-color: #9e9e9e;\n}\n\n.app-card.warn {\n  border-left-color: #ff9800;\n}\n\n.app-card.error {\n  border-left-color: #f44336;\n}\n\n.app-card-title {\n  display:flex;\n  align-items:center;\n  gap:8px;\n  font-weight:600;\n  margin-bottom:8px;\n  color:#333;\n}\n\n.app-card-title i {\n  color:#009688;\n}\n\n.app-meta {\n  display:grid;\n  grid-template-columns:repeat(2,minmax(0,1fr));\n  gap:6px;\n}\n\n.app-meta-item {\n  background:#f5f7fa;\n  border-radius:6px;\n  padding:6px;\n}\n\n.app-meta-name {\n  font-size:.75em;\n  color:#666;\n}\n\n.app-meta-value {\n  font-size:1em;\n  font-weight:600;\n}\n\n.ud-setting {\n  margin-bottom: 12px;\n  text-align: left;\n}\n\n.ud-setting label {\n  display:block;\n  margin-bottom:4px;\n  font-size:.9em;\n  font-weight:600;\n}\n\n.ud-setting input {\n  width:100%;\n  box-sizing:border-box;\n}\n#appsGrid .app-card {\n  height: fit-content;\n}\n.app-meta-item.clickable {\n  cursor:pointer;\n  transition:background .15s;\n  border-radius:8px;\n}\n\n.app-meta-item.clickable:hover {\n  background:#f3f4f6;\n}\n/* Базовий стиль для великих екранів */\n.apps-section {\n  margin: 12px;\n  width: auto;\n}\n\n.apps-section h2 {\n  margin-bottom: 8px;\n  color: #009688;\n  font-size: 1.1em;\n}\n\n/* Перетворюємо контейнер на Flexbox */\nhtml body #appsGrid.apps-grid {\n  display: flex !important;\n  flex-wrap: wrap !important;\n  gap: 10px !important;\n  width: 100% !important;\n  box-sizing: border-box !important;\n}\n\n/* НАЛАШТУВАННЯ КАРТОК:\n   160px — це мінімальна ширина однієї картки.\n   calc(50% - 5px) — це ідеальна ширина для 2 карток в ряд.\n   Браузер автоматично обере 50% на телефоні, бо екран вузький, \n   і скине до 25% на комп'ютері, бо там екран широкий. */\nhtml body #appsGrid.apps-grid .app-card {\n  display: block !important;\n  flex: 1 1 calc(50% - 5px) !important;\n  box-sizing: border-box !important;\n  min-width: 150px !important; /* Не дає ставати 3 чи 4 карткам на мобільному */\n  max-width: 100% !important;\n}\n\n/* Спеціальне правило для великих екранів (моніторів комп'ютерів) */\n@media screen and (min-width: 1000px) {\n  html body #appsGrid.apps-grid .app-card {\n    flex: 1 1 calc(25% - 10px) !important; /* 4 картки в ряд на ПК */\n    max-width: calc(25% - 10px) !important;\n  }\n}\n\n\n\n.app-card.disabled {\n  opacity: 0.5;\n  border-left-color: #cfcfcf;\n  background: #f3f3f3;\n}\n\n.app-card.disabled .app-card-title i {\n  color: #b0b0b0;\n}\n\n.app-card.disabled .app-meta-item {\n  background: #ececec;\n}\n.controller-badge\n{\n    margin-top: 8px;\n\n    font-size: 11px;\n\n    color: #666;\n\n    text-align: right;\n}\n\n.footer-info {\n  display: flex;\n  flex-direction: column;\n  line-height: 1.2;\n  color: #555;\n}\n\n.app-footer > div {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  width: 100%;\n  box-sizing: border-box;\n}\n\n.footer-controller {\n  flex: 1 1 100%;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.footer-controller select {\n  width: 100%;\n  max-width: 100%;\n  box-sizing: border-box;\n  font-size: 16px;\n}\n@media (max-width: 600px) {\n  .app-footer {\n    flex-direction: column;\n    align-items: stretch;\n  }\n\n}\n\n/* кнопки футера на телефоні (клас ставить fixMobileScale) — під палець:\n   рівна ширина, не менше 44 px. rem — бо fixMobileScale масштабує шрифт\n   кореня під ширину макета */\n.gas-mobile .footer-update-btn {\n  flex: 1 1 0;\n  justify-content: center;\n  min-height: 2.75rem;\n  font-size: 1.25rem;\n}\n\n.gas-mobile .footer-update-btn i {\n  font-size: 1em;\n}\n\n\n  </style>\n  <script>\n    (function () {\n      var isGas = /script\\.google\\.com|googleusercontent\\.com/i.test(location.hostname);\n      if (!isGas) return;\n\n      document.documentElement.classList.add('gas-app');\n\n      function fixMobileScale() {\n        var visualWidth = window.visualViewport\n          ? window.visualViewport.width\n          : window.innerWidth;\n        if (!visualWidth) return;\n\n        var screenWidth = window.screen && window.screen.width\n          ? window.screen.width\n          : visualWidth;\n        var layoutWidth = document.documentElement.clientWidth || visualWidth;\n\n        var meta = document.querySelector('meta[name=\"viewport\"]');\n        if (!meta) {\n          meta = document.createElement('meta');\n          meta.name = 'viewport';\n          document.head.appendChild(meta);\n        }\n        meta.content = 'width=device-width, initial-scale=1, maximum-scale=1';\n\n        var mobileWidth = Math.min(visualWidth, screenWidth);\n\n        // ширина макета в iframe Apps Script буває більшою за екран, тож\n        // @media (max-width) на телефоні може не спрацювати — клас надійніший\n        document.documentElement.classList.toggle('gas-mobile', mobileWidth <= 768);\n\n        if (mobileWidth <= 768) {\n          var compensate = layoutWidth / mobileWidth;\n          if (!isFinite(compensate) || compensate < 1) compensate = 1;\n          if (compensate > 1.8) compensate = 1.8;\n\n          var px = 16 * compensate;\n          document.documentElement.style.fontSize = px + 'px';\n          if (document.body) {\n            document.body.style.fontSize = px + 'px';\n          }\n        } else {\n          document.documentElement.style.fontSize = '16px';\n          if (document.body) {\n            document.body.style.fontSize = '16px';\n          }\n        }\n      }\n\n      fixMobileScale();\n      document.addEventListener('DOMContentLoaded', fixMobileScale);\n      window.addEventListener('resize', fixMobileScale);\n      window.addEventListener('orientationchange', function () {\n        setTimeout(fixMobileScale, 100);\n      });\n      if (window.visualViewport) {\n        window.visualViewport.addEventListener('resize', fixMobileScale);\n      }\n    })();\n  </script>\n  <script src=\"https://cdn.jsdelivr.net/npm/chart.js\"></script>\n  <script src=\"https://cdn.jsdelivr.net/npm/chartjs-adapter-date-fns\"></script>\n</head>\n\n<body>\n\n<div class=\"title-row\"><h1 id=\"pageTitle\">Поточний стан</h1><span data-i18n-slot></span></div>\n<div class=\"status-bar\" id=\"statusBar\"></div>\n<div id=\"tooltip\" class=\"tooltip hidden\"></div>\t\n<!-- ===== WEATHER PANEL ===== -->\n<div class=\"weather-panel\">\n  <h2 id=\"weatherTitle\">Погода</h2>\n  <div class=\"weather-hours\" id=\"weatherHours\"></div>\n</div>\n<div class=\"info-panel\" id=\"infoPanel\"></div>\n<div class=\"stale-notes\" id=\"staleNotes\"></div>\n<section class=\"apps-section\">\n  <h2>Застосунки</h2>\n  <div class=\"apps-grid\" id=\"appsGrid\"></div>\n</section>\n\n<div class=\"modal-backdrop\" id=\"appModal\">\n\n  <div class=\"modal\">\n\n    <button class=\"modal-close\"\n            onclick=\"closeAppModal()\">✕</button>\n\n    <h3 id=\"appModalTitle\"></h3>\n\n    <div id=\"appModalUserDefined\"></div>\n\n    <div style=\"height:14px\"></div>\n\n    <div class=\"modal-actions\">\n  <button class=\"btn-settings\"\n          id=\"appModalSettings\">\n\n    <i class=\"fas fa-gear\"></i>\n    Налаштування\n\n  </button>\n</div>\n\n    <div style=\"height:12px\"></div>\n\n    <div class=\"modal-actions\"\n         id=\"appModalControls\">\n\n      <button class=\"btn-yes\"\n              id=\"appModalOn\">\n        Вкл\n      </button>\n\n      <button class=\"btn-no\"\n              id=\"appModalOff\">\n        Відкл\n      </button>\n\n    </div>\n\n  </div>\n</div>\n<footer class=\"app-footer\">\n\n  <div style=\"display:flex; gap:8px;\">\n\t<div class=\"footer-update-btn\" onclick=\"goToSettings()\" title=\"Налаштування\">\n\t<i class=\"fas fa-gear\"></i>\n\t<span></span>\n\t</div>\n\n\t<button class=\"footer-update-btn\" onclick=\"goToScheduler()\" title=\"Планувальник\">\n\t<i class=\"fas fa-clock\"></i>\n\t<!-- ===== Планувальник ===== -->\n\t</button>\n\n\t<button class=\"footer-update-btn\" onclick=\"goToStore()\" title=\"Магазин застосунків\">\n\t<i class=\"fas fa-store\"></i>\n\t<!-- ===== Магазин застосунків ===== -->\n\t</button>\n\n\t<button class=\"footer-update-btn\" onclick=\"goToAssistant()\" title=\"Помічник: доступ\">\n\t<i class=\"fas fa-comments\"></i>\n\t</button>\n\n\t\n  </div>\n</footer>\n\n<script>\nlet stastus_bar = [];\nlet localTimeInfo = null;\n\nasync function loadStatusFromGAS()\n{\n  return new Promise((resolve, reject) => {\n\n    __gsr\n      .withSuccessHandler(resolve)\n      .withFailureHandler(reject)\n      .serverGetStatus();\n\n  });\n}\n\n\n\n\n\n\n\nfunction isMobile() {\n  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);\n}\n\nconst tooltip = document.getElementById('tooltip');\nlet tooltipTimer = null;\n\nfunction showTooltip(text) {\n  tooltip.textContent = text;\n  tooltip.classList.remove('hidden');\n\n  clearTimeout(tooltipTimer);\n  tooltipTimer = setTimeout(() => {\n    tooltip.classList.add('hidden');\n  }, 2500);\n}\n \nfunction renderStatusBar() {\n\n  const bar = document.getElementById('statusBar');\n  const appsGrid = document.getElementById('appsGrid');\n\n  bar.innerHTML = '';\n  appsGrid.innerHTML = '';\n\n  stastus_bar.forEach(item => {\n\n    // ===== CARD VIEW =====\nif (item.view === 'card') {\n\nconst groupEnabled =!item.group ||item.group.enabled !== false;\n\nif (!groupEnabled) {\n  return;\n}\n\n  const card = document.createElement('div');\n\n  let cls = 'app-card';\n\tif (item.enabled === false)\n  cls += ' disabled';\n  else if (item.online === false)\n    cls += ' offline';\n  else if (item.status === 'WARN')\n    cls += ' warn';\n  else if (item.status === 'ERROR')\n    cls += ' error';\n\n  card.className = cls;\n\nconst metaHtml = (item.meta || []).map(m => {\n\n  const clickable = m.key !== undefined && m.key !== null;\n\n  return `\n    <div class=\"app-meta-item ${clickable ? 'clickable' : ''}\"\n         ${clickable\n           ? `onclick=\"event.stopPropagation(); openChart(${m.key}, '${m.name}')\"`\n           : ''}>\n\n      <div class=\"app-meta-name\">${m.name}</div>\n\n      <div class=\"app-meta-value\">\n        ${m.val} ${m.units || ''}\n      </div>\n\n    </div>\n  `;\n}).join('');\n\n  card.innerHTML = `\n    <div class=\"app-card-title\">\n      <i class=\"fas ${item.icon || 'fa-table-cells'}\"></i>\n      <span>${item.label || 'Application'}</span>\n\t  \n    </div>\n\n    <div class=\"app-meta\">\n      ${metaHtml}\n    </div>\n  `;\n\n  card.onclick = () => openAppModal(item);\n\n  appsGrid.appendChild(card);\n\n  return;\n}\n \n    // ===== STATUS BAR =====\n\n    const el = document.createElement('div');\n    el.classList.add('status-sensor');\n\n    const isWarn = item.status === 'WARN';\n    const isOffline = item.online === false;\n\n    if (isOffline) {\n      el.classList.add('offline');\n    } else if (isWarn) {\n      el.classList.add('error');\n    }\n\n    if (!isMobile()) {\n      el.title = item.label || '';\n    } else {\n      el.onclick = (e) => {\n        e.stopPropagation();\n        showTooltip(item.label || '');\n      };\n    }\n\n    const hasIcon =\n      item.icon &&\n      item.icon.trim() !== '' &&\n      item.icon.startsWith('fa-');\n\n    if (!hasIcon)\n      return;\n\n    const view = item.view || 'icon';\n\tif (view === 'weather') return;\n    // ============================================\n    // VIEW: ALERT\n    // показуємо лише при WARN\n    // ============================================\n\n    if (view === 'alert') {\n\n      if (!isWarn)\n        return;\n\n      el.innerHTML = `\n        <i class=\"fas ${item.icon}\"></i>\n      `;\n\n      bar.appendChild(el);\n      return;\n    }\n\n    // ============================================\n    // VIEW: VALUE\n    // іконка + value\n    // ============================================\n\n    if (view === 'value') {\n\n      el.innerHTML = `\n        <i class=\"fas ${item.icon}\"></i>\n        <span>\n          ${item.value ?? '-'}\n          ${item.unit || ''}\n        </span>\n      `;\n\n      bar.appendChild(el);\n      return;\n    }\n\n    // ============================================\n    // VIEW: ICON\n    // лише іконка\n    // ============================================\n\n    el.innerHTML = `\n      <i class=\"fas ${item.icon}\"></i>\n    `;\n\n    bar.appendChild(el);\n  });\n}\nfunction openChart(key, label)\n{\n  const params = new URLSearchParams();\n\n  params.set(\"page\", \"chart\");\n  params.set(\"key\", key);\n  params.set(\"label\", label);\n  params.set(\"date\", \"today\");\n\n  navigateTop(APP_URL + \"?\" + params.toString());\n}\n\n\n/* ----- page title with date/time ----- */\nfunction updateTitle() {\n  if (!localTimeInfo || !localTimeInfo.iso) return;\n\n  document.getElementById('pageTitle').textContent =\n    `Поточний стан на ${localTimeInfo.iso}`;\n}\n\nlet LAT = 0;\nlet LON = 0;\nlet SOLAR = {};   // { \"РРРР-ММ-ДД ГГ\": кВт·год } — прогноз сонця енергоменеджера\n\n// Код погоди WMO (Open-Meteo) → значок\n// значки — HTML-сутностями: HtmlService ламає сторінку на 4-байтних символах (емодзі) у скрипті\nfunction weatherIcon(code, isDay) {\n  if (code === 0) return isDay ? '&#x2600;&#xFE0F;' : '&#x1F319;';\n  if (code <= 2) return isDay ? '&#x1F324;&#xFE0F;' : '&#x2601;&#xFE0F;';\n  if (code === 3) return '&#x2601;&#xFE0F;';\n  if (code <= 48) return '&#x1F32B;&#xFE0F;';\n  if (code <= 57) return '&#x1F326;&#xFE0F;';\n  if (code <= 67) return '&#x1F327;&#xFE0F;';\n  if (code <= 77) return '&#x1F328;&#xFE0F;';\n  if (code <= 82) return '&#x1F327;&#xFE0F;';\n  if (code <= 86) return '&#x1F328;&#xFE0F;';\n  return '&#x26C8;&#xFE0F;';\n}\n\n// Прогноз — з Open-Meteo без ключа. Запит іде з браузера (IP глядача), а не з Google,\n// тож спільний ліміт IP Google його не стосується\nasync function loadWeather() {\n  try {\n    if (!LAT && !LON) return;\n    const url =\n      'https:' + '/' + '/' + 'api.open-meteo.com/v1/forecast?latitude=' + LAT + '&longitude=' + LON +\n      '&hourly=temperature_2m,weather_code,is_day&forecast_days=2&timezone=auto';\n\n    const res = await fetch(url);\n    const data = await res.json();\n\n    const h = data.hourly;\n    const next24h = h.time\n      .map((t, i) => ({ time: t.replace('T', ' '), temp_c: h.temperature_2m[i], code: h.weather_code[i], day: h.is_day[i] }))\n      .filter(x => new Date(x.time.replace(' ', 'T')).getTime() >= Date.now() - 3600000)\n      .slice(0, 24);\n\n    const container = document.getElementById('weatherHours');\n    container.innerHTML = '';\n\n    // рядок сонця — лише коли енергоменеджер дав прогноз\n    const hasSun = Object.keys(SOLAR).length > 0;\n\n    next24h.forEach(h => {\n      const hour = document.createElement('div');\n      hour.className = 'weather-hour';\n\n      const time = h.time.split(' ')[1];\n      const sun = SOLAR[h.time.slice(0, 13)];\n\n      // без вкладених шаблонних рядків — HtmlService їх не розуміє\n      hour.title = time + ' — ' + h.temp_c + '°C' +\n        (sun ? '; сонце ≈ ' + sun.toFixed(1) + ' кВт·год за годину' : '');\n\n      hour.innerHTML =\n        '<div>' + time + '</div>' +\n        '<div class=\"weather-ico\">' + weatherIcon(h.code, h.day) + '</div>' +\n        '<div>' + Math.round(h.temp_c) + '°</div>' +\n        (hasSun ? '<div class=\"weather-sun\">' + (sun ? sun.toFixed(1) : '') + '</div>' : '');\n\n      container.appendChild(hour);\n    });\n\n    if (hasSun) {\n      const note = document.createElement('div');\n      note.className = 'weather-sun-note';\n      // сума погодинного прогнозу енергоменеджера за показані години\n      const total = next24h.reduce((s, x) => s + (SOLAR[x.time.slice(0, 13)] || 0), 0);\n      note.textContent = '☀ Генерація: ' + total.toFixed(1) + ' кВт·год';\n      note.title = 'Прогноз сонячної генерації енергоменеджера за показані години; під кожною годиною — кВт·год за цю годину';\n      container.after(note);\n      const old = container.parentNode.querySelectorAll('.weather-sun-note');\n      for (let i = 0; i < old.length - 1; i++) old[i].remove();\n    }\n\n  } catch (e) {\n    console.error('Weather load error', e);\n  }\n}\n\nfunction updateOutdoorSensor() {\n\n  const title = document.getElementById('weatherTitle');\n  if (!title) return;\n\n  let weatherItems = '';\n\n  stastus_bar\n    .filter(item => item.view === 'weather')\n    .forEach(item => {\n\n      const cls =\n        item.online === false\n          ? 'offline'\n          : item.status === 'WARN'\n            ? 'error'\n            : '';\n\n\t\n      weatherItems += `\n        <span class=\"status-sensor ${cls}\"\n              title=\"${item.label || ''}\" onclick=\"openWeatherChart(${item.key}, '${(item.label || '').replace(/'/g, \"\\\\'\")}')\">\n          <i class=\"fas ${item.icon || 'fa-circle'}\"></i>\n          <span>\n            ${Number(item.value).toFixed(1) ?? '--'}\n            ${item.unit || ''}\n          </span>\n        </span>\n      `;\n    });\n\n  let modeIcon = '';\n  let modeTitle = '';\n\n  if (localTimeInfo && typeof localTimeInfo.night === 'boolean') {\n    if (localTimeInfo.night) {\n      modeIcon = 'fa-moon';\n      modeTitle = 'Нічний режим';\n    } else {\n      modeIcon = 'fa-sun';\n      modeTitle = 'Денний режим';\n    }\n  }\n\n  title.innerHTML = `\n    <span class=\"weather-title\">Погода</span>\n\n    ${weatherItems}\n\n    ${modeIcon ? `\n    <span title=\"${modeTitle}\">\n      <i class=\"fas ${modeIcon}\"></i>\n    </span>` : ''}\n  `;\n}\n\nfunction openWeatherChart(key, label)\n{\n    const url = new URL('chart.html', window.location.href);\n\n    url.searchParams.set('key', key);\n    url.searchParams.set('label', label);\n    url.searchParams.set('date', 'today');\n\n    navigateTop(url.toString());\n}\n\n\n\nlet pendingApp = null;\n\n\n\nfunction openAppModal(app) {\n\n  pendingApp = app;\n\n  document.getElementById('appModalTitle')\n    .textContent = app.label || 'Application';\n\n  const container =\n    document.getElementById('appModalUserDefined');\n\n  container.innerHTML = '';\n\n  // ===== USER_DEFINED =====\n  (app.user_defined || []).forEach(setting => {\n\n    const row = document.createElement('div');\n\n    row.className = 'ud-setting';\n\n    row.innerHTML = `\n      <label>\n        ${setting.label || setting.name}\n      </label>\n\n      <input\n        type=\"number\"\n        step=\"any\"\n        data-setting=\"${setting.name}\"\n        value=\"${setting.value ?? ''}\"\n      >\n    `;\n\n    container.appendChild(row);\n  });\n\n  // ===== CONTROLS =====\n  const controls =\n    document.getElementById('appModalControls');\n\n  controls.style.display =\n    app.control ? 'flex' : 'none';\n\n  document\n    .getElementById('appModal')\n    .classList.add('show');\n}\n\nfunction closeAppModal() {\n\n  document\n    .getElementById('appModal')\n    .classList.remove('show');\n\n  pendingApp = null;\n}\n\ndocument.getElementById('appModalSettings').onclick =\n() => {\n\n  if (!pendingApp)\n    return;\n\n  // Хмарні картки (публіковані з магазину застосунків) несуть\n  // appId/instanceId — ведемо прямо в редагування цього інстансу.\n  // Локальні картки з пристрою такого не мають — для них лишається\n  // старий шлях (не займаємось ним тут, поза межами цього фіксу).\n  if (pendingApp.appId && pendingApp.instanceId) {\n\n    const controllerId =\n      pendingApp.realControllerId || pendingApp.controllerId;\n\n    navigateTop(\n      APP_URL + '?page=store' +\n      '&controllerId=' + encodeURIComponent(controllerId) +\n      '&openApp=' + encodeURIComponent(pendingApp.appId) +\n      '&openInstance=' + encodeURIComponent(pendingApp.instanceId)\n    );\n\n    return;\n  }\n\n  window.location.href =\n    `/application.html?app=${encodeURIComponent(pendingApp.id)}`;\n};\n\n\ndocument.getElementById('appModalOn').onclick =\nasync () => {\n\n  if (!pendingApp)  return;\n\n  // ===== SETTINGS =====\n  const settingsPayload = {\n    id: pendingApp.id\n  };\n\n  document\n    .querySelectorAll('#appModal [data-setting]')\n    .forEach(inp => {\n\n      const key = inp.dataset.setting;\n\n      let val = inp.value;\n\n      if (!isNaN(val))\n        val = parseFloat(val);\n\n      settingsPayload[key] = val;\n    });\n\n  try {\n\n    // ===== CONTROL =====\n    if (!pendingApp.control) return;\n\n    \n    \n  await  new Promise((resolve, reject) => {\n    settingsPayload.state=1; \n    __gsr\n      .withSuccessHandler(result => {\n       resolve(result);\n        \n      })\n      .withFailureHandler(err => {\n        \n        reject(err);\n        \n      })\n      \n      .serverqueueControl(pendingApp.realControllerId || pendingApp.controllerId, pendingApp.control, settingsPayload);\n\n\n  });\n\n   showTooltip('Команда включення відправлена в чергу');\n\n    closeAppModal();\n\n    loadStatusBar();\n\n  } catch(e) {\n\n    console.error(e);\n\n    showTooltip('Помилка відправлення команди');\n  }\n};\n\ndocument.getElementById('appModalOff').onclick =\nasync () => {\n\n  if (!pendingApp?.control)  return;\n   const settingsPayload = {\n    id: pendingApp.id\n  };\n\n  try {\n\n   await  new Promise((resolve, reject) => {\n    settingsPayload.state=0; \n    __gsr\n      .withSuccessHandler(result => {\n       resolve(result);\n        \n      })\n      .withFailureHandler(err => {\n        \n        reject(err);\n        \n      })\n      \n      .serverqueueControl(pendingApp.realControllerId || pendingApp.controllerId, pendingApp.control, settingsPayload);\n\n\n  });\n\n    showTooltip('Команда відключення відправлена в чергу');\n\n  } catch(e) {\n\n    console.error(e);\n\n    showTooltip('Помилка відправлення команди');\n  }\n\n  closeAppModal();\n};\n\ndocument.getElementById('appModal')\n  .addEventListener('click', e => {\n\n    if (e.target.id === 'appModal')\n      closeAppModal();\n  });\n\nconst APP_URL = <?!= JSON.stringify(APP_URL).split('/').join('\\\\/') ?>;   // адреса з \\/ замість / — HtmlService вирізає подвійний слеш\n\n// Apps Script рендерить сторінку у вкладеному iframe\n// (userCodeAppPanel) — window.location.href навігує лише цей\n// iframe і зовні виглядає так, ніби клік нічого не робить.\n// top.location.href навігує весь браузерний таб.\nfunction navigateTop(url) {\n  try {\n    top.location.href = url;\n  } catch (e) {\n    window.location.href = url;\n  }\n}\n\nfunction goToScheduler()\n{\n  // контролер вибирається на самій сторінці\n  navigateTop(APP_URL + '?page=scheduler');\n}\n\nfunction goToSettings()\n{\n  // контролер вибирається на самій сторінці\n  navigateTop(APP_URL + '?page=settings');\n}\n\nfunction goToAssistant()\n{\n  navigateTop(APP_URL + '?page=assistant');\n}\n\nfunction goToStore()\n{\n  // контролер вибирається на самій сторінці\n  navigateTop(APP_URL + '?page=store');\n}\n\n\nasync function loadStatusBar()\n{\n  try\n  {\n    const controllers =\n      await loadStatusFromGAS();\n\n    localTimeInfo = null;\n\n    stastus_bar = [];\n\n    // Контролер мовчить понад 10 хв (як у watchdog) — його значення застарілі: рядок над застосунками\n    // у потоці сторінки (нічого не накриває) і сірі елементи на своїх місцях\n    const staleList = controllers.filter(c =>\n      c.controllerId !== 'cloud' && c.ageMin != null && c.ageMin > STALE_MIN);\n    renderStaleNotes(staleList);\n\n    controllers.forEach(controller => {\n      const stale = staleList.includes(controller);\n           if (\n        !localTimeInfo &&\n        controller.localtime\n      )\n      {\n        localTimeInfo =\n          controller.localtime;\n      }\n\n\n      (controller.status || []).forEach(item => {\n\n        item.controllerId =\n          controller.controllerId;\n\n        item.fwVersion =\n          controller.fwVersion;\n\n        if (stale)\n          item.online = false;\n\n        stastus_bar.push(item);\n      });\n\n    });\n\n    renderStatusBar();\n    updateTitle();\n    updateOutdoorSensor();\n  }\n  catch(e)\n  {\n    console.error(e);\n  }\n}\n\nconst STALE_MIN = 10;\n\nfunction staleAgo(min) {\n  if (min < 60) return min + ' хв';\n  if (min < 48 * 60) return Math.round(min / 60) + ' год';\n  return Math.round(min / 1440) + ' дн';\n}\n\nfunction renderStaleNotes(list) {\n  const box = document.getElementById('staleNotes');\n  box.innerHTML = '';\n  list.forEach(c => {\n    const row = document.createElement('div');\n    row.className = 'stale-note';\n    row.innerHTML = '<i class=\"fas fa-plug-circle-xmark\"></i> ';\n    const name = document.createElement('b');\n    name.setAttribute('data-i18n-skip', '');\n    name.textContent = c.name || c.controllerId;\n    const text = document.createElement('span');\n    text.textContent = 'немає зв\\'язку ' + staleAgo(c.ageMin);\n    row.append('Контролер ', name, ' — ', text);\n    box.appendChild(row);\n  });\n}\n\nasync function GetWeatherConfig()\n{\n  return new Promise((resolve, reject) => {\n\n    __gsr\n      .withSuccessHandler(resolve)\n      .withFailureHandler(reject)\n      .serverGetWeatherConfig();\n\n  });\n}\n\nasync function init()\n{  \n  // Погода — з Open-Meteo за координатами контролера; без них решта сторінки однаково працює\n  // (раніше тут був return — і без ключа погоди сторінка лишалася порожньою)\n  try {\n    const cfg = await GetWeatherConfig();\n    if (cfg && !cfg.error) {\n      LAT = cfg.lat;\n      LON = cfg.lon;\n      SOLAR = cfg.solar || {};\n      await loadWeather();\n    }\n  } catch (e) {\n    console.error(e);\n  }\n\n  await loadStatusBar();\n\n  setInterval(\n    loadStatusBar,\n    10000\n  );\n}\n\n\n\ninit();\n\n</script>\n\n</body>\n</html>\n", "schedulerGoogle": "<!DOCTYPE html>\n<html lang=\"uk\">\n<head>\n<!--DOMOVYK_HEAD-->\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Планувальник</title>\n\n<link rel=\"stylesheet\"\n href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css\"/>\n\n<style>\n  /* ====================================================================\n   common.css — спільні стилі для всіх сторінок\n   ==================================================================== */\n\n*, *::before, *::after { box-sizing: border-box; }\n\n/* ===== BASE ===== */\n\nbody {\n  margin: 0;\n  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n  background: #f5f5f5;\n  color: #333;\n}\n\n/* ===== PAGE HEADER ===== */\n\nheader {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #009688;\n  color: #fff;\n  padding: 12px 16px;\n  font-size: 1.1em;\n  font-weight: 600;\n}\n\n.header-back {\n  background: none;\n  border: none;\n  color: #fff;\n  font-size: 1em;\n  cursor: pointer;\n  padding: 0;\n  width: auto;\n  display: flex;\n  align-items: center;\n  opacity: .85;\n}\n\n.header-back:hover { opacity: 1; }\n\n/* ===== CONTAINER ===== */\n\n.container {\n  padding: 12px;\n}\n\n.container-narrow {\n  padding: 12px;\n  max-width: 600px;\n  margin: 0 auto;\n}\n\n/* ===== CARD ===== */\n\n.card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 16px;\n  box-shadow: 0 2px 6px rgba(0,0,0,.08);\n  margin-bottom: 12px;\n}\n\n.card h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n/* ===== BUTTONS ===== */\n\n.btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 14px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: .95em;\n  font-family: inherit;\n  transition: opacity .15s;\n  text-decoration: none;\n}\n\n.btn:hover    { opacity: .9; }\n.btn:active   { opacity: .8; }\n.btn:disabled { background: #aaa; cursor: not-allowed; opacity: 1; }\n\n.btn-primary   { background: #009688; color: #fff; }\n.btn-danger    { background: #e53935; color: #fff; }\n.btn-secondary { background: #e0e0e0; color: #333; }\n.btn-full      { width: 100%; }\n\n/* ===== FORM FIELDS ===== */\n\n.field {\n  margin-bottom: 16px;\n}\n\n.field label {\n  display: block;\n  margin-bottom: 6px;\n  font-size: .9em;\n  font-weight: 600;\n  color: #444;\n}\n\ninput,\nselect {\n  width: 100%;\n  padding: 10px;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  box-sizing: border-box;\n  font-size: 15px;\n  font-family: inherit;\n  color: #333;\n  background: #fff;\n}\n\ninput:focus,\nselect:focus {\n  outline: 2px solid #009688;\n  border-color: #009688;\n}\n\n/* ===== TOGGLE SWITCH ===== */\n\n.switch {\n  position: relative;\n  display: inline-block;\n  width: 46px;\n  height: 24px;\n  flex-shrink: 0;\n}\n\n.switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.slider {\n  position: absolute;\n  cursor: pointer;\n  inset: 0;\n  background: #cfd8dc;\n  transition: .2s;\n  border-radius: 999px;\n}\n\n.slider::before {\n  position: absolute;\n  content: \"\";\n  height: 18px;\n  width: 18px;\n  left: 3px;\n  top: 3px;\n  background: #fff;\n  transition: .2s;\n  border-radius: 50%;\n  box-shadow: 0 1px 3px rgba(0,0,0,.25);\n}\n\n.switch input:checked + .slider           { background: #009688; }\n.switch input:checked + .slider::before  { transform: translateX(22px); }\n\n/* ===== MODAL (show/hide via .show class) ===== */\n\n.modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0,0,0,.45);\n  display: none;\n  align-items: center;\n  justify-content: center;\n  z-index: 200;\n}\n\n.modal-backdrop.show { display: flex; }\n\n.modal {\n  position: relative;\n  background: #fff;\n  border-radius: 12px;\n  padding: 20px;\n  width: 92%;\n  max-width: 420px;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-sizing: border-box;\n  animation: modalIn .18s ease;\n}\n\n.modal h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n.modal-close {\n  position: absolute;\n  top: 8px;\n  right: 10px;\n  background: none;\n  border: none;\n  font-size: 20px;\n  cursor: pointer;\n  color: #667;\n  line-height: 1;\n  padding: 4px;\n  width: auto;\n}\n\n.modal-close:hover { color: #000; }\n\n.modal-actions {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n}\n\n.modal-actions .btn { flex: 1; }\n\n@keyframes modalIn {\n  from { transform: translateY(12px); opacity: 0; }\n  to   { transform: translateY(0);    opacity: 1; }\n}\n\n/* ===== PIN INPUT ===== */\n\n.pin-wrapper {\n  position: relative;\n  margin: 10px 0;\n}\n\n.pin-wrapper input {\n  padding-right: 44px;\n}\n\n.pin-toggle {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: #777;\n  cursor: pointer;\n  font-size: 1.1em;\n  padding: 0;\n  width: auto;\n}\n\n.pin-toggle:hover { color: #009688; }\n\n/* ===== PROGRESS ===== */\n\n.progress {\n  height: 10px;\n  background: #e0e0e0;\n  border-radius: 6px;\n  overflow: hidden;\n  margin: 10px 0;\n}\n\n.progress-bar {\n  height: 100%;\n  width: 0%;\n  background: #009688;\n  transition: width .2s;\n}\n\n/* ===== TOOLTIP ===== */\n\n.tooltip {\n  position: fixed;\n  bottom: 70px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: rgba(0,0,0,.85);\n  color: #fff;\n  padding: 8px 12px;\n  border-radius: 8px;\n  font-size: .85em;\n  max-width: 90%;\n  text-align: center;\n  z-index: 1000;\n  pointer-events: none;\n}\n\n/* ===== TOAST ===== */\n\n.toast {\n  position: fixed;\n  bottom: 20px;\n  left: 50%;\n  transform: translateX(-50%) translateY(20px);\n  background: #009688;\n  color: #fff;\n  padding: 12px 18px;\n  border-radius: 10px;\n  font-size: .95em;\n  opacity: 0;\n  pointer-events: none;\n  transition: all .4s ease;\n  z-index: 9999;\n}\n\n.toast.show {\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n\n.toast.error { background: #e53935; }\n\n/* ===== UTILITIES ===== */\n\n.hidden { display: none !important; }\n\n/* ===== RESPONSIVE ===== */\n\n@media (max-width: 600px) {\n  header { font-size: 1em; padding: 10px 14px; }\n  .container,\n  .container-narrow { padding: 8px; }\n}\n\n.toolbar {\n  display: flex;\n  justify-content: flex-start;\n  margin-bottom: 12px;\n}\n\n/* modal-actions override — sticky bottom with divider */\n.modal-actions {\n  position: sticky;\n  bottom: 0;\n  background: #fff;\n  padding-top: 10px;\n  border-top: 1px solid #eee;\n}\n\n.days-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 6px;\n}\n\n.day-btn {\n  padding: 8px;\n  border-radius: 8px;\n  border: 1px solid #ccc;\n  text-align: center;\n  cursor: pointer;\n  background: #fff;\n  font-family: inherit;\n  font-size: .9em;\n}\n\n.day-btn.active {\n  background: #009688;\n  color: #fff;\n  border-color: #009688;\n}\n\n.duration-row {\n  display: flex;\n  gap: 8px;\n}\n\n.duration-row > div { flex: 1; }\n\n.schedule-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  align-items: flex-start;\n}\n\n.schedule-card {\n  background: #fff;\n  border-radius: 10px;\n  padding: 10px 12px;\n  border-left: 4px solid #009688;\n  box-shadow: 0 1px 3px rgba(0,0,0,.08);\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: .9em;\n  width: 280px;\n  flex: 0 0 280px;\n}\n\n.schedule-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.schedule-title {\n  font-weight: 600;\n  flex: 1;\n}\n\n.schedule-row {\n  font-size: .88em;\n  color: #555;\n}\n\n.schedule-actions {\n  display: flex;\n  gap: 6px;\n  margin-top: 4px;\n}\n\n.schedule-actions button {\n  padding: 4px 8px;\n  font-size: .8em;\n}\n\n.schedule-src {\n  color: #00796b;\n}\n\n.schedule-offline {\n  border-left-color: #e0a800;\n}\n\n.schedule-error {\n  background: #fdecea;\n  color: #b71c1c;\n  border-radius: 8px;\n  padding: 8px 12px;\n  margin-bottom: 12px;\n}\n\n@media (max-height: 700px) {\n  .modal { max-height: 95vh; }\n}\n\n.field-hint {\n  font-size: 12px;\n  color: #6d4c41;\n  background: #fff3e0;\n  border-radius: 6px;\n  padding: 6px 8px;\n  margin-top: 6px;\n}\n</style>\n</head>\n<body>\n\n<header>\n  <button class=\"header-back\" onclick=\"goHome()\">\n    <i class=\"fas fa-arrow-left\"></i>\n  </button>\n  <i class=\"fas fa-calendar-days\"></i>\n  Планувальник\n  <span data-i18n-slot></span>\n</header>\n<script>\n// «Назад» — на дешборд: сторінки хмари відкриваються повним переходом у фреймі Google, тож\n// history.back() там нікуди не веде. Усі сторінки на один рівень нижче дешборда\nfunction goHome() {\n  const u = <?!= JSON.stringify(APP_URL).split('/').join('\\\\/') ?>;\n  try { top.location.href = u; } catch (e) { location.href = u; }\n}\n</script>\n\n<div class=\"container\">\n\n  <div class=\"toolbar\">\n    <button class=\"btn btn-primary\" onclick=\"openEditor()\">\n      <i class=\"fas fa-plus\"></i>\n      Додати подію\n    </button>\n  </div>\n\n  <div id=\"scheduleError\" class=\"schedule-error\" style=\"display:none\"></div>\n\n  <div id=\"scheduleList\" class=\"schedule-list\"></div>\n\n</div>\n\n<div id=\"editorModal\" class=\"modal-backdrop\">\n  <div class=\"modal\">\n\n    <h3 id=\"editorTitle\">Нова подія</h3>\n\n    <div class=\"field\">\n      <label>Назва події</label>\n      <input id=\"eventName\" type=\"text\" placeholder=\"Наприклад: Полив городу\">\n    </div>\n\n  <div class=\"field\">\n  <label style=\"display:flex;align-items:center;gap:8px;\">\n    <input id=\"eventEnabled\" type=\"checkbox\" checked>\n    Подія активна\n  </label>\n</div>\n\n    <div id=\"controllerField\" class=\"field\" style=\"display:none\">\n      <label>Контролер</label>\n      <select id=\"eventController\" onchange=\"onControllerChange()\"></select>\n    </div>\n\n    <div class=\"field\">\n      <label>Що робить</label>\n      <select id=\"eventKind\" onchange=\"updateKind()\">\n        <option value=\"relay\">Перемикач (контрол)</option>\n        <option value=\"thermo\">Термостат: задана температура</option>\n      </select>\n      <div id=\"kindHint\" class=\"field-hint\" style=\"display:none\">На цьому контролері немає термостатів — лише перемикачі.</div>\n    </div>\n\n    <div id=\"thermoFields\" style=\"display:none\">\n      <div class=\"field\">\n        <label>Кімната (термостат)</label>\n        <select id=\"eventRoom\"></select>\n      </div>\n      <div class=\"field\">\n        <label>Температура, °C</label>\n        <input id=\"eventTemp\" type=\"number\" min=\"5\" max=\"30\" step=\"0.5\" value=\"21\">\n        <div class=\"field-hint\">На цей час замість заданої вдень / вночі. 5 °C — не гріти. Морозна надбавка компенсації додається. Після кінця — знову день / ніч.</div>\n      </div>\n    </div>\n\n    <div id=\"relayFields\">\n    <div class=\"field\">\n      <label>Контрол</label>\n      <select id=\"eventControl\"></select>\n    </div>\n\n    <div class=\"field\">\n      <label>Дія при старті</label>\n      <select id=\"eventStartAction\">\n        <option value=\"1\">Включити</option>\n        <option value=\"0\">Виключити</option>\n      </select>\n    </div>\n\n    <div class=\"field\">\n      <label>Дія при завершенні</label>\n      <select id=\"eventEndAction\">\n        <option value=\"0\">Виключити</option>\n        <option value=\"1\">Включити</option>\n      </select>\n    </div>\n    </div>\n\n    <div class=\"field\">\n      <label>Час початку</label>\n      <input id=\"startTime\" type=\"time\">\n    </div>\n\n    <div class=\"field\">\n      <label>Режим завершення</label>\n      <select id=\"timeMode\" onchange=\"updateTimeMode()\">\n        <option value=\"end\">Час завершення</option>\n        <option value=\"duration\">Тривалість</option>\n      </select>\n    </div>\n\n    <div id=\"endTimeBlock\" class=\"field\">\n      <label>Час завершення</label>\n      <input id=\"endTime\" type=\"time\">\n    </div>\n\n    <div id=\"durationBlock\" class=\"field\" style=\"display:none\">\n      <label>Тривалість</label>\n\n      <div class=\"duration-row\">\n        <div>\n          <input id=\"durationHours\" type=\"number\" min=\"0\" placeholder=\"Год\">\n        </div>\n\n        <div>\n          <input id=\"durationMinutes\" type=\"number\" min=\"0\" max=\"59\" placeholder=\"Хв\">\n        </div>\n      </div>\n    </div>\n\n    <div class=\"field\">\n      <label>Періодичність</label>\n\n      <select id=\"repeatMode\" onchange=\"updateRepeatMode()\">\n        <option value=\"daily\">Кожен день</option>\n        <option value=\"custom\">Вибрані дні</option>\n      </select>\n    </div>\n\n    <div id=\"daysBlock\" class=\"field\" style=\"display:none\">\n      <label>Дні тижня</label>\n\n      <div class=\"days-grid\">\n        <div class=\"day-btn\" data-day=\"1\">Пн</div>\n        <div class=\"day-btn\" data-day=\"2\">Вт</div>\n        <div class=\"day-btn\" data-day=\"3\">Ср</div>\n        <div class=\"day-btn\" data-day=\"4\">Чт</div>\n        <div class=\"day-btn\" data-day=\"5\">Пт</div>\n        <div class=\"day-btn\" data-day=\"6\">Сб</div>\n        <div class=\"day-btn\" data-day=\"0\">Нд</div>\n      </div>\n    </div>\n\n    <div id=\"editorError\" style=\"display:none;color:#c62828;font-weight:600;margin:4px 0 8px\"></div>\n\n    <div class=\"modal-actions\">\n      <button class=\"btn btn-secondary\" onclick=\"closeEditor()\">\n        Скасувати\n      </button>\n\n      <button class=\"btn btn-primary\" onclick=\"saveEvent()\">\n        Зберегти\n      </button>\n    </div>\n\n  </div>\n</div>\n\n<div id=\"confirmDeleteModal\" class=\"modal-backdrop\">\n  <div class=\"modal\" style=\"max-width:320px;\">\n\n    <h3>\n      <i class=\"fas fa-trash\"></i>\n      Видалення\n    </h3>\n\n    <div style=\"margin-bottom:16px;\">\n      Видалити подію?\n    </div>\n\n    <div class=\"modal-actions\">\n      <button\n        class=\"btn btn-secondary\"\n        onclick=\"closeDeleteModal()\">\n\n        Скасувати\n      </button>\n\n      <button\n        class=\"btn btn-danger\"\n        onclick=\"confirmDeleteEvent()\">\n\n        Видалити\n      </button>\n    </div>\n\n  </div>\n</div>\n\n<script>\n\n// Розклади всіх контролерів хмари одним списком з міткою контролера. Нова подія — на вибраному контролері,\n// керування — лише його; контролер наявної події не змінюється. Збереження — командою в чергу того\n// контролера (застосує з наступним обміном). Контролер, що мовчить понад 10 хв, — рядком, без подій:\n// зміни до нього не дійдуть.\nconst STALE_MIN = 10;\n\nlet sources = [];          // {id, name, ok, ageMin, controls:[], events:[]}\nlet editSrc = -1;\nlet editId = null;\nlet editOrig = null;\nlet pendingDelete = null;\n\nfunction gs(fn, ...args) {\n  return new Promise((resolve, reject) => {\n    __gsr\n      .withSuccessHandler(resolve)\n      .withFailureHandler(reject)\n      [fn](...args);\n  });\n}\n\nfunction escapeHtml(s) {\n  return String(s ?? '').replace(/[&<>\"']/g, c =>\n    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' }[c]));\n}\n\nfunction staleAgo(min) {\n  if (min < 60) return min + ' хв';\n  if (min < 48 * 60) return Math.round(min / 60) + ' год';\n  return Math.round(min / 1440) + ' дн';\n}\n\nasync function loadData() {\n\n  let list = [];\n  try { list = await gs('serverGetControllers') || []; } catch (e) { console.error(e); }\n\n  sources = list.map(c => ({\n    id: c.id, name: c.name || c.id, ageMin: c.ageMin,\n    ok: !(c.ageMin != null && c.ageMin > STALE_MIN),\n    controls: [], thermos: [], events: []\n  }));\n\n  await Promise.all(sources.filter(s => s.ok).map(async src => {\n    try {\n      const data = await gs('serverGetSchedulerData', src.id);\n      src.controls = data.controls || [];\n      src.thermos = data.thermos || [];\n      src.events = data.events || [];\n    } catch (e) {\n      console.error(e);\n      src.ok = false;\n    }\n  }));\n\n  fillControllerSelect();\n  renderSchedules();\n}\n\nfunction renderSchedules() {\n\n  const list = document.getElementById('scheduleList');\n  list.innerHTML = '';\n\n  const multi = sources.length > 1;\n\n  const items = [];\n  sources.forEach((src, si) => { if (src.ok) src.events.forEach(ev => items.push({ si, ev })); });\n  items.sort((a, b) => String(a.ev.startTime || '').localeCompare(String(b.ev.startTime || '')));\n\n  items.forEach(({ si, ev }) => {\n\n    const card = document.createElement('div');\n    card.className = 'schedule-card';\n\n    const daysText =\n      ev.repeat === 'daily'\n      ? 'Кожен день'\n      : formatDays(ev.days || []);\n\n    const endText =\n      ev.timeMode === 'duration'\n      ? `${ev.durationMinutes} хв`\n      : ev.endTime;\n\n    const enabledBadge = ev.enabled !== false\n      ? '<span style=\"color:#2e7d32\"><i class=\"fas fa-check-circle\"></i> Активна</span>'\n      : '<span style=\"color:#999\"><i class=\"fas fa-pause-circle\"></i> Вимкнена</span>';\n\n    card.innerHTML = `\n      <div class=\"schedule-row\">\n        ${enabledBadge}\n      </div>\n\n      <div class=\"schedule-header\">\n\n        <div class=\"schedule-title\" data-i18n-skip>\n          ${escapeHtml(ev.name)}\n        </div>\n\n        <label class=\"switch\">\n          <input type=\"checkbox\" ${ev.enabled !== false ? 'checked' : ''}>\n          <span class=\"slider\"></span>\n        </label>\n\n      </div>\n\n      <div class=\"schedule-row\">\n        <i class=\"fas fa-clock\"></i>\n        ${escapeHtml(ev.startTime)} → ${escapeHtml(endText)}\n      </div>\n\n      <div class=\"schedule-row\">\n        <i class=\"fas fa-repeat\"></i>\n        ${daysText}\n      </div>\n\n      ${ev.kind === 'thermo' ? `<div class=\"schedule-row\">\n        <i class=\"fas fa-temperature-half\" style=\"color:#e65100\"></i>\n        <span data-i18n-skip>${escapeHtml(ev.appLabel || ev.app)}</span> →\n        ${Number(ev.temp) <= 5 ? 'не гріти' : escapeHtml(String(ev.temp).replace('.', ',')) + ' °C'}\n      </div>` : `<div class=\"schedule-row\" data-i18n-skip>\n        <i class=\"fas fa-power-off\"></i>\n        ${escapeHtml(ev.controlLabel)}\n      </div>`}\n\n      ${multi ? `<div class=\"schedule-row schedule-src\" data-i18n-skip>\n        <i class=\"fas fa-server\"></i>\n        ${escapeHtml(sources[si].name)}\n      </div>` : ''}\n\n      <div class=\"schedule-actions\">\n\n        <button class=\"btn btn-primary\">\n          <i class=\"fas fa-pen\"></i>\n        </button>\n\n        <button class=\"btn btn-danger\">\n          <i class=\"fas fa-trash\"></i>\n        </button>\n\n      </div>\n    `;\n\n    card.querySelector('.switch input').onchange = e => toggleEventEnabled(si, ev, e.target.checked);\n    card.querySelector('.btn-primary').onclick = () => editEvent(si, ev);\n    card.querySelector('.btn-danger').onclick = () => deleteEvent(si, ev);\n\n    // ===== DISABLED STYLE =====\n    if (ev.enabled === false) {\n      card.style.opacity = '0.55';\n      card.style.filter = 'grayscale(0.15)';\n    }\n\n    list.appendChild(card);\n  });\n\n  // контролери без зв'язку — рядком, без подій\n  sources.forEach(src => {\n    if (src.ok) return;\n    const card = document.createElement('div');\n    card.className = 'schedule-card schedule-offline';\n    const row = document.createElement('div');\n    row.className = 'schedule-row';\n    const name = document.createElement('b');\n    name.setAttribute('data-i18n-skip', '');\n    name.textContent = src.name;\n    const text = document.createElement('span');\n    text.textContent = src.ageMin != null ? 'немає зв\\'язку ' + staleAgo(src.ageMin) : 'немає зв\\'язку';\n    row.append('Контролер ', name, ' — ', text);\n    card.appendChild(row);\n    list.appendChild(card);\n  });\n}\n\nfunction fillControllerSelect() {\n\n  const select = document.getElementById('eventController');\n  select.innerHTML = '';\n\n  sources.forEach((src, si) => {\n    if (!src.ok) return;\n    const option = document.createElement('option');\n    option.value = si;\n    option.textContent = src.name;\n    option.setAttribute('data-i18n-skip', '');\n    select.appendChild(option);\n  });\n\n  document.getElementById('controllerField').style.display =\n    sources.filter(s => s.ok).length > 1 ? 'block' : 'none';\n}\n\nfunction fillControls(si) {\n\n  const select = document.getElementById('eventControl');\n  select.innerHTML = '';\n\n  (sources[si]?.controls || []).forEach(ctrl => {\n    const option = document.createElement('option');\n    option.value = ctrl.key;\n    option.textContent = ctrl.label;\n    select.appendChild(option);\n  });\n}\n\nfunction onControllerChange() {\n  editSrc = Number(document.getElementById('eventController').value);\n  fillControls(editSrc);\n  fillKinds(editSrc, document.getElementById('eventKind').value);\n}\n\n// «Термостат: задана температура» — лише на контролері, що її приймає (S3 з 2.0.1): кімнати — застосунки з base\nfunction fillKinds(si, kind) {\n  const thermos = sources[si]?.thermos || [];\n  const sel = document.getElementById('eventKind');\n  sel.querySelector('option[value=\"thermo\"]').disabled = !thermos.length;\n  sel.querySelector('option[value=\"thermo\"]').hidden = !thermos.length;\n  sel.value = kind === 'thermo' && thermos.length ? 'thermo' : (kind || sel.value);\n  if (sel.value === 'thermo' && !thermos.length) sel.value = 'relay';\n  document.getElementById('kindHint').style.display = thermos.length ? 'none' : 'block';\n\n  const room = document.getElementById('eventRoom');\n  room.innerHTML = '';\n  thermos.forEach(t => {\n    const o = document.createElement('option');\n    o.value = t.id;\n    o.textContent = t.label;\n    o.setAttribute('data-i18n-skip', '');\n    room.appendChild(o);\n  });\n  updateKind();\n}\n\nfunction updateKind() {\n  const thermo = document.getElementById('eventKind').value === 'thermo';\n  document.getElementById('thermoFields').style.display = thermo ? 'block' : 'none';\n  document.getElementById('relayFields').style.display = thermo ? 'none' : 'block';\n}\n\nfunction showError(text) {\n  const el = document.getElementById('scheduleError');\n  el.textContent = text;\n  el.style.display = text ? 'block' : 'none';\n}\n\nfunction openEditor() {\n\n  const firstOk = sources.findIndex(s => s.ok);\n  if (firstOk < 0) {\n    showError('Немає контролерів на зв\\'язку');\n    return;\n  }\n\n  editSrc = firstOk;\n  editId = null;\n  editOrig = null;\n\n  document.getElementById('editorTitle').textContent =\n    'Нова подія';\n\n  const sel = document.getElementById('eventController');\n  sel.disabled = false;\n  sel.value = String(firstOk);\n  fillControls(firstOk);\n  fillKinds(firstOk, 'relay');\n  document.getElementById('editorError').style.display = 'none';\n\n  document.getElementById('eventEnabled').checked = true;\n  document.getElementById('eventName').value = '';\n  document.getElementById('startTime').value = '08:00';\n  document.getElementById('endTime').value = '09:00';\n\n  document.getElementById('editorModal')\n    .classList.add('show');\n}\n\nfunction closeEditor() {\n  document.getElementById('editorModal')\n    .classList.remove('show');\n}\n\nfunction updateRepeatMode() {\n\n  const mode = document.getElementById('repeatMode').value;\n\n  document.getElementById('daysBlock').style.display =\n    mode === 'custom' ? 'block' : 'none';\n}\n\nfunction updateTimeMode() {\n\n  const mode = document.getElementById('timeMode').value;\n\n  document.getElementById('endTimeBlock').style.display =\n    mode === 'end' ? 'block' : 'none';\n\n  document.getElementById('durationBlock').style.display =\n    mode === 'duration' ? 'block' : 'none';\n}\n\nfunction getSelectedDays() {\n\n  return [...document.querySelectorAll('.day-btn.active')]\n    .map(el => Number(el.dataset.day));\n}\n\nfunction sameEvent(e, id, orig) {\n  return id != null ? e.id === id : JSON.stringify(e) === orig;\n}\n\n// Зміна розкладу одного контролера: локальна копія → черга команд. Знімок контролера оновлюється лише\n// з наступним обміном, тож наступні зміни будуються на локальній копії, а не на старому знімку\nasync function mutateSchedule(si, change) {\n\n  const src = sources[si];\n  const events = change(src.events.map(e => Object.assign({}, e)));\n\n  try {\n    await gs('serverqueueSaveScheduler', src.id, events);\n    src.events = events;\n    showError('');\n    return true;\n  } catch (e) {\n    console.error(e);\n    showError('Не вдалося зберегти розклад');\n    return false;\n  }\n}\n\nasync function saveEvent() {\n\n  const si = editSrc;\n  const src = sources[si];\n  if (!src) return;\n\n  const controlKey = Number(\n    document.getElementById('eventControl').value\n  );\n\n  const controlObj = src.controls.find(c => c.key == controlKey);\n\n  const event = {\n\n    id: editId ?? Date.now(),\n\n    enabled: document.getElementById('eventEnabled').checked,\n    name: document.getElementById('eventName').value,\n\n    controlKey,\n\n    controlLabel: controlObj?.label || '',\n\n    startAction: Number(\n      document.getElementById('eventStartAction').value\n    ),\n\n    endAction: Number(\n      document.getElementById('eventEndAction').value\n    ),\n\n    startTime:\n      document.getElementById('startTime').value,\n\n    timeMode:\n      document.getElementById('timeMode').value,\n\n    endTime:\n      document.getElementById('endTime').value,\n\n    durationMinutes:\n      Number(document.getElementById('durationHours').value || 0) * 60 +\n      Number(document.getElementById('durationMinutes').value || 0),\n\n    repeat:\n      document.getElementById('repeatMode').value,\n\n    days: getSelectedDays()\n  };\n\n  // «Термостат: задана температура»: замість контролу — кімната й температура\n  if (document.getElementById('eventKind').value === 'thermo') {\n    const room = document.getElementById('eventRoom');\n    const temp = parseFloat(String(document.getElementById('eventTemp').value).replace(',', '.'));\n    const err = document.getElementById('editorError');\n    err.style.display = 'block';\n    if (!room.value) { err.textContent = 'Оберіть кімнату'; return; }\n    if (isNaN(temp) || temp < 5 || temp > 30) { err.textContent = 'Температура — від 5 до 30 °C'; return; }\n    err.style.display = 'none';\n    ['controlKey', 'controlLabel', 'startAction', 'endAction'].forEach(k => delete event[k]);\n    event.kind = 'thermo';\n    event.app = room.value;\n    event.appLabel = room.selectedOptions[0]?.textContent || room.value;\n    event.temp = temp;\n  }\n\n  const editing = editId != null || editOrig != null;\n  const id = editId, orig = editOrig;\n\n  const ok = await mutateSchedule(si, events => {\n    if (!editing) return events.concat([event]);\n    const i = events.findIndex(e => sameEvent(e, id, orig));\n    if (i >= 0) events[i] = event;\n    else events.push(event);\n    return events;\n  });\n\n  if (!ok) return;\n\n  closeEditor();\n  renderSchedules();\n}\n\nfunction editEvent(si, ev) {\n\n  editSrc = si;\n  editId = ev.id ?? null;\n  editOrig = ev.id == null ? JSON.stringify(ev) : null;\n\n  // контролер наявної події не змінюється: керування — лише його\n  const sel = document.getElementById('eventController');\n  sel.value = String(si);\n  sel.disabled = true;\n  fillControls(si);\n  fillKinds(si, ev.kind === 'thermo' ? 'thermo' : 'relay');\n  document.getElementById('editorError').style.display = 'none';\n  if (ev.kind === 'thermo') {\n    // кімнати, якої вже немає в знімку, — показати як є, щоб збереження її не загубило\n    const room = document.getElementById('eventRoom');\n    if (![...room.options].some(o => o.value === ev.app)) {\n      const o = document.createElement('option');\n      o.value = ev.app; o.textContent = ev.appLabel || ev.app;\n      room.appendChild(o);\n    }\n    room.value = ev.app;\n    document.getElementById('eventTemp').value = ev.temp;\n    // подія термостата лишається подією термостата, навіть якщо у знімку кімнат зараз немає\n    const kindSel = document.getElementById('eventKind');\n    const opt = kindSel.querySelector('option[value=\"thermo\"]');\n    opt.disabled = false; opt.hidden = false;\n    kindSel.value = 'thermo';\n    document.getElementById('kindHint').style.display = 'none';\n    updateKind();\n  }\n\n  document.getElementById('eventEnabled').checked =\n    ev.enabled !== false;\n\n  document.getElementById('editorTitle').textContent =\n    'Редагування';\n\n  document.getElementById('eventName').value = ev.name;\n  if (ev.kind !== 'thermo') {\n    document.getElementById('eventControl').value = ev.controlKey;\n    document.getElementById('eventStartAction').value = ev.startAction;\n    document.getElementById('eventEndAction').value = ev.endAction;\n  }\n  document.getElementById('startTime').value = ev.startTime;\n  document.getElementById('timeMode').value = ev.timeMode;\n  document.getElementById('endTime').value = ev.endTime || '00:00';\n\n  document.getElementById('durationHours').value =\n    Math.floor((ev.durationMinutes || 0) / 60);\n\n  document.getElementById('durationMinutes').value =\n    (ev.durationMinutes || 0) % 60;\n\n  document.getElementById('repeatMode').value = ev.repeat;\n\n  document.querySelectorAll('.day-btn')\n    .forEach(btn => btn.classList.remove('active'));\n\n  (ev.days || []).forEach(day => {\n\n    const btn = document.querySelector(\n      `.day-btn[data-day=\"${day}\"]`\n    );\n\n    if (btn)\n      btn.classList.add('active');\n  });\n\n  updateRepeatMode();\n  updateTimeMode();\n\n  document.getElementById('editorModal')\n    .classList.add('show');\n}\n\nfunction deleteEvent(si, ev) {\n\n  pendingDelete = { si, id: ev.id ?? null, orig: ev.id == null ? JSON.stringify(ev) : null };\n\n  document.getElementById('confirmDeleteModal')\n    .classList.add('show');\n}\n\nasync function toggleEventEnabled(si, ev, enabled) {\n\n  const id = ev.id ?? null, orig = ev.id == null ? JSON.stringify(ev) : null;\n\n  await mutateSchedule(si, events => {\n    const e = events.find(x => sameEvent(x, id, orig));\n    if (e) e.enabled = enabled;\n    return events;\n  });\n\n  renderSchedules();\n}\n\nfunction closeDeleteModal() {\n\n  document.getElementById('confirmDeleteModal')\n    .classList.remove('show');\n\n  pendingDelete = null;\n}\n\nasync function confirmDeleteEvent() {\n\n  if (!pendingDelete)\n    return;\n\n  const { si, id, orig } = pendingDelete;\n\n  await mutateSchedule(si, events => events.filter(e => !sameEvent(e, id, orig)));\n\n  renderSchedules();\n\n  closeDeleteModal();\n}\n\nfunction formatDays(days) {\n\n  const map = {\n    1:'Пн',\n    2:'Вт',\n    3:'Ср',\n    4:'Чт',\n    5:'Пт',\n    6:'Сб',\n    0:'Нд'\n  };\n\n  return days.map(d => map[d]).join(', ');\n}\n\ndocument.querySelectorAll('.day-btn')\n  .forEach(btn => {\n\n    btn.addEventListener('click', () => {\n      btn.classList.toggle('active');\n    });\n  });\n\nwindow.onclick = e => {\n\n  if (e.target.id === 'editorModal')\n    closeEditor();\n  if (e.target.id === 'confirmDeleteModal')\n    closeDeleteModal();\n};\n\nloadData();\n</script>\n\n</body>\n</html>\n", "settingsGoogle": "<!DOCTYPE html>\n<html lang=\"uk\">\n<head>\n<!--DOMOVYK_HEAD-->\n\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\"\n      content=\"width=device-width, initial-scale=1.0\">\n\n<title>Налаштування</title>\n<link rel=\"stylesheet\"\n      href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css\">\n\n<style>\n\n    /* ====================================================================\n   common.css — спільні стилі для всіх сторінок\n   ==================================================================== */\n\n*, *::before, *::after { box-sizing: border-box; }\n\n/* ===== BASE ===== */\n\nbody {\n  margin: 0;\n  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n  background: #f5f5f5;\n  color: #333;\n}\n\n/* ===== PAGE HEADER ===== */\n\nheader {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #009688;\n  color: #fff;\n  padding: 12px 16px;\n  font-size: 1.1em;\n  font-weight: 600;\n}\n\n.header-back {\n  background: none;\n  border: none;\n  color: #fff;\n  font-size: 1em;\n  cursor: pointer;\n  padding: 0;\n  width: auto;\n  display: flex;\n  align-items: center;\n  opacity: .85;\n}\n\n.header-back:hover { opacity: 1; }\n\n/* ===== CONTAINER ===== */\n\n.container {\n  padding: 12px;\n}\n\n.container-narrow {\n  padding: 12px;\n  max-width: 600px;\n  margin: 0 auto;\n}\n\n/* ===== CARD ===== */\n\n.card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 16px;\n  box-shadow: 0 2px 6px rgba(0,0,0,.08);\n  margin-bottom: 12px;\n}\n\n.card h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n/* ===== BUTTONS ===== */\n\n.btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 14px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: .95em;\n  font-family: inherit;\n  transition: opacity .15s;\n  text-decoration: none;\n}\n\n.btn:hover    { opacity: .9; }\n.btn:active   { opacity: .8; }\n.btn:disabled { background: #aaa; cursor: not-allowed; opacity: 1; }\n\n.btn-primary   { background: #009688; color: #fff; }\n.btn-danger    { background: #e53935; color: #fff; }\n.btn-secondary { background: #e0e0e0; color: #333; }\n.btn-full      { width: 100%; }\n\n/* ===== FORM FIELDS ===== */\n\n.field {\n  margin-bottom: 16px;\n}\n\n.field label {\n  display: block;\n  margin-bottom: 6px;\n  font-size: .9em;\n  font-weight: 600;\n  color: #444;\n}\n\ninput,\nselect {\n  width: 100%;\n  padding: 10px;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  box-sizing: border-box;\n  font-size: 15px;\n  font-family: inherit;\n  color: #333;\n  background: #fff;\n}\n\ninput:focus,\nselect:focus {\n  outline: 2px solid #009688;\n  border-color: #009688;\n}\n\n/* ===== TOGGLE SWITCH ===== */\n\n.switch {\n  position: relative;\n  display: inline-block;\n  width: 46px;\n  height: 24px;\n  flex-shrink: 0;\n}\n\n.switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.slider {\n  position: absolute;\n  cursor: pointer;\n  inset: 0;\n  background: #cfd8dc;\n  transition: .2s;\n  border-radius: 999px;\n}\n\n.slider::before {\n  position: absolute;\n  content: \"\";\n  height: 18px;\n  width: 18px;\n  left: 3px;\n  top: 3px;\n  background: #fff;\n  transition: .2s;\n  border-radius: 50%;\n  box-shadow: 0 1px 3px rgba(0,0,0,.25);\n}\n\n.switch input:checked + .slider           { background: #009688; }\n.switch input:checked + .slider::before  { transform: translateX(22px); }\n\n/* ===== MODAL (show/hide via .show class) ===== */\n\n.modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0,0,0,.45);\n  display: none;\n  align-items: center;\n  justify-content: center;\n  z-index: 200;\n}\n\n.modal-backdrop.show { display: flex; }\n\n.modal {\n  position: relative;\n  background: #fff;\n  border-radius: 12px;\n  padding: 20px;\n  width: 92%;\n  max-width: 420px;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-sizing: border-box;\n  animation: modalIn .18s ease;\n}\n\n.modal h3 {\n  margin-top: 0;\n  color: #009688;\n}\n\n.modal-close {\n  position: absolute;\n  top: 8px;\n  right: 10px;\n  background: none;\n  border: none;\n  font-size: 20px;\n  cursor: pointer;\n  color: #667;\n  line-height: 1;\n  padding: 4px;\n  width: auto;\n}\n\n.modal-close:hover { color: #000; }\n\n.modal-actions {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n}\n\n.modal-actions .btn { flex: 1; }\n\n@keyframes modalIn {\n  from { transform: translateY(12px); opacity: 0; }\n  to   { transform: translateY(0);    opacity: 1; }\n}\n\n/* ===== PIN INPUT ===== */\n\n.pin-wrapper {\n  position: relative;\n  margin: 10px 0;\n}\n\n.pin-wrapper input {\n  padding-right: 44px;\n}\n\n.pin-toggle {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: #777;\n  cursor: pointer;\n  font-size: 1.1em;\n  padding: 0;\n  width: auto;\n}\n\n.pin-toggle:hover { color: #009688; }\n\n/* ===== PROGRESS ===== */\n\n.progress {\n  height: 10px;\n  background: #e0e0e0;\n  border-radius: 6px;\n  overflow: hidden;\n  margin: 10px 0;\n}\n\n.progress-bar {\n  height: 100%;\n  width: 0%;\n  background: #009688;\n  transition: width .2s;\n}\n\n/* ===== TOOLTIP ===== */\n\n.tooltip {\n  position: fixed;\n  bottom: 70px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: rgba(0,0,0,.85);\n  color: #fff;\n  padding: 8px 12px;\n  border-radius: 8px;\n  font-size: .85em;\n  max-width: 90%;\n  text-align: center;\n  z-index: 1000;\n  pointer-events: none;\n}\n\n/* ===== TOAST ===== */\n\n.toast {\n  position: fixed;\n  bottom: 20px;\n  left: 50%;\n  transform: translateX(-50%) translateY(20px);\n  background: #009688;\n  color: #fff;\n  padding: 12px 18px;\n  border-radius: 10px;\n  font-size: .95em;\n  opacity: 0;\n  pointer-events: none;\n  transition: all .4s ease;\n  z-index: 9999;\n}\n\n.toast.show {\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n\n.toast.error { background: #e53935; }\n\n/* ===== UTILITIES ===== */\n\n.hidden { display: none !important; }\n\n/* ===== RESPONSIVE ===== */\n\n@media (max-width: 600px) {\n  header { font-size: 1em; padding: 10px 14px; }\n  .container,\n  .container-narrow { padding: 8px; }\n}\n\n.container-narrow {\n  max-width: 600px;\n}\n\n.field label {\n  font-size: 1em;\n}\n\n.setting-row select {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 8px;\n  border-radius: 6px;\n  border: 1px solid #ccc;\n  font-size: 1em;\n  background: #fff;\n}\n\n.status {\n  margin-top: 12px;\n  color: #009688;\n  font-size: .9em;\n}\n\n.ctl-list-title {\n  font-weight: 600;\n  margin-bottom: 4px;\n}\n\n.ctl-note {\n  font-size: .85em;\n  color: #555;\n  margin-bottom: 8px;\n}\n\n.ctl-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 0;\n  border-top: 1px solid #eee;\n}\n\n.ctl-info {\n  flex: 1;\n  min-width: 0;\n}\n\n.ctl-meta {\n  font-size: .85em;\n  color: #555;\n}\n\n.ctl-meta.stale {\n  color: #b26a00;\n}\n\n.btn-forget {\n  background: #e53935 !important;\n  margin-top: 0 !important;\n  padding: 8px 12px !important;\n  font-size: .9em !important;\n}\n\nbutton {\n  margin-top: 20px;\n  background: #009688;\n  color: #fff;\n  border: none;\n  padding: 12px 18px;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 1em;\n}\n\n/* Читання значень ззовні (з 1.2.10) */\n.ra-ctl { font-weight: 600; margin: 12px 0 4px; }\n.ra-row { display: flex; align-items: center; gap: 8px; padding: 5px 0; border-bottom: 1px solid #f0f0f0; font-size: .95em; }\n.ra-row input { width: auto; margin: 0; }\n.ra-row .ra-val { margin-left: auto; color: #777; white-space: nowrap; }\n.ra-key { background: #fff8e1; border: 1px solid #f2c230; border-radius: 8px; padding: 10px; margin-top: 10px; font-size: .9em; word-break: break-all; }\n.ra-key code { user-select: all; }\n.ra-btns { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }\n.ra-btns button { width: auto; flex: none; }\n</style>\n\n</head>\n\n<body>\n\n<header>\n  <button class=\"header-back\" onclick=\"goHome()\">\n    <i class=\"fas fa-arrow-left\"></i>\n  </button>\n  <i class=\"fas fa-gear\"></i>\n  Налаштування\n  <span data-i18n-slot></span>\n</header>\n<script>\n// «Назад» — на дешборд: сторінки хмари відкриваються повним переходом у фреймі Google, тож\n// history.back() там нікуди не веде. Усі сторінки на один рівень нижче дешборда\nfunction goHome() {\n  const u = <?!= JSON.stringify(APP_URL).split('/').join('\\\\/') ?>;\n  try { top.location.href = u; } catch (e) { location.href = u; }\n}\n</script>\n\n<div class=\"container container-narrow\">\n  <div class=\"card\">\n\n<div class=\"settings-container\">\n\n  <div class=\"setting-row\">\n    <label>Контролер</label>\n    <select id=\"ctlSelect\" onchange=\"onSettingsController()\"></select>\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Початок нічного режиму</label>\n    <input id=\"night_start\" type=\"number\" min=\"0\" max=\"23\">\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Початок денного режиму</label>\n    <input id=\"night_end\" type=\"number\" min=\"0\" max=\"23\">\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Широта</label>\n    <input id=\"lat\" type=\"number\" step=\"0.000001\">\n  </div>\n\n  <div class=\"setting-row\">\n    <label>Довгота</label>\n    <input id=\"lon\" type=\"number\" step=\"0.000001\">\n\n  </div>\n\n  <button onclick=\"saveSettings()\">\n    Зберегти\n  </button>\n\n</div>\n\n    <div class=\"status\" id=\"status\"></div>\n\n  </div>\n\n  <div class=\"card\">\n    <div class=\"ctl-list-title\">Контролери в хмарі</div>\n    <div class=\"ctl-note\">\n      Контролер, що більше не використовується (замінили, перенесли), можна забути — його застосунки зникнуть\n      з дешборда. Кнопка є лише біля тих, що не виходять на зв'язок понад 10 хв.\n    </div>\n    <div id=\"ctlList\"></div>\n    <div class=\"status\" id=\"forgetStatus\"></div>\n  </div>\n\n  <div class=\"card\">\n    <div class=\"ctl-list-title\">Читання значень ззовні</div>\n    <div class=\"ctl-note\">\n      Інший скрипт Google (наприклад, повідомлення громади з іншого акаунта) може раз на хвилину брати\n      позначені тут значення — лише читати, без керування. Потрібні адреса й ключ, які покаже кнопка «Створити ключ».\n    </div>\n    <div id=\"raState\" class=\"ctl-note\"></div>\n    <div id=\"raList\"></div>\n    <div class=\"ra-btns\">\n      <button onclick=\"raSave()\">Зберегти вибрані значення</button>\n      <button id=\"raKeyBtn\" onclick=\"raNewKey()\">Створити ключ</button>\n      <button id=\"raOffBtn\" onclick=\"raDisable()\" style=\"display:none\">Вимкнути доступ</button>\n    </div>\n    <div id=\"raKey\"></div>\n    <div class=\"status\" id=\"raStatus\"></div>\n  </div>\n\n</div>\n\n<script>\n\nlet CONTROLLER_ID =\n  <?!= JSON.stringify(controllerId) ?>;\n\nfunction saveSettings()\n{\n  const settings =\n  {\n    night_start:\n      Number(document.getElementById(\"night_start\").value),\n\n    night_end:\n      Number(document.getElementById(\"night_end\").value),\n\n    lat:\n      Number(document.getElementById(\"lat\").value),\n\n    lon:\n      Number(document.getElementById(\"lon\").value)\n  };\n\n  return new Promise((resolve, reject) => {\n\n    __gsr\n      .withSuccessHandler(result => {\n\n        document.getElementById('status').textContent =\n          'Збережено в чергу';\n\n        resolve(result);\n      })\n      .withFailureHandler(err => {\n\n        document.getElementById('status').textContent =\n          'Помилка';\n\n        reject(err);\n      })\n      .serverqueueSaveSettings(\n        CONTROLLER_ID,\n        settings\n      );\n\n  });\n}\n\nfunction forgetAgo(min)\n{\n  if (min < 60) return min + ' хв';\n  if (min < 48 * 60) return Math.round(min / 60) + ' год';\n  return Math.round(min / 1440) + ' дн';\n}\n\n// «Контролери в хмарі»: усі контролери зі станом; «Забути» — лише біля тих, що мовчать понад 10 хв\nconst FORGET_STALE_MIN = 10;\n\nfunction loadControllerList()\n{\n  __gsr\n    .withSuccessHandler(renderControllerList)\n    .serverGetControllers();\n}\n\nfunction renderControllerList(list)\n{\n  fillSettingsSelect(list || []);\n\n  const box = document.getElementById('ctlList');\n  box.innerHTML = '';\n\n  (list || []).forEach(c => {\n    const stale = c.ageMin != null && c.ageMin > FORGET_STALE_MIN;\n\n    const row = document.createElement('div');\n    row.className = 'ctl-row';\n\n    const info = document.createElement('div');\n    info.className = 'ctl-info';\n\n    const name = document.createElement('b');\n    name.setAttribute('data-i18n-skip', '');\n    name.textContent = c.name || c.id;\n\n    const meta = document.createElement('div');\n    meta.className = 'ctl-meta' + (stale ? ' stale' : '');\n    const parts = [];\n    if (c.fwVersion) parts.push('прошивка ' + String(c.fwVersion).split(' ')[0]);\n    if (c.ageMin != null) parts.push(stale ? 'немає зв\\'язку ' + forgetAgo(c.ageMin) : 'на зв\\'язку');\n    meta.textContent = parts.join(' · ');\n\n    info.append(name, meta);\n    row.appendChild(info);\n\n    if (stale) {\n      const btn = document.createElement('button');\n      btn.className = 'btn-forget';\n      btn.textContent = 'Забути';\n      btn.onclick = () => forgetController(c.id, c.name || c.id);\n      row.appendChild(btn);\n    }\n\n    box.appendChild(row);\n  });\n}\n\nloadControllerList();\n\n// Вибір контролера, чиї налаштування показуємо: лише ті, що на зв'язку (до решти зміни не дійдуть)\nlet settingsLoaded = false;\n\nfunction fillSettingsSelect(list)\n{\n  const live = list.filter(c => !(c.ageMin != null && c.ageMin > FORGET_STALE_MIN));\n  const sel = document.getElementById('ctlSelect');\n  sel.innerHTML = '';\n  live.forEach(c => {\n    const o = document.createElement('option');\n    o.value = c.id;\n    o.textContent = c.name || c.id;\n    o.setAttribute('data-i18n-skip', '');\n    sel.appendChild(o);\n  });\n  if (!live.some(c => c.id === CONTROLLER_ID))\n    CONTROLLER_ID = live.length ? live[0].id : CONTROLLER_ID;\n  sel.value = CONTROLLER_ID;\n  if (!settingsLoaded) {               // перший показ; після «Забути» поля не перечитуємо\n    settingsLoaded = true;\n    loadSettings();\n  }\n}\n\nfunction onSettingsController()\n{\n  CONTROLLER_ID = document.getElementById('ctlSelect').value;\n  document.getElementById('status').textContent = '';\n  loadSettings();\n}\n\nfunction forgetController(id, name)\n{\n  if (!confirm('Забути контролер «' + name + '» у хмарі?'))\n    return;\n\n  __gsr\n    .withSuccessHandler(n => {\n      document.getElementById('forgetStatus').textContent =\n        n ? 'Контролер забуто' : 'Контролера вже немає в хмарі';\n      loadControllerList();\n    })\n    .withFailureHandler(() => {\n      document.getElementById('forgetStatus').textContent = 'Помилка';\n    })\n    .serverForgetController(id);\n}\n\nasync function loadSettings()\n{\n  try\n  {\n    const cfg =\n      await new Promise((resolve, reject) =>\n      {\n        __gsr\n          .withSuccessHandler(resolve)\n          .withFailureHandler(reject)\n          .serverGetSettingsData(CONTROLLER_ID);\n      });\n\n    document.getElementById(\"night_start\").value =\n      cfg.night_start;\n\n    document.getElementById(\"night_end\").value =\n      cfg.night_end;\n\n    document.getElementById(\"lat\").value =\n      cfg.lat;\n\n    document.getElementById(\"lon\").value =\n      cfg.lon;\n  }\n  catch(err)\n  {\n    console.error(err);\n  }\n}\n\n\n// ===== Читання значень ззовні (з 1.2.10): свій ключ і список дозволених значень =====\nconst raEsc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\"/g, '&quot;');\nlet raData = null;\n\nfunction raCall(fn, arg) {\n  return new Promise((resolve, reject) => {\n    const r = __gsr.withSuccessHandler(resolve).withFailureHandler(reject);\n    arg === undefined ? r[fn]() : r[fn](arg);\n  });\n}\n\nfunction raWhen(iso) {\n  if (!iso) return 'ще не було';\n  const d = new Date(iso);\n  return d.toLocaleDateString('uk-UA') + ' ' + d.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });\n}\n\nasync function raLoad() {\n  try {\n    raData = await raCall('serverReadAccessGet');\n  } catch (e) {\n    document.getElementById('raStatus').textContent = 'Помилка: ' + (e.message || e);\n    return;\n  }\n  const allow = new Set(raData.allow);\n  document.getElementById('raState').textContent = raData.enabled\n    ? 'Доступ увімкнено: ключ від ' + raWhen(raData.created) + ', останній запит — ' + raWhen(raData.lastUsed) + '.'\n    : 'Доступ вимкнено: ключа немає.';\n  document.getElementById('raKeyBtn').textContent = raData.enabled ? 'Новий ключ' : 'Створити ключ';\n  document.getElementById('raOffBtn').style.display = raData.enabled ? '' : 'none';\n  document.getElementById('raList').innerHTML = raData.controllers.map(c =>\n    '<div class=\"ra-ctl\" data-i18n-skip>' + raEsc(c.name) + '</div>' +\n    (c.values.length ? c.values.map(v => {\n      const id = c.id + '/' + v.key;\n      return '<label class=\"ra-row\"><input type=\"checkbox\" data-ra=\"' + raEsc(id) + '\"' + (allow.has(id) ? ' checked' : '') + '>' +\n        '<span data-i18n-skip>' + raEsc(v.label || v.key) + '</span>' +\n        '<span class=\"ra-val\" data-i18n-skip>' + (v.valid ? raEsc(v.value) : '—') + '</span></label>';\n    }).join('') : '<div class=\"ctl-note\">Значень немає.</div>')\n  ).join('');\n}\n\nasync function raSave() {\n  const allow = [...document.querySelectorAll('[data-ra]:checked')].map(i => i.dataset.ra);\n  try {\n    const n = await raCall('serverReadAccessSaveAllow', allow);\n    document.getElementById('raStatus').textContent = 'Збережено: значень — ' + n;\n  } catch (e) {\n    document.getElementById('raStatus').textContent = 'Помилка: ' + (e.message || e);\n  }\n}\n\nasync function raNewKey() {\n  if (raData && raData.enabled && !confirm('Створити новий ключ? Старий перестане діяти — його треба буде замінити в іншому скрипті.'))\n    return;\n  try {\n    const r = await raCall('serverReadAccessNewKey');\n    document.getElementById('raKey').innerHTML =\n      '<div class=\"ra-key\">Адреса: <code data-i18n-skip>' + raEsc(r.url || 'адресу розгортання не задано') + '</code><br>' +\n      'Ключ: <code data-i18n-skip>' + raEsc(r.key) + '</code><br>' +\n      'Скопіюйте обидва в інший скрипт зараз: ключ показується один раз.</div>';\n    raLoad();\n  } catch (e) {\n    document.getElementById('raStatus').textContent = 'Помилка: ' + (e.message || e);\n  }\n}\n\nasync function raDisable() {\n  if (!confirm('Вимкнути доступ? Інший скрипт перестане отримувати значення.')) return;\n  try {\n    await raCall('serverReadAccessDisable');\n    document.getElementById('raKey').innerHTML = '';\n    raLoad();\n  } catch (e) {\n    document.getElementById('raStatus').textContent = 'Помилка: ' + (e.message || e);\n  }\n}\n\nraLoad();\n</script>\n\n</body>\n</html>"};
const __HEAD = "<script>\nwindow.__gsr = window.__gsr || (function () {\n  function mk(s, f, u) {\n    return new Proxy({}, { get: function (_, p) {\n      if (p === \"withSuccessHandler\") return function (h) { return mk(h, f, u); };\n      if (p === \"withFailureHandler\") return function (h) { return mk(s, h, u); };\n      if (p === \"withUserObject\")     return function (o) { return mk(s, f, o); };\n      return function () {\n        var r = google.script.run;\n        if (s) r = r.withSuccessHandler(s);\n        if (f) r = r.withFailureHandler(f);\n        if (u !== undefined) r = r.withUserObject(u);\n        r.api(String(p), Array.prototype.slice.call(arguments));\n      };\n    } });\n  }\n  return mk();\n})();\n</script>\n<script>\n/* ============================================================\n   Мова сторінок хмари (UA / EN). Збирач пакета вставляє цей скрипт у кожну сторінку\n   одразу після проксі google.script.run. Логіка — як у WebPages/i18n.js контролера\n   (ключ перекладу — сам український текст, шаблони з {n}), відмінності:\n   - словник: сторінки власника беруть його викликом i18nInit (cloud/i18n.js),\n     чат — із window.__I18N_INLINE у самій сторінці (людям без прав api закрите);\n   - перемикання без перезавантаження: сторінка в iframe Apps Script, reload там ненадійний.\n     EN — переклад поверх, UA — повернення збережених оригіналів;\n   - багаторядковий текст (панель енергоменеджера) перекладається ще й по рядках;\n   - alert / confirm / prompt теж ідуть через переклад.\n   Без подвійних скісних рисок, емодзі й вкладених шаблонних рядків: HtmlService їх ламає.\n   ============================================================ */\n(function () {\n  var STORE = \"domovyk-cloud-lang\";\n  var LANGS = [\"uk\", \"en\"];\n  var lang = \"uk\";\n  var exact = {};\n  var patterns = [];\n  var dicts = {};\n  var origText = new Map();\n  var origAttr = new Map();\n  var observer = null;\n  var switches = [];\n  var origTitle = null;\n\n  var local = null;\n  try { local = localStorage.getItem(STORE); } catch (e) {}\n\n  if (local && local !== \"uk\") document.documentElement.classList.add(\"i18n-wait\");\n  var st = document.createElement(\"style\");\n  st.textContent = \"html.i18n-wait body{visibility:hidden}\" +\n    /* кнопки під палець: не менше 44 пікселів (рекомендація для сенсорних екранів) */\n    \".i18n-switch{display:inline-flex;gap:4px;font-size:16px;font-weight:600;position:fixed;top:6px;right:8px;z-index:9999;\" +\n    \"color:#fff;background:rgba(0,0,0,.6);padding:4px;border-radius:12px;box-shadow:0 2px 6px rgba(0,0,0,.25)}\" +\n    \".i18n-switch button{background:transparent;border:1px solid rgba(255,255,255,.45);color:inherit;\" +\n    \"min-width:48px;min-height:44px;padding:0 12px;border-radius:9px;cursor:pointer;font:inherit;line-height:1;margin:0;width:auto;\" +\n    \"touch-action:manipulation}\" +\n    \".i18n-switch button[aria-pressed=true]{background:#fff;color:#1f5f4a;border-color:#fff}\" +\n    \".i18n-switch.inline{position:static;box-shadow:none;flex:none}\" +\n    \"[data-i18n-slot]{margin-left:auto;flex:none;display:inline-flex}\";\n  document.head.appendChild(st);\n\n  function esc(s) { return s.replace(/[.*+?^$()|[\\]\\\\]/g, \"\\\\$&\"); }\n\n  function compile(dict) {\n    exact = {}; patterns = [];\n    Object.keys(dict || {}).forEach(function (k) {\n      if (k.charAt(0) === \"_\") return;\n      if (k.indexOf(\"{\") < 0) { exact[k] = dict[k]; return; }\n      var names = [];\n      var rx = \"^\" + k.split(/(\\{\\w+\\})/).map(function (part) {\n        var m = part.match(/^\\{(\\w+)\\}$/);\n        if (m) { names.push(m[1]); return \"([\\\\s\\\\S]*?)\"; }\n        return esc(part);\n      }).join(\"\") + \"$\";\n      patterns.push([new RegExp(rx), dict[k], names]);\n    });\n  }\n\n  function trOne(core) {\n    var out = exact[core];\n    if (out !== undefined) return out;\n    for (var i = 0; i < patterns.length; i++) {\n      var p = patterns[i], r = core.match(p[0]);\n      if (!r) continue;\n      out = p[1];\n      p[2].forEach(function (name, j) { out = out.split(\"{\" + name + \"}\").join(tr(r[j + 1])); });\n      return out;\n    }\n    return undefined;\n  }\n\n  function tr(s) {\n    if (lang === \"uk\" || !s) return s;\n    var m = String(s).match(/^(\\s*)([\\s\\S]*?)(\\s*)$/);\n    var raw = m[2];\n    if (!raw || !/[А-ЯҐЄІЇа-яґєії]/.test(raw)) return s;\n    var out = trOne(raw.replace(/\\s+/g, \" \"));\n    if (out === undefined && raw.indexOf(\"\\n\") >= 0) {\n      /* багаторядковий текст: кожен рядок окремо */\n      var changed = false;\n      var lines = raw.split(\"\\n\").map(function (line) {\n        var t = tr(line);\n        if (t !== line) changed = true;\n        return t;\n      });\n      if (changed) out = lines.join(\"\\n\");\n    }\n    return out === undefined ? s : m[1] + out + m[3];\n  }\n\n  var ATTRS = [\"placeholder\", \"title\", \"alt\", \"aria-label\"];\n\n  function skip(el) { return el && el.closest && el.closest(\"[data-i18n-skip],script,style,textarea,code,pre\"); }\n  /* атрибути (placeholder поля вводу) перекладаємо й у textarea — пропускаємо лише позначене */\n  function skipAttr(el) { return el && el.closest && el.closest(\"[data-i18n-skip],script,style\"); }\n\n  function setText(node) {\n    var cur = node.nodeValue;\n    var base = origText.has(node) ? origText.get(node) : null;\n    /* сторінка могла сама переписати текст — тоді оригінал новий */\n    if (base === null || (cur !== base && cur !== tr(base))) base = cur;\n    var v = tr(base);\n    if (v !== base) { origText.set(node, base); if (cur !== v) node.nodeValue = v; }\n  }\n\n  function setAttr(el, a) {\n    var cur = el.getAttribute(a);\n    var key = origAttr.get(el) || {};\n    var base = key[a] !== undefined && (cur === key[a] || cur === tr(key[a])) ? key[a] : cur;\n    var v = tr(base);\n    if (v !== base) { key[a] = base; origAttr.set(el, key); if (cur !== v) el.setAttribute(a, v); }\n  }\n\n  function apply(root) {\n    if (lang === \"uk\" || !root) return;\n    if (root.nodeType === 3) { if (!skip(root.parentElement)) setText(root); return; }\n    if (root.nodeType !== 1 || skipAttr(root)) return;\n    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);\n    var n, list = [];\n    while ((n = w.nextNode())) list.push(n);\n    list.forEach(function (t) { if (!skip(t.parentElement)) setText(t); });\n    var els = [root].concat(Array.prototype.slice.call(root.querySelectorAll(\"*\")));\n    els.forEach(function (el) {\n      if (skipAttr(el)) return;\n      ATTRS.forEach(function (a) { if (el.hasAttribute && el.hasAttribute(a)) setAttr(el, a); });\n    });\n  }\n\n  function restore() {\n    origText.forEach(function (base, node) { if (node.nodeValue !== base) node.nodeValue = base; });\n    origAttr.forEach(function (key, el) {\n      Object.keys(key).forEach(function (a) { el.setAttribute(a, key[a]); });\n    });\n    origText = new Map(); origAttr = new Map();\n  }\n\n  function observe() {\n    if (observer) observer.disconnect();\n    observer = null;\n    if (lang === \"uk\") return;\n    observer = new MutationObserver(function (muts) {\n      muts.forEach(function (m) {\n        if (m.type === \"characterData\" || m.type === \"attributes\") apply(m.target);\n        else m.addedNodes.forEach(apply);\n      });\n    });\n    observer.observe(document.body, { childList: true, subtree: true, characterData: true,\n                                      attributes: true, attributeFilter: ATTRS });\n  }\n\n  function paintSwitch() {\n    switches.forEach(function (b) { b.setAttribute(\"aria-pressed\", String(b.getAttribute(\"data-l\") === lang)); });\n  }\n\n  function addSwitch() {\n    var box = document.createElement(\"span\");\n    box.className = \"i18n-switch\";\n    box.setAttribute(\"data-i18n-skip\", \"\");\n    LANGS.forEach(function (l) {\n      var b = document.createElement(\"button\");\n      b.type = \"button\";\n      b.textContent = l === \"uk\" ? \"UA\" : \"EN\";\n      b.setAttribute(\"data-l\", l);\n      b.onclick = function () { setLang(l); };\n      switches.push(b);\n      box.appendChild(b);\n    });\n    /* сторінка може відвести перемикачу місце (data-i18n-slot), щоб він не накривав її кнопки */\n    var slot = document.querySelector(\"[data-i18n-slot]\");\n    if (slot) { box.className += \" inline\"; slot.appendChild(box); }\n    else document.body.appendChild(box);\n    paintSwitch();\n  }\n\n  function use(l, dict) {\n    if (l !== \"uk\" && !dict) l = \"uk\";\n    if (observer) observer.disconnect();\n    if (lang !== \"uk\") restore();\n    lang = l;\n    document.documentElement.lang = l;\n    if (origTitle === null) origTitle = document.title;\n    if (l !== \"uk\") {\n      dicts[l] = dict;\n      compile(dict);\n      apply(document.body);\n    }\n    document.title = tr(origTitle);\n    observe();\n    paintSwitch();\n    document.documentElement.classList.remove(\"i18n-wait\");\n  }\n\n  function load(want, done) {\n    var inl = window.__I18N_INLINE;\n    if (inl) {\n      var l = LANGS.indexOf(want) >= 0 ? want : (inl.lang || \"uk\");\n      done(l, l === \"uk\" ? null : (inl.dicts || {})[l]);\n      return;\n    }\n    if (want && dicts[want]) { done(want, dicts[want]); return; }\n    try {\n      __gsr.withSuccessHandler(function (r) { done(r && r.lang || \"uk\", r && r.dict); })\n           .withFailureHandler(function () { done(\"uk\", null); })\n           .i18nInit(want || null);\n    } catch (e) { done(\"uk\", null); }\n  }\n\n  function setLang(l) {\n    try { localStorage.setItem(STORE, l); } catch (e) {}\n    if (l === \"uk\") { use(\"uk\", null); return; }\n    load(l, use);\n  }\n\n  /* діалоги браузера — теж перекладом */\n  [\"alert\", \"confirm\"].forEach(function (name) {\n    var orig = window[name];\n    window[name] = function (msg) { return orig.call(window, tr(msg)); };\n  });\n  var origPrompt = window.prompt;\n  window.prompt = function (msg, def) { return origPrompt.call(window, tr(msg), def); };\n\n  function start() {\n    addSwitch();\n    load(local, use);\n  }\n  if (document.readyState === \"loading\") document.addEventListener(\"DOMContentLoaded\", start); else start();\n\n  /* запасний вихід: що б не сталося — сторінку показати */\n  setTimeout(function () { document.documentElement.classList.remove(\"i18n-wait\"); }, 4000);\n\n  window.I18N = { t: tr, apply: apply, setLang: setLang, get lang() { return lang; },\n    /* для налагодження: українські рядки на сторінці, які не переклалися */\n    missing: function () {\n      var out = {};\n      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;\n      while ((n = w.nextNode())) {\n        if (skip(n.parentElement)) continue;\n        var t = n.nodeValue.trim();\n        if (t && /[А-ЯҐЄІЇа-яґєії]/.test(t)) out[t.replace(/\\s+/g, \" \")] = 1;\n      }\n      Array.prototype.forEach.call(document.querySelectorAll(\"[placeholder],[title]\"), function (el) {\n        ATTRS.forEach(function (a) { var v = el.getAttribute(a); if (v && /[А-ЯҐЄІЇа-яґєії]/.test(v)) out[v] = 1; });\n      });\n      return Object.keys(out);\n    }\n  };\n})();\n</script>\n";
function bundleTemplate_(name) {
  if (!(name in __HTML)) throw new Error('Немає сторінки ' + name);
  return HtmlService.createTemplate(__HTML[name].replace("<!--DOMOVYK_HEAD-->", () => __HEAD));
}
const I18N_DICTS_ = {"en": {". Перемкніть групу ще раз.": ". Toggle the group again.", "0,045 — кімнати, що остигають повільно; 0,08 — кутові, з великими вікнами; кухня 0,05": "0.045 for rooms that cool down slowly; 0.08 for corner rooms with large windows; kitchen 0.05", "ID нотифікації": "Notification ID", "{x0}°: день {x1}, ніч {x2}": "{x0}°: day {x1}, night {x2}", "». Спробуйте ще раз.": "». Please try again.", "Іконка": "Icon", "А": "A", "Задана температура вдень, °C (вулиця +10° і тепліше)": "Day temperature, °C (outside +10° and warmer)", "Без назви": "Untitled", "Без одиниць": "No units", "В": "V", "Введіть назву": "Enter a name", "Видалити": "Delete", "Вт": "W", "Відображення": "Display", "Група {x0}{x1}": "Group {x0}{x1}", "Гістерезис ±, °C": "Hysteresis ±, °C", "Датчик вуличної температури": "Outdoor temperature sensor", "Додати застосунок": "Add app", "Дозволити вночі": "Allow at night", "Застосунки": "Apps", "Зберегти": "Save", "Звук нормалізації": "Back-to-normal sound", "Звук тривоги": "Alert sound", "Максимальна задана температура, °C": "Maximum temperature, °C", "Межі = задана температура ∓ гістерезис": "Limits = set temperature ∓ hysteresis", "Задана температура вночі, °C (вулиця +10° і тепліше)": "Night temperature, °C (outside +10° and warmer)", "НОВИЙ": "NEW", "Надбавка на 1° морозу, °C": "Increase per 1° of frost, °C", "Назва": "Name", "Не вдалося видалити застосунок. Спробуйте ще раз.": "Could not delete the app. Please try again.", "Не вдалося зберегти «": "Could not save «", "Не вдалося зберегти стан групи для:": "Could not save the group state for:", "Немає доступних сенсорів": "No sensors available", "Нотифікації": "Notifications", "Одиниці виміру": "Units", "Пам'ять…": "Memory…", "Погодна компенсація": "Weather compensation", "Погодна компенсація: оберіть датчик вуличної температури.": "Weather compensation: choose an outdoor temperature sensor.", "Програти на контролері": "Play on the controller", "Розраховувати межі за вуличною температурою": "Calculate limits from the outdoor temperature", "Скасувати": "Cancel", "Текст алерта": "Alert text", "Текст нормалізації": "Back-to-normal text", "Тип": "Type", "Тип view": "View type", "Тип застосунку": "App type", "Увімкнено — ручні межі вище не діють (зберігаються як запасні: на них термостат переходить, якщо з вуличного датчика годину немає даних).": "On: the manual limits above are not used (they are kept as a fallback: the thermostat switches to them if the outdoor sensor sends nothing for an hour).", "Задана температура при вулиці": "Set temperature by outdoor temperature", "кВт": "kW", "— Відсутній —": "— None —", "— без звуку —": "— no sound —", "— оберіть датчик —": "— choose a sensor —", "⚠ стан неузгоджений — перемкніть групу": "⚠ state is inconsistent: toggle the group", "➕ Перетягни застосунок сюди для створення нової групи": "➕ Drag an app here to create a new group", "📦 Застосунки без групи": "📦 Apps without a group", "Графік": "Chart", "Дата:": "Date:", "Параметр": "Parameter", "(список неповний)": "(list incomplete)", "{x0} КБ": "{x0} KB", "{x0} МБ": "{x0} MB", "{x0} байт": "{x0} bytes", "· завантаження...": "· loading...", "· знайдено: {x0}": "· found: {x0}", "Вибрати файл": "Choose file", "Видалити файл \"{x0}\"?": "Delete file \"{x0}\"?", "Відкрити": "Open", "Завантажити": "Upload", "Контролеру бракує оперативної пам’яті — спробуйте оновити ще раз": "The controller is short of memory: try refreshing again", "Нічого не знайдено": "Nothing found", "Оберіть файл для завантаження": "Choose a file to upload", "Оновити": "Refresh", "Повідомлення": "Message", "Помилка": "Error", "Помилка {x0}": "Error {x0}", "Пошук за назвою...": "Search by name...", "Підтвердження": "Confirmation", "Редагувати JSON": "Edit JSON", "Сесія завершилась — увійдіть знову з головної сторінки": "Session ended: sign in again from the home page", "Тека порожня": "The folder is empty", "Теку не знайдено": "Folder not found", "Файл \"{x0}\" не видалено: {x1}": "File \"{x0}\" was not deleted: {x1}", "Файлів: {x0}, тек: {x1} · {x2}": "Files: {x0}, folders: {x1} · {x2}", "контролер не відповів": "the controller did not respond", "PIN захищає налаштування, файли й оновлення контролера. Без нього будь-хто у вашій мережі міг би керувати домом. 4–10 цифр.": "The PIN protects the controller's settings, files and updates. Without it, anyone on your network could control the house. 4–10 digits.", "PIN не збігаються": "PINs do not match", "PIN — від 4 до 10 цифр": "PIN: 4 to 10 digits", "Введіть PIN": "Enter PIN", "Вимкнено": "Off", "Вкажіть місто або координати": "Enter a city or coordinates", "Вкл": "On", "Відкл": "Off", "Де стоїть контролер": "Where is the controller", "Денний режим": "Day mode", "Довгота": "Longitude", "Журнал": "Log", "Журнал подій": "Event log", "Зарядка електромобіля": "EV charging", "Зберегти PIN": "Save PIN", "Знайти": "Search", "Команда відправлена": "Command sent", "Контролер не відповідає, спробуйте ще раз": "The controller is not responding, please try again", "Мені холодно": "I'm cold", "Мені холодно (гріє весь будинок)": "I'm cold (heats the whole house)", "Місто": "City", "Місцевий час:": "Local time:", "Місцевий час: {t}": "Local time: {t}", "Налаштування": "Settings", "Не вдалося визначити часовий пояс": "Could not determine the time zone", "Не вдалося зберегти PIN, спробуйте ще раз": "Could not save the PIN, please try again", "Не вдалося зберегти, спробуйте ще раз": "Could not save, please try again", "Невірний PIN": "Wrong PIN", "Новий PIN": "New PIN", "Нічний режим": "Night mode", "Нічого не знайдено — введіть координати вручну": "Nothing found: enter the coordinates manually", "Оновлення": "Updates", "Оновлення прошивки контролера й вузлів": "Controller and node firmware updates", "Перезапуск": "Restart", "Перезапустити контролер": "Restart the controller", "Планувальник: події за часом": "Scheduler: timed events", "Погода": "Weather", "Потенційна сонячна генерація": "Potential solar generation", "Поточний стан": "Current state", "Поточний стан на {x0}": "Current state at {x0}", "Початковий заряд %": "Starting charge %", "Пошук недоступний (немає інтернету?) — введіть координати вручну": "Search is unavailable (no internet?): enter the coordinates manually", "Пристрої": "Devices", "Пристрої: додавання й стан зв'язку": "Devices: adding and link status", "Провітрювання 15 хв": "Airing 15 min", "Провітрювання скасовано": "Airing cancelled", "Провітрювання: термостат вимкнено на 15 хв": "Airing: thermostat off for 15 min", "Підігрів скасовано": "Warm-up cancelled", "Підігрів: кімната гріється на 1 °C (до 60 хв)": "Warm-up: the room heats by 1 °C (up to 60 min)", "Пізніше": "Later", "Розклад": "Schedule", "Скасувати провітрювання (ще {x0} хв)": "Cancel airing ({x0} min left)", "Скасувати підігрів (до {x0} °C, ще {x1} хв)": "Cancel warm-up (to {x0} °C, {x1} min left)", "Статус системи": "System status", "Домовик": "Domovyk", "Створіть PIN": "Create a PIN", "Увійти": "Sign in", "Файли": "Files", "Файли контролера": "Controller files", "Часовий пояс": "Time zone", "Часовий пояс потрібен для розкладів і нічного режиму, координати — для погоди й прогнозу сонця. Досить назви міста: координати округлюються приблизно до кілометра.": "The time zone is needed for schedules and night mode, the coordinates for weather and the solar forecast. A city name is enough: coordinates are rounded to about a kilometre.", "Широта": "Latitude", "Широта і довгота": "Latitude and longitude", "Шукаю…": "Searching…", "Ще раз": "Again", "■ Стоп": "■ Stop", "▶1.3кВт": "▶1.3kW", "▶7кВт": "▶7kW", "JSON валідний": "JSON is valid", "JSON скопійовано.": "JSON copied.", "Вставити приклад": "Insert example", "Вставте або завантажте JSON…": "Paste or load JSON…", "Відформатовано (pretty print).": "Formatted (pretty print).", "Дії": "Actions", "Завантажити JSON файл": "Load a JSON file", "Мінімізовано.": "Minified.", "Не вдалося завантажити файл": "Could not load the file", "Не вдалося прочитати файл.": "Could not read the file.", "Не вдалося скопіювати: {x0}": "Could not copy: {x0}", "Очистити": "Clear", "Перевірити": "Validate", "Поле очищено.": "Field cleared.", "Поле порожнє — вставте JSON.": "The field is empty: paste JSON.", "Помилка збереження": "Saving failed", "Помилка синтаксису": "Syntax error", "Помилки парсингу показуються з точним рядком і позицією.": "Parse errors are shown with the exact line and position.", "Приклад вставлено.": "Example inserted.", "Редагуйте JSON напряму. Валідація виконується автоматично при вставці.": "Edit the JSON directly. It is validated automatically when pasted.", "Результат перевірки": "Validation result", "Результат скопійовано.": "Result copied.", "Рядок {x0}, колонка {x1} (позиція {x2})": "Line {x0}, column {x1} (position {x2})", "Скачати": "Download", "Скопіювати JSON": "Copy JSON", "Скопіювати результат": "Copy result", "Файл відкрито.": "File opened.", "Файл завантажено — можна редагувати.": "File loaded: you can edit it.", "Файл збережено ✓": "File saved ✓", "Файл не вказано в URL": "No file given in the URL", "Файл перетягнуто.": "File dropped.", "елементів": "items", "ключів": "keys", "— швидка перевірка.": "— quick check.", "Видалити debug.csv ?": "Delete debug.csv?", "Журнал зараз недоступний, спробуйте пізніше": "The log is unavailable right now, try later", "Журнал системи": "System log", "Не вдалося завантажити старіші записи": "Could not load older entries", "Помилка вимкнення тегів": "Could not disable tags", "Помилка увімкнення тегів": "Could not enable tags", "Потрібен": "Required", "Потрібен вхід за PIN: відкрийте журнал з головної сторінки": "PIN sign-in required: open the log from the home page", "Старіші записи": "Older entries", "Усі теги вимкнені": "All tags disabled", "Усі теги увімкнені": "All tags enabled", "(заповнено": "", "(короткі провали TLS — це норма)": "", "), вільно": "", ", блок": "", ", найбільший блок": "", "Зараз: вільно": "", "КБ": "", "Мінімум від старту:": "", "Не вдалося отримати стан пам'яті": "Could not get the memory state", "Не додавайте нових пристроїв і застосунків, краще видаліть непотрібні.": "", "Пам'ять · Слоти:": "", "Рестартів через пам'ять за добу:": "", "Слоти — місця для параметрів датчиків у кеші значень:": "Slots are places for sensor parameters in the value cache:", "Типово за 30 хв: вільно": "", "з": "", "зарезервовано": "", "критично": "critical", "мало": "low", "норма": "normal", "стан — додавайте лише потрібне.": "", "⚪ Пам'ять: н/д": "⚪ Memory: n/a", "🔴 Пам'яті контролера критично мало: Telegram і хмара можуть не працювати.": "", "🔴 критично — найбільший блок типово нижче 25 КБ (Telegram і хмара не можуть працювати) або ≥2 рестарти через пам'ять за добу": "🔴 critical: the largest block is usually below 25 KB (Telegram and the cloud cannot work) or ≥2 memory restarts in 24 h", "🟡 Пам'яті контролера мало. Нові пристрої й застосунки можуть погіршити": "", "🟡 мало — за останні 30 хв найбільший суцільний блок або вільна пам'ять типово нижче 40 КБ, або був 1 рестарт через пам'ять за добу. Нові пристрої й застосунки можуть погіршити стан": "🟡 low: over the last 30 min the largest free block or free memory was usually below 40 KB, or there was 1 memory restart in 24 h. New devices and apps may make it worse", "🟢 норма — пам'яті достатньо": "🟢 normal: enough memory", "(сер. {x2}, мін. {x3})": "(avg {x2}, min {x3})", "RS485 адреса (опціонально)": "RS485 address (optional)", "{x1} дБм": "{x1} dBm", "Ім'я": "Name", "Інтервал опитування": "Polling interval", "Активний ({x0} мс)": "Active ({x0} ms)", "Додані пристрої": "Added devices", "Додати": "Add", "Завершено": "Finished", "Займе слотів: {x0}": "Will use slots: {x0}", "Кандидати": "Candidates", "Наприклад -70": "For example -70", "Наприклад 1": "For example 1", "Невідомо": "Unknown", "Немає вільних слотів: потрібно {x0}, вільно {x1}. Видаліть непотрібний пристрій": "No free slots: {x0} needed, {x1} free. Delete a device you no longer need", "Пакети без цього токена відхиляються": "Packets without this token are rejected", "Параметри пакета": "Packet parameters", "Помилка додавання:": "Could not add:", "Помилка збереження:": "Could not save:", "Скільки хвилин мітку не чути, перш ніж вважати її відсутньою. 0 — одразу (~30–45 с)": "How many minutes a tag may stay silent before it counts as absent. 0: right away (~30–45 s)", "Старт провіжена": "Start provisioning", "Стоп": "Stop", "Тип пристрою": "Device type", "Токен пристрою (X-Token)": "Device token (X-Token)", "Фільтр рівня сигналу (RSSI)": "Signal strength filter (RSSI)", "Час відсутності, хв": "Absence time, min", "Через ноду (viaId)": "Via node (viaId)", "Чим вище RSSI (ближче до 0), тим сильніший сигнал": "The higher the RSSI (closer to 0), the stronger the signal", "без відповіді {x0} з {x1} опитувань": "no reply to {x0} of {x1} polls", "год тому": "h ago", "рівень — у ретранслятора (вузол {x0})": "level measured at the repeater (node {x0})", "с тому": "s ago", "хв тому": "min ago", "чути": "heard", "⚠️ Токен не задано — вразливо: будь-хто в локальній мережі може надсилати дані": "⚠️ No token set: anyone on the local network can send data", "📶 Зв'язок: ще немає даних після рестарту контролера": "📶 Link: no data yet since the controller restarted", "🔑 Ключ безпеки оновлено": "🔑 Security key updated", ". Позначте значення, які контролер має приймати, — решту пакета він пропускає, не витрачаючи пам'ять. Ім'я параметра стає частиною ключа: застосунки прив'язані до нього, тож у збережених параметрів ім'я не змінюється.": ". Tick the values the controller should accept; it skips the rest of the packet without spending memory. The parameter name becomes part of the key: apps are bound to it, so saved parameters keep their name.", "readonly title=\"Ім'я збереженого параметра не змінюється\"": "", "Ім'я (ключ)": "Name (key)", "Ім'я «{x0}» повторюється": "Name «{x0}» is used twice", "Ім'я «{x0}»: латиниця, цифри, _, до 23 символів": "Name «{x0}»: Latin letters, digits, _, up to 23 characters", "Інше": "Other", "Відсоток": "Percent", "Забагато параметрів: не більше {x0}": "Too many parameters: no more than {x0}", "Завантаження…": "Loading…", "Збережено": "Saved", "Значення помилки": "Error value", "Зразок оновлено": "Sample updated", "Зразок пакета: {x0} байт": "Packet sample: {x0} bytes", "Зразок ще не отримано — чекаємо на перший пакет від пристрою…": "No sample yet: waiting for the first packet from the device…", "Напруга": "Voltage", "Не вдалося": "Failed", "Новий пакет не надійшов": "No new packet arrived", "Обрано {x0} з {x1}": "Selected {x0} of {x1}", "Оновити зразок": "Refresh sample", "Параметри REST": "REST parameters", "Параметри:": "Parameters:", "Перемикач (0/1)": "Switch (0/1)", "Помилка завантаження": "Loading failed", "Помилка:": "Error:", "Потужність": "Power", "Пристрій не знайдено": "Device not found", "Пристрій шле JSON на": "The device sends JSON to", "Підпис": "Label", "Струм": "Current", "Таке значення не записується — параметр згодом стане offline": "This value is not stored: the parameter will go offline", "Температура": "Temperature", "Чекаємо на наступний пакет…": "Waiting for the next packet…", "напр. 400": "e.g. 400", "немає в зразку": "not in the sample", "⚠️ Токен не задано — вразливо: будь-хто в локальній мережі може надсилати дані. Задайте токен на картці пристрою.": "⚠️ No token set: anyone on the local network can send data. Set a token on the device card.", "{x0} хв": "{x0} min", "Активна": "Active", "Вибрані дні": "Selected days", "Видалення": "Delete", "Видалити подію?": "Delete the event?", "Виключити": "Turn off", "Вимкнена": "Off", "Включити": "Turn on", "Год": "H", "Дні тижня": "Days of the week", "Додати подію": "Add event", "Дія при завершенні": "Action at the end", "Дія при старті": "Action at the start", "Кожен день": "Every day", "Контрол": "Control", "Назва події": "Event name", "Наприклад: Полив городу": "For example: Vegetable garden watering", "Нд": "Sun", "Нова подія": "New event", "Періодичність": "Repeat", "Планувальник": "Scheduler", "Пн": "Mon", "Подія активна": "Event active", "Пт": "Fri", "Редагування": "Edit", "Режим завершення": "End mode", "Сб": "Sat", "Ср": "Wed", "Тривалість": "Duration", "Хв": "Min", "Час завершення": "End time", "Час початку": "Start time", "Чт": "Thu", "+ Додати": "+ Add", "IP адреса": "IP address", "Введіть пароль адміністратора": "Enter the administrator password", "Відкрити доступ": "Unlock", "Ключ контролера (з майстра «Налаштувати» в Google-таблиці)": "Controller key (from the Set up wizard in the Google Sheet)", "Контролери": "Controllers", "Контролери збережені": "Controllers saved", "Невірний пароль": "Wrong password", "Пароль WiFi": "Wi-Fi password", "Пароль адміністратора": "Administrator password", "Увімкнено": "On", "🔒 Налаштування безпеки": "🔒 Security settings", "ESP-NOW вузли": "ESP-NOW nodes", "MD5 / немає місця": "MD5 / no space", "PIN доступу": "Access PIN", "{x0} · v{x1} · flash {x2} КБ · вільно {x3} КБ": "{x0} · v{x1} · flash {x2} KB · {x3} KB free", "· через ретранслятор (лише UART)": "· via a repeater (UART only)", "Авторизація": "Sign-in", "Введіть PIN для оновлення контролера": "Enter the PIN to update the controller", "Вузол, що спить (датчик кота), отримає команду, коли прокинеться. Спершу «Опитати» — контролер дізнається варіант і вільне місце у flash.": "A sleeping node (the cat sensor) gets the command when it wakes up. Press «Poll» first: the controller learns the variant and the free flash space.", "Доступ дозволено": "Access granted", "Запит надіслано": "Request sent", "Збій передачі": "Transfer failed", "Контролер": "Controller", "Немає ESP-NOW вузлів.": "No ESP-NOW nodes.", "Оберіть файл прошивки": "Choose a firmware file", "Оновлення завершено. Перезавантаження...": "Update complete. Restarting...", "Оновлення прошивки": "Firmware update", "Опитати": "Poll", "Очікування скасовано": "Waiting cancelled", "Показати PIN": "Show PIN", "Помилка OTA": "OTA error", "Почати оновлення": "Start update", "Прошивку прийнято, чекаємо вузол": "Firmware accepted, waiting for the node", "Підтвердити": "Confirm", "Сесію завершено (вхід з іншої сторінки або перезапуск контролера). Введіть PIN.": "Session ended (signed in from another page or the controller restarted). Enter the PIN.", "Сесію завершено — введіть PIN": "Session ended: enter the PIN", "Скасувати очікування": "Cancel waiting", "Увійдіть, щоб побачити вузли.": "Sign in to see the nodes.", "завантажує прошивку…": "downloading firmware…", "збій завантаження": "download failed", "не підключився до Wi-Fi": "did not connect to Wi-Fi", "немає підтвердження": "no confirmation", "оновлено": "updated", "опитано: {x4}": "polled: {x4}", "очікує вузол (оновлення)": "waiting for the node (update)", "очікує вузол (опитування)": "waiting for the node (poll)", "помилка:": "error:", "ще не опитано": "not polled yet", "Ємність АКБ": "Battery capacity", "Інвертувати вихід (у тривозі — вимкнено)": "Invert output (off during an alert)", "Верхня межа": "Upper limit", "Вихід (необов'язково)": "Output (optional)", "Датчик подій": "Event sensor", "Денна верхня межа": "Day upper limit", "Денна нижня межа": "Day lower limit", "Детектор подій": "Event detector", "Залишок заряду": "Remaining charge", "Значення з пристрою": "Value from a device", "Клапан": "Valve", "Контроль значення": "Value monitor", "Контроль пристрою": "Device control", "Котел": "Boiler", "Максимальний опорний струм": "Maximum reference current", "Нижня межа": "Lower limit", "Номінальна потужність": "Rated power", "Нічна верхня межа": "Night upper limit", "Нічна нижня межа": "Night lower limit", "Параметри сонця": "Solar parameters", "Подія — прихід пакета від датчика (напр. кіт на підвіконні)": "An event is a packet arriving from the sensor (e.g. the cat on the windowsill)", "Реле зарядки": "Charging relay", "Термостат": "Thermostat", "Тривалість події, с": "Event duration, s", "Час (хв)": "Time (min)", "Час роботи пристрою": "Device run time", "⛽ Заряд завершено": "⛽ Charging complete", "⛽ Заряд розпочався": "⛽ Charging started", "🚰 Насос працює більше 30 хвилин": "🚰 The pump has been running for more than 30 minutes", "🪟 Провітрювання завершено: {name}. Можна закривати вікно.": "🪟 Airing finished: {name}. You can close the window.", "Ім'я в мережі (адреса ім'я.local)": "Network name (address name.local)", "Мова (uk / en)": "Language (uk / en)", "Початок денного режиму": "Day mode starts", "Початок нічного режиму": "Night mode starts", "Часовий пояс (POSIX TZ)": "Time zone (POSIX TZ)", "Змінити іконку": "Change icon", "Натисніть, щоб вибрати іконку": "Tap to choose an icon", "Іконки «{x0}» немає в бібліотеці — показано коло. Виберіть іншу.": "\"{x0}\" is not in the library, so a circle is shown. Pick another icon.", "Іконка застосунку": "App icon", "Закрити": "Close", "Мої": "Mine", "Пошук англійською: car, water, lamp…": "Search: car, water, lamp…", "Змінити набір": "Edit set", "Натисніть іконку, щоб перейменувати чи прибрати": "Tap an icon to rename or remove it", "Типовий набір": "Default set", "Шукати в усіх →": "Search all →", "Завантажую бібліотеку…": "Loading the library…", "Наведіть або затримайте палець — побачите назву": "Hover or press and hold to see the name", "Назва в наборі": "Name in the set", "Прибрати з моїх": "Remove from mine", "До моїх": "Add to mine", "Повернути": "Undo", "Прибрано з моїх.": "Removed from mine.", "Повернуто типовий набір.": "Default set restored.", "Не вдалося зберегти набір на контролері — спробуйте ще раз": "Could not save the set on the controller. Please try again.", "У наборі вже 300 іконок — приберіть зайві": "The set already has 300 icons. Remove some first.", "Вогонь, котел": "Fire, boiler", "Плита": "Stove", "Холод, кондиціонер": "Cold, air conditioner", "Вентилятор": "Fan", "Вітер, витяжка": "Wind, extractor", "Кран, полив": "Tap, watering", "Вода": "Water", "Душ, бойлер": "Shower, water heater", "Ванна": "Bath", "Унітаз": "Toilet", "Затоплення": "Flooding", "Світло": "Light", "День, сонце": "Day, sun", "Розетка": "Socket", "Електрика": "Electricity", "Сонячна панель": "Solar panel", "Акумулятор": "Car battery", "Батарея": "Battery", "Зарядна станція": "Charging station", "Живлення": "Power", "Лічильник": "Meter", "Телевізор": "TV", "Мережа": "Network", "Кухонний прилад": "Kitchen appliance", "Чайник, кава": "Kettle, coffee", "Пральна машина": "Washing machine", "Посудомийка": "Dishwasher", "Автомобіль": "Car", "Мотоцикл": "Motorcycle", "Велосипед": "Bicycle", "Розсада": "Seedlings", "Рослини": "Plants", "Город": "Vegetable garden", "Сад": "Garden", "Дім": "House", "Двері": "Door", "Гараж, склад": "Garage, storage", "Кіт": "Cat", "Собака": "Dog", "Акваріум": "Aquarium", "Тварини": "Pets", "Замок": "Lock", "Охорона": "Security", "Дзвінок, тривога": "Bell, alarm", "Камера": "Camera", "Спостереження": "Watching", "Таймер": "Timer", "Мітка": "Tag", "Ліки": "Medicine", "Гучність сповіщень, %": "Notification volume, %", "Гучність уночі, %": "Night volume, %", "Пробний звук з цією гучністю": "Test sound at this volume", "Де озвучувати": "Where to play", "Програти там, де вибрано": "Play where selected", "Цей контролер": "This controller", "Клавдія (скаже текст тривоги й нормалізації)": "Klavdia (speaks the alert and back-to-normal text)", "контролер зараз недоступний": "controller is unreachable now", "немає файлу": "missing file", "Межі": "Limits", "Вулиця (згл.)": "Outside (smoothed)", "немає даних — ручні межі": "no data: manual limits", "Провітрювання": "Airing", "Підігрів": "Warm-up", "Відсутній": "None", "Відкр": "Open", "Закр": "Closed", "Значення": "Value", "Вихід": "Output", "увімкнено": "on", "вимкнено": "off", "Енергія": "Energy", "год": "h", "Реле 220В": "230 V relay", "подія": "event", "Ім'я збереженого параметра не змінюється": "A saved parameter keeps its name", "тривога": "alert", "Ім'я параметра: латиниця, цифри, _, до 23 символів": "Parameter name: Latin letters, digits, _, up to 23 characters", "Некоректний шлях у пакеті": "Invalid path in the packet", "Імена параметрів повторюються": "Parameter names repeat", "Забагато параметрів: на всі REST-пристрої не більше {n}": "Too many parameters: no more than {n} for all REST devices", "Запис пристрою завеликий: зменшіть кількість параметрів": "The device record is too large: select fewer parameters", "Немає вільних слотів: потрібно {need}, вільно {free}": "No free slots: {need} needed, {free} free", "Запит завеликий або мало пам'яті": "Request too large or not enough memory", "Інше оновлення вже триває": "Another update is already in progress", "Файл не прийнято": "File not accepted", "Вузол не знайдено": "Node not found", "Вузол за ретранслятором — лише UART": "The node is behind a repeater: UART only", "Вузол за ретранслятором": "The node is behind a repeater", "Спочатку опитайте вузол": "Poll the node first", "Прошивка {fw} не підходить вузлу {node}": "Firmware {fw} does not fit node {node}", "Прошивка не вміщується у flash вузла": "The firmware does not fit in the node's flash", "Помилка запису SD": "SD write error", "Токен — до 32 символів": "Token: up to 32 characters", "Файл не знайдено": "File not found", "Не вдалося видалити: errno {n} ({e})": "Could not delete: errno {n} ({e})", "Зараз: вільно {a}, найбільший блок {b}": "Now: {a} free, largest block {b}", "Типово за 30 хв: вільно {a}, блок {b}": "Typical over 30 min: {a} free, block {b}", "Мінімум від старту: {a} (короткі провали TLS — це норма)": "Minimum since start: {a} (short TLS dips are normal)", "Рестартів через пам'ять за добу: {n}": "Memory restarts in 24 h: {n}", "зарезервовано {a} з {b} (заповнено {c}), вільно {d}": "reserved {a} of {b} ({c} used), {d} free", "🔴 Пам'яті контролера критично мало: Telegram і хмара можуть не працювати. Не додавайте нових пристроїв і застосунків, краще видаліть непотрібні.": "🔴 The controller is critically low on memory: Telegram and the cloud may not work. Do not add new devices or apps; better delete the ones you do not need.", "🟡 Пам'яті контролера мало. Нові пристрої й застосунки можуть погіршити стан — додавайте лише потрібне.": "🟡 The controller is low on memory. New devices and apps may make it worse: add only what you need.", "{i} Пам'ять · Слоти: {a}/{b}": "{i} Memory · Slots: {a}/{b}", "Не вдалося зберегти «{name}». Спробуйте ще раз.": "Could not save «{name}». Please try again.", "Помилка: {e}": "Error: {e}", "Помилка додавання: {e}": "Could not add: {e}", "Помилка збереження: {e}": "Could not save: {e}", "помилка: {e}": "error: {e}", "Перевірити файли": "Check files", "Контролер звірить сторінки, звуки й шаблони на контролері з підписаним списком файлів поточної версії. Відсутні або пошкоджені файли завантажить з релізу. Ваші налаштування не змінюються. Перевірка триває кілька хвилин.": "The controller checks the pages, sounds and templates in the controller's storage against the signed file list of the current version and downloads missing or damaged files from the release. Your settings are not changed. The check takes a few minutes.", "Не вдалося запустити перевірку (HTTP {c})": "Could not start the check (HTTP {c})", "Завантаження списку файлів…": "Downloading the file list…", "Перевірено {i} з {n}, завантажено {k} — {f}": "Checked {i} of {n}, downloaded {k}: {f}", "Перевірено {i} з {n}, завантажено {k}": "Checked {i} of {n}, downloaded {k}", "Перевірено {i} з {n} — {f}": "Checked {i} of {n}: {f}", "Перевірено {i} з {n}": "Checked {i} of {n}", "Перевірку завершено: усі файли на місці": "Check complete: all files are in place", "Перевірку завершено: відновлено файлів — {n}": "Check complete: files restored: {n}", "Перевірку завершено: завантажено {a}, не вдалося {b}": "Check complete: downloaded {a}, failed {b}", "Помилка: {e} — контролер повторить сам за хвилину": "Error: {e}. The controller will retry in a minute", "(сер. {a}, мін. {b})": "(avg {a}, min {b})", "чути {t}": "heard {t}", "{n} с тому": "{n} s ago", "{n} хв тому": "{n} min ago", "{n} год тому": "{n} h ago", "без відповіді {m} з {p} опитувань": "no answer {m} of {p} polls", "Клавдія (голосовий помічник)": "Klavdia (voice assistant)", "Увійдіть, щоб побачити стан Клавдії.": "Log in to see Klavdia's state.", "Найпростіше — на сторінці самої Клавдії: вкладка «Система» → «Прошивка» → файл voicenode.bin (потрібен PIN Клавдії).": "The easiest way is on Klavdia's own page: the “System” tab → “Firmware” → the voicenode.bin file (Klavdia's PIN is needed).", "Оновити на сторінці Клавдії": "Update on Klavdia's page", "Або через контролер (на контролері ESP32-S3 образ Клавдії у флеш не вміщається — лише сторінкою Клавдії).": "Or through the controller (on an ESP32-S3 controller Klavdia's image does not fit in flash — use Klavdia's page).", "Завантажити прошивку": "Upload firmware", "Оновити Клавдію": "Update Klavdia", "Файл — voicenode.bin зі збірки voicenode. Клавдія раз на хвилину питає контролер, тож оновлення почнеться протягом хвилини після натискання. Якщо новий образ не запуститься, вона сама повернеться до старого.": "The file is voicenode.bin from the voicenode build. Klavdia asks the controller once a minute, so the update starts within a minute after you press the button. If the new image does not start, she goes back to the old one by herself.", "Знайти чат": "Find chat", "Спершу вставте токен бота.": "Paste the bot token first.", "Шукаю… Якщо ще не писали боту — напишіть йому /start і натисніть ще раз.": "Searching… If you have not written to the bot yet, send it /start and press again.", "Не вдалося запустити пошук.": "Could not start the search.", "Telegram не прийняв токен — перевірте його.": "Telegram rejected the token; check it.", "Контролер зайнятий — спробуйте за хвилину.": "The controller is busy; try again in a minute.", "Чатів не знайдено. Напишіть боту /start у Telegram і натисніть «Знайти чат» ще раз.": "No chats found. Send the bot /start in Telegram and press Find chat again.", "Знайдено — виберіть свій чат і натисніть «Зберегти»:": "Found: pick your chat and press Save:", "Пристрої: сідає батарея — {n}": "Devices: battery low — {n}", "Бездротовий вузол, лічильник RS-485 чи Bluetooth-датчик. Майстер проведе за три кроки й підкаже, якщо щось не вийде.": "A wireless node, an RS-485 meter or a Bluetooth sensor. The wizard takes you through three steps and helps if something goes wrong.", "Додати пристрій": "Add a device", "КРОК {n} З 3": "STEP {n} OF 3", "Що додаємо?": "What are you adding?", "Бездротовий вузол (ESP-NOW)": "Wireless node (ESP-NOW)", "Датчик кота та дверей, реле, термостат": "Cat and door sensor, relay, thermostat", "Лічильник RS-485 (Modbus)": "RS-485 meter (Modbus)", "KWS-303L та інші на шині RS-485": "KWS-303L and others on the RS-485 bus", "Bluetooth-датчик": "Bluetooth sensor", "Термометр LYWSD03, мітка присутності, BMS інвертора": "LYWSD03 thermometer, presence tag, inverter BMS", "Підготуйте вузол": "Get the node ready", "Підготуйте датчик": "Get the sensor ready", "Вставте батарейки в датчик або ввімкніть реле в розетку.": "Put the batteries in the sensor or plug the relay in.", "Вставте батарейку в датчик або ввімкніть інвертор.": "Put the battery in the sensor or switch the inverter on.", "Піднесіть його до контролера.": "Bring it close to the controller.", "Піднесіть датчик до контролера.": "Bring the sensor close to the controller.", "Знайдіть кнопку провізії: на датчику — Provision біля роз'єму (або магніт до геркона), на реле — кнопка або магніт до позначки на корпусі. Її треба буде затиснути й тримати.": "Find the provisioning button: on the sensor it is Provision next to the connector (or a magnet at the reed switch); on the relay, a button or a magnet held to the mark on the case. You will need to press and hold it.", "Шукати лише поруч із контролером": "Search only near the controller", "до 1 м": "within 1 m", "у кімнаті": "in the room", "будь-де": "anywhere", "{v} дБм": "{v} dBm", "Захист від чужих: пристрої зі слабшим сигналом контролер не бачить, тож сусідський випадково чи навмисно не додасться. Ширше — лише якщо пристрій не з'являється.": "Protection from strangers: the controller ignores devices with a weaker signal, so a neighbour's device cannot be added by accident or on purpose. Go wider only if the device does not show up.", "Назад": "Back", "Почати пошук": "Start searching", "Чекаю на датчик": "Waiting for the sensor", "Затисніть кнопку провізії на вузлі": "Press and hold the provisioning button on the node", "Контролер слухає пристрої «{zone}». {tip}": "The controller listens for devices \"{zone}\". {tip}", "Датчик з'явиться тут, щойно надішле сигнал.": "The sensor appears here as soon as it sends a signal.", "Затисніть і тримайте кнопку провізії (або магніт біля геркона). Датчик після цього розбудіть, не відпускаючи кнопки: Wake або перезапуск живлення. За 2 с вузол почне надсилати запит — тримайте, доки він не з'явиться тут, а після «Додати» — ще 2–3 с.": "Press and hold the provisioning button (or hold a magnet at the reed switch). Then wake a sensor without letting go: Wake or a power restart. After 2 s the node starts sending its request — keep holding until it appears here, and 2–3 s more after Add.", "Зупинити пошук": "Stop searching", "Знайдено новий пристрій": "New device found", "Сигнал: {v} дБм": "Signal: {v} dBm", "Наприклад, Вхідні двері": "For example, Front door", "Батареї": "Batteries", "{chem} — заміна від {v} В": "{chem}: replace below {v} V", "Не додавати": "Don't add", "Пристрій додано{name}": "Device added{name}", "Він з'явився в списку нижче. Далі — застосунок, який на нього реагуватиме: «Детектор подій» для датчика, «Термостат» чи «Керування пристроєм» для реле, «Енергоменеджер» для лічильника.": "It is now in the list below. Next, an app that reacts to it: Event detector for a sensor, Thermostat or Device control for a relay, Energy manager for a meter.", "Ще один": "Another one", "Створити застосунок": "Create an app", "Пристрій не з'явився за 3 хвилини": "The device did not show up within 3 minutes", "Перевірте по черзі:": "Check one by one:", "Живлення.": "Power.", "Свіжі батарейки, правильною стороною; реле — у розетці.": "Fresh batteries, the right way round; the relay plugged in.", "Відстань.": "Distance.", "Піднесіть пристрій ближче або виберіть ширшу зону пошуку («у кімнаті», «будь-де»).": "Bring the device closer or pick a wider search zone (\"in the room\", \"anywhere\").", "Вже доданий деінде.": "Already added elsewhere.", "Вузол з ключем іншого контролера мовчить — перепрошийте його з сайту, на питання про стирання — «Так».": "A node holding another controller's key stays silent: reflash it from the site and answer \"Yes\" to erasing.", "Не та прошивка.": "Wrong firmware.", "Для датчика — «Датчик кота та дверей», для реле — «Реле».": "For the sensor, \"Cat and door sensor\"; for the relay, \"Relay\".", "Кнопка.": "The button.", "Затисніть і тримайте, датчик розбудіть, не відпускаючи (Wake або перезапуск живлення) — під час відліку, не перед ним.": "Press and hold it, and wake a sensor without letting go (Wake or a power restart) — during the countdown, not before it.", "Змінити зону": "Change the zone", "Лічильник на шині RS-485": "Meter on the RS-485 bus", "Підключіть A і B до роз'єму RS-485 контролера. Адреса лічильника — у його меню (у KWS типово 1).": "Connect A and B to the controller's RS-485 socket. The meter address is in its menu (KWS default: 1).", "Знаю адресу": "I know the address", "Шукати 1–247": "Search 1–247", "Адреса Modbus": "Modbus address", "Швидко: контролер питає лише цю адресу.": "Fast: the controller asks only this address.", "Контролер по черзі питає адреси 1–247 — менше хвилини. Знайдені лічильники з'являться нижче.": "The controller asks addresses 1–247 one by one, in under a minute. Meters it finds appear below.", "Шукати": "Search", "Шукаю лічильники…": "Searching for meters…", "Пошук завершено": "Search finished", "Перевірено адрес:": "Addresses checked:", "з 247 · знайдено:": "of 247 · found:", "· адреса {a}": "· address {a}", "Лічильників не знайдено. Перевірте живлення лічильника, дроти A/B і адресу в його меню.": "No meters found. Check the meter's power, the A/B wires and the address in its menu.", "Зупинити": "Stop", "Готово": "Done", "Контролер не відповів — спробуйте ще раз": "The controller did not answer; try again", "Розширений пошук": "Advanced search", "Лужні AAA × 3": "Alkaline AAA × 3", "Літієві AAA × 3": "Lithium AAA × 3", "Акумулятори NiMH × 3": "NiMH rechargeables × 3", "Без батареї — не стежити": "No battery: don't monitor", "Свій поріг": "Custom threshold", "{chem} — {v} В": "{chem}: {v} V", "{v} В · {p} %{low}": "{v} V · {p} %{low}", "· замінити": "· replace", "Напруга — після першого пакета від датчика": "Voltage appears after the sensor's first packet", "Батареї й поріг заміни": "Batteries and replacement threshold", "Поріг, В": "Threshold, V", "Контролер зайнятий обміном із хмарою — чекаю…": "The controller is busy talking to the cloud — waiting…", "Помилка дозволу OTA": "OTA permission error", "Контролер не відповідає": "The controller is not responding", "LOW_MEMORY: перезапустіть контролер і повторіть оновлення": "LOW_MEMORY: restart the controller and repeat the update", "Видалити застосунок «{name}»? Відновити його не вийде.": "Delete the app “{name}”? It cannot be restored.", "Інших типів знайдено: {n} — показуються в «Розширеному пошуку»": "Other types found: {n} — shown under Advanced search", "Ключ оновлено": "Key updated", "«{name}» уже доданий до контролера — йому видано новий ключ шифрування. Потримайте кнопку провізії ще 2–3 с і відпустіть. Перевірка: спрацюйте датчиком — подія має з'явитися.": "“{name}” is already added to the controller — it has been given a new encryption key. Hold the provisioning button 2–3 s more and let go. Check: trigger the sensor — the event should appear.", "сигнал {n} дБм": "signal {n} dBm", "Датчик на батареях бере команду лише тоді, коли прокидається: спрацюйте ним (або натисніть Wake).": "A battery sensor takes a command only when it wakes up: trigger it (or press Wake).", "Слабкий сигнал ({n} дБм): пакети вузла до контролера доходять, а команди контролера — оновлення, опитування, підтвердження подій — губляться. На час оновлення піднесіть вузол ближче до контролера; постійно — поставте ближче або через ретранслятор.": "Weak signal ({n} dBm): the node's packets reach the controller, but the controller's commands — update, query, event acknowledgements — get lost. For the update bring the node closer to the controller; for good, place it closer or use a relay.", "Чекає довго — найчастіше слабкий сигнал: піднесіть вузол ближче до контролера й розбудіть ще раз.": "Waiting long — most often a weak signal: bring the node closer to the controller and wake it again.", "Видалити застосунок?": "Delete the app?", "Видалити пристрій?": "Delete the device?", "Підтвердіть": "Confirm", "Видалити пристрій «{name}»? Застосунки, що на нього посилаються, перестануть працювати. Повернути можна лише новою провізією.": "Delete the device “{name}”? Apps that use it will stop working. It can only be brought back by provisioning it again.", "Умова тривоги": "Alarm condition", "Тривога, коли виконуються": "Alarm when these are met", "усі умови": "all conditions", "І — одночасно": "AND — at the same time", "будь-яка": "any of them", "АБО — хоча б одна": "OR — at least one", "+ Додати умову": "+ Add condition", "до 4 умов": "up to 4 conditions", "не більше 4 умов": "no more than 4 conditions", "І": "AND", "АБО": "OR", "і": "and", "або": "or", "виконується": "met", "не виконується": "not met", "зараз немає даних": "no data now", "зараз {x}": "now {x}", "стан виходу: 1 — увімкнено, 0 — вимкнено": "output state: 1 — on, 0 — off", "— немає пристрою ({x}) —": "— device missing ({x}) —", "Стан виходів (1 — увімкнено)": "Output states (1 — on)", "Тривога, коли": "Alarm when", "— одночасно.": "— at the same time.", "— хоча б одна.": "— at least one.", "Вхід умови": "Condition input", "Порівняння": "Comparison", "Поріг": "Threshold", "Прибрати умову": "Remove condition", "Виберіть вхід для кожної умови.": "Choose an input for every condition.", "Вкажіть число в кожній умові.": "Enter a number in every condition.", "Додайте хоча б одну умову.": "Add at least one condition.", "Немає умов тривоги.": "No alarm conditions.", "«{x}» збережено": "«{x}» saved", "На головній — норма": "On the main page — normal", "На головній — тривога": "On the main page — alarm", "у рядку стану не показується": "not shown in the status bar", "не показується — лише в тривозі": "hidden — shown only in alarm", "Затримка тривоги, с": "Alarm delay, s", "Затримка норми, с": "Normal delay, s", "Сповіщати «немає даних», якщо вхід умови мовчить 5 хв": "Notify “no data” if a condition input is silent for 5 min", "Дозволити власну прошивку (без підпису релізу)": "Allow custom firmware (not signed by a release)", "Лише якщо ви самі збираєте прошивку. Увімкнено — оновлення приймає будь-який образ, і зловмисник, що знає PIN, зможе поставити свою прошивку.": "Only if you build the firmware yourself. When on, updates accept any image, so an attacker who knows the PIN could install their own firmware.", "Контролер недоступний": "Controller unavailable", "Немає зв'язку з контролером": "No connection to the controller", "Не вдалося зберегти розклад — контролер не відповідає": "Could not save the schedule — the controller is not responding", "Вхід за PIN": "PIN login", "Помилка входу": "Login error", "(тут on / off)": "(here on / off)", "https://api.telegram.org/bot<ТОКЕН>/sendMessage": "https://api.telegram.org/bot<TOKEN>/sendMessage", "» збережено, а вебхук — ні. Спробуйте ще раз.": "» saved, but the webhook was not. Try again.", "Адреса": "URL", "Адреса вебхука має починатися з http:// або https://": "The webhook URL must start with http:// or https://", "Вебхук": "Webhook", "Вкажіть адресу.": "Enter a URL.", "Вміст": "Body", "Вміст вебхука — до 512 байтів.": "The webhook body is limited to 512 bytes.", "Відповідь": "Response", "Гістерезис": "Hysteresis", "Гістерезис — число.": "Hysteresis must be a number.", "Заголовок": "Header", "Заготовка:": "Preset:", "Запит на вашу адресу на подію: {x0}. Порожня адреса — вебхука немає. Telegram — один з варіантів: заготовка нижче.": "A request to your URL on the event: {x0}. Empty URL means no webhook. Telegram is one option: see the preset below.", "Контролер не надіслав за 25 с": "The controller did not send it within 25 s", "Метод": "Method", "Надсилаю…": "Sending…", "Надіслати тест": "Send test", "Не вдалося:": "Failed:", "Немає з’єднання з адресою": "Could not connect to the URL", "Підстановки:": "Placeholders:", "Текст": "Text", "Тест": "Test", "Тест вебхука": "Webhook test", "Тип вмісту": "Content type", "Форма": "Form", "вихід увімкнено / вимкнено": "output on / off", "не вдалося прочитати": "could not be read", "не налаштовано": "not set", "тривога / норма": "alarm / normal", "— доставлено": "— delivered", "— значення умов по порядку (число, без одиниці). Екранування — за типом вмісту. Невдалий запит повторюється до 10 хв.": "— condition values in order (number, no unit). Escaping follows the content type. A failed request is retried for up to 10 min.", "— назва,": "— name,", "— норма від": "— normal from", "— помилка": "— error", "— текст тривоги або нормалізації,": "— alarm or recovery text,", "— час події (Unix),": "— event time (Unix),", "Задана вдень, °C": "Day setpoint, °C", "Задана вночі, °C": "Night setpoint, °C", "5 °C — вночі не гріти": "5 °C: no heating at night", "Межі = задана ∓ гістерезис": "Limits = setpoint ∓ hysteresis", "Додавати надбавку в мороз": "Add a boost in frosty weather", "Надбавка — до заданої вдень і вночі, коли на вулиці холодніше +10°. Без даних вуличного датчика годину — задана без надбавки.": "The boost is added to the day and night setpoints when it is colder than +10° outside. If the outdoor sensor sends nothing for an hour, the setpoint is used without the boost.", "Задана температура — від {x} до {x} °C.": "Setpoint must be from {x} to {x} °C.", "Гістерезис — від 0,1 до 2 °C.": "Hysteresis must be from 0.1 to 2 °C.", "5 °C — не гріти. Межі — задана ∓ гістерезис (у налаштуваннях застосунку).": "5 °C: no heating. Limits = setpoint ∓ hysteresis (in the app settings).", "Зберегти задану": "Save setpoint", "Задана — від 5 до 30 °C": "Setpoint: 5 to 30 °C", "Задану збережено": "Setpoint saved", "Не збережено (": "Not saved (", "немає даних — без надбавки": "no data: no boost", "Що робить": "Action", "Перемикач (контрол)": "Switch (control)", "Термостат: задана температура": "Thermostat: setpoint", "На цьому контролері немає термостатів — лише перемикачі.": "This controller has no thermostats: switches only.", "Кімната (термостат)": "Room (thermostat)", "На цей час замість заданої вдень / вночі. 5 °C — не гріти. Морозна надбавка компенсації додається. Після кінця — знову день / ніч.": "Replaces the day / night setpoint for this time. 5 °C: no heating. The frost boost is added. Afterwards: day / night again.", "не гріти": "no heating", "Оберіть кімнату": "Choose a room", "Температура — від 5 до 30 °C": "Temperature must be from 5 to 30 °C", "Магазин застосунків": "App store", "Папка скриптів застосунків": "App scripts folder", "Оновити всі картки на дешборді негайно, не чекаючи тригера": "Refresh all dashboard cards now, without waiting for the trigger", "Оновити дешборд": "Refresh dashboard", "Дешборд оновлено": "Dashboard refreshed", "Помилка оновлення дешборда": "Dashboard refresh failed", "Застосунків поки немає — покладіть скрипт-проєкт застосунку в папку вище, і після його першого запуску він з'явиться тут.": "No apps yet. Put an app script project into the folder above; it appears here after its first run.", "Назва інстансу": "Instance name", "Немає доступних контролерів": "No controllers available", "Один інстанс на контролер": "One instance per controller", "Декілька інстансів": "Several instances", "Ця автоматика керує реле сама. Не вмикайте її для того ж control-ключа, що вже займає локальний застосунок на пристрої — обидва можуть смикати те саме реле незалежно.": "This automation drives the relay itself. Do not enable it for a control key already used by a local app on the device: both could toggle the same relay independently.", "Не вдалося перемістити файл застосунку в папку магазину: {err}": "Could not move the app file into the store folder: {err}", "⏸ Вимкнено": "⏸ Off", "✅ Увімкнено": "✅ On", "Редагувати": "Edit", "Увімк": "On", "Вимк": "Off", "Команду відправлено в чергу": "Command queued", "Помилка відправлення команди": "Failed to send the command", "Оберіть контролер": "Choose a controller", "Оберіть контролер:": "Choose a controller:", "— не обрано —": "— not selected —", "Опис: що повинен робити додаток": "Description: what the app should do", "Напр.: якщо температура на вулиці нижче 2°C, вмикати реле підігріву труби": "E.g.: if the outdoor temperature is below 2°C, turn on the pipe heating relay", "Промпт для AI-агента": "Prompt for the AI agent", "Копіювати": "Copy", "Код (вставте відповідь AI)": "Code (paste the AI answer)", "Тест (без реальних дій)": "Test (no real actions)", "Спершу вставте код.": "Paste the code first.", "✅ Виконано без помилок": "✅ Ran without errors", "✅ Виконано без помилок (повернуто: {v})": "✅ Ran without errors (returned: {v})", "❌ Помилка: {e}": "❌ Error: {e}", "(функція нічого не викликала з ctx)": "(the function did not call anything from ctx)", "Промпт скопійовано": "Prompt copied", "Іконка (FontAwesome)": "Icon (FontAwesome)", "Відображення на дешборді": "Dashboard view", "Помилка синтаксису в коді: {e}": "Syntax error in the code: {e}", "Виправте помилку в коді перед збереженням": "Fix the error in the code before saving", "Видалено": "Deleted", "Помилка видалення": "Deleting failed", "Застосунок не знайдено в каталозі": "App not found in the catalog", "Конструктор додатків": "App builder", "Доступ до помічника": "Assistant access", "Помічник: доступ": "Assistant: access", "Люди з доступом": "People with access", "Кожна людина отримує власне посилання на чат-помічник. Відкрийте його на телефоні й додайте на головний екран. Ім'я видно в журналі й у повідомленнях Telegram.": "Each person gets their own link to the assistant chat. Open it on the phone and add it to the home screen. The name shows in the log and in Telegram messages.", "Нова людина": "New person", "Наприклад: Дружина": "For example: Wife", "Видати посилання": "Issue a link", "Модель": "Model", "Помічник працює через OpenRouter (openrouter.ai). Створіть там ключ і вставте його нижче. Безкоштовні моделі мають денний ліміт запитів; запасна модель використовується, коли основна недоступна.": "The assistant works through OpenRouter (openrouter.ai). Create a key there and paste it below. Free models have a daily request limit; the fallback model is used when the main one is unavailable.", "Ключ OpenRouter": "OpenRouter key", "sk-or-… (порожньо — лишити поточний)": "sk-or-… (empty: keep the current one)", "Запасна модель (порожньо — без запасної)": "Fallback model (empty: none)", "Адреса хмари для посилань (/exec)": "Cloud address for links (/exec)", "Визначається автоматично після першого відкриття чату": "Detected automatically after the chat is first opened", "Визначено автоматично: {url}": "Detected automatically: {url}", "Журнал дій через помічника": "Log of actions via the assistant", "ще не користувався": "not used yet", "Посилань ще немає.": "No links yet.", "видано {a} · востаннє: {b}": "issued {a} · last used: {b}", "Відкликати": "Revoke", "Посилання для «{name}»": "Link for “{name}”", "— збережіть зараз, повторно його не показати:": "— save it now, it will not be shown again:", "Скопіювати": "Copy", "Ключ створено, але адреса хмари ще невідома. Вкажіть її в полі «Адреса хмари» нижче й додайте до неї": "The key is created, but the cloud address is not known yet. Enter it in the “Cloud address” field below and append", "Скопійовано": "Copied", "Скопіюйте посилання:": "Copy the link:", "Відкликати доступ для «{name}»? Посилання перестане працювати.": "Revoke access for “{name}”? The link will stop working.", "(задано: {mask})": "(set: {mask})", "(не задано)": "(not set)", "Дій ще не було.": "No actions yet.", "Будинок": "Home", "Нова розмова": "New chat", "Сказати голосом": "Speak", "Запитайте про будинок…": "Ask about the house…", "Запитайте про будинок… (можна голосом — мікрофон на клавіатурі)": "Ask about the house… (voice works too: the mic on the keyboard)", "Надіслати": "Send", "Що зараз у будинку?": "What is going on at home?", "Щось не працює?": "Something not working?", "Яка була температура вчора?": "What was the temperature yesterday?", "Як увімкнути полив?": "How do I turn on watering?", "Постав зарядку машини на ніч з 23:00": "Schedule car charging overnight from 23:00", "Вітаю, {who}! Запитайте, що відбувається в будинку, або попросіть щось зробити.": "Hello, {who}! Ask what is going on at home, or ask for something to be done.", "Підтверджено": "Confirmed", "Скасовано": "Cancelled", "Застаріло": "Expired", "Так": "Yes", "Ні": "No", "Думаю…": "Thinking…", "Немає зв'язку з будинком. Спробуйте ще раз.": "No connection to the house. Try again.", "Немає зв'язку з будинком — натисніть ще раз.": "No connection to the house: tap again.", "Тут мікрофон недоступний — натисніть мікрофон на клавіатурі телефона.": "The microphone is not available here: tap the mic on the phone keyboard.", "Енергоменеджер": "Energy manager", "Завантаження стану...": "Loading status...", "Параметр SOC батареї": "Battery SOC parameter", "Реле зарядки від мережі": "Grid charging relay", "Ємність батареї, кВт·год": "Battery capacity, kWh", "Середнє споживання, кВт": "Average consumption, kW", "Загальна потужність сонячних панелей, Вт": "Total solar panel power, W", "Сума потужностей усіх панелей. Напрямок, нахил і затінення вказувати не треба: енергоменеджер щодня порівнює прогноз із реальною генерацією й сам підлаштовує прогноз під ваш дах — погодинно (за 1–2 тижні).": "The sum of all panel ratings. No need to give orientation, tilt or shading: the energy manager compares the forecast with real generation every day and fits the forecast to your roof, hour by hour (within 1–2 weeks).", "Цільовий SOC зупинки зарядки, %": "Target SOC to stop charging, %", "Резерв SOC на відключення, %": "SOC reserve for outages, %", "Батарея «повна» (для калібрування), %": "Battery “full” (for calibration), %", "Аварійний резерв, % (нижче — заряд удень за денним тарифом)": "Emergency reserve, % (below it: daytime charging at the day rate)", "Тариф удень, грн/кВт·год": "Day rate, UAH/kWh", "Тариф уночі, грн/кВт·год": "Night rate, UAH/kWh", "Завантаження...": "Loading...", "Порожнє поле — не змінювати. Пароль хешується в браузері, на сервер іде лише хеш. Збережені значення сторінка не показує.": "Empty field: keep as is. The password is hashed in the browser; only the hash goes to the server. The page never shows saved values.", "Логін": "Login", "Пароль": "Password", "Адреса API": "API address", "Зберегти облікові дані": "Save credentials", "Перевірити з'єднання": "Test connection", "Видалити облікові дані": "Delete credentials", "Видалити облікові дані SmartESS?": "Delete the SmartESS credentials?", "Рішень ще не приймалося (недостатньо даних або вимкнено).": "No decisions yet (not enough data, or turned off).", "🔌 Зараз іде негайний заряд від мережі": "🔌 Immediate charging from the grid is running now", "🔌 Зарядка від мережі: негайно": "🔌 Grid charging: now", "🌙 Заплановано зарядку по нічному тарифу": "🌙 Charging scheduled at the night rate", "☀️ Зарядка не потрібна — вистачить сонця": "☀️ No charging needed: the sun will cover it", "SOC: {soc}% · запас: {h} год · прогноз сонця завтра: {kwh} кВт·год": "SOC: {soc}% · runway: {h} h · solar forecast for tomorrow: {kwh} kWh", "Калібрування прогнозу: коефіцієнт {k} (за {d} дн.)": "Forecast calibration: factor {k} (over {d} days)", "Калібрування прогнозу: накопичуємо дані, {d} з 7 дн.": "Forecast calibration: collecting data, {d} of 7 days", "Споживання для рішень: ніч {n} кВт, день {d} кВт ({src})": "Consumption used for decisions: night {n} kW, day {d} kW ({src})", "Оновлено: {t}": "Updated: {t}", "Облікові дані збережено ✓ — логін: {u}": "Credentials saved ✓ — login: {u}", "Облікові дані не задано повністю": "Credentials are incomplete", "Облікові дані не задано повністю (логін: {u})": "Credentials are incomplete (login: {u})", "Облікові дані не задано повністю (логін: {u}) · немає пароля": "Credentials are incomplete (login: {u}) · no password", "Облікові дані не задано повністю (логін: {u}) · немає company-key": "Credentials are incomplete (login: {u}) · no company-key", "Облікові дані не задано повністю (логін: {u}) · немає пароля · немає company-key": "Credentials are incomplete (login: {u}) · no password · no company-key", "Облікові дані не задано повністю · немає пароля": "Credentials are incomplete · no password", "Облікові дані не задано повністю · немає company-key": "Credentials are incomplete · no company-key", "Облікові дані не задано повністю · немає пароля · немає company-key": "Credentials are incomplete · no password · no company-key", "Перевіряю...": "Checking...", "Не вдалося: {e}": "Failed: {e}", "Інвертори ({n}):": "Inverters ({n}):", "• {a} — годинник зсунуто на {h} год, враховую": "• {a} — clock is off by {h} h, taking it into account", "Сьогодні: {t}": "Today: {t}", "З'єднання є": "Connected", "Генерація сьогодні": "Generated today", "Спожито сьогодні": "Consumed today", "Прогноз генерації на сьогодні": "Generation forecast for today", "Прогноз генерації на завтра": "Generation forecast for tomorrow", "Завантаження списку...": "Loading the list...", "Команда включення відправлена в чергу": "Turn-on command queued", "Команда відключення відправлена в чергу": "Turn-off command queued", "☀ Генерація: {kwh} кВт·год": "☀ Generation: {kwh} kWh", "Прогноз сонячної генерації енергоменеджера за показані години; під кожною годиною — кВт·год за цю годину": "Energy manager solar generation forecast for the hours shown; under each hour, kWh for that hour", "{t} — {c}°C; сонце ≈ {s} кВт·год за годину": "{t} — {c}°C; sun ≈ {s} kWh per hour", "Збережено в чергу": "Queued", "{v} В": "{v} V", "{v} А": "{v} A", "{v} Вт": "{v} W", "{v} кВт": "{v} kW", "{v} кВт·год": "{v} kWh", "{v} год": "{v} h", "Якщо цей контролер більше не використовується (замінили, перенесли) — приберіть його з хмари: його застосунки зникнуть з дешборда. Якщо контролер ще працює, він з'явиться знову з наступним обміном.": "If this controller is no longer used (replaced, moved) — remove it from the cloud: its apps will disappear from the dashboard. If the controller still works, it will reappear with the next exchange.", "Контролер:": "Controller:", "Забути контролер": "Forget controller", "Забути контролер у хмарі?": "Forget the controller in the cloud?", "Контролер забуто": "Controller forgotten", "Контролера вже немає в хмарі": "The controller is no longer in the cloud", "немає зв'язку {n} хв": "no connection for {n} min", "немає зв'язку {n} год": "no connection for {n} h", "немає зв'язку {n} дн": "no connection for {n} d", "прошивка {n}": "firmware {n}", "на зв'язку": "online", "зв'язок {n} хв тому": "last seen {n} min ago", "зв'язок {n} год тому": "last seen {n} h ago", "зв'язок {n} дн тому": "last seen {n} d ago", "Контролери в хмарі": "Controllers in the cloud", "Контролер, що більше не використовується (замінили, перенесли), можна забути — його застосунки зникнуть з дешборда. Кнопка є лише біля тих, що не виходять на зв'язок понад 10 хв.": "A controller that is no longer used (replaced, moved) can be forgotten — its apps will disappear from the dashboard. The button is shown only for those silent for more than 10 min.", "Забути": "Forget", "Немає контролерів на зв'язку": "No controllers online", "Не вдалося зберегти розклад": "Could not save the schedule", "Читання значень ззовні": "Reading values from outside", "Інший скрипт Google (наприклад, повідомлення громади з іншого акаунта) може раз на хвилину брати позначені тут значення — лише читати, без керування. Потрібні адреса й ключ, які покаже кнопка «Створити ключ».": "Another Google script (for example, community notifications from another account) can read the values ticked here once a minute — read only, no control. It needs the URL and key shown by the “Create key” button.", "Зберегти вибрані значення": "Save selected values", "Створити ключ": "Create key", "Новий ключ": "New key", "Вимкнути доступ": "Turn off access", "Вимкнути доступ? Інший скрипт перестане отримувати значення.": "Turn off access? The other script will stop getting values.", "Створити новий ключ? Старий перестане діяти — його треба буде замінити в іншому скрипті.": "Create a new key? The old one will stop working — replace it in the other script.", "Доступ вимкнено: ключа немає.": "Access is off: no key.", "Доступ увімкнено: ключ від": "Access is on: key from", ", останній запит —": ", last request —", "ще не було": "none yet", "Значень немає.": "No values.", "Збережено: значень —": "Saved: values —", "Адреса:": "URL:", "Ключ:": "Key:", "Скопіюйте обидва в інший скрипт зараз: ключ показується один раз.": "Copy both into the other script now: the key is shown only once.", "адресу розгортання не задано": "deployment URL is not set"}};
const I18N_CHAT_ = {"en": {"В": "V", "з": "", "і": "and", "або": "or", "зараз {x}": "now {x}", "Будинок": "Home", "Нова розмова": "New chat", "Сказати голосом": "Speak", "Запитайте про будинок…": "Ask about the house…", "Запитайте про будинок… (можна голосом — мікрофон на клавіатурі)": "Ask about the house… (voice works too: the mic on the keyboard)", "Надіслати": "Send", "Що зараз у будинку?": "What is going on at home?", "Щось не працює?": "Something not working?", "Яка була температура вчора?": "What was the temperature yesterday?", "Як увімкнути полив?": "How do I turn on watering?", "Постав зарядку машини на ніч з 23:00": "Schedule car charging overnight from 23:00", "Вітаю, {who}! Запитайте, що відбувається в будинку, або попросіть щось зробити.": "Hello, {who}! Ask what is going on at home, or ask for something to be done.", "Підтверджено": "Confirmed", "Скасовано": "Cancelled", "Застаріло": "Expired", "Так": "Yes", "Ні": "No", "Думаю…": "Thinking…", "Немає зв'язку з будинком. Спробуйте ще раз.": "No connection to the house. Try again.", "Немає зв'язку з будинком — натисніть ще раз.": "No connection to the house: tap again.", "Тут мікрофон недоступний — натисніть мікрофон на клавіатурі телефона.": "The microphone is not available here: tap the mic on the phone keyboard."}};

// ===== version.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
// Версія хмарної частини: її показує «Оновити» (збирач кладе версію й список змін у підписаний маніфест).
// DOMOVYK_CHANGES — JSON-масив рядків: що нового в цій версії, для підтвердження оновлення.
const DOMOVYK_VERSION = "1.2.11";
const DOMOVYK_CHANGES = ["Розклад: подія «Термостат: задана температура» — кімната й температура на час події (контролер S3 2.0.1)"];


// ===== appStore.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
// ============================================================
// Магазин застосунків: реєстр типів (каталог) + інстанси
// налаштувань на контролер.
//
// Зберігається у властивостях цієї бібліотеки (cloudless), бо
// PropertiesService застосунку, що викликає бібліотечну функцію,
// тут недоступний — властивості завжди належать скрипту, який
// їх реально читає/пише, а не тому, хто його покликав.
//
// Кожен застосунок магазину — окремий standalone Apps Script
// проєкт (свій scriptId), що залежить від бібліотеки cloudless і
// фізично лежить у папці Drive, яку повертає ensureAppsFolder().
// Проєкт реєструє себе викликом registerApp() на початку свого
// тіка, передаючи driveFileId: ScriptApp.getScriptId() (для
// standalone-скрипта id проєкту збігається з id файлу на Drive).
// ============================================================

const APPS_FOLDER_PROPERTY    = "apps_folder_id";
const APPS_CATALOG_PROPERTY   = "app_catalog";
const APPS_INSTANCES_PROPERTY = "app_instances";
const APPS_STATE_PROPERTY     = "app_state";
const APPS_INSTANCE_STATE_PROPERTY = "app_instance_state";

const APPS_FOLDER_NAME = "Cloudless Apps";

// --------------------------------------------------
// Допоміжне: JSON-властивість зі значенням за замовчуванням
// --------------------------------------------------

function loadJsonProperty_(key, fallback) {

  const json =
    PropertiesService
      .getScriptProperties()
      .getProperty(key);

  if (!json)
    return fallback;

  try {
    return JSON.parse(json);
  } catch (e) {
    console.error("loadJsonProperty_(" + key + "): " + e);
    return fallback;
  }
}

function saveJsonProperty_(key, value) {
  PropertiesService
    .getScriptProperties()
    .setProperty(key, JSON.stringify(value));
}

// --------------------------------------------------
// Папка на Google Drive для скриптів застосунків
// --------------------------------------------------

function ensureAppsFolder() {

  const props = PropertiesService.getScriptProperties();

  const existingId = props.getProperty(APPS_FOLDER_PROPERTY);

  if (existingId) {
    try {
      const folder = DriveApp.getFolderById(existingId);

      if (!folder.isTrashed())
        return existingId;

    } catch (e) {
      // папку видалили або вона недоступна — створимо нову нижче
    }
  }

  const folder = DriveApp.createFolder(APPS_FOLDER_NAME);

  props.setProperty(APPS_FOLDER_PROPERTY, folder.getId());

  return folder.getId();
}

function getAppsFolderUrl() {
  return "https://drive.google.com/drive/folders/" + ensureAppsFolder();
}

// --------------------------------------------------
// Каталог зареєстрованих застосунків
// --------------------------------------------------

function loadAppCatalog() {
  return loadJsonProperty_(APPS_CATALOG_PROPERTY, {});
}

function saveAppCatalog(catalog) {
  saveJsonProperty_(APPS_CATALOG_PROPERTY, catalog);
}

// Викликається кожним застосунком-проєктом на початку його тіка.
// meta.driveFileId — зазвичай ScriptApp.getScriptId() застосунку,
// що реєструється; для застосунків, вбудованих прямо в цю
// бібліотеку (напр. енергоменеджер), driveFileId лишають
// порожнім — їх ніщо не "прибирає" через pruneMissingApps().
function registerApp(meta) {

  if (!meta || !meta.id) {
    throw new Error("registerApp: потрібен meta.id");
  }

  const catalog = loadAppCatalog();

  const existing = catalog[meta.id] || {};

  catalog[meta.id] = {
    id:                 meta.id,
    name:               meta.name || existing.name || meta.id,
    icon:               meta.icon || existing.icon || "fa-puzzle-piece",
    singleton:          meta.singleton !== undefined ? !!meta.singleton : !!existing.singleton,
    hasCustomUI:        !!(meta.hasCustomUI !== undefined ? meta.hasCustomUI : existing.hasCustomUI),
    customPage:         meta.customPage !== undefined ? meta.customPage : (existing.customPage || null),
    settingsSchema:     meta.settingsSchema || existing.settingsSchema || [],
    // Ім'я поля зі схеми, що містить control-ключ для ручного
    // Увімк/Вимк прямо з картки магазину (напр. device_control,
    // charger) — без нього картка показує лише форму налаштувань.
    manualControlField: meta.manualControlField !== undefined ? meta.manualControlField : (existing.manualControlField || null),
    // Попередження в UI про ризик подвійного керування тим самим
    // реле локальним застосунком і цим хмарним автоматом.
    conflictRisk:       !!(meta.conflictRisk !== undefined ? meta.conflictRisk : existing.conflictRisk),
    // Чи показувати блок "текст алерта/нормалізації/ніч" у формі —
    // за зразком application.html: не кожен тип локально має alert
    // (напр. thermostat/device_control — ні, value_control — так).
    hasAlert:           !!(meta.hasAlert !== undefined ? meta.hasAlert : existing.hasAlert),
    alertDefaults:      meta.alertDefaults || existing.alertDefaults || {},
    defaultView:        meta.defaultView || existing.defaultView || "icon",
    driveFileId:        meta.driveFileId !== undefined ? meta.driveFileId : (existing.driveFileId || null),
    registeredAt:       existing.registeredAt || new Date().toISOString(),
    lastSeenAt:         new Date().toISOString()
  };

  saveAppCatalog(catalog);

  // Автоматично кладемо файл застосунку в папку магазину — без
  // цього кроку "наявність скрипта в папці" довелось би робити
  // вручну перетягуванням у Drive UI щоразу після реєстрації.
  if (meta.driveFileId) {
    try {
      ensureAppFileInFolder_(meta.driveFileId);
      delete catalog[meta.id].driveMoveError;
    } catch (e) {
      console.error("registerApp: не вдалося перемістити файл у папку: " + e);
      // Видно прямо в магазині (не лише в Stackdriver-логах), щоб
      // не гадати наосліп, чому файл не переїхав у папку.
      catalog[meta.id].driveMoveError = String(e);
    }

    saveAppCatalog(catalog);
  }

  return catalog[meta.id];
}

function ensureAppFileInFolder_(fileId) {

  const folderId = ensureAppsFolder();
  const folder = DriveApp.getFolderById(folderId);
  const file = DriveApp.getFileById(fileId);

  const parents = file.getParents();

  while (parents.hasNext()) {
    if (parents.next().getId() === folderId)
      return; // вже там
  }

  // File.moveTo() — сучасний спосіб, коректно прибирає файл з усіх
  // попередніх батьків одним викликом. Якщо з якоїсь причини
  // недоступний у цьому рантаймі — відкат на класичний addFile/
  // removeFile (може лишити файл із двома батьками замість
  // переміщення, але хоч додасть його в папку магазину).
  try {
    file.moveTo(folder);
  } catch (e) {
    console.error("ensureAppFileInFolder_: moveTo не спрацював (" + e + "), відкат на addFile/removeFile");

    const oldParents = file.getParents();

    while (oldParents.hasNext()) {
      oldParents.next().removeFile(file);
    }

    folder.addFile(file);
  }
}

function unregisterApp(appId) {

  const catalog = loadAppCatalog();

  delete catalog[appId];

  saveAppCatalog(catalog);
}

function isFilePresentInFolder_(fileId, folderId) {

  try {

    const file = DriveApp.getFileById(fileId);

    if (file.isTrashed())
      return false;

    const parents = file.getParents();

    while (parents.hasNext()) {
      if (parents.next().getId() === folderId)
        return true;
    }

    return false;

  } catch (e) {
    return false; // файл видалено остаточно
  }
}

// Прибирає з каталогу застосунки, чий файл більше не лежить у
// папці магазину (видалили або перемістили деінде на Drive).
function pruneMissingApps() {

  const catalog = loadAppCatalog();
  const folderId = ensureAppsFolder();

  let changed = false;

  Object.keys(catalog).forEach(appId => {

    const entry = catalog[appId];

    if (!entry.driveFileId)
      return; // вбудований застосунок — не прив'язаний до файлу

    if (isFilePresentInFolder_(entry.driveFileId, folderId))
      return;

    delete catalog[appId];
    changed = true;
  });

  if (changed)
    saveAppCatalog(catalog);

  return catalog;
}

// Каталог для UI магазину — з актуалізацією через pruneMissingApps().
function listStoreApps() {

  registerCustomAppType();

  try {
    return Object.values(pruneMissingApps());
  } catch (e) {
    console.error("listStoreApps: " + e);
    return Object.values(loadAppCatalog());
  }
}

// --------------------------------------------------
// Усе для сторінки магазину одним викликом. Кожен google.script.run
// коштує ~0,5–2 с, а сторінка робила ~14 послідовних викликів
// (по одному на кожен застосунок) — тепер один.
// Перевірка файлів на Drive (pruneMissingApps) і пошук папки — повільні,
// тож їх результат кешується на годину: застосунки видаляють рідко,
// а нові й так реєструються самі на своєму тіку.
// --------------------------------------------------

const STORE_CACHE_SECONDS = 3600;
const STORE_PRUNED_CACHE_KEY = "store_pruned";
const STORE_FOLDER_CACHE_KEY = "store_folder_url";

function listStoreAppsCached_() {

  const cache = CacheService.getScriptCache();

  if (!cache.get(STORE_PRUNED_CACHE_KEY)) {
    const apps = listStoreApps();
    cache.put(STORE_PRUNED_CACHE_KEY, "1", STORE_CACHE_SECONDS);
    return apps;
  }

  registerCustomAppType();

  return Object.values(loadAppCatalog());
}

function getAppsFolderUrlCached_() {

  const cache = CacheService.getScriptCache();

  let url = cache.get(STORE_FOLDER_CACHE_KEY);

  if (!url) {
    try {
      url = getAppsFolderUrl();
      cache.put(STORE_FOLDER_CACHE_KEY, url, STORE_CACHE_SECONDS);
    } catch (e) {
      console.error("getAppsFolderUrlCached_: " + e);
      url = "";
    }
  }

  return url;
}

// Інстанси всіх застосунків контролера: { appId: [instance, …] } — одне читання
function getAllAppInstancesForController(controllerId) {

  const all = loadAllAppInstances();
  const result = {};

  Object.keys(all).forEach(appId => {
    result[appId] = (all[appId] && all[appId][controllerId]) || [];
  });

  return result;
}

// Дані сторінки, що залежать від контролера
function getStoreControllerData(controllerId) {

  if (!controllerId)
    return { values: [], controls: [], instances: {} };

  return {
    values: getValuesList(controllerId),
    controls: getControlsListForEnergy(controllerId),
    instances: getAllAppInstancesForController(controllerId)
  };
}

// Перше відкриття сторінки: контролери, каталог, папка й дані контролера
function getStoreBundle(controllerId) {

  // лише контролери на зв'язку: застосунок керує тим, що реально є на контролері, а до того, що
  // мовчить, налаштування не дійдуть. Мовчать усі — показуємо всіх
  const all = getControllers();
  const live = all.filter(c => c.ageMin == null || c.ageMin <= 10);
  const controllers = live.length ? live : all;

  const selected =
    controllers.some(c => c.id === controllerId)
      ? controllerId
      : (controllers[0] ? controllers[0].id : "");

  return Object.assign(
    {
      controllers: controllers,
      controllerId: selected,
      apps: listStoreAppsCached_(),
      folderUrl: getAppsFolderUrlCached_()
    },
    getStoreControllerData(selected)
  );
}

// --------------------------------------------------
// "Конструктор додатків" — вбудований тип (як енергоменеджер,
// без driveFileId), завжди присутній у магазині. Виконання коду
// кожного інстансу робить окремий проєкт customAppRunner/ —
// сюди він лише кладе результати через publishInstanceStatus.
// --------------------------------------------------

const CUSTOM_APP_ID = "custom_app";

function registerCustomAppType() {
  registerApp({
    id: CUSTOM_APP_ID,
    name: "Конструктор додатків",
    icon: "fa-wand-magic-sparkles",
    singleton: false,
    hasCustomUI: false,
    hasAlert: false,
    defaultView: "icon",
    conflictRisk: false,
    settingsSchema: [
      { name: "description", label: "Опис: що повинен робити додаток", kind: "textarea" },
      { name: "code",        label: "Код (вставте відповідь AI)",       kind: "textarea" }
    ]
  });
}

// --------------------------------------------------
// Інстанси налаштувань: appId -> controllerId -> [instance]
//
// Навіть застосунки-синглтони (один конфіг на контролер, напр.
// енергоменеджер чи попередження про грозу) зберігаються як
// масив з одним елементом id:"default" — єдина модель даних
// для всього магазину, без розгалуження на два формати сховища.
// --------------------------------------------------

function loadAllAppInstances() {
  return loadJsonProperty_(APPS_INSTANCES_PROPERTY, {});
}

function saveAllAppInstances(all) {
  saveJsonProperty_(APPS_INSTANCES_PROPERTY, all);
}

function getAppInstances(appId, controllerId) {

  const all = loadAllAppInstances();

  return (all[appId] && all[appId][controllerId]) || [];
}

function saveAppInstance(appId, controllerId, instance) {

  if (!instance)
    instance = {};

  const all = loadAllAppInstances();

  if (!all[appId])
    all[appId] = {};

  if (!all[appId][controllerId])
    all[appId][controllerId] = [];

  const list = all[appId][controllerId];

  if (!instance.id)
    instance.id = appId + "_" + Date.now();

  const idx = list.findIndex(i => i.id === instance.id);

  if (idx >= 0) {
    list[idx] = instance;
  } else {
    list.push(instance);
  }

  saveAllAppInstances(all);

  // Миттєва картка-заглушка на дешборді одразу після збереження —
  // інакше застосунок "з'являється" лише після того, як спрацює
  // його тригер (раз на 5–30 хв, і лише якщо тригер уже поставлено
  // вручну). Реальне значення підставить перший тік застосунку.
  if (instance.enabled !== false) {
    try {

      const itemId = dashboardItemId_(appId, controllerId, instance.id);
      const existing = getCloudStatus().find(x => x.id === itemId);

      const catalogEntry = loadAppCatalog()[appId];

      if (existing) {
        // Картка вже є і її веде тік застосунку — заглушка перезаписала б
        // її вигляд і поля (енергоменеджер ставав іконкою «кружечок»).
        // Оновлюємо лише назву й увімкненість.
        addCloudStatusItem({
          id: itemId,
          label: instance.name || existing.label,
          enabled: true
        });
        return instance;
      }

      const manualControlField =
        catalogEntry && catalogEntry.manualControlField;

      publishInstanceStatus(appId, controllerId, instance, {
        online: true,
        status: "OK",
        defaultView: catalogEntry && catalogEntry.defaultView,
        defaultIcon: catalogEntry && catalogEntry.icon,
        control: manualControlField ? instance[manualControlField] : undefined
      });
    } catch (e) {
      console.error("saveAppInstance: publishInstanceStatus: " + e);
    }
  } else {
    retractInstanceStatus(appId, controllerId, instance.id);
  }

  return instance;
}

function deleteAppInstance(appId, controllerId, instanceId) {

  const all = loadAllAppInstances();

  if (!all[appId] || !all[appId][controllerId])
    return;

  all[appId][controllerId] =
    all[appId][controllerId].filter(i => i.id !== instanceId);

  saveAllAppInstances(all);

  retractInstanceStatus(appId, controllerId, instanceId);
}

// Для тіків самих застосунків: усі увімкнені інстанси одразу на
// всіх контролерах (щоб не перебирати controllerId вручну).
function getEnabledInstancesForAllControllers(appId) {

  const all = loadAllAppInstances();
  const byController = all[appId] || {};

  const result = [];

  Object.keys(byController).forEach(controllerId => {

    (byController[controllerId] || [])
      .filter(i => i.enabled !== false)
      .forEach(i => {
        result.push(
          Object.assign({ controllerId: controllerId }, i)
        );
      });
  });

  return result;
}

// --------------------------------------------------
// Рантайм-стан застосунків (не редагується користувачем) —
// окремо від інстансів налаштувань, за аналогією з тим, як
// energyManager.js тримає стан рішень окремо від конфігу.
// --------------------------------------------------

function getAppState(appId, controllerId) {

  const all = loadJsonProperty_(APPS_STATE_PROPERTY, {});

  return (all[appId] && all[appId][controllerId]) || null;
}

function saveAppState(appId, controllerId, state) {

  const all = loadJsonProperty_(APPS_STATE_PROPERTY, {});

  if (!all[appId])
    all[appId] = {};

  all[appId][controllerId] = state;

  saveJsonProperty_(APPS_STATE_PROPERTY, all);
}

// --------------------------------------------------
// Рантайм-стан ОКРЕМОГО ІНСТАНСУ (для застосунків з кількома
// інстансами на контролер, напр. декілька "Контроль значення") —
// окрема властивість від getAppState/saveAppState вище, щоб не
// ламати вже задеплоєні виклики застосунків-синглтонів.
// --------------------------------------------------

function getInstanceState(appId, controllerId, instanceId) {

  const all = loadJsonProperty_(APPS_INSTANCE_STATE_PROPERTY, {});
  const key = controllerId + ":" + instanceId;

  return (all[appId] && all[appId][key]) || null;
}

function saveInstanceState(appId, controllerId, instanceId, state) {

  const all = loadJsonProperty_(APPS_INSTANCE_STATE_PROPERTY, {});
  const key = controllerId + ":" + instanceId;

  if (!all[appId])
    all[appId] = {};

  all[appId][key] = state;

  saveJsonProperty_(APPS_INSTANCE_STATE_PROPERTY, all);
}

// --------------------------------------------------
// Публікація на дешборд (indexGoogle.html) — та сама модель, що й
// системні статуси з пристрою: addCloudStatusItem() кладе item у
// "cloud"-псевдоконтролер, який renderStatusBar() на дешборді
// малює за тим самим view (card/icon/value/alert/weather), що й
// локальні застосунки. Кожен тік хмарного застосунку викликає це
// один раз на інстанс — не потрібно нічого міняти в indexGoogle.html.
// --------------------------------------------------

function dashboardItemId_(appId, controllerId, instanceId) {
  return appId + "_" + controllerId + "_" + instanceId;
}

function publishInstanceStatus(appId, controllerId, instance, computed) {

  computed = computed || {};

  const item = {
    id: dashboardItemId_(appId, controllerId, instance.id),
    // без назви інстансу — назва з каталогу («Гроза»), а не технічний appId
    label: instance.name || computed.label || (loadAppCatalog()[appId] || {}).name || appId,
    enabled: instance.enabled !== false,
    view: instance.view || computed.defaultView || "icon",
    online: computed.online !== false,
    value: computed.value !== undefined ? computed.value : "--",
    unit: instance.unit || "",
    status: computed.status || "OK",
    icon: instance.icon || computed.defaultIcon || "fa-circle",

    // indexGoogle.html перезаписує item.controllerId "cloud"-псевдо-
    // контролером для ВСІХ хмарних айтемів (вони лежать в одному
    // синтетичному "кошику") — тож справжній controllerId і appId/
    // instanceId, потрібні для Vkl/Vidkl і для deep-link "Налаштування",
    // кладемо під окремими іменами, які дешборд не чіпає.
    appId: appId,
    instanceId: instance.id,
    realControllerId: controllerId
  };

  // control-ключ для ручного Увімк/Вимк прямо з модалки дешборда —
  // лише якщо викликач його передав (застосунки з manualControlField).
  if (computed.control) {
    item.control = computed.control;
  }

  // "card"-view показує meta[] — якщо викликач не зібрав власний
  // багатопольовий масив, публікуємо принаймні одне поле зі
  // значенням, щоб картка не була порожньою.
  if (computed.meta) {
    item.meta = computed.meta;
  } else if (computed.value !== undefined && computed.value !== null) {
    item.meta = [{
      name: computed.valueLabel || "Значення",
      val: String(computed.value),
      units: instance.unit || ""
    }];
  }

  addCloudStatusItem(item);
}

function retractInstanceStatus(appId, controllerId, instanceId) {
  removeCloudStatusItem(dashboardItemId_(appId, controllerId, instanceId));
}

// Одноразовий "самолікувальний" виклик — republish усіх уже
// збережених інстансів заглушкою (online/OK) з АКТУАЛЬНОЮ формою
// item (appId/instanceId/realControllerId/control), незалежно від
// того, коли востаннє тікав/зберігався кожен конкретний застосунок.
// Запускати вручну з редактора cloudless після зміни форми item —
// без цього старі картки на дешборді лишаються зі старим набором
// полів, доки не спрацює власний тік/збереження кожного інстансу.
function refreshAllPublishedStatuses() {

  const catalog = loadAppCatalog();
  const all = loadAllAppInstances();

  Object.keys(all).forEach(appId => {

    const catalogEntry = catalog[appId];
    const manualControlField = catalogEntry && catalogEntry.manualControlField;

    Object.keys(all[appId]).forEach(controllerId => {

      (all[appId][controllerId] || []).forEach(instance => {

        if (instance.enabled === false) {
          retractInstanceStatus(appId, controllerId, instance.id);
          return;
        }

        publishInstanceStatus(appId, controllerId, instance, {
          online: true,
          status: "OK",
          defaultView: catalogEntry && catalogEntry.defaultView,
          defaultIcon: catalogEntry && catalogEntry.icon,
          control: manualControlField ? instance[manualControlField] : undefined
        });
      });
    });
  });
}

// --------------------------------------------------
// Нічний режим для конкретного контролера — спільний хелпер,
// щоб не дублювати обчислення вікна ніч/день у кожному застосунку.
// Семантика night-прапорця як у main/notification.cpp:
// сповіщення пропускається, якщо зараз ніч І night !== true.
// --------------------------------------------------

function isNightHoursForController(controllerId) {

  const statusList = getStatus();

  const controller =
    statusList.find(c => c.controllerId === controllerId);

  if (!controller || !controller.localtime || !controller.localtime.iso)
    return false;

  const settings = getSettingsData(controllerId);

  const now =
    new Date(controller.localtime.iso.replace(" ", "T"));

  const hour = now.getHours() + now.getMinutes() / 60;

  return isInsideWindow(
    hour,
    settings.night_start ?? 23,
    settings.night_end ?? 8
  );
}

// Чи можна слати сповіщення зараз, з урахуванням прапорця "ніч"
// на конкретному інстансі (за замовчуванням — не можна вночі,
// як і типовий preset у локальному apps_catalog.json).
function isNotificationAllowedNow(controllerId, instanceNightFlag) {

  if (instanceNightFlag === true)
    return true;

  return !isNightHoursForController(controllerId);
}


// ===== apps.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
// Застарілі елементи cloud_status — прибираються при першому ж записі статусів:
// cloud_test — від налагодження; thunderstorm — найперший id «Грози» (без
// контролера), що лишався другою хмаринкою в шапці дешборда.
const OBSOLETE_CLOUD_STATUS_IDS = ["cloud_test", "thunderstorm"];

function getCloudStatus() {
  const props = PropertiesService.getScriptProperties();

  const json = props.getProperty("cloud_status");

  if (!json)
    return [];

  try {
    const status = JSON.parse(json);

    return Array.isArray(status) ? status : [];

  } catch (e) {
    console.error("getCloudStatus JSON error: " + e);
    return [];
  }
}

function addCloudStatusItem(item) {
  const props = PropertiesService.getScriptProperties();

  const json = props.getProperty("cloud_status");

  let status = [];

  if (json) {
    try {
      const parsed = JSON.parse(json);

      if (Array.isArray(parsed))
        status = parsed;

    } catch (e) {
      console.error("addCloudStatusItem JSON error: " + e);
    }
  }

  if (!item || !item.id) {
    throw new Error("Cloud status item must have id");
  }

  status = status.filter(x => !OBSOLETE_CLOUD_STATUS_IDS.includes(x.id));

  const index = status.findIndex(
    x => x.id === item.id
  );

  if (index >= 0) {
    // Оновлюємо існуючий
    status[index] = {
      ...status[index],
      ...item
    };
  } else {
    // Додаємо новий
    status.push(item);
  }

  props.setProperty(
    "cloud_status",
    JSON.stringify(status)
  );

  return status;
}

function removeCloudStatusItem(id) {
  const props = PropertiesService.getScriptProperties();

  const json = props.getProperty("cloud_status");

  if (!json)
    return [];

  let status;

  try {
    status = JSON.parse(json);
  } catch (e) {
    console.error("removeCloudStatusItem JSON error: " + e);
    return [];
  }

  if (!Array.isArray(status))
    return [];

  status = status.filter(
    item => item.id !== id
  );

  props.setProperty(
    "cloud_status",
    JSON.stringify(status)
  );

  return status;
}

// ===== assistant.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
// =====================================================================
// Чат-помічник для людей, незнайомих із системою (OpenRouter)
// =====================================================================
// Людина відкриває сторінку чату за особистим посиланням із ключем (doGet у
// assistantWeb.js). Цикл «модель → інструмент → модель» крутиться тут, на сервері:
// ключ OpenRouter не потрапляє в браузер. Історію розмови тримає браузер і
// надсилає останні повідомлення з кожним питанням.
//
// Користувач керує лише ЗАСТОСУНКАМИ (не пристроями). Дії модель лише пропонує —
// виконуються вони після кнопки «Так» (assistantConfirm), у чергу команд контролера.
//
// Script Properties:
//   assistant_keys   — [{id, name, hash, created, lastUsed}] (ключі — лише SHA-256)
//   assistant_config — {apiKey, model, fallbackModel, baseUrl}
//   assistant_log    — останні дії / підтвердження
//   assistant_base_url — адреса /exec, запам'ятовується при відкритті чату

const ASST_KEYS_PROP   = 'assistant_keys';
const ASST_CONFIG_PROP = 'assistant_config';
const ASST_LOG_PROP    = 'assistant_log';
const ASST_URL_PROP    = 'assistant_base_url';

const ASST_DEFAULT_MODEL  = 'google/gemma-4-31b-it:free';
const ASST_FALLBACK_MODEL = 'nvidia/nemotron-3-super-120b-a12b:free';

const ASST_MAX_STEPS   = 6;     // викликів моделі на одне питання
const ASST_HISTORY_MAX = 12;    // повідомлень розмови, що йдуть у модель
const ASST_LOG_MAX     = 100;
const ASST_PENDING_TTL = 900;   // с — скільки чекає непідтверджена дія
const ASST_STALE_MIN   = 5;     // хв — після цього контролер «не на зв'язку»

// ------------------------------------------------------------------ сховище

function asstProps_() {
  return PropertiesService.getScriptProperties();
}

function asstLoad_(prop, fallback) {
  try {
    return JSON.parse(asstProps_().getProperty(prop) || 'null') || fallback;
  } catch (e) {
    return fallback;
  }
}

function asstSave_(prop, value) {
  asstProps_().setProperty(prop, JSON.stringify(value));
}

function asstHash_(s) {
  return Utilities.base64EncodeWebSafe(
    Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(s), Utilities.Charset.UTF_8));
}

// Адмін-функції (ключі, налаштування) — лише для власника: їх викликає приватний
// інтерфейс через бібліотеку від імені власника. Сторінка чату анонімна, і її
// google.script.run технічно бачить усі публічні функції бібліотеки.
function asstRequireOwner_() {
  const active = Session.getActiveUser().getEmail();
  if (!active || active !== Session.getEffectiveUser().getEmail())
    throw new Error('Лише для власника');
}

// ------------------------------------------------------------------ ключі людей

// Ім'я людини за ключем або null
function asstWho_(key) {
  if (!key || typeof key !== 'string' || key.length < 16) return null;
  const h = asstHash_(key);
  const k = asstLoad_(ASST_KEYS_PROP, []).find(x => x.hash === h);
  return k ? k.name : null;
}

function asstTouchKey_(key) {
  const h = asstHash_(key);
  const keys = asstLoad_(ASST_KEYS_PROP, []);
  const k = keys.find(x => x.hash === h);
  if (!k) return;
  k.lastUsed = new Date().toISOString();
  asstSave_(ASST_KEYS_PROP, keys);
}

function asstBaseUrl_() {
  const cfg = asstLoad_(ASST_CONFIG_PROP, {});
  return cfg.baseUrl || controllerUrl_() || asstProps_().getProperty(ASST_URL_PROP) || '';
}

function assistantListKeys() {
  asstRequireOwner_();
  return asstLoad_(ASST_KEYS_PROP, []).map(k => ({
    id: k.id, name: k.name, created: k.created, lastUsed: k.lastUsed || null
  }));
}

// Новий ключ показується ОДИН раз — зберігається лише його хеш
function assistantAddKey(name) {
  asstRequireOwner_();
  name = String(name || '').trim().slice(0, 40);
  if (!name) throw new Error('Вкажіть ім\'я');

  const raw = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 8);
  const keys = asstLoad_(ASST_KEYS_PROP, []);
  const entry = { id: 'k' + Date.now(), name: name, hash: asstHash_(raw), created: new Date().toISOString() };
  keys.push(entry);
  asstSave_(ASST_KEYS_PROP, keys);

  const base = asstBaseUrl_();
  return { id: entry.id, name: name, key: raw, url: base ? base + '?k=' + raw : '' };
}

function assistantRevokeKey(id) {
  asstRequireOwner_();
  asstSave_(ASST_KEYS_PROP, asstLoad_(ASST_KEYS_PROP, []).filter(k => k.id !== id));
  return true;
}

// ------------------------------------------------------------------ налаштування

function assistantGetConfig() {
  asstRequireOwner_();
  const cfg = asstLoad_(ASST_CONFIG_PROP, {});
  return {
    hasApiKey: !!cfg.apiKey,
    apiKeyMask: cfg.apiKey ? '…' + cfg.apiKey.slice(-4) : '',
    model: cfg.model || ASST_DEFAULT_MODEL,
    fallbackModel: cfg.fallbackModel === undefined ? ASST_FALLBACK_MODEL : cfg.fallbackModel,
    baseUrl: cfg.baseUrl || '',
    detectedUrl: controllerUrl_() || asstProps_().getProperty(ASST_URL_PROP) || '',
    defaults: { model: ASST_DEFAULT_MODEL, fallbackModel: ASST_FALLBACK_MODEL }
  };
}

// Порожній apiKey — лишити наявний
function assistantSaveConfig(c) {
  asstRequireOwner_();
  const cfg = asstLoad_(ASST_CONFIG_PROP, {});
  if (c.apiKey) cfg.apiKey = String(c.apiKey).trim();
  if (c.model !== undefined) cfg.model = String(c.model).trim();
  if (c.fallbackModel !== undefined) cfg.fallbackModel = String(c.fallbackModel).trim();
  if (c.baseUrl !== undefined) cfg.baseUrl = String(c.baseUrl).trim();
  asstSave_(ASST_CONFIG_PROP, cfg);
  return assistantGetConfig();
}

function assistantGetLog() {
  asstRequireOwner_();
  return asstLoad_(ASST_LOG_PROP, []).slice(-50).reverse();
}

function asstLog_(entry) {
  const log = asstLoad_(ASST_LOG_PROP, []);
  log.push(Object.assign({ t: new Date().toISOString() }, entry));
  while (log.length > ASST_LOG_MAX) log.shift();
  asstSave_(ASST_LOG_PROP, log);
}

// ------------------------------------------------------------------ дані будинку

function asstControllers_() {
  return asstLoad_('last_status', []);
}

// Усі застосунки всіх контролерів; name — з назвою контролера лише при збігу імен
function asstApps_() {
  const ctrls = asstControllers_();
  const apps = [];

  ctrls.forEach(c => {
    ((c.status && c.status.status) || []).forEach(a => {
      apps.push({
        ctrl: c.controllerId,
        ctrlName: c.name || c.controllerId,
        id: a.id,
        label: String(a.label || a.id),
        raw: a
      });
    });
  });

  const count = {};
  apps.forEach(a => { count[a.label.toLowerCase()] = (count[a.label.toLowerCase()] || 0) + 1; });
  apps.forEach(a => { a.name = count[a.label.toLowerCase()] > 1 ? a.ctrlName + ' / ' + a.label : a.label; });

  return apps;
}

function asstNorm_(s) {
  return String(s || '').toLowerCase().replace(/[«»"'’`]/g, '').replace(/\s+/g, ' ').trim();
}

// {app} або {error}
function asstFindApp_(query, apps) {
  const q = asstNorm_(query);
  if (!q) return { error: 'Не вказано застосунок.' };

  let hits = apps.filter(a => asstNorm_(a.name) === q || asstNorm_(a.label) === q);
  if (!hits.length) hits = apps.filter(a => asstNorm_(a.name).indexOf(q) >= 0 || q.indexOf(asstNorm_(a.label)) >= 0);

  if (hits.length === 1) return { app: hits[0] };

  const list = (hits.length ? hits : apps).map(a => '«' + a.name + '»').join(', ');
  return {
    error: hits.length
      ? 'Під «' + query + '» підходить кілька застосунків: ' + list + '. Уточни, який саме.'
      : 'Застосунку «' + query + '» немає. Є: ' + list + '.'
  };
}

function asstAgo_(iso) {
  if (!iso) return 'невідомо коли';
  const min = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (min < 1) return 'щойно';
  if (min < 60) return min + ' хв тому';
  const h = Math.round(min / 60);
  return h < 48 ? h + ' год тому' : Math.round(h / 24) + ' дн тому';
}

function asstStaleMin_(c) {
  return c.lastUpdate ? (Date.now() - new Date(c.lastUpdate).getTime()) / 60000 : Infinity;
}

const ASST_STATUS_TEXT = {
  OK: 'норма', WARN: 'увага', ALERT: 'тривога', ALARM: 'тривога',
  OFFLINE: 'немає зв\'язку з датчиком', UNKNOWN: 'невідомо'
};

// Людський опис стану з налаштувань тривоги застосунку (прошивка ≥ 1.1.54):
// тривога → alertText, норма → normalText. Значки на початку прибираємо.
function asstStateText_(r) {
  if (r.status === 'OFFLINE' || r.status === 'UNKNOWN') return '';
  const alarm = r.status === 'WARN' || r.status === 'ALERT' || r.status === 'ALARM';
  const t = alarm ? r.alertText : r.normalText;
  return t ? String(t).replace(/^[^0-9A-Za-zА-Яа-яІіЇїЄєҐґ]+/, '').trim() : '';
}

function asstAppLine_(a) {
  const r = a.raw;
  const parts = [];

  // є опис стану — він і є відповіддю («Двері двору відчинено»), без «увага, значення 1, межі»
  const state = r.enabled === false ? '' : asstStateText_(r);
  if (state) {
    parts.push(state + ((r.status === 'WARN' || r.status === 'ALERT') ? ' (потребує уваги)' : ''));
    if (r.control) parts.push('можна вмикати/вимикати');
    return '«' + a.name + '» — ' + parts.join('; ');
  }

  parts.push(r.enabled === false ? 'вимкнений' : (ASST_STATUS_TEXT[r.status] || String(r.status || '')));

  if (r.value !== undefined && r.value !== '--' && r.value !== '')
    parts.push('значення ' + r.value + (r.unit ? ' ' + r.unit : ''));

  const meta = (r.meta || [])
    .filter(m => m && m.name && m.val !== undefined && m.val !== '')
    .map(m => m.name + ': ' + m.val + (m.units ? ' ' + m.units : ''));
  if (meta.length) parts.push(meta.join(', '));

  if (r.control) parts.push('можна вмикати/вимикати');

  return '«' + a.name + '» — ' + parts.join('; ');
}

// Ключ значення застосунку для історії: власний key або перший key із meta
function asstHistoryKey_(a) {
  if (a.raw.key) return { key: a.raw.key, unit: a.raw.unit || '' };
  const m = (a.raw.meta || []).find(x => x && x.key);
  return m ? { key: m.key, unit: m.units || '' } : null;
}

// Розклад контролера: спершу непідтверджений save_scheduler з черги (новіший), далі знімок
function asstSchedule_(ctrlId) {
  const pending = loadCommandQueue().find(c =>
    c.status === 'pending' && c.type === 'save_scheduler' && c.controllerId === ctrlId);
  if (pending && pending.payload && pending.payload.events)
    return { events: JSON.parse(JSON.stringify(pending.payload.events)), pending: true };

  const c = asstControllers_().find(x => x.controllerId === ctrlId);
  return { events: ((c && c.scheduler && c.scheduler.events) || []).slice(), pending: false };
}

const ASST_DAYS = ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
const ASST_MONTHS = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня',
                     'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];

// «2026-10-22» → «22 жовтня 2026»
function asstDateUk_(iso) {
  const p = String(iso).split('-').map(Number);
  return p.length === 3 ? p[2] + ' ' + ASST_MONTHS[p[1] - 1] + ' ' + p[0] : String(iso);
}

function asstEventText_(e, appName) {
  const when = e.repeat === 'custom' && (e.days || []).length
    ? (e.days || []).slice().sort().map(d => ASST_DAYS[d]).join(', ')
    : 'щодня';
  const span = e.timeMode === 'duration'
    ? 'з ' + e.startTime + ' на ' + e.durationMinutes + ' хв'
    : 'з ' + e.startTime + ' до ' + e.endTime;
  return '#' + e.id + ' «' + appName + '»: ' + (e.startAction ? 'увімкнути ' : 'вимкнути ') +
         span + ', ' + when + (e.enabled === false ? ' (подію вимкнено)' : '');
}

// ------------------------------------------------------------------ інструменти

const ASST_TOOLS = [
  {
    name: 'get_status',
    description: 'Поточний стан будинку: усі застосунки (полив, зарядка, термостати, датчики) зі значеннями й станом. ' +
                 'Якщо вказано app — лише цей застосунок.',
    parameters: { type: 'object', properties: { app: { type: 'string', description: 'Назва застосунку (необов\'язково)' } } }
  },
  {
    name: 'get_problems',
    description: 'Що зараз не працює або потребує уваги: тривоги, датчики без зв\'язку, контролер не на зв\'язку, команди з помилкою.',
    parameters: { type: 'object', properties: {} }
  },
  {
    name: 'get_history',
    description: 'Історія значення застосунку (наприклад температури) за один день: мінімум, максимум, погодинні значення.',
    parameters: {
      type: 'object',
      properties: {
        app: { type: 'string', description: 'Назва застосунку' },
        date: { type: 'string', description: 'Дата РРРР-ММ-ДД; без неї — сьогодні' }
      },
      required: ['app']
    }
  },
  {
    name: 'control_app',
    description: 'Запропонувати увімкнути або вимкнути застосунок (полив, зарядку тощо). Людина підтвердить кнопкою — ' +
                 'до підтвердження нічого не виконується.',
    parameters: {
      type: 'object',
      properties: {
        app: { type: 'string', description: 'Назва застосунку' },
        action: { type: 'string', enum: ['on', 'off'] }
      },
      required: ['app', 'action']
    }
  },
  {
    name: 'get_schedule',
    description: 'Розклад: коли застосунки вмикаються й вимикаються автоматично. Якщо вказано app — лише його події.',
    parameters: { type: 'object', properties: { app: { type: 'string' } } }
  },
  {
    name: 'set_schedule',
    description: 'Запропонувати зміну розкладу застосунку: додати подію, змінити або видалити наявну (за event_id з get_schedule). ' +
                 'Людина підтвердить кнопкою. Час — ГГ:ХХ. Тривалість — або end, або duration_minutes.',
    parameters: {
      type: 'object',
      properties: {
        app: { type: 'string', description: 'Назва застосунку' },
        op: { type: 'string', enum: ['add', 'change', 'delete'] },
        event_id: { type: 'number', description: 'Для change/delete' },
        start: { type: 'string', description: 'Час увімкнення ГГ:ХХ' },
        end: { type: 'string', description: 'Час вимкнення ГГ:ХХ' },
        duration_minutes: { type: 'number', description: 'Скільки хвилин працювати' },
        days: { type: 'array', items: { type: 'integer' }, description: 'Дні тижня 0=нд…6=сб; порожньо — щодня' },
        enabled: { type: 'boolean' }
      },
      required: ['app', 'op']
    }
  },
  {
    name: 'get_commands',
    description: 'Чи виконано нещодавні команди (увімкнення, розклад): виконано / ще в черзі / помилка.',
    parameters: { type: 'object', properties: {} }
  },
  {
    name: 'get_guide',
    description: 'Інструкція для людей: як працює будинок і як зробити типові речі. Використовуй для питань «як…».',
    parameters: { type: 'object', properties: {} }
  }
];

const ASST_ACTION_TOOLS = { control_app: true, set_schedule: true };

// Інструмент читання → текст
function asstRunTool_(name, args) {
  const apps = asstApps_();

  if (name === 'get_status') {
    if (args.app) {
      const f = asstFindApp_(args.app, apps);
      return f.error || asstAppLine_(f.app);
    }
    const lines = [];
    asstControllers_().forEach(c => {
      lines.push('Дані контролера «' + (c.name || c.controllerId) + '» оновлено ' + asstAgo_(c.lastUpdate) + '.');
    });
    apps.forEach(a => lines.push('- ' + asstAppLine_(a)));
    return lines.join('\n') || 'Даних від контролера ще немає.';
  }

  if (name === 'get_problems') {
    const lines = [];
    asstControllers_().forEach(c => {
      if (asstStaleMin_(c) > ASST_STALE_MIN)
        lines.push('Контролер «' + (c.name || c.controllerId) + '» не виходив на зв\'язок ' + asstAgo_(c.lastUpdate) +
                   ' — дані можуть бути застарілими (немає інтернету чи живлення?).');
    });
    apps.forEach(a => {
      if (a.raw.enabled === false) return;
      if (a.raw.status && a.raw.status !== 'OK') lines.push('- ' + asstAppLine_(a));
    });
    loadCommandQueue().forEach(c => {
      if (c.status === 'error') lines.push('Команда ' + c.id + ' завершилась помилкою: ' + (c.lastError || ''));
      else if (Date.now() - c.created > ASST_STALE_MIN * 60000)
        lines.push('Команда ' + c.id + ' чекає в черзі вже ' + asstAgo_(new Date(c.created).toISOString()) + '.');
    });
    return lines.length ? lines.join('\n') : 'Проблем не видно: усе в нормі.';
  }

  if (name === 'get_history') {
    const f = asstFindApp_(args.app, apps);
    if (f.error) return f.error;
    const hk = asstHistoryKey_(f.app);
    if (!hk) return 'Для «' + f.app.name + '» історія не ведеться.';

    const date = /^\d{4}-\d{2}-\d{2}$/.test(args.date || '') ? args.date
      : Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
    const pts = getHistory(hk.key, date);
    if (!pts.length) return 'За ' + asstDateUk_(date) + ' для «' + f.app.name + '» записів немає.';

    const tz = Session.getScriptTimeZone();
    const hm = ts => Utilities.formatDate(new Date(ts * 1000), tz, 'HH:mm');
    let mn = pts[0], mx = pts[0];
    pts.forEach(p => { if (p.value < mn.value) mn = p; if (p.value > mx.value) mx = p; });

    const hourly = {};
    pts.forEach(p => { hourly[Utilities.formatDate(new Date(p.ts * 1000), tz, 'HH')] = p.value; });
    const u = hk.unit ? ' ' + hk.unit : '';

    return '«' + f.app.name + '» за ' + asstDateUk_(date) + ': мінімум ' + mn.value + u + ' о ' + hm(mn.ts) +
           ', максимум ' + mx.value + u + ' о ' + hm(mx.ts) + ', останнє ' + pts[pts.length - 1].value + u +
           ' о ' + hm(pts[pts.length - 1].ts) + '.\nПогодинно (останнє значення в годині): ' +
           Object.keys(hourly).sort().map(h => h + ':00 ' + hourly[h]).join('; ');
  }

  if (name === 'get_schedule') {
    let only = null;
    if (args.app) {
      const f = asstFindApp_(args.app, apps);
      if (f.error) return f.error;
      only = f.app;
    }
    const lines = [];
    const ctrlIds = only ? [only.ctrl] : asstControllers_().map(c => c.controllerId);

    ctrlIds.forEach(id => {
      const sch = asstSchedule_(id);
      sch.events.forEach(e => {
        const a = apps.find(x => x.ctrl === id && x.raw.control && String(x.raw.control) === String(e.controlKey));
        if (!a || (only && a !== only)) return;      // події без застосунку — не показуємо
        lines.push(asstEventText_(e, a.name));
      });
      if (sch.pending) lines.push('(Є зміни розкладу, які контролер ще не забрав — застосуються протягом хвилини.)');
    });
    return lines.length ? lines.join('\n') : (only ? 'Для «' + only.name + '» подій у розкладі немає.' : 'Розклад порожній.');
  }

  if (name === 'get_commands') {
    const queue = loadCommandQueue();
    const mine = asstLoad_(ASST_LOG_PROP, []).filter(l => l.cmdId &&
      Date.now() - new Date(l.t).getTime() < 24 * 3600000).slice(-10);
    if (!mine.length) return 'За добу через помічника команд не було.';
    return mine.map(l => {
      const q = queue.find(c => c.id === l.cmdId);
      const st = !q ? 'виконано' : q.status === 'error' ? 'помилка (' + (q.lastError || '') + ')' : 'ще в черзі';
      return l.text + ' — ' + st + ' (' + asstAgo_(l.t) + ', ' + l.who + ')';
    }).join('\n');
  }

  if (name === 'get_guide')
    return ASSISTANT_GUIDE;

  return 'Невідомий інструмент ' + name;
}

function asstTime_(s) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(s || '').trim());
  if (!m || +m[1] > 23 || +m[2] > 59) return null;
  return ('0' + m[1]).slice(-2) + ':' + m[2];
}

// Дія → {proposal} або {error}. Нічого не виконує.
function asstPropose_(name, args) {
  const apps = asstApps_();
  const f = asstFindApp_(args.app, apps);
  if (f.error) return { error: f.error };
  const a = f.app;

  if (name === 'control_app') {
    if (!a.raw.control) return { error: '«' + a.name + '» не вмикається вручну.' };
    const on = args.action === 'on';
    const p = {
      kind: 'control', ctrl: a.ctrl, control: a.raw.control, state: on ? 1 : 0,
      text: (on ? 'Увімкнути' : 'Вимкнути') + ' «' + a.name + '»'
    };
    if (!on && /^thermostat_/.test(a.id))
      p.warn = 'Вимкнення термостата: кімната перестане опалюватися.';
    return { proposal: p };
  }

  if (name === 'set_schedule') {
    if (!a.raw.control) return { error: '«' + a.name + '» не має керування — розклад для нього неможливий.' };

    const sch = asstSchedule_(a.ctrl);
    const events = sch.events;
    const op = args.op;
    let text;

    if (op === 'delete' || op === 'change') {
      const idx = events.findIndex(e => String(e.id) === String(args.event_id) &&
                                        String(e.controlKey) === String(a.raw.control));
      if (idx < 0) return { error: 'Подію #' + args.event_id + ' для «' + a.name + '» не знайдено — подивись get_schedule.' };

      if (op === 'delete') {
        text = 'Видалити з розкладу: ' + asstEventText_(events[idx], a.name);
        events.splice(idx, 1);
      } else {
        const e = events[idx];
        const err = asstApplyEventArgs_(e, args);
        if (err) return { error: err };
        text = 'Змінити розклад: ' + asstEventText_(e, a.name);
      }
    } else if (op === 'add') {
      const e = {
        id: Date.now(), name: a.label, controlKey: a.raw.control, controlLabel: a.label,
        startAction: 1, endAction: 0, enabled: true, repeat: 'daily', days: [],
        timeMode: 'end', startTime: '', endTime: '00:00', durationMinutes: 0
      };
      if (!args.start) return { error: 'Потрібен час увімкнення (start).' };
      if (!args.end && !args.duration_minutes) return { error: 'Потрібен час вимкнення (end) або тривалість (duration_minutes).' };
      const err = asstApplyEventArgs_(e, args);
      if (err) return { error: err };
      events.push(e);
      text = 'Додати в розклад: ' + asstEventText_(e, a.name);
    } else {
      return { error: 'Невідома операція ' + op };
    }

    return { proposal: { kind: 'schedule', ctrl: a.ctrl, events: events, text: text } };
  }

  return { error: 'Невідома дія ' + name };
}

function asstApplyEventArgs_(e, args) {
  if (args.start !== undefined) {
    const t = asstTime_(args.start);
    if (!t) return 'Неправильний час увімкнення: ' + args.start;
    e.startTime = t;
  }
  if (args.end !== undefined && args.end !== null && args.end !== '') {
    const t = asstTime_(args.end);
    if (!t) return 'Неправильний час вимкнення: ' + args.end;
    e.endTime = t; e.timeMode = 'end'; e.durationMinutes = 0;
  } else if (args.duration_minutes) {
    const d = Math.round(Number(args.duration_minutes));
    if (!(d > 0 && d <= 24 * 60)) return 'Тривалість має бути від 1 до 1440 хв.';
    e.durationMinutes = d; e.timeMode = 'duration'; e.endTime = '00:00';
  }
  if (Array.isArray(args.days)) {
    const days = args.days.map(Number).filter(d => d >= 0 && d <= 6);
    e.days = days; e.repeat = days.length && days.length < 7 ? 'custom' : 'daily';
    if (e.repeat === 'daily') e.days = [];
  }
  if (typeof args.enabled === 'boolean') e.enabled = args.enabled;
  return null;
}

// ------------------------------------------------------------------ модель

function asstSystemPrompt_(who) {
  const tz = Session.getScriptTimeZone();
  const now = Utilities.formatDate(new Date(), tz, "yyyy-MM-dd HH:mm, EEEE");
  const names = asstApps_().map(a => '«' + a.name + '»').join(', ');

  return [
    'Ти — помічник розумного будинку Cloudless. Говориш українською, коротко і простими словами, ' +
      'звертаєшся на «ви».',
    'Співрозмовник — ' + who + '; людина не знає, як влаштована система, тож не вживай технічних термінів ' +
      '(ключі, контролер, JSON, ідентифікатори), окрім номерів подій розкладу, якщо треба їх уточнити.',
    'Зараз ' + now + ' (' + tz + ').',
    'Застосунки будинку: ' + (names || 'немає даних') + '.',
    'Правила:',
    '1. Факти бери лише з інструментів. Не вигадуй значень і не обіцяй того, чого інструменти не вміють.',
    '2. Дії (control_app, set_schedule) ти лише пропонуєш: щойно ти викличеш інструмент, людина побачить ' +
      'кнопки «Так» / «Ні». Тому не питай дозволу текстом — одразу викликай інструмент з розумними значеннями ' +
      '(їх видно на кнопці). Не кажи «зроблено», доки людина не підтвердила; після підтвердження команда ' +
      'застосується протягом хвилини.',
    '3. Змінити межі термостатів чи інші налаштування застосунків ти поки не можеш — скажи, що це робиться ' +
      'на сторінці налаштувань будинку або через власника.',
    '4. На питання «як…» спершу подивись get_guide, а якщо дію можна виконати — запропонуй виконати її.',
    '5. Якщо не впевнений, про який застосунок мова, — перепитай.',
    '6. Пиши лише українською: жодних російських слів, дати — по-українському («22 жовтня»).',
    '7. Описуй стан словами, як він записаний («Мережа 220 В відключена», «Двері двору зачинено»), ' +
      'а не числами чи межами («значення 1», «межі -1…0»). «Немає зв\'язку з датчиком» — так і кажи.'
  ].join('\n');
}

function asstOpenAiTools_() {
  return ASST_TOOLS.map(t => ({ type: 'function', function: t }));
}

const ASST_MAX_MODEL_TRIES = 6;

// Безкоштовні моделі з підтримкою інструментів — зі списку OpenRouter (кеш 6 год).
// Безкоштовні канали то перевантажені (429), то зникають (404), тож одна запасна не рятує.
function asstFreeToolModels_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('asst_free_models');
  if (hit) return JSON.parse(hit);

  let ids = [];
  try {
    const res = UrlFetchApp.fetch('https://openrouter.ai/api/v1/models', { muteHttpExceptions: true });
    if (res.getResponseCode() === 200) {
      ids = (JSON.parse(res.getContentText()).data || [])
        .filter(m => /:free$/.test(m.id) && (m.supported_parameters || []).indexOf('tools') >= 0 &&
                     (m.context_length || 0) >= 100000)
        .sort((a, b) => (b.context_length || 0) - (a.context_length || 0))
        .map(m => m.id);
    }
  } catch (e) { /* без резерву */ }

  cache.put('asst_free_models', JSON.stringify(ids), 6 * 3600);
  return ids;
}

function asstModelList_(cfg) {
  const split = s => String(s || '').split(',').map(x => x.trim()).filter(x => x);
  const fb = cfg.fallbackModel === undefined ? ASST_FALLBACK_MODEL : cfg.fallbackModel;
  const list = split(cfg.model || ASST_DEFAULT_MODEL).concat(split(fb));

  // основна модель безкоштовна — резервом пробуємо інші безкоштовні
  if (/:free$/.test(list[0] || ''))
    asstFreeToolModels_().forEach(id => { if (list.indexOf(id) < 0) list.push(id); });

  // модель, що нещодавно відповіла, — першою (не витрачати спроби на перевантажену)
  const last = CacheService.getScriptCache().get('asst_last_model');
  if (last && list.indexOf(last) > 0) { list.splice(list.indexOf(last), 1); list.unshift(last); }

  return list.filter((m, i) => list.indexOf(m) === i).slice(0, ASST_MAX_MODEL_TRIES);
}

// Один запит до OpenRouter; при 429/404/5xx — наступна модель. {message} або {error}
function asstLlm_(cfg, messages) {
  const models = asstModelList_(cfg);

  const errs = [];
  for (const model of models) {
    const res = UrlFetchApp.fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'post',
      contentType: 'application/json',
      headers: { Authorization: 'Bearer ' + cfg.apiKey, 'X-Title': 'Cloudless' },
      payload: JSON.stringify({ model: model, messages: messages, tools: asstOpenAiTools_(), temperature: 0.2 }),
      muteHttpExceptions: true
    });

    const code = res.getResponseCode();
    let body = null;
    try { body = JSON.parse(res.getContentText()); } catch (e) { /* нижче */ }

    if (code === 200 && body && body.choices && body.choices[0]) {
      CacheService.getScriptCache().put('asst_last_model', model, 600);
      return { message: body.choices[0].message, model: model };
    }

    const be = (body && body.error) || {};
    const raw = be.metadata && (be.metadata.raw || be.metadata.provider_name) ? ' [' +
      String(be.metadata.provider_name || '') + ' ' + String(be.metadata.raw || '').slice(0, 200) + ']' : '';

    errs.push(code === 429 ? 'ліміт запитів вичерпано (' + model + ')'
      : code === 401 ? 'неправильний ключ OpenRouter'
      : code === 402 ? 'на рахунку OpenRouter закінчились кошти'
      : model + ': помилка ' + code + (be.message ? ' — ' + be.message : '') + raw);

    if (code === 401 || code === 402) break;   // запасна модель не допоможе
  }
  return { error: errs.join('; ') };
}

// ------------------------------------------------------------------ API чату

// messages: [{role:'user'|'assistant', content}] — з браузера
// → {reply, confirm?: {token, text, warn}} або {error}
function assistantChat(key, messages, debug) {
  const who = asstWho_(key);
  if (!who) return { error: 'Доступ закрито. Зверніться до власника будинку.' };

  const cfg = asstLoad_(ASST_CONFIG_PROP, {});
  if (!cfg.apiKey)
    return { reply: 'Помічник ще не налаштований: власнику треба вказати ключ OpenRouter на сторінці «Доступ».' };

  asstTouchKey_(key);

  const hist = (Array.isArray(messages) ? messages : [])
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content)
    .slice(-ASST_HISTORY_MAX)
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));

  if (!hist.length || hist[hist.length - 1].role !== 'user') return { error: 'Порожнє питання' };

  const msgs = [{ role: 'system', content: asstSystemPrompt_(who) }].concat(hist);
  const trace = [];
  const done = r => {
    if (debug) { r.trace = trace; }
    return r;
  };

  for (let step = 0; step < ASST_MAX_STEPS; step++) {
    const r = asstLlm_(cfg, msgs);
    if (r.error)
      return { reply: 'Не можу відповісти: ' + r.error + '. Спробуйте пізніше.' + (r.error.indexOf('ліміт') >= 0
        ? ' Безкоштовна модель має денний ліміт — власник може підключити платну.' : '') };

    const m = r.message;
    const calls = m.tool_calls || [];
    trace.push({ model: r.model });
    if (!calls.length) return done({ reply: (m.content || '').trim() || 'Не зрозумів питання — переформулюйте, будь ласка.' });

    msgs.push({ role: 'assistant', content: m.content || '', tool_calls: calls });

    for (const call of calls) {
      const name = call.function && call.function.name;
      let args = {};
      try { args = JSON.parse((call.function && call.function.arguments) || '{}') || {}; } catch (e) { args = {}; }

      if (ASST_ACTION_TOOLS[name]) {
        const p = asstPropose_(name, args);
        if (p.proposal) {
          const token = Utilities.getUuid();
          p.proposal.who = who;
          CacheService.getScriptCache().put('asst_' + token, JSON.stringify(p.proposal), ASST_PENDING_TTL);
          return done({
            reply: (m.content || '').trim(),
            confirm: { token: token, text: p.proposal.text, warn: p.proposal.warn || '' }
          });
        }
        msgs.push({ role: 'tool', tool_call_id: call.id, content: p.error });
        trace.push({ tool: name, args: args, out: p.error });
        continue;
      }

      let out;
      try { out = asstRunTool_(name, args); } catch (e) { out = 'Помилка: ' + e; }
      msgs.push({ role: 'tool', tool_call_id: call.id, content: String(out).slice(0, 6000) });
      trace.push({ tool: name, args: args, out: String(out).slice(0, 1500) });
    }
  }

  return done({ reply: 'Не вдалося знайти відповідь — спробуйте спитати інакше.' });
}

// Кнопка «Так» / «Ні» під запропонованою дією
function assistantConfirm(key, token, accept) {
  const who = asstWho_(key);
  if (!who) return { error: 'Доступ закрито.' };

  const cache = CacheService.getScriptCache();
  const raw = cache.get('asst_' + token);
  if (!raw) return { reply: 'Пропозиція застаріла — попросіть ще раз.' };
  cache.remove('asst_' + token);

  const p = JSON.parse(raw);
  if (p.who !== who) return { error: 'Цю дію пропонували іншій людині.' };

  if (!accept) {
    asstLog_({ who: who, text: p.text, result: 'скасовано' });
    return { reply: 'Скасовано, нічого не змінено.' };
  }

  let cmdId;
  if (p.kind === 'control') cmdId = queueControl(p.ctrl, p.control, { state: p.state });
  else if (p.kind === 'schedule') cmdId = queueSaveScheduler(p.ctrl, p.events);
  else return { error: 'Невідома дія' };

  asstLog_({ who: who, text: p.text, cmdId: cmdId });
  try {
    sendTelegram('🤖 ' + asstTgEscape_(who + ': ' + p.text));
  } catch (e) { /* сповіщення не критичне */ }

  return { reply: 'Готово: ' + p.text + '. Будинок застосує це протягом хвилини.', cmdId: cmdId };
}

// sendTelegram шле з parse_mode Markdown — екрануємо службові символи
function asstTgEscape_(s) {
  return String(s).replace(/([_*`\[])/g, '\\$1');
}

// JSON-API (doPost type: "assistant") — той самий чат для скриптів і перевірки
function assistantApi_(data) {
  if (data.type === 'assistant_confirm') return assistantConfirm(data.k, data.token, !!data.accept);
  return assistantChat(data.k, data.messages, !!data.debug);
}


// ===== assistantGuide.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
// Інструкція для людей, незнайомих із системою. Помічник віддає її моделі на питання «як…»
// (інструмент get_guide). Писати простою мовою, без технічних термінів.

const ASSISTANT_GUIDE = `
# Як влаштований будинок

Будинком керує контролер. Він сам вмикає й вимикає полив, зарядку машини, опалення кімнат
за налаштуваннями — кожна така автоматизація називається «застосунок» і має зрозумілу назву:
«Полив газону», «Зарядка 7 кВт», «Зал» (термостат кімнати) тощо.

Контролер раз на хвилину повідомляє стан у хмару й забирає звідти команди. Тому:
- стан у помічнику — за останню хвилину;
- команда, яку ви підтвердили, виконається протягом хвилини, не миттєво;
- якщо в будинку немає інтернету чи світла, помічник покаже, коли контролер востаннє був на зв'язку.

# Що можна зробити через помічника

## Увімкнути або вимкнути щось зараз
Скажіть, що увімкнути: «увімкни полив газону», «вимкни зарядку 7 кВт».
Помічник покаже кнопку «Так» — дія виконується лише після неї.
Увімкнений вручну полив або зарядка працюють, доки їх не вимкнуть (або доки не спрацює розклад).

## Розклад: щоб вмикалося само
Розклад — це події «увімкнути о … і вимкнути о … (або через стільки-то хвилин), щодня чи в певні дні».
Приклади:
- «Зарядку 7 кВт щоночі з 23:00 до 07:00» — нічний тариф дешевший, машина заряджається вночі.
- «Полив газону щодня о 6:00 на 30 хвилин».
- «Полив клумби в понеділок, середу й п'ятницю о 7:00 на 20 хвилин».
Можна подивитися розклад («що в розкладі для поливу?»), змінити час чи дні або видалити подію.
Подію можна тимчасово вимкнути, не видаляючи («вимкни нічну зарядку в розкладі»).

## Дізнатися, що відбувається
- «Що зараз у будинку?» — коротко про всі застосунки.
- «Яка температура в залі?», «Скільки заряду в машині?» — про один застосунок.
- «Щось не працює?» — тривоги, датчики без зв'язку, команди з помилкою.
- «Яка була температура в спальні вчора?» — історія за день: мінімум, максимум, погодинно.
- «Чи виконалась команда?» — що вже виконано, що ще чекає.

# Опалення кімнат (термостати)
Кожна кімната має свій термостат: коли в кімнаті холодніше за нижню межу, відкривається
клапан і вмикається котел; коли тепліше за верхню — вимикається. Вночі межі можуть бути нижчими.
Змінити межі (бажану температуру) через помічника поки не можна — це робиться на сторінці
налаштувань будинку або через власника.

# Тривоги
- «Стан мережі 220В» — чи є світло в будинку.
- «УЗО» — чи не вибило захисний автомат.
Якщо помічник показує тривогу — повідомте власника будинку.

# Чого помічник не робить
- не змінює налаштувань застосунків (межі температур, потужність тощо);
- не додає нові пристрої й застосунки;
- не перезапускає систему.
Для цього зверніться до власника будинку.
`;


// ===== assistantWeb.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
// Сторінка чату-помічника: GET /exec?k=<особистий ключ>.
// Розгортання анонімне (його ж використовує контролер), тож без дійсного ключа
// сторінка не віддається. Ключі видає власник на сторінці «Доступ» приватного інтерфейсу.

function chatPage_(e) {
  // адреса для посилань — з властивостей (deploy.js), див. controllerUrl_()
  const key = (e && e.parameter && e.parameter.k) || '';
  const who = asstWho_(key);

  if (!who) {
    return HtmlService.createHtmlOutput(
      '<meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<div style="font:16px/1.5 system-ui,sans-serif;padding:24px;max-width:420px;margin:auto">' +
      '<h2>🏠 Будинок</h2><p>Посилання недійсне або доступ відкликано.</p>' +
      '<p>Попросіть у власника будинку нове посилання.</p></div>')
      .setTitle('Будинок');
  }

  const t = bundleTemplate_('chat');
  t.key = key;
  t.who = who;
  t.I18N = i18nInlineForChat_();   // мова й словник чату (cloud/i18n.js)

  return t.evaluate()
    .setTitle('Будинок — помічник')
    .setFaviconUrl(DOMOVYK_ICON_URL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1')
    .addMetaTag('mobile-web-app-capable', 'yes')
    .addMetaTag('apple-mobile-web-app-capable', 'yes');
}


// ===== commands.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
const QUEUE_PROPERTY = "command_queue";

function delete_que()
{
  
PropertiesService.getScriptProperties().deleteProperty('command_queue');
//PropertiesService.getScriptProperties().deleteProperty('watchdog_alerts');


}

function loadCommandQueue() {

  const raw =
    PropertiesService
      .getScriptProperties()
      .getProperty(QUEUE_PROPERTY);

  if (!raw)
    return [];

  try {
    return JSON.parse(raw);
  }
  catch (e) {
    return [];
  }
}

function saveCommandQueue(queue) {

  PropertiesService
    .getScriptProperties()
    .setProperty(
      QUEUE_PROPERTY,
      JSON.stringify(queue)
    );
}

function enqueueCommand(type, payload, controllerId)
{
  const queue =
    loadCommandQueue();

  // save_settings/save_scheduler
  const existing =
    queue.find(cmd =>
      cmd.status === "pending" &&
      cmd.type === type &&
      cmd.controllerId === controllerId
    );

  if (
    existing &&
    (
      type === "save_settings" ||
      type === "save_scheduler"
    )
  )
  {
    existing.payload = payload;
    existing.created = Date.now();

    saveCommandQueue(queue);

    return existing.id;
  }

  // set_control
  if (
    type === "set_control" &&
    payload &&
    payload.key
  )
  {
    const existingControl =
      queue.find(cmd =>
        cmd.status === "pending" &&
        cmd.type === "set_control" &&
        cmd.controllerId === controllerId &&
        cmd.payload &&
        cmd.payload.key === payload.key
      );

    if (existingControl)
    {
      existingControl.payload = payload;
      existingControl.created = Date.now();

      saveCommandQueue(queue);

      return existingControl.id;
    }
  }

  // універсальна перевірка дубля
  const payloadJson =
    JSON.stringify(payload || {});

  const duplicate =
    queue.find(cmd =>
      cmd.status === "pending" &&
      cmd.type === type &&
      cmd.controllerId === controllerId &&
      JSON.stringify(cmd.payload || {}) === payloadJson
    );

  if (duplicate)
    return duplicate.id;

  const cmd = {
    id: "cmd_" + Date.now(),
    type: type,
    created: Date.now(),
    status: "pending",
    payload: payload,
    controllerId: controllerId
  };

  queue.push(cmd);

  saveCommandQueue(queue);

  return cmd.id;
}

function getPendingCommands() {

  const queue =
    loadCommandQueue();

  return queue.filter(
    c => c.status === "pending"
  );
}

function acknowledgeCommand(cmdId) {

  let queue =
    loadCommandQueue();

  queue = queue.filter(
    c => c.id !== cmdId
  );

  saveCommandQueue(queue);

  return true;
}

function queueSaveSettings(
  controllerId,
  settings
) {
  return enqueueCommand(
    
    "save_settings",
    settings,
    controllerId
  );
}

function queueSaveScheduler(
  controllerId,
  events
)
{
  return enqueueCommand(
    
    "save_scheduler",
    {
      events: events
    },
    controllerId
  );
}

// Контролер бере прогноз Open-Meteo по HTTP зі своєї IP і шле його в наступному
// знімку (поле forecast). urls — лише http://api.open-meteo.com/…, sig — підпис
// конфігурації масивів, контролер повертає його разом із відповідями.
// Одна команда в черзі: нова замінює payload попередньої
function queueFetchForecast(controllerId, urls, sig)
{
  // Попередні fetch_forecast цього контролера прибираємо в будь-якому статусі:
  // стара прошивка відповідає на невідому команду помилкою, і без цього
  // в черзі щогодини лишалась би ще одна
  const queue =
    loadCommandQueue().filter(cmd =>
      !(cmd.type === "fetch_forecast" && cmd.controllerId === controllerId)
    );

  saveCommandQueue(queue);

  return enqueueCommand("fetch_forecast", { urls: urls, sig: sig }, controllerId);
}

function queueControl(
  controllerId,
  controlKey,
  state
) {

  return enqueueCommand(
    "set_control",
    {
      key: controlKey,
      value: state
    },
    controllerId
  );
}

function queueRestartController(controllerId)
{
  return enqueueCommand(
    "restart",
    {},
    controllerId
  );
}

function acknowledgeCommands(ids)
{
  const props =
    PropertiesService.getScriptProperties();

  let queue =
    JSON.parse(
      props.getProperty("command_queue") || "[]"
    );

  queue = queue.filter(
    cmd => !ids.includes(cmd.id)
  );

  props.setProperty(
    "command_queue",
    JSON.stringify(queue)
  );
}

// ===== customAppApi.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
// ============================================================
// Вікно для конструктора додатків (окремий проєкт «Domovyk — конструктор»,
// apps-script/domovyk/runner/). Код користувача виконується ТАМ, а не тут: у цього
// проєкту — секрети (Telegram, SmartESS, ключі), у виконавця — лише свій ключ.
//
// Два запити на прохід виконавця (POST на розгортання контролера, type "custom_app_runner"):
//   op "tick"   — увімкнені додатки конструктора, їхній стан, значення й керування контролерів;
//   op "commit" — результати: стан, статус картки, команди реле, повідомлення в Telegram.
// Кожну дію перевіряємо: додаток увімкнений і справді «custom_app», керування існує, ліміти.
// Ключ — SHA-256 у властивостях (майстер «Налаштувати», крок «Конструктор»).
// ============================================================

const RUNNER_KEY_HASH_PROP = "runner_key_sha256";
const RUNNER_MAX_ACTIONS = 50;      // дій за один прохід
const RUNNER_MAX_TG = 1000;         // символів у повідомленні Telegram
const RUNNER_MAX_STATE = 8000;      // символів JSON стану одного додатка

function runnerOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function customAppRunnerApi_(data) {
  const want = PropertiesService.getScriptProperties().getProperty(RUNNER_KEY_HASH_PROP);
  if (!want || sha256Hex_(String(data.key || "")) !== want)
    return runnerOut_({ result: "error", message: "bad runner key" });

  if (data.op === "tick") return runnerOut_(runnerTick_());
  if (data.op === "commit") return runnerOut_(runnerCommit_(data.actions));
  return runnerOut_({ result: "error", message: "unknown op" });
}

function runnerTick_() {
  registerCustomAppType();
  const instances = getEnabledInstancesForAllControllers(CUSTOM_APP_ID);
  const ids = [...new Set(instances.map(i => i.controllerId))];
  return {
    result: "ok",
    instances: instances.map(i => Object.assign({}, i, {
      state: getInstanceState(CUSTOM_APP_ID, i.controllerId, i.id)
    })),
    controllers: ids.map(id => ({
      id: id,
      values: getValuesList(id),
      controls: getControlsListForEnergy(id)
    }))
  };
}

function runnerCommit_(actions) {
  if (!Array.isArray(actions)) return { result: "error", message: "actions" };
  if (actions.length > RUNNER_MAX_ACTIONS) actions = actions.slice(0, RUNNER_MAX_ACTIONS);

  // дозволені додатки: лише увімкнені custom_app — за ключем controllerId/instanceId
  const enabled = {};
  getEnabledInstancesForAllControllers(CUSTOM_APP_ID).forEach(i => { enabled[i.controllerId + "/" + i.id] = i; });
  const controlsOf = {};
  const done = [], rejected = [];

  actions.forEach((a, n) => {
    const inst = a && enabled[a.controllerId + "/" + a.instanceId];
    if (!inst) { rejected.push(n + ": додаток не знайдено або вимкнено"); return; }

    switch (a.t) {
      case "state": {
        const json = JSON.stringify(a.state === undefined ? null : a.state);
        if (json.length > RUNNER_MAX_STATE) { rejected.push(n + ": стан завеликий"); return; }
        saveInstanceState(CUSTOM_APP_ID, inst.controllerId, inst.id, JSON.parse(json));
        break;
      }
      case "status":
        publishInstanceStatus(CUSTOM_APP_ID, inst.controllerId, inst, a.status || {});
        break;
      case "control": {
        const list = controlsOf[inst.controllerId] ||
                     (controlsOf[inst.controllerId] = getControlsListForEnergy(inst.controllerId));
        if (!list.some(c => String(c.key) === String(a.key))) { rejected.push(n + ": немає керування " + a.key); return; }
        const v = a.value;
        const value = v !== null && typeof v === "object" ? v : { state: Number(v) || 0 };
        queueControl(inst.controllerId, a.key, value);
        break;
      }
      case "telegram":
        sendTelegram(String(a.text || "").slice(0, RUNNER_MAX_TG));
        break;
      default:
        rejected.push(n + ": невідома дія " + a.t);
        return;
    }
    done.push(n);
  });

  return { result: "ok", done: done.length, rejected: rejected };
}


// ===== data.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
function testGetStatus()
{
  Logger.log(JSON.stringify(getStatus()));
  Logger.log(getWeatherController());

}

function getHistorySheet() {
  //throw new Error("Get hisory sheet entered");
  const props =
    PropertiesService.getScriptProperties();

  let spreadsheetId =
    props.getProperty("history_sheet_id");

  let ss;

  //--------------------------------------------------
  // Перше створення Spreadsheet
  //--------------------------------------------------

  if (!spreadsheetId) {
    ss =
      SpreadsheetApp.create(
        "SmartHome History"
      );

    spreadsheetId =
      ss.getId();

    props.setProperty(
      "history_sheet_id",
      spreadsheetId
    );

    props.setProperty(
      "history_sheet_url",
      ss.getUrl()
    );

    let sheet =
      ss.getSheets()[0];

    sheet.setName("History");

    sheet.appendRow([
      "Timestamp",
      "Controller",
      "Key",
      "Label",
      "Value",
      "Unit"
    ]);

    sheet
      .getRange(1, 1, 1, 6)
      .setFontWeight("bold");

    sheet.setFrozenRows(1);

    Logger.log(
      "History spreadsheet created: " +
      ss.getUrl()
    );

    return sheet;
  }

  //--------------------------------------------------
  // Відкриваємо існуючу таблицю
  //--------------------------------------------------

  ss =
    SpreadsheetApp.openById(
      spreadsheetId
    );

  let sheet =
    ss.getSheetByName("History");

  //--------------------------------------------------
  // Якщо лист видалили
  //--------------------------------------------------

  if (!sheet) {
    sheet =
      ss.insertSheet("History");

    sheet.appendRow([
      "Timestamp",
      "Controller",
      "Key",
      "Label",
      "Value",
      "Unit"
    ]);

    sheet
      .getRange(1, 1, 1, 6)
      .setFontWeight("bold");

    sheet.setFrozenRows(1);
  }

  // Зайві порожні стовпці (новий аркуш має 26) теж рахуються в ліміт клітинок файлу —
  // 2026-11-16 на 769 тис. рядків × 26 запис зупинився. Даних — лише 6 стовпців
  const maxCols = sheet.getMaxColumns();
  if (maxCols > 6)
    sheet.deleteColumns(7, maxCols - 6);

  return sheet;
}

function shouldSaveHistory(
  cache,
  controllerId,
  key,
  value,
  unit,
  ts,
  historyRules) {
  const cacheKey =
    controllerId + ":" + key;

  const prevText =
    cache.get(cacheKey);

  const now =
    Math.floor(
      ts.getTime() / 1000
    );

  //--------------------------------------------------
  // Перший запис
  //--------------------------------------------------

  if (!prevText) {
    cache.put(
      cacheKey,
      JSON.stringify({
        value: value,
        ts: now
      }),
      21600      // 6 годин
    );

    return true;
  }

  const prev =
    JSON.parse(prevText);

  //--------------------------------------------------
  // Для дискретних параметрів
  //--------------------------------------------------

  if (!unit) {
    if (String(prev.value) === String(value))
      return false;

    cache.put(
      cacheKey,
      JSON.stringify({
        value: value,
        ts: now
      }),
      21600
    );

    return true;
  }

  //--------------------------------------------------
  // Аналогові параметри
  //--------------------------------------------------

  const rule =
    historyRules[unit];

  if (!rule) {
    cache.put(
      cacheKey,
      JSON.stringify({
        value: value,
        ts: now
      }),
      21600
    );

    return true;
  }

  const delta =
    Math.abs(
      Number(value) -
      Number(prev.value)
    );

  const elapsed =
    now - prev.ts;

  if (
    delta >= rule.threshold ||
    elapsed >= rule.period
  ) {
    cache.put(
      cacheKey,
      JSON.stringify({
        value: value,
        ts: now
      }),
      21600
    );

    return true;
  }

  return false;
}

function saveHistory(data)
{
  const sheet =
    getHistorySheet();

  const rows = [];

  const cache =
    CacheService.getScriptCache();

  const historyRules =
  {
    "°C": { period: 300, threshold: 0.2 },
    "%":  { period: 300, threshold: 1 },
    "В":  { period: 60,  threshold: 1 },
    "Вт": { period: 60,  threshold: 20 },
    "кВт":{ period: 60,  threshold: 0.02 }
  };

  //--------------------------------------------------
  // Час контролера
  //--------------------------------------------------

  const ts =
    data.status &&
    data.status.localtime &&
    data.status.localtime.iso
      ? new Date(
          data.status.localtime.iso.replace(" ","T")
        )
      : new Date();

  const controllerId =
    data.controllerId || "";

  //--------------------------------------------------
  // values[]
  //--------------------------------------------------

  if (
    data.values &&
    data.values.values
  )
  {
    data.values.values.forEach(v =>
    {
      if (v.valid !== true)
        return;

      if (
        shouldSaveHistory(
          cache,
          controllerId,
          v.key,
          v.value,
          "",
          ts,
          historyRules
        )
      )
      {
        rows.push([
          ts,
          controllerId,
          v.key,
          v.label || "",
          v.value,
          ""
        ]);
      }
    });
  }

  //--------------------------------------------------
  // status[]
  //--------------------------------------------------

  if (
    data.status &&
    data.status.status
  )
  {
    data.status.status.forEach(s =>
    {
      if (
        s.key === undefined ||
        s.value === undefined
      )
      {
        return;
      }

      if (
        shouldSaveHistory(
          cache,
          controllerId,
          s.key,
          s.value,
          s.unit || "",
          ts,
          historyRules
        )
      )
      {
        rows.push([
          ts,
          controllerId,
          s.key,
          s.label || "",
          s.value,
          s.unit || ""
        ]);
      }
    });
  }

  //--------------------------------------------------
  // Запис у таблицю
  //--------------------------------------------------

  if (rows.length)
  {
    sheet
      .getRange(
        sheet.getLastRow() + 1,
        1,
        rows.length,
        6
      )
      .setValues(rows);
  }
}

// --------------------------------------------------
// Історія: робочий файл — останні N днів; старше — у місячних файлах архіву
// --------------------------------------------------
// Таблиця Google має ліміт клітинок на файл: «SmartHome History» за 4 місяці (≈6 тис. рядків
// на добу) уперся в нього 2026-11-16, і запис зупинився. Тепер щогодини archiveHistory()
// переносить рядки, старші за history_keep_days (60), у файли «SmartHome History РРРР-ММ»
// (тека «SmartHome History — архів»): спершу копія, потім видалення з робочого.
// getHistory() читає робочий файл з кінця шматками — лише до потрібної дати; старші дати —
// з місячного файлу архіву.

const HISTORY_KEEP_DAYS_DEFAULT = 60;
const HISTORY_ARCHIVE_PROP = "history_archive_files";   // {"2026-07": fileId}
const HISTORY_ARCHIVE_FOLDER = "SmartHome History — архів";
const HISTORY_CHUNK = 20000;                             // рядків за одне читання
const HISTORY_HEADER = ["Timestamp", "Controller", "Key", "Label", "Value", "Unit"];

function historyKeepDays_() {
  const v = Number(PropertiesService.getScriptProperties().getProperty("history_keep_days"));
  return v >= 7 ? v : HISTORY_KEEP_DAYS_DEFAULT;
}

function getHistoryKeepDays() {
  return historyKeepDays_();
}

function setHistoryKeepDays(days) {
  const v = Math.round(Number(days));
  if (!(v >= 7 && v <= 365)) throw new Error("від 7 до 365 днів");
  PropertiesService.getScriptProperties().setProperty("history_keep_days", String(v));
  return v;
}

// Місячний файл архіву; create — створити, якщо ще немає
function historyArchiveSheet_(month, create) {
  const props = PropertiesService.getScriptProperties();
  const map = JSON.parse(props.getProperty(HISTORY_ARCHIVE_PROP) || "{}");

  if (map[month]) {
    try {
      return SpreadsheetApp.openById(map[month]).getSheetByName("History");
    } catch (e) {
      if (!create) return null;   // файл видалили — створимо заново
    }
  }
  if (!create) return null;

  const folders = DriveApp.getFoldersByName(HISTORY_ARCHIVE_FOLDER);
  const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(HISTORY_ARCHIVE_FOLDER);

  const ss = SpreadsheetApp.create("SmartHome History " + month);
  DriveApp.getFileById(ss.getId()).moveTo(folder);

  const sheet = ss.getSheets()[0];
  sheet.setName("History");
  sheet.getRange(1, 1, 1, 6).setValues([HISTORY_HEADER]).setFontWeight("bold");
  sheet.setFrozenRows(1);
  sheet.deleteColumns(7, sheet.getMaxColumns() - 6);

  map[month] = ss.getId();
  props.setProperty(HISTORY_ARCHIVE_PROP, JSON.stringify(map));
  return sheet;
}

// Перелік місячних файлів архіву (для сторінки налаштувань)
function getHistoryArchiveList() {
  const map = JSON.parse(PropertiesService.getScriptProperties().getProperty(HISTORY_ARCHIVE_PROP) || "{}");
  return Object.keys(map).sort().map(m => ({ month: m, url: "https://docs.google.com/spreadsheets/d/" + map[m] }));
}

// Щогодини (тригер installHistoryArchiveTrigger): старі рядки — в архів. Не довше ~4 хв за раз:
// перший прогін (місяці історії) розтягнеться на кілька годин, далі — секунди
function archiveHistory() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;

  try {
    const sheet = getHistorySheet();
    const cutoff = new Date();
    cutoff.setHours(0, 0, 0, 0);
    cutoff.setDate(cutoff.getDate() - historyKeepDays_());

    const tz = Session.getScriptTimeZone();
    const t0 = Date.now();

    while (Date.now() - t0 < 4 * 60000) {
      const last = sheet.getLastRow();
      if (last < 2) break;

      const n = Math.min(HISTORY_CHUNK, last - 1);
      const vals = sheet.getRange(2, 1, n, 6).getValues();

      // рядки йдуть за часом — старі на початку (порожні рядки без дати теж прибираємо)
      let k = 0;
      while (k < vals.length && (!(vals[k][0] instanceof Date) || vals[k][0] < cutoff)) k++;
      if (!k) break;

      const byMonth = {};
      for (let i = 0; i < k; i++) {
        const ts = vals[i][0];
        if (!(ts instanceof Date)) continue;
        const m = Utilities.formatDate(ts, tz, "yyyy-MM");
        (byMonth[m] = byMonth[m] || []).push(vals[i]);
      }

      Object.keys(byMonth).forEach(m => {
        const arch = historyArchiveSheet_(m, true);
        const rows = byMonth[m];
        arch.getRange(arch.getLastRow() + 1, 1, rows.length, 6).setValues(rows);
      });
      SpreadsheetApp.flush();

      // копія записана — лише тепер видаляємо з робочого файлу
      sheet.deleteRows(2, k);

      if (k < n) break;
    }
  } finally {
    lock.releaseLock();
  }
}

function installHistoryArchiveTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === "archiveHistory")
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("archiveHistory").timeBased().everyHours(1).create();
}

// Точки ключа за день з одного аркуша — з кінця, шматками, поки не дійдемо до дня раніше.
// reachedStart — дійшли до першого рядка аркуша, а день ще не почався (може бути в архіві)
function historyScan_(sheet, key, day, nextDay) {
  const result = [];
  let end = sheet.getLastRow();
  let reachedStart = false;

  while (end >= 2) {
    const start = Math.max(2, end - HISTORY_CHUNK + 1);
    const vals = sheet.getRange(start, 1, end - start + 1, 5).getValues();
    let earlier = false;

    for (let i = vals.length - 1; i >= 0; i--) {
      const ts = vals[i][0];
      if (!(ts instanceof Date)) continue;
      if (ts < day) { earlier = true; break; }
      if (ts >= nextDay || String(vals[i][2]) !== String(key)) continue;
      result.push({ ts: ts.getTime() / 1000, value: Number(vals[i][4]) });
    }

    if (earlier) break;
    if (start === 2) reachedStart = true;
    end = start - 1;
  }

  return { points: result.reverse(), reachedStart: reachedStart };
}

function getHistory(key, dateStr)
{
  const day = dateStr ? new Date(dateStr) : new Date();
  day.setHours(0, 0, 0, 0);

  const nextDay = new Date(day);
  nextDay.setDate(nextDay.getDate() + 1);

  const work = historyScan_(getHistorySheet(), key, day, nextDay);
  if (work.points.length || !work.reachedStart)
    return work.points;

  // у робочому файлі такого дня вже немає — місячний файл архіву
  const arch = historyArchiveSheet_(Utilities.formatDate(day, Session.getScriptTimeZone(), "yyyy-MM"), false);
  return arch ? historyScan_(arch, key, day, nextDay).points : [];
}

    function test1() {

      Logger.log(getSettingsData("AA:BB:CC:DD:EE:FF"));
    }
    function getSettingsData(controllerId) {
      const json =
        PropertiesService
          .getScriptProperties()
          .getProperty("last_status");

      if (!json) {
        return {
          night_start: 23,
          night_end: 8,
          lat: 0,
          lon: 0
        };
      }

      const controllers =
        JSON.parse(json);

      const controller =
        controllers.find(
          c => c.controllerId === controllerId
        );

      if (!controller) {
        return {
          night_start: 23,
          night_end: 8,
          lat: 0,
          lon: 0
        };
      }

      return {
        night_start:
          controller?.status?.localtime?.night_start ?? 23,

        night_end:
          controller?.status?.localtime?.night_end ?? 8,

        lat:
          controller?.status?.localtime?.lat ?? 0,

        lon:
          controller?.status?.localtime?.lon ?? 0
      };
    }

    function getSchedulerData(controllerId) {
      const json =
        PropertiesService
          .getScriptProperties()
          .getProperty("last_status");

      if (!json) {
        return {
          controls: [],
          events: []
        };
      }

      const controllers =
        JSON.parse(json);

      const controller =
        controllers.find(
          c => c.controllerId === controllerId
        );

      if (!controller) {
        return {
          controls: [],
          events: []
        };
      }

      return {
        controls:
          controller.controls?.controls || [],

        // термостати з заданою температурою (S3 з 2.0.1: у стані є base) — для події «Задана температура»
        thermos:
          (controller.status?.status || [])
            .filter(a => a.base !== undefined)
            .map(a => ({ id: a.id, label: a.label || a.id })),

        events:
          controller.scheduler?.events || []
      };
    }

    function getStatus() {
      const props =
        PropertiesService.getScriptProperties();

      const json =
        props.getProperty("last_status");

      if (!json)
        return [];

      const controllers =
        JSON.parse(json);

      const result = controllers.map(c => ({
        fwVersion: c.fwVersion,
        controllerId: c.controllerId,
        name: c.name || c.controllerId,
        // хвилин від останнього знімка: дешборд сірить застосунки контролера, що замовк
        ageMin: c.lastUpdate ? Math.round((Date.now() - new Date(c.lastUpdate).getTime()) / 60000) : null,
        localtime: c.status?.localtime || {},
        status: c.status?.status || []
      }));


  result.push({
    fwVersion: "",
    controllerId: "cloud",
    localtime: {},
    status: getCloudStatus()
  });

return result;
    }

    function getWeatherController() {
      const props =
        PropertiesService.getScriptProperties();

      const json =
        props.getProperty("last_status");

      if (!json)
        return null;

      const controllers =
        JSON.parse(json);

      return controllers.find(c =>
        c &&
        c.status &&
        c.status.localtime &&
        typeof c.status.localtime.lat === "number" &&
        typeof c.status.localtime.lon === "number" &&
        c.status.localtime.lat !== 0 &&
        c.status.localtime.lon !== 0
      ) || null;
    }

    function getWeatherConfig() {
      const controller =
        getWeatherController();

      if (!controller) {
        return {
          error: "weather config not found"
        };
      }

      return {
        controllerId:
          controller.controllerId,

        // погодинний прогноз сонця енергоменеджера — рядок під температурою у віджеті погоди
        solar:
          solarHourlyForPage(controller.controllerId),

        lat:
          controller.status.localtime.lat,

        lon:
          controller.status.localtime.lon
      };
    }

    // «Забути контролер» (налаштування): знімок, прогноз і тривогу watchdog. Контролер, що ще працює,
    // з'явиться знову з наступним знімком — тож кнопка безпечна й для живого
    function forgetController(id) {
      const lock = LockService.getScriptLock();
      lock.waitLock(10000);
      try {
        const props = PropertiesService.getScriptProperties();
        const list = JSON.parse(props.getProperty("last_status") || "[]");
        const rest = list.filter(c => c.controllerId !== id);
        props.setProperty("last_status", JSON.stringify(rest));
        props.deleteProperty(CONTROLLER_FORECAST_PREFIX + id);
        const alerts = JSON.parse(props.getProperty("watchdog_alerts") || "{}");
        delete alerts[id];
        props.setProperty("watchdog_alerts", JSON.stringify(alerts));
        return list.length - rest.length;
      } finally {
        lock.releaseLock();
      }
    }

    function getControllers() {
      const json =
        PropertiesService
          .getScriptProperties()
          .getProperty("last_status");

      if (!json)
        return [];

      return JSON.parse(json).map(c => ({
        id: c.controllerId,
        name: c.name || c.controllerId,
        fwVersion: c.fwVersion,
        // хвилин від останнього знімка: у списку й «Забути контролер» видно, який мовчить
        ageMin: c.lastUpdate ? Math.round((Date.now() - new Date(c.lastUpdate).getTime()) / 60000) : null
      }));
    }


// ===== energyManager.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
// ============================================================
// Енергоменеджер: рішення про зарядку домашньої батареї від
// мережі на основі SOC, середнього споживання та прогнозу сонця
// (Open-Meteo, радіація на площину кожного масиву панелей).
//
// Одноразове налаштування після clasp push:
//   виконати installEnergyManagerTrigger() вручну в редакторі
//   Apps Script (створює time-driven тригер energyManagerTick).
// ============================================================

const ENERGY_APP_ID = "energy_manager";

const ENERGY_CONFIG_PROPERTY = "energy_manager_config"; // legacy, лише для міграції
const ENERGY_STATE_PROPERTY  = "energy_manager_state";

const ENERGY_DEFAULTS = {
  batteryCapacityKWh: 12,
  targetSocPercent:   90,
  reserveSocPercent:  30,    // нижче цього SOC батарея не має опускатися (запас на відключення)
  performanceRatio:   0.8,   // втрати інвертора, нагрів панелей, дроти
  defaultTilt:        35,    // масив за замовчуванням, поки геометрію не задано
  defaultAzimuth:     180,   // за компасом: 180° — південь
  reportLeadHours:    1.5,   // щоденне рішення — за 1,5 год до нічного тарифу (21:30)
  morningLeadHours:   0.5,   // ранковий звіт «прогноз vs факт» — через 0,5 год після ночі (08:30)
  fullSocPercent:     98,    // SOC, з якого батарея «повна» і генерацію могло бути обмежено
  immediateTriggerPercent: 3,  // негайний заряд — лише коли прогноз до ночі нижче резерву більше ніж на 3 %
  immediateMarginPercent:  5,  // і лише до SOC, з яким прогноз до ночі на 5 % вище резерву (не вище цілі)
  // Гроші й обережність (аналіз листопада 2026: денні закупівлі — 39 % витрат на мережу, хоча повна
  // зранку батарея майже завжди покривала б день; прогноз сонця з поправкою помилявся на ±47 %)
  tariffDay:          5.12,  // грн/кВт·год, денний тариф
  tariffNight:        2.56,  // грн/кВт·год, нічний тариф
  roundTrip:          0.88,  // ККД заряд → розряд батареї
  hardReservePercent: 20,    // аварійний резерв: удень заряджаємо від мережі, лише якщо впадемо нижче
  pessimisticQuantile: 0.2,  // нічний заряд плануємо за «гіршим днем з 5» (факт / прогноз з поправкою)
  pessimisticDefault: 0.5,   // поки днів для оцінки менше pessimisticMinDays
  pessimisticMinDays: 5,
  cloudyPercent:      60     // середня хмарність дня з прогнозу: від цього — «хмарний» набір поправок
};

// Фіксований id «своєї» події в scheduler.json. Має влазити в int32: більші
// числа ArduinoJson на контролері зберігає як float (7 значущих цифр) —
// 900000000001 поверталось як 900000000000, подія не впізнавалась і щовечора
// додавалась нова (дублікати «Нічна зарядка (енергоменеджер)»)
const ENERGY_NIGHT_EVENT_ID = 900000001;
const ENERGY_NIGHT_EVENT_LEGACY_IDS = [900000000001, 900000000000];
const ENERGY_NIGHT_EVENT_NAME = "Нічна зарядка (енергоменеджер)";

// Формат команди реле: payload.value = { state } (так його читає контролер).
// Зберігається в стані — за ним видно, чи останню команду вже слали правильно
const ENERGY_CONTROL_PAYLOAD = "state_obj";

// --------------------------------------------------
// Реєстрація в магазині застосунків
// --------------------------------------------------

function registerEnergyManagerApp() {
  registerApp({
    id: ENERGY_APP_ID,
    name: "Енергоменеджер",
    icon: "fa-bolt",
    defaultView: "card",   // картка з SOC, генерацією, споживанням і прогнозом
    singleton: true,
    hasCustomUI: true,
    customPage: "energy"
    // driveFileId навмисно не передаємо — застосунок вбудований
    // прямо в бібліотеку cloudless, а не лежить окремим файлом
    // у папці магазину.
  });
}

// --------------------------------------------------
// Одноразова міграція старого формату конфігу
// (energy_manager_config: { [controllerId]: cfg }) у generic
// сховище інстансів магазину застосунків (appStore.js).
// --------------------------------------------------

function migrateLegacyEnergyConfig_() {

  const props = PropertiesService.getScriptProperties();

  const legacyJson = props.getProperty(ENERGY_CONFIG_PROPERTY);

  if (!legacyJson)
    return;

  let legacyConfigs;

  try {
    legacyConfigs = JSON.parse(legacyJson);
  } catch (e) {
    props.deleteProperty(ENERGY_CONFIG_PROPERTY);
    return;
  }

  Object.keys(legacyConfigs).forEach(controllerId => {

    const alreadyMigrated =
      getAppInstances(ENERGY_APP_ID, controllerId).length > 0;

    if (alreadyMigrated)
      return;

    saveAppInstance(
      ENERGY_APP_ID,
      controllerId,
      Object.assign({ id: "default" }, legacyConfigs[controllerId])
    );
  });

  props.deleteProperty(ENERGY_CONFIG_PROPERTY);
}

// --------------------------------------------------
// Конфігурація (per controllerId, інстанс id:"default")
// --------------------------------------------------

function getEnergyConfig(controllerId) {

  registerEnergyManagerApp();
  migrateLegacyEnergyConfig_();

  const existing =
    getAppInstances(ENERGY_APP_ID, controllerId)
      .find(i => i.id === "default") || {};

  return Object.assign(
    {
      controllerId: controllerId,
      id: "default",
      enabled: false,
      socKey: null,
      controlKey: null,
      batteryCapacityKWh: ENERGY_DEFAULTS.batteryCapacityKWh,
      avgConsumptionKW: null,
      solarDesignPowerW: null,   // legacy: використовується, лише поки solarArrays порожній
      solarArrays: [],           // [{ powerW, tilt, azimuth }], азимут за компасом
      targetSocPercent: ENERGY_DEFAULTS.targetSocPercent,
      reserveSocPercent: ENERGY_DEFAULTS.reserveSocPercent,
      fullSocPercent: ENERGY_DEFAULTS.fullSocPercent,
      tariffDay: ENERGY_DEFAULTS.tariffDay,
      tariffNight: ENERGY_DEFAULTS.tariffNight,
      hardReservePercent: ENERGY_DEFAULTS.hardReservePercent
    },
    existing
  );
}

function saveEnergyConfig(controllerId, config) {

  const merged =
    Object.assign(
      getEnergyConfig(controllerId),
      config,
      { id: "default", controllerId: controllerId }
    );

  saveAppInstance(ENERGY_APP_ID, controllerId, merged);

  if (!merged.enabled) {
    retractInstanceStatus(ENERGY_APP_ID, controllerId, "default");
  }

  return merged;
}

// --------------------------------------------------
// Стан (останнє прийняте рішення, per controllerId)
// --------------------------------------------------

function getEnergyStates() {
  const json =
    PropertiesService
      .getScriptProperties()
      .getProperty(ENERGY_STATE_PROPERTY);

  if (!json)
    return {};

  try {
    return JSON.parse(json);
  } catch (e) {
    return {};
  }
}

function saveEnergyStates(states) {
  PropertiesService
    .getScriptProperties()
    .setProperty(
      ENERGY_STATE_PROPERTY,
      JSON.stringify(states)
    );
}

function getEnergyStatus(controllerId) {
  return getEnergyStates()[controllerId] || null;
}

// --------------------------------------------------
// Дані контролера — доступні values/controls для UI вибору
// --------------------------------------------------

function getValuesList(controllerId) {
  const json =
    PropertiesService
      .getScriptProperties()
      .getProperty("last_status");

  if (!json)
    return [];

  const controllers = JSON.parse(json);

  const controller =
    controllers.find(c => c.controllerId === controllerId);

  if (!controller || !controller.values || !controller.values.values)
    return [];

  return controller.values.values.map(v => ({
    key: v.key,
    label: v.label,
    value: v.value,
    valid: v.valid
  }));
}

function getControlsListForEnergy(controllerId) {
  return getSchedulerData(controllerId).controls || [];
}

// --------------------------------------------------
// Прогноз сонця — Open-Meteo: радіація на площину кожного масиву
// з урахуванням хмарності, нахилу й орієнтації
// --------------------------------------------------

// Масиви з налаштувань. Якщо їх не задано — один умовний масив
// потужністю solarDesignPowerW (35°, південь), прогноз наближений.
function getSolarArrays_(cfg) {
  const arrays =
    (cfg.solarArrays || []).filter(a => Number(a.powerW) > 0);

  if (arrays.length)
    return { arrays: arrays, approximate: false };

  if (!(Number(cfg.solarDesignPowerW) > 0))
    return { arrays: [], approximate: true };

  return {
    arrays: [{
      powerW: Number(cfg.solarDesignPowerW),
      tilt: ENERGY_DEFAULTS.defaultTilt,
      azimuth: ENERGY_DEFAULTS.defaultAzimuth
    }],
    approximate: true
  };
}

// Компас (0° — північ, 180° — південь) → Open-Meteo (0° — південь, −90° — схід, 90° — захід)
function compassToOpenMeteoAzimuth_(compass) {
  let az = Number(compass) - 180;

  while (az > 180) az -= 360;
  while (az < -180) az += 360;

  return az;
}

// URL Open-Meteo для одного масиву. scheme "http" — для контролера: йому TLS дорогий,
// а дані публічні
function openMeteoUrl_(scheme, lat, lon, tilt, azimuth, fromStr, toStr) {
  return scheme + "://api.open-meteo.com/v1/forecast" +
    "?latitude=" + lat +
    "&longitude=" + lon +
    "&hourly=global_tilted_irradiance,cloud_cover,is_day" +
    "&tilt=" + tilt +
    "&azimuth=" + compassToOpenMeteoAzimuth_(azimuth) +
    "&timezone=auto" +
    "&start_date=" + fromStr +
    "&end_date=" + toStr;
}

function arrayOpenMeteoUrl_(scheme, a, lat, lon, fromStr, toStr) {
  return openMeteoUrl_(
    scheme, lat, lon,
    Number(a.tilt) || 0,
    a.azimuth ?? ENERGY_DEFAULTS.defaultAzimuth,
    fromStr, toStr);
}

function fetchOpenMeteo_(url) {
  // Три спроби з паузами: Open-Meteo час від часу відмовляє (з Google — HTTP 429,
  // спільний добовий ліміт на IP). Причину — у журнал виконань.
  const pauses = [0, 2000, 5000];

  for (let attempt = 0; attempt < pauses.length; attempt++) {
    if (pauses[attempt]) Utilities.sleep(pauses[attempt]);

    try {
      const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });

      if (res.getResponseCode() !== 200) {
        console.error("Open-Meteo HTTP " + res.getResponseCode() + ": " +
          res.getContentText().slice(0, 200));

        // добовий ліміт вичерпано — повтори марні
        if (res.getResponseCode() === 429) return null;
        continue;
      }

      const hourly = JSON.parse(res.getContentText()).hourly;

      if (hourly && hourly.time) return hourly;

      console.error("Open-Meteo: відповідь без hourly");
    } catch (e) {
      console.error("Open-Meteo: " + e);
    }
  }

  return null;
}

// Енергія сонця по днях з погодинних відповідей Open-Meteo (по одній на масив,
// у порядку масивів). GTI — середня потужність за годину, Вт/м², тож сума за
// день — Вт·год/м²; при 1000 Вт/м² масив віддає паспортну потужність (мінус
// performanceRatio). Без калібрування — коефіцієнт застосовує викликач.
function solarDaysFromHourly_(solar, hourlyList, fromStr, toStr) {
  const days = {};
  const day = dateStr =>
    (days[dateStr] = days[dateStr] || { kWh: 0, hourly: new Array(24).fill(0), cloudSum: 0, cloudHours: 0 });

  for (let n = 0; n < solar.arrays.length; n++) {
    const a = solar.arrays[n];
    const hourly = hourlyList[n];

    if (!hourly || !hourly.time)
      return null; // неповний прогноз гірший за відсутній

    hourly.time.forEach((t, i) => {
      const date = t.slice(0, 10);
      if (date < fromStr || date > toStr) return;

      const d = day(date);
      const gti = hourly.global_tilted_irradiance[i] || 0;

      const kWh =
        gti / 1000 * Number(a.powerW) / 1000 * ENERGY_DEFAULTS.performanceRatio;

      d.kWh += kWh;
      d.hourly[Number(t.slice(11, 13))] += kWh;

      // хмарність однакова для всіх масивів — рахуємо з першого
      if (n === 0 && hourly.is_day[i]) {
        d.cloudSum += hourly.cloud_cover[i] || 0;
        d.cloudHours++;
      }
    });
  }

  const result = {};

  Object.keys(days).forEach(k => {
    result[k] = {
      kWh: days[k].kWh,
      hourly: days[k].hourly.map(v => Math.round(v * 1000) / 1000),
      cloudPercent: days[k].cloudHours ? days[k].cloudSum / days[k].cloudHours : null,
      approximate: solar.approximate,
      source: "open-meteo"
    };
  });

  return Object.keys(result).length ? result : null;
}

// Прямий запит Open-Meteo з Apps Script, по днях fromStr..toStr.
// null — масиви не задано або Open-Meteo не відповів
function forecastSolarDays(cfg, lat, lon, fromStr, toStr) {
  const solar = getSolarArrays_(cfg);

  if (!solar.arrays.length || !lat || !lon)
    return null;

  const hourlyList = [];

  for (const a of solar.arrays) {
    const hourly = fetchOpenMeteo_(arrayOpenMeteoUrl_("https", a, lat, lon, fromStr, toStr));
    if (!hourly) return null;
    hourlyList.push(hourly);
  }

  return solarDaysFromHourly_(solar, hourlyList, fromStr, toStr);
}

// --------------------------------------------------
// Open-Meteo через контролер: з Google Open-Meteo часто відповідає 429
// (спільний добовий ліміт на IP Google), а з домашньої IP ліміт наш власний.
// Хмара шле команду fetch_forecast зі списком http-URL, контролер бере
// відповіді й повертає їх у наступному знімку (doPost → forecast_raw_<id>)
// --------------------------------------------------

const CONTROLLER_FORECAST_PREFIX = "forecast_raw_";
const CONTROLLER_FORECAST_MAX = 8500;          // байт — ліміт значення Script Properties ~9 КБ
const CONTROLLER_FORECAST_REFRESH_MS = 50 * 60000;   // просити свіжий раз на ~годину

// Підпис конфігурації: відповіді контролера чинні, лише якщо масиви й координати ті самі
function forecastSig_(cfg, lat, lon) {
  const arrays = getSolarArrays_(cfg).arrays
    .map(a => [a.powerW, a.tilt, a.azimuth].join("/"))
    .join(";");
  return Utilities.base64Encode(
    Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, arrays + "@" + lat + "," + lon)
  ).slice(0, 12);
}

// Викликає doPost (network.js), коли контролер прислав поле forecast
function saveControllerForecast_(controllerId, forecast) {
  // лише погодинна частина — метадані відповіді місця не варті
  const results = (forecast.results || []).map(r => (r && r.hourly ? { hourly: r.hourly } : null));
  const json = JSON.stringify({ ts: Date.now(), sig: forecast.sig || "", results: results });

  if (json.length > CONTROLLER_FORECAST_MAX) {
    console.error("Прогноз від контролера завеликий: " + json.length + " байт");
    return;
  }

  PropertiesService.getScriptProperties().setProperty(CONTROLLER_FORECAST_PREFIX + controllerId, json);
}

function loadControllerForecast_(controllerId) {
  try {
    return JSON.parse(
      PropertiesService.getScriptProperties().getProperty(CONTROLLER_FORECAST_PREFIX + controllerId) || "null"
    );
  } catch (e) {
    return null;
  }
}

// Дні з відповідей контролера, якщо вони свіжі й для поточних масивів
function controllerSolarDays_(controllerId, cfg, lat, lon, fromStr, toStr, maxAgeMs) {
  const f = loadControllerForecast_(controllerId);

  if (!f || Date.now() - f.ts > maxAgeMs || f.sig !== forecastSig_(cfg, lat, lon))
    return null;

  const solar = getSolarArrays_(cfg);
  const hourlyList = (f.results || []).map(r => (r && r.hourly) || null);

  const days = solarDaysFromHourly_(solar, hourlyList, fromStr, toStr);
  if (days) Object.keys(days).forEach(d => { days[d].viaController = true; });

  return days;
}

// Попросити контролер оновити прогноз, якщо його дані старші за годину
function requestControllerForecast_(controllerId, cfg, lat, lon, fromStr, toStr) {
  const solar = getSolarArrays_(cfg);
  if (!solar.arrays.length || !lat || !lon) return;

  const f = loadControllerForecast_(controllerId);
  const sig = forecastSig_(cfg, lat, lon);

  if (f && f.sig === sig && Date.now() - f.ts < CONTROLLER_FORECAST_REFRESH_MS)
    return;

  queueFetchForecast(
    controllerId,
    solar.arrays.map(a => arrayOpenMeteoUrl_("http", a, lat, lon, fromStr, toStr)),
    sig
  );
}

// Погодинний прогноз сонця для віджета погоди Google-сторінки, з погодинними поправками:
// { "РРРР-ММ-ДД ГГ": кВт·год за годину від ГГ:00 }. Береться з годинного кешу картки —
// жодних нових запитів. Порожньо — енергоменеджер не налаштований чи прогнозу ще немає.
// hourly[h] — інтервал (h−1, h], тож година від ГГ:00 — hourly[ГГ + 1]
function solarHourlyForPage(controllerId) {
  const out = {};
  const state = controllerId ? getEnergyStatus(controllerId) : null;
  const days = state && state.forecastCache && state.forecastCache.days;
  if (!days) return out;

  const calib = state.calibration || null;

  Object.keys(days).forEach(date => {
    const hourly = days[date] && days[date].hourly;
    if (!hourly) return;

    for (let h = 0; h < 23; h++) {
      const kWh = (hourly[h + 1] || 0) * calibK_(calib, h);
      if (kWh >= 0.05) out[date + " " + pad2(h)] = Math.round(kWh * 10) / 10;
    }
  });

  return out;
}

// Скільки сонця ще буде сьогодні від currentHour, з погодинною поправкою calib.
// GTI Open-Meteo — середнє за попередню годину: hourly[h] — інтервал (h−1, h],
// тобто година факту h−1.
function solarRemaining_(dayForecast, currentHour, calib) {
  if (!dayForecast || !dayForecast.hourly)
    return 0;

  return dayForecast.hourly.reduce(
    (sum, kWh, h) =>
      sum + kWh * calibK_(calib, (h + 23) % 24) * Math.min(Math.max(h - currentHour, 0), 1),
    0
  );
}

// Погодинна симуляція батареї з години fromH до toH (години від півночі
// baseDate; toH може бути > 24 — наступна доба). Кожну годину — сонце цієї
// години (× погодинна поправка calib) мінус споживання (нічне/денне за тарифом); вище ємності не
// заряджається. Повертає енергію в кінці й мінімум на шляху.
// sunDays — { "YYYY-MM-DD": прогноз із hourly }.
function simulateBattery_(e0, cap, baseDate, fromH, toH, sunDays, calib, rates, nightStart, nightEnd) {
  let e = e0;
  let min = e0;
  let t = fromH;

  while (t < toH - 1e-9) {
    const next = Math.min(Math.floor(t) + 1, toH);
    const dt = next - t;

    const absHour = Math.floor(t);
    const date = ymd_(new Date(baseDate.getTime() + Math.floor(absHour / 24) * 24 * 3600000));
    const hourOfDay = absHour % 24;

    // hourly[h] — інтервал (h−1, h], тож година [h, h+1) — це hourly[h+1]
    const day = sunDays[date];
    const sun = day && day.hourly ? (day.hourly[hourOfDay + 1] || 0) * calibK_(calib, hourOfDay) * dt : 0;

    const consKW =
      isInsideWindow(hourOfDay + 0.5, nightStart, nightEnd) ? rates.nightKW : rates.dayKW;

    e = Math.min(e + sun - consKW * dt, cap);
    min = Math.min(min, e);
    t = next;
  }

  return { end: e, min: min };
}

function forecastSolarDay(cfg, lat, lon, dateStr) {
  const days = forecastSolarDays(cfg, lat, lon, dateStr, dateStr);
  return days ? days[dateStr] || null : null;
}

// Підпис джерела прогнозу для звітів
function forecastSourceLabel_(f) {
  if (!f) return "";
  if (f.fromCache) return " (з кешу: джерело не відповіло)";
  return "";
}

// --------------------------------------------------
// Допоміжні функції часу
// --------------------------------------------------

function pad2(n) {
  return (n < 10 ? "0" : "") + n;
}

// годин від currentHour до найближчого наступного targetHour (0..24)
function hoursUntil(currentHour, targetHour) {
  let diff = targetHour - currentHour;
  if (diff <= 0) diff += 24;
  return diff;
}

// чи currentHour зараз усередині [start, end) з урахуванням переходу через північ
function isInsideWindow(currentHour, start, end) {
  if (start === end) return false;
  if (start < end) return currentHour >= start && currentHour < end;
  return currentHour >= start || currentHour < end;
}

// --------------------------------------------------
// Розклад: нічна подія зарядки (23:00–07:00 і т.п.)
// --------------------------------------------------

function buildNightChargeEvent(cfg, controlLabel, nightStart, nightEnd, enabled) {
  return {
    id: ENERGY_NIGHT_EVENT_ID,
    enabled: !!enabled,
    name: ENERGY_NIGHT_EVENT_NAME,
    controlKey: cfg.controlKey,
    controlLabel: controlLabel || "",
    startTime: pad2(nightStart) + ":00",
    endTime: pad2(nightEnd) + ":00",
    startAction: 1,
    endAction: 0,
    repeat: "daily",
    days: [],
    timeMode: "end",
    durationMinutes: 0
  };
}

function sameEvent(a, b) {
  return a && b &&
    a.id === b.id &&
    a.controlKey === b.controlKey &&
    a.startTime === b.startTime &&
    a.endTime === b.endTime &&
    a.startAction === b.startAction &&
    a.endAction === b.endAction &&
    a.repeat === b.repeat &&
    !!a.enabled === !!b.enabled;
}

// «Своя» подія: новий id, старі id (до виправлення) або назва
function isEnergyNightEvent_(e) {
  return e.id === ENERGY_NIGHT_EVENT_ID ||
    ENERGY_NIGHT_EVENT_LEGACY_IDS.indexOf(e.id) >= 0 ||
    e.name === ENERGY_NIGHT_EVENT_NAME;
}

// Рівно одна подія нічного заряду в розкладі контролера: створюється раз,
// далі енергоменеджер лише вмикає/вимикає її (enabled). Дублікати й події зі
// старим id прибираються. Команду save_scheduler шлемо, лише якщо щось змінилось
function ensureNightChargeEvent(controllerId, cfg, controlLabel, nightStart, nightEnd, enabled) {
  const data = getSchedulerData(controllerId);
  const events = data.events || [];

  const own = events.filter(isEnergyNightEvent_);
  const wanted = buildNightChargeEvent(cfg, controlLabel, nightStart, nightEnd, enabled);

  if (own.length === 1 && sameEvent(own[0], wanted))
    return; // уже актуальна — нічого не шлемо в чергу команд

  const others = events.filter(e => !isEnergyNightEvent_(e));
  others.push(wanted);

  queueSaveScheduler(controllerId, others);
}

// --------------------------------------------------
// Повідомлення
// --------------------------------------------------

function ymd_(d) {
  return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
}

function dm_(dateStr) {
  return dateStr.slice(8, 10) + "." + dateStr.slice(5, 7);
}

function pct_(kWh, cap) {
  return Math.max(0, Math.round(kWh / cap * 100));
}

// Щоденний звіт: рішення про нічний заряд і чому саме так.
// Без Markdown-символів (_ * [ `) — sendTelegram шле з parse_mode Markdown.
const TG_LINE = "━━━━━━━━━━━━━━";

// «28 % ⚠️» — нижче резерву позначаємо
function socMark_(kWh, cap, reserveKWh) {
  return pct_(kWh, cap) + " %" + (kWh < reserveKWh ? " ⚠️" : "");
}

function buildDailyReport_(r) {
  const window = pad2(r.nightStart) + ":00–" + pad2(r.nightEnd) + ":00";
  const lines = [];

  lines.push(r.nightCharge
    ? "🌙 *Нічний заряд: увімкнено* · " + window + " · до " + r.chargeTo + " %"
    : "☀️ *Нічний заряд не потрібен*");
  lines.push(TG_LINE);
  lines.push("🔋 Батарея: *" + r.socPercent.toFixed(0) + " %* (" + r.energyNow.toFixed(1) +
    " кВт·год) · резерв " + r.reservePercent + " %");

  if (r.forecast) {
    lines.push("☀️ Сонце " + dm_(r.forecastFor) + ": *" + r.forecast.kWh.toFixed(1) + " кВт·год*" +
      (r.forecast.cloudPercent !== null && r.forecast.cloudPercent !== undefined
        ? " · хмарність " + r.forecast.cloudPercent.toFixed(0) + " %" : ""));
    if (r.pessF !== undefined && r.pessF < 0.999)
      lines.push("🛡 Плануємо обережно: " + r.planKWh.toFixed(1) + " кВт·год (×" + r.pessF.toFixed(2) +
        (r.pessDays ? " — стільки сонця було в гірший з 5 днів" : " — поки мало днів для оцінки") +
        "); нічна енергія дешевша за денну");
  } else {
    lines.push("☀️ Сонце " + dm_(r.forecastFor) + ": прогнозу немає — рахую без сонця");
  }

  lines.push("🏠 Витрата: ніч " + r.nightUseKWh.toFixed(1) + " · день " + r.dayUseKWh.toFixed(1) + " кВт·год");
  lines.push("📉 Без заряду: ранок " + socMark_(r.eMorning, r.cap, r.reserveKWh) +
    " · вечір " + socMark_(Math.min(r.eEvening, r.dayMin), r.cap, r.reserveKWh));
  lines.push(TG_LINE);

  if (r.lowMorning && r.lowEvening) lines.push("→ Нижче резерву опустимось і вранці, і ввечері");
  else if (r.lowMorning) lines.push("→ За ніч батарея опуститься нижче резерву");
  else if (r.lowEvening) lines.push("→ Сонця завтра не вистачить до наступної ночі");
  else lines.push("→ Батареї й сонця вистачить до наступної ночі");

  // дрібним — звідки прогноз
  if (r.forecast)
    lines.push("_" + (r.calib && r.calib.active && r.forecast.rawKWh !== undefined
      ? "прогноз з поправкою для вашого даху (без неї " + r.forecast.rawKWh.toFixed(1) + ")"
      : "прогноз без поправки — ще вчимося") + forecastSourceLabel_(r.forecast) + "_");

  return lines.join("\n");
}

// --------------------------------------------------
// Факт (SmartESS), калібрування прогнозу, фактичне споживання
// --------------------------------------------------

// Записи днів — кожен в окремій властивості energy_day_<controllerId>_<YYYY-MM-DD>:
// ліміт значення Script Properties ~9 КБ, а 30 днів з погодинними даними — це десятки КБ
const ENERGY_DAY_PREFIX = "energy_day_";
const ENERGY_DAYS_PROPERTY = "energy_manager_days"; // legacy: усі дні в одній властивості, лише для міграції

// Калібрування прогнозу — погодинне. Факт ділимо на прогноз окремо для кожної
// години доби: так коефіцієнт вивчає й затінення (взимку сонце низько і після
// обіду ховається за перешкодами), й похибку моделі в хмарну погоду.
// Беремо лише години, коли сонце нічого не обмежувало (див. hourMark_).
const ENERGY_CALIBRATION = {
  keepDays: 30,        // скільки днів зберігати
  windowDays: 14,      // калібрування — за стільки останніх днів
  minForecastKWh: 1,   // поки прогноз придатних годин сумарно менший — коефіцієнт 1
  priorKWh: 2,         // загальний k: ніби ще 2 кВт·год прогнозу з k = 1 — згладжує перші дні
  hourPriorKWh: 0.5,   // годинний k: ніби ще 0,5 кВт·год із загальним k — година без даних бере загальний
  minHourSunKWh: 0.02, // прогноз години менший — сутінки, не калібрує
  minCover: 0.75,      // година придатна, якщо даними SmartESS покрито ≥ 45 хв
  socMargin: 3,        // SOC ≥ fullSocPercent − 3 — батарея майже повна, інвертор міг зрізати сонце
  learnMaxSoc: 90,     // вище цього SOC інвертор уже притискає заряд (абсорбція) — година не вчить,
                       // лише дає нижню межу коефіцієнта (факт ≤ можливості)
  minBoundKWh: 0.3,    // нижня межа години — коли «повних» годин набралось хоч стільки прогнозу
  idleKWh: 0.2,        // |генерація + мережа − навантаження| за годину не більше — батарея стоїть (позначка C).
                       // Аналіз осені 2026: так зрізано ~39 % денних годин, і SOC з BMS цього не бачить
  reportHourKWh: 0.3,  // у звіті — години, за які прогнозу набралось хоч стільки
  min: 0.05,
  max: 1.5,
  consumptionDays: 7   // фактичне споживання — середнє за стільки повних днів
};

// Позначки годин у записі дня (рядок із 24 символів, година факту [h, h+1)):
const HOUR_MARK = {
  ok:      "+",   // придатна для калібрування
  dark:    ".",   // сонця за прогнозом немає
  noFcst:  "P",   // немає погодинного прогнозу Open-Meteo
  gap:     "D",   // пропуск даних SmartESS
  gridUnk: "?",   // невідомо, чи йшов заряд від мережі (облік ще не вели)
  grid:    "G",   // заряд від мережі — інвертор міг брати менше сонця
  socUnk:  "S",   // SOC невідомий
  full:    "F",   // батарея майже повна — генерацію могло бути обмежено
  idle:    "C"    // батарея стоїть (генерація + мережа ≈ навантаження) — сонце зрізане до споживання
};

function energyDayKey_(controllerId, date) {
  return ENERGY_DAY_PREFIX + controllerId + "_" + date;
}

// Один раз: зі старої спільної властивості — у властивості по днях
function migrateEnergyDays_(props) {
  const legacy = props.getProperty(ENERGY_DAYS_PROPERTY);
  if (!legacy) return;

  let all;
  try {
    all = JSON.parse(legacy);
  } catch (e) {
    console.error("Енергоменеджер: старі записи днів не розібрались: " + e);
    return;
  }

  Object.keys(all || {}).forEach(id =>
    (all[id] || []).forEach(r => props.setProperty(energyDayKey_(id, r.date), JSON.stringify(r)))
  );

  props.deleteProperty(ENERGY_DAYS_PROPERTY);
}

function getEnergyDays_(controllerId) {
  const props = PropertiesService.getScriptProperties();
  migrateEnergyDays_(props);

  const prefix = ENERGY_DAY_PREFIX + controllerId + "_";
  const all = props.getProperties();
  const days = [];

  Object.keys(all).forEach(key => {
    if (key.indexOf(prefix) !== 0 || !/^\d{4}-\d{2}-\d{2}$/.test(key.slice(prefix.length)))
      return;

    try {
      days.push(JSON.parse(all[key]));
    } catch (e) {
      // зіпсований запис — пропускаємо
    }
  });

  return days.sort((a, b) => (a.date < b.date ? -1 : 1));
}

function saveEnergyDay_(controllerId, record) {
  const props = PropertiesService.getScriptProperties();

  props.setProperty(energyDayKey_(controllerId, record.date), JSON.stringify(record));

  getEnergyDays_(controllerId)
    .slice(0, -ENERGY_CALIBRATION.keepDays)
    .forEach(r => props.deleteProperty(energyDayKey_(controllerId, r.date)));
}

function clampCalib_(k) {
  return Math.min(ENERGY_CALIBRATION.max, Math.max(ENERGY_CALIBRATION.min, k));
}

function round3_(v) {
  return Math.round(v * 1000) / 1000;
}

// Загальний k = (Σ факт + priorKWh) / (Σ прогноз + priorKWh) за придатні години;
// годинний kh[h] — так само для години h, але «тягнеться» до загального:
// година з малою кількістю даних майже дорівнює загальному k.
function getCalibration_(controllerId, cloudPercent) {
  const C = ENERGY_CALIBRATION;
  const all = getEnergyDays_(controllerId).filter(r => r.hu && r.hf && r.hp);

  // Окремі поправки для ясних і хмарних днів (за хмарністю з прогнозу): одна на всі дні
  // занижувала ясні й завищувала хмарні. Свого класу ще мало даних — загальна
  if (typeof cloudPercent === "number") {
    const cloudy = cloudPercent >= ENERGY_DEFAULTS.cloudyPercent;
    const own = all.filter(r => typeof r.cloud === "number" && (r.cloud >= ENERGY_DEFAULTS.cloudyPercent) === cloudy);
    const c = calibrationFromDays_(own.slice(-C.windowDays));
    if (c.active && c.days >= 3) return Object.assign(c, { cls: cloudy ? "хмарні" : "ясні" });
  }

  return calibrationFromDays_(all.slice(-C.windowDays));
}

function calibrationFromDays_(days) {
  const C = ENERGY_CALIBRATION;

  const factH = new Array(24).fill(0);
  const fcstH = new Array(24).fill(0);
  // години з (майже) повною батареєю: інвертор міг зрізати сонце — факт не більший за
  // можливість, тож такі години можуть лише підняти коефіцієнт години, а не опустити
  const factF = new Array(24).fill(0);
  const fcstF = new Array(24).fill(0);
  let fact = 0;
  let fcst = 0;
  let hours = 0;
  const used = {};

  days.forEach(r => {
    for (let h = 0; h < 24; h++) {
      if ((r.hu[h] === HOUR_MARK.full || r.hu[h] === HOUR_MARK.idle) && r.hf[h] >= C.minHourSunKWh) {
        factF[h] += r.hp[h];
        fcstF[h] += r.hf[h];
        continue;
      }
      if (r.hu[h] !== HOUR_MARK.ok) continue;

      factH[h] += r.hp[h];
      fcstH[h] += r.hf[h];
      fact += r.hp[h];
      fcst += r.hf[h];
      hours++;
      used[r.date] = true;
    }
  });

  const daysUsed = Object.keys(used).length;

  if (fcst < C.minForecastKWh)
    return { k: 1, kh: null, fh: null, hours: hours, days: daysUsed, active: false };

  const k = clampCalib_((fact + C.priorKWh) / (fcst + C.priorKWh));

  return {
    k: k,
    kh: fcstH.map((f, h) => {
      const kh = clampCalib_((factH[h] + k * C.hourPriorKWh) / (f + C.hourPriorKWh));
      const bound = fcstF[h] >= C.minBoundKWh ? clampCalib_(factF[h] / fcstF[h]) : 0;
      return round3_(Math.max(kh, bound));
    }),
    fh: fcstH.map(round3_),
    hours: hours,
    days: daysUsed,
    active: true
  };
}

// Тарифи: чи вигідніше заряджати вночі (з урахуванням втрат батареї)
function energyTariff_(cfg) {
  const day = Number(cfg.tariffDay ?? ENERGY_DEFAULTS.tariffDay);
  const night = Number(cfg.tariffNight ?? ENERGY_DEFAULTS.tariffNight);
  return { day: day, night: night, nightCheaper: night / ENERGY_DEFAULTS.roundTrip < day };
}

// Обережний множник прогнозу: факт / прогноз з поправкою за днями — квантиль pessimisticQuantile
// («гірший з 5 днів»), не більше 1. Мало днів — pessimisticDefault
function pessimisticFactor_(controllerId) {
  const D = ENERGY_DEFAULTS;
  const days = getEnergyDays_(controllerId);
  const calibs = {};
  const calibFor = cloud => {
    const k = typeof cloud === "number" ? (cloud >= D.cloudyPercent ? "c" : "s") : "-";
    return calibs[k] || (calibs[k] = getCalibration_(controllerId, typeof cloud === "number" ? cloud : undefined));
  };

  // Лише години «+»: у години, коли батарея повна чи стоїть (F, C), сонце зрізане — денна сума факту
  // занижувала відношення і план ставав надто обережним (аналіз 2026-12-04: ~39 % денних годин)
  const ratios = days.map(r => {
    if (r.hu && r.hf && r.hp) {
      const calib = calibFor(r.cloud);
      let fact = 0, fcst = 0;
      for (let h = 0; h < 24; h++) {
        if (r.hu[h] !== HOUR_MARK.ok || r.hf[h] === null) continue;
        fact += r.hp[h];
        fcst += r.hf[h] * calibK_(calib, h);
      }
      return fcst > 0.3 ? fact / fcst : null;
    }
    return r.calibKWh > 0.3 && typeof r.pvKWh === "number" ? r.pvKWh / r.calibKWh : null;
  })
    .filter(x => x !== null)
    .sort((a, b) => a - b);

  if (ratios.length < D.pessimisticMinDays) return { f: D.pessimisticDefault, days: 0 };

  const q = ratios[Math.floor(D.pessimisticQuantile * (ratios.length - 1))];
  return { f: Math.min(1, Math.max(0.1, q)), days: ratios.length };
}

// Поправка, помножена на f (для обережного плану)
function scaleCalib_(calib, f) {
  if (f >= 0.999) return calib;
  return Object.assign({}, calib || {}, {
    k: ((calib && calib.k) || 1) * f,
    kh: calib && calib.kh ? calib.kh.map(x => x * f) : null
  });
}

// Гроші для ранкового звіту: тарифи; у неділю за вчора (тобто в понеділок зранку) — підсумок тижня
function energyMoney_(controllerId, cfg, record) {
  const t = energyTariff_(cfg);
  const money = { day: t.day, night: t.night, week: null };

  if (new Date(record.date + "T12:00:00").getDay() === 0) {
    const from = ymd_(new Date(new Date(record.date + "T12:00:00").getTime() - 6 * 24 * 3600000));
    const week = getEnergyDays_(controllerId)
      .filter(r => r.date >= from && r.date <= record.date && r.gridDayKWh !== null && r.gridDayKWh !== undefined);
    if (week.length) {
      const dayKWh = week.reduce((s, r) => s + r.gridDayKWh, 0);
      const nightKWh = week.reduce((s, r) => s + r.gridNightKWh, 0);
      money.week = { days: week.length, dayKWh: dayKWh, nightKWh: nightKWh, cost: dayKWh * t.day + nightKWh * t.night };
    }
  }
  return money;
}

// Поправка для години факту [h, h+1)
function calibK_(calib, h) {
  if (!calib) return 1;

  if (calib.kh && calib.kh[h] !== undefined && calib.kh[h] !== null)
    return calib.kh[h];

  return calib.k || 1;
}

// Енергія дня з погодинною поправкою. hourly[h] — інтервал (h−1, h], тобто
// година факту h−1. Без погодинних даних — загальний коефіцієнт.
function calibratedKWh_(day, calib) {
  if (!day) return null;

  if (!day.hourly)
    return day.kWh * ((calib && calib.k) || 1);

  return day.hourly.reduce((sum, kWh, h) => sum + (kWh || 0) * calibK_(calib, (h + 23) % 24), 0);
}

// Споживання, кВт: ніч і день окремо — середнє з повних днів SmartESS,
// інакше ручне avgConsumptionKW
function getConsumptionRates_(controllerId, cfg) {
  const days =
    getEnergyDays_(controllerId)
      .filter(r => r.complete && r.nightHours > 0 && r.dayHours > 0)
      .slice(-ENERGY_CALIBRATION.consumptionDays);

  if (!days.length) {
    const manual = Number(cfg.avgConsumptionKW);
    return { nightKW: manual, dayKW: manual, source: "ручне" };
  }

  const sum = f => days.reduce((s, r) => s + r[f], 0);

  return {
    nightKW: sum("nightKWh") / sum("nightHours"),
    dayKW: sum("dayKWh") / sum("dayHours"),
    source: "факт за " + days.length + " дн."
  };
}

// Найбільший SOC у кожній годині дня — з історії контролера (аркуш History;
// SOC у SmartESS хибний). Година без точок бере останнє відоме значення,
// до першої точки — null. null замість масиву — історію не прочитали.
function socHourlyMax_(cfg, dateStr) {
  let points;
  try {
    points = getHistory(cfg.socKey, dateStr);
  } catch (e) {
    return null;
  }

  const byHour = Array.from({ length: 24 }, () => []);

  points
    .slice()
    .sort((a, b) => a.ts - b.ts)
    .forEach(p => {
      const v = Number(p.value);
      if (isFinite(v)) byHour[new Date(p.ts * 1000).getHours()].push(v);
    });

  const max = new Array(24).fill(null);
  let last = null;

  for (let h = 0; h < 24; h++) {
    const vals = byHour[h].concat(last === null ? [] : [last]);

    if (vals.length) max[h] = Math.max(...vals);
    if (byHour[h].length) last = byHour[h][byHour[h].length - 1];
  }

  return max;
}

// Позначка години факту [h, h+1) — чи можна нею калібрувати (HOUR_MARK)
function hourMark_(h, fcst, cover, socMax, fullSoc, grid, idle) {
  const C = ENERGY_CALIBRATION;

  if (fcst === null) return HOUR_MARK.noFcst;
  if (fcst < C.minHourSunKWh) return HOUR_MARK.dark;
  if (cover < C.minCover) return HOUR_MARK.gap;
  if (idle) return HOUR_MARK.idle;
  if (!grid || h < grid.from) return HOUR_MARK.gridUnk;
  if (grid.hours.indexOf(h) >= 0) return HOUR_MARK.grid;
  if (socMax === null) return HOUR_MARK.socUnk;
  if (socMax >= Math.min(fullSoc - C.socMargin, C.learnMaxSoc)) return HOUR_MARK.full;

  return HOUR_MARK.ok;
}

// Години, коли батарея заряджалась від мережі (реле негайного заряду або нічний
// заряд у вікні тарифу), — щотіку. { "YYYY-MM-DD": { from: перша година обліку, hours: [...] } }
function trackGridHours_(gridHours, now, charging) {
  const result = Object.assign({}, gridHours || {});
  const date = ymd_(now);
  const hour = now.getHours();

  const day = result[date]
    ? { from: result[date].from, hours: result[date].hours.slice() }
    : { from: hour, hours: [] };

  if (charging && day.hours.indexOf(hour) < 0)
    day.hours.push(hour);

  result[date] = day;

  const oldest =
    ymd_(new Date(now.getTime() - FORECAST_HISTORY_DAYS * 24 * 3600000));

  Object.keys(result).forEach(d => {
    if (d < oldest) delete result[d];
  });

  return result;
}

// --------------------------------------------------
// Історія прогнозів за датою (3 дні). Ранковому звіту потрібен прогноз
// уже минулого дня, а вечірньому рішенню — на завтра. Свіжий запит до
// Open-Meteo в саму цю мить може не вдатися, тож беремо збережений:
// годинне оновлення картки пише сюди сьогодні й завтра
// --------------------------------------------------

const FORECAST_HISTORY_DAYS = 3;

// days — { "YYYY-MM-DD": прогноз із hourly }; decision — прогноз вечірнього рішення
function rememberForecasts_(history, days, nowDate, decisionFor) {
  history = history || {};

  Object.keys(days || {}).forEach(date => {
    const prevEntry = history[date] || {};

    history[date] = Object.assign({}, days[date], {
      ts: Date.now(),
      decisionKWh: date === decisionFor ? days[date].kWh : prevEntry.decisionKWh
    });
  });

  const oldest =
    ymd_(new Date(nowDate.getTime() - FORECAST_HISTORY_DAYS * 24 * 3600000));

  Object.keys(history).forEach(date => {
    if (date < oldest) delete history[date];
  });

  return history;
}

function historyForecastKWh_(history, date) {
  const h = history && history[date];
  if (!h) return null;
  return h.decisionKWh ?? h.kWh ?? null;
}

// Запис за вчора: прогноз, факт SmartESS, погодинні дані для калібрування.
// calib — калібрування до цього дня: calibKWh показує, наскільки влучив би
// прогноз із поправкою, яку день ще не бачив.
function buildDayRecord_(cfg, state, dateStr, lat, lon, nightStart, nightEnd, calib) {
  const from = new Date(dateStr + "T00:00:00");
  const to = new Date(from.getTime() + 24 * 3600000);

  const e = smartEssEnergy(from, to, nightStart, nightEnd);

  // Прогноз дня — з історії: той, за яким приймали рішення ввечері, інакше
  // останній годинний. Запит до Open-Meteo — лише якщо історії немає
  const forecastKWh = historyForecastKWh_(state.forecastHistory, dateStr) ??
    ((f) => (f ? f.kWh : null))(forecastSolarDay(cfg, lat, lon, dateStr));

  // погодинний прогноз Open-Meteo — останній збережений (найближчий до факту)
  const hist = state.forecastHistory && state.forecastHistory[dateStr];
  const omHourly = hist && hist.hourly ? hist.hourly : null;

  const soc = socHourlyMax_(cfg, dateStr);
  const fullSoc = Number(cfg.fullSocPercent ?? ENERGY_DEFAULTS.fullSocPercent);
  const grid = state.gridHours && state.gridHours[dateStr];

  // з мережі вдень / вночі — параметр мережі SmartESS (smartEssGridEnergy_); не вийшло — без цього рядка
  let gridE = null;
  try {
    gridE = smartEssGridEnergy_(from, to, nightStart, nightEnd);
  } catch (err) {
    console.error("Енергоменеджер, мережа за " + dateStr + ": " + err);
  }

  const hf = [];
  const hp = [];
  let hu = "";
  let maxSoc = null;

  for (let h = 0; h < 24; h++) {
    // hourly[h + 1] — інтервал (h, h + 1], тобто година факту [h, h + 1)
    const fcst = omHourly ? omHourly[h + 1] || 0 : null;
    const socMax = soc ? soc[h] : null;
    // батарея з боку інвертора не заряджається й не розряджається — сонце зрізане до споживання.
    // Без погодинної мережі (параметра немає) — не визначаємо
    const idle = !!(gridE && gridE.hourKWh) &&
      Math.abs(e.pvHourly[h] + gridE.hourKWh[h] - e.loadHourly[h]) <= ENERGY_CALIBRATION.idleKWh;

    hf.push(fcst === null ? null : round3_(fcst));
    hp.push(round3_(e.pvHourly[h]));
    hu += hourMark_(h, fcst, e.pvCover[h], socMax, fullSoc, grid, idle);

    if (socMax !== null && !isInsideWindow(h + 0.5, nightStart, nightEnd))
      maxSoc = Math.max(maxSoc ?? 0, socMax);
  }

  return {
    date: dateStr,
    forecastKWh: forecastKWh,
    // середня хмарність дня з прогнозу — для поправок окремо для ясних і хмарних днів
    cloud: hist && typeof hist.cloudPercent === "number" ? Math.round(hist.cloudPercent) : null,
    gridDayKWh: gridE ? round3_(gridE.dayKWh) : null,
    gridNightKWh: gridE ? round3_(gridE.nightKWh) : null,
    calibKWh: omHourly && calib && calib.active ? calibratedKWh_(hist, calib) : null,
    pvKWh: e.pvKWh,
    loadKWh: e.loadKWh,
    nightKWh: e.nightKWh,
    nightHours: e.nightHours,
    dayKWh: e.dayKWh,
    dayHours: e.dayHours,
    complete: e.complete,
    gaps: e.gaps,
    limited: maxSoc !== null && maxSoc >= fullSoc,
    maxSoc: maxSoc,
    hf: hf,
    hp: hp,
    hu: hu
  };
}

// «прогноз 13.7 (+12%)» — відхилення факту від прогнозу
function forecastVsFact_(label, forecast, fact) {
  if (forecast === null || forecast === undefined) return label + " —";

  return label + " " + forecast.toFixed(1) +
    (forecast > 0
      ? " (" + (fact >= forecast ? "+" : "") + ((fact / forecast - 1) * 100).toFixed(0) + "%)"
      : "");
}

// «враховано 5 год сонця з 9; не враховано: батарея майже повна — 3, заряд від мережі — 1»
function hourMarksSummary_(hu) {
  const reasons = [
    [HOUR_MARK.full, "батарея майже повна"],
    [HOUR_MARK.idle, "батарея стоїть — сонце зрізане до споживання"],
    [HOUR_MARK.grid, "заряд від мережі"],
    [HOUR_MARK.gap, "пропуски даних"],
    [HOUR_MARK.socUnk, "невідомий SOC"],
    [HOUR_MARK.gridUnk, "ще не вели облік заряду від мережі"]
  ];

  const count = m => hu.split(m).length - 1;
  const sunHours = 24 - count(HOUR_MARK.dark) - count(HOUR_MARK.noFcst);

  const skipped =
    reasons
      .filter(([m]) => count(m) > 0)
      .map(([m, text]) => text + " — " + count(m));

  return "враховано " + count(HOUR_MARK.ok) + " год сонця з " + sunHours +
    (skipped.length ? "; не враховано: " + skipped.join(", ") : "");
}

// «9 год 0.80, 10 год 0.75, …» — години, для яких уже є помітні дані
function calibHoursText_(calib) {
  if (!calib.kh || !calib.fh) return "";

  const parts = [];

  for (let h = 0; h < 24; h++)
    if (calib.fh[h] >= ENERGY_CALIBRATION.reportHourKWh)
      parts.push(h + " год " + calib.kh[h].toFixed(2));

  return parts.join(", ");
}

function buildMorningReport_(r, calib, rates, money) {
  const lines = [];
  const pctDiff = (f) => f > 0 ? " (" + (r.pvKWh >= f ? "+" : "−") + Math.abs((r.pvKWh / f - 1) * 100).toFixed(0) + " %)" : "";

  lines.push("📊 *Енергія за " + dm_(r.date) + "*");
  lines.push(TG_LINE);
  lines.push("☀️ Генерація: *" + r.pvKWh.toFixed(1) + " кВт·год*");
  lines.push("      прогноз " + (r.forecastKWh ?? 0).toFixed(1) + pctDiff(r.forecastKWh) +
    (r.calibKWh !== null && r.calibKWh !== undefined ? " · з поправкою " + r.calibKWh.toFixed(1) + pctDiff(r.calibKWh) : ""));
  lines.push("🏠 Споживання: *" + r.loadKWh.toFixed(1) + " кВт·год* (ніч " + r.nightKWh.toFixed(1) +
    " · день " + r.dayKWh.toFixed(1) + ")");

  if (money && r.gridDayKWh !== null && r.gridDayKWh !== undefined) {
    const cd = r.gridDayKWh * money.day;
    const cn = r.gridNightKWh * money.night;
    lines.push("💸 З мережі: вдень " + r.gridDayKWh.toFixed(1) + " кВт·год (" + cd.toFixed(0) + " грн) · вночі " +
      r.gridNightKWh.toFixed(1) + " (" + cn.toFixed(0) + " грн) · разом *" + (cd + cn).toFixed(0) + " грн*");
  }
  if (money && money.week)
    lines.push("📅 За тиждень: з мережі вдень " + money.week.dayKWh.toFixed(1) + " · вночі " +
      money.week.nightKWh.toFixed(1) + " кВт·год · *" + money.week.cost.toFixed(0) + " грн*" +
      (money.week.days < 7 ? " (" + money.week.days + " дн. з даними)" : ""));

  if (r.limited)
    lines.push("🔋 Батарея доходила до " + r.maxSoc.toFixed(0) + " % — сонце могло бути зрізане");
  if (!r.complete)
    lines.push("⚠️ Неповні дані SmartESS — день у споживанні не враховано");

  lines.push(TG_LINE);

  if (r.hu.indexOf(HOUR_MARK.noFcst) >= 0) {
    lines.push("🎓 Навчання: погодинного прогнозу немає — день пропущено");
  } else {
    const count = m => r.hu.split(m).length - 1;
    const sunHours = 24 - count(HOUR_MARK.dark) - count(HOUR_MARK.noFcst);
    lines.push("🎓 Навчання: " + count(HOUR_MARK.ok) + " з " + sunHours + " сонячних годин" +
      (count(HOUR_MARK.full) ? " · повна батарея — " + count(HOUR_MARK.full) : "") +
      (count(HOUR_MARK.idle) ? " · сонце зрізане — " + count(HOUR_MARK.idle) : "") +
      (count(HOUR_MARK.grid) ? " · заряд від мережі — " + count(HOUR_MARK.grid) : ""));
  }

  lines.push(calib.active
    ? "📐 Поправка прогнозу ×" + calib.k.toFixed(2) + " (" + calib.hours + " год за " + calib.days + " дн." +
      (calib.cls ? ", " + calib.cls + " дні" : "") + ")"
    : "📐 Поправка: ще накопичуємо дані (" + calib.hours + " год)");

  return lines.join("\n");
}

// --------------------------------------------------
// Основний цикл рішень (тригер раз на 15 хв)
// --------------------------------------------------

function energyManagerTick() {

  registerEnergyManagerApp();
  migrateLegacyEnergyConfig_();

  const instances =
    getEnabledInstancesForAllControllers(ENERGY_APP_ID);

  instances.forEach(cfg => {

    try {
      evaluateEnergyDecision(cfg.controllerId, cfg);
    } catch (e) {
      console.error("energyManagerTick(" + cfg.controllerId + "): " + e);
    }
  });
}

// Два рішення:
// - нічний заряд — раз на добу, за ENERGY_DEFAULTS.reportLeadHours до нічного тарифу:
//   без заряду вночі будинок живиться від батареї, тож перевіряємо дві
//   найнижчі точки — кінець ночі і початок наступної ночі (після дня з сонцем);
//   якщо хоч одна нижче резерву — заряд на всю ніч (подія в scheduler.json);
// - негайний заряд — кожен тік: якщо до нічного тарифу батарея опуститься нижче
//   резерву, вмикаємо реле зараз і тримаємо до цільового SOC.
// Окремо: ранковий звіт «прогноз vs факт» (SmartESS) і картка на дашборді.
function evaluateEnergyDecision(controllerId, cfg) {
  if (!cfg.socKey || !cfg.controlKey || !cfg.avgConsumptionKW || !cfg.batteryCapacityKWh)
    return; // конфіг ще не заповнений повністю

  const json =
    PropertiesService
      .getScriptProperties()
      .getProperty("last_status");

  if (!json) return;

  const controllers = JSON.parse(json);

  const controller =
    controllers.find(c => c.controllerId === controllerId);

  if (!controller || !controller.values || !controller.values.values)
    return;

  const states = getEnergyStates();
  const prev = states[controllerId] || {};

  const socEntry =
    controller.values.values.find(v => String(v.key) === String(cfg.socKey));

  if (!socEntry || socEntry.valid !== true) {
    // датчик SOC зараз недоступний — не приймаємо рішень наосліп
    publishEnergyDashboardStatus_(controllerId, cfg, prev.decision, null, prev);
    return;
  }

  const socPercent = Number(socEntry.value);

  const localtime =
    (controller.status && controller.status.localtime) || {};

  const nightStart = localtime.night_start ?? 23;
  const nightEnd = localtime.night_end ?? 8;

  const now =
    localtime.iso
      ? new Date(localtime.iso.replace(" ", "T"))
      : new Date();

  const currentHour = now.getHours() + now.getMinutes() / 60;
  const todayStr = ymd_(now);

  const midnight = new Date(now);
  midnight.setHours(0, 0, 0, 0);
  const yesterdayStr = ymd_(new Date(now.getTime() - 24 * 3600000));
  const tomorrowStr = ymd_(new Date(now.getTime() + 24 * 3600000));

  const cap = Number(cfg.batteryCapacityKWh);
  const reservePercent = Number(cfg.reserveSocPercent ?? ENERGY_DEFAULTS.reserveSocPercent);
  const reserveKWh = reservePercent / 100 * cap;
  const energyNow = socPercent / 100 * cap;

  const insideNightWindow =
    isInsideWindow(currentHour, nightStart, nightEnd);

  const ess = smartEssConfigured();

  const state = {
    nightCharge: !!prev.nightCharge,
    chargeTo: prev.chargeTo ?? Number(cfg.targetSocPercent ?? ENERGY_DEFAULTS.targetSocPercent),
    nightDone: !!prev.nightDone,
    reportFor: prev.reportFor || null,
    report: prev.report || null,
    forecastKWh: prev.forecastKWh || 0,
    forecastRawKWh: prev.forecastRawKWh,
    forecastFor: prev.forecastFor || null,
    forecastCache: prev.forecastCache || null,
    forecastHistory: prev.forecastHistory || {},
    morningFor: prev.morningFor || null,
    today: prev.today || null,
    gridHours: prev.gridHours || {}
  };

  // --- ранковий звіт за вчора (SmartESS) ---
  // Від кінця ночі + morningLeadHours (08:30) до вечірнього звіту; якщо SmartESS
  // не відповів — повтор на наступному тіку.

  const morningHour = nightEnd + ENERGY_DEFAULTS.morningLeadHours;

  const reportHour =
    (nightStart - ENERGY_DEFAULTS.reportLeadHours + 24) % 24;

  if (ess && state.morningFor !== yesterdayStr &&
      isInsideWindow(currentHour, morningHour, reportHour)) {
    try {
      const record =
        buildDayRecord_(cfg, state, yesterdayStr, localtime.lat, localtime.lon, nightStart, nightEnd,
          getCalibration_(controllerId));

      saveEnergyDay_(controllerId, record);
      state.morningFor = yesterdayStr;

      sendTelegram(
        buildMorningReport_(record, getCalibration_(controllerId, record.cloud ?? undefined),
          getConsumptionRates_(controllerId, cfg), energyMoney_(controllerId, cfg, record))
      );
    } catch (e) {
      console.error("Енергоменеджер, звіт за " + yesterdayStr + ": " + e);
    }
  }

  // Запис, що лишився без прогнозу (Open-Meteo не відповів), — дозаповнити з
  // історії, щоб калібрування не втратило день
  // історії немає — один свіжий запит за тік (Open-Meteo віддає і минулі дні)
  const backfillFrom =
    ymd_(new Date(now.getTime() - FORECAST_HISTORY_DAYS * 24 * 3600000));
  let freshTried = false;

  getEnergyDays_(controllerId)
    .filter(r => r.forecastKWh === null && r.date >= backfillFrom)
    .forEach(r => {
      let kWh = historyForecastKWh_(state.forecastHistory, r.date);

      if (kWh === null && !freshTried) {
        freshTried = true;
        const f = forecastSolarDay(cfg, localtime.lat, localtime.lon, r.date);
        kWh = f ? f.kWh : null;
      }

      if (kWh === null) return;
      saveEnergyDay_(controllerId, Object.assign({}, r, { forecastKWh: kWh }));
    });

  const calib = getCalibration_(controllerId);
  const rates = getConsumptionRates_(controllerId, cfg);

  // --- прогноз на сьогодні й завтра (для картки) — раз на годину ---

  // Контролер бере Open-Meteo зі своєї IP раз на ~годину (команда fetch_forecast);
  // відповіді приходять у наступному знімку, тож тут — лише попросити
  requestControllerForecast_(controllerId, cfg, localtime.lat, localtime.lon, todayStr, tomorrowStr);

  // Кеш з Open-Meteo живе годину
  const cacheFresh =
    state.forecastCache &&
    state.forecastCache.days &&
    state.forecastCache.days[todayStr] &&
    state.forecastCache.days[tomorrowStr] &&
    state.forecastCache.src === "om" &&
    Date.now() - state.forecastCache.ts < 3600000;

  if (!cacheFresh) {
    const om =
      controllerSolarDays_(controllerId, cfg, localtime.lat, localtime.lon, todayStr, tomorrowStr, 90 * 60000) ||
      forecastSolarDays(cfg, localtime.lat, localtime.lon, todayStr, tomorrowStr);

    if (om) {
      state.forecastCache = { ts: Date.now(), days: om, src: "om" };
      state.forecastHistory = rememberForecasts_(state.forecastHistory, om, now, null);
    }
  }

  // --- щоденне рішення про нічний заряд ---
  // Вікно звіту — від reportHour до кінця ночі: якщо тригер пропустив 21:30
  // (або застосунок щойно ввімкнули), рішення приймається з першим тіком.

  const hoursToMorning = hoursUntil(currentHour, nightEnd);

  // день, що настає після найближчої ночі, — ключ рішення на цю ніч
  const forecastFor =
    ymd_(new Date(now.getTime() + hoursToMorning * 3600 * 1000));

  let reportedNow = false;

  if (isInsideWindow(currentHour, reportHour, nightEnd) && state.reportFor !== forecastFor) {

    // Джерела: свіжий Open-Meteo (від контролера чи напряму) → збережений з годинного
    // оновлення картки, не старіший за добу → без сонця (обережний план)
    const h = state.forecastHistory[forecastFor];
    const histOm = h && h.kWh !== undefined && h.hourly
      ? Object.assign({}, h, { fromCache: true })
      : null;
    const histOmFresh = histOm && Date.now() - h.ts < 24 * 3600000;

    const freshOm =
      (controllerSolarDays_(controllerId, cfg, localtime.lat, localtime.lon,
         forecastFor, forecastFor, 3 * 3600000) || {})[forecastFor] ||
      forecastSolarDay(cfg, localtime.lat, localtime.lon, forecastFor);

    const raw = freshOm || (histOmFresh ? histOm : null);

    // прогноз рішення — для ранкового звіту й калібрування
    if (raw) {
      const day = {};
      day[forecastFor] = raw;
      state.forecastHistory = rememberForecasts_(state.forecastHistory, day, now, forecastFor);
    }

    // поправка — для ясного чи хмарного дня, як обіцяє прогноз
    const dCalib = getCalibration_(controllerId,
      raw && typeof raw.cloudPercent === "number" ? raw.cloudPercent : undefined);

    const forecast =
      raw ? Object.assign({}, raw, { kWh: calibratedKWh_(raw, dCalib), rawKWh: raw.kWh }) : null;

    // Ніч дешевша за день (з урахуванням ККД батареї) — плануємо за обережним прогнозом:
    // недобрати вночі дорожче, ніж зайве дозарядити (листопад 2026: −70…180 грн/міс)
    const tariff = energyTariff_(cfg);
    const pess = tariff.nightCheaper ? pessimisticFactor_(controllerId) : { f: 1, days: 0 };
    const planCalib = scaleCalib_(dCalib, pess.f);

    const dayHours = hoursUntil(nightEnd, nightStart);
    const nightUseKWh = rates.nightKW * hoursToMorning;
    const dayUseKWh = rates.dayKW * dayHours;

    // погодинно: ніч до nightEnd, далі день із сонцем до наступної ночі
    // Сонце дня рішення — лише з raw: без прогнозу його немає, як і пише звіт
    // (раніше симуляція тихо брала старий кеш картки, а звіт казав «без сонця»)
    const sunDays = Object.assign({}, state.forecastCache ? state.forecastCache.days : {});
    delete sunDays[forecastFor];
    if (raw) sunDays[forecastFor] = raw;

    const tMorning = currentHour + hoursToMorning;

    const night =
      simulateBattery_(energyNow, cap, midnight, currentHour, tMorning, sunDays, planCalib, rates, nightStart, nightEnd);

    const day =
      simulateBattery_(night.end, cap, midnight, tMorning, tMorning + dayHours, sunDays, planCalib, rates, nightStart, nightEnd);

    const eMorning = night.end;
    const eEvening = day.end;

    state.nightCharge = night.min < reserveKWh || day.min < reserveKWh;
    // До якого SOC заряджати: щоб найнижча точка до наступної ночі була над резервом із
    // запасом 5 %, але не вище цілі. Решту місця лишаємо сонцю — повна зранку батарея
    // зрізала генерацію, і прогноз «вчився», що сонця мало
    const target = Number(cfg.targetSocPercent ?? ENERGY_DEFAULTS.targetSocPercent);
    const deficit = reserveKWh - Math.min(night.min, day.min);
    state.chargeTo = Math.round(Math.min(target,
      Math.max(reservePercent + 10, (eMorning + deficit) / cap * 100 + 5)));
    state.nightDone = false;
    state.reportFor = forecastFor;
    state.forecastFor = forecastFor;
    state.forecastKWh = forecast ? forecast.kWh : 0;
    state.forecastRawKWh = raw ? raw.kWh : null;

    state.report =
      buildDailyReport_({
        nightCharge: state.nightCharge,
        chargeTo: state.chargeTo,
        nightStart, nightEnd,
        socPercent, energyNow, cap,
        reservePercent, reserveKWh,
        forecast, forecastFor, calib: dCalib, rates,
        pessF: pess.f, pessDays: pess.days,
        planKWh: raw ? calibratedKWh_(raw, planCalib) : null,
        nightUseKWh, nightHours: hoursToMorning,
        dayUseKWh, dayHours,
        eMorning, eEvening,
        lowMorning: night.min < reserveKWh,
        lowEvening: day.min < reserveKWh,
        dayMin: day.min
      });

    sendTelegram(state.report);
    reportedNow = true;
  }

  // --- негайний заряд ---
  // Погодинно до нічного тарифу: сонце, що ще буде сьогодні, мінус споживання.
  // Без прогнозу сонце не враховуємо. Рішення — за найнижчою точкою на шляху.

  const hoursToNight = hoursUntil(currentHour, nightStart);

  const todayForecast =
    state.forecastCache && state.forecastCache.days && state.forecastCache.days[todayStr];

  const tCalib = getCalibration_(controllerId,
    todayForecast && typeof todayForecast.cloudPercent === "number" ? todayForecast.cloudPercent : undefined);

  const sunRemainingKWh =
    solarRemaining_(todayForecast, currentHour, tCalib);

  const energyAtNight =
    simulateBattery_(
      energyNow, cap, midnight, currentHour, currentHour + hoursToNight,
      (state.forecastCache && state.forecastCache.days) || {}, tCalib, rates, nightStart, nightEnd
    ).min;

  let immediate = false;

  // Вмикаємо, лише коли прогноз нижче резерву з запасом (нестача в 1–2 % — похибка прогнозу),
  // і заряджаємо не до цілі, а доки прогноз до ночі не стане на immediateMarginPercent вище
  // резерву — решту місця лишаємо сонцю й нічному тарифу. Ціль — верхня межа: вище неї
  // старт дав би «увімкнув → наступного тіку завершено → знову увімкнув»
  const target = Number(cfg.targetSocPercent ?? ENERGY_DEFAULTS.targetSocPercent);
  // Ніч дешевша — удень купуємо, лише щоб не впасти нижче аварійного резерву (на відключення
  // світла); до планового резерву батарею доведе нічний заряд за нічним тарифом
  const immTariff = energyTariff_(cfg);
  const immPercent = immTariff.nightCheaper
    ? Math.min(reservePercent, Number(cfg.hardReservePercent ?? ENERGY_DEFAULTS.hardReservePercent))
    : reservePercent;
  const immKWh = immPercent / 100 * cap;
  const triggerKWh = immKWh - ENERGY_DEFAULTS.immediateTriggerPercent / 100 * cap;
  const enoughKWh = immKWh + ENERGY_DEFAULTS.immediateMarginPercent / 100 * cap;

  if (!insideNightWindow) {
    if (prev.immediate)
      immediate = socPercent < target && energyAtNight < enoughKWh;
    else
      immediate = socPercent < target && energyAtNight < triggerKWh;
  }

  // Орієнтовно, на якому SOC заряд вимкнеться (сьогоднішній прогноз не зміниться)
  const stopAt =
    Math.min(target, Math.round(socPercent + (enoughKWh - energyAtNight) / cap * 100));

  if (immediate && !prev.immediate) {
    sendTelegram(
      "🔌 *Заряд від мережі: негайно*\n" + TG_LINE + "\n" +
      "🔋 Батарея: *" + socPercent.toFixed(0) + " %* · " + (immPercent < reservePercent ? "аварійний резерв " : "резерв ") +
      immPercent + " %\n" +
      "📉 До " + pad2(nightStart) + ":00 без заряду ≈ " + pct_(energyAtNight, cap) + " % ⚠️\n" +
      (sunRemainingKWh > 0 ? "☀️ Сонця ще сьогодні: " + sunRemainingKWh.toFixed(1) + " кВт·год\n" : "") +
      TG_LINE + "\n" +
      "→ Вимкну на ≈" + stopAt + " %. Немає мережі — увімкнеться, щойно з'явиться."
    );
  } else if (!immediate && prev.immediate) {
    sendTelegram("✅ *Негайний заряд завершено* · батарея " + socPercent.toFixed(0) + " %");
  }

  // --- реле ---
  // Усередині нічного вікна реле веде локальний scheduler.json на контролері;
  // втручаємось лише коли негайний заряд закінчився вночі без нічного заряду
  // або рішення про нічний заряд прийнято вже після початку ночі.

  let controlValue = prev.controlValue || 0;

  // Нічний заряд дійшов до потрібного рівня — вимикаємо реле. Розклад контролера вмикає
  // реле лише на старті вікна (і вимикає в кінці), тож до ранку воно лишиться вимкненим
  let stopNight = false;
  if (!insideNightWindow) state.nightDone = false;
  else if (state.nightCharge && !state.nightDone && !immediate && socPercent >= state.chargeTo) {
    state.nightDone = true;
    stopNight = true;
  }

  if (immediate)
    controlValue = 1;
  else if (!insideNightWindow)
    controlValue = 0;
  else if (stopNight || state.nightDone)
    controlValue = 0;
  else if (reportedNow)
    controlValue = state.nightCharge ? 1 : 0;
  else if (prev.immediate && !state.nightCharge)
    controlValue = 0;

  if (stopNight)
    sendTelegram("🔋 *Нічний заряд завершено* · батарея " + socPercent.toFixed(0) + " % (потрібно було " +
      state.chargeTo + " %)\nРешту місця лишаю сонцю.");

  // Контролер читає payload.value.state (cloudsync.cpp), як і сторінка керування; голе
  // число давало state = 0 — реле не вмикалось, а ack приходив «ok». Стан, збережений
  // до виправлення (без controlPayload), вважаємо не відправленим: увімкнене — шлемо ще раз
  const resendOld =
    prev.controlPayload !== ENERGY_CONTROL_PAYLOAD && controlValue === 1;

  if (controlValue !== prev.controlValue || resendOld || stopNight) {
    queueControl(controllerId, cfg.controlKey, { state: controlValue });
  }

  // Години заряду від мережі — для калібрування: поки батарея бере енергію з
  // мережі, інвертор бере менше сонця, і такі години прогнозу не вчать
  const gridHours =
    trackGridHours_(prev.gridHours, now,
      controlValue === 1 || (insideNightWindow && state.nightCharge && !state.nightDone));

  // Подія в розкладі одна; вмикаємо/вимикаємо її за рішенням. Звіряємо щотіку з
  // тим, що реально в розкладі контролера (last_status): так прибираються й
  // дублікати, і ручні зміни подію не ламають. Команда — лише коли щось не так
  ensureNightChargeEvent(
    controllerId, cfg, cfg.controlLabel, nightStart, nightEnd, state.nightCharge
  );

  // --- сьогоднішні генерація й споживання (картка) ---

  if (ess) {
    try {
      const from = new Date(now);
      from.setHours(0, 0, 0, 0);

      const e = smartEssEnergy(from, new Date(), nightStart, nightEnd);

      state.today = { date: todayStr, pvKWh: e.pvKWh, loadKWh: e.loadKWh, ts: Date.now() };
    } catch (e) {
      console.error("Енергоменеджер, SmartESS сьогодні: " + e);
    }
  }

  const decision =
    immediate ? "immediate" : state.nightCharge ? "night" : "solar";

  const next = {
    decision: decision,
    immediate: immediate,
    nightCharge: state.nightCharge,
    chargeTo: state.chargeTo,
    nightDone: state.nightDone,
    controlValue: controlValue,
    controlPayload: ENERGY_CONTROL_PAYLOAD,
    nightEventPresent: state.nightCharge,
    reportFor: state.reportFor,
    report: state.report,
    morningFor: state.morningFor,
    updatedAt: new Date().toISOString(),
    socPercent: socPercent,
    runwayHours: energyNow / rates.dayKW,
    forecastKWh: state.forecastKWh,
    forecastRawKWh: state.forecastRawKWh,
    forecastFor: state.forecastFor,
    forecastCache: state.forecastCache,
    forecastHistory: state.forecastHistory,
    today: state.today,
    gridHours: gridHours,
    calibration: calib,
    rates: rates
  };

  states[controllerId] = next;

  saveEnergyStates(states);

  publishEnergyDashboardStatus_(controllerId, cfg, decision, {
    socPercent,
    lowSoc: socPercent < reservePercent,
    todayStr,
    tomorrowStr
  }, next);
}

const ENERGY_DECISION_ICONS = {
  immediate: "fa-bolt",
  night:     "fa-moon",
  solar:     "fa-sun"
};

// Картка на дашборді: SOC (графік за натисканням), генерація й споживання
// за сьогодні (SmartESS), прогноз сонця на сьогодні/завтра (з калібруванням).
// calc === null — немає свіжого SOC (OFFLINE).
function publishEnergyDashboardStatus_(controllerId, cfg, decision, calc, state) {
  state = state || {};

  const calib = state.calibration || null;
  const days = (state.forecastCache && state.forecastCache.days) || {};

  const kWh = v => (v === null || v === undefined ? "--" : v.toFixed(1));

  const today = calc && state.today && state.today.date === calc.todayStr ? state.today : null;

  // з годинного кешу, інакше з історії прогнозів (Open-Meteo не відповів)
  const history = state.forecastHistory || {};
  const forecastFor = date =>
    days[date] ? calibratedKWh_(days[date], calib) :
    history[date] && history[date].hourly ? calibratedKWh_(history[date], calib) :
    null;

  const meta = [
    {
      name: "SOC",
      val: calc ? calc.socPercent.toFixed(0) : "--",
      units: "%",
      key: cfg.socKey
    },
    { name: "Генерація сьогодні", val: kWh(today && today.pvKWh), units: "кВт·год" },
    { name: "Спожито сьогодні", val: kWh(today && today.loadKWh), units: "кВт·год" },
    { name: "Прогноз генерації на сьогодні", val: kWh(calc && forecastFor(calc.todayStr)), units: "кВт·год" },
    { name: "Прогноз генерації на завтра", val: kWh(calc && forecastFor(calc.tomorrowStr)), units: "кВт·год" }
  ];

  let status = "OK";

  if (!calc)
    status = "OFFLINE";
  else if (decision === "immediate" || calc.lowSoc)
    status = "WARN";

  publishInstanceStatus(
    ENERGY_APP_ID,
    controllerId,
    { id: "default", name: "Енергоменеджер", view: "card", unit: "%" },
    {
      online: !!calc,
      value: calc ? calc.socPercent.toFixed(0) : "--",
      status: status,
      defaultIcon: ENERGY_DECISION_ICONS[decision] || "fa-bolt",
      meta: meta
    }
  );
}

// --------------------------------------------------
// Одноразове встановлення тригера (запустити вручну з редактора)
// --------------------------------------------------

function installEnergyManagerTrigger() {
  removeEnergyManagerTrigger();

  ScriptApp.newTrigger("energyManagerTick")
    .timeBased()
    .everyMinutes(15)
    .create();
}

function removeEnergyManagerTrigger() {
  ScriptApp.getProjectTriggers().forEach(t => {
    if (t.getHandlerFunction() === "energyManagerTick") {
      ScriptApp.deleteTrigger(t);
    }
  });
}


// ===== i18n.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
// ============================================================
// Мова сторінок хмари (UA / EN) — та сама схема, що на контролері (WebPages/i18n.js):
// ключ перекладу — сам український текст. Словники вбудовує збирач пакета
// (tools/publish/build_cloud_bundle.py → I18N_DICTS_, I18N_CHAT_): словник контролера
// WebPages/i18n/en.json + рядки хмари cloud/i18n-en.json. Клієнт — cloud/i18n.html.
//
// Мова: вибір у цьому браузері (localStorage сторінки) → мова контролера зі знімка стану
// (поле lang, прошивка з 1.1.96) → uk. Українською словник не передається взагалі.
// ============================================================

const I18N_LANGS_ = ["uk", "en"];

// Сторінки власника: мова й словник одним викликом (через api оболонки)
function i18nInit(stored) {
  const lang = I18N_LANGS_.indexOf(stored) >= 0 ? stored : i18nDefaultLang_();
  return { lang: lang, dict: lang === "uk" ? null : i18nDict_(lang) };
}

function i18nDefaultLang_() {
  try {
    const list = JSON.parse(PropertiesService.getScriptProperties().getProperty("last_status") || "[]");
    const c = list.find(x => x && I18N_LANGS_.indexOf(x.lang) >= 0);
    return c ? c.lang : "uk";
  } catch (e) {
    return "uk";
  }
}

function i18nDict_(lang) {
  return (typeof I18N_DICTS_ !== "undefined" && I18N_DICTS_[lang]) || null;
}

// Чат відкривають люди без прав власника — api оболонки їм словника не віддасть.
// Тому чату словник (лише його рядки) і мова за замовчуванням вкладаються в саму сторінку.
// Скісні риски екрановано: HtmlService вирізає з виводу все після подвійної (WORK-RULES §6)
function i18nInlineForChat_() {
  const data = {
    lang: i18nDefaultLang_(),
    dicts: { en: (typeof I18N_CHAT_ !== "undefined" && I18N_CHAT_.en) || null }
  };
  return JSON.stringify(data).split("/").join("\\/").split("<").join("\\u003c");
}


// ===== network.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
function controllerPost_(e) {
  try {
    const data =
      JSON.parse(e.postData.contents);

    const props =
      PropertiesService.getScriptProperties();

    // ==================================================
    // ЧАТ-ПОМІЧНИК (JSON-API, особистий ключ — у data.k)
    // ==================================================

    if (data.type === "assistant" || data.type === "assistant_confirm") {
      return ContentService
        .createTextOutput(
          JSON.stringify(assistantApi_(data))
        )
        .setMimeType(
          ContentService.MimeType.JSON
        );
    }

    // ==================================================
    // ЧИТАННЯ ЗНАЧЕНЬ ЗЗОВНІ (свій ключ у data.key, лише читання) — readApi.js
    // ==================================================

    if (data.type === "read_values") {
      return readValuesApi_(data);
    }

    // ==================================================
    // КОНСТРУКТОР ДОДАТКІВ (окремий проєкт, свій ключ у data.key) — customAppApi.js
    // ==================================================

    if (data.type === "custom_app_runner") {
      return customAppRunnerApi_(data);
    }

    // ==================================================
    // КЛЮЧ КОНТРОЛЕРА (?ck=…): знімки й ACK — лише з ним.
    // Ключ генерує майстер «Налаштувати»; поки не задано — приймаємо без
    // ключа (перехід: старі контролери ще не вміють його надсилати).
    // ==================================================

    if (!controllerKeyOk_(e)) {
      return ContentService
        .createTextOutput(JSON.stringify({ result: "error", message: "bad controller key" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // ==================================================
    // ACK ВІД КОНТРОЛЕРА
    // ==================================================

    if (data.type === "ack") {
      let queue =
        JSON.parse(
          props.getProperty("command_queue") || "[]"
        );

      const results =
        data.results || [];

      let removed = 0;

      for (const ack of results) {
        const idx =
          queue.findIndex(
            cmd => cmd.id === ack.id
          );

        if (idx < 0)
          continue;

        if (ack.status === "ok") {
          queue.splice(idx, 1);
          removed++;
        }
        else {
          queue[idx].status = "error";
          queue[idx].lastError =
            ack.status;
        }
      }

      props.setProperty(
        "command_queue",
        JSON.stringify(queue)
      );

      return ContentService
        .createTextOutput(
          JSON.stringify({
            result: "ack_ok",
            removed: removed
          })
        )
        .setMimeType(
          ContentService.MimeType.JSON
        );
    }

    // ==================================================
    // ТЕЛЕМЕТРІЯ
    // ==================================================

    const controllerId =
      data.controllerId;

    let controllers =
      JSON.parse(
        props.getProperty("last_status") || "[]"
      );

    const idx =
      controllers.findIndex(
        c => c.controllerId === controllerId
      );

    data.lastUpdate =
      new Date().toISOString();

    // Прогноз Open-Meteo, взятий контролером зі своєї IP (з Google Open-Meteo
    // відповідає 429). У last_status його не кладемо: там ліміт ~9 КБ на значення
    if (data.forecast) {
      saveControllerForecast_(controllerId, data.forecast);
      delete data.forecast;
    }

    if (idx >= 0) {
      controllers[idx] = data;
    }
    else {
      controllers.push(data);
    }

    props.setProperty(
      "last_status",
      JSON.stringify(controllers)
    );

    saveHistory(data);

    // ==================================================
    // ПОВЕРТАЄМО ЧЕРГУ КОМАНД
    // ==================================================

    const queue =
      JSON.parse(
        props.getProperty("command_queue") || "[]"
      );

    const pending =
      queue.filter(
        cmd =>
          cmd.controllerId === controllerId &&
          cmd.status === "pending"
      );


    if (pending.length == 0) {
      return ContentService
        .createTextOutput(
          JSON.stringify({
            result: "ok",
            commands: []
          })
        )
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService
      .createTextOutput(
        JSON.stringify({
          result: "ok",
          commands: pending
        })
      )
      .setMimeType(
        ContentService.MimeType.JSON
      );
  }
  catch (err) {
    return ContentService
      .createTextOutput(
        JSON.stringify({
          result: "error",
          message: err.toString()
        })
      )
      .setMimeType(
        ContentService.MimeType.JSON
      );
  }
}


// ===== pages.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
 function include(filename) {
      return bundleTemplate_('common').getRawContent();;
    }

// Apps Script віддає сторінку у вкладеному iframe, і <meta name="viewport"> з самого HTML
// браузер не бачить — без addMetaTag телефон малює сторінку як на ПК (980 px) і все дрібне.
// Тому viewport — тут, для кожної сторінки
const VIEWPORT = 'width=device-width, initial-scale=1';

// Іконка Домовика — вкладка браузера й ярлик на екрані телефона (Android бере її; iOS сторінкам
// Apps Script свою іконку не дає). Лежить поруч із пакетом у репозиторії релізу
const DOMOVYK_ICON_URL = 'https://raw.githubusercontent.com/kzakharenkov/domovyk-test/main/cloud/icon-cloud-192.png';

function page_(t, title, framed) {
  if (t.APP_URL === undefined)                 // стрілка «назад» усіх сторінок веде на дешборд
    t.APP_URL = pagesUrl_() || ScriptApp.getService().getUrl();
  const out = t.evaluate()
    .setTitle(title)
    .setFaviconUrl(DOMOVYK_ICON_URL)
    .addMetaTag('viewport', VIEWPORT);
  return framed
    ? out.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    : out;
}

function pagesPage_(e) {

  const page = e.parameter.page || "main";
  const controllerId = e.parameter.controllerId || "";

  let t;

  switch (page) {

    case "scheduler":
      t = bundleTemplate_('schedulerGoogle');
      t.controllerId = controllerId;
      return page_(t, 'Налаштування', true);

    case "settings":
      t = bundleTemplate_('settingsGoogle');
      t.controllerId = controllerId;
      return page_(t, 'Налаштування', true);

    case "energy":
      t = bundleTemplate_('energyGoogle');
      t.controllerId = controllerId;
      return page_(t, 'Енергоменеджер', true);

    case "store":
      t = bundleTemplate_('appStoreGoogle');
      t.controllerId = controllerId;
      t.APP_URL = pagesUrl_() || ScriptApp.getService().getUrl();
      return page_(t, 'Магазин застосунків', true);

    case "assistant":
      t = bundleTemplate_('assistantGoogle');
      return page_(t, 'Доступ до помічника', true);

    case "chart":
      t = bundleTemplate_('chart');
      t.key = e.parameter.key || "";
      t.label = e.parameter.label || "";
      t.date = e.parameter.date || "today";
      return page_(t, 'Графік', true);

    default:
      t = bundleTemplate_('indexGoogle');
  }

  t.APP_URL = pagesUrl_() || ScriptApp.getService().getUrl();

  // головна — і так тримає масштаб скриптом fixMobileScale (indexGoogle.html)
  return t.evaluate()
    .setTitle('Домовик')
    .setFaviconUrl(DOMOVYK_ICON_URL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no');
}


// ===== pagesApi.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
function serverGetWeatherConfig() {
  
  return getWeatherConfig();
}

function serverGetStatus() {
 
  return getStatus();
}

function serverGetControllers(){
 
 const data = getControllers();
 return data;
}

function serverGetHistory(key,date){
 
  return getHistory(
      key,
      date
    );
}

function serverGetSchedulerData(id){
 
 return getSchedulerData(id);
}

function serverqueueSaveScheduler(id,schedules){
 
 return queueSaveScheduler(id,schedules);
}

function serverForgetController(id){

 return forgetController(id);
}

function serverGetSettingsData(id){
 
 return getSettingsData(id);
}

function serverqueueSaveSettings(id,settings){
 
 return queueSaveSettings(id,settings);
}


function serverqueueControl(controllerId,control,settingsPayload){
 
 return queueControl(controllerId,control,settingsPayload);
}


 function servertest(){

  Logger.log(serverGetStatus());
 }


// ================== Енергоменеджер ==================

function serverGetEnergyConfig(controllerId) {

  return getEnergyConfig(controllerId);
}

function serverSaveEnergyConfig(controllerId, config) {

  return saveEnergyConfig(controllerId, config);
}

function serverGetEnergyStatus(controllerId) {

  return getEnergyStatus(controllerId);
}

function serverGetValuesList(controllerId) {

  return getValuesList(controllerId);
}

function serverGetControlsListForEnergy(controllerId) {

  return getControlsListForEnergy(controllerId);
}

// SmartESS: облікові дані лише записуються — назад повертається
// тільки логін і прапорці «задано»
function serverGetSmartEssInfo() {

  return getSmartEssCredsInfo();
}

function serverSaveSmartEssCreds(update) {

  return saveSmartEssCreds(update);
}

function serverDeleteSmartEssCreds() {

  return deleteSmartEssCreds();
}

function serverTestSmartEss() {

  return testSmartEssConnection();
}

// Доступи OAuth Apps Script визначає за кодом цього проєкту, а не бібліотеки:
// без згадки UrlFetchApp запити SmartESS з бібліотеки падають
// «You do not have permission to call UrlFetchApp.fetch». Google питає дозвіл
// лише під функцію, що запускається, тож після появи нового доступу цю функцію
// треба один раз запустити в редакторі (без «_» у кінці — інакше її не видно в списку).
// Діагностика: які хмарні елементи лежать у cloud_status (лише id, назва,
// іконка, вигляд) — запускати з редактора, результат у журналі виконання
function debugCloudStatusItems() {

  const items = getStatus()
    .filter(c => c.controllerId === "cloud")
    .flatMap(c => c.status || [])
    .map(i => [i.id, i.label, i.icon, i.view, i.status].join(" | "));

  Logger.log(items.join("\n"));
}

// Діагностика: коли востаннє вдався прогноз Open-Meteo (кеш картки й історія за датою)
function debugForecastTimes() {

  getControllers().forEach(c => {
    const st = getEnergyStatus(c.id);
    if (!st) return;

    const fmt = ts => ts ? Utilities.formatDate(new Date(ts), "Europe/Kyiv", "dd.MM HH:mm") : "—";

    Logger.log(c.id + ": кеш картки " + fmt(st.forecastCache && st.forecastCache.ts));

    Object.keys(st.forecastHistory || {}).sort().forEach(d => {
      const h = st.forecastHistory[d];
      Logger.log("  " + d + ": оновлено " + fmt(h.ts) +
        ", " + (h.kWh || 0).toFixed(1) + " кВт·год" +
        (h.decisionKWh !== undefined ? ", рішення " + h.decisionKWh.toFixed(1) : ""));
    });
  });
}

function authorizeExternalRequests() {

  UrlFetchApp.fetch("https://web.dessmonitor.com/");
}

// ================== Магазин застосунків ==================

function serverGetStoreApps() {

  return listStoreApps();
}

// Сторінка магазину — усе одним викликом замість ~14
function serverGetStoreBundle(controllerId) {

  return getStoreBundle(controllerId);
}

function serverGetStoreControllerData(controllerId) {

  return getStoreControllerData(controllerId);
}

function serverGetAllAppInstances(controllerId) {

  return getAllAppInstancesForController(controllerId);
}

function serverGetAppsFolderUrl() {

  return getAppsFolderUrl();
}

// Republish усіх збережених інстансів на дешборд одразу, без
// очікування власного тіка/наступного збереження кожного —
// потрібно після оновлення форми item (нові поля з'являються лише
// в тому, що republish-иться заново).
function serverRefreshAllPublishedStatuses() {

  refreshAllPublishedStatuses();

  return { ok: true };
}

function serverGetAppInstances(appId, controllerId) {

  return getAppInstances(appId, controllerId);
}

function serverSaveAppInstance(appId, controllerId, instance) {

  return saveAppInstance(appId, controllerId, instance);
}

function serverDeleteAppInstance(appId, controllerId, instanceId) {

  deleteAppInstance(appId, controllerId, instanceId);

  return { ok: true };
}

// Список values/controls на контролер — уже узагальнений у
// бібліотеці (лишився з "Energy"-назвою з історичних причин),
// перевикористовуємо для генерик-форм магазину.
function serverGetValuesListForStore(controllerId) {

  return getValuesList(controllerId);
}

function serverGetControlsListForStore(controllerId) {

  return getControlsListForEnergy(controllerId);
}


// ================== Чат-помічник: доступ ==================

function serverAssistantGetConfig() {
  return assistantGetConfig();
}

function serverAssistantSaveConfig(cfg) {
  return assistantSaveConfig(cfg);
}

function serverAssistantListKeys() {
  return assistantListKeys();
}

function serverAssistantAddKey(name) {
  return assistantAddKey(name);
}

function serverAssistantRevokeKey(id) {
  return assistantRevokeKey(id);
}

function serverAssistantGetLog() {
  return assistantGetLog();
}

// ================== Читання значень ззовні (readApi.js) ==================

function serverReadAccessGet() {
  return readAccessGet();
}

function serverReadAccessSaveAllow(allow) {
  return readAccessSaveAllow(allow);
}

function serverReadAccessNewKey() {
  return readAccessNewKey();
}

function serverReadAccessDisable() {
  return readAccessDisable();
}


// ===== readApi.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
// ============================================================
// Читання значень ззовні (з 1.2.10): інший скрипт (напр. повідомлення громади в іншому акаунті Google)
// раз на хвилину бере кілька значень з останнього знімка контролера — без керування й без секретів.
//
//   POST на адресу розгортання {"type":"read_values","key":"<ключ>"}
//   → {"result":"ok","values":[{"controller","key","label","value","valid","ageMin"}]}
//
// Ключ — свій (не ключ контролера й не конструктора: ті керують реле); у властивостях — лише SHA-256.
// Віддаємо тільки значення зі списку, який власник позначив на сторінці налаштувань.
// Бібліотеку з іншого акаунта підключити не можна — тому окремий запит.
// ============================================================

const READ_ACCESS_PROP = "read_access";       // {hash, created, lastUsed, allow:["<controllerId>/<key>", …]}
const READ_ALLOW_MAX = 20;                     // значень у списку
const READ_USED_EVERY_MS = 60 * 60 * 1000;     // «останній запит» пишемо не частіше разу на годину

function readOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function readSha_(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(s), Utilities.Charset.UTF_8)
    .map(b => ((b + 256) % 256).toString(16).padStart(2, "0")).join("");
}

function readLoad_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty(READ_ACCESS_PROP) || "{}"); }
  catch (e) { return {}; }
}

function readSave_(cfg) {
  PropertiesService.getScriptProperties().setProperty(READ_ACCESS_PROP, JSON.stringify(cfg));
}

function readRequireOwner_() {
  const active = Session.getActiveUser().getEmail();
  if (!active || active !== Session.getEffectiveUser().getEmail())
    throw new Error("Лише для власника");
}

function readStatus_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty("last_status") || "[]"); }
  catch (e) { return []; }
}

// ---------------------------------------------------------------- запит ззовні

function readValuesApi_(data) {
  const cfg = readLoad_();
  if (!cfg.hash || readSha_(data.key || "") !== cfg.hash)
    return readOut_({ result: "error", message: "bad read key" });

  const allow = {};
  (cfg.allow || []).forEach(a => { allow[a] = true; });

  const now = Date.now();
  const values = [];
  readStatus_().forEach(c => {
    const list = (c.values && c.values.values) || [];
    const ageMin = c.lastUpdate ? Math.round((now - new Date(c.lastUpdate).getTime()) / 60000) : null;
    list.forEach(v => {
      if (!allow[c.controllerId + "/" + v.key]) return;
      values.push({ controller: c.controllerId, key: v.key, label: v.label, value: v.value, valid: !!v.valid, ageMin: ageMin });
    });
  });

  if (!cfg.lastUsed || now - new Date(cfg.lastUsed).getTime() > READ_USED_EVERY_MS) {
    cfg.lastUsed = new Date(now).toISOString();
    readSave_(cfg);
  }

  return readOut_({ result: "ok", values: values });
}

// ---------------------------------------------------------------- сторінка налаштувань (власник)

// Стан доступу й усі значення контролерів, щоб позначити дозволені
function readAccessGet() {
  readRequireOwner_();
  const cfg = readLoad_();
  return {
    enabled: !!cfg.hash,
    created: cfg.created || null,
    lastUsed: cfg.lastUsed || null,
    allow: cfg.allow || [],
    url: asstBaseUrl_(),
    controllers: readStatus_().map(c => ({
      id: c.controllerId,
      name: c.name || c.controllerId,
      values: ((c.values && c.values.values) || []).map(v => ({ key: v.key, label: v.label, value: v.value, valid: !!v.valid }))
    }))
  };
}

function readAccessSaveAllow(allow) {
  readRequireOwner_();
  if (!Array.isArray(allow)) throw new Error("Список значень");
  const clean = allow.map(String).filter(a => /^[^/]{1,64}\/[0-9]{1,10}$/.test(a));
  if (clean.length > READ_ALLOW_MAX) throw new Error("Не більше " + READ_ALLOW_MAX + " значень");
  const cfg = readLoad_();
  cfg.allow = [...new Set(clean)];
  readSave_(cfg);
  return cfg.allow.length;
}

// Новий ключ показується ОДИН раз; попередній перестає діяти
function readAccessNewKey() {
  readRequireOwner_();
  const key = Utilities.getUuid().replace(/-/g, "") + Utilities.getUuid().replace(/-/g, "").slice(0, 16);
  const cfg = readLoad_();
  cfg.hash = readSha_(key);
  cfg.created = new Date().toISOString();
  cfg.lastUsed = null;
  readSave_(cfg);
  return { key: key, url: asstBaseUrl_() };
}

function readAccessDisable() {
  readRequireOwner_();
  const cfg = readLoad_();
  delete cfg.hash;
  delete cfg.created;
  delete cfg.lastUsed;
  readSave_(cfg);
  return true;
}


// ===== router.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
// ============================================================
// Допоміжне для входів, які тримає оболонка (shell/shell.js):
// адреси двох розгортань і ключ контролера.
//
// Розгортань два (користувач створює вручну за підказками майстра):
//   для контролера — «Усі» (без входу): doPost і сторінка чату за ?k=;
//   для сторінок   — «Лише я» (вхід Google): сторінки доступу здалеку.
// Адреси вставляє майстер у властивості — ScriptApp.getService().getUrl()
// при двох розгортаннях неоднозначний.
// ============================================================

const DEPLOY_PROPS = {
  controllerId: "deploy_controller_id",   // id розгортання для контролера
  pagesId:      "deploy_pages_id"         // id розгортання для сторінок
};

function deploymentUrl_(propKey) {
  const id = PropertiesService.getScriptProperties().getProperty(propKey);
  return id ? "https://script.google.com/macros/s/" + id + "/exec" : "";
}

function controllerUrl_() { return deploymentUrl_(DEPLOY_PROPS.controllerId); }
function pagesUrl_()      { return deploymentUrl_(DEPLOY_PROPS.pagesId); }

// Ключ контролера: майстер генерує, у властивостях — лише SHA-256; контролер додає ?ck=<ключ>.
// Поки ключ не задано — приймаємо без нього (старі контролери).
const CONTROLLER_KEY_HASH_PROP = "controller_key_sha256";

function sha256Hex_(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)
    .map(b => ((b + 256) % 256).toString(16).padStart(2, "0")).join("");
}

function controllerKeyOk_(e) {
  const want = PropertiesService.getScriptProperties().getProperty(CONTROLLER_KEY_HASH_PROP);
  if (!want) return true;
  const got = (e && e.parameter && e.parameter.ck) || "";
  return got.length > 0 && sha256Hex_(got) === want;
}


// ===== smartEss.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
// ============================================================
// SmartESS (DESS Monitor) — читання даних інверторів для
// енергоменеджера: генерація PV і споживання будинку.
//
// Перенесено з savekw (Apps Script-версія smartESS-service), лише
// читання: керування інверторами лишається на реле контролера.
//
// Облікові дані — окремі ключі Script Properties, НЕ конфіг
// енергоменеджера: збереження його налаштувань їх не зачіпає.
// Пароль сюди не потрапляє — сторінка хешує його в браузері (SHA-1),
// а підпис входу DESS і так використовує лише sha1(пароль).
// Назовні (на сторінку) віддаємо тільки логін і прапорці «задано».
// ============================================================

const SMARTESS_PROPS = {
  user:       "smartess_user",
  pwdSha1:    "smartess_pwd_sha1",
  companyKey: "smartess_company_key",
  url:        "smartess_url",
  session:    "smartess_session"    // { token, secret, expiresAt } — поновлюється сам
};

const SMARTESS_DEFAULT_URL = "https://web.dessmonitor.com/public/";

// --------------------------------------------------
// Облікові дані
// --------------------------------------------------

function getSmartEssCredsInfo() {
  const props = PropertiesService.getScriptProperties();

  return {
    user:          props.getProperty(SMARTESS_PROPS.user) || null,
    hasPassword:   !!props.getProperty(SMARTESS_PROPS.pwdSha1),
    hasCompanyKey: !!props.getProperty(SMARTESS_PROPS.companyKey),
    url:           props.getProperty(SMARTESS_PROPS.url) || SMARTESS_DEFAULT_URL
  };
}

// Порожнє поле — «не змінювати»: щоб змінити лише пароль, решту не вводять.
function saveSmartEssCreds(update) {
  update = update || {};

  const props = PropertiesService.getScriptProperties();
  const clean = v => (typeof v === "string" ? v.trim() : "");

  const user = clean(update.user);
  const pwdSha1 = clean(update.pwdSha1).toLowerCase();
  const companyKey = clean(update.companyKey);
  const url = clean(update.url);

  if (pwdSha1 && !/^[0-9a-f]{40}$/.test(pwdSha1))
    throw new Error("Некоректний хеш пароля");

  if (url && !/^https:\/\//.test(url))
    throw new Error("Адреса API має починатися з https://");

  if (user) props.setProperty(SMARTESS_PROPS.user, user);
  if (pwdSha1) props.setProperty(SMARTESS_PROPS.pwdSha1, pwdSha1);
  if (companyKey) props.setProperty(SMARTESS_PROPS.companyKey, companyKey);
  if (url) props.setProperty(SMARTESS_PROPS.url, url);

  // нові облікові дані — стара сесія недійсна
  props.deleteProperty(SMARTESS_PROPS.session);

  return getSmartEssCredsInfo();
}

function deleteSmartEssCreds() {
  const props = PropertiesService.getScriptProperties();

  Object.keys(SMARTESS_PROPS).forEach(k => props.deleteProperty(SMARTESS_PROPS[k]));

  return getSmartEssCredsInfo();
}

// --------------------------------------------------
// Підпис і запити
// --------------------------------------------------

function smartEssSha1_(text) {
  const raw =
    Utilities.computeDigest(
      Utilities.DigestAlgorithm.SHA_1,
      text,
      Utilities.Charset.UTF_8
    );

  // computeDigest повертає знакові байти (-128..127)
  return raw
    .map(b => ("0" + (b & 0xff).toString(16)).slice(-2))
    .join("");
}

function smartEssBaseUrl_() {
  return PropertiesService.getScriptProperties().getProperty(SMARTESS_PROPS.url) ||
    SMARTESS_DEFAULT_URL;
}

function smartEssFetch_(url) {
  const res = UrlFetchApp.fetch(url, { method: "get", muteHttpExceptions: true });

  if (res.getResponseCode() !== 200)
    return { err: -res.getResponseCode(), desc: "HTTP " + res.getResponseCode() };

  try {
    return JSON.parse(res.getContentText());
  } catch (e) {
    return { err: -1, desc: "Некоректна відповідь SmartESS" };
  }
}

// Вхід: sign = sha1(salt + sha1(пароль) + action). Повертає сесію або кидає помилку.
function smartEssAuth_() {
  const props = PropertiesService.getScriptProperties();

  const user = props.getProperty(SMARTESS_PROPS.user);
  const pwdSha1 = props.getProperty(SMARTESS_PROPS.pwdSha1);
  const companyKey = props.getProperty(SMARTESS_PROPS.companyKey);

  if (!user || !pwdSha1 || !companyKey)
    throw new Error("Облікові дані SmartESS не задано");

  const action =
    "&action=authSource&usr=" + user + "&source=1&company-key=" + companyKey;

  const salt = String(Date.now());
  const sign = smartEssSha1_(salt + pwdSha1 + action);

  const response =
    smartEssFetch_(smartEssBaseUrl_() + "?sign=" + sign + "&salt=" + salt + action);

  if (response.err !== 0 || !response.dat)
    throw new Error("Вхід у SmartESS: " + (response.desc || ("помилка " + response.err)));

  const session = {
    token: response.dat.token,
    secret: response.dat.secret,
    // expire — секунди життя токена; без нього вважаємо добу
    expiresAt: Date.now() + (Number(response.dat.expire) || 86400) * 1000
  };

  props.setProperty(SMARTESS_PROPS.session, JSON.stringify(session));

  return session;
}

function smartEssSession_() {
  const json =
    PropertiesService.getScriptProperties().getProperty(SMARTESS_PROPS.session);

  if (json) {
    try {
      const s = JSON.parse(json);

      // запас 10 хв, щоб токен не сплив посеред запиту
      if (s.token && s.expiresAt > Date.now() + 600000)
        return s;
    } catch (e) {
      // зіпсована сесія — просто увійдемо знову
    }
  }

  return smartEssAuth_();
}

// Запит з токеном: sign = sha1(salt + secret + token + action).
// Якщо сервер відхилив сесію — один повторний вхід і повтор запиту.
function smartEssCall_(action) {
  let session = smartEssSession_();

  for (let attempt = 0; attempt < 2; attempt++) {
    const salt = String(Date.now());
    const sign = smartEssSha1_(salt + session.secret + session.token + action);

    const response =
      smartEssFetch_(
        smartEssBaseUrl_() +
        "?sign=" + sign + "&salt=" + salt + "&token=" + session.token + action
      );

    if (response.err === 0 || attempt === 1)
      return response;

    session = smartEssAuth_();
  }
}

function smartEssDeviceAction_(device) {
  return "&pn=" + device.pn + "&sn=" + device.sn +
    "&devcode=" + device.devcode + "&devaddr=" + device.devaddr;
}

// --------------------------------------------------
// Дані
// --------------------------------------------------

// Усі інвертори облікового запису
function smartEssListDevices() {
  const response =
    smartEssCall_("&action=webQueryDeviceEs&source=1&devtype=2304&page=0&pagesize=500");

  if (response.err !== 0)
    throw new Error("Список інверторів: " + (response.desc || ("помилка " + response.err)));

  return ((response.dat && response.dat.device) || []).map(d => ({
    pn: d.pn,
    sn: d.sn,
    devcode: d.devcode,
    devaddr: d.devaddr,
    alias: d.devalias || d.alias || d.pn,
    status: d.status
  }));
}

// Погодинний графік одного параметра за день (dateStr — YYYY-MM-DD)
function smartEssDayChart(device, parameter, dateStr) {
  return smartEssCall_(
    "&action=querySPDeviceKeyParameterOneDay&source=1" +
    smartEssDeviceAction_(device) +
    "&i18n=en_US&parameter=" + parameter +
    "&chartStatus=false&date=" + dateStr
  );
}

// Поточні значення всіх параметрів пристрою (назви, одиниці)
function smartEssLastData(device) {
  return smartEssCall_(
    "&action=queryDeviceLastData&source=1" +
    smartEssDeviceAction_(device) +
    "&i18n=en_US"
  );
}

// --------------------------------------------------
// Енергія за день — інтеграл денних графіків усіх інверторів
// --------------------------------------------------

const SMARTESS_PV_PARAM = "PV_OUTPUT_POWER";      // кВт, генерація панелей
const SMARTESS_LOAD_PARAM = "LOAD_ACTIVE_POWER";  // кВт, навантаження на виході інвертора
const SMARTESS_MAX_STEP_MS = 30 * 60 * 1000;      // точки ~раз на 10 хв; довший проміжок — пропуск даних
const SMARTESS_MAX_GAP_H = 1;                     // пропусків більше — день неповний

const SMARTESS_DEVICES_PROPERTY = "smartess_devices"; // { ts, devices } — список і зсуви годинників

function smartEssConfigured() {
  const info = getSmartEssCredsInfo();
  return !!(info.user && info.hasPassword && info.hasCompanyKey);
}

function parseLocalTs_(s) {
  // "2026-11-06 13:51:06" — місцевий час (часовий пояс скрипта — Europe/Kyiv)
  return new Date(String(s).replace(" ", "T"));
}

function findTimestamp_(dat) {
  let found = null;

  const visit = node => {
    if (found || !node || typeof node !== "object") return;

    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }

    if ((node.title || node.name || node.par) === "Timestamp" && node.val) {
      found = node.val;
      return;
    }

    Object.keys(node).forEach(k => visit(node[k]));
  };

  visit(dat);

  return found;
}

// Годинник інвертора може бути зсунутий (у другого — на годину вперед),
// а графіки DESS — у часі інвертора. Зсув = час останніх даних − зараз,
// округлений до години (менше 45 хв вважаємо запізненням вивантаження).
function smartEssClockOffsetH_(device) {
  const last = smartEssLastData(device);

  if (last.err !== 0)
    return 0;

  const ts = findTimestamp_(last.dat);

  if (!ts)
    return 0;

  const diffH = (parseLocalTs_(ts).getTime() - Date.now()) / 3600000;

  return Math.abs(diffH) < 0.75 ? 0 : Math.round(diffH);
}

// Список інверторів зі зсувами годинників — раз на добу
function smartEssDevicesCached_() {
  const props = PropertiesService.getScriptProperties();

  try {
    const cached = JSON.parse(props.getProperty(SMARTESS_DEVICES_PROPERTY) || "null");

    if (cached && Date.now() - cached.ts < 24 * 3600000)
      return cached.devices;
  } catch (e) {
    // перечитаємо
  }

  const devices =
    smartEssListDevices().map(d =>
      Object.assign(d, { offsetH: smartEssClockOffsetH_(d) })
    );

  props.setProperty(
    SMARTESS_DEVICES_PROPERTY,
    JSON.stringify({ ts: Date.now(), devices: devices })
  );

  return devices;
}

function ymdLocal_(d) {
  return Utilities.formatDate(d, "Europe/Kyiv", "yyyy-MM-dd");
}

// Точки графіка параметра в реальному часі за [from, to).
// З урахуванням зсуву годинника може знадобитися сусідня дата інвертора.
function smartEssPoints_(device, parameter, from, to) {
  const offsetMs = (device.offsetH || 0) * 3600000;

  const dates = {};
  dates[ymdLocal_(new Date(from.getTime() + offsetMs))] = true;
  dates[ymdLocal_(new Date(to.getTime() - 1 + offsetMs))] = true;

  const points = [];

  Object.keys(dates).forEach(dateStr => {
    const r = smartEssDayChart(device, parameter, dateStr);

    if (r.err !== 0)
      throw new Error(parameter + " " + dateStr + ": " + (r.desc || ("помилка " + r.err)));

    ((r.dat && r.dat.detail) || []).forEach(p => {
      const t = parseLocalTs_(p.ts).getTime() - offsetMs;

      if (t >= from.getTime() && t < to.getTime())
        points.push({ t: t, kw: Number(p.val) || 0 });
    });
  });

  return points.sort((a, b) => a.t - b.t);
}

// Інтеграл кВт → кВт·год; окремо ніч/день за нічним тарифом контролера.
// Кожен відрізок між точками — за значенням на його початку, не довше
// SMARTESS_MAX_STEP_MS; решта — пропуск даних.
// Погодинно (місцева година [h, h+1)): hourKWh — енергія, hourCover — скільки
// годин із цієї години покрито даними (для погодинного калібрування прогнозу).
function integratePoints_(points, from, to, nightStart, nightEnd) {
  const res = {
    kWh: 0, nightKWh: 0, dayKWh: 0, nightHours: 0, dayHours: 0, gapHours: 0,
    hourKWh: new Array(24).fill(0),
    hourCover: new Array(24).fill(0)
  };

  if (!points.length) {
    res.gapHours = (to - from) / 3600000;
    return res;
  }

  const lead = points[0].t - from.getTime();
  if (lead > SMARTESS_MAX_STEP_MS) res.gapHours += lead / 3600000;

  points.forEach((p, i) => {
    const next = i + 1 < points.length ? points[i + 1].t : to.getTime();
    const span = next - p.t;
    const dtMs = Math.min(span, SMARTESS_MAX_STEP_MS);

    if (span > SMARTESS_MAX_STEP_MS)
      res.gapHours += (span - SMARTESS_MAX_STEP_MS) / 3600000;

    const h = dtMs / 3600000;
    const kWh = p.kw * h;
    const start = new Date(p.t);
    const hour = start.getHours() + start.getMinutes() / 60;

    res.kWh += kWh;

    if (isInsideWindow(hour, nightStart, nightEnd)) {
      res.nightKWh += kWh;
      res.nightHours += h;
    } else {
      res.dayKWh += kWh;
      res.dayHours += h;
    }

    // відрізок може перетнути межу години — ділимо пропорційно
    let t = p.t;
    const end = p.t + dtMs;

    while (t < end) {
      const d = new Date(t);
      const hourEnd = new Date(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours() + 1).getTime();
      const partMs = Math.min(end, hourEnd) - t;

      res.hourKWh[d.getHours()] += p.kw * partMs / 3600000;
      res.hourCover[d.getHours()] += partMs / 3600000;
      t += partMs;
    }
  });

  return res;
}

// Підсумки за [from, to) по всіх інверторах: генерація, споживання
// (усього, вночі, вдень), повнота. Кидає помилку, якщо SmartESS не відповів.
// pvHourly — генерація всіх інверторів по годинах; pvCover — покриття години
// даними (найменше серед інверторів: година повна, лише якщо повна в кожного).
function smartEssEnergy(from, to, nightStart, nightEnd) {
  const devices = smartEssDevicesCached_();

  const total = {
    pvKWh: 0,
    loadKWh: 0,
    nightKWh: 0,
    dayKWh: 0,
    nightHours: 0,
    dayHours: 0,
    pvHourly: new Array(24).fill(0),
    loadHourly: new Array(24).fill(0),
    pvCover: new Array(24).fill(devices.length ? 1 : 0),
    complete: devices.length > 0,
    gaps: []
  };

  devices.forEach(d => {
    const pv = integratePoints_(smartEssPoints_(d, SMARTESS_PV_PARAM, from, to), from, to, nightStart, nightEnd);
    const load = integratePoints_(smartEssPoints_(d, SMARTESS_LOAD_PARAM, from, to), from, to, nightStart, nightEnd);

    total.pvKWh += pv.kWh;
    total.loadKWh += load.kWh;
    total.nightKWh += load.nightKWh;
    total.dayKWh += load.dayKWh;

    for (let h = 0; h < 24; h++) {
      total.pvHourly[h] += pv.hourKWh[h];
      total.loadHourly[h] += load.hourKWh[h];
      total.pvCover[h] = Math.min(total.pvCover[h], pv.hourCover[h]);
    }

    // години — однакові для всіх інверторів, беремо найменше покриття
    total.nightHours = total.nightHours ? Math.min(total.nightHours, load.nightHours) : load.nightHours;
    total.dayHours = total.dayHours ? Math.min(total.dayHours, load.dayHours) : load.dayHours;

    const gap = Math.max(pv.gapHours, load.gapHours);

    if (gap > SMARTESS_MAX_GAP_H) {
      total.complete = false;
      total.gaps.push(d.alias + ": бракує " + gap.toFixed(1) + " год даних");
    }
  });

  return total;
}

// --------------------------------------------------
// Перевірка з'єднання (кнопка на сторінці енергоменеджера)
// Повертає лише несекретне: інвертори й назви параметрів.
// --------------------------------------------------

function testSmartEssConnection() {
  try {
    const devices = smartEssListDevices();

    const result = {
      ok: true,
      devices: devices.map(d => ({ alias: d.alias, pn: d.pn, status: d.status }))
    };

    // перевірка — завжди зі свіжим списком і зсувами годинників
    PropertiesService.getScriptProperties().deleteProperty(SMARTESS_DEVICES_PROPERTY);

    const cached = smartEssDevicesCached_();

    result.devices.forEach(d => {
      const c = cached.find(x => x.pn === d.pn);
      d.offsetH = c ? c.offsetH : 0;
    });

    // сьогоднішні підсумки (межі ночі — стандартні 23–8, лише для показу)
    const from = new Date();
    from.setHours(0, 0, 0, 0);

    const e = smartEssEnergy(from, new Date(), 23, 8);

    result.today =
      "генерація " + e.pvKWh.toFixed(2) + " кВт·год, споживання " + e.loadKWh.toFixed(2) +
      " кВт·год (ніч " + e.nightKWh.toFixed(2) + ", день " + e.dayKWh.toFixed(2) + ")" +
      (e.gaps.length ? "; " + e.gaps.join("; ") : "");

    return result;

  } catch (e) {
    return { ok: false, error: String(e.message || e) };
  }
}

// З мережі за [from, to): вдень і вночі (за нічним вікном) і погодинно, кВт·год — для ранкового звіту
// й позначки «сонце зрізане» енергоменеджера. Параметр мережі — Script Property energy_analysis_grid_param
// (як у хмарі будинку), інакше GRID_ACTIVE_POWER; «-» — інвертор мережу не віддає, повертаємо null
function smartEssGridEnergy_(from, to, nightStart, nightEnd) {
  const param = PropertiesService.getScriptProperties().getProperty("energy_analysis_grid_param") || "GRID_ACTIVE_POWER";
  if (param === "-") return null;

  let day = 0, night = 0;
  const hourKWh = new Array(24).fill(0);
  smartEssDevicesCached_().forEach(d => {
    const g = integratePoints_(smartEssPoints_(d, param, from, to).map(x => ({ t: x.t, kw: Math.max(0, x.kw) })),
      from, to, nightStart, nightEnd);
    day += g.dayKWh;
    night += g.nightKWh;
    for (let h = 0; h < 24; h++) hourKWh[h] += g.hourKWh[h];
  });
  return { dayKWh: day, nightKWh: night, hourKWh: hourKWh };
}


// ===== telegram.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
// Сповіщення в Telegram. Чатів може бути кілька: властивість telegram_chat — ID через кому
// (майстер «Налаштувати», крок «Telegram»; старий запис з одним ID працює як і раніше).
function telegramChatIds_() {
  return String(PropertiesService.getScriptProperties().getProperty("telegram_chat") || "")
    .split(",").map(s => s.trim()).filter(Boolean);
}

function sendTelegram(text)
{
  const token = PropertiesService
      .getScriptProperties()
      .getProperty("telegram_token");

  const chats = telegramChatIds_();

  if (!token || !chats.length)
    return;

  chats.forEach(chatId =>
    UrlFetchApp.fetch(
      "https://api.telegram.org/bot" +
      token +
      "/sendMessage",
      {
        method: "post",
        payload:
        {
          chat_id: chatId,
          text: text,
          parse_mode: "Markdown"
        },
        muteHttpExceptions: true
      }
    ));
}


// ===== watchdog.js =====
// SPDX-FileCopyrightText: 2026 Kirill Zakharenkov, Mykhailo Virych
// SPDX-License-Identifier: AGPL-3.0-or-later
const WATCHDOG_TIMEOUT_MIN = 10;
function watchdog()
{
  const props =
    PropertiesService.getScriptProperties();

  const controllers =
    JSON.parse(
      props.getProperty("last_status") || "[]"
    );

  const alerts =
    JSON.parse(
      props.getProperty("watchdog_alerts") || "{}"
    );

  const now = Date.now();

  controllers.forEach(c =>
  {
    if (!c.lastUpdate)
      return;

    const last =
      new Date(c.lastUpdate).getTime();

    const offline =
      (now - last) >
      WATCHDOG_TIMEOUT_MIN * 60 * 1000;

    const id =
      c.controllerId;

    const name =
      c.name || id;

    //--------------------------------------------------
    // OFFLINE
    //--------------------------------------------------

    if (offline)
    {
      if (!alerts[id])
      {
        sendTelegram(
          "❌ Контролер *" +
          name +
          "* не виходить на зв'язок більше " +
          WATCHDOG_TIMEOUT_MIN +
          " хв."
        );

        alerts[id] = true;
      }
    }

    //--------------------------------------------------
    // ONLINE AGAIN
    //--------------------------------------------------

    else
    {
      if (alerts[id])
      {
        sendTelegram(
          "✅ Контролер *" +
          name +
          "* знову онлайн."
        );

        delete alerts[id];
      }
    }
  });

  props.setProperty(
    "watchdog_alerts",
    JSON.stringify(alerts)
  );
}
