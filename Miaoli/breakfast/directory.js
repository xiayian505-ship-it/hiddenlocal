/* 店家資料渲染。沿用軍火庫 SlowlyAccordion，無分類、直接互斥開合。 */
(function () {
  'use strict';

  const directory = document.getElementById('shop-directory');

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function addField(list, label, values) {
    const dd = el('dd');
    for (const value of Array.isArray(values) ? values : [values]) {
      dd.append(typeof value === 'string' ? el('span', value) : value);
    }
    list.append(el('dt', label), dd);
  }

  function mapURL(shop) {
    if (shop.map) return shop.map;
    const params = new URLSearchParams({
      api: '1',
      query: shop.name + ' ' + (shop.mapAddress || shop.address)
    });
    if (shop.placeId) params.set('query_place_id', shop.placeId);
    return 'https://www.google.com/maps/search/?' + params.toString();
  }

  function renderShop(shop) {
    const details = el('details', undefined, 'shop');
    details.dataset.accordionId = shop.id;
    details.setAttribute('name', 'breakfast-shops');
    details.append(el('summary', shop.name));

    const info = el('div', undefined, 'shop-information');
    const list = el('dl');

    addField(list, '地址', shop.address);
    addField(list, '營業時間', shop.hours);
    addField(list, '公休日', shop.closed);
    if (shop.phone) {
      const phone = el('a', shop.phone);
      phone.href = 'tel:' + (shop.tel || shop.phone.replace(/\D/g, ''));
      addField(list, '電話', phone);
    }
    if (shop.note) addField(list, '備註', shop.note);

    const map = el('a', 'Google Maps 導航 ↗', 'map-link');
    map.href = mapURL(shop);
    map.target = '_blank';
    map.rel = 'noopener noreferrer';
    map.setAttribute('aria-label', shop.name + '的 Google Maps 導航（另開分頁）');
    info.append(list, map);
    details.append(info);
    return details;
  }

  HIDDEN_LOCAL_BREAKFAST.forEach(shop => directory.append(renderShop(shop)));

  if (window.SlowlyAccordion) {
    window.SlowlyAccordion.create(directory, { multiple: false });
  } else {
    // 若外部核心暫時無法載入，舊版瀏覽器也保留互斥行為。
    const shops = Array.from(directory.querySelectorAll(':scope > details'));
    shops.forEach(shop => shop.addEventListener('toggle', () => {
      if (shop.open) shops.forEach(other => {
        if (other !== shop) other.open = false;
      });
    }));
  }
})();
