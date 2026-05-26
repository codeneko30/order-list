import {
    LayoutDashboard,
    ShoppingCart,
    Box,
    Users,
    Package,
    BadgePercent,
    LineChart,
    Star,
    Settings,
    CircleHelp,
  } from "../icons/icon";
  
  export const mainNav = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Orders", icon: ShoppingCart },
    { label: "Products", icon: Box, active: true },
    { label: "Customers", icon: Users },
  ];
  
  export const operationsNav = [
    { label: "Inventory", icon: Package },
    { label: "Promotions", icon: BadgePercent },
    { label: "Analytics", icon: LineChart },
    { label: "Reviews", icon: Star },
  ];
  
  export const bottomNav = [
    { label: "Settings", icon: Settings },
    { label: "Help", icon: CircleHelp },
  ];