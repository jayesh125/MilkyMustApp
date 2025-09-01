```
MilkyMustApp/
│
├── app/                       # Expo Router entry point (screens, layouts)
│   ├── (auth)/                # Auth flow
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── otp.tsx
│   ├── (tabs)/                # Bottom tabs navigation
│   │   ├── _layout.tsx        # Tab layout
│   │   ├── home.tsx
│   │   ├── profile.tsx
│   │   └── orders.tsx
│   ├── _layout.tsx            # Root layout (stack navigation)
│   └── index.tsx              # Default landing screen
│
├── components/                # Reusable UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Loader.tsx
│   └── ...
│
├── hooks/                     # Custom hooks
│   ├── useAuth.ts
│   └── useFetch.ts
│
├── contexts/                  # Context providers (AuthContext, ThemeContext)
│   └── AuthContext.tsx
│
├── services/                  # API calls
│   ├── apiClient.ts           # axios or fetch wrapper
│   ├── authService.ts         # login, register, verify OTP
│   └── ...
│
├── utils/                     # Utility functions
│   ├── validators.ts
│   └── helpers.ts
│
├── constants/                 # App-wide constants
│   ├── colors.ts
│   ├── fonts.ts
│   └── endpoints.ts
│
├── assets/                    # Images, fonts, icons
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── scripts/                   # Custom project scripts
│
├── .env                       # Environment variables
├── package.json
└── tsconfig.json
```

---

