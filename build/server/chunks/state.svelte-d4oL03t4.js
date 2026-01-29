import { u as noop } from './context-hBREqJvE.js';
import './exports-CA5lG8jS.js';

const is_legacy = noop.toString().includes("$$") || /function \w+\(\) \{\}/.test(noop.toString());
if (is_legacy) {
  ({
    url: new URL("https://example.com")
  });
}
//# sourceMappingURL=state.svelte-d4oL03t4.js.map
