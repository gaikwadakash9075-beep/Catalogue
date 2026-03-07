export interface NavItem {
    displayName: string;
    iconName: string;
    route?: string;
    status?: boolean;
    children?: NavItem[];
}