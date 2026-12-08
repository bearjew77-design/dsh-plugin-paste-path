window.__ModuleLoader__.load({
  id: 'dsh-plugin-paste-path',
  factory(require) {
    const EDITABLE = 'textarea, input, [contenteditable="true"], [contenteditable=""]';
    const INSERTED_FLAG = '__dshPastePathInserted';

    function hostPath(file) {
      const bridge = globalThis.__DSH_HOST_PATHS__;
      if (!bridge || typeof bridge.pathFor !== 'function') return '';
      try {
        const p = bridge.pathFor(file);
        return typeof p === 'string' ? p : '';
      } catch (_) {
        return '';
      }
    }

    // 粘贴的如果只是截图/网页图片，拿不到本地路径，交回原有行为（上传附件）
    function pastedPaths(clipboardData) {
      const files = clipboardData && clipboardData.files;
      if (!files || files.length === 0) return [];
      const out = [];
      for (let i = 0; i < files.length; i += 1) {
        const p = hostPath(files[i]);
        if (p) out.push(p);
      }
      return out;
    }

    function focusInEditor(target) {
      const el = target && target.closest ? target.closest(EDITABLE) : null;
      return el !== null;
    }

    function insertPlainText(text) {
      try {
        if (document.execCommand('insertText', false, text)) return true;
      } catch (_) {}
      const el = document.activeElement;
      if (!el || typeof el.dispatchEvent !== 'function') return false;
      try {
        const dt = new DataTransfer();
        dt.setData('text/plain', text);
        const ev = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true });
        ev[INSERTED_FLAG] = true;
        el.dispatchEvent(ev);
        return true;
      } catch (_) {
        return false;
      }
    }

    function onPaste(event) {
      if (event[INSERTED_FLAG]) return;
      const paths = pastedPaths(event.clipboardData);
      if (paths.length === 0) return;
      const target = event.target instanceof Element ? event.target : document.activeElement;
      if (!focusInEditor(target)) return;      // 不在输入框里粘贴 → 保留“加附件”的原有行为

      event.preventDefault();
      event.stopPropagation();
      insertPlainText(paths.join('\n'));
    }

    return {
      inject: [],
      apply(ctx) {
        const install = () => {
          window.addEventListener('paste', onPaste, true);
          return () => window.removeEventListener('paste', onPaste, true);
        };
        if (typeof ctx.effect === 'function') ctx.effect(install);
        else install();
      },
    };
  },
});
