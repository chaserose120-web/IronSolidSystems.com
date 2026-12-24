const pageShell = document.querySelector(".app-shell");
const siteNav = document.getElementById("site-nav");
const menuToggle = document.querySelector(".menu-toggle");
const authSection = document.getElementById("auth-panel");
const appSections = document.getElementById("app-sections");
const sidebarUser = document.getElementById("sidebar-user");
const currentUserName = document.getElementById("current-user-name");
const currentUserEmail = document.getElementById("current-user-email");
const topbarUser = document.getElementById("topbar-user");
const topbarUserName = document.getElementById("topbar-user-name");
const topbarUserEmail = document.getElementById("topbar-user-email");
const openSettingsButton = document.getElementById("open-settings-button");
const dashboardJobs = document.getElementById("dashboard-jobs");
const dashboardJobsMessage = document.getElementById("dashboard-jobs-message");
const dashboardGreeting = document.getElementById("dashboard-greeting");
const jobCount = document.getElementById("job-count");
const workspaceTabs = document.querySelectorAll(".workspace-tabs");
const workspaceFolders = document.getElementById("workspace-folders");
const jobsBrowserTitle = document.getElementById("jobs-browser-title");
const clearFolderFilter = document.getElementById("clear-folder-filter");
const dashboardSection = document.getElementById("dashboard");
const createJobSection = document.getElementById("create-job");
const jobsListSection = document.getElementById("jobs-list");
const settingsPanel = document.getElementById("settings-panel");
const howToPanel = document.getElementById("how-to-panel");
const supportPanel = document.getElementById("support-panel");
const openHowToNavButton = document.getElementById("open-how-to-nav");
const openSupportNavButton = document.getElementById("open-support-nav");
const openSettingsNavButton = document.getElementById("open-settings-nav");
const closeSettingsButton = document.getElementById("close-settings-button");
const closeHowToButton = document.getElementById("close-how-to-button");
const closeSupportButton = document.getElementById("close-support-button");
const copySupportEmailButton = document.getElementById("copy-support-email-button");
const supportEmail = document.getElementById("support-email");
const supportMessage = document.getElementById("support-message");
const themeColorSelect = document.getElementById("theme-color-select");
const textColorSelect = document.getElementById("text-color-select");
const installHelper = document.getElementById("install-helper");
const installAppButton = document.getElementById("install-app-button");
const installHelperMessage = document.getElementById("install-helper-message");
const landingSignInButton = document.getElementById("landing-sign-in");
const landingCreateAccountButton = document.getElementById("landing-create-account");
const signInPanel = document.getElementById("sign-in-panel");
const createAccountPanel = document.getElementById("create-account-panel");

const signUpForm = document.getElementById("sign-up-form");
const signUpFullNameInput = document.getElementById("sign-up-full-name");
const signUpEmailInput = document.getElementById("sign-up-email");
const signUpPasswordInput = document.getElementById("sign-up-password");
const signUpConfirmPasswordInput = document.getElementById("sign-up-confirm-password");
const signUpMessage = document.getElementById("sign-up-message");
const signUpButton = document.getElementById("sign-up-button");
const copyAccountButton = document.getElementById("copy-account-button");
const signInForm = document.getElementById("sign-in-form");
const signInEmailInput = document.getElementById("sign-in-email");
const signInPasswordInput = document.getElementById("sign-in-password");
const signInMessage = document.getElementById("sign-in-message");
const signInButton = document.getElementById("sign-in-button");
const logOutButton = document.getElementById("log-out-button");

const jobForm = document.getElementById("job-form");
const formMessage = document.getElementById("form-message");
const submitButton = document.getElementById("job-submit");
const jobsMessage = document.getElementById("jobs-message");
const refreshJobsButton = document.getElementById("refresh-jobs");
const showAllJobsButton = document.getElementById("show-all-jobs");
const jobsBrowser = document.getElementById("jobs-browser");
const closeJobsBrowserButton = document.getElementById("close-jobs-browser");
const jobsSummaryList = document.getElementById("jobs-summary-list");
const jobDetailView = document.getElementById("job-detail-view");
const jobDetailTitle = document.getElementById("job-detail-title");
const jobDetailContent = document.getElementById("job-detail-content");
const closeJobDetailButton = document.getElementById("close-job-detail");
const reportPreview = document.getElementById("report-preview");
const reportPreviewTitle = document.getElementById("report-preview-title");
const reportPreviewContent = document.getElementById("report-preview-content");
const closeReportPreviewButton = document.getElementById("close-report-preview");
const joinCrewForm = document.getElementById("join-crew-form");
const joinCrewCodeInput = document.getElementById("join-crew-code");
const joinCrewRoleSelect = document.getElementById("join-crew-role");
const joinCrewMessage = document.getElementById("join-crew-message");
const joinCrewButton = document.getElementById("join-crew-button");
const photoModal = document.getElementById("photo-modal");
const photoModalImage = document.getElementById("photo-modal-image");
const closePhotoModalButton = document.getElementById("close-photo-modal");
const photoModalDescription = document.getElementById("photo-modal-description");
const photoPosition = document.getElementById("photo-position");
const previousPhotoButton = document.getElementById("previous-photo");
const nextPhotoButton = document.getElementById("next-photo");
let previewPhotos = [];
let previewPhotoIndex = 0;

const jobIndustrySelect = jobForm?.elements.namedItem("industry");
const jobTitleField = jobForm?.elements.namedItem("title");
const jobServiceDateField = jobForm?.elements.namedItem("service_date");
const jobWorkOrderField = jobForm?.elements.namedItem("work_order");
const jobCustomerField = jobForm?.elements.namedItem("customer");
const jobMachineField = jobForm?.elements.namedItem("machine");
const jobSerialField = jobForm?.elements.namedItem("serial");
const jobMeterHoursField = jobForm?.elements.namedItem("meter_hours");
const jobVehicleMilesField = jobForm?.elements.namedItem("vehicle_miles");
const jobQuickNotesField = jobForm?.elements.namedItem("quick_notes");
const jobComplaintField = jobForm?.elements.namedItem("complaint");
const jobCauseField = jobForm?.elements.namedItem("cause");
const jobCorrectionField = jobForm?.elements.namedItem("correction");
const jobTitleLabel = document.getElementById("label-title");
const jobWorkOrderLabel = document.getElementById("label-work-order");
const jobCustomerLabel = document.getElementById("label-customer");
const jobMachineLabel = document.getElementById("label-machine");
const jobSerialLabel = document.getElementById("label-serial");
const jobMeterHoursLabel = document.getElementById("label-meter-hours");
const jobVehicleMilesLabel = document.getElementById("label-vehicle-miles");
const jobMeterHoursWrapper = document.getElementById("field-meter-hours");
const jobVehicleMilesWrapper = document.getElementById("field-vehicle-miles");

let currentUser = null;
let currentView = "main";
let visibleJobs = [];
let activeWorkspace = "work";
let selectedFolderId = null;
let workspaceChosen = false;
let refreshCreateOrganization;
let selectedJobId = null;
let deferredInstallPrompt = null;
let jobsLoadRequestId = 0;

const THEME_STORAGE_KEY = "ironsolidsystems-theme-settings";
const DEFAULT_THEME_SETTINGS = {
  themeColor: "black",
  textColor: "white"
};

const JOB_FIELDS_SELECT = [
  "id",
  "user_id",
  "title",
  "status",
  "work_order",
  "customer",
  "machine",
  "serial",
  "industry",
  "service_date",
  "meter_hours",
  "vehicle_miles",
  "complaint",
  "cause",
  "correction",
  "quick_notes",
  "diagnostic_log",
  "diagnostic_revision",
  "job_workspace",
  "machine_folder_id",
  "machine_folder_name",
  "machine_folder_identifier",
  "confirmation",
  "segments",
  "warranty",
  "created_at",
  "crew_code",
  "crew_enabled"
].join(", ");

const THEME_PRESETS = {
  red: {
    bg: "#0F0708",
    sidebar: "#13090B",
    header: "#13090B",
    panel: "#1A0C0F",
    panelSoft: "#241116",
    panelElevated: "#30171D",
    border: "#52242D",
    accent: "#9B111E",
    accent2: "#FFFFFF",
    text: "#FFFFFF",
    mutedText: "#D6C5C8",
    buttonText: "#FFFFFF",
    danger: "#EF4444"
  },
  blue: {
    bg: "#050B16",
    sidebar: "#07111F",
    header: "#07111F",
    panel: "#0C1A2E",
    panelSoft: "#112544",
    panelElevated: "#17335F",
    border: "#284E86",
    accent: "#0033A0",
    accent2: "#FFFFFF",
    text: "#FFFFFF",
    mutedText: "#C8D4E8",
    buttonText: "#FFFFFF",
    danger: "#EF4444"
  },
  black: {
    bg: "#0B0D10",
    sidebar: "#101318",
    header: "#111418",
    panel: "#15191F",
    panelSoft: "#1B2028",
    panelElevated: "#202632",
    border: "#303744",
    accent: "#C8A24A",
    accent2: "#6B7280",
    text: "#F4F4F5",
    mutedText: "#A1A1AA",
    buttonText: "#111111",
    danger: "#DC2626"
  },
  white: {
    bg: "#0B0D10",
    sidebar: "#101318",
    header: "#111418",
    panel: "#15191F",
    panelSoft: "#1B2028",
    panelElevated: "#202632",
    border: "#303744",
    accent: "#C8A24A",
    accent2: "#6B7280",
    text: "#F4F4F5",
    mutedText: "#A1A1AA",
    buttonText: "#111111",
    danger: "#DC2626"
  },
  tan: {
    bg: "#E8D8BD",
    sidebar: "#2A2118",
    header: "#2A2118",
    panel: "#F3E7D0",
    panelSoft: "#E6D2AD",
    panelElevated: "#FFF3DB",
    border: "#8A6F4D",
    accent: "#6B4F2A",
    accent2: "#C7A66A",
    text: "#1F160E",
    mutedText: "#5C4B38",
    buttonText: "#FFFFFF",
    danger: "#B91C1C"
  },
  "cat-yellow": {
    bg: "#0A0A0A",
    sidebar: "#111111",
    header: "#111111",
    panel: "#181818",
    panelSoft: "#222222",
    panelElevated: "#2A2A2A",
    border: "#3A3A3A",
    accent: "#FFCD11",
    accent2: "#D71920",
    text: "#FFFFFF",
    mutedText: "#C7C7C7",
    buttonText: "#111111",
    danger: "#D71920"
  },
  "john-deere-green": {
    bg: "#071007",
    sidebar: "#0B160B",
    header: "#0B160B",
    panel: "#102010",
    panelSoft: "#172B17",
    panelElevated: "#1D361D",
    border: "#2F4F2F",
    accent: "#367C2B",
    accent2: "#FFDE00",
    text: "#F7F7F2",
    mutedText: "#C9D0C3",
    buttonText: "#FFFFFF",
    danger: "#D71920"
  },
  "usa-theme": {
    bg: "#061A33",
    sidebar: "#071426",
    header: "#071426",
    panel: "#0B2545",
    panelSoft: "#12345C",
    panelElevated: "#163E70",
    border: "#355C8C",
    accent: "#B31942",
    accent2: "#FFFFFF",
    text: "#FFFFFF",
    mutedText: "#D8E2F0",
    buttonText: "#FFFFFF",
    danger: "#EF4444"
  }
};

const TEXT_PRESETS = {
  white: {
    text: null,
    textSoft: null
  },
  yellow: {
    text: "#E2C15A",
    textSoft: "#C7B06A"
  }
};

const INDUSTRY_OPTIONS = [
  "Heavy Equipment",
  "Automotive",
  "Industrial Maintenance",
  "Welding & Fabrication",
  "Rental Equipment",
  "Agriculture / Ag Equipment"
];

const INDUSTRY_CONFIG = {
  default: {
    labels: {
      title: "Job Name / Log Name",
      workOrder: "Work Order",
      customer: "Customer",
      machine: "Machine",
      serial: "Serial Number",
      meterHours: "Meter Hours",
      vehicleMiles: "Vehicle Miles"
    },
    placeholders: {
      title: "",
      work_order: "",
      customer: "",
      machine: "",
      serial: "",
      meter_hours: "",
      vehicle_miles: "",
      quick_notes: "",
      complaint: "",
      cause: "",
      correction: ""
    },
    visibility: {
      meterHours: false,
      vehicleMiles: false
    }
  },
  "Heavy Equipment": {
    labels: {
      title: "Job Name / Log Name",
      workOrder: "Work Order",
      customer: "Customer",
      machine: "Machine",
      serial: "Serial Number",
      meterHours: "Meter Hours",
      vehicleMiles: "Vehicle Miles"
    },
    placeholders: {
      title: "Loader cooling issue",
      work_order: "HE-10428",
      customer: "River Rock Excavation",
      machine: "Komatsu WA380 Loader",
      serial: "KMTWA103CPF81247",
      meter_hours: "1245.6 hrs",
      vehicle_miles: "",
      quick_notes: "Coolant level checked, fan belt inspected, temps verified after repair",
      complaint: "Machine overheating under load",
      cause: "Radiator packed with debris, low airflow",
      correction: "Cleaned cooling package, verified temps"
    },
    visibility: {
      meterHours: true,
      vehicleMiles: false
    }
  },
  Automotive: {
    labels: {
      title: "Job Name / Log Name",
      workOrder: "Work Order",
      customer: "Customer",
      machine: "Vehicle",
      serial: "VIN",
      meterHours: "Meter Hours",
      vehicleMiles: "Vehicle Miles"
    },
    placeholders: {
      title: "Truck rough idle diagnosis",
      work_order: "AUTO-8821",
      customer: "Fleet Service LLC",
      machine: "Ford F-250 6.2L",
      serial: "1FT7W2B67NEA18455",
      meter_hours: "",
      vehicle_miles: "152,340 miles",
      quick_notes: "Mileage verified, freeze-frame data saved, parts ordered for follow-up",
      complaint: "Customer states truck has rough idle",
      cause: "Vacuum leak found at intake hose",
      correction: "Replaced hose and cleared codes"
    },
    visibility: {
      meterHours: false,
      vehicleMiles: true
    }
  },
  "Industrial Maintenance": {
    labels: {
      title: "Job Name / Log Name",
      workOrder: "Work Order",
      customer: "Customer / Facility",
      machine: "Equipment / Line",
      serial: "Asset ID / Identification Number",
      meterHours: "Runtime / Hours",
      vehicleMiles: "Vehicle Miles"
    },
    placeholders: {
      title: "Conveyor line stop issue",
      work_order: "IM-5579",
      customer: "Midwest Packaging",
      machine: "South conveyor drive",
      serial: "CVR-PLT-2047",
      meter_hours: "Runtime hours or plant meter",
      vehicle_miles: "",
      quick_notes: "Lockout verified, sensor gap reset, amp draw checked after test run",
      complaint: "Conveyor intermittently stops",
      cause: "Failed proximity sensor",
      correction: "Replaced sensor and tested operation"
    },
    visibility: {
      meterHours: true,
      vehicleMiles: false
    }
  },
  "Welding & Fabrication": {
    labels: {
      title: "Job Name / Log Name",
      workOrder: "Work Order",
      customer: "Customer",
      machine: "Part / Vehicle / Attachment",
      serial: "Serial / ID Number",
      meterHours: "Meter Hours",
      vehicleMiles: "Vehicle Miles"
    },
    placeholders: {
      title: "Attachment bracket repair",
      work_order: "WF-3316",
      customer: "Summit Earthworks",
      machine: "Grapple attachment",
      serial: "ATT-GRP-7784",
      meter_hours: "",
      vehicle_miles: "",
      quick_notes: "Material thickness, rod used, prep work, paint match, and fit-up notes",
      complaint: "Cracked bracket on attachment",
      cause: "Fatigue crack at weld toe",
      correction: "Ground crack, welded repair, painted area"
    },
    visibility: {
      meterHours: false,
      vehicleMiles: false
    }
  },
  "Rental Equipment": {
    labels: {
      title: "Job Name / Log Name",
      workOrder: "Work Order",
      customer: "Customer",
      machine: "Rental Unit / Machine",
      serial: "Serial / Unit Number",
      meterHours: "Meter Hours",
      vehicleMiles: "Vehicle Miles"
    },
    placeholders: {
      title: "Rental return inspection",
      work_order: "RENT-2043",
      customer: "County Paving Crew",
      machine: "Bobcat T66 skid steer",
      serial: "UNIT-RENT-4418",
      meter_hours: "876.2 hrs",
      vehicle_miles: "",
      quick_notes: "Check-in damage notes, PM due at 1000 hrs, customer use review, fluid levels",
      complaint: "Unit returned with hydraulic leak after customer use",
      cause: "Aux hose rubbed through near coupler guard",
      correction: "Replaced hose, cleaned unit, completed return inspection"
    },
    visibility: {
      meterHours: true,
      vehicleMiles: false
    }
  },
  "Agriculture / Ag Equipment": {
    labels: {
      title: "Job Name / Log Name",
      workOrder: "Work Order",
      customer: "Customer",
      machine: "Tractor / Combine / Implement",
      serial: "Serial / PIN",
      meterHours: "Meter Hours",
      vehicleMiles: "Vehicle Miles"
    },
    placeholders: {
      title: "Tractor hydraulic service call",
      work_order: "AG-6127",
      customer: "North Field Farms",
      machine: "John Deere 8R 280 Tractor",
      serial: "PIN-8R280-55219",
      meter_hours: "3184.7 hrs",
      vehicle_miles: "Road miles if applicable",
      quick_notes: "Field service notes, pressure checks, seasonal parts needed, harvest readiness",
      complaint: "Hydraulics weak when operating planter in field",
      cause: "Charge pressure low from worn hydraulic pump",
      correction: "Confirmed low pressure, replaced pump, verified field operation"
    },
    visibility: {
      meterHours: true,
      vehicleMiles: true
    }
  }
};

if (menuToggle && pageShell) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    pageShell.classList.toggle("menu-open", !isOpen);

    if (!isOpen) {
      siteNav?.querySelector("a, button")?.focus();
    }
  });
}

window.addEventListener("load", () => {
  document.body.classList.add("is-ready");
});

function setMessage(element, message, type = "") {
  if (!element) {
    return;
  }

  element.textContent = message;
  element.classList.remove("is-success", "is-error");

  if (type === "success") {
    element.classList.add("is-success");
  }

  if (type === "error") {
    element.classList.add("is-error");
  }
}

function getSignUpFields() {
  return {
    fullName: signUpFullNameInput?.value.trim() || "",
    email: signUpEmailInput?.value.trim() || "",
    password: signUpPasswordInput?.value || "",
    confirmPassword: signUpConfirmPasswordInput?.value || ""
  };
}

function getSignInFields() {
  return {
    email: signInEmailInput?.value.trim() || "",
    password: signInPasswordInput?.value || ""
  };
}

function setButtonsDisabled(buttons, isDisabled) {
  buttons.forEach((button) => {
    if (button) {
      button.disabled = isDisabled;
    }
  });
}

function getDisplayName(user) {
  const fullName = user?.user_metadata?.full_name?.trim();
  return fullName || "Technician";
}

function shortUserId(userId) {
  if (!userId) {
    return "Unknown";
  }

  return `${userId.slice(0, 6)}...${userId.slice(-4)}`;
}

function generateCrewCode() {
  return String(Math.floor(10000000 + Math.random() * 90000000));
}

async function getUniqueCrewCode() {
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const candidate = generateCrewCode();
    const { data, error } = await supabaseClient
      .from("jobs")
      .select("id")
      .eq("crew_code", candidate)
      .maybeSingle();

    if (error) {
      throw error;
    }

    if (!data) {
      return candidate;
    }
  }

  throw new Error("Unable to generate a unique crew code. Please try again.");
}

function isJobLead(job) {
  return Boolean(job?.isOwner || job?.accessRole === "Job Lead");
}

function canEditJob(job) {
  return Boolean(isJobLead(job) || job?.accessRole === "Job Worker");
}

function canDeleteJob(job) {
  return Boolean(job?.isOwner);
}

function canManageCrew(job) {
  return Boolean(isJobLead(job));
}

function canUploadPhotos(job) {
  return Boolean(isJobLead(job) || job?.accessRole === "Job Worker");
}

function canDeletePhoto(job, photo) {
  return Boolean(isJobLead(job) || (job?.accessRole === "Job Worker" && photo?.uploaded_by === currentUser?.id));
}

function canUploadDiagnosticFiles(job) {
  return Boolean(isJobLead(job) || job?.accessRole === "Job Worker");
}

function canDeleteDiagnosticFile(job, file) {
  return Boolean(
    isJobLead(job) || (job?.accessRole === "Job Worker" && file?.uploaded_by === currentUser?.id)
  );
}

function truncateText(value, maxLength = 96) {
  const text = value?.toString().trim() || "";

  if (!text) {
    return "No summary available.";
  }

  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength).trimEnd()}...`;
}

function getJobSummary(job) {
  return truncateText(job.summary || job.complaint || job.segments?.[0]?.title || "");
}

function openJobsBrowser(folderId = null) {
  selectedFolderId = folderId;
  renderWorkspaceJobList();
  jobsBrowser.hidden = false;
  jobDetailView.hidden = true;
  reportPreview.hidden = true;
  selectedJobId = null;
  jobsBrowser.scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeJobsBrowser() {
  jobsBrowser.hidden = true;
  jobDetailView.hidden = true;
  reportPreview.hidden = true;
  selectedJobId = null;
}

function showPreviewPhoto(index) {
  const photo = previewPhotos[index];
  if (!photo) return;

  previewPhotoIndex = index;
  photoModalImage.src = photo.signed_url;
  photoModalImage.alt = photo.description || "Job photo preview";
  photoModalDescription.textContent = photo.description || "";
  photoModalDescription.hidden = !photo.description;
  photoPosition.textContent = `${index + 1} of ${previewPhotos.length}`;
  const focused = document.activeElement;
  previousPhotoButton.disabled = index === 0;
  nextPhotoButton.disabled = index === previewPhotos.length - 1;
  if (focused === previousPhotoButton && previousPhotoButton.disabled) nextPhotoButton.focus();
  if (focused === nextPhotoButton && nextPhotoButton.disabled) previousPhotoButton.focus();
}

function openPhotoModal(photos, index) {
  previewPhotos = photos;
  showPreviewPhoto(index);
  photoModal.showModal();
}

function setMainView(view) {
  currentView = view;

  const showSettings = view === "settings";
  const showHowTo = view === "how-to";
  const showSupport = view === "support";
  dashboardSection.hidden = showSettings || showHowTo || showSupport;
  createJobSection.hidden = showSettings || showHowTo || showSupport;
  jobsListSection.hidden = showSettings || showHowTo || showSupport;
  settingsPanel.hidden = !showSettings;
  howToPanel.hidden = !showHowTo;
  supportPanel.hidden = !showSupport;
}

function hexToRgb(hex) {
  const normalized = hex.replace("#", "");

  if (normalized.length !== 6) {
    return null;
  }

  const value = Number.parseInt(normalized, 16);

  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255
  };
}

function hexToRgba(hex, alpha) {
  const rgb = hexToRgb(hex);

  if (!rgb) {
    return `rgba(0, 0, 0, ${alpha})`;
  }

  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}

function applyThemeSettings(settings) {
  const root = document.documentElement;
  const theme = THEME_PRESETS[settings.themeColor] || THEME_PRESETS.black;
  const textOverride = TEXT_PRESETS[settings.textColor] || TEXT_PRESETS.white;
  const bodyText = textOverride.text || theme.text;
  const mutedText = textOverride.textSoft || theme.mutedText;

  const surfaces = {
    panel: theme.panel,
    panelSoft: theme.panelSoft,
    panelElevated: theme.panelElevated,
    border: theme.border,
    text: bodyText,
    mutedText,
    buttonText: theme.buttonText,
    fieldBg: theme.panelSoft,
    fieldBgFocus: theme.panelElevated,
    fieldBorder: theme.border,
    ghostBg: theme.panelSoft,
    ghostBorder: theme.border,
    placeholder: theme.mutedText
  };

  root.style.setProperty("--bg", theme.bg);
  root.style.setProperty("--sidebar", theme.sidebar);
  root.style.setProperty("--header", theme.header);
  root.style.setProperty("--panel", surfaces.panel);
  root.style.setProperty("--panel-soft", surfaces.panelSoft);
  root.style.setProperty("--panel-elevated", surfaces.panelElevated);
  root.style.setProperty("--border", surfaces.border);
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--accent-2", theme.accent2);
  root.style.setProperty("--accent-secondary", theme.accent2);
  root.style.setProperty("--text", surfaces.text);
  root.style.setProperty("--muted-text", surfaces.mutedText);
  root.style.setProperty("--text-soft", surfaces.mutedText);
  root.style.setProperty("--button-text", surfaces.buttonText);
  root.style.setProperty("--danger", theme.danger);
  root.style.setProperty("--border-strong", hexToRgba(theme.accent, 0.34));
  root.style.setProperty("--accent-shadow", hexToRgba(theme.accent, 0.26));
  root.style.setProperty("--body-glow", hexToRgba(theme.accent, 0.12));
  root.style.setProperty("--body-glow-alt", hexToRgba(theme.accent2, 0.1));
  root.style.setProperty("--body-start", theme.bg);
  root.style.setProperty("--body-end", theme.bg);
  root.style.setProperty("--field-bg", surfaces.fieldBg);
  root.style.setProperty("--field-bg-focus", surfaces.fieldBgFocus);
  root.style.setProperty("--field-border", surfaces.fieldBorder);
  root.style.setProperty("--section-bg", surfaces.panelSoft);
  root.style.setProperty("--note-bg", surfaces.panelElevated);
  root.style.setProperty("--report-bg", surfaces.panelElevated);
  root.style.setProperty("--muted-bg", surfaces.panelSoft);
  root.style.setProperty("--hover-bg", hexToRgba(theme.accent, 0.16));
  root.style.setProperty("--ghost-bg", surfaces.ghostBg);
  root.style.setProperty("--ghost-border", surfaces.ghostBorder);
  root.style.setProperty("--placeholder", surfaces.placeholder);
}

function saveThemeSettings(settings) {
  localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(settings));
}

function isRunningStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function updateInstallHelperVisibility() {
  if (!installHelper) {
    return;
  }

  installHelper.hidden = !deferredInstallPrompt || isRunningStandalone();
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/service-worker.js").catch((error) => {
      console.error("Service worker registration failed", error);
    });
  });
}

function setupInstallPrompt() {
  if (!installHelper || !installAppButton) {
    return;
  }

  installHelper.hidden = true;

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    setMessage(installHelperMessage, "");
    updateInstallHelperVisibility();
  });

  installAppButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) {
      return;
    }

    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;

    if (choice.outcome === "accepted") {
      deferredInstallPrompt = null;
      setMessage(installHelperMessage, "Install started.");
      updateInstallHelperVisibility();
    }
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    updateInstallHelperVisibility();
  });
}

function scrollToAuthPanel(target, field) {
  if (!target) {
    return;
  }

  target.scrollIntoView({ behavior: "smooth", block: "start" });

  window.setTimeout(() => {
    field?.focus();
  }, 180);
}

function getSavedThemeSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(THEME_STORAGE_KEY) || "");
    const normalizedTextColor = saved.textColor === "black" ? "white" : saved.textColor;
    return {
      themeColor: saved.themeColor || DEFAULT_THEME_SETTINGS.themeColor,
      textColor: normalizedTextColor || DEFAULT_THEME_SETTINGS.textColor
    };
  } catch {
    return { ...DEFAULT_THEME_SETTINGS };
  }
}

function updateThemeFromInputs() {
  const settings = {
    themeColor: themeColorSelect?.value || DEFAULT_THEME_SETTINGS.themeColor,
    textColor: textColorSelect?.value || DEFAULT_THEME_SETTINGS.textColor
  };

  applyThemeSettings(settings);
  saveThemeSettings(settings);
}

function loadThemeSettings() {
  const saved = getSavedThemeSettings();

  if (themeColorSelect) {
    themeColorSelect.value = saved.themeColor;
  }

  if (textColorSelect) {
    textColorSelect.value = saved.textColor;
  }

  applyThemeSettings(saved);
}

function updateAuthUI(user) {
  const email = user?.email || "Not signed in";
  const isLoggedIn = Boolean(user);
  const displayName = getDisplayName(user);

  authSection.hidden = isLoggedIn;
  siteNav.hidden = !isLoggedIn;
  menuToggle.hidden = !isLoggedIn;
  sidebarUser.hidden = !isLoggedIn;
  topbarUser.hidden = !isLoggedIn;
  openSettingsButton.hidden = !isLoggedIn;
  currentUserName.textContent = displayName;
  currentUserEmail.textContent = email;
  topbarUserName.textContent = displayName;
  topbarUserEmail.textContent = email;
  dashboardGreeting.textContent = `Hello, ${displayName}`;
  appSections.hidden = !isLoggedIn;
  logOutButton.disabled = !isLoggedIn;

  if (!isLoggedIn) {
    setMainView("main");
    dashboardJobs.replaceChildren();
    jobsSummaryList.innerHTML = "";
    jobDetailContent.innerHTML = "";
    jobsBrowser.hidden = true;
    jobDetailView.hidden = true;
    reportPreview.hidden = true;
    visibleJobs = [];
    activeWorkspace = "work";
    workspaceChosen = false;
    selectedFolderId = null;
    renderWorkspaceJobs();
    selectedJobId = null;
    jobCount.textContent = "0";
    setMessage(jobsMessage, "Sign in to load jobs.");
    setMessage(formMessage, "");
    setMessage(signInMessage, "Sign in to access your app workspace.");
    setMessage(joinCrewMessage, "");
  }
}

function formatCreatedAt(value) {
  if (!value) {
    return "Unknown date";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

function formatServiceDate(value) {
  if (!value) {
    return "Not provided";
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split("-").map(Number);
    return new Intl.DateTimeFormat("en-US", {
      dateStyle: "medium"
    }).format(new Date(year, month - 1, day));
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium"
  }).format(date);
}

function getTodayDateInputValue() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getIndustryConfig(industry) {
  return INDUSTRY_CONFIG[industry] || INDUSTRY_CONFIG.default;
}

function getJobFieldLabels(industry) {
  const labels = getIndustryConfig(industry).labels;

  return {
    jobName: labels.title,
    workOrder: labels.workOrder,
    customer: labels.customer,
    machine: labels.machine,
    serial: labels.serial,
    meterHours: labels.meterHours,
    vehicleMiles: labels.vehicleMiles
  };
}

function updateIndustryFormPresentation({
  industry,
  titleLabel,
  workOrderLabel,
  customerLabel,
  machineLabel,
  serialLabel,
  meterHoursLabel,
  vehicleMilesLabel,
  titleField,
  workOrderField,
  customerField,
  machineField,
  serialField,
  meterHoursField,
  vehicleMilesField,
  quickNotesField,
  complaintField,
  causeField,
  correctionField,
  meterHoursWrapper,
  vehicleMilesWrapper
}) {
  const { labels, placeholders, visibility } = getIndustryConfig(industry);

  if (titleLabel) {
    titleLabel.textContent = labels.title;
  }

  if (workOrderLabel) {
    workOrderLabel.textContent = labels.workOrder;
  }

  if (customerLabel) {
    customerLabel.textContent = labels.customer;
  }

  if (machineLabel) {
    machineLabel.textContent = labels.machine;
  }

  if (serialLabel) {
    serialLabel.textContent = labels.serial;
  }

  if (meterHoursLabel) {
    meterHoursLabel.textContent = labels.meterHours;
  }

  if (vehicleMilesLabel) {
    vehicleMilesLabel.textContent = labels.vehicleMiles;
  }

  const fieldMap = [
    [titleField, placeholders.title],
    [workOrderField, placeholders.work_order],
    [customerField, placeholders.customer],
    [machineField, placeholders.machine],
    [serialField, placeholders.serial],
    [meterHoursField, placeholders.meter_hours],
    [vehicleMilesField, placeholders.vehicle_miles],
    [quickNotesField, placeholders.quick_notes],
    [complaintField, placeholders.complaint],
    [causeField, placeholders.cause],
    [correctionField, placeholders.correction]
  ];

  fieldMap.forEach(([field, placeholder]) => {
    if (
      field instanceof HTMLInputElement ||
      field instanceof HTMLTextAreaElement
    ) {
      field.placeholder = placeholder;
    }
  });

  if (meterHoursWrapper) {
    const meterValue =
      meterHoursField instanceof HTMLInputElement ? meterHoursField.value.trim() : "";
    meterHoursWrapper.hidden = !(visibility.meterHours || meterValue);
  }

  if (vehicleMilesWrapper) {
    const milesValue =
      vehicleMilesField instanceof HTMLInputElement ? vehicleMilesField.value.trim() : "";
    vehicleMilesWrapper.hidden = !(visibility.vehicleMiles || milesValue);
  }
}

function updateJobPlaceholders() {
  const industry =
    jobIndustrySelect instanceof HTMLSelectElement ? jobIndustrySelect.value : "";

  updateIndustryFormPresentation({
    industry,
    titleLabel: jobTitleLabel,
    workOrderLabel: jobWorkOrderLabel,
    customerLabel: jobCustomerLabel,
    machineLabel: jobMachineLabel,
    serialLabel: jobSerialLabel,
    meterHoursLabel: jobMeterHoursLabel,
    vehicleMilesLabel: jobVehicleMilesLabel,
    titleField: jobTitleField,
    workOrderField: jobWorkOrderField,
    customerField: jobCustomerField,
    machineField: jobMachineField,
    serialField: jobSerialField,
    meterHoursField: jobMeterHoursField,
    vehicleMilesField: jobVehicleMilesField,
    quickNotesField: jobQuickNotesField,
    complaintField: jobComplaintField,
    causeField: jobCauseField,
    correctionField: jobCorrectionField,
    meterHoursWrapper: jobMeterHoursWrapper,
    vehicleMilesWrapper: jobVehicleMilesWrapper
  });
}

function getJobEffectiveDateValue(job) {
  return job.service_date || job.created_at || "";
}

function getJobEffectiveDateLabel(job) {
  return job.service_date ? formatServiceDate(job.service_date) : formatCreatedAt(job.created_at);
}

function getJobEffectiveDateHeading(job) {
  return job.service_date ? "Service Date" : "Created Date";
}

function getJobUsageItems(job) {
  const labels = getJobFieldLabels(job.industry);
  const config = getIndustryConfig(job.industry);
  const items = [];

  if (config.visibility.meterHours || job.meter_hours) {
    items.push([labels.meterHours, job.meter_hours || "Not provided"]);
  }

  if (config.visibility.vehicleMiles || job.vehicle_miles) {
    items.push([labels.vehicleMiles, job.vehicle_miles || "Not provided"]);
  }

  return items;
}

function ensureDefaultServiceDate() {
  if (jobServiceDateField instanceof HTMLInputElement && !jobServiceDateField.value) {
    jobServiceDateField.value = getTodayDateInputValue();
  }
}

function normalizeServiceDate(value, useTodayWhenBlank = false) {
  const normalized = value?.toString().trim() || "";
  if (normalized) {
    return normalized;
  }

  return useTodayWhenBlank ? getTodayDateInputValue() : null;
}

function createMetaItem(labelText, valueText) {
  const wrapper = document.createElement("div");
  wrapper.className = "job-meta";

  const label = document.createElement("span");
  label.className = "job-meta__label";
  label.textContent = labelText;

  const value = document.createElement("strong");
  value.textContent = valueText;

  wrapper.append(label, value);
  return wrapper;
}

function formatReportValue(value) {
  const normalized = value?.toString().trim();
  return normalized ? normalized : "Not provided";
}

function getJobSummaryMachineLabel(job) {
  return getJobFieldLabels(job.industry).machine;
}

const REPORT_FIELDS = [
  ["complaint", "Complaint", "What did the customer or operator report?"],
  ["cause", "Cause", "What did the diagnosis show?"],
  ["correction", "Correction", "What work was performed?"],
  ["confirmation", "Confirmation", "What test or result verified the repair?"]
];

const WARRANTY_FIELDS = [
  ["provider", "Warranty Provider"],
  ["reference", "Claim / Authorization Reference"],
  ["failed_part", "Failed Part / Component"],
  ["failure_code", "Failure Code"],
  ["program", "Service Program / Bulletin"],
  ["notes", "Warranty Notes"]
];

function getReportEntries(report) {
  return REPORT_FIELDS.map(([key, label]) => [label, report[key]]);
}

function getWarrantyEntries(warranty) {
  return WARRANTY_FIELDS.map(([key, label]) => [label, warranty[key]])
    .filter(([, value]) => value);
}

function createReportNotes(entries, title) {
  const section = document.createElement("div");
  section.className = "job-detail-three-c";
  if (title) {
    const heading = document.createElement("h6");
    heading.textContent = title;
    section.append(heading);
  }
  for (const [label, value] of entries) {
    const note = document.createElement("div");
    note.className = "job-detail-note";
    const name = document.createElement("strong");
    name.textContent = label;
    const text = document.createElement("p");
    text.textContent = formatReportValue(value);
    note.append(name, text);
    section.append(note);
  }
  return section;
}

function segmentLabel(segment) {
  return `Segment ${segment.number} · ${segment.title}`;
}

function buildJobReport(job, selectedSegment) {
  const labels = getJobFieldLabels(job.industry);
  const usageItems = getJobUsageItems(job);

  const segments = selectedSegment ? [selectedSegment] : job.segments || [];
  const overview = getReportEntries(job);
  const reportEntries = !selectedSegment && (!segments.length || overview.some(([, value]) => value))
    ? [...(segments.length ? ["", "Work Order Overview"] : []),
       ...overview.map(([label, value]) => `${label}: ${formatReportValue(value)}`)]
    : [];
  const warranty = job.warranty ? getWarrantyEntries(job.warranty) : [];

  return [
    "IronSolidSystems",
    "",
    `${labels.jobName}: ${formatReportValue(job.title)}`,
    `Service Date: ${formatServiceDate(job.service_date)}`,
    `Status: ${formatReportValue(job.status)}`,
    `Work Order: ${formatReportValue(job.work_order)}`,
    `Customer: ${formatReportValue(job.customer)}`,
    `Industry: ${formatReportValue(job.industry)}`,
    `${labels.machine}: ${formatReportValue(job.machine)}`,
    `${labels.serial}: ${formatReportValue(job.serial)}`,
    ...usageItems.map(([label, value]) => `${label}: ${formatReportValue(value)}`),
    ...(job.warranty ? ["", "Warranty", ...warranty.map(([label, value]) => `${label}: ${value}`)] : []),
    ...reportEntries,
    ...segments.flatMap((segment) => [
      "",
      segmentLabel(segment),
      ...getReportEntries(segment).map(([label, value]) => `${label}: ${formatReportValue(value)}`)
    ]),
    ...(!selectedSegment ? [
      `Quick Notes (Torque Values, Parts, etc.): ${formatReportValue(job.quick_notes)}`
    ] : []),
    `Created Date: ${formatCreatedAt(job.created_at)}`
  ].join("\n");
}

function showTextReport(title, reportText, copyLabel) {
  reportPreviewTitle.textContent = title;
  const copyButton = document.getElementById("copy-preview-report");
  copyButton.textContent = copyLabel;
  copyButton.onclick = () => copyTextReport(reportText, copyButton);
  reportPreviewContent.textContent = reportText;
  reportPreview.hidden = false;
  reportPreview.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showReportPreview(job, segment) {
  const title = segment ? segmentLabel(segment) : job.title || "Untitled job";
  showTextReport(`Copy Ready Report: ${title}`, buildJobReport(job, segment),
    segment ? `Copy Segment ${segment.number} Report` : "Copy Report");
}

function copyReport(job) {
  return copyTextReport(buildJobReport(job));
}

async function copyTextReport(reportText, button) {
  try {
    await navigator.clipboard.writeText(reportText);
    setMessage(jobsMessage, "Copied to clipboard.", "success");
    if (button) button.textContent = "Copied to clipboard";
  } catch {
    setMessage(jobsMessage, "Unable to copy report to clipboard.", "error");
    if (button) button.textContent = "Copy failed. Retry";
  }
}

async function copyCrewCode(crewCode) {
  try {
    await navigator.clipboard.writeText(crewCode);
    setMessage(jobsMessage, "Crew code copied to clipboard.", "success");
  } catch {
    setMessage(jobsMessage, "Unable to copy crew code.", "error");
  }
}

async function enableCrewAccess(job) {
  let crewCode = job.crew_code || "";

  if (!crewCode) {
    try {
      crewCode = await getUniqueCrewCode();
    } catch (error) {
      setMessage(
        jobsMessage,
        error instanceof Error ? error.message : "Unable to generate crew code.",
        "error"
      );
      return;
    }
  }

  const { error } = await supabaseClient
    .from("jobs")
    .update({
      crew_enabled: true,
      crew_code: crewCode
    })
    .eq("id", job.id)
    .eq("user_id", currentUser.id);

  if (error) {
    setMessage(jobsMessage, `Unable to enable crew access: ${error.message}`, "error");
    return;
  }

  setMessage(jobsMessage, "Crew access enabled.", "success");
  await loadJobs();
}

async function removeCrewMember(job, member) {
  const { error } = await supabaseClient
    .from("job_crew")
    .delete()
    .eq("job_id", job.id)
    .eq("user_id", member.user_id);

  if (error) {
    setMessage(jobsMessage, `Unable to remove crew member: ${error.message}`, "error");
    return;
  }

  setMessage(jobsMessage, "Crew member removed.", "success");
  await loadJobs();
}

function sanitizeFileName(fileName) {
  return fileName.replace(/[^a-zA-Z0-9._-]/g, "-");
}

function getFileExtension(fileName) {
  return fileName.split(".").pop()?.toLowerCase() || "";
}

const DIAGNOSTIC_ALLOWED_EXTENSIONS = new Set([
  "pdf",
  "txt",
  "csv",
  "jpg",
  "jpeg",
  "png",
  "webp",
  "doc",
  "docx"
]);

const DIAGNOSTIC_ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "text/plain",
  "text/csv",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
]);

function isSupportedDiagnosticFile(file) {
  const extension = getFileExtension(file.name);
  if (!DIAGNOSTIC_ALLOWED_EXTENSIONS.has(extension)) {
    return false;
  }

  return !file.type || DIAGNOSTIC_ALLOWED_MIME_TYPES.has(file.type);
}

async function createSignedPhotoUrls(photos) {
  if (!photos.length) {
    return [];
  }

  const { data, error } = await supabaseClient.storage
    .from("job_photos")
    .createSignedUrls(
      photos.map((photo) => photo.file_path),
      3600
    );

  if (error) {
    throw error;
  }

  return photos.map((photo, index) => ({
    ...photo,
    signed_url: data[index]?.signedUrl || ""
  }));
}

async function fetchJobPhotos(jobId) {
  const { data, error } = await supabaseClient
    .from("photos")
    .select("id, job_id, image_url, file_path, description, uploaded_by, created_at")
    .eq("job_id", jobId)
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return createSignedPhotoUrls(data || []);
}

async function createSignedDiagnosticUrls(files) {
  if (!files.length) {
    return [];
  }

  const { data, error } = await supabaseClient.storage
    .from("diagnostic_files")
    .createSignedUrls(
      files.map((file) => file.file_path),
      3600
    );

  if (error) {
    throw error;
  }

  return files.map((file, index) => ({
    ...file,
    signed_url: data[index]?.signedUrl || ""
  }));
}

async function fetchDiagnosticFiles(jobId) {
  const { data, error } = await supabaseClient
    .from("diagnostic_files")
    .select("id, job_id, file_path, file_name, file_type, description, uploaded_by, created_at")
    .eq("job_id", jobId)
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return createSignedDiagnosticUrls(data || []);
}

function createPhotoDescriptionEditor(photo, description, thumb) {
  const editor = document.createElement("form");
  editor.className = "photo-card__editor";
  editor.hidden = true;
  const field = createInputField("Description", "photo_description", photo.description || "",
    "text", "What does this photo show?");
  const input = field.querySelector("input");

  const save = document.createElement("button");
  save.className = "button button--secondary button--small";
  save.type = "submit";
  save.textContent = "Save Description";

  const cancel = document.createElement("button");
  cancel.className = "button button--ghost button--small";
  cancel.type = "button";
  cancel.textContent = "Cancel";

  const message = document.createElement("p");
  message.className = "form-message";
  message.setAttribute("role", "status");

  const toggle = document.createElement("button");
  toggle.className = "button button--secondary button--small";
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = photo.description ? "Edit Description" : "Add Description";

  const closeEditor = () => {
    editor.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  };

  toggle.addEventListener("click", () => {
    if (!editor.hidden) {
      closeEditor();
      return;
    }
    editor.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    input.value = photo.description || "";
    setMessage(message, "");
    input.focus();
  });

  cancel.addEventListener("click", closeEditor);
  editor.addEventListener("submit", async (event) => {
    event.preventDefault();
    const caption = input.value.trim();
    save.disabled = true;
    cancel.disabled = true;
    toggle.disabled = true;
    input.disabled = true;
    setMessage(message, "Saving description…");

    try {
      const { data, error } = await supabaseClient.rpc("save_job_photo_description", {
        p_photo_id: String(photo.id),
        p_description: caption
      });
      if (error) throw error;
      if (data !== true) throw new Error("This photo could not be updated with your current access.");

      photo.description = caption;
      thumb.alt = caption || "Job photo";
      description.textContent = caption || "No description provided.";
      toggle.textContent = caption ? "Edit Description" : "Add Description";
      toggle.disabled = false;
      closeEditor();
      setMessage(message, "Description saved.", "success");
    } catch (error) {
      setMessage(message, `Unable to save description: ${error.message || "Please try again."}`, "error");
    } finally {
      save.disabled = false;
      cancel.disabled = false;
      toggle.disabled = false;
      input.disabled = false;
    }
  });
  const buttons = document.createElement("div");
  buttons.className = "photo-card__actions";
  buttons.append(save, cancel);
  editor.append(field, buttons);
  return { toggle, editor, message };
}

function renderPhotoGallery(job, photos, galleryGrid, searchValue, onDeleted) {
  galleryGrid.innerHTML = "";

  const filteredPhotos = photos.filter((photo) => {
    const text = photo.description?.toLowerCase() || "";
    return text.includes(searchValue.toLowerCase());
  });

  if (filteredPhotos.length === 0) {
    const empty = document.createElement("p");
    empty.className = "list-message";
    empty.textContent = searchValue
      ? "No photos match that description search."
      : "No photos uploaded for this job yet.";
    galleryGrid.appendChild(empty);
    return;
  }

  const viewablePhotos = filteredPhotos.filter((photo) => photo.signed_url);
  const fragment = document.createDocumentFragment();
  filteredPhotos.forEach((photo) => {
    const card = document.createElement("article");
    card.className = "photo-card";

    const thumb = document.createElement("img");
    thumb.className = "photo-card__thumb";
    thumb.src = photo.signed_url;
    thumb.alt = photo.description || "Job photo";
    const previewButton = document.createElement("button");
    previewButton.className = "photo-card__preview";
    previewButton.type = "button";
    previewButton.disabled = !photo.signed_url;
    previewButton.addEventListener("click", () => {
      openPhotoModal(viewablePhotos, viewablePhotos.indexOf(photo));
    });
    previewButton.appendChild(thumb);

    const description = document.createElement("p");
    description.className = "photo-card__description";
    description.textContent = photo.description || "No description provided.";

    const uploadedDate = document.createElement("span");
    uploadedDate.className = "photo-card__date";
    uploadedDate.textContent = `Uploaded ${formatCreatedAt(photo.created_at)}`;

    card.append(previewButton, description, uploadedDate);

    if (canDeletePhoto(job, photo)) {
      const actions = document.createElement("div");
      actions.className = "photo-card__actions";

      const deleteButton = document.createElement("button");
      deleteButton.className = "button button--ghost button--small";
      deleteButton.type = "button";
      deleteButton.textContent = "Delete Photo";
      deleteButton.addEventListener("click", async () => {
        const confirmed = window.confirm("Are you sure? This will permanently delete the photo.");
        if (!confirmed) {
          return;
        }

        const { error: storageError } = await supabaseClient.storage
          .from("job_photos")
          .remove([photo.file_path]);

        if (storageError) {
          setMessage(jobsMessage, `Unable to delete photo file: ${storageError.message}`, "error");
          return;
        }

        const { error: rowError } = await supabaseClient
          .from("photos")
          .delete()
          .eq("id", photo.id);

        if (rowError) {
          setMessage(jobsMessage, `Unable to delete photo record: ${rowError.message}`, "error");
          return;
        }

        setMessage(jobsMessage, "Photo deleted successfully.", "success");
        onDeleted(photo.id);
      });

      const { toggle, editor, message } = createPhotoDescriptionEditor(photo, description, thumb);
      actions.append(toggle, deleteButton);
      card.append(actions, editor, message);
    }

    fragment.appendChild(card);
  });

  galleryGrid.appendChild(fragment);
}

function createPhotoSection(job) {
  const wrapper = document.createElement("section");
  wrapper.className = "job-detail-grid";

  const dropbox = document.createElement("section");
  dropbox.className = "photo-dropbox";
  const dropboxTitle = document.createElement("h6");
  dropboxTitle.textContent = "Photo Drop Box";
  dropbox.appendChild(dropboxTitle);

  const gallery = document.createElement("section");
  gallery.className = "photo-gallery";
  const galleryTitle = document.createElement("h6");
  galleryTitle.textContent = "Job Photos";
  gallery.appendChild(galleryTitle);

  const uploadMessage = document.createElement("p");
  uploadMessage.className = "form-message";
  uploadMessage.setAttribute("role", "status");

  if (canUploadPhotos(job)) {
    const uploadGrid = document.createElement("div");
    uploadGrid.className = "form-grid";

    const helperText = document.createElement("div");
    helperText.className = "photo-dropbox__helper field--full";
    helperText.innerHTML = `
      <p>Photos can only be added after a job has been created and saved.</p>
      <p>Photo upload works best from mobile using JPG or PNG images.
      Some browsers may not fully support HEIC/HEIF iPhone photo formats.
      If upload issues occur, take a screenshot or export the image as JPG.</p>
    `;

    const fileField = document.createElement("label");
    fileField.className = "field";
    const fileLabel = document.createElement("span");
    fileLabel.textContent = "Select Photos";
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/jpeg,image/png,image/webp";
    fileInput.multiple = true;
    fileField.append(fileLabel, fileInput);

    uploadGrid.append(helperText, fileField);
    dropbox.append(uploadGrid);

    const uploadActions = document.createElement("div");
    uploadActions.className = "photo-dropbox__actions";

    const uploadButton = document.createElement("button");
    uploadButton.className = "button button--primary button--small";
    uploadButton.type = "button";
    uploadButton.textContent = "Upload Photos";
    uploadButton.disabled = true;

    const queue = document.createElement("ul");
    queue.className = "photo-queue field--full";
    queue.setAttribute("aria-label", "Selected photos");
    queue.hidden = true;
    uploadGrid.appendChild(queue);
    let pendingPhotos = [];

    function renderPhotoQueue() {
      queue.replaceChildren(...pendingPhotos.map((file) => {
        const row = document.createElement("li");
        row.textContent = file.name;
        return row;
      }));
      queue.hidden = pendingPhotos.length === 0;
      uploadButton.disabled = pendingPhotos.length === 0;
    }

    fileInput.addEventListener("change", () => {
      pendingPhotos = Array.from(fileInput.files);
      renderPhotoQueue();
      if (pendingPhotos.length) dropbox.scrollIntoView({ block: "nearest" });
      setMessage(uploadMessage, pendingPhotos.length
        ? `${pendingPhotos.length} photo${pendingPhotos.length === 1 ? "" : "s"} selected.`
        : "");
    });

    uploadActions.append(uploadMessage, uploadButton);
    dropbox.append(uploadActions);

    uploadButton.addEventListener("click", async () => {
      const files = [...pendingPhotos];

      if (files.length === 0) {
        setMessage(uploadMessage, "Select one or more photos to upload.", "error");
        return;
      }

      const unsupportedFiles = files.filter((file) => {
        return !["image/jpeg", "image/png", "image/webp"].includes(file.type);
      });

      if (unsupportedFiles.length > 0) {
        setMessage(
          uploadMessage,
          "This file format is not supported here. JPG, PNG, or WEBP is recommended. If you are using iPhone HEIC/HEIF photos, export them as JPG or take a screenshot first.",
          "error"
        );
        return;
      }

      uploadButton.disabled = true;
      uploadButton.textContent = "Uploading...";
      fileInput.disabled = true;

      try {
        for (let index = 0; index < files.length; index += 1) {
          const file = files[index];
          setMessage(uploadMessage, `Uploading ${index + 1} of ${files.length}: ${file.name}`);

          const filePath = `${job.id}/${currentUser.id}/${Date.now()}-${index}-${sanitizeFileName(file.name)}`;

          const { error: uploadError } = await supabaseClient.storage
            .from("job_photos")
            .upload(filePath, file);

          if (uploadError) {
            console.error("Photo upload error", uploadError);
            setMessage(
              uploadMessage,
              `Storage upload failed: ${uploadError.message}`,
              "error"
            );
            throw uploadError;
          }

          const { error: insertError } = await supabaseClient.from("photos").insert({
            job_id: job.id,
            image_url: "",
            file_path: filePath,
            description: "",
            uploaded_by: currentUser.id
          });

          if (insertError) {
            console.error("Photo upload error", insertError);
            setMessage(
              uploadMessage,
              `Photo record failed: ${insertError.message}`,
              "error"
            );
            const { error: cleanupError } = await supabaseClient.storage
              .from("job_photos")
              .remove([filePath]);
            if (cleanupError) console.error("Photo upload cleanup error", cleanupError);
            throw insertError;
          }

          pendingPhotos.shift();
        }

        setMessage(uploadMessage, `${files.length} photo${files.length === 1 ? "" : "s"} uploaded successfully.`, "success");
      } catch (error) {
        console.error("Photo upload error", error);
        const message = error instanceof Error ? error.message : "Photo upload failed.";
        if (!uploadMessage.classList.contains("is-error")) {
          setMessage(uploadMessage, `Unable to upload photos: ${message}`, "error");
        }
      } finally {
        fileInput.value = "";
        fileInput.disabled = false;
        uploadButton.textContent = "Upload Photos";
        renderPhotoQueue();
        if (pendingPhotos.length < files.length) {
          searchInput.value = "";
          await refreshGallery();
        }
      }
    });
  } else {
    setMessage(uploadMessage, "You can view and search photos for this job.");
    dropbox.appendChild(uploadMessage);
  }

  const toolbar = document.createElement("div");
  toolbar.className = "photo-gallery__toolbar";

  const searchField = document.createElement("label");
  searchField.className = "field";
  const searchLabel = document.createElement("span");
  searchLabel.textContent = "Search photo descriptions";
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Search photo descriptions";
  searchField.append(searchLabel, searchInput);
  toolbar.appendChild(searchField);

  const galleryGridBody = document.createElement("div");
  galleryGridBody.className = "photo-gallery__grid";

  const galleryMessage = document.createElement("p");
  galleryMessage.className = "form-message";
  gallery.append(toolbar, galleryMessage, galleryGridBody);

  let cachedPhotos = [];
  let galleryRequest = 0;

  function updateGalleryMessage() {
    const count = cachedPhotos.length;
    setMessage(galleryMessage, `${count} photo${count === 1 ? "" : "s"} loaded.`, count ? "success" : "");
  }

  function renderGallery() {
    renderPhotoGallery(job, cachedPhotos, galleryGridBody, searchInput.value, (photoId) => {
      cachedPhotos = cachedPhotos.filter((photo) => photo.id !== photoId);
      updateGalleryMessage();
      renderGallery();
    });
  }

  async function refreshGallery() {
    const request = ++galleryRequest;
    try {
      const photos = await fetchJobPhotos(job.id);
      if (request !== galleryRequest) return;
      cachedPhotos = photos;
      updateGalleryMessage();
      renderGallery();
    } catch (error) {
      if (request !== galleryRequest) return;
      setMessage(galleryMessage, `Unable to load photos: ${error.message || "Please try again."}`, "error");
    }
  }

  searchInput.addEventListener("input", renderGallery);
  refreshGallery();

  wrapper.append(dropbox, gallery);
  return wrapper;
}

function renderDiagnosticFileList(job, files, listBody) {
  listBody.innerHTML = "";

  if (files.length === 0) {
    const empty = document.createElement("p");
    empty.className = "list-message";
    empty.textContent = "No diagnostic files uploaded for this job yet.";
    listBody.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  files.forEach((file) => {
    const card = document.createElement("article");
    card.className = "diagnostic-file-card";

    const top = document.createElement("div");
    top.className = "diagnostic-file-card__top";

    const name = document.createElement("strong");
    name.className = "diagnostic-file-card__name";
    name.textContent = file.file_name || "Unnamed file";

    const type = document.createElement("span");
    type.className = "diagnostic-file-card__type";
    type.textContent = file.file_type || "Unknown type";

    top.append(name, type);

    const description = document.createElement("p");
    description.className = "diagnostic-file-card__description";
    description.textContent = file.description || "No description provided.";

    const date = document.createElement("span");
    date.className = "diagnostic-file-card__date";
    date.textContent = `Uploaded ${formatCreatedAt(file.created_at)}`;

    const actions = document.createElement("div");
    actions.className = "diagnostic-file-card__actions";

    const openButton = document.createElement("button");
    openButton.className = "button button--secondary button--small";
    openButton.type = "button";
    openButton.textContent = "Open / View";
    openButton.addEventListener("click", () => {
      if (!file.signed_url) {
        setMessage(jobsMessage, "Unable to open this file right now. Try refreshing the job.", "error");
        return;
      }

      window.open(file.signed_url, "_blank", "noopener");
    });
    actions.appendChild(openButton);

    if (canDeleteDiagnosticFile(job, file)) {
      const deleteButton = document.createElement("button");
      deleteButton.className = "button button--ghost button--small";
      deleteButton.type = "button";
      deleteButton.textContent = "Delete File";
      deleteButton.addEventListener("click", async () => {
        const confirmed = window.confirm("Are you sure? This will permanently delete the file.");
        if (!confirmed) {
          return;
        }

        const { error: storageError } = await supabaseClient.storage
          .from("diagnostic_files")
          .remove([file.file_path]);

        if (storageError) {
          setMessage(jobsMessage, `Unable to delete file storage: ${storageError.message}`, "error");
          return;
        }

        const { error: rowError } = await supabaseClient
          .from("diagnostic_files")
          .delete()
          .eq("id", file.id);

        if (rowError) {
          setMessage(jobsMessage, `Unable to delete file record: ${rowError.message}`, "error");
          return;
        }

        setMessage(jobsMessage, "Diagnostic file deleted successfully.", "success");
        const refreshedFiles = await fetchDiagnosticFiles(job.id);
        renderDiagnosticFileList(job, refreshedFiles, listBody);
      });
      actions.appendChild(deleteButton);
    }

    card.append(top, description, date, actions);
    fragment.appendChild(card);
  });

  listBody.appendChild(fragment);
}

function createDiagnosticSection(job) {
  const wrapper = document.createElement("section");
  wrapper.className = "job-detail-grid";

  const uploadSection = document.createElement("section");
  uploadSection.className = "diagnostic-section";

  const uploadTitle = document.createElement("h6");
  uploadTitle.textContent = "Diagnostic Uploads";
  uploadSection.appendChild(uploadTitle);

  const uploadMessage = document.createElement("p");
  uploadMessage.className = "form-message";

  if (canUploadDiagnosticFiles(job)) {
    const uploadGrid = document.createElement("div");
    uploadGrid.className = "form-grid";

    const helperText = document.createElement("div");
    helperText.className = "diagnostic-section__helper field--full";
    helperText.textContent =
      "Upload PSRs, ET reports, INSITE files, inspection sheets, screenshots, torque sheets, or other diagnostic documents.";

    const fileField = document.createElement("label");
    fileField.className = "field";
    const fileLabel = document.createElement("span");
    fileLabel.textContent = "Select Files";
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.multiple = true;
    fileInput.accept =
      ".pdf,.txt,.csv,.jpg,.jpeg,.png,.webp,.doc,.docx,application/pdf,text/plain,text/csv,image/jpeg,image/png,image/webp,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    fileField.append(fileLabel, fileInput);

    const descriptionField = document.createElement("label");
    descriptionField.className = "field";
    const descriptionLabel = document.createElement("span");
    descriptionLabel.textContent = "Description";
    const descriptionInput = document.createElement("input");
    descriptionInput.type = "text";
    descriptionInput.placeholder = "Applies to selected files";
    descriptionField.append(descriptionLabel, descriptionInput);

    uploadGrid.append(helperText, fileField, descriptionField);
    uploadSection.appendChild(uploadGrid);

    const uploadActions = document.createElement("div");
    uploadActions.className = "diagnostic-section__actions";

    const uploadButton = document.createElement("button");
    uploadButton.className = "button button--primary button--small";
    uploadButton.type = "button";
    uploadButton.textContent = "Upload Diagnostic File";

    uploadActions.append(uploadMessage, uploadButton);
    uploadSection.appendChild(uploadActions);

    uploadButton.addEventListener("click", async () => {
      const files = Array.from(fileInput.files || []);
      const description = descriptionInput.value.trim();

      if (files.length === 0) {
        setMessage(uploadMessage, "Select one or more files to upload.", "error");
        return;
      }

      const unsupportedFiles = files.filter((file) => !isSupportedDiagnosticFile(file));
      if (unsupportedFiles.length > 0) {
        setMessage(
          uploadMessage,
          "This file format is not supported here. Use PDF, TXT, CSV, JPG, PNG, WEBP, DOC, or DOCX files.",
          "error"
        );
        return;
      }

      uploadButton.disabled = true;
      uploadButton.textContent = "Uploading...";

      try {
        for (let index = 0; index < files.length; index += 1) {
          const file = files[index];
          setMessage(uploadMessage, `Uploading ${index + 1} of ${files.length}...`);

          const filePath = `${job.id}/${currentUser.id}/${Date.now()}-${index}-${sanitizeFileName(file.name)}`;

          const { error: uploadError } = await supabaseClient.storage
            .from("diagnostic_files")
            .upload(filePath, file);

          if (uploadError) {
            setMessage(uploadMessage, `Diagnostic upload failed: ${uploadError.message}`, "error");
            throw uploadError;
          }

          const {
            data: { user },
            error: userError
          } = await supabaseClient.auth.getUser();

          if (userError || !user) {
            setMessage(uploadMessage, "Unable to verify the signed-in user for diagnostic upload.", "error");
            throw userError || new Error("No authenticated user found.");
          }

          const { error: insertError } = await supabaseClient.from("diagnostic_files").insert({
            job_id: job.id,
            user_id: user.id,
            file_path: filePath,
            file_name: file.name,
            file_type: file.type || getFileExtension(file.name).toUpperCase(),
            description,
            uploaded_by: currentUser.id
          });

          if (insertError) {
            setMessage(uploadMessage, `Diagnostic record failed: ${insertError.message}`, "error");
            throw insertError;
          }
        }

        fileInput.value = "";
        descriptionInput.value = "";
        setMessage(uploadMessage, "Diagnostic files uploaded successfully.", "success");
        const refreshedFiles = await fetchDiagnosticFiles(job.id);
        setMessage(
          filesMessage,
          `${refreshedFiles.length} diagnostic file${refreshedFiles.length === 1 ? "" : "s"} loaded.`,
          refreshedFiles.length ? "success" : ""
        );
        renderDiagnosticFileList(job, refreshedFiles, fileListBody);
      } catch (error) {
        const message = error instanceof Error ? error.message : "Diagnostic upload failed.";
        if (!uploadMessage.classList.contains("is-error")) {
          setMessage(uploadMessage, `Unable to upload files: ${message}`, "error");
        }
      } finally {
        uploadButton.disabled = false;
        uploadButton.textContent = "Upload Diagnostic File";
      }
    });
  } else {
    setMessage(uploadMessage, "You can view diagnostic files for this job.");
    uploadSection.appendChild(uploadMessage);
  }

  const filesSection = document.createElement("section");
  filesSection.className = "diagnostic-section";

  const filesTitle = document.createElement("h6");
  filesTitle.textContent = "Diagnostic Files";
  filesSection.appendChild(filesTitle);

  const fileListBody = document.createElement("div");
  fileListBody.className = "diagnostic-file-list";

  const filesMessage = document.createElement("p");
  filesMessage.className = "list-message";
  filesMessage.textContent = "Loading diagnostic files...";

  filesSection.append(filesMessage, fileListBody);

  fetchDiagnosticFiles(job.id)
    .then((files) => {
      setMessage(
        filesMessage,
        `${files.length} diagnostic file${files.length === 1 ? "" : "s"} loaded.`,
        files.length ? "success" : ""
      );
      renderDiagnosticFileList(job, files, fileListBody);
    })
    .catch((error) => {
      const message = error instanceof Error ? error.message : "Unable to load diagnostic files.";
      setMessage(filesMessage, `Unable to load diagnostic files: ${message}`, "error");
      renderDiagnosticFileList(job, [], fileListBody);
    });

  wrapper.append(uploadSection, filesSection);
  return wrapper;
}

function createInputField(labelText, name, value = "", type = "text", placeholder = "") {
  const label = document.createElement("label");
  label.className = "field";

  const span = document.createElement("span");
  span.textContent = labelText;

  const input = document.createElement("input");
  input.type = type;
  input.name = name;
  input.value = value;
  input.placeholder = placeholder;

  label.append(span, input);
  return label;
}

function createSelectField(labelText, name, value, options) {
  const label = document.createElement("label");
  label.className = "field";

  const span = document.createElement("span");
  span.textContent = labelText;

  const select = document.createElement("select");
  select.name = name;

  options.forEach((optionValue) => {
    const option = document.createElement("option");
    option.value = optionValue;
    option.textContent = optionValue;
    if (optionValue === value) {
      option.selected = true;
    }
    select.appendChild(option);
  });

  label.append(span, select);
  return label;
}

function createTextareaField(labelText, name, value = "", rows = 5, placeholder = "") {
  const label = document.createElement("label");
  label.className = "field field--full";

  const span = document.createElement("span");
  span.textContent = labelText;

  const textarea = document.createElement("textarea");
  textarea.name = name;
  textarea.rows = rows;
  textarea.value = value;
  textarea.placeholder = placeholder;

  label.append(span, textarea);
  return label;
}

function setupReportEditor(form, grid, singleFields, job = {}) {
  const modeField = createSelectField("Report Type", "report_type",
    job.segments?.length ? "Segmented Work Order" : "Single Report",
    ["Single Report", "Segmented Work Order"]);
  modeField.classList.add("field--full");
  grid.insertBefore(modeField, singleFields[0]);
  const mode = modeField.querySelector("select");

  const overview = document.createElement("details");
  overview.className = "form-subsection field--full";
  const overviewSummary = document.createElement("summary");
  overviewSummary.textContent = "Work Order Overview (Optional)";
  overview.append(overviewSummary);
  grid.insertBefore(overview, singleFields[0]);

  const segmentSection = document.createElement("section");
  segmentSection.className = "form-subsection field--full";
  const segmentList = document.createElement("div");
  segmentList.className = "segment-list";
  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "button button--secondary button--small";
  addButton.textContent = "Add Segment";
  segmentSection.append(segmentList, addButton);
  grid.insertBefore(segmentSection, overview);

  function addSegment(segment = {}) {
    const row = document.createElement("details");
    row.className = "segment-row";
    const summary = document.createElement("summary");
    const numberField = createInputField("Segment Number", "segment_number", segment.number);
    const nameField = createInputField("Segment Name", "segment_title", segment.title);
    const number = numberField.querySelector("input");
    const title = nameField.querySelector("input");
    if (!number.value) {
      const used = Array.from(segmentList.querySelectorAll('[name="segment_number"]'),
        (input) => Number(input.value));
      number.value = String(Math.max(0, ...used.filter(Number.isFinite)) + 1).padStart(2, "0");
    }
    const updateSummary = () => {
      summary.textContent = segmentLabel({ number: number.value.trim(), title: title.value.trim() || "Untitled" });
    };
    updateSummary();
    number.addEventListener("input", updateSummary);
    title.addEventListener("input", updateSummary);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "button button--ghost button--small";
    remove.textContent = "Remove Segment";
    remove.addEventListener("click", () => {
      const hasContent = Array.from(row.querySelectorAll('textarea, [name="segment_title"]'))
        .some((field) => field.value.trim());
      if (hasContent && !window.confirm("Remove this segment and its report from the draft?")) return;
      row.remove();
    });
    row.append(summary, numberField, nameField,
      ...REPORT_FIELDS.map(([key, label, placeholder]) =>
        createTextareaField(label, `segment_${key}`, segment[key], 4, placeholder)),
      remove);
    segmentList.append(row);
    return row;
  }

  addButton.addEventListener("click", () => {
    const row = addSegment();
    row.open = true;
    row.querySelector('[name="segment_title"]').focus();
  });
  (job.segments || []).forEach((segment) => addSegment(segment));

  const warrantyField = createSelectField("Warranty", "warranty_type",
    job.warranty ? "Warranty Job" : "Standard Job", ["Standard Job", "Warranty Job"]);
  warrantyField.classList.add("field--full");
  const warrantyType = warrantyField.querySelector("select");
  const warrantySection = document.createElement("section");
  warrantySection.className = "form-subsection field--full";
  warrantySection.append(...WARRANTY_FIELDS.map(([key, label]) => key === "notes"
    ? createTextareaField(label, `warranty_${key}`, job.warranty?.[key], 3)
    : createInputField(label, `warranty_${key}`, job.warranty?.[key])));
  grid.insertBefore(warrantyField, modeField.nextSibling);
  grid.insertBefore(warrantySection, warrantyField.nextSibling);

  const syncMode = () => {
    const segmented = mode.value === "Segmented Work Order";
    segmentSection.hidden = !segmented;
    overview.hidden = !segmented;
    if (segmented) {
      overview.append(...singleFields);
      if (!segmentList.children.length) addSegment().open = true;
    } else {
      overview.after(...singleFields);
    }
    warrantySection.hidden = warrantyType.value !== "Warranty Job";
  };
  mode.addEventListener("change", () => {
    if (job.segments?.length && mode.value === "Single Report"
      && !window.confirm("Switch to a single report? Saving will remove the existing segment reports.")) {
      mode.value = "Segmented Work Order";
    }
    syncMode();
  });
  warrantyType.addEventListener("change", () => {
    if (job.warranty && warrantyType.value === "Standard Job"
      && !window.confirm("Switch to a standard job? Saving will remove the existing warranty details.")) {
      warrantyType.value = "Warranty Job";
    }
    syncMode();
  });
  form.addEventListener("reset", () => {
    segmentList.replaceChildren();
    queueMicrotask(syncMode);
  });
  syncMode();
}

function readReportFields(form) {
  const formData = new FormData(form);
  const segments = [];
  const seen = new Set();
  if (formData.get("report_type") === "Segmented Work Order") {
    for (const row of form.querySelectorAll(".segment-row")) {
      const read = (name) => row.querySelector(`[name="segment_${name}"]`).value.trim();
      const number = read("number");
      const title = read("title");
      if (!number || !title) throw new Error("Enter a number and name for each segment.");
      const identifier = number.replace(/^0+(?=\d)/, "").toLowerCase();
      if (seen.has(identifier)) throw new Error(`Segment ${number} is already used on this work order.`);
      seen.add(identifier);
      segments.push({ number, title, ...Object.fromEntries(REPORT_FIELDS.map(([key]) => [key, read(key)])) });
    }
    if (!segments.length) throw new Error("Add at least one segment to the work order.");
  }
  return {
    confirmation: formData.get("confirmation")?.trim() || "",
    segments,
    warranty: formData.get("warranty_type") === "Warranty Job"
      ? Object.fromEntries(WARRANTY_FIELDS.map(([key]) => [key, formData.get(`warranty_${key}`).trim()]))
      : null
  };
}

function jobWorkspace(job) {
  if (!job.isOwner) return "work";
  return job.job_workspace || "unfiled";
}

function folderTitle(folder) {
  return folder.identifier ? `${folder.name} · ${folder.identifier}` : folder.name;
}

function groupWorkspaceJobs(jobs) {
  const folders = new Map();
  const unassigned = [];
  for (const job of jobs) {
    const id = job.machine_folder_id;
    if (!id || !job.machine_folder_name) {
      unassigned.push(job);
      continue;
    }
    if (!folders.has(id)) {
      folders.set(id, { id, name: job.machine_folder_name, identifier: job.machine_folder_identifier, jobs: [] });
    }
    folders.get(id).jobs.push(job);
  }
  return { folders: [...folders.values()], unassigned };
}

function setupJobOrganization(form, grid, job) {
  const workspaceField = createSelectField("Workspace", "job_workspace",
    job ? jobWorkspace(job) : "work", ["work", "personal", ...(job ? ["unfiled"] : [])]);
  const workspace = workspaceField.querySelector("select");
  for (const option of workspace.options) {
    option.textContent = option.value[0].toUpperCase() + option.value.slice(1);
  }

  const folderField = createSelectField("Machine / Vehicle Folder", "machine_folder", "", []);
  const folder = folderField.querySelector("select");
  const nameField = createInputField("New Folder Name", "machine_folder_name");
  const identifierField = createInputField("Serial Number, VIN, or Unit Number (Optional)", "machine_folder_identifier");
  workspaceField.classList.add("field--full");
  folderField.classList.add("field--full");
  grid.prepend(workspaceField, folderField, nameField, identifierField);

  let manuallySelected = false;
  const updateNewFields = () => {
    nameField.hidden = identifierField.hidden = folder.value !== "new";
  };
  const refresh = (selection = folder.value) => {
    if (!job && !manuallySelected) workspace.value = activeWorkspace === "personal" ? "personal" : "work";
    const ownJobs = visibleJobs.filter((entry) => entry.isOwner && jobWorkspace(entry) === workspace.value);
    const { folders } = groupWorkspaceJobs(ownJobs);
    folders.sort((left, right) => folderTitle(left).localeCompare(folderTitle(right)));
    folder.replaceChildren(new Option("No folder", ""), ...folders.map((entry) =>
      new Option(folderTitle(entry), entry.id)), new Option("Create a folder", "new"));
    folderField.hidden = workspace.value === "unfiled";
    folder.value = [...folder.options].some((option) => option.value === selection) && !folderField.hidden
      ? selection : "";
    updateNewFields();
  };

  workspace.addEventListener("change", () => {
    manuallySelected = true;
    refresh("");
  });
  folder.addEventListener("change", updateNewFields);
  form.addEventListener("reset", () => {
    manuallySelected = false;
    queueMicrotask(() => refresh(""));
  });
  refresh(job?.machine_folder_id || "");
  return refresh;
}

function readJobOrganization(formData, jobs) {
  const workspace = formData.get("job_workspace");
  if (!workspace) return {};
  const placement = {
    job_workspace: workspace === "unfiled" ? null : workspace,
    machine_folder_id: null,
    machine_folder_name: null,
    machine_folder_identifier: null
  };
  const selection = formData.get("machine_folder");
  if (!placement.job_workspace || !selection) return placement;

  if (selection === "new") {
    const name = formData.get("machine_folder_name").trim();
    if (!name) throw new Error("Enter a name for the new machine or vehicle folder.");
    placement.machine_folder_id = crypto.randomUUID();
    placement.machine_folder_name = name;
    placement.machine_folder_identifier = formData.get("machine_folder_identifier").trim() || null;
    return placement;
  }

  const matchingJob = jobs.find((job) => job.isOwner && jobWorkspace(job) === workspace &&
    job.machine_folder_id === selection);
  if (!matchingJob) throw new Error("This folder is no longer available. Choose a different folder.");
  placement.machine_folder_id = matchingJob.machine_folder_id;
  placement.machine_folder_name = matchingJob.machine_folder_name;
  placement.machine_folder_identifier = matchingJob.machine_folder_identifier;
  return placement;
}

async function saveJobEdits(job, form, saveButton, statusMessage) {
  const formData = new FormData(form);
  let reportFields;
  let organization;
  try {
    reportFields = readReportFields(form);
    organization = readJobOrganization(formData, visibleJobs);
  } catch (error) {
    setMessage(statusMessage, error.message, "error");
    return;
  }
  const payload = {
    ...reportFields,
    ...organization,
    title: formData.get("title")?.toString().trim() || "",
    status: formData.get("status")?.toString().trim() || "",
    service_date: normalizeServiceDate(formData.get("service_date")),
    work_order: formData.get("work_order")?.toString().trim() || "",
    customer: formData.get("customer")?.toString().trim() || "",
    machine: formData.get("machine")?.toString().trim() || "",
    serial: formData.get("serial")?.toString().trim() || "",
    industry: formData.get("industry")?.toString().trim() || "",
    meter_hours: formData.get("meter_hours")?.toString().trim() || "",
    vehicle_miles: formData.get("vehicle_miles")?.toString().trim() || "",
    complaint: formData.get("complaint")?.toString().trim() || "",
    cause: formData.get("cause")?.toString().trim() || "",
    correction: formData.get("correction")?.toString().trim() || "",
    quick_notes: formData.get("quick_notes")?.toString().trim() || ""
  };

  saveButton.disabled = true;
  saveButton.textContent = "Saving...";
  setMessage(statusMessage, "Saving changes...");

  const { error } = await supabaseClient.from("jobs").update(payload).eq("id", job.id);

  saveButton.disabled = false;
  saveButton.textContent = "Save Changes";

  if (error) {
    setMessage(statusMessage, `Unable to save changes: ${error.message}`, "error");
    return;
  }

  setMessage(statusMessage, "Job updated successfully.", "success");
  await loadJobs();
}

async function deleteJobForever(job, confirmationBox) {
  console.log("IronSolidSystems delete job", {
    jobId: job.id
  });

  const { error } = await supabaseClient
    .from("jobs")
    .delete()
    .eq("id", job.id)
    .eq("user_id", currentUser.id);

  if (error) {
    setMessage(jobsMessage, `Unable to delete job: ${error.message}`, "error");
    return;
  }

  confirmationBox.hidden = true;
  reportPreview.hidden = true;
  setMessage(jobsMessage, "Job deleted permanently.", "success");
  await loadJobs();
}

function createCrewMembersList(job) {
  const list = document.createElement("div");
  list.className = "crew-list";

  const ownerRow = document.createElement("div");
  ownerRow.className = "crew-member";
  ownerRow.append(
    createMetaItem("Job Lead", job.isOwner ? "You" : shortUserId(job.user_id)),
    createMetaItem("Role", "Job Lead")
  );
  list.appendChild(ownerRow);

  (job.crewMembers || []).forEach((member) => {
    if (member.user_id === job.user_id) {
      return;
    }

    const row = document.createElement("div");
    row.className = "crew-member";
    row.append(
      createMetaItem(
        "Crew Member",
        member.user_id === currentUser.id ? "You" : shortUserId(member.user_id)
      ),
      createMetaItem("Role", member.role || "Crew")
    );

    if (canManageCrew(job)) {
      const removeButton = document.createElement("button");
      removeButton.className = "button button--ghost button--small";
      removeButton.type = "button";
      removeButton.textContent = "Remove";
      removeButton.addEventListener("click", () => {
        removeCrewMember(job, member);
      });
      row.appendChild(removeButton);
    }

    list.appendChild(row);
  });

  return list;
}

function createCrewSection(job) {
  const section = document.createElement("section");
  section.className = "crew-section";

  const header = document.createElement("div");
  header.className = "crew-section__header";

  const title = document.createElement("h4");
  title.textContent = "Crew Access";

  const badge = document.createElement("span");
  badge.className = "panel__badge";
  badge.textContent = job.accessRole || "Supervisor";

  header.append(title, badge);
  section.appendChild(header);

  if (canManageCrew(job) && !job.crew_enabled) {
    const enableButton = document.createElement("button");
    enableButton.className = "button button--secondary button--small";
    enableButton.type = "button";
    enableButton.textContent = "Enable Crew Access";
    enableButton.addEventListener("click", () => {
      enableCrewAccess(job);
    });
    section.appendChild(enableButton);
  }

  if (job.crew_enabled) {
    const details = document.createElement("details");
    details.className = "crew-details";

    const summary = document.createElement("summary");
    summary.textContent = "Show Crew Access Details";

    const codeBox = document.createElement("div");
    codeBox.className = "crew-code-box";

    const codeText = document.createElement("strong");
    codeText.textContent = `Crew Code: ${job.crew_code || "Not set"}`;

    const copyButton = document.createElement("button");
    copyButton.className = "button button--ghost button--small";
    copyButton.type = "button";
    copyButton.textContent = "Copy Crew Code";
    copyButton.addEventListener("click", () => {
      copyCrewCode(job.crew_code || "");
    });

    codeBox.append(codeText, copyButton);
    details.append(summary, codeBox, createCrewMembersList(job));
    section.appendChild(details);
  } else if (!canManageCrew(job)) {
    const note = document.createElement("p");
    note.className = "crew-section__note";
    note.textContent = "Crew access has not been enabled for this job.";
    section.appendChild(note);
  }

  return section;
}

function createEditSection(job) {
  if (!canEditJob(job)) {
    return null;
  }

  const labels = getJobFieldLabels(job.industry);
  const config = getIndustryConfig(job.industry);
  const wrapper = document.createElement("section");
  wrapper.className = "job-editor";
  wrapper.hidden = true;

  const form = document.createElement("form");
  form.className = "job-editor__form";

  const grid = document.createElement("div");
  grid.className = "form-grid";

  const titleField = createInputField(labels.jobName, "title", job.title || "", "text", config.placeholders.title);
  const statusField = createSelectField("Status", "status", job.status || "Open", [
    "Open",
    "In Progress",
    "Waiting on Parts",
    "Completed"
  ]);
  const serviceDateField = createInputField(
    "Service Date",
    "service_date",
    job.service_date || "",
    "date"
  );
  const workOrderField = createInputField(
    labels.workOrder,
    "work_order",
    job.work_order || "",
    "text",
    config.placeholders.work_order
  );
  const customerField = createInputField(
    labels.customer,
    "customer",
    job.customer || "",
    "text",
    config.placeholders.customer
  );
  const machineField = createInputField(
    labels.machine,
    "machine",
    job.machine || "",
    "text",
    config.placeholders.machine
  );
  const serialField = createInputField(
    labels.serial,
    "serial",
    job.serial || "",
    "text",
    config.placeholders.serial
  );
  const industryFieldWrapper = createSelectField("Industry", "industry", job.industry || "", [
    "",
    ...INDUSTRY_OPTIONS
  ]);
  const meterHoursField = createInputField(
    labels.meterHours,
    "meter_hours",
    job.meter_hours || "",
    "text",
    config.placeholders.meter_hours
  );
  const vehicleMilesField = createInputField(
    labels.vehicleMiles,
    "vehicle_miles",
    job.vehicle_miles || "",
    "text",
    config.placeholders.vehicle_miles
  );
  const complaintField = createTextareaField(
    "Complaint",
    "complaint",
    job.complaint || "",
    6,
    config.placeholders.complaint
  );
  const causeField = createTextareaField(
    "Cause",
    "cause",
    job.cause || "",
    6,
    config.placeholders.cause
  );
  const correctionField = createTextareaField(
    "Correction",
    "correction",
    job.correction || "",
    6,
    config.placeholders.correction
  );
  const quickNotesField = createTextareaField(
    "Quick Notes (Torque Values, Parts, etc.)",
    "quick_notes",
    job.quick_notes || "",
    6,
    config.placeholders.quick_notes
  );

  grid.append(
    titleField,
    statusField,
    serviceDateField,
    workOrderField,
    customerField,
    machineField,
    serialField,
    industryFieldWrapper,
    meterHoursField,
    vehicleMilesField,
    complaintField,
    causeField,
    correctionField,
    quickNotesField
  );

  const industryField = grid.querySelector('select[name="industry"]');
  if (industryField instanceof HTMLSelectElement) {
    industryField.options[0].textContent = "Select Industry";
  }

  const applyEditorIndustry = () => {
    updateIndustryFormPresentation({
      industry: industryField instanceof HTMLSelectElement ? industryField.value : "",
      titleLabel: titleField.querySelector("span"),
      workOrderLabel: workOrderField.querySelector("span"),
      customerLabel: customerField.querySelector("span"),
      machineLabel: machineField.querySelector("span"),
      serialLabel: serialField.querySelector("span"),
      meterHoursLabel: meterHoursField.querySelector("span"),
      vehicleMilesLabel: vehicleMilesField.querySelector("span"),
      titleField: titleField.querySelector("input"),
      workOrderField: workOrderField.querySelector("input"),
      customerField: customerField.querySelector("input"),
      machineField: machineField.querySelector("input"),
      serialField: serialField.querySelector("input"),
      meterHoursField: meterHoursField.querySelector("input"),
      vehicleMilesField: vehicleMilesField.querySelector("input"),
      quickNotesField: quickNotesField.querySelector("textarea"),
      complaintField: complaintField.querySelector("textarea"),
      causeField: causeField.querySelector("textarea"),
      correctionField: correctionField.querySelector("textarea"),
      meterHoursWrapper: meterHoursField,
      vehicleMilesWrapper: vehicleMilesField
    });
  };

  const confirmationField = createTextareaField("Confirmation", "confirmation", job.confirmation, 6,
    "What test or result verified the repair?");
  quickNotesField.before(confirmationField);
  setupReportEditor(form, grid, [complaintField, causeField, correctionField, confirmationField], job);
  if (job.isOwner) setupJobOrganization(form, grid, job);

  applyEditorIndustry();
  industryField?.addEventListener("change", applyEditorIndustry);

  const footer = document.createElement("div");
  footer.className = "job-editor__footer";

  const statusMessage = document.createElement("p");
  statusMessage.className = "form-message";

  const buttonRow = document.createElement("div");
  buttonRow.className = "job-editor__buttons";

  const cancelButton = document.createElement("button");
  cancelButton.className = "button button--ghost button--small";
  cancelButton.type = "button";
  cancelButton.textContent = "Cancel";
  cancelButton.addEventListener("click", () => {
    wrapper.hidden = true;
  });

  const saveButton = document.createElement("button");
  saveButton.className = "button button--primary button--small";
  saveButton.type = "submit";
  saveButton.textContent = "Save Changes";

  buttonRow.append(cancelButton, saveButton);
  footer.append(statusMessage, buttonRow);
  form.append(grid, footer);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    await saveJobEdits(job, form, saveButton, statusMessage);
  });

  wrapper.appendChild(form);
  return wrapper;
}

function createDeleteConfirmation(job) {
  const box = document.createElement("div");
  box.className = "delete-confirmation";
  box.hidden = true;

  const message = document.createElement("p");
  message.textContent = "Are you sure? This will permanently delete the job.";

  const actions = document.createElement("div");
  actions.className = "delete-confirmation__actions";

  const cancelButton = document.createElement("button");
  cancelButton.className = "button button--ghost button--small";
  cancelButton.type = "button";
  cancelButton.textContent = "Cancel";
  cancelButton.addEventListener("click", () => {
    box.hidden = true;
  });

  const deleteButton = document.createElement("button");
  deleteButton.className = "button button--danger button--small";
  deleteButton.type = "button";
  deleteButton.textContent = "Delete Forever";
  deleteButton.addEventListener("click", () => {
    deleteJobForever(job, box);
  });

  actions.append(cancelButton, deleteButton);
  box.append(message, actions);
  return box;
}

const DIAGNOSTIC_TYPES = {
  symptom: { label: "Symptom", list: "Symptoms" },
  finding: { label: "Confirmed Finding", list: "Confirmed Findings" },
  hypothesis: { label: "Hypothesis", list: "Hypotheses",
    statuses: ["Open", "Needs review", "Confirmed", "Ruled out"] },
  test: { label: "Test", list: "Tests", statuses: ["Planned", "Pass", "Fail", "Inconclusive"] },
  action: { label: "Next Action", list: "Next Actions",
    statuses: ["Open", "In progress", "Blocked", "Completed"] },
  repair: { label: "Repair / Root Cause", list: "Repair History" },
  reset: { label: "Diagnostic Reset", list: "Diagnostic Resets" },
  handover: { label: "Handover Note", list: "Handover Notes" }
};

const DIAGNOSTIC_FIELDS = {
  test: [
    ["reading", "Measured Value / Unit"],
    ["expected", "Expected Range / Specification"],
    ["conditions", "Test Conditions"],
    ["reference", "Procedure / SIS Reference"]
  ],
  hypothesis: [["next_check", "How to Prove or Rule It Out"]],
  action: [["next_check", "Next Step / Follow-up"]],
  repair: [["verification", "Post-Repair Verification"]]
};

function diagnosticEntries(job, scope = "all") {
  const entries = job.diagnostic_log || [];
  return scope === "all" ? entries : entries.filter((entry) => (entry.segment || "") === scope);
}

function diagnosticScopeLabel(job, scope) {
  if (scope === "all") return "Entire Work Order";
  if (!scope) return "Work Order Overview";
  const segment = (job.segments || []).find((item) => String(item.number) === scope);
  return segment ? segmentLabel(segment) : `Segment ${scope} (previous entry)`;
}

function diagnosticEntryLines(job, entry) {
  const details = [
    ["Scope", diagnosticScopeLabel(job, entry.segment)],
    ["Status", entry.status],
    ["Priority", entry.priority],
    ...((DIAGNOSTIC_FIELDS[entry.type] || []).map(([key, label]) => [label, entry[key]])),
    ["Notes", entry.notes],
    ["Evidence", entry.evidence?.map((item) => item.label).join(", ")]
  ];
  return [
    `${DIAGNOSTIC_TYPES[entry.type].label}: ${entry.title}`,
    `${formatServiceDate(entry.date)} · ${entry.technician}`,
    ...details.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`)
  ];
}

function buildDiagnosticReport(job, scope, handoverDate) {
  const entries = diagnosticEntries(job, scope);
  const heading = handoverDate ? "Diagnostic Handover" : "Diagnostic Report";
  const sections = handoverDate ? [
    ["Symptoms and Confirmed Findings", entries.filter((entry) => ["symptom", "finding"].includes(entry.type))],
    ["Open Hypotheses", entries.filter((entry) =>
      entry.type === "hypothesis" && ["Open", "Needs review"].includes(entry.status))],
    ["Outstanding Checks and Actions", entries.filter((entry) =>
      (entry.type === "test" && entry.status === "Planned") ||
      (entry.type === "action" && entry.status !== "Completed"))],
    ["Shift Activity and Handover Notes", entries.filter((entry) => entry.date === handoverDate)]
  ] : Object.entries(DIAGNOSTIC_TYPES).map(([type, config]) =>
    [config.list, entries.filter((entry) => entry.type === type)]);

  return [
    `IronSolidSystems · ${heading}`,
    `Job: ${job.title || "Untitled job"}`,
    `Work Order: ${formatReportValue(job.work_order)}`,
    `Machine / Vehicle: ${formatReportValue(job.machine)}`,
    `Serial / VIN: ${formatReportValue(job.serial)}`,
    `Scope: ${diagnosticScopeLabel(job, scope)}`,
    ...(handoverDate ? [`Shift Date: ${formatServiceDate(handoverDate)}`] : []),
    ...sections.flatMap(([label, records]) => [
      "", label,
      ...(records.length ? records.flatMap((entry) => [...diagnosticEntryLines(job, entry), ""]) : ["No entries."])
    ])
  ].join("\n").trimEnd();
}

function applyDiagnosticEntry(entries, entry, existingId) {
  const updated = entry.type === "reset" && !existingId
    ? entries.map((item) => item.type === "hypothesis"
      && item.segment === entry.segment && item.status === "Open"
      ? { ...item, status: "Needs review" } : item)
    : entries;
  return existingId
    ? updated.map((item) => item.id === existingId ? entry : item)
    : [...updated, entry];
}

function diagnosticButton(label, action, primary = false) {
  const button = document.createElement("button");
  button.className = `button button--${primary ? "primary" : "secondary"} button--small`;
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", action);
  return button;
}

function createDiagnosticScopeField(label, name, job, all, value) {
  const field = createSelectField(label, name, value, []);
  const select = field.querySelector("select");
  const options = new Set([
    ...(all ? ["all"] : []), "",
    ...(job.segments || []).map((item) => String(item.number)),
    ...diagnosticEntries(job).map((item) => item.segment || "")
  ]);
  select.append(...Array.from(options, (scope) => new Option(diagnosticScopeLabel(job, scope), scope)));
  select.value = options.has(value) ? value : "";
  return field;
}

function createDiagnosticLog(job) {
  const section = document.createElement("details");
  section.className = "job-detail-section diagnostic-log";
  const title = document.createElement("summary");
  const scopeField = createDiagnosticScopeField("Diagnostic Scope", "diagnostic_scope", job, true, "all");
  const scope = scopeField.querySelector("select");
  const handoverDate = createInputField("Handover Date", "handover_date", getTodayDateInputValue(), "date");
  const dateInput = handoverDate.querySelector("input");
  const reportActions = document.createElement("div");
  reportActions.className = "job-item__actions";
  const diagnosticReport = () => showTextReport(
    "Copy Ready Diagnostic Report", buildDiagnosticReport(job, scope.value), "Copy Diagnostic Report");
  const handoverReport = () => {
    if (!dateInput.reportValidity()) return;
    showTextReport("Copy Ready Diagnostic Handover",
      buildDiagnosticReport(job, scope.value, dateInput.value), "Copy Handover");
  };
  dateInput.required = true;
  reportActions.append(diagnosticButton("View Diagnostic Report", diagnosticReport),
    diagnosticButton("View Handover", handoverReport));

  const status = document.createElement("p");
  status.className = "form-message";
  status.setAttribute("role", "status");
  const editorArea = document.createElement("div");
  const lists = document.createElement("div");
  lists.className = "diagnostic-log__lists";
  const filters = document.createElement("div");
  filters.className = "form-grid";
  filters.append(scopeField, handoverDate);
  section.append(title, filters, reportActions, status, editorArea, lists);

  const editable = canEditJob(job);
  let openedEditor = null;
  let saving = false;
  if (editable) {
    reportActions.prepend(diagnosticButton("Add Diagnostic Entry", () => openEditor(), true));
  }

  function render() {
    const entries = diagnosticEntries(job, scope.value);
    title.textContent = `Diagnostic Log · ${diagnosticEntries(job).length} entries`;
    const groups = Object.entries(DIAGNOSTIC_TYPES).flatMap(([type, config]) => {
      const records = entries.filter((entry) => entry.type === type);
      if (!records.length) return [];
      const group = document.createElement("section");
      group.className = "diagnostic-log__group";
      const heading = document.createElement("h6");
      heading.textContent = config.list;
      group.append(heading);
      for (const entry of records.slice().reverse()) {
        const article = document.createElement("article");
        article.className = "diagnostic-log__entry";
        const heading = document.createElement("strong");
        heading.textContent = entry.title;
        const body = document.createElement("p");
        body.textContent = diagnosticEntryLines(job, entry).slice(1).join("\n");
        article.append(heading, body);
        if (editable) article.append(diagnosticButton("Edit Entry", () => openEditor(entry)));
        group.append(article);
      }
      return [group];
    });
    const empty = document.createElement("p");
    empty.className = "list-message";
    empty.textContent = "No diagnostic entries in this scope.";
    lists.replaceChildren(...(groups.length ? groups : [empty]));
  }

  async function saveEntries(next) {
    const revision = job.diagnostic_revision;
    const { data, error } = await supabaseClient.from("jobs")
      .update({ diagnostic_log: next, diagnostic_revision: revision + 1 })
      .eq("id", job.id)
      .eq("diagnostic_revision", revision)
      .select("diagnostic_revision")
      .maybeSingle();
    if (error) throw error;
    if (!data) throw new Error("The log changed or your access changed. Copy any unsaved notes, then refresh the job.");
    job.diagnostic_log = next;
    job.diagnostic_revision = data.diagnostic_revision;
    render();
  }

  function openEditor(existing) {
    if (saving || (openedEditor && !window.confirm("Discard the changes in the open entry?"))) return;

    const form = document.createElement("form");
    form.className = "form-grid diagnostic-log__editor";
    openedEditor = form;
    const typeField = createSelectField("Entry Type", "type", "symptom", []);
    const type = typeField.querySelector("select");
    type.append(...Object.entries(DIAGNOSTIC_TYPES).map(([key, config]) => new Option(config.label, key)));
    type.value = existing?.type || "symptom";
    type.disabled = Boolean(existing);

    const segment = createDiagnosticScopeField("Record Against", "segment", job, false,
      existing?.segment ?? scope.value);
    const headline = createInputField("Title", "title", existing?.title);
    const date = createInputField("Date", "date", existing?.date || getTodayDateInputValue(), "date");
    const technician = createInputField("Technician", "technician", existing?.technician || getDisplayName(currentUser));
    const notes = createTextareaField("Notes", "notes", existing?.notes);
    const changes = document.createElement("div");
    changes.className = "form-grid field--full";
    for (const field of [headline, date, technician]) field.querySelector("input").required = true;

    const evidenceField = createSelectField("Evidence From Job Photos or Files", "evidence", "", []);
    evidenceField.classList.add("field--full");
    const evidence = evidenceField.querySelector("select");
    evidence.multiple = true;
    evidence.size = 3;
    const knownEvidence = new Map((existing?.evidence || []).map((item) => [item.id, item]));
    const selectedEvidence = new Set(knownEvidence.keys());
    const evidenceMessage = document.createElement("p");
    evidenceMessage.className = "form-message field--full";
    function showEvidenceOptions() {
      evidence.replaceChildren(...Array.from(knownEvidence.values(), (item) =>
        new Option(item.label, item.id, false, selectedEvidence.has(item.id))));
    }
    showEvidenceOptions();

    async function loadEvidence(event) {
      const button = event.currentTarget;
      button.disabled = true;
      setMessage(evidenceMessage, "Loading job evidence…");
      const results = await Promise.allSettled([
        supabaseClient.from("photos").select("id, description, created_at").eq("job_id", job.id)
          .order("created_at", { ascending: false }),
        supabaseClient.from("diagnostic_files").select("id, file_name").eq("job_id", job.id)
      ]);
      for (const option of evidence.options) {
        if (option.selected) selectedEvidence.add(option.value);
        else selectedEvidence.delete(option.value);
      }
      let unavailable = false;
      results.forEach((result, index) => {
        if (result.status === "rejected" || result.value.error) {
          unavailable = true;
          return;
        }
        for (const row of result.value.data || []) {
          const id = `${index ? "file" : "photo"}:${row.id}`;
          const label = index ? `File: ${row.file_name}`
            : `Photo: ${row.description || formatCreatedAt(row.created_at)}`;
          knownEvidence.set(id, { id, label });
        }
      });
      showEvidenceOptions();
      button.disabled = false;
      setMessage(evidenceMessage, unavailable ? "Some job evidence could not be loaded."
        : knownEvidence.size ? "Select the photos or files to reference." : "This job has no photos or diagnostic files.",
        unavailable ? "error" : "");
    }
    const evidenceButton = diagnosticButton("Load Job Photos and Files", loadEvidence);
    const formActions = document.createElement("div");
    formActions.className = "job-item__actions field--full";
    const save = document.createElement("button");
    save.className = "button button--primary button--small";
    save.type = "submit";
    save.textContent = "Save Entry";
    const closeEditor = () => {
      editorArea.replaceChildren();
      openedEditor = null;
    };
    const cancel = diagnosticButton("Cancel", closeEditor);
    formActions.append(save, cancel);

    function syncType() {
      const config = DIAGNOSTIC_TYPES[type.value];
      changes.replaceChildren();
      if (config.statuses) changes.append(createSelectField("Status / Result", "status",
        existing?.status || config.statuses[0], config.statuses));
      if (["hypothesis", "action"].includes(type.value)) {
        changes.append(createSelectField("Priority", "priority", existing?.priority || "Normal",
          ["Normal", "High", "Low"]));
      }
      changes.append(...(DIAGNOSTIC_FIELDS[type.value] || []).map(([key, label]) =>
        createInputField(label, key, existing?.[key])));
      if (type.value === "reset") {
        const hint = document.createElement("p");
        hint.className = "field--full";
        hint.textContent = "A new reset marks open hypotheses in this scope as Needs review. Tests and prior entries stay in the log.";
        changes.append(hint);
      }
      notes.querySelector("textarea").required = type.value === "reset";
    }
    type.addEventListener("change", syncType);
    syncType();
    form.append(typeField, segment, headline, date, technician, changes, notes,
      evidenceButton, evidenceField, evidenceMessage, formActions);
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (saving) return;
      const values = new FormData(form);
      const read = (name) => String(values.get(name) || "").trim();
      const entry = {
        id: existing?.id || crypto.randomUUID(),
        type: type.value,
        segment: read("segment"),
        title: read("title"),
        date: read("date"),
        technician: read("technician"),
        notes: read("notes"),
        status: read("status"),
        priority: read("priority"),
        evidence: values.getAll("evidence").map((id) => knownEvidence.get(id)).filter(Boolean),
        ...Object.fromEntries((DIAGNOSTIC_FIELDS[type.value] || []).map(([key]) => [key, read(key)]))
      };
      if (!entry.title || !entry.technician || (entry.type === "reset" && !entry.notes)) {
        setMessage(status, "Enter a title and technician. A diagnostic reset also needs a reason in Notes.", "error");
        return;
      }

      saving = true;
      save.disabled = cancel.disabled = true;
      setMessage(status, "Saving diagnostic entry…");
      try {
        await saveEntries(applyDiagnosticEntry(job.diagnostic_log || [], entry, existing?.id));
        closeEditor();
        setMessage(status, "Diagnostic entry saved.", "success");
      } catch (error) {
        setMessage(status, `Unable to save diagnostic entry: ${error.message || "Please try again."}`, "error");
      } finally {
        saving = false;
        save.disabled = cancel.disabled = false;
      }
    });
    editorArea.replaceChildren(form);
    headline.querySelector("input").focus();
  }
  scope.addEventListener("change", render);
  render();
  return section;
}

function createJobDetail(job) {
  const article = document.createElement("section");
  article.className = "job-detail-content";

  const top = document.createElement("div");
  top.className = "job-detail-header";

  const titleGroup = document.createElement("div");
  const titleElement = document.createElement("h5");
  titleElement.textContent = job.title || "Untitled job";

  const customerElement = document.createElement("p");
  customerElement.textContent = job.customer || "No customer listed";
  titleGroup.append(titleElement, customerElement);

  const statusElement = document.createElement("span");
  statusElement.className = "status-tag";
  statusElement.textContent = job.status || "Unknown";

  top.append(titleGroup, statusElement);

  const meta = document.createElement("div");
  meta.className = "job-detail-grid";
  const usageItems = getJobUsageItems(job).map(([label, value]) => createMetaItem(label, value));
  meta.append(
    createMetaItem(getJobSummaryMachineLabel(job), job.machine || "Not provided"),
    createMetaItem("Industry", job.industry || "Not provided"),
    createMetaItem("Service Date", formatServiceDate(job.service_date)),
    createMetaItem("Work Order", job.work_order || "Not assigned"),
    createMetaItem("Created", formatCreatedAt(job.created_at)),
    createMetaItem("Your Role", job.accessRole || "Supervisor"),
    createMetaItem(getJobFieldLabels(job.industry).serial, job.serial || "Not provided"),
    ...usageItems
  );

  const detailSections = document.createElement("div");
  detailSections.className = "job-detail-grid";

  const detailsSection = document.createElement("section");
  detailsSection.className = "job-detail-section";
  const detailsTitle = document.createElement("h6");
  detailsTitle.textContent = "Job Details";
  detailsSection.append(
    detailsTitle,
    createMetaItem("Customer", job.customer || "Not provided")
  );

  detailSections.append(detailsSection);
  const reportEntries = getReportEntries(job);
  const segments = job.segments || [];
  if (segments.length) {
    const segmentsSection = document.createElement("section");
    segmentsSection.className = "job-detail-section";
    const heading = document.createElement("h6");
    heading.textContent = "Work Order Segments";
    segmentsSection.append(heading);
    segments.forEach((segment) => {
      const row = document.createElement("details");
      row.className = "segment-row";
      const summary = document.createElement("summary");
      summary.textContent = segmentLabel(segment);
      const viewButton = document.createElement("button");
      viewButton.type = "button";
      viewButton.className = "button button--secondary button--small";
      viewButton.textContent = "View Segment Report";
      viewButton.addEventListener("click", () => showReportPreview(job, segment));
      row.append(summary, createReportNotes(getReportEntries(segment)), viewButton);
      segmentsSection.append(row);
    });
    detailsSection.after(segmentsSection);
  }
  if (!segments.length || reportEntries.some(([, value]) => value)) {
    detailsSection.append(createReportNotes(reportEntries, segments.length ? "Work Order Overview" : "4 Cs"));
  }
  if (job.warranty) {
    detailsSection.append(createReportNotes(getWarrantyEntries(job.warranty), "Warranty"));
  }

  const quickNotesSection = document.createElement("section");
  quickNotesSection.className = "job-detail-section";
  const quickNotesTitle = document.createElement("h6");
  quickNotesTitle.textContent = "Quick Notes (Torque Values, Parts, etc.)";
  const quickNotesContent = document.createElement("div");
  quickNotesContent.className = "job-detail-three-c";
  const quickNotesNote = document.createElement("div");
  quickNotesNote.className = "job-detail-note";
  const quickNotesText = document.createElement("p");
  quickNotesText.textContent = formatReportValue(job.quick_notes);
  quickNotesNote.appendChild(quickNotesText);
  quickNotesContent.appendChild(quickNotesNote);
  quickNotesSection.append(quickNotesTitle, quickNotesContent);

  detailSections.append(quickNotesSection);

  const actions = document.createElement("div");
  actions.className = "job-item__actions";

  const viewButton = document.createElement("button");
  viewButton.className = "button button--secondary button--small";
  viewButton.type = "button";
  viewButton.textContent = "View Copy Ready Report";
  viewButton.addEventListener("click", () => {
    showReportPreview(job);
  });

  const copyButton = document.createElement("button");
  copyButton.className = "button button--ghost button--small";
  copyButton.type = "button";
  copyButton.textContent = "Copy Report";
  copyButton.addEventListener("click", () => {
    copyReport(job);
  });

  const photoSection = createPhotoSection(job);
  if (canUploadPhotos(job)) {
    const photoButton = document.createElement("button");
    photoButton.type = "button";
    photoButton.className = "button button--primary button--small";
    photoButton.textContent = "Add Photo";
    photoButton.addEventListener("click", () => {
      photoSection.querySelector('input[type="file"]').click();
    });
    actions.appendChild(photoButton);
  }
  actions.append(viewButton, copyButton);

  const editSection = createEditSection(job);
  if (editSection) {
    const editButton = document.createElement("button");
    editButton.className = "button button--ghost button--small";
    editButton.type = "button";
    editButton.textContent = "Edit Job";
    editButton.addEventListener("click", () => {
      editSection.hidden = !editSection.hidden;
    });
    actions.appendChild(editButton);
  }

  const deleteConfirmation = createDeleteConfirmation(job);
  const deleteActions = document.createElement("div");
  deleteActions.className = "job-item__actions";
  if (canDeleteJob(job)) {
    const deleteButton = document.createElement("button");
    deleteButton.className = "button button--ghost button--small";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete Job";
    deleteButton.addEventListener("click", () => {
      deleteConfirmation.hidden = false;
    });
    deleteActions.appendChild(deleteButton);
  }

  article.append(
    top,
    actions,
    ...(editSection ? [editSection] : []),
    meta,
    detailSections,
    createDiagnosticLog(job),
    photoSection,
    createDiagnosticSection(job),
    createCrewSection(job)
  );

  if (canDeleteJob(job)) {
    article.append(deleteActions, deleteConfirmation);
  }

  return article;
}

function openJobDetail(job) {
  jobsBrowser.hidden = false;
  selectedJobId = job.id;
  jobDetailTitle.textContent = job.title || "Job Details";
  jobDetailContent.replaceChildren(createJobDetail(job));
  jobDetailView.hidden = false;
  reportPreview.hidden = true;
  jobDetailView.scrollIntoView({ behavior: "smooth", block: "start" });
}

function createDashboardShortcut(label, detail, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "dashboard-job";
  const title = document.createElement("strong");
  title.textContent = label;
  const details = document.createElement("span");
  details.textContent = detail;
  button.append(title, details);
  button.addEventListener("click", action);
  return button;
}

function renderDashboardJobs(jobs, folders) {
  const foldersById = new Map(folders.map((folder) => [folder.id, folder]));
  const seenFolders = new Set();
  const shortcuts = [];
  const prioritized = [...jobs.filter((job) => job.status !== "Completed"),
    ...jobs.filter((job) => job.status === "Completed")];
  for (const job of prioritized) {
    const folder = foldersById.get(job.machine_folder_id);
    if (folder && seenFolders.has(folder.id)) continue;

    if (folder) seenFolders.add(folder.id);
    const recent = folder?.jobs[0] || job;
    const details = folder
      ? `Latest: ${recent.title || "Untitled job"} · ${folder.jobs.length} jobs`
      : [job.machine, job.work_order, job.status].filter(Boolean).join(" · ");
    shortcuts.push(createDashboardShortcut(
      folder ? folderTitle(folder) : job.title || "Untitled job",
      details,
      folder ? () => openJobsBrowser(folder.id) : () => openJobDetail(job)
    ));
    if (shortcuts.length === 5) break;
  }
  dashboardJobs.replaceChildren(...shortcuts);
  setMessage(dashboardJobsMessage, shortcuts.length ? "" : "No recent jobs in this workspace.");
}

function createJobFolderSection(title, jobs, open = false) {
  const section = document.createElement("details");
  section.className = "job-folder";
  section.open = open;
  const summary = document.createElement("summary");
  summary.textContent = `${title} · ${jobs.length} ${jobs.length === 1 ? "job" : "jobs"}`;
  section.append(summary, ...jobs.map(createJobSummaryRow));
  return section;
}

function renderWorkspaceJobList() {
  const jobs = visibleJobs.filter((job) => jobWorkspace(job) === activeWorkspace);
  const { folders, unassigned } = groupWorkspaceJobs(jobs);
  const folder = folders.find((entry) => entry.id === selectedFolderId);
  const workspaceLabel = activeWorkspace[0].toUpperCase() + activeWorkspace.slice(1);
  jobsBrowserTitle.textContent = folder ? folderTitle(folder) : `All ${workspaceLabel} Jobs`;
  clearFolderFilter.hidden = !folder;
  if (folder) {
    jobsSummaryList.replaceChildren(...folder.jobs.map(createJobSummaryRow));
    return;
  }
  jobsSummaryList.replaceChildren(
    ...folders.map((entry) => createJobFolderSection(folderTitle(entry), entry.jobs)),
    ...(unassigned.length ? [createJobFolderSection("No Machine / Vehicle Folder", unassigned, true)] : [])
  );
  if (!jobs.length) {
    const empty = document.createElement("p");
    empty.className = "list-message";
    empty.textContent = "No jobs in this workspace.";
    jobsSummaryList.appendChild(empty);
  }
}

function renderWorkspaceJobs() {
  const counts = { work: 0, personal: 0, unfiled: 0 };
  for (const job of visibleJobs) counts[jobWorkspace(job)] += 1;
  for (const tab of document.querySelectorAll(".workspace-tabs button[data-workspace]")) {
    const key = tab.dataset.workspace;
    tab.querySelector("span").textContent = counts[key];
    tab.setAttribute("aria-pressed", String(key === activeWorkspace));
    tab.hidden = key === "unfiled" && counts.unfiled === 0 && key !== activeWorkspace;
  }
  const jobs = visibleJobs.filter((job) => jobWorkspace(job) === activeWorkspace);
  const { folders } = groupWorkspaceJobs(jobs);
  workspaceFolders.replaceChildren(...folders.map((folder) => createDashboardShortcut(
    folderTitle(folder), `${folder.jobs.length} ${folder.jobs.length === 1 ? "job" : "jobs"}`,
    () => openJobsBrowser(folder.id)
  )));
  renderDashboardJobs(jobs, folders);
  renderWorkspaceJobList();
  refreshCreateOrganization?.();
  jobCount.textContent = String(visibleJobs.length);
  setMessage(jobsMessage, `Showing ${jobs.length} ${jobs.length === 1 ? "job" : "jobs"} in ${activeWorkspace}.`);
}

function createJobSummaryRow(job) {
  const row = document.createElement("article");
  row.className = "job-summary-row";
  row.dataset.jobId = job.id || "";

  const date = document.createElement("div");
  date.className = "job-summary-row__date";
  date.textContent = getJobEffectiveDateLabel(job);
  date.title = getJobEffectiveDateHeading(job);

  const title = document.createElement("div");
  title.className = "job-summary-row__title";
  const strong = document.createElement("strong");
  strong.textContent = job.title || "Untitled job";
  const subtitle = document.createElement("span");
  subtitle.textContent = job.customer || "No customer listed";
  title.append(strong, subtitle);

  const summary = document.createElement("div");
  summary.className = "job-summary-row__summary";
  summary.textContent = getJobSummary(job);

  const actionWrap = document.createElement("div");
  const viewButton = document.createElement("button");
  viewButton.className = "button button--secondary button--small";
  viewButton.type = "button";
  viewButton.textContent = "View Job";
  viewButton.addEventListener("click", () => openJobDetail(job));
  actionWrap.appendChild(viewButton);

  row.append(date, title, summary, actionWrap);
  return row;
}

function setJobsLoadStatus(message, type = "") {
  setMessage(jobsMessage, message, type);
  setMessage(dashboardJobsMessage, message, type);
}

async function loadJobs() {
  const requestId = ++jobsLoadRequestId;

  if (!currentUser) {
    dashboardJobs.replaceChildren();
    jobsSummaryList.innerHTML = "";
    jobDetailContent.innerHTML = "";
    jobDetailView.hidden = true;
    reportPreview.hidden = true;
    visibleJobs = [];
    jobCount.textContent = "0";
    setJobsLoadStatus("Sign in to load jobs.");
    return;
  }

  dashboardJobs.replaceChildren();
  setJobsLoadStatus("Loading jobs...");
  jobsSummaryList.innerHTML = "";
  jobDetailContent.innerHTML = "";
  jobDetailView.hidden = true;
  reportPreview.hidden = true;
  visibleJobs = [];
  let ownedJobsCount = 0;
  let crewJobsCount = 0;

  const { data: ownedJobs, error: ownedError } = await supabaseClient
    .from("jobs")
    .select(JOB_FIELDS_SELECT)
    .eq("user_id", currentUser.id);

  if (ownedError) {
    if (requestId !== jobsLoadRequestId) {
      return;
    }
    jobCount.textContent = "0";
    setJobsLoadStatus(`Unable to load jobs: ${ownedError.message}`, "error");
    return;
  }

  const { data: membershipRows, error: membershipError } = await supabaseClient
    .from("job_crew")
    .select("job_id, user_id, role")
    .eq("user_id", currentUser.id);

  if (membershipError) {
    if (requestId !== jobsLoadRequestId) {
      return;
    }
    jobCount.textContent = "0";
    setJobsLoadStatus(`Unable to load crew jobs: ${membershipError.message}`, "error");
    return;
  }

  const jobsById = new Map();
  const membershipByJobId = new Map();
  const accessibleJobIds = new Set();

  (membershipRows || []).forEach((membership) => {
    membershipByJobId.set(membership.job_id, membership);
    accessibleJobIds.add(membership.job_id);
  });

  (ownedJobs || []).forEach((job) => {
    if (job.user_id !== currentUser.id) {
      return;
    }

    ownedJobsCount += 1;
    accessibleJobIds.add(job.id);
    jobsById.set(job.id, {
      ...job,
      accessRole: "Job Lead",
      isOwner: true
    });
  });

  const crewJobIds = (membershipRows || [])
    .map((membership) => membership.job_id)
    .filter((jobId) => !jobsById.has(jobId));

  if (crewJobIds.length > 0) {
    const { data: crewJobs, error: crewJobsError } = await supabaseClient
      .from("jobs")
      .select(JOB_FIELDS_SELECT)
      .in("id", crewJobIds);

    if (crewJobsError) {
      if (requestId !== jobsLoadRequestId) {
        return;
      }
      jobCount.textContent = "0";
      setJobsLoadStatus(`Unable to load crew jobs: ${crewJobsError.message}`, "error");
      return;
    }

    (crewJobs || []).forEach((job) => {
      const membership = membershipByJobId.get(job.id);
      if (!membership) {
        return;
      }

      crewJobsCount += 1;
      accessibleJobIds.add(job.id);
      jobsById.set(job.id, {
        ...job,
        accessRole: membership?.role || "Job Worker",
        isOwner: false
      });
    });
  }

  const jobs = Array.from(jobsById.values()).filter((job) => {
    return job.user_id === currentUser.id || accessibleJobIds.has(job.id);
  });
  const uniqueJobs = Array.from(
    new Map(
      jobs
        .filter((job) => job?.id)
        .map((job) => [job.id, job])
    ).values()
  );

  console.log("IronSolidSystems job load", {
    currentUserId: currentUser.id,
    ownedJobs: ownedJobsCount,
    crewJobs: crewJobsCount,
    renderedJobs: uniqueJobs.length
  });

  if (requestId !== jobsLoadRequestId) {
    return;
  }

  if (uniqueJobs.length === 0) {
    visibleJobs = [];
    renderWorkspaceJobs();
    setJobsLoadStatus("No jobs found yet. Create your first job or join a crew.");
    return;
  }

  const jobIds = uniqueJobs.map((job) => job.id);
  const { data: crewRows, error: crewRowsError } = await supabaseClient
    .from("job_crew")
    .select("job_id, user_id, role")
    .in("job_id", jobIds);

  if (crewRowsError) {
    if (requestId !== jobsLoadRequestId) {
      return;
    }
    jobCount.textContent = "0";
    setJobsLoadStatus(`Unable to load crew details: ${crewRowsError.message}`, "error");
    return;
  }

  const crewMembersByJobId = new Map();
  (crewRows || []).forEach((row) => {
    const rows = crewMembersByJobId.get(row.job_id) || [];
    rows.push(row);
    crewMembersByJobId.set(row.job_id, rows);
  });

  uniqueJobs.forEach((job) => {
    job.crewMembers = crewMembersByJobId.get(job.id) || [];
  });

  uniqueJobs.sort((left, right) => {
    return new Date(getJobEffectiveDateValue(right)).getTime() - new Date(getJobEffectiveDateValue(left)).getTime();
  });

  if (requestId !== jobsLoadRequestId) {
    return;
  }

  visibleJobs = uniqueJobs;
  if (!workspaceChosen && !uniqueJobs.some((job) => jobWorkspace(job) === activeWorkspace)) {
    activeWorkspace = ["unfiled", "personal", "work"].find((workspace) =>
      uniqueJobs.some((job) => jobWorkspace(job) === workspace)) || "work";
  }
  renderWorkspaceJobs();

  if (selectedJobId && !uniqueJobs.some((job) => job.id === selectedJobId)) {
    selectedJobId = null;
    jobDetailContent.innerHTML = "";
    jobDetailView.hidden = true;
    reportPreview.hidden = true;
  }
}

async function signUpUser() {
  const { fullName, email, password, confirmPassword } = getSignUpFields();

  if (!fullName || !email || !password || !confirmPassword) {
    setMessage(
      signUpMessage,
      "Full name, email, password, and confirm password are required.",
      "error"
    );
    return;
  }

  if (password !== confirmPassword) {
    setMessage(signUpMessage, "Password and Confirm Password must match.", "error");
    return;
  }

  setButtonsDisabled([signUpButton, copyAccountButton], true);
  setMessage(signUpMessage, "Creating account...");

  const { error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName
      }
    }
  });

  setButtonsDisabled([signUpButton, copyAccountButton], false);

  if (error) {
    setMessage(signUpMessage, `Sign up failed: ${error.message}`, "error");
    return;
  }

  setMessage(
    signUpMessage,
    "Sign up successful. Check your email if confirmation is enabled, then sign in.",
    "success"
  );
}

async function signInUser() {
  const { email, password } = getSignInFields();

  if (!email || !password) {
    setMessage(signInMessage, "Enter an email and password to sign in.", "error");
    return;
  }

  setButtonsDisabled([signInButton], true);
  setMessage(signInMessage, "Signing in...");

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  setButtonsDisabled([signInButton], false);

  if (error) {
    setMessage(signInMessage, `Sign in failed: ${error.message}`, "error");
    return;
  }

  currentUser = data.user || null;
  updateAuthUI(currentUser);
  setMainView("main");
  setMessage(signInMessage, "Signed in successfully.", "success");
  await loadJobs();
}

async function signOutUser() {
  setButtonsDisabled([signInButton, logOutButton], true);
  setMessage(signInMessage, "Signing out...");

  const { error } = await supabaseClient.auth.signOut();

  setButtonsDisabled([signInButton, logOutButton], false);

  if (error) {
    setMessage(signInMessage, `Sign out failed: ${error.message}`, "error");
    return;
  }

  currentUser = null;
  updateAuthUI(currentUser);
  setMessage(signInMessage, "Signed out.", "success");
}

async function copyAccountInfo() {
  const { fullName, email, password, confirmPassword } = getSignUpFields();

  if (!fullName || !email || !password || !confirmPassword) {
    setMessage(
      signUpMessage,
      "Fill out full name, email, password, and confirm password before copying.",
      "error"
    );
    return;
  }

  if (password !== confirmPassword) {
    setMessage(signUpMessage, "Password and Confirm Password must match.", "error");
    return;
  }

  const accountInfo = [
    "IronSolidSystems Account",
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Password: ${password}`
  ].join("\n");

  try {
    await navigator.clipboard.writeText(accountInfo);
    setMessage(signUpMessage, "Account info copied. Save it somewhere safe.", "success");
  } catch {
    setMessage(signUpMessage, "Unable to copy account info to the clipboard.", "error");
  }
}

async function copySupportEmail() {
  const email = supportEmail?.textContent?.trim() || "chaserose@ironproofservice.com";

  try {
    await navigator.clipboard.writeText(email);
    setMessage(supportMessage, "Support email copied to clipboard.", "success");
  } catch {
    setMessage(supportMessage, "Unable to copy support email.", "error");
  }
}

async function checkCurrentUser() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    currentUser = null;
    updateAuthUI(currentUser);
    setMessage(signInMessage, `Session check failed: ${error.message}`, "error");
    return;
  }

  currentUser = data.session?.user || null;
  updateAuthUI(currentUser);

  if (currentUser) {
    setMainView("main");
    setMessage(signInMessage, "Session restored.", "success");
    await loadJobs();
  } else {
    setMessage(signInMessage, "Sign in to access your app workspace.");
  }
}

async function handleJobSubmit(event) {
  event.preventDefault();

  if (!currentUser) {
    setMessage(formMessage, "You must be signed in to save a job.", "error");
    return;
  }

  const formData = new FormData(jobForm);
  let reportFields;
  let organization;
  try {
    reportFields = readReportFields(jobForm);
    organization = readJobOrganization(formData, visibleJobs);
  } catch (error) {
    setMessage(formMessage, error.message, "error");
    return;
  }

  setMessage(formMessage, "Saving job...");
  submitButton.disabled = true;
  submitButton.textContent = "Saving...";

  const payload = {
    ...reportFields,
    ...organization,
    user_id: currentUser.id,
    title: formData.get("title")?.toString().trim() || "",
    status: formData.get("status")?.toString().trim() || "",
    service_date: normalizeServiceDate(formData.get("service_date"), true),
    work_order: formData.get("work_order")?.toString().trim() || "",
    customer: formData.get("customer")?.toString().trim() || "",
    machine: formData.get("machine")?.toString().trim() || "",
    serial: formData.get("serial")?.toString().trim() || "",
    industry: formData.get("industry")?.toString().trim() || "",
    meter_hours: formData.get("meter_hours")?.toString().trim() || "",
    vehicle_miles: formData.get("vehicle_miles")?.toString().trim() || "",
    quick_notes: formData.get("quick_notes")?.toString().trim() || "",
    complaint: formData.get("complaint")?.toString().trim() || "",
    cause: formData.get("cause")?.toString().trim() || "",
    correction: formData.get("correction")?.toString().trim() || ""
  };

  const { error } = await supabaseClient.from("jobs").insert(payload);

  submitButton.disabled = false;
  submitButton.textContent = "Save Job";

  if (error) {
    setMessage(formMessage, `Failed to save job: ${error.message}`, "error");
    return;
  }

  activeWorkspace = organization.job_workspace || activeWorkspace;
  workspaceChosen = true;
  selectedFolderId = null;
  jobForm.reset();

  const statusField = jobForm.elements.namedItem("status");
  if (statusField instanceof HTMLSelectElement) {
    statusField.value = "Open";
  }

  const industryField = jobForm.elements.namedItem("industry");
  if (industryField instanceof HTMLSelectElement) {
    industryField.value = "";
  }

  ensureDefaultServiceDate();
  updateJobPlaceholders();
  setMessage(formMessage, "Job saved successfully.", "success");
  await loadJobs();
}

async function handleJoinCrew(event) {
  event.preventDefault();

  if (!currentUser || !joinCrewCodeInput || !joinCrewRoleSelect) {
    return;
  }

  const enteredCode = joinCrewCodeInput.value;
  const cleanedCrewCode = enteredCode.trim().replace(/\D/g, "");
  const requestedRole = joinCrewRoleSelect.value;

  console.log("IronSolidSystems crew join input", {
    enteredCode,
    cleanedCode: cleanedCrewCode
  });

  if (!/^\d{8}$/.test(cleanedCrewCode)) {
    setMessage(joinCrewMessage, "Enter a valid 8-digit crew code.", "error");
    return;
  }

  joinCrewCodeInput.value = cleanedCrewCode;

  if (requestedRole === "Job Lead") {
    setMessage(joinCrewMessage, "Job Lead access cannot be requested through crew join.", "error");
    return;
  }

  joinCrewButton.disabled = true;
  joinCrewButton.textContent = "Joining...";
  setMessage(joinCrewMessage, "Joining crew...");

  const { data: job, error: jobError } = await supabaseClient
    .from("jobs")
    .select("id, user_id, crew_code, crew_enabled")
    .eq("crew_code", cleanedCrewCode)
    .eq("crew_enabled", true)
    .maybeSingle();

  console.log("IronSolidSystems crew join query", {
    enteredCode,
    cleanedCode: cleanedCrewCode,
    queryResult: job,
    supabaseError: jobError
  });

  if (jobError) {
    joinCrewButton.disabled = false;
    joinCrewButton.textContent = "Join Crew";
    setMessage(joinCrewMessage, `Unable to join crew: ${jobError.message}`, "error");
    return;
  }

  if (!job) {
    joinCrewButton.disabled = false;
    joinCrewButton.textContent = "Join Crew";
    setMessage(joinCrewMessage, "No active crew was found for that code.", "error");
    return;
  }

  if (job.user_id === currentUser.id) {
    joinCrewButton.disabled = false;
    joinCrewButton.textContent = "Join Crew";
    setMessage(joinCrewMessage, "You already lead this job.", "error");
    return;
  }

  const { data: existingMembership, error: existingError } = await supabaseClient
    .from("job_crew")
    .select("job_id, user_id, role")
    .eq("job_id", job.id)
    .eq("user_id", currentUser.id)
    .maybeSingle();

  if (existingError) {
    joinCrewButton.disabled = false;
    joinCrewButton.textContent = "Join Crew";
    setMessage(joinCrewMessage, `Unable to join crew: ${existingError.message}`, "error");
    return;
  }

  if (existingMembership) {
    const { error: updateError } = await supabaseClient
      .from("job_crew")
      .update({ role: requestedRole })
      .eq("job_id", job.id)
      .eq("user_id", currentUser.id);

    joinCrewButton.disabled = false;
    joinCrewButton.textContent = "Join Crew";

    if (updateError) {
      setMessage(joinCrewMessage, `Unable to update crew role: ${updateError.message}`, "error");
      return;
    }

    setMessage(joinCrewMessage, "Crew role updated successfully.", "success");
    await loadJobs();
    return;
  }

  const { error: insertError } = await supabaseClient.from("job_crew").insert({
    job_id: job.id,
    user_id: currentUser.id,
    role: requestedRole
  });

  joinCrewButton.disabled = false;
  joinCrewButton.textContent = "Join Crew";

  if (insertError) {
    setMessage(joinCrewMessage, `Unable to join crew: ${insertError.message}`, "error");
    return;
  }

  joinCrewForm.reset();
  setMessage(joinCrewMessage, "Crew joined successfully.", "success");
  await loadJobs();
}

if (signUpForm) {
  signUpForm.addEventListener("submit", (event) => {
    event.preventDefault();
  });
}

if (signInForm) {
  signInForm.addEventListener("submit", (event) => {
    event.preventDefault();
  });
}

if (jobForm) {
  const singleFields = REPORT_FIELDS.map(([key]) => jobForm.elements.namedItem(key).closest("label"));
  const grid = singleFields[0].parentElement;
  setupReportEditor(jobForm, grid, singleFields);
  refreshCreateOrganization = setupJobOrganization(jobForm, grid);
  jobForm.addEventListener("submit", handleJobSubmit);
}

if (joinCrewForm) {
  joinCrewForm.addEventListener("submit", handleJoinCrew);
}

if (jobIndustrySelect instanceof HTMLSelectElement) {
  jobIndustrySelect.addEventListener("change", updateJobPlaceholders);
}

if (refreshJobsButton) {
  refreshJobsButton.addEventListener("click", loadJobs);
}

function selectWorkspace(event) {
  const tab = event.target.closest("button[data-workspace]");
  if (!tab) return;
  activeWorkspace = tab.dataset.workspace;
  workspaceChosen = true;
  selectedFolderId = null;
  selectedJobId = null;
  jobDetailView.hidden = true;
  reportPreview.hidden = true;
  renderWorkspaceJobs();
}
for (const tabList of workspaceTabs) {
  tabList.addEventListener("click", selectWorkspace);
}

clearFolderFilter.addEventListener("click", () => openJobsBrowser());

if (showAllJobsButton) {
  showAllJobsButton.addEventListener("click", () => {
    openJobsBrowser();
  });
}

if (closeJobsBrowserButton) {
  closeJobsBrowserButton.addEventListener("click", () => {
    closeJobsBrowser();
  });
}

if (closeJobDetailButton) {
  closeJobDetailButton.addEventListener("click", () => {
    jobDetailView.hidden = true;
    reportPreview.hidden = true;
    selectedJobId = null;
    jobsSummaryList.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if (closeReportPreviewButton) {
  closeReportPreviewButton.addEventListener("click", () => {
    reportPreview.hidden = true;
  });
}

closePhotoModalButton.addEventListener("click", () => photoModal.close());
previousPhotoButton.addEventListener("click", () => showPreviewPhoto(previewPhotoIndex - 1));
nextPhotoButton.addEventListener("click", () => showPreviewPhoto(previewPhotoIndex + 1));

photoModal.addEventListener("keydown", (event) => {
  const offset = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!offset) return;
  event.preventDefault();
  showPreviewPhoto(previewPhotoIndex + offset);
});

photoModal.addEventListener("click", (event) => {
  if (event.target !== photoModal) return;
  const bounds = photoModal.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right
    || event.clientY < bounds.top || event.clientY > bounds.bottom) {
    photoModal.close();
  }
});

photoModal.addEventListener("close", () => {
  previewPhotos = [];
  photoModalImage.removeAttribute("src");
});

if (signUpButton) {
  signUpButton.addEventListener("click", signUpUser);
}

if (copyAccountButton) {
  copyAccountButton.addEventListener("click", copyAccountInfo);
}

if (landingSignInButton) {
  landingSignInButton.addEventListener("click", () => {
    scrollToAuthPanel(signInPanel, signInEmailInput);
  });
}

if (landingCreateAccountButton) {
  landingCreateAccountButton.addEventListener("click", () => {
    scrollToAuthPanel(createAccountPanel, signUpFullNameInput);
  });
}

if (signInButton) {
  signInButton.addEventListener("click", signInUser);
}

if (logOutButton) {
  logOutButton.addEventListener("click", signOutUser);
}

if (openSettingsNavButton) {
  openSettingsNavButton.addEventListener("click", () => {
    setMainView("settings");
    settingsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if (openHowToNavButton) {
  openHowToNavButton.addEventListener("click", () => {
    setMainView("how-to");
    howToPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if (openSupportNavButton) {
  openSupportNavButton.addEventListener("click", () => {
    setMainView("support");
    supportPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if (openSettingsButton) {
  openSettingsButton.addEventListener("click", () => {
    setMainView("settings");
    settingsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if (closeSettingsButton) {
  closeSettingsButton.addEventListener("click", () => {
    setMainView("main");
    dashboardSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if (closeHowToButton) {
  closeHowToButton.addEventListener("click", () => {
    setMainView("main");
    dashboardSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if (closeSupportButton) {
  closeSupportButton.addEventListener("click", () => {
    setMainView("main");
    dashboardSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if (copySupportEmailButton) {
  copySupportEmailButton.addEventListener("click", copySupportEmail);
}

if (themeColorSelect) {
  themeColorSelect.addEventListener("change", updateThemeFromInputs);
}

if (textColorSelect) {
  textColorSelect.addEventListener("change", updateThemeFromInputs);
}

supabaseClient.auth.onAuthStateChange((_event, session) => {
  currentUser = session?.user || null;
  updateAuthUI(currentUser);

  if (currentUser) {
    setMainView(currentView);
    loadJobs();
  }
});

loadThemeSettings();
updateAuthUI(null);
setMainView("main");
ensureDefaultServiceDate();
updateJobPlaceholders();
registerServiceWorker();
setupInstallPrompt();
checkCurrentUser();
