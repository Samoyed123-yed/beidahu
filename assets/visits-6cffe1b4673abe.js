// Standalone, production only. Does not import the game or subscribe to its frame loop.
const SITE = 'https://samoyed123-yed.github.io';
const PATHS = ['/beidahu/', '/beidahu/index.html', '/beidahu/hk.html'];
const ID = 'stories-count:v1';
const OFF = 'stories-count:off';
const validId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

export function band(raw, total) {
  let done = 0;
  try {
    const saved = JSON.parse(raw);
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
      done = Object.values(saved).filter(x => x?.done === true).length;
    }
  } catch { /* unreadable save still counts as entered */ }
  if (done === 0) return 1;
  return Math.min(6, 2 + Math.floor(4 * done / total));
}

export function entered(w, hk) {
  const game = hk ? w.__HK__ : w.__STORIES__;
  return game?.ready === true && !game.entrance?.active &&
    w.document.getElementById('atlas')?.style.visibility === 'visible';
}

export function observe(w, { url, key }) {
  const { location, navigator, document } = w;
  if (location.origin !== SITE || !PATHS.includes(location.pathname) ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1' || navigator.webdriver ||
      new URLSearchParams(location.search).get('persist') === '0') return;
  const hk = location.pathname.endsWith('/hk.html');
  const storage = w.localStorage;
  let visit, sent = -1, best = 0, failures = 0, retryAt = 0, stopped = false;
  let timer, notice, styles;
  const pending = new Map();
  function stop() {
    stopped = true;
    w.clearInterval(timer);
    for (const ctrl of pending.values()) ctrl.abort();
    document.removeEventListener('visibilitychange', changed);
    w.removeEventListener('pagehide', final);
    w.removeEventListener('online', changed);
    w.removeEventListener('storage', storageChanged);
    notice?.remove();
    styles?.remove();
  }
  function inform() {
    // The two opening films swallow all input. Only offer the switch on the
    // cover (including its phone/desktop message), never over either film.
    if (document.body.classList.contains('playing')) return;
    styles = document.createElement('style');
    styles.textContent = 'body.playing #stories-count-control{display:none}';
    document.head.append(styles);
    notice = document.createElement('button');
    notice.id = 'stories-count-control';
    notice.type = 'button';
    notice.textContent = storage.getItem(OFF) ? '已关闭统计 · 开启统计' : '统计浏览器访问与印章进度档位 · 关闭后续统计';
    notice.style.cssText = 'position:fixed;z-index:2147483150;bottom:10px;right:12px;max-width:95vw;padding:5px 9px;color:#fff8ea;background:#231d16b0;border:0;border-radius:3px;cursor:pointer;font:12px/1.5 system-ui';
    notice.addEventListener('keydown', e => e.stopPropagation());
    notice.addEventListener('click', e => {
      e.stopPropagation();
      try {
        if (storage.getItem(OFF)) storage.removeItem(OFF);
        else storage.setItem(OFF, '1');
        restart();
      } catch { stop(); }
    });
    document.body.append(notice);
  }
  function restart() {
    stop();
    observe(w, {url,key});
  }
  function storageChanged(e) {
    if (e.key === OFF) return restart();
    if (e.key === null || (e.key === ID && visit && visit !== e.newValue)) stop();
  }
  function identify() {
    if (visit || stopped || storage.getItem(OFF) || document.hidden) return;
    let id = storage.getItem(ID);
    if (!validId.test(id)) {
      id = w.crypto.randomUUID();
      storage.setItem(ID, id);
      if (storage.getItem(ID) !== id) return;
    }
    visit = id;
    tick();
  }
  function start() {
    if (navigator.locks?.request) {
      navigator.locks.request(ID, identify).catch(stop);
    } else {
      try { identify(); } catch { stop(); }
    }
  }
  // A first visible cover contributes (0,0). Only inspect a chapter after its
  // opening has finished. The server merges the two bands with GREATEST.
  function tick(leaving = false) {
    try {
      if (stopped || !visit || (!leaving && document.hidden)) return;
      if (storage.getItem(OFF) || storage.getItem(ID) !== visit) return stop();
      if (entered(w, hk)) {
        const raw = storage.getItem(hk ? 'stories:hk:achievements:v1' : 'stories:achievements:v1');
        const unlocked = band(raw, hk ? 32 : 48);
        if (unlocked > best) { best = unlocked; retryAt = 0; }
      }
      if (best <= sent || pending.has(best) || (!leaving && (pending.size || Date.now() < retryAt))) return;
      const level = best;
      const ctrl = new AbortController();
      pending.set(level, ctrl);
      const timeout = w.setTimeout(() => ctrl.abort(), 12000);
      w.fetch(url + '/rest/v1/rpc/stories_visit', {
        method: 'POST', keepalive: true, credentials: 'omit', cache: 'no-store',
        redirect: 'error', referrerPolicy: 'no-referrer', signal: ctrl.signal,
        headers: { apikey: key, 'Content-Type': 'application/json' },
        body: JSON.stringify({visit_id:visit, north:hk ? 0 : level, harbour:hk ? level : 0})
      }).then(r => {
        if (!r.ok) throw new Error();
        sent = Math.max(sent, level);
        failures = 0; retryAt = 0;
      }).catch(() => {
        if (level === best) retryAt = Date.now() + Math.min(300000, 3000 * 2 ** Math.min(failures++,7));
      }).finally(() => {
        w.clearTimeout(timeout);
        pending.delete(level);
        if (best > level) tick();
      });
    } catch { stop(); }
  }
  function final() { tick(true); }
  function changed() {
    if (stopped) return;
    if (document.hidden) return final();
    if (!visit) return start();
    if (navigator.onLine) retryAt = 0;
    tick();
  }
  inform();
  w.addEventListener('storage', storageChanged);
  if (storage.getItem(OFF)) return stop;
  timer = w.setInterval(() => tick(), 3000);
  document.addEventListener('visibilitychange', changed);
  w.addEventListener('pagehide', final);
  w.addEventListener('online', changed);
  if (!document.hidden) start();
  return stop;
}

try { observe(window, {"url":"https://gkhxsfsidsvxtddcedgz.supabase.co","key":"sb_publishable_0zrMW-6TXtXbF-jIxb_2ng_XKYVid_b"}); } catch { /* privacy mode */ }
