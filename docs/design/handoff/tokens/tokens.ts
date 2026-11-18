// Luqmah design tokens. Works in React Native and on the web.
// Source of truth: tokens.json

export const tokens = {
  "color": {
    "persimmon": "#F25C2A",
    "ember": "#C93F12",
    "ink": "#2A1810",
    "oat": "#FFF3E6",
    "butter": "#FFD27A",
    "white": "#FFFFFF",
    "textMuted": "#6B5448",
    "textBody": "#4E3A2E",
    "line": "#F0E2D4",
    "fieldBorder": "#E3CBB5",
    "peach": "#FFE2D2",
    "photoPlaceholder": "#FFE7CF",
    "cameraBg": "#1C110B",
    "inkRaised": "#3A2A21",
    "adminBg": "#FFF9F2",
    "onDarkMuted": "#CDB8A5",
    "overlay": "rgba(42, 24, 16, 0.55)"
  },
  "verdict": {
    "HALAL": {
      "label": "Halal",
      "solid": "#2E9A63",
      "tint": "#E3F4EA",
      "text": "#14563A",
      "icon": "check",
      "iconColor": "#FFFFFF"
    },
    "DOUBTFUL": {
      "label": "Doubtful",
      "solid": "#F2B33D",
      "tint": "#FFF1CC",
      "text": "#6B4A00",
      "icon": "question",
      "iconColor": "#6B4A00"
    },
    "HARAM": {
      "label": "Haram",
      "solid": "#8C1239",
      "tint": "#FBE3EA",
      "text": "#7A1535",
      "icon": "x",
      "iconColor": "#FFFFFF"
    },
    "UNKNOWN": {
      "label": "Checking",
      "solid": "#8A7768",
      "tint": "#F3EAE1",
      "text": "#4E3A2E",
      "icon": "clock",
      "iconColor": "#FFFFFF"
    }
  },
  "font": {
    "display": "'Baloo Bhaijaan 2', system-ui, sans-serif",
    "body": "'Figtree', system-ui, sans-serif",
    "displayWeights": [
      700,
      800
    ],
    "bodyWeights": [
      400,
      500,
      600,
      700
    ]
  },
  "type": {
    "heroWeb": {
      "family": "display",
      "size": "clamp(2.75rem, 6vw, 4.5rem)",
      "weight": 800,
      "lineHeight": 1.02
    },
    "h1Web": {
      "family": "display",
      "size": "clamp(2.5rem, 5.5vw, 4rem)",
      "weight": 800,
      "lineHeight": 1.05
    },
    "h2Web": {
      "family": "display",
      "size": "clamp(2rem, 4vw, 2.75rem)",
      "weight": 800,
      "lineHeight": 1.1
    },
    "screenTitle": {
      "family": "display",
      "size": 32,
      "weight": 800,
      "lineHeight": 1.1
    },
    "sheetTitle": {
      "family": "display",
      "size": 26,
      "weight": 800,
      "lineHeight": 1.15
    },
    "verdictTitle": {
      "family": "display",
      "size": 24,
      "weight": 800,
      "lineHeight": 1.1
    },
    "cardTitle": {
      "family": "display",
      "size": 22,
      "weight": 800,
      "lineHeight": 1.2
    },
    "button": {
      "family": "display",
      "size": 19,
      "weight": 800
    },
    "navTitle": {
      "family": "display",
      "size": 18,
      "weight": 700
    },
    "bodyLarge": {
      "family": "body",
      "size": 16,
      "weight": 400,
      "lineHeight": 1.5
    },
    "body": {
      "family": "body",
      "size": 15,
      "weight": 400,
      "lineHeight": 1.45
    },
    "small": {
      "family": "body",
      "size": 14,
      "weight": 400,
      "lineHeight": 1.45
    },
    "caption": {
      "family": "body",
      "size": 13,
      "weight": 400,
      "lineHeight": 1.4
    },
    "sectionLabel": {
      "family": "body",
      "size": 12,
      "weight": 700,
      "letterSpacing": "0.12em",
      "textTransform": "uppercase"
    }
  },
  "radius": {
    "chip": 10,
    "input": 14,
    "note": 16,
    "card": 20,
    "cardLarge": 24,
    "sheet": 28,
    "pill": 999,
    "appIcon": "22.37%"
  },
  "size": {
    "button": 56,
    "buttonSmall": 44,
    "input": 52,
    "touchTarget": 44,
    "tabBarIcon": 22
  },
  "space": [
    4,
    8,
    12,
    16,
    20,
    24,
    28,
    32,
    40,
    48,
    64,
    88,
    96
  ],
  "web": {
    "containerMax": 1200,
    "pagePadding": 24
  }
} as const;

export type VerdictStatus = keyof typeof tokens.verdict;
