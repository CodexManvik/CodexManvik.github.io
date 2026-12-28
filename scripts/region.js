// Put in the <head> of /services/ by prerender.mjs. Visitors whose device is set to Indian time go to the India page before anything is drawn.
// No location lookup and no request: the time zone is already on the device. "?region=world" stays here, and is remembered.
(function () {
  var search = new URLSearchParams(location.search);
  var stay = search.get('region') === 'world';
  var zone = '';
  try {
    if (stay) localStorage.setItem('region', 'world');
    stay = stay || localStorage.getItem('region') === 'world';
  } catch (e) {}
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch (e) {}
  if (stay || !/^Asia\/(Kolkata|Calcutta)$/.test(zone)) return;
  var root = document.documentElement;
  root.style.visibility = 'hidden';
  setTimeout(function () { root.style.visibility = ''; }, 3000); // in case the other page cannot be reached
  location.replace('/services/india/' + location.search + (search.get('demo') ? '#estimate' : location.hash));
})();
