# Design Guidelines: Text Phrase Manager Application

## Design Approach
**Selected Approach:** Design System-Based (Minimal Productivity Focus)
**Inspiration:** Linear, Notion, Asana - Clean utility applications prioritizing efficiency
**Rationale:** This is a utility-focused tool where clarity, quick input, and efficient copying are paramount. The design should minimize cognitive load and maximize usability.

## Layout System

**Container Structure:**
- Single-page application with centered content
- Maximum width: `max-w-3xl` for optimal readability
- Responsive padding: `px-4 md:px-6 lg:px-8`
- Vertical spacing: `py-8 md:py-12`

**Spacing Primitives:**
Use Tailwind units: **2, 3, 4, 6, 8** for consistent rhythm
- Micro spacing (between related elements): `gap-2`, `space-y-2`
- Component spacing (cards, sections): `gap-4`, `p-4`, `space-y-4`
- Section spacing: `space-y-6`, `space-y-8`

## Typography

**Font Family:**
- Primary: 'Inter' via Google Fonts (excellent Korean character support)
- Fallback: system-ui, -apple-system

**Type Scale:**
- Page Title: `text-2xl md:text-3xl font-bold`
- Section Headers: `text-lg font-semibold`
- Input Labels: `text-sm font-medium`
- Body Text: `text-base`
- Helper Text/Counters: `text-sm`
- Character Counter: `text-xs font-mono` (for precise counting)

## Component Library

### Header Section
- App title centered at top
- Subtitle/description: `text-base opacity-70`
- Spacing below header: `mb-8`

### Configuration Panel
**Phrase Count Input:**
- Label: "문구 개수" with clear hierarchy
- Number input with stepper controls
- Range: 1-50 phrases
- Prominent placement at top of main content
- Helper text: "최대 50개까지 설정 가능"
- Spacing: `space-y-3`

### Phrase Input Section
**Dynamic Phrase Cards:**
- Each phrase as individual card: `border rounded-lg p-4`
- Grid layout: `grid grid-cols-1 gap-4`
- Card contains:
  - Index number badge (top-left): `text-xs font-semibold`
  - Textarea input: `w-full resize-none` with 2-3 rows
  - Character counter (bottom-right): Shows "X/20" format
  - Visual indicator when approaching/at limit

**Character Counter Behavior:**
- Default state: subtle appearance
- Warning state (18-19 chars): increased prominence
- Limit reached (20 chars): most prominent, prevent further input

### Action Buttons
**Primary Actions:**
- "전체 복사" (Copy All) button: Large, prominent
- Position: Fixed or sticky at bottom of viewport for easy access
- Full-width on mobile: `w-full md:w-auto`
- Icon + Text combination for clarity
- Success feedback upon copying

**Secondary Actions:**
- "초기화" (Reset) button: Less prominent, outline style
- Confirmation dialog before reset
- Position: Adjacent to primary action or in header

### Empty State
When no phrases configured:
- Centered illustration or icon
- Clear call-to-action: "문구 개수를 설정하여 시작하세요"
- Helpful hint about app usage

### Feedback Elements
**Toast Notifications:**
- Position: Top-center or bottom-center
- Success message: "모든 문구가 복사되었습니다"
- Auto-dismiss after 3 seconds
- Minimal, non-intrusive design

## Interaction Patterns

**Input Flow:**
1. User sets phrase count
2. Input fields appear with smooth transition
3. Each field independently editable
4. Real-time character counting
5. Copy all at any time

**Copy Functionality:**
- Copies all phrases separated by line breaks
- Visual feedback (button state change + toast)
- Keyboard shortcut hint: Ctrl/Cmd + Shift + C

**Responsive Behavior:**
- Mobile (< 768px): Single column, full-width inputs, sticky copy button
- Tablet/Desktop: Maintain centered layout, comfortable input sizing

## Accessibility

- All inputs have associated labels (visible or sr-only)
- Character counter announced to screen readers
- Keyboard navigation: Tab through inputs sequentially
- Focus indicators: Clear and consistent throughout
- ARIA labels for icon buttons
- Proper heading hierarchy (h1 for title, h2 for sections)

## Visual Hierarchy Principles

1. **Primary Focus:** Phrase input fields - largest interactive area
2. **Secondary Focus:** Copy button - most prominent action
3. **Tertiary:** Configuration and helper text
4. **Background:** Counters and meta information

## Layout Sections (Top to Bottom)

1. **Header:** App title + brief description (`space-y-2`)
2. **Configuration:** Phrase count input (`mb-6`)
3. **Phrase List:** Dynamic input cards (`space-y-4`)
4. **Actions:** Copy/Reset buttons (fixed or at bottom, `gap-3`)

## Additional Components

**Keyboard Shortcuts Panel** (collapsible):
- Shows available shortcuts
- Toggled by "?" key or info icon
- Modal or slide-in panel
- Minimal design, clear key+action pairs

**Settings/Options** (if needed):
- Copy format options (line breaks, numbers, etc.)
- Accessible via gear icon in header
- Dropdown or modal interface

## Performance Considerations

- Minimize animations for utility focus
- Transition for phrase field appearance: Simple fade/slide (`transition-all duration-200`)
- No heavy animations on input
- Smooth scroll if many phrases

## Critical Design Notes

- **No hero image** - This is a focused utility tool
- All text must support Korean characters flawlessly
- Input fields sized for comfortable typing on all devices
- Copy button always accessible regardless of scroll position
- Clean, distraction-free interface prioritizing task completion
- Monospace font for character counter ensures precise alignment