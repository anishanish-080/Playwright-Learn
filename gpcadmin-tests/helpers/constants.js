/**
 * Test constants and demo account credentials
 */

const BASE_URL = "https://gpcadmin-test.itrobes.in";

// Demo accounts from the login page
const DEMO_ACCOUNTS = {
  system: {
    email: "support@itrobes.com",
    password: "GPCdemo@2025",
    role: "System",
    description: "Full system + developer tools",
  },
  systemAdmin: {
    email: "ahmad@gulfpartscenter.com",
    password: "password",
    role: "System",
    description: "Full system access",
  },
  ceo: {
    email: "fatima@gulfpartscenter.com",
    password: "password",
    role: "CEO",
    description: "All approvals, full access",
  },
  purchaseManager: {
    email: "sara@gulfpartscenter.com",
    password: "password",
    role: "Purchase Manager",
    description: "PO, GRN, suppliers, procurement",
  },
  salesManager: {
    email: "mohammed@gulfpartscenter.com",
    password: "password",
    role: "Sales Manager",
    description: "Customers, quotations, orders, delivery",
  },
  salesEngineer: {
    email: "zainab@gulfpartscenter.com",
    password: "password",
    role: "Sales Engineer",
    description: "Technical sales, part validation",
  },
  storeManager: {
    email: "noora@gulfpartscenter.com",
    password: "password",
    role: "Store Manager",
    description: "Stock control, transfers, dispatch",
  },
  inventoryManager: {
    email: "ali@gulfpartscenter.com",
    password: "password",
    role: "Inventory Manager",
    description: "Products, categories, brands, stock, imports",
  },
  technicalResearch: {
    email: "khalid@gulfpartscenter.com",
    password: "password",
    role: "Technical Research Manager",
    description: "Products, part numbers, research",
  },
  financeManager: {
    email: "hassan@gulfpartscenter.com",
    password: "password",
    role: "Finance Manager",
    description: "Finance, receivables, payables, expenses",
  },
  socialMedia: {
    email: "maryam@gulfpartscenter.com",
    password: "password",
    role: "Social Media Team",
    description: "Blog, banners, pages, content",
  },
  receivingDispatch: {
    email: "yusuf@gulfpartscenter.com",
    password: "password",
    role: "Receiving / Dispatch",
    description: "GRN, delivery notes, dispatch",
  },
};

// Default account used for authenticated tests
const DEFAULT_ACCOUNT = DEMO_ACCOUNTS.system;

// Common test timeouts
const TIMEOUTS = {
  pageLoad: 30000,
  apiResponse: 15000,
  animation: 1000,
  debounce: 500,
};

// Common selectors used across the admin panel (Ant Design based)
const SELECTORS = {
  // Layout
  sidebar: ".ant-layout-sider",
  sidebarMenu: ".ant-menu",
  sidebarMenuItem: ".ant-menu-item",
  header: ".ant-layout-header",
  content: ".ant-layout-content",
  breadcrumb: ".ant-breadcrumb",

  // Forms
  formItem: ".ant-form-item",
  input: ".ant-input",
  select: ".ant-select",
  selectDropdown: ".ant-select-dropdown",
  datePicker: ".ant-picker",
  checkbox: ".ant-checkbox",
  radio: ".ant-radio",
  upload: ".ant-upload",
  switch: ".ant-switch",

  // Tables
  table: ".ant-table",
  tableRow: ".ant-table-row",
  tableCell: ".ant-table-cell",
  tablePagination: ".ant-pagination",

  // Buttons
  primaryButton: ".ant-btn-primary",
  defaultButton: ".ant-btn-default",
  dangerButton: ".ant-btn-dangerous",

  // Feedback
  message: ".ant-message",
  notification: ".ant-notification",
  modal: ".ant-modal",
  modalConfirm: ".ant-modal-confirm",
  drawer: ".ant-drawer",
  spin: ".ant-spin",
  skeleton: ".ant-skeleton",

  // Navigation
  tabs: ".ant-tabs",
  tabItem: ".ant-tabs-tab",
  dropdown: ".ant-dropdown",

  // Data display
  card: ".ant-card",
  tag: ".ant-tag",
  badge: ".ant-badge",
  tooltip: ".ant-tooltip",
  popover: ".ant-popover",
};

module.exports = {
  BASE_URL,
  DEMO_ACCOUNTS,
  DEFAULT_ACCOUNT,
  TIMEOUTS,
  SELECTORS,
};
