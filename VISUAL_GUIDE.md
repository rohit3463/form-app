# 📱 Form App - Visual Guide

## 🎨 App Flow Diagram

```
┌─────────────────────────────────────────────┐
│          HOME SCREEN (index.tsx)            │
│  ┌───────────────────────────────────────┐  │
│  │                                       │  │
│  │         📝 Form App                   │  │
│  │    Offline Form Data Collection       │  │
│  │                                       │  │
│  ├───────────────────────────────────────┤  │
│  │                                       │  │
│  │   ┌─────────────────────────────┐    │  │
│  │   │  📝 New Form                │    │  │
│  │   │  Create a new submission    │────┼──┼──> NEW FORM SCREEN
│  │   └─────────────────────────────┘    │  │
│  │                                       │  │
│  │   ┌─────────────────────────────┐    │  │
│  │   │  📊 See All Reports         │    │  │
│  │   │  View all submissions       │────┼──┼──> REPORTS LIST
│  │   └─────────────────────────────┘    │  │
│  │                                       │  │
│  │   ┌─────────────────────────────┐    │  │
│  │   │  ☁️ Sync Data               │    │  │
│  │   │  Upload to Google Drive     │────┼──┼──> SYNC SCREEN
│  │   └─────────────────────────────┘    │  │
│  │                                       │  │
│  └───────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

## 📝 New Form Screen Flow

```
┌──────────────────────────────────────────────┐
│  Load Form Template (new-form.tsx)           │
├──────────────────────────────────────────────┤
│                                              │
│  No Template Loaded?                         │
│  ┌────────────────────────────────┐          │
│  │  📄 Select JSON File            │          │
│  └────────────────────────────────┘          │
│                 ↓                            │
│  Template Loaded!                            │
│  ┌────────────────────────────────┐          │
│  │  Customer Feedback Survey       │          │
│  │  ━━━━━━━━━━━━━━━━━━━━━━ 40%   │          │
│  │  Question 2 of 5                │          │
│  ├────────────────────────────────┤          │
│  │  Q2                             │          │
│  │  Which product did you purchase?│          │
│  │  Type: MCQ                      │          │
│  │                                 │          │
│  │  ○ Product A                    │          │
│  │  ● Product B        [Selected]  │          │
│  │  ○ Product C                    │          │
│  │  ○ Other                        │          │
│  │                                 │          │
│  │  [← Previous]    [Next →]       │          │
│  └────────────────────────────────┘          │
│                                              │
│  Last Question → [Submit] → Save to Storage  │
└──────────────────────────────────────────────┘
```

## 📊 Reports Screen

```
┌──────────────────────────────────────────────┐
│  All Reports (reports.tsx)                   │
├──────────────────────────────────────────────┤
│  ← Back                                      │
│  All Reports                                 │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ Submission #1699876543210              │ │
│  │ ✓ Synced                               │ │
│  │ Nov 7, 2025, 10:30 AM                  │ │
│  │ 5 questions answered                   │ │
│  └────────────────────────────────────────┘ │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ Submission #1699876498765              │ │
│  │ ⊗ Not Synced                           │ │
│  │ Nov 7, 2025, 09:15 AM                  │ │
│  │ 5 questions answered                   │ │
│  └────────────────────────────────────────┘ │
│                                              │
│  Tap to view details →                       │
└──────────────────────────────────────────────┘
```

## 🔍 Report Detail Screen

```
┌──────────────────────────────────────────────┐
│  Submission Details (report-detail.tsx)      │
├──────────────────────────────────────────────┤
│  ← Back                                      │
│  Submission Details                          │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ Submission ID                          │ │
│  │ #1699876543210                         │ │
│  └────────────────────────────────────────┘ │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ Submitted At                           │ │
│  │ November 7, 2025, 10:30 AM             │ │
│  └────────────────────────────────────────┘ │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ Sync Status                            │ │
│  │ ⊗ Not synced yet                       │ │
│  └────────────────────────────────────────┘ │
│                                              │
│  Answers                                     │
│  ┌────────────────────────────────────────┐ │
│  │ Question 1                             │ │
│  │ Selected Options:                      │ │
│  │ • Yes                                  │ │
│  │ Additional Information:                │ │
│  │ Great service!                         │ │
│  └────────────────────────────────────────┘ │
└──────────────────────────────────────────────┘
```

## ☁️ Sync Screen

```
┌──────────────────────────────────────────────┐
│  Sync Data (sync.tsx)                        │
├──────────────────────────────────────────────┤
│  ← Back                                      │
│  Sync Data                                   │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ Internet Connection                    │ │
│  │ ● Connected                            │ │
│  │ [🔄 Refresh]                           │ │
│  └────────────────────────────────────────┘ │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ Sync Statistics                        │ │
│  │                                        │ │
│  │     12          │         3            │ │
│  │  Total          │     Not Synced       │ │
│  │  Submissions    │                      │ │
│  └────────────────────────────────────────┘ │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ ℹ️ About Sync                          │ │
│  │ • Syncing uploads to Google Drive     │ │
│  │ • Requires internet connection        │ │
│  │ • Only unsynced items uploaded        │ │
│  │ • Configure OAuth in settings         │ │
│  └────────────────────────────────────────┘ │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │    ☁️ Sync 3 Submissions               │ │
│  └────────────────────────────────────────┘ │
└──────────────────────────────────────────────┘
```

## 🗂️ Data Storage Architecture

```
┌─────────────────────────────────────────────┐
│           USER INTERACTS WITH APP           │
└──────────────────┬──────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────┐
│         STORAGE SERVICE (storage.ts)        │
│  ┌──────────────────────────────────────┐   │
│  │  Platform Detection                  │   │
│  │  if (Platform.OS === 'web')          │   │
│  │     → Use IndexedDB (localforage)    │   │
│  │  else                                │   │
│  │     → Use AsyncStorage (native)      │   │
│  └──────────────────────────────────────┘   │
└──────────────────┬──────────────────────────┘
                   │
        ┌──────────┴──────────┐
        ▼                     ▼
┌──────────────┐      ┌──────────────┐
│   ANDROID    │      │     WEB      │
│     iOS      │      │   BROWSER    │
│              │      │              │
│ AsyncStorage │      │  IndexedDB   │
│   (Native)   │      │(localforage) │
└──────────────┘      └──────────────┘
```

## 📋 Form Template Structure

```
sample-form.json
├── title: "Customer Feedback Survey"
└── questions: [
    ├── Question 1 (yes/no)
    │   ├── questionNumber: 1
    │   ├── questionText: "Are you satisfied?"
    │   ├── questionType: "yes/no"
    │   └── options: [
    │       ├── Yes (no input)
    │       └── No (requires input)
    │   ]
    ├── Question 2 (mcq)
    │   ├── questionNumber: 2
    │   ├── questionText: "Which product?"
    │   ├── questionType: "mcq"
    │   └── options: [
    │       ├── Product A
    │       ├── Product B
    │       ├── Product C
    │       └── Other (requires input)
    │   ]
    └── Question 3 (multiselect)
        ├── questionNumber: 3
        ├── questionText: "What features?"
        ├── questionType: "multiselect"
        └── options: [
            ├── Easy to use
            ├── Good value
            ├── Fast delivery
            └── Other (requires input)
        ]
]
```

## 🔄 Sync Flow

```
┌────────────────────────────────────────────┐
│  User clicks "Sync Data"                   │
└───────────────┬────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────┐
│  Check Internet Connection (NetInfo)       │
└───────────────┬────────────────────────────┘
                │
        ┌───────┴───────┐
        ▼               ▼
    Connected       Not Connected
        │               │
        │               └──> Show "No Internet" Message
        │
        ▼
┌────────────────────────────────────────────┐
│  Load All Submissions from Storage         │
└───────────────┬────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────┐
│  Filter: submissions.filter(s => !s.synced)│
└───────────────┬────────────────────────────┘
                │
        ┌───────┴───────┐
        ▼               ▼
   Has Unsynced     All Synced
        │               │
        │               └──> Show "All Synced" Message
        │
        ▼
┌────────────────────────────────────────────┐
│  Google Drive Authentication (OAuth)       │
└───────────────┬────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────┐
│  Upload JSON to Google Drive               │
└───────────────┬────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────┐
│  Update Sync Status in Storage             │
│  submission.synced = true                  │
└───────────────┬────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────┐
│  Show Success Message                      │
└────────────────────────────────────────────┘
```

## 🎯 Question Type Examples

### Yes/No Question
```
┌────────────────────────────────┐
│ Q1: Are you satisfied?         │
│ Type: YES/NO                   │
│                                │
│ ○ Yes                          │
│ ● No                           │
│   ┌──────────────────────────┐ │
│   │ Please tell us why...    │ │
│   │ [User input here]        │ │
│   └──────────────────────────┘ │
└────────────────────────────────┘
```

### Multiple Choice (Single)
```
┌────────────────────────────────┐
│ Q2: Which product?             │
│ Type: MCQ                      │
│                                │
│ ○ Product A                    │
│ ● Product B                    │
│ ○ Product C                    │
│ ○ Other                        │
└────────────────────────────────┘
```

### Multi-Select
```
┌────────────────────────────────┐
│ Q3: What features? (Select all)│
│ Type: MULTISELECT              │
│                                │
│ ☑ Easy to use                  │
│ ☑ Good value                   │
│ ☐ Fast delivery                │
│ ☑ Other                        │
│   ┌──────────────────────────┐ │
│   │ Describe other features  │ │
│   │ [User input here]        │ │
│   └──────────────────────────┘ │
└────────────────────────────────┘
```

## 🎨 UI Components

```
Component Hierarchy:
├── SafeAreaView (Container)
│   ├── Header
│   │   ├── Back Button
│   │   └── Title
│   ├── ScrollView / FlatList
│   │   └── Content
│   │       ├── Cards
│   │       ├── Buttons
│   │       ├── Text Inputs
│   │       └── Options
│   └── Navigation Buttons
```

## 📱 Platform Support

```
┌──────────────────────────────────────┐
│         SINGLE CODEBASE              │
│         (React Native + Expo)        │
└────────────┬─────────────────────────┘
             │
     ┌───────┼───────┐
     │       │       │
     ▼       ▼       ▼
┌─────────┐ ┌─────┐ ┌─────┐
│ Android │ │ iOS │ │ Web │
│  APK/   │ │ IPA │ │HTML/│
│  AAB    │ │     │ │ JS  │
└─────────┘ └─────┘ └─────┘
```

## 🚀 Development Workflow

```
1. Write Code
   ↓
2. npm start
   ↓
3. Choose Platform (w/a/i)
   ↓
4. Test Features
   ↓
5. Make Changes
   ↓
6. Hot Reload (automatic)
   ↓
7. Repeat 4-6
   ↓
8. Build for Production
```

## 📊 Data Models

```typescript
FormTemplate {
  title: string
  questions: Question[]
}

Question {
  questionNumber: number
  questionText: string
  questionType: 'yes/no' | 'mcq' | 'multiselect'
  options: Option[]
}

Option {
  text: string
  requiresInput?: boolean
  inputPlaceholder?: string
}

FormSubmission {
  id: string
  submittedAt: string (ISO 8601)
  answers: Answer[]
  synced: boolean
}

Answer {
  questionNumber: number
  selectedOptions: string[]
  additionalInputs?: { [key: string]: string }
}
```

---

**This visual guide shows how all the pieces fit together!** 🎨
