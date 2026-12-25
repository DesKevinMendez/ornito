import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, ref } from "vue";

import CollapseTransition from "../../src/components/CollapseTransition.vue";

describe("CollapseTransition", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("applies the full height before it starts closing", async () => {
    const open = ref(true);
    const Host = defineComponent({
      setup: () => () =>
        h(CollapseTransition, () =>
          open.value ? h("div", { id: "panel" }, "Content") : null,
        ),
    });
    const wrapper = mount(Host, {
      attachTo: document.body,
      global: { stubs: { transition: false } },
    });
    const panel = wrapper.get<HTMLElement>("#panel").element;
    const heightsAtReflow: string[] = [];
    vi.spyOn(panel, "scrollHeight", "get").mockReturnValue(120);
    vi.spyOn(panel, "offsetHeight", "get").mockImplementation(() => {
      heightsAtReflow.push(panel.style.height);
      return 120;
    });

    open.value = false;
    await wrapper.vm.$nextTick();

    expect(heightsAtReflow).toContain("120px");
    wrapper.unmount();
  });
});
