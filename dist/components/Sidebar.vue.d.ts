import { RoutesLink } from '../types/RoutesLink';
interface Props {
    isCollapsed: boolean;
    logo: string;
    title: string;
    subtitle: string;
    version: string;
    menuItems: RoutesLink[];
}
type __VLS_Slots = {
    footer?: (props: {
        isCollapsed: boolean;
    }) => unknown;
};
declare const __VLS_base: import('vue').DefineComponent<Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: () => any;
    "toggle-collapse": () => any;
}, string, import('vue').PublicProps, Readonly<Props> & Readonly<{
    onClose?: (() => any) | undefined;
    "onToggle-collapse"?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
