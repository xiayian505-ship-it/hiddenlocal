/* 宿主僅處理資料渲染及父層關閉時的子層重置；互斥由 SlowlyAccordion 提供。 */
(function () {
  'use strict';

  const directory = document.getElementById('shop-directory');
  const categories = [
    ['chain', '啊那就連鎖店'],
    ['local', '誰說水餃店只有賣水餃'],
    ['all', '我就想一次看全部']
  ];
  const instances = new Map();

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function section(key, title, groupName, className) {
    const details = el('details', undefined, className);
    details.dataset.accordionId = key;
    // 原生 name 也可在目前支援它的瀏覽器提供互斥，外部核心仍照常初始化。
    details.setAttribute('name', groupName);
    details.append(el('summary', title));
    return details;
  }

  function group(className) {
    const root = el('div', undefined, className);
    root.setAttribute('data-slowly-accordion', '');
    return root;
  }

  function addField(list, label, values) {
    const dd = el('dd');
    for (const value of Array.isArray(values) ? values : [values]) {
      dd.append(typeof value === 'string' ? el('span', value) : value);
    }
    list.append(el('dt', label), dd);
  }

  function renderShop(shop, groupName) {
    const details = section(shop.id, shop.name, groupName, 'shop');
    const info = el('div', undefined, 'shop-information');
    const list = el('dl');
    const phone = el('a', shop.phone);
    phone.href = 'tel:' + shop.phone.replace(/\D/g, '');
    addField(list, '地址', shop.address);
    addField(list, '營業時間', shop.hours);
    addField(list, '公休日', shop.closed);
    addField(list, '電話', phone);
    if (shop.note) addField(list, '備註', shop.note);
    const map = el('a', 'Google Maps 導航 ↗', 'map-link');
    const params = new URLSearchParams({api: '1', query: shop.name + ' ' + shop.address});
    if (shop.placeId) params.set('query_place_id', shop.placeId);
    map.href = 'https://www.google.com/maps/search/?' + params.toString();
    map.target = '_blank';
    map.rel = 'noopener noreferrer';
    map.setAttribute('aria-label', shop.name + '的 Google Maps 導航（另開分頁）');
    info.append(list, map);
    details.append(info);
    return details;
  }

  function renderShopList(shops, groupName) {
    const root = group('shop-list');
    shops.forEach(shop => root.append(renderShop(shop, groupName)));
    return root;
  }

  categories.forEach(([key, title]) => {
    const outer = section(key, title, 'dumpling-category', 'category');
    const selected = key === 'all' ? HIDDEN_LOCAL_DUMPLINGS : HIDDEN_LOCAL_DUMPLINGS.filter(shop => shop.group === key);
    // 全部模式直接顯示所有店家，不重複資料。
    outer.append(renderShopList(selected, 'dumpling-shops-' + key));
    directory.append(outer);
  });

  const groups = [directory, ...directory.querySelectorAll('[data-slowly-accordion]')];
  if (window.SlowlyAccordion) {
    groups.forEach(root => instances.set(root, window.SlowlyAccordion.create(root, { multiple: false })));
  } else {
    console.warn('軍火庫 Accordion 未載入；使用瀏覽器原生 details/name。');
  }

  // 每個群組獨立；關閉上層時，再清除它所包含的下層開啟狀態。
  directory.querySelectorAll('.category').forEach(parent => {
    parent.addEventListener('toggle', () => {
      if (parent.open) return;
      parent.querySelectorAll('[data-slowly-accordion]').forEach(root => {
        const instance = instances.get(root);
        if (instance) instance.close_all();
        else root.querySelectorAll(':scope > details[open]').forEach(node => { node.open = false; });
      });
    });
  });
})();
