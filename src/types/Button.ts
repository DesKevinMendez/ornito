export type ButtonVariant = "primary" | "secondary" | "outline" | "primary-outline" | "danger" | "danger-outline" | "overlay" | "link";

export type IconButtonVariant = Exclude<ButtonVariant, "link">;
