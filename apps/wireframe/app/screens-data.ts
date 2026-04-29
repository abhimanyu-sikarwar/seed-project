import {
  HomeHubScreen,
  StylePickerScreen,
  HistoryReconstructedScreen,
  ExaminationReconstructedScreen,
  InvestigationsReadoutScreen,
  FormulationScreen,
  RefinedDxPlanScreen,
  WardQAScreen,
  OnboardingScreen,
  CameraCaptureScreen,
  MultiPhotoUploadScreen,
  AIProcessingScreen,
  DemographicsReviewScreen,
  DiagnosisReviewScreen,
  HospitalCourseReviewScreen,
  InvestigationsReviewScreen,
  ProceduresReviewScreen,
  MedicationsReviewScreen,
  FollowUpReviewScreen,
  RedFlagsReviewScreen,
  BulletProseToggleScreen,
  EditModeScreen,
  TemplatePickerScreen,
  PdfPreviewScreen,
  ExportShareScreen,
  RecentDraftsScreen,
  SettingsScreen,
  ErrorBlurScreen,
  ErrorExtractionScreen,
  SubscriptionScreen,
} from "@seed-project/ui/screens";
import type { ScreenEntry } from "@seed-project/ui";

export type { ScreenEntry };

export const screens: ScreenEntry[] = [
  {
    id: "00",
    name: "Today · Home",
    stage: "Hub",
    purpose:
      "Morning view before rounds. Case Review is the primary action; Ward Q&A, Discharge Summary, and Recent Drafts are secondary. Shows today's tagged bed list and the active teaching style in one glance.",
    time: "8:12",
    Component: HomeHubScreen,
  },
  {
    id: "CR·A",
    name: "Teaching Style",
    stage: "Case Review",
    purpose:
      "Choose the voice that shapes the formulation. HPB teacher is the gastroenterology default. Style changes tone, which gaps are flagged, and which differentials are foregrounded — not clinical fact.",
    time: "8:14",
    Component: StylePickerScreen,
  },
  {
    id: "CR·1",
    name: "History reconstructed",
    stage: "Case Review · 1/5",
    purpose:
      "HPI extracted from handwritten progress notes and re-rendered as a structured table plus a pain-evolution timeline. The Type A → Type B progression over 13 years is pulled forward as the single hallmark finding.",
    time: "8:16",
    Component: HistoryReconstructedScreen,
  },
  {
    id: "CR·2",
    name: "Examination",
    stage: "Case Review · 2/5",
    purpose:
      "GPE + per-abdomen + systemic review rendered compactly. A 'What wasn't examined' card surfaces gaps the teaching style considers mandatory for a young CP patient (Kayser-Fleischer, pseudocyst mass, weight quantum).",
    time: "8:18",
    Component: ExaminationReconstructedScreen,
  },
  {
    id: "CR·3",
    name: "Investigations read-out",
    stage: "Case Review · 3/5",
    purpose:
      "Blood results with per-row flags and inline interpretations — HbA1c 9.1 % → Type 3c, isolated ↑ ALP → biliary, normal amylase/lipase re-framed as consistent with burnt-out CP. A 'don't misread' card prevents the classic trap.",
    time: "8:20",
    Component: InvestigationsReadoutScreen,
  },
  {
    id: "CR·4",
    name: "Formulation + gaps",
    stage: "Case Review · 4/5",
    purpose:
      "Working diagnosis with four-line justification and a ranked differential. Gaps panel splits 'ask on rounds' from 'order today' so the registrar leaves the screen with two specific checklists.",
    time: "8:23",
    Component: FormulationScreen,
  },
  {
    id: "CR·5",
    name: "Refined dx + plan",
    stage: "Case Review · 5/5",
    purpose:
      "The one-paragraph presentation-ready formulation on top, principle-based management axes below (pain, EPI, Type 3c, biliary, nutrition, genetic). Export as rounds card, presentation notes, PDF, or WhatsApp to the SR.",
    time: "8:26",
    Component: RefinedDxPlanScreen,
  },
  {
    id: "CR·Q",
    name: "Ward questions",
    stage: "Case Review · Q&A",
    purpose:
      "Chat-style ward Q&A tied to the open case. Models the real transcript — EDPAC-that-doesn't-exist answered honestly with the closest real construct (Ewald-Hardt), and ERCP-PEP fluids with the WATERFALL protocol block.",
    time: "9:34",
    Component: WardQAScreen,
  },
  {
    id: "01",
    name: "Onboarding",
    stage: "Entry",
    purpose:
      "Phone-OTP signup with NMC registration number and speciality. Explicit DPDP consent before any photo is uploaded. Manual NMC-verify gate within 24h.",
    time: "9:41",
    Component: OnboardingScreen,
  },
  {
    id: "02",
    name: "Camera Capture",
    stage: "Capture",
    purpose:
      "In-app camera with corner-align guides for handwritten case sheets. Supports flash, gallery import, and up to 5 photos per case. Hints suggest gastroenterology context (EVL, LFT, octreotide).",
    time: "9:43",
    Component: CameraCaptureScreen,
  },
  {
    id: "03",
    name: "Multi-photo Upload",
    stage: "Capture",
    purpose:
      "Review all captured sheets before committing. Auto-flags blur / low-contrast photos for re-capture. Shows per-photo size + estimated extraction time.",
    time: "9:44",
    Component: MultiPhotoUploadScreen,
  },
  {
    id: "04",
    name: "AI Processing",
    stage: "Extraction",
    purpose:
      "Live progress for vision extraction: upload → enhance → extract → structure → draft. ETA visible. Doctor can cancel. Privacy pill reinforces images-in-memory-only.",
    time: "9:44",
    Component: AIProcessingScreen,
  },
  {
    id: "05",
    name: "Demographics",
    stage: "Review · 1/8",
    purpose:
      "First extracted section — patient identity, UHID, ward, admission/discharge dates, referring physician. Confidence dot per field; low-confidence items surface for manual confirmation.",
    time: "9:45",
    Component: DemographicsReviewScreen,
  },
  {
    id: "06",
    name: "Diagnosis",
    stage: "Review · 2/8",
    purpose:
      "Primary and secondary diagnoses with ICD-10 suggestions. Plus a Safety Check card that cross-references the diagnosis against standard-of-care and flags: missing procedures, expected but undocumented investigations, questions to ask before discharge, and safe-discharge gates. AI suggests, doctor decides.",
    time: "9:46",
    Component: DiagnosisReviewScreen,
  },
  {
    id: "07",
    name: "Hospital Course",
    stage: "Review · 3/8",
    purpose:
      "Day-wise timeline from admission to discharge. Tagged with key events (Admission, UGIE + EVL, Stable, Discharge). Toggle to prose available per section.",
    time: "9:47",
    Component: HospitalCourseReviewScreen,
  },
  {
    id: "08",
    name: "Investigations",
    stage: "Review · 4/8",
    purpose:
      "Laboratory trend (admission → discharge) and imaging + endoscopy findings. Structured for quick scanning by OPD follow-up doctor.",
    time: "9:48",
    Component: InvestigationsReviewScreen,
  },
  {
    id: "09",
    name: "Procedures",
    stage: "Review · 5/8",
    purpose:
      "Per-procedure card — name, date, operator, anaesthesia, findings. Gastroenterology-native (UGIE + EVL, diagnostic paracentesis).",
    time: "9:49",
    Component: ProceduresReviewScreen,
  },
  {
    id: "10",
    name: "Discharge Medications",
    stage: "Review · 6/8",
    purpose:
      "Tabular medication list (drug / dose / frequency / notes). Counselling and precautions block — alcohol abstinence, NSAID avoidance, diuretic titration.",
    time: "9:50",
    Component: MedicationsReviewScreen,
  },
  {
    id: "11",
    name: "Follow-up",
    stage: "Review · 7/8",
    purpose:
      "Structured follow-up schedule (2w / 6w / 3mo) with specific tests and purpose per visit. 24h emergency contact for variceal rebleed.",
    time: "9:51",
    Component: FollowUpReviewScreen,
  },
  {
    id: "12",
    name: "Red Flags + Instructions",
    stage: "Review · 8/8",
    purpose:
      "Emergency return triggers + daily patient-facing instructions. Language note confirms Hindi/English side-by-side in the patient copy.",
    time: "9:52",
    Component: RedFlagsReviewScreen,
  },
  {
    id: "13",
    name: "Bullet ↔ Prose toggle",
    stage: "State",
    purpose:
      "Per-section toggle showing prose mode. Prose is regenerated from bullets each time; edits sync both ways. Doctor picks the format for the final PDF.",
    time: "9:53",
    Component: BulletProseToggleScreen,
  },
  {
    id: "14",
    name: "Edit Mode",
    stage: "State",
    purpose:
      "Inline per-bullet editing with autosave every 3s to MMKV. Explicit unsaved-state pill; discard vs save-and-continue footer.",
    time: "9:54",
    Component: EditModeScreen,
  },
  {
    id: "15",
    name: "Template Picker",
    stage: "Settings",
    purpose:
      "Choose specialty template — Gastro (default), Generic, Hepatology/Transplant, GI ICU post-op. Applies section structure and clinical defaults.",
    time: "9:55",
    Component: TemplatePickerScreen,
  },
  {
    id: "16",
    name: "PDF Preview",
    stage: "Export",
    purpose:
      "Final rendered discharge summary with hospital letterhead, signed-off by signature block, QR for patient consent trace. Doctor can return to edit any section.",
    time: "9:56",
    Component: PdfPreviewScreen,
  },
  {
    id: "17",
    name: "Export & Share",
    stage: "Export",
    purpose:
      "PDF + DOCX generated locally; share via system sheet (WhatsApp, AirDrop, email, AirPrint). Patient consent checkbox gates WhatsApp send.",
    time: "9:57",
    Component: ExportShareScreen,
  },
  {
    id: "18",
    name: "Recent Drafts",
    stage: "Library",
    purpose:
      "List of recent cases with status (exported / draft / error). 30-day auto-archive for drafts; 7-year audit retention for exports.",
    time: "10:02",
    Component: RecentDraftsScreen,
  },
  {
    id: "19",
    name: "Settings",
    stage: "Settings",
    purpose:
      "Profile + NMC verified status, signature block preview, letterhead upload, output language (English / Hindi / both), privacy (ZDR, data export, cleared after 7 years).",
    time: "10:03",
    Component: SettingsScreen,
  },
  {
    id: "20",
    name: "Error · Poor photo",
    stage: "Error",
    purpose:
      "Specific diagnosis (blur, shadow, faded ink) with re-capture tips. Lets doctor skip or re-capture; extraction pauses without losing the 4 good photos.",
    time: "10:08",
    Component: ErrorBlurScreen,
  },
  {
    id: "21",
    name: "Error · Extraction failed",
    stage: "Error",
    purpose:
      "Timeout / model failure with diagnostic details (latency, model, image count). Retry, manual-entry fallback, or cancel. Reassurance that no partial data was saved.",
    time: "10:09",
    Component: ErrorExtractionScreen,
  },
  {
    id: "22",
    name: "Subscription",
    stage: "Trial",
    purpose:
      "Trial status + Solo (₹999/mo) and Clinic (₹3,499/mo) plans. UPI / cards / netbanking. 7-day refund guarantee.",
    time: "10:15",
    Component: SubscriptionScreen,
  },
];
