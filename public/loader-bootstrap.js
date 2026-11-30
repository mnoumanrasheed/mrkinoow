try {
  var navigation = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  var isReload = navigation && navigation.type === 'reload';
  document.documentElement.dataset.loader = !isReload && sessionStorage.getItem('mrkinoow-cinematic-loader-v2') ? 'seen' : 'show';
} catch (error) {
  document.documentElement.dataset.loader = 'show';
}
