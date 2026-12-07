# **NMI Service Portal — React Bootstrap to React Aria migration mapping**

**Target architecture:** React 19 + React Aria Components + TypeScript + native
CSS + NMI-owned design system\
**Target component baseline:** React Aria Components 1.23.0\
**Accessibility standard:** WCAG 2.2 Level AA\
**Strategic objective:** Complete removal of React Bootstrap runtime, type,
styling and testing dependencies.

## **1. Executive assessment**

The expanded dependency inventory reinforces my recommendation to use React Aria
Components rather than introduce Material UI, Chakra UI or another
general-purpose component framework.

The important finding is that a significant portion of the portal's React
Bootstrap usage relates to **layout and presentation rather than complex
interactive behaviour**.

These layout dependencies do not require a replacement React library. Native
HTML, CSS Grid and Flexbox can perform those responsibilities.

- **Current import declarations:** 130 within `ClientApp/src` after W1.01.
- **Current affected files:** 117 source files (67 shared components, 49 routes,
  1 Storybook support file).
- **Unique runtime components:** 19 Bootstrap component families.
- **Unique type dependencies:** 2, including one internal implementation import.
- **Package-root imports:** 93 (71.5% of current imports).
- **Deep imports:** 37 (28.5% of current imports).

The current totals are from a TypeScript compiler API scan of the checked-out
`ClientApp/src` files after W1.01 removed two Bootstrap type imports from
`RhfNumberInput/types.ts`. The W0 snapshot was 132 imports in 118 files (94
package-root and 38 deep imports).

All 21 identified component and type dependencies have a viable replacement
strategy.

## **2. Master React Aria mapping register**

| ID      | React Bootstrap                  | Target replacement                                   | Strategy            | Risk       |
| ------- | -------------------------------- | ---------------------------------------------------- | ------------------- | ---------- |
| MAP-001 | `Accordion`                      | `DisclosureGroup`, `Disclosure`, `DisclosurePanel`   | React Aria          | Medium     |
| MAP-002 | `Alert`                          | Existing `AlertMessage` + semantic HTML              | NMI component       | Medium     |
| MAP-003 | `Badge`                          | Existing `StatusPill` or semantic `span`             | NMI component       | Low        |
| MAP-004 | `Button`                         | Existing `AriaButton`, React Aria `Button` or `Link` | React Aria          | Medium     |
| MAP-005 | `Card`                           | `article`, `section`, `div` + CSS                    | Native HTML/CSS     | Low        |
| MAP-006 | `Col`                            | CSS Grid / Flexbox                                   | Native CSS          | Low–Medium |
| MAP-007 | `Collapse`                       | `Disclosure`, `DisclosurePanel`                      | React Aria          | Medium     |
| MAP-008 | `Container`                      | Semantic container + CSS                             | Native HTML/CSS     | Low        |
| MAP-009 | `Dropdown`                       | `Menu`, `Select`, `ComboBox` or `Popover`            | React Aria          | High       |
| MAP-010 | `Form`                           | `Form`, field-specific components                    | React Aria          | High       |
| MAP-011 | `InputGroup`                     | `Group` + field-specific composition                 | React Aria          | Medium     |
| MAP-012 | `Modal`                          | `ModalOverlay`, `Modal`, `Dialog`                    | React Aria          | High       |
| MAP-013 | `Nav`                            | `Link`, `TabList`, semantic navigation               | Composition         | Medium     |
| MAP-014 | `Navbar`                         | Existing header components + semantic HTML           | Composition         | High       |
| MAP-015 | `Pagination`                     | `Button`, `Link`, navigation landmarks               | Composition         | Medium     |
| MAP-016 | `Row`                            | CSS Grid / Flexbox                                   | Native CSS          | Low–Medium |
| MAP-017 | `Spinner`                        | `ProgressBar` or status region                       | React Aria / HTML   | Medium     |
| MAP-018 | `Tab`                            | `Tabs`, `TabList`, `Tab`, `TabPanel`                 | React Aria          | High       |
| MAP-019 | `Table`                          | React Aria `Table` or native HTML table              | Behaviour-dependent | High       |
| MAP-020 | `FormControlProps`               | Field-specific TypeScript contracts                  | Type refactoring    | High       |
| MAP-021 | `BsPrefixRefForwardingComponent` | Public React types                                   | Type refactoring    | High       |

React Aria 1.23.0 was released on 2 December 2026. The library provides unstyled
components with accessible interactions while leaving visual styling under
application control.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://react-aria.adobe.com&sz=32)

React Aria+1

### **Primary migration strategy — 21 dependency families**

| Strategy                              | Dependency families |
| ------------------------------------- | ------------------: |
| React Aria interaction components     |                   9 |
| Native HTML and CSS                   |                   4 |
| NMI composition and design system     |                   5 |
| Behaviour-dependent table replacement |                   1 |
| TypeScript contract refactoring       |                   2 |

Counts represent unique dependency families, not import frequency or
implementation effort.

**Key architectural decision:** Do not attempt to find a React Aria component
for every Bootstrap component. Replace each dependency according to its actual
responsibility.

## **3. Inventory reconciliation — W0 baseline reconciled**

The supplied summary and its expanded file listing disagree. A TypeScript
compiler API scan of 675 non-declaration source files in `ClientApp/src`
confirmed the expanded listing's counts at W0, before W1.01.

| Inventory metric          | Supplied summary | Expanded listing | W0 source scan | Difference from supplied |
| ------------------------- | ---------------: | ---------------: | -------------: | -----------------------: |
| Package-root imports      |               79 |               94 |             94 |                      +15 |
| Deep imports              |               37 |               38 |             38 |                       +1 |
| Total import declarations |              116 |              132 |            132 |                      +16 |
| Unique source file paths  |              107 |              118 |            118 |                      +11 |

RECONCILED against the W0 source tree before W1.01.

The original summary undercounts the expanded W0 listing by 16 imports and 11
files. The W0 source scan confirms 94 package-root imports and 38 deep imports
across 118 files. W1.01 later removed two type-only imports from one file,
producing the current 130-import, 117-file source scope. Neither inventory
includes CSS class use or non-source repository references.

## **4. Atomic component and property mapping**

### **4.1 Layout and presentation components**

These components can be removed without introducing equivalent third-party
component dependencies.

| Bootstrap component | Property or subcomponent            | Target replacement                 |
| ------------------- | ----------------------------------- | ---------------------------------- |
| `Container`         | `fluid`                             | CSS width and maximum width        |
| `Container`         | Responsive breakpoints              | CSS media queries                  |
| `Row`               | Gutters                             | CSS `gap`                          |
| `Row`               | Alignment                           | Flexbox / Grid alignment           |
| `Col`               | `xs`, `sm`, `md`, `lg`, `xl`, `xxl` | Responsive grid definitions        |
| `Col`               | `span`                              | `grid-column`                      |
| `Col`               | `offset`                            | Grid positioning                   |
| `Col`               | `order`                             | Prefer correct DOM order           |
| `Card`              | `Card.Header`                       | Semantic header                    |
| `Card`              | `Card.Body`                         | Content container                  |
| `Card`              | `Card.Title`                        | Appropriate heading                |
| `Card`              | `Card.Text`                         | Paragraph or text element          |
| `Card`              | `Card.Footer`                       | Semantic footer, where appropriate |
| `Card`              | `Card.Link`                         | React Aria `Link` or router link   |
| `Badge`             | `variant` / `bg`                    | Design-system status tokens        |
| `Badge`             | `pill`                              | CSS border radius                  |
| `Badge`             | Status text                         | Existing `StatusPill`              |

**Recommendation:** Do not create `AriaRow`, `AriaCol`, `AriaContainer` or
`AriaCard` merely to replicate Bootstrap's API. Use native CSS and introduce
reusable components only where they establish a meaningful design-system
contract.

### **4.2 Accordion and Collapse**

| Bootstrap            | React Aria                          |
| -------------------- | ----------------------------------- |
| `Accordion`          | `DisclosureGroup`                   |
| `Accordion.Item`     | `Disclosure`                        |
| `Accordion.Header`   | `Heading` + trigger `Button`        |
| `Accordion.Body`     | `DisclosurePanel`                   |
| `eventKey`           | `id`                                |
| `activeKey`          | `expandedKeys`                      |
| `defaultActiveKey`   | `defaultExpandedKeys`               |
| `alwaysOpen`         | `allowsMultipleExpanded`            |
| `onSelect`           | `onExpandedChange`                  |
| `Collapse`           | `Disclosure` + `DisclosurePanel`    |
| `Collapse.in`        | Controlled `isExpanded`             |
| Transition animation | CSS and React Aria state attributes |

React Aria supports single and multiple expanded disclosures and controlled
expansion state.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://react-aria.adobe.com&sz=32)

React Aria+1

A Bootstrap `Collapse` that is not a user-controlled disclosure may instead
require conditional rendering and CSS transitions. Do not introduce disclosure
semantics where they do not match the interaction.

### **4.3 Dropdown**

| Bootstrap           | React Aria                                  |
| ------------------- | ------------------------------------------- |
| `Dropdown`          | `MenuTrigger`                               |
| `Dropdown.Toggle`   | `Button`                                    |
| `Dropdown.Menu`     | `Popover` + `Menu`                          |
| `Dropdown.Item`     | `MenuItem`                                  |
| `Dropdown.Header`   | `Header`                                    |
| `Dropdown.Divider`  | `Separator`                                 |
| `Dropdown.ItemText` | Semantic text or section heading            |
| `eventKey`          | `id`                                        |
| `show`              | `isOpen`                                    |
| `onToggle`          | `onOpenChange`                              |
| `onSelect`          | `onAction` / selection callback             |
| `align`             | Popover placement                           |
| `autoClose`         | Appropriate overlay and selection behaviour |

However, three distinct dropdown patterns exist in your inventory.

| Consumer                       | Recommended pattern                                                     |
| ------------------------------ | ----------------------------------------------------------------------- |
| `components/Actions/index.tsx` | Action `Menu`                                                           |
| `AuthenticatedNavbarItems.tsx` | Action menu or disclosure-based navigation                              |
| `renderFilterMenu.tsx`         | `Select`, `ComboBox` or `Popover` + `Dialog` containing filter controls |

A filter dropdown containing checkboxes, buttons and input controls should
generally not be implemented as an ARIA menu. Its semantics must match its
actual purpose.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://react-aria.adobe.com&sz=32)

React Aria+1

### **4.4 Form and InputGroup**

| Bootstrap                    | React Aria replacement                          |
| ---------------------------- | ----------------------------------------------- |
| `Form`                       | `Form` or native form                           |
| `Form.Group`                 | Field-specific component, `Group` or `fieldset` |
| `Form.Control`               | `TextField` + `Input`                           |
| `Form.Control as="textarea"` | `TextField` + `TextArea`                        |
| `Form.Control type="number"` | `NumberField`, where appropriate                |
| `Form.Control type="file"`   | `FileTrigger` or native file input              |
| `Form.Label`                 | `Label`                                         |
| `Form.Text`                  | `Text slot="description"`                       |
| `Form.Control.Feedback`      | `FieldError`                                    |
| `Form.Check`                 | `Checkbox`                                      |
| `Form.Check type="radio"`    | `RadioGroup` + `Radio`                          |
| `Form.Switch`                | `Switch`                                        |
| `Form.Select`                | `Select` + `ListBox` or native select           |
| `Form.Range`                 | `Slider`                                        |
| `InputGroup`                 | `Group` within the appropriate field            |
| `InputGroup.Text`            | Semantic prefix or suffix text                  |
| `InputGroup` button          | React Aria `Button`                             |
| `controlId`                  | Field label association                         |
| `validated`                  | Existing validation state and policy            |
| `isInvalid`                  | `isInvalid`                                     |
| `isValid`                    | Derived validation state                        |
| `required`                   | `isRequired`                                    |
| `disabled`                   | `isDisabled`                                    |
| `readOnly`                   | `isReadOnly`                                    |

React Aria provides field-specific validation, accessible labels, help text,
error associations and React Hook Form integration.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://react-aria.adobe.com&sz=32)

React Aria+2

### **4.5 Navigation and Tabs**

| Bootstrap          | React Aria / HTML                          |
| ------------------ | ------------------------------------------ |
| `Nav`              | Semantic navigation or `TabList`           |
| `Nav.Item`         | List item or `Tab`                         |
| `Nav.Link`         | `Link`, router link or `Tab`               |
| `Navbar`           | Semantic `header` and `nav`                |
| `Navbar.Brand`     | `Link` + logo                              |
| `Navbar.Toggle`    | `Button`                                   |
| `Navbar.Collapse`  | `DisclosurePanel` or controlled navigation |
| `Navbar.Offcanvas` | `Modal` + `Dialog`, if modal               |
| `Tab.Container`    | `Tabs`                                     |
| `Tab.Content`      | Composed tab panels                        |
| `Tab.Pane`         | `TabPanel`                                 |
| `Tab`              | `Tab` and corresponding `TabPanel`         |
| `activeKey`        | `selectedKey`                              |
| `defaultActiveKey` | `defaultSelectedKey`                       |
| `onSelect`         | `onSelectionChange`                        |

React Aria Tabs manages tab selection and keyboard interaction.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://react-aria.adobe.com&sz=32)

React Aria+1

Do not convert navigation between different application routes into ARIA tabs
simply because the existing Bootstrap implementation uses `Nav variant="tabs"`.
True tabs switch between related panels; route navigation requires link
semantics and appropriate SPA routing.

### **4.6 Modal**

| Bootstrap            | React Aria                                         |
| -------------------- | -------------------------------------------------- |
| `Modal`              | `ModalOverlay` + `Modal` + `Dialog`                |
| `Modal.Header`       | Semantic header                                    |
| `Modal.Title`        | `Heading slot="title"`                             |
| `Modal.Body`         | Content container                                  |
| `Modal.Footer`       | Footer or action container                         |
| `show`               | `isOpen`                                           |
| `onHide`             | `onOpenChange`                                     |
| `closeButton`        | `Button slot="close"`                              |
| `backdrop="static"`  | `isDismissable={false}`                            |
| `keyboard={false}`   | `isKeyboardDismissDisabled`                        |
| Focus containment    | Built-in modal behaviour                           |
| Focus restoration    | Built-in modal behaviour, subject to configuration |
| `centered`           | CSS                                                |
| `scrollable`         | CSS overflow                                       |
| `size`               | Design-system tokens                               |
| `fullscreen`         | Responsive CSS                                     |
| `container`          | Portal configuration; verify the exact API         |
| Transition callbacks | Explicit lifecycle and animation redesign          |

Documentation:
[React Aria Modal](https://react-aria.adobe.com/Modal?utm_source=chatgpt.com).

### **4.7 Remaining components**

| Bootstrap    | Replacement                                    | Important requirement                                              |
| ------------ | ---------------------------------------------- | ------------------------------------------------------------------ |
| `Alert`      | Existing `AlertMessage`                        | Distinguish static content, urgent alerts and status announcements |
| `Spinner`    | `ProgressBar isIndeterminate` or status region | Announce meaningful loading state                                  |
| `Button`     | `AriaButton` / React Aria `Button`             | Preserve submit behaviour, press events and pending state          |
| `Table`      | Native table or React Aria `Table`             | Select according to interaction requirements                       |
| `Pagination` | NMI pagination using `Link` / `Button`         | Preserve URL, current page, disabled states and focus              |
| `Badge`      | Existing status pill                           | Do not convey status through colour alone                          |

React Aria's interactive table supports features such as selection, sorting and
keyboard navigation. A static table displaying read-only data does not
necessarily require that complexity.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://react-aria.adobe.com&sz=32)

React Aria+1

## **5. File-level mapping — shared components**

The following mapping uses paths relative to `ClientApp/src/components/`.

The migration should begin with shared components because changes to these
components can remove Bootstrap dependencies across multiple downstream
consumers.

### **5.1 Core components and design system**

| File                                      | Bootstrap dependency | Target implementation                        | Risk   |
| ----------------------------------------- | -------------------- | -------------------------------------------- | ------ |
| `Accordion/index.tsx`                     | Accordion            | DisclosureGroup, Disclosure, DisclosurePanel | High   |
| `Actions/index.tsx`                       | Dropdown             | MenuTrigger, Menu, MenuItem, Popover         | High   |
| `Alert/index.tsx`                         | Alert                | Existing AlertMessage, semantic HTML         | High   |
| `BlockUISpinner/index.tsx`                | Spinner              | ProgressBar, status region, aria-busy        | Medium |
| `Buttons/EditButton/index.tsx`            | Button               | AriaButton or Link according to action       | Medium |
| `Pagination/index.tsx`                    | Pagination           | Link, Button, semantic navigation            | Medium |
| `Pill/QuoteStatusPill.tsx`                | Badge                | Existing StatusPill                          | Low    |
| `ErrorBoundary/ErrorDisplay.tsx`          | Container            | Semantic content container + CSS             | Low    |
| `ErrorBoundary/ErrorBoundary.stories.tsx` | Button, Alert        | AriaButton, AlertMessage                     | Medium |

### **5.2 Layout components**

| File                                              | Bootstrap dependency | Target implementation        | Risk   |
| ------------------------------------------------- | -------------------- | ---------------------------- | ------ |
| `Layout/index.tsx`                                | Container            | Semantic page layout + CSS   | High   |
| `Layout/Layout.stories.tsx`                       | Container            | Migrated layout contract     | Low    |
| `PageBanner/index.tsx`                            | Col, Container, Row  | Semantic banner + CSS Grid   | Medium |
| `PageContent/index.tsx`                           | Col, Container, Row  | Content container + CSS Grid | Medium |
| `Footer/index.tsx`                                | Button, Container    | Footer, Link / Button + CSS  | Medium |
| `SteppedNavigation/index.tsx`                     | Container            | Navigation structure + CSS   | Medium |
| `Welcome/index.tsx`                               | Container, Row, Col  | Semantic sections + CSS Grid | Low    |
| `get-started/get-started.tsx`                     | Container, Col, Row  | Semantic sections + CSS Grid | Low    |
| `tiles/StandardPathway/index.tsx`                 | Card                 | Semantic card composition    | Medium |
| `tiles/StandardPathway/DigitalIdentityFooter.tsx` | Card                 | Footer/content container     | Low    |
| `tiles/StandardPathway/StandardFooter.tsx`        | Card                 | Footer/content container     | Low    |

React Aria 1.23.0 introduces `ProgressList` and `Wizard` components for
multistep processes. These are worth investigating against the portal's stepped
navigation, but their maturity and behavioural compatibility must be verified
before replacing the existing wizard architecture.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://react-aria.adobe.com&sz=32)

React Aria+1

### **5.3 Header and navigation**

| File                                    | Bootstrap dependency           | Target implementation                | Risk     |
| --------------------------------------- | ------------------------------ | ------------------------------------ | -------- |
| `Header/index.tsx`                      | Container, Nav, Navbar         | Semantic header, nav, responsive CSS | Critical |
| `Header/NavbarBrand.tsx`                | Navbar                         | Link + branded logo                  | Low      |
| `Header/NavbarMessage.tsx`              | Container                      | Semantic container or status region  | Medium   |
| `Header/AuthenticatedNavbarItems.tsx`   | Dropdown                       | Menu or disclosure navigation        | High     |
| `Header/UnauthenticatedNavbarItems.tsx` | Nav                            | Semantic navigation + router links   | High     |
| `forms/FormBanner/index.tsx`            | Button, Container, Nav, Navbar | Header, Link, Button + CSS           | High     |

**Upstream dependencies:** Authentication state, MSAL integration, router,
permissions, responsive design tokens.

**Downstream impacts:** Every authenticated and unauthenticated route,
sign-in/sign-out, account switching, mobile navigation, keyboard navigation and
skip links.

The header should be treated as a high-impact integration work package, not a
cosmetic component migration.

### **5.4 React Hook Form input components**

This is the most technically sensitive component group.

| File                                                | Bootstrap dependency                   | Target implementation                                   | Risk     |
| --------------------------------------------------- | -------------------------------------- | ------------------------------------------------------- | -------- |
| `Inputs/RhfTextInput/index.tsx`                     | Form                                   | TextField, Label, Input, FieldError                     | High     |
| `Inputs/RhfTextAreaInput/index.tsx`                 | Form                                   | TextField, TextArea, FieldError                         | High     |
| `Inputs/RhfTextReadOnly/index.tsx`                  | Form                                   | Semantic read-only content or TextField with isReadOnly | Medium   |
| `Inputs/RhfNumberInput/index.tsx`                   | Form, InputGroup                       | NumberField or TextField + Group + Input                | Critical |
| `Inputs/RhfNumberInput/types.ts`                    | FormControlProps, internal helper type | Public component-specific React/React Aria types        | Critical |
| `Inputs/RhfSelectInput/index.tsx`                   | Form                                   | Select + ListBox, or native select                      | High     |
| `Inputs/RhfCheckbox/index.tsx`                      | Form                                   | Checkbox + associated validation                        | High     |
| `Inputs/RhfChoiceGroupLayout/index.tsx`             | Form, Row, Col                         | Fieldset, legend, RadioGroup / CheckboxGroup + CSS      | High     |
| `Inputs/renderRhfFieldLayout.tsx`                   | Form                                   | Accessible field-specific composition                   | Critical |
| `Inputs/RhfAddressLookup/index.tsx`                 | Form, Button                           | ComboBox or existing lookup pattern + Button            | Critical |
| `Inputs/RhfAddressLookup/RhfManualAddressInput.tsx` | Row, Col                               | CSS Grid                                                | Medium   |
| `Inputs/RhfAttachment/index.tsx`                    | Col, Form, Row                         | FileTrigger or native file input + CSS                  | Critical |
| `Inputs/RhfAttachment/RhfAttachmentItem.tsx`        | Button                                 | AriaButton / Link                                       | High     |
| `Inputs/RhfAuthorisedAgent/index.tsx`               | Row                                    | CSS Grid                                                | Medium   |

React Aria's `NumberField` provides locale-aware number formatting and numeric
validation, while `FileTrigger` provides accessible file-selection
mechanics.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://react-aria.adobe.com&sz=32)

React Aria+1

These capabilities must not be assumed to preserve the portal's existing data
contracts automatically.

### **5.5 Common forms and wizard infrastructure**

| File                                            | Bootstrap dependency        | Target implementation                       | Risk     |
| ----------------------------------------------- | --------------------------- | ------------------------------------------- | -------- |
| `forms/ErrorSummary/index.tsx`                  | Alert                       | Accessible error summary + focus management | Critical |
| `forms/CommonForms/RhfContactDetails/index.tsx` | Col, Form, Row              | Existing RHF field components + CSS Grid    | High     |
| `forms/WizardForm/RhfWizardRoutedStep.tsx`      | Button, Col, Container, Row | AriaButton + native layout                  | Critical |
| `forms/WizardForm/WizardForm.stories.tsx`       | Container, Row, Col         | Migrated layout primitives                  | Medium   |

Do not replace the existing React Hook Form state-management architecture with
React Aria validation unless there is an independently approved requirement to
do so.

### **5.6 Modal components**

| File                                                       | Bootstrap dependency           | Target implementation                            | Risk     |
| ---------------------------------------------------------- | ------------------------------ | ------------------------------------------------ | -------- |
| `RouteLeavingGuard/index.tsx`                              | Modal, Button                  | Governed modal + AriaButton                      | Critical |
| `modals/ConfirmationModal/index.tsx`                       | Modal, Button                  | Modal, Dialog, Button                            | Critical |
| `modals/ContentModal/index.tsx`                            | Modal                          | Governed Modal / Dialog                          | High     |
| `modals/RFQDeleteModal/index.tsx`                          | Button, Modal                  | Destructive confirmation dialog                  | Critical |
| `modals/TermsAndCondition/index.tsx`                       | Alert, Button, Modal           | AlertMessage, Dialog, Button                     | Critical |
| `modals/BranchSelectorModal/index.tsx`                     | Button, Modal, Row, Col, Table | Modal, Button, native or interactive table + CSS | Critical |
| `modals/BranchSelectorModal/BranchSelectorButtons.tsx`     | Button                         | AriaButton                                       | High     |
| `modals/BranchSelectorModal/branchSelectorHelpers.tsx`     | Row, Col                       | Native layout                                    | Medium   |
| `modals/BranchSelectorModal/SavingBranchSelectorError.tsx` | Alert, Row, Col                | AlertMessage + CSS                               | High     |

The existing modal inventory suggests a strong opportunity to consolidate common
modal presentation, accessibility behaviour and dismissal policies.

However, individual confirmation, deletion, terms-and-conditions and
route-blocking behaviours must remain under their existing business owners.

### **5.7 Search and filter components**

| File                                           | Bootstrap dependency                        | Target implementation                                 | Risk     |
| ---------------------------------------------- | ------------------------------------------- | ----------------------------------------------------- | -------- |
| `SearchFilter/index.tsx`                       | Container, Row, Col                         | CSS Grid                                              | Medium   |
| `SearchFilter/TypeApproval/paSearchFilter.tsx` | Container, Row, Col                         | CSS Grid                                              | Medium   |
| `SearchFilter/renderFilterMenu.tsx`            | Row, Col, Button, Form, Dropdown, Container | Popover, Dialog, CheckboxGroup / Select, Button + CSS | Critical |
| `SearchFilter/searchBox.tsx`                   | Button, Form, InputGroup                    | SearchField, Input, Group, Button                     | High     |

React Aria's `SearchField` includes search-specific interaction and validation
semantics.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://react-aria.adobe.com&sz=32)

React Aria+1

Preserve the existing search debounce, query parameters, clear action,
pagination resets, filter application rules and API request behaviour.

### **5.8 Request-list components**

| File                                    | Bootstrap dependency                    | Target implementation                                      | Risk     |
| --------------------------------------- | --------------------------------------- | ---------------------------------------------------------- | -------- |
| `RequestList/DateColumn.tsx`            | Col                                     | CSS layout + semantic time element where appropriate       | Low      |
| `RequestList/RequestDetailsContent.tsx` | Col, Row                                | CSS Grid / description list                                | Medium   |
| `RequestList/noRequests.tsx`            | Col, Row                                | Accessible empty-state content                             | Low      |
| `RequestList/instrumentItem.tsx`        | Row, Col, Tab, Card, Button, Table, Nav | Tabs, Button, native card/table or interactive Table + CSS | Critical |
| `RequestList/requestItem.tsx`           | Row, Col, Tab, Card, Button, Nav        | Tabs, Button, semantic card + CSS                          | Critical |
| `RequestList/paRequestItem.tsx`         | Row, Col, Card, Button                  | Semantic card + Button + CSS                               | High     |

The `instrumentItem.tsx` and `requestItem.tsx` files are particularly important
because they combine multiple interaction patterns and presentation
responsibilities.

They should be atomically reviewed for opportunities to separate:

- Request summary presentation.
- Request detail panels.
- Available business actions.
- Tab selection state.
- Table rendering.
- Permission-controlled interaction.

This decomposition should occur only where it reduces complexity without
introducing redundant abstractions.

### **5.9 Utility components**

| File                                    | Bootstrap dependency   | Target implementation                        | Risk   |
| --------------------------------------- | ---------------------- | -------------------------------------------- | ------ |
| `Utilities/ViewPdfButton.tsx`           | Button                 | Link or AriaButton, depending on behaviour   | High   |
| `Utilities/ModalAwareLoadingRegion.tsx` | Row, Col               | CSS layout + aria-busy and modal-aware state | High   |
| `Utilities/contactDetails.tsx`          | Col, Row               | Semantic description list + CSS              | Medium |
| `Utilities/deliveryInstructions.tsx`    | Col, Row               | Semantic content + CSS                       | Medium |
| `Utilities/mailingLabel.tsx`            | Button, Card, Col, Row | Semantic content + Button + CSS              | Medium |

For `ViewPdfButton`, distinguish an action that generates or downloads a
document from navigation to an existing PDF URL. Preserve download behaviour,
security checks and accessible link names.

## **6. File-level mapping — application routes**

Paths below are relative to `ClientApp/src/routes/`.

Route migration should generally occur after the shared component dependencies
have been remediated.

### **6.1 Account and contact**

| File                                    | Bootstrap dependency | Target replacement                       |
| --------------------------------------- | -------------------- | ---------------------------------------- |
| `account/OrganisationDetailsFields.tsx` | Row                  | CSS Grid + existing RHF fields           |
| `contact/contactDetails.tsx`            | Row                  | CSS Grid + existing RHF fields           |
| `common/ContactInfoAlert.tsx`           | Alert                | AlertMessage                             |
| `common/NoDeliveryInfoPanel.tsx`        | Alert                | AlertMessage or static information panel |
| `common/NMIContactDetails.tsx`          | Row, Col             | Semantic description list + CSS          |
| `common/RequestDetailRow.tsx`           | Row, Col             | CSS Grid / description list              |

**Priority:** High, given the shared organisation and contact information
dependencies across multiple transactional workflows.

### **6.2 Accept quotation**

| File                                               | Bootstrap dependency | Target replacement      |
| -------------------------------------------------- | -------------------- | ----------------------- |
| `acceptQuote/AcceptQuoteStepInfo.tsx`              | Alert                | AlertMessage            |
| `acceptQuote/paymentDetailsFormFields.tsx`         | Col, Form, Row       | RHF fields, Group + CSS |
| `acceptQuote/deliveryAndReturn.tsx`                | Alert, Col, Row      | AlertMessage + CSS      |
| `acceptQuote/deliveryAndReturnFormFields.tsx`      | Row                  | CSS Grid                |
| `acceptQuote/quotationSummary.tsx`                 | Row, Col             | Semantic summary layout |
| `acceptQuote/reportRecipientFormFields.tsx`        | Row                  | CSS Grid                |
| `acceptQuote/summaryAndAccept.tsx`                 | Row, Col             | Semantic summary layout |
| `acceptQuote/summary/DeliveryAndReturnSummary.tsx` | Row                  | CSS / description list  |
| `acceptQuote/summary/PaymentDetailsSummary.tsx`    | Row                  | CSS / description list  |
| `acceptQuote/summary/ReportRecipientSummary.tsx`   | Row                  | CSS / description list  |

**Mandatory parity:** Payment details, delivery options, report recipient
details, acceptance state, validation, submission payloads and read-only summary
accuracy.

### **6.3 Request for quotation**

| File                                                 | Bootstrap dependency | Target replacement      |
| ---------------------------------------------------- | -------------------- | ----------------------- |
| `requestForQuote/organisationAndContact.tsx`         | Button, Row          | AriaButton + CSS Grid   |
| `requestForQuote/requestForQuoteSummary.tsx`         | Row                  | Semantic summary layout |
| `requestForQuote/instrumentAndRequest.tsx`           | Row                  | CSS Grid                |
| `requestForQuote/summary/RfqInstrumentSummary.tsx`   | Row                  | Semantic summary layout |
| `requestForQuote/summary/RfqOrganisationSummary.tsx` | Row                  | Semantic summary layout |

**Mandatory parity:** RFQ draft persistence, organisation identity, step
completion, validation, editing, submission and route-leaving protection.

### **6.4 Quotation and measurement reports**

| File                                  | Bootstrap dependency        | Target replacement                              |
| ------------------------------------- | --------------------------- | ----------------------------------------------- |
| `quotation/index.tsx`                 | Col, Row, Container, Button | CSS layout + AriaButton                         |
| `quotation/quoteDetails.tsx`          | Alert, Col, Row             | AlertMessage + CSS                              |
| `measurementReport/index.tsx`         | Col, Row, Container         | CSS layout                                      |
| `measurementReport/indexList.tsx`     | Row, Container              | CSS layout                                      |
| `measurementReport/reportDetails.tsx` | Alert, Col, Row             | AlertMessage + CSS                              |
| `measurementReport/reportList.tsx`    | Col, Row, Alert, Table      | AlertMessage, native or interactive Table + CSS |

**Mandatory parity:** Report visibility, permissions, table structure, document
access, status information and download behaviour.

### **6.5 Dashboard**

| File                                  | Bootstrap dependency | Target replacement             |
| ------------------------------------- | -------------------- | ------------------------------ |
| `dashboard/index.tsx`                 | Col, Row, Tab, Nav   | Tabs or navigation links + CSS |
| `dashboard/dashboard-ta.sections.tsx` | Col, Row, Tab, Nav   | Tabs or navigation links + CSS |
| `dashboard/dashboard.sections.tsx`    | Col, Container, Row  | CSS Grid                       |
| `dashboard/dashboardShared.tsx`       | Col, Row, Container  | CSS Grid                       |

**Risk: Critical.**

The dashboard migration must explicitly preserve loading states, target
organisation identity, permissions, tab selection, notification behaviour and
routing.

Component migration must not reintroduce state changes or storage side effects
during rendering.

### **6.6 Type approval**

| File                                 | Bootstrap dependency                  | Target replacement                             |
| ------------------------------------ | ------------------------------------- | ---------------------------------------------- |
| `ta/applicationAndInstrument.tsx`    | Alert, Card, Col, Container, Row      | AlertMessage, semantic sections + CSS          |
| `ta/organisationAndContact.tsx`      | Row                                   | CSS Grid                                       |
| `ta/instrumentInfoPanel.tsx`         | Alert                                 | AlertMessage                                   |
| `ta/rhfSupportingDocuments.tsx`      | Alert, Col, Row                       | AlertMessage + CSS                             |
| `ta/summaryAndSubmit.tsx`            | Row                                   | Semantic summary layout                        |
| `ta/preApplication.tsx`              | Alert, Button, Col, Container, Row    | AlertMessage, Button + CSS                     |
| `ta/created/index.tsx`               | Alert, Button                         | AlertMessage, AriaButton                       |
| `ta/manage/appDetails.tsx`           | Button, Col, Container, Nav, Row, Tab | Tabs, Button + CSS                             |
| `ta/manage/appDocuments.tsx`         | Button, Col, Row                      | Button / Link + CSS                            |
| `ta/manage/appMessages.tsx`          | Card, Row, Col, Form                  | Semantic message panel, Form / TextField + CSS |
| `ta/manage/appTimeline.tsx`          | Button, Col, Collapse, Row            | Disclosure, Button + CSS                       |
| `ta/summary/ApplicationSummary.tsx`  | Container, Row                        | Semantic summary layout                        |
| `ta/summary/OrganisationSummary.tsx` | Row                                   | Semantic summary layout                        |

**Mandatory parity:** Application identity, permissions, draft status,
instrument information, supporting documents, messages, timeline expansion and
submission.

### **6.7 Public information and support routes**

| File                                 | Bootstrap dependency                     | Target replacement                                   |
| ------------------------------------ | ---------------------------------------- | ---------------------------------------------------- |
| `help-guide/index.tsx`               | Col, Container, Row                      | Semantic content layout                              |
| `help-guide/faqs.tsx`                | Col, Container, Row                      | Semantic content layout                              |
| `help-guide/how-to-setup-access.tsx` | Col, Container, Row                      | Semantic content layout                              |
| `services-we-offer/index.tsx`        | Col, Row, Container, Card, Alert, Button | Semantic sections, AlertMessage, Link / Button + CSS |
| `sign-out-helper/index.tsx`          | Button, Col, Container, Row              | AriaButton / Link + CSS                              |

### **6.8 Storybook support outside the component hierarchy**

| File                                           | Bootstrap dependency | Target replacement              |
| ---------------------------------------------- | -------------------- | ------------------------------- |
| `ClientApp/src/storybook/modalsStoryDemos.tsx` | Button               | AriaButton or React Aria Button |

Storybook support code must use production component contracts wherever
practical. Otherwise, the stories may demonstrate behaviour that differs from
the actual portal.

## **7. Critical architectural refactoring: RhfNumberInput**

Of the entire inventory, I would treat `RhfNumberInput` as one of the
highest-priority technical investigations.

### **Current dependencies**

```typescript
import Form from 'react-bootstrap/Form';
import { InputGroup } from 'react-bootstrap';

import type { FormControlProps } from 'react-bootstrap';

import type { BsPrefixRefForwardingComponent } from 'react-bootstrap/esm/helpers';
```

### **Candidate replacement**

```typescript
import {
  NumberField,
  Label,
  Group,
  Input,
  Button,
  Text,
  FieldError,
} from 'react-aria-components';

import type { NumberFieldProps, InputProps } from 'react-aria-components';

import type { ComponentPropsWithRef, Ref } from 'react';
```

The final imports should be determined by the implemented component, rather than
importing everything shown above.

### **Atomic investigation requirements**

| ID      | Investigation                    | Required outcome                                          |
| ------- | -------------------------------- | --------------------------------------------------------- |
| NUM-001 | `FormControlProps` consumers     | Identify every inherited and explicitly consumed property |
| NUM-002 | `BsPrefixRefForwardingComponent` | Remove third-party internal type dependency               |
| NUM-003 | Polymorphic `as` property        | Determine whether polymorphism is actually required       |
| NUM-004 | Ref forwarding                   | Preserve RHF registration and focus behaviour             |
| NUM-005 | Numeric representation           | Preserve string, number, null and undefined contracts     |
| NUM-006 | Empty values                     | Prevent unintended conversion to zero or `NaN`            |
| NUM-007 | Decimal precision                | Preserve accepted measurement precision                   |
| NUM-008 | Negative values                  | Preserve existing business validation                     |
| NUM-009 | Minimum and maximum              | Preserve validation and avoid unintended clamping         |
| NUM-010 | Locale formatting                | Verify Australian number formatting                       |
| NUM-011 | Unit prefixes and suffixes       | Preserve accessible measurement-unit descriptions         |
| NUM-012 | Event handlers                   | Reconcile DOM events with value-based callbacks           |
| NUM-013 | API serialization                | Preserve exact backend payload contracts                  |
| NUM-014 | Reset and default state          | Preserve React Hook Form behaviour                        |
| NUM-015 | Validation timing                | Preserve blur, change and submission validation           |
| NUM-016 | Boundary tests                   | Test all valid and invalid numeric states                 |

### **Important NMI-specific consideration**

Do not automatically replace every numeric-looking text field with
`NumberField`.

Measurement values, instrument identifiers, serial numbers and other
precision-sensitive inputs may require different representations.

| Input purpose                               | Recommended component                                                                      |
| ------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Ordinary integer                            | NumberField                                                                                |
| Ordinary decimal                            | NumberField, subject to precision verification                                             |
| High-precision measurement                  | TextField with explicit numeric validation, where required                                 |
| Instrument serial number                    | TextField                                                                                  |
| ABN                                         | TextField with appropriate input mode                                                      |
| Numeric identifier containing leading zeros | TextField                                                                                  |
| Scientific notation                         | TextField with explicit parsing and validation, unless supported requirements are verified |
| Currency                                    | NumberField with appropriate formatting, subject to precision requirements                 |

A `NumberField` migration must not introduce rounding, clamping, formatting or
serialization changes that affect scientific measurement data.

## **8. React Hook Form integration standard**

The portal should retain its existing RHF component contracts wherever possible.

### **Target form architecture**

Business logic remains separate from field rendering and accessible interaction
mechanics.

An illustrative RHF integration pattern is:

```tsx
<Controller
  name='email'
  control={control}
  render={({ field, fieldState }) => (
    <TextField
      name={field.name}
      value={field.value ?? ''}
      onChange={field.onChange}
      onBlur={field.onBlur}
      isDisabled={field.disabled}
      isInvalid={fieldState.invalid}
      validationBehavior='aria'
    >
      <Label>Email address</Label>

      <Input ref={field.ref} type='email' />

      <FieldError>{fieldState.error?.message}</FieldError>
    </TextField>
  )}
/>
```

This is an illustrative text-field pattern, not a drop-in replacement for all
RHF components.

Each field must retain its existing registration, value, reset, validation and
submission contract. The example uses `validationBehavior="aria"` so that
existing React Hook Form validation can remain authoritative rather than
introducing a second browser-level submission-blocking mechanism.

## **9. Upstream and downstream impact register**

| Component family   | Upstream dependencies                        | Downstream impacts                              | Blast radius |
| ------------------ | -------------------------------------------- | ----------------------------------------------- | ------------ |
| Layout             | CSS tokens, breakpoints, global styles       | All pages and responsive layouts                | Very high    |
| Button             | Event contracts, component props, router     | Forms, modals, navigation, actions              | Very high    |
| Alert              | Validation, API errors, notifications        | Error summary, route feedback, loading failures | Very high    |
| RHF fields         | React Hook Form, schemas, types              | All transactional forms and API payloads        | Critical     |
| Modal              | Router, overlay state, focus, permissions    | Confirmation, deletion, route leaving           | Critical     |
| Accordion          | Expansion state, heading structure           | Grouped content and summaries                   | Medium       |
| Dropdown           | Permissions, state, routing, actions         | Account navigation, filters, request actions    | High         |
| Tabs               | Route state, selection state, lazy rendering | Dashboard and request-management workflows      | High         |
| Table              | API data, sorting, selection, pagination     | Requests, branch selection, measurement reports | High         |
| Header             | MSAL, authentication, router                 | All authenticated and public pages              | Critical     |
| Pagination         | API paging, query parameters, filter state   | Lists and search results                        | High         |
| Spinner            | Async state, overlays, loading guards        | User feedback and operation blocking            | High         |
| Status pill        | Status codes, business state                 | Quotation and application information           | Medium       |
| Type contracts     | React types, RHF generics                    | Shared input consumers                          | Critical     |
| Storybook          | Component contracts, mocks, test harness     | Component governance and accessibility evidence | High         |
| Vite configuration | Package imports, chunking strategy           | Production build and loading performance        | High         |

## **10. Test dependency remediation**

Removing runtime imports without remediating the testing architecture would
leave the migration incomplete.

### **Identified test consumers**

| File                                                                | Existing Bootstrap dependency | Required remediation                                               |
| ------------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------ |
| `tests/unit/components/modals/rfqDeleteModal.nullContext.test.tsx`  | Package mock                  | Test the migrated modal's real behaviour and null-context handling |
| `tests/unit/components/routeLeavingGuard.unblockedActions.test.tsx` | Modal subpath mock            | Verify actual route-blocking and modal interactions                |
| `tests/unit/routes/ta/appDetails.test.tsx`                          | Package mock and type imports | Replace Bootstrap types; test tab selection, state and lifecycle   |
| `tests/unit/helpers/typedPartialMockTypes.d.ts`                     | Bootstrap type declarations   | Remove obsolete declarations and use public component contracts    |
| `tests/unit/config/viteConfig.test.ts`                              | UI chunk assertion            | Update chunk assertions after production bundle analysis           |

### **Mandatory testing principle**

**Do not replace every Bootstrap mock with an equivalent React Aria mock.**

React Aria components implement important accessibility behaviour. Mocking those
components may bypass the very keyboard, focus, selection and overlay behaviour
the migration is intended to improve.

Prefer real component rendering with Testing Library, Storybook interaction
tests and Playwright. Mock external services and application boundaries where
appropriate.

### **Regression matrix**

| Test category     | Required verification                               |
| ----------------- | --------------------------------------------------- |
| Unit tests        | Existing business behaviour remains unchanged       |
| Type tests        | Public component contracts remain valid             |
| Storybook tests   | All interaction states and variants                 |
| Accessibility     | Keyboard, focus, labels, announcements              |
| Visual regression | Desktop, tablet and mobile layouts                  |
| Integration       | RHF state, router, authentication and API contracts |
| E2E               | All critical transactional workflows                |
| Performance       | Production bundle, route loading, rendering         |
| Security          | Dependency changes and SBOM                         |
| Governance        | Updated component manifests and documentation       |

The existing 100% coverage requirements should remain unchanged. Accessibility
verification is a separate acceptance gate.

## **11. Recommended atomic migration sequence**

I would use a dependency-driven migration rather than an alphabetical or
file-by-file replacement exercise.

### **Migration dependency sequence**

Each work package requires an independently verified exit gate. Final ordering
must follow the discovered dependency graph.

### **Work package register**

| ID    | Work package                            | Required outcome                                                    | Predecessor         |
| ----- | --------------------------------------- | ------------------------------------------------------------------- | ------------------- |
| W0.01 | Reconcile import inventory              | Authoritative file and import counts                                | —                   |
| W0.02 | Scan complete repository                | Include tests, E2E, scripts, MDX and Storybook                      | W0.01               |
| W0.03 | Build component dependency graph        | Identify all upstream/downstream consumers                          | W0.02               |
| W0.04 | Establish regression baseline           | Record tests, accessibility, build and coverage                     | W0.03               |
| W0.05 | Freeze migration contracts              | Approved behavioural scenarios                                      | W0.04               |
| W1.01 | Audit internal Bootstrap type usage     | Remove unsupported internal types from target contracts             | W0                  |
| W1.02 | Design field-specific contracts         | Approved RHF value, default, callback, ref and validation contracts | W1.01               |
| W1.03 | Establish layout and styling standards  | Approved Sass theme values and CSS conventions                      | W0                  |
| W1.04 | Introduce migration import restrictions | Prevent new Bootstrap dependencies with a ratcheting baseline       | W0                  |
| W2.01 | Container migration                     | Native content layout                                               | W1                  |
| W2.02 | Row and Col migration                   | CSS Grid and Flexbox                                                | W2.01               |
| W2.03 | Card migration                          | Semantic content components                                         | W2.02               |
| W2.04 | Button consolidation                    | Governed accessible buttons and links                               | W1                  |
| W2.05 | Badge migration                         | Governed status pill                                                | W2.03               |
| W3.01 | Alert migration                         | Accessible notification contract                                    | W2                  |
| W3.02 | Spinner migration                       | Accessible loading indicator                                        | W2                  |
| W3.03 | Accordion migration                     | Accessible disclosures                                              | W2.04               |
| W3.04 | Modal foundation migration              | Shared modal behaviour                                              | W2.04               |
| W3.05 | Modal consumer migration                | Preserve individual business flows                                  | W3.01–04            |
| W4.01 | RHF field layout migration              | Label, description and error contracts                              | W1, W2              |
| W4.02 | Text and textarea migration             | Preserve string value contracts                                     | W4.01               |
| W4.03 | Number input migration                  | Preserve numeric precision and payloads                             | W4.02               |
| W4.04 | Select, checkbox and radio migration    | Preserve selection and validation                                   | W4.01               |
| W4.05 | Address lookup migration                | Preserve lookup and manual entry                                    | W4.02, W4.04        |
| W4.06 | Attachment migration                    | Preserve upload and deletion lifecycle                              | W4.01               |
| W4.07 | Error summary migration                 | Preserve focus and validation announcements                         | W3.01, W4.01        |
| W4.08 | Wizard form migration                   | Preserve route and form state                                       | W4.01–07            |
| W4.09 | Date picker migration                   | Preserve date-only value and segment focus contracts                | W4.01               |
| W5.01 | Actions dropdown migration              | Accessible action menu                                              | W2.04               |
| W5.02 | Search field migration                  | Preserve search behaviour                                           | W4                  |
| W5.03 | Filter menu migration                   | Accessible filter controls                                          | W5.02               |
| W5.04 | Tabs migration                          | Preserve selection and routing                                      | W2                  |
| W5.05 | Table migration                         | Correct table semantics                                             | W2                  |
| W5.06 | Pagination migration                    | Preserve paging contracts                                           | W2                  |
| W5.07 | Timeline collapse migration             | Accessible expansion                                                | W3.03               |
| W5.08 | Request-list migration                  | Consolidated interaction composition                                | W5.01, W5.04–06     |
| W6.01 | Header and Navbar migration             | Accessible responsive navigation                                    | W2, W5.01           |
| W6.02 | FormBanner migration                    | Governed transactional navigation                                   | W6.01               |
| W6.03 | Account and contact migration           | Preserved contact contracts                                         | W4                  |
| W6.04 | RFQ migration                           | Complete workflow parity                                            | W6.03               |
| W6.05 | Quotation migration                     | Complete quotation parity                                           | W4–5                |
| W6.06 | Accept quotation migration              | Complete acceptance parity                                          | W6.05               |
| W6.07 | Type approval migration                 | Complete TA parity                                                  | W4–5                |
| W6.08 | Measurement report migration            | Report access and table parity                                      | W5.05               |
| W6.09 | Dashboard migration                     | State, notification and tab parity                                  | W5, relevant routes |
| W6.10 | Public route migration                  | Responsive content parity                                           | W2–3                |
| W7.01 | Storybook and test remediation closeout | Zero obsolete Bootstrap mocks or types                              | W2–6                |
| W7.02 | Remove React Bootstrap package          | Zero remaining consumers                                            | W7.01               |
| W7.03 | Remove Bootstrap styling dependencies   | Zero unapproved Bootstrap CSS reliance                              | W7.02               |
| W7.04 | Update Vite chunking strategy           | Valid production build                                              | W7.03               |
| W7.05 | Dependency and SBOM audit               | Updated security and licence evidence                               | W7.04               |
| W8.01 | Execute complete regression suite       | All mandatory quality gates pass                                    | W7                  |
| W8.02 | Independent accessibility assessment    | WCAG 2.2 AA evidence                                                | W8.01               |
| W8.03 | Governance and architecture sign-off    | Approved migration closure                                          | W8.02               |

**Total: 55 proposed atomic work packages.**

This is a provisional dependency sequence. Tests and documentation must be
updated within each individual migration task; W7.01 is the final
cross-repository closeout, not the first testing activity.

## **12. Repository discovery commands**

Before commencing migration, I would execute these searches from the repository
root.

### **All React Bootstrap references**

```powershell
rg -n --hidden `
  -g '!node_modules/**' `
  -g '!.git/**' `
  -g '!dist/**' `
  -g '!coverage/**' `
  'react-bootstrap' .
```

### **Bootstrap styles, utilities and related dependencies**

```powershell
rg -n --hidden `
  -g '!node_modules/**' `
  -g '!.git/**' `
  -g '!dist/**' `
  -g '!coverage/**' `
  'bootstrap|--bs-|data-bs-|bsPrefix' .
```

### **Bootstrap CSS class usage**

```powershell
rg -n `
  -g '*.{tsx,ts,jsx,js,css,scss,mdx}' `
  '\b(container(-fluid)?|row|col(-[a-z0-9]+)*|btn(-[a-z0-9]+)*|form-control|form-select|input-group|navbar(-[a-z0-9]+)*|modal(-[a-z0-9]+)*|card(-[a-z0-9]+)*)\b' `
  ClientApp/src
```

This class-name search is intentionally broad and will produce false positives.
A TypeScript AST analysis and CSS parser should establish the authoritative
dependency register.

### **Dependency inspection**

Run from the repository root using the package manager declared by
`package.json` and `package-lock.json`:

```sh
npm explain react-bootstrap
npm explain bootstrap
npm explain react-aria-components
npm explain @restart/ui
npm explain @popperjs/core
npm explain react-transition-group
```

### **Additional search scope**

| Area                 | Required investigation                                  |
| -------------------- | ------------------------------------------------------- |
| `.storybook/`        | Preview configuration, global CSS and decorators        |
| `*.stories.tsx`      | Component imports and fixtures                          |
| `*.mdx`              | Documentation imports and obsolete examples             |
| E2E directories      | Bootstrap-specific selectors                            |
| `scripts/`           | Dependency inventories and validators                   |
| `.claude/`           | Agent instructions and component-generation rules       |
| `AGENTS.md`          | Architecture and coding requirements                    |
| `CLAUDE.md`          | Architecture and coding requirements                    |
| Vite configuration   | Manual chunk definitions                                |
| `package.json`       | Direct dependencies                                     |
| `package-lock.json`  | Transitive dependencies                                 |
| Governance manifests | Component records, evidence and digests                 |
| CI workflows         | Build and dependency validation                         |
| CSS / SCSS           | Bootstrap variables, mixins, utility classes and resets |

### **Work Package 0 execution record — 6 December 2026**

The baseline below describes the existing `feat/formik-to-react-hooks-migration`
worktree, which already contains unrelated tracked edits and deletions. It is
not a clean-branch baseline. No application source was changed for this audit.

| Work package                          | Result                                   | Evidence                                                                                                                   |
| ------------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| W0.01 — Reconcile import inventory    | COMPLETE                                 | TypeScript AST: 132 import declarations across 118 files; 94 package-root and 38 deep imports.                             |
| W0.02 — Scan complete repository      | COMPLETE                                 | Hidden-file scan found 160 files with candidate Bootstrap references; details below.                                       |
| W0.03 — Build dependency graph        | COMPLETE — TypeScript/JavaScript graph   | 118 direct importers and 335 transitive consumer modules resolved across 1,063 modules; CSS class review remains in W1.03. |
| W0.04 — Establish regression baseline | COMPLETE — baseline recorded, gates fail | Type, unit, Storybook, coverage and build results are recorded below; manual accessibility assessment was not run.         |
| W0.05 — Freeze migration contracts    | COMPLETE — approved                      | Nine implementation tasks link the approved scenarios to current source and regression stories/tests.                      |

#### Repository scan and dependency edges

The whole-repository literal scan excluded `node_modules`, `.git`, `dist`,
`coverage` and `storybook-static`. Its 160 matching files include runtime
imports, source styles, test doubles, Storybook files, documentation, historical
notes, package metadata, reports and SBOMs; a text match is not itself a runtime
dependency. The source AST scan found 68 component files, 49 route files and one
Storybook support file with direct imports. Five test files contain package
references, one MDX file contains a reference, and no E2E file contains a
React-Bootstrap or Bootstrap reference. The broad Bootstrap class-name scan
found 127 candidate source files; it is intentionally over-inclusive and still
needs semantic classification. One script file also contains a candidate
reference.

`npm explain` confirms the current installed graph:

| Package                  | Installed version | Relationship                                                                         |
| ------------------------ | ----------------- | ------------------------------------------------------------------------------------ |
| `react-bootstrap`        | 2.10.10           | Direct dependency                                                                    |
| `bootstrap`              | 5.3.9             | Direct dependency; Sass enters through `ClientApp/src/styles/_bootstrap-import.scss` |
| `react-aria-components`  | 1.23.0            | Direct dependency                                                                    |
| `@restart/ui`            | 1.9.4             | Transitive dependency of `react-bootstrap`                                           |
| `@popperjs/core`         | 2.11.8            | Direct dependency and peer of Bootstrap / `@restart/ui`                              |
| `react-transition-group` | 4.4.5             | Transitive dependency of `react-bootstrap`                                           |

All 118 AST-discovered source importer paths appear in Sections 5–6 of this
mapping. A TypeScript/JavaScript import graph resolved 1,063 modules and 453
graph nodes: 118 direct React Bootstrap importers plus 335 transitive consumer
modules. The transitive consumers comprise 121 route modules, 93 component
modules, 97 test modules and 24 other support modules. Resolved consumer edges
span up to three import levels. The 127 broad CSS class matches remain
candidates for the styling audit in W1.03; they do not leave the source module
dependency graph open. `React-Bootstrap` action menus should be assessed against
React Aria `Menu`; single choice controls against `Select`; typed filtering
against `ComboBox`; and mixed filter controls against a `Popover` and
appropriate form controls. React Aria documents `Menu` for actions, `Select` for
choosing an option and `ComboBox` for filtering options
([Menu](https://react-aria.adobe.com/Menu),
[Select](https://react-aria.adobe.com/Select),
[ComboBox](https://react-aria.adobe.com/ComboBox)). A static read-only table
should retain native table semantics unless interaction requirements justify
React Aria's keyboard-navigable grid, selection or sorting
([Table](https://react-aria.adobe.com/Table)). W0.03's source module graph is
complete; CSS class classification continues in W1.03.

#### Baseline checks

Commands ran before this document edit. Exit codes describe the current dirty
worktree, not a clean commit.

| Check                                                                                                          | Result                                                                                                                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run type-check`                                                                                           | PASS (exit 0).                                                                                                                                                                                                                                      |
| `npm run format:docs:check`                                                                                    | PASS (exit 0).                                                                                                                                                                                                                                      |
| `npm run lint:mdx`                                                                                             | PASS (exit 0).                                                                                                                                                                                                                                      |
| `npm run test:unit`                                                                                            | FAIL (exit 1): 269 files; 3,248 passed, 7 failed. Five suites failed. Failures include missing pre-existing `docs/specs/2026-10-20-webpack-to-vite-design.md`, Storybook configuration/version drift and the installed ESLint React plugin version. |
| `npm run test:unit:coverage`                                                                                   | Could not start: Vitest reported its default coverage report directory was in use by PID 15676. The process was not a Vitest runner, so the run was repeated with a separate report directory.                                                      |
| Direct configured Vitest coverage command with `--coverage.reportsDirectory=reports/coverage/unit-w0-baseline` | FAIL (exit 1): same 7 unit failures; coverage was statements 98.31%, branches 98.69%, functions 97.78%, lines 98.32%. The configured global threshold is 100% for each metric.                                                                      |
| `npm run test:storybook`                                                                                       | FAIL (exit 1): 251 files; 953 passed, 13 failed. Failures include Type Approval error routes, Dashboard modal state, Wizard confirmation modals, Accept Quote cleanup and Terms and Conditions interactions.                                        |
| `npm run build`                                                                                                | FAIL (exit 1): requires explicit `VITE_ENVIRONMENT` for production builds.                                                                                                                                                                          |
| `npm run build:dev`                                                                                            | PASS (exit 0): client, server and redirect bundles built with the repository's development environment.                                                                                                                                             |
| Manual WCAG 2.2 AA / screen-reader assessment                                                                  | NOT RUN. Storybook interaction tests ran, but their results are not a substitute for an accessibility audit.                                                                                                                                        |

The repository requires Node `>=24.21.0`; the observed runtime is Node 24.21.0.
The manifest declares npm 11.19.1, while the current shell resolves npm 12.2.3.
The standard npm scripts used above ran, but this tool-version mismatch should
be reconciled before treating this as a merge-ready baseline.

Post-edit documentation verification: targeted Oxfmt and `npm run lint:mdx`
pass. The repository-wide `npm run format:docs:check` reports six formatting
issues in the unrelated untracked `.agents/skills/security-review/` instruction
files; this plan passes its targeted format check. `npm run lint:rules` reports
one unresolved `RULE-012` citation in the pre-existing modified
`ClientApp/src/routes/quotation/index.tsx`; that source file is outside this
work package.

#### Approved migration behavior contracts and implementation tasks

The user approved these scenarios on 6 December 2026. The implementation task
register below links each contract to current source and regression stories or
tests. These are references to the existing 54 migration packages, not
additional packages. Regression links identify coverage to preserve or extend;
they do not claim that the linked check currently passes. See the baseline
results above.

| Area                       | Scenario that must remain observable during migration                                                                                                                                                                                                                                               |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Actions and filters        | Action lists expose menu semantics and keyboard behavior. A filter with checkboxes, text inputs or mixed controls remains a form/popover interaction; do not represent it as an ARIA menu. Use `Select` only for a single option choice and `ComboBox` only when users can type to filter.          |
| React Hook Form fields     | Preserve field names and paths, controlled values, defaults, optionality, schema validation, submitted payloads, disabled/read-only behavior, help/error associations and first-invalid-field focus. React Aria presentation does not replace the portal's React Hook Form state or Yup validation. |
| Number input               | Preserve numeric precision, formatting, decimal scale, negative-value policy, empty values, blur/change behavior and API payloads for each current caller.                                                                                                                                          |
| Address lookup             | Preserve authenticated search, cancellation/stale-result handling, result selection, empty/failure states, manual-entry fallback, clearing selection, external form updates and summary formatting.                                                                                                 |
| Attachments                | Preserve accepted file types and size limits, multiple-file limits, upload progress/cancellation, deletion, category updates, per-item errors and RHF value shape.                                                                                                                                  |
| Dialogs and route guards   | Preserve each modal's dismissal policy, action outcomes, focus containment/restoration, Escape handling, route-blocking decision and confirmation wording. Policies remain specific to each business flow.                                                                                          |
| Navigation and tabs        | Preserve authenticated/unauthenticated destinations, permissions, responsive navigation, current-tab state, URL/routing behavior, keyboard operation and skip links.                                                                                                                                |
| Tables and pagination      | Preserve table header/data relationships, sort/selection only where currently supported, page URL/state, current-page announcement, disabled controls and focus after paging.                                                                                                                       |
| Loading, errors and status | Preserve loading completion/error paths, `aria-busy`, status/live-region semantics, accessible names and the timing/content of announcements.                                                                                                                                                       |

##### RAC-IMP-01 — Actions and filters (W5.01–W5.03)

- **Current source:**
  [Actions](../../ClientApp/src/components/Actions/index.tsx),
  [filter composition](../../ClientApp/src/components/SearchFilter/renderFilterMenu.tsx),
  [filter controller](../../ClientApp/src/components/SearchFilter/filterMenu.tsx),
  [type-approval filter](../../ClientApp/src/components/SearchFilter/TypeApproval/paFilterMenu.tsx),
  and [search box](../../ClientApp/src/components/SearchFilter/searchBox.tsx).
- **Regression coverage:**
  [Actions stories](../../ClientApp/src/components/Actions/Actions.stories.tsx),
  [filter stories](../../ClientApp/src/components/SearchFilter/filterMenu.stories.tsx),
  [type-approval filter stories](../../ClientApp/src/components/SearchFilter/TypeApproval/paFilterMenu.stories.tsx),
  [Actions unit tests](../../tests/unit/components/Actions.test.tsx),
  [filter behavior tests](../../tests/unit/components/searchFilter.behavior.test.tsx),
  and
  [type-approval filter tests](../../tests/unit/components/SearchFilter/TypeApproval/paFilterMenu.test.tsx).
- **Task outcome:** Preserve action-menu keyboard/action behavior and filter
  values, apply/dismiss behavior, and search state; use menu semantics only for
  actions.

##### RAC-IMP-02 — React Hook Form fields (W4.01, W4.02, W4.04, W4.07)

- **Current source:**
  [shared field accessibility](../../ClientApp/src/components/Inputs/useRhfFieldA11y.ts),
  [field layout](../../ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx),
  [text input](../../ClientApp/src/components/Inputs/RhfTextInput/index.tsx),
  [textarea](../../ClientApp/src/components/Inputs/RhfTextAreaInput/index.tsx),
  [select](../../ClientApp/src/components/Inputs/RhfSelectInput/index.tsx),
  [checkbox](../../ClientApp/src/components/Inputs/RhfCheckbox/index.tsx), and
  [error summary](../../ClientApp/src/components/forms/ErrorSummary/index.tsx).
- **Regression coverage:**
  [shared field tests](../../tests/unit/components/inputs/useRhfFieldA11y.test.tsx),
  [text input tests](../../tests/unit/components/inputs/RhfTextInput.test.tsx),
  [textarea tests](../../tests/unit/components/inputs/RhfTextAreaInput.test.tsx),
  [select tests](../../tests/unit/components/inputs/RhfSelectInput.test.tsx),
  [checkbox tests](../../tests/unit/components/inputs/RhfCheckbox.test.tsx), and
  [error summary tests](../../tests/unit/components/forms/errorSummary.test.tsx).
  Existing coverage stories:
  [text input](../../ClientApp/src/components/Inputs/RhfTextInput/RhfTextInputCoverage.stories.tsx),
  [textarea](../../ClientApp/src/components/Inputs/RhfTextAreaInput/RhfTextAreaInputCoverage.stories.tsx),
  [checkbox](../../ClientApp/src/components/Inputs/RhfCheckbox/RhfCheckboxCoverage.stories.tsx),
  [select](../../ClientApp/src/components/Inputs/RhfSelectInput/RhfSelectInputCoverage.stories.tsx),
  and
  [error summary](../../ClientApp/src/components/forms/ErrorSummary/ErrorSummary.stories.tsx).
- **Task outcome:** Keep RHF and Yup authoritative; preserve field paths,
  values, defaults, validation visibility, help/error descriptions,
  invalid-field focus and submitted payloads.

##### RAC-IMP-03 — Number input (W4.03)

- **Current source:**
  [number input](../../ClientApp/src/components/Inputs/RhfNumberInput/index.tsx),
  [number input types](../../ClientApp/src/components/Inputs/RhfNumberInput/types.ts),
  and
  [phone formatting](../../ClientApp/src/components/Inputs/RhfNumberInput/phoneFormat.ts).
- **Regression coverage:**
  [number input unit tests](../../tests/unit/components/inputs/RhfNumberInput.test.tsx)
  and
  [number input stories](../../ClientApp/src/components/Inputs/RhfNumberInput/RhfNumberInput.stories.tsx).
- **Task outcome:** Preserve formatted text, separators, decimal scale,
  negative-value rules, empty values, blur behavior and numeric API payloads for
  each caller.

##### RAC-IMP-04 — Address lookup (W4.05)

- **Current source:**
  [address lookup](../../ClientApp/src/components/Inputs/RhfAddressLookup/index.tsx),
  [manual address fields](../../ClientApp/src/components/Inputs/RhfAddressLookup/RhfManualAddressInput.tsx),
  and
  [lookup types](../../ClientApp/src/components/Inputs/RhfAddressLookup/types.ts).
- **Regression coverage:**
  [address lookup unit tests](../../tests/unit/components/inputs/RhfAddressLookup.test.tsx)
  and
  [address lookup stories](../../ClientApp/src/components/Inputs/RhfAddressLookup/AddressLookup.stories.tsx),
  including unavailable service/manual-entry, empty results, request abort,
  clear/reset, external updates and summary cases.
- **Task outcome:** Preserve authenticated lookup, stale-request cancellation,
  selection, manual entry and return to search, address clearing, external form
  updates and formatted summary output.

##### RAC-IMP-05 — Attachments (W4.06)

- **Current source:**
  [attachment field](../../ClientApp/src/components/Inputs/RhfAttachment/index.tsx),
  [attachment item](../../ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx),
  and
  [attachment contracts](../../ClientApp/src/components/Inputs/RhfAttachment/attachmentContracts.ts).
- **Regression coverage:**
  [attachment field unit tests](../../tests/unit/components/inputs/Attachment/RhfAttachment.test.tsx),
  [attachment item tests](../../tests/unit/components/inputs/Attachment/RhfAttachmentItem.test.tsx),
  and
  [attachment stories](../../ClientApp/src/components/Inputs/RhfAttachment/RhfAttachment.stories.tsx),
  including validation, upload progress, cancel, delete, category changes,
  errors and value normalization.
- **Task outcome:** Preserve file constraints, RHF value shape,
  upload/cancel/delete lifecycle, progress, category persistence, per-file
  errors and summary behavior.

##### RAC-IMP-06 — Dialogs and route guards (W3.04–W3.05)

- **Current source:**
  [route leaving guard](../../ClientApp/src/components/RouteLeavingGuard/index.tsx),
  [confirmation modal](../../ClientApp/src/components/modals/ConfirmationModal/index.tsx),
  [content modal](../../ClientApp/src/components/modals/ContentModal/index.tsx),
  [RFQ delete modal](../../ClientApp/src/components/modals/RFQDeleteModal/index.tsx),
  and
  [terms modal](../../ClientApp/src/components/modals/TermsAndCondition/index.tsx).
- **Regression coverage:**
  [route guard unit tests](../../tests/unit/components/routeLeavingGuard.test.tsx),
  [route guard action tests](../../tests/unit/components/routeLeavingGuard.unblockedActions.test.tsx),
  [content modal accessibility tests](../../tests/unit/components/modals/contentModal.accessibility.test.tsx),
  [RFQ delete modal tests](../../tests/unit/components/modals/rfqDeleteModal.nullContext.test.tsx),
  [terms modal tests](../../tests/unit/components/modals/TermsAndConditionModal.test.tsx),
  [route guard stories](../../ClientApp/src/components/RouteLeavingGuard/RouteLeavingGuard.stories.tsx),
  [content modal stories](../../ClientApp/src/components/modals/ContentModal/ContentModal.stories.tsx),
  and
  [modal key handling stories](../../ClientApp/src/components/Utilities/handleModalKeyDown.stories.tsx).
- **Task outcome:** Preserve each modal's focus/dismissal policy, Escape
  behavior, confirmation copy/action outcomes, and blocked-navigation
  proceed/cancel semantics.

##### RAC-IMP-07 — Navigation and tabs (W5.04, W6.01–W6.02)

- **Current source:** [header](../../ClientApp/src/components/Header/index.tsx),
  [authenticated navigation](../../ClientApp/src/components/Header/AuthenticatedNavbarItems.tsx),
  [public navigation](../../ClientApp/src/components/Header/UnauthenticatedNavbarItems.tsx),
  [form banner](../../ClientApp/src/components/forms/FormBanner/index.tsx),
  [skip links](../../ClientApp/src/components/Utilities/skipLinks.tsx),
  [dashboard tabs](../../ClientApp/src/routes/dashboard/index.tsx) and
  [type-approval dashboard tabs](../../ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx).
- **Regression coverage:**
  [header stories](../../ClientApp/src/components/Header/Header.stories.tsx),
  [dashboard stories](../../ClientApp/src/routes/dashboard/Dashboard.stories.tsx),
  [header/footer tests](../../tests/unit/components/headerFooterChrome.test.tsx),
  [dashboard tests](../../tests/unit/routes/dashboard.test.tsx),
  [type-approval dashboard tests](../../tests/unit/routes/dashboard/dashboard-ta.test.tsx),
  and
  [accessible navigation tests](../../tests/unit/components/Utilities/routeAccessibleNavigation.test.tsx).
  Skip-link story:
  [utility stories](../../ClientApp/src/components/Utilities/Utilities.stories.tsx).
- **Task outcome:** Preserve destinations, authentication/permission visibility,
  responsive behavior, selected-tab/route state, keyboard operation and
  skip-link behavior.

##### RAC-IMP-08 — Tables and pagination (W5.05–W5.06)

- **Current source:**
  [pagination](../../ClientApp/src/components/Pagination/index.tsx),
  [branch table body](../../ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx),
  [measurement report list](../../ClientApp/src/routes/measurementReport/reportList.tsx),
  and
  [request-list instrument tabs/table](../../ClientApp/src/components/RequestList/instrumentItem.tsx).
- **Regression coverage:**
  [pagination unit tests](../../tests/unit/components/Pagination.test.tsx),
  [branch selector tests](../../tests/unit/components/modals/BranchSelectorModal.test.tsx),
  [request-list accessibility tests](../../tests/unit/components/requestList.accessibility.test.tsx),
  [pagination stories](../../ClientApp/src/components/Pagination/Pagination.stories.tsx),
  [report-list stories](../../ClientApp/src/routes/measurementReport/reportList.stories.tsx),
  and
  [instrument item stories](../../ClientApp/src/components/RequestList/InstrumentItem.stories.tsx).
- **Task outcome:** Keep read-only data as a semantic HTML table; preserve
  sorting/selection only where present, page state and announcements,
  boundary-disabled controls, and focus after paging.

##### RAC-IMP-09 — Loading, errors and status (W3.01–W3.02, W4.07)

- **Current source:**
  [blocking spinner](../../ClientApp/src/components/BlockUISpinner/index.tsx),
  [alerts](../../ClientApp/src/components/Alert/index.tsx),
  [modal-aware loading region](../../ClientApp/src/components/Utilities/ModalAwareLoadingRegion.tsx),
  [error summary](../../ClientApp/src/components/forms/ErrorSummary/index.tsx),
  and
  [route announcements](../../ClientApp/src/components/Utilities/routeAccessibleNavigation.tsx).
- **Regression coverage:**
  [alert unit tests](../../tests/unit/components/Alert.test.tsx),
  [route announcement tests](../../tests/unit/components/Utilities/routeAccessibleNavigation.test.tsx),
  [error summary tests](../../tests/unit/components/forms/errorSummary.test.tsx),
  [spinner stories](../../ClientApp/src/components/BlockUISpinner/BlockUISpinner.stories.tsx),
  [alert stories](../../ClientApp/src/components/Alert/Alert.stories.tsx),
  [error summary stories](../../ClientApp/src/components/forms/ErrorSummary/ErrorSummary.stories.tsx),
  and
  [service loading stories](../../ClientApp/src/routes/services-we-offer/ServicesWeOffer.stories.tsx).
- **Task outcome:** Preserve loading and recovery paths, `aria-busy`,
  live-region role/politeness, accessible names and settled announcement
  content/timing.

### **Work Package 1 execution record — 6 December 2026**

| Work package | Result                                 | Evidence                                                                                                                                                                       |
| ------------ | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| W1.01        | COMPLETE                               | Removed the `react-bootstrap/esm/helpers` type import and `FormControlProps` from the number-format type contract; source type-check passes.                                   |
| W1.02        | APPROVED — amended per owner review    | Per-field value/default/change/ref matrix, React Aria ref and ID ownership, validation behavior, controlled defaults, hook coverage and focus regressions are specified below. |
| W1.03        | APPROVED — amended per owner review    | Sass `$nmi-*` values are the theme token layer; class enforcement, focus-visible styling and forced-colors checks are specified below.                                         |
| W1.04        | IMPLEMENTED — repository gates blocked | Scanner, shared baseline, one-way main guard, fixtures and CI wiring are in place; scoped checks pass and existing repository-wide gates fail.                                 |

W1.01 changes only the public type boundary. `RhfNumberInput` and the quotation
payment form still pass React Bootstrap `Form.Control` at runtime; the
`customInput` type accepts an input-compatible React `ElementType` with only the
props currently forwarded by the number-format controls. Their runtime
replacement remains in the migration packages mapped elsewhere in this plan.

#### W1.02 approved contract — field-specific RHF behavior

- Keep React Hook Form and Yup authoritative for values, defaults, validation,
  dirty/touched state, submission and API payloads. React Aria owns interaction
  and accessibility semantics when a field is migrated.
- Keep exported `Rhf*Props` interfaces field-specific. Do not inherit all props
  from React Bootstrap or React Aria component types; add a prop only when an
  identified caller or approved behavior contract requires it.
- The form's `defaultValues` must provide a defined value for every migrated
  controlled field. Do not allow a React Aria controlled value to change from
  `undefined` to a value. Use the field-specific empty value below, or an
  explicit domain value where the component has no universal empty sentinel.
- React Aria owns description and error-message IDs for migrated fields: render
  help with `Text slot="description"` and errors with `FieldError`. Do not also
  pass `helpId`, `validationMessageId` or `describedBy` from `useRhfFieldA11y`
  to those controls. Keep the hook's IDs for legacy and unmigrated consumers
  until they migrate. Preserve the application's control ID where it is used as
  an ErrorSummary hash target.
- Set `validationBehavior="aria"` on migrated React Aria controls. Drive
  `isInvalid` from the RHF error exposed by the hook, preserving its existing
  touched-or-submitted visibility and suppression rules. Browser-native
  validation must not block form submission or replace RHF messages.
- `field.ref` must reach the focusable input, not a React Aria field wrapper or
  root. Use `inputRef` on React Aria controls that expose it (including
  Checkbox/Radio inputs); for text controls, attach to the child `Input` or
  `TextArea`. For composite controls, use the actual trigger/input ref or the
  first focusable date segment, according to the component API. Preserve the
  ErrorSummary sequence: form submission focuses `#form-error-summary`, then
  following a field error hash link focuses the corresponding field control;
  retain this regression in the
  [ErrorSummary tests](../../tests/unit/components/forms/errorSummary.test.tsx)
  and each migrated field's focus-on-error coverage.
- The shared hook is used by 10 production wrappers: `RhfSelectInput`,
  `RhfAutoSuggestContainer`, `RhfCheckboxGroup`, `RhfCheckbox`, `RhfTextInput`,
  `RhfTextAreaInput`, `RhfNumberInput`, `RhfDatePicker`, `RhfRadioButtonGroup`
  and `RhfTextReadOnly`. A source search also finds references in tests and
  supporting files; that is not 15 independent production wrappers.
  `RhfAttachment` and `RhfRadioButton` use `useController` directly, while
  `RhfAddressLookup` uses `useFormContext` and `useWatch`. W4.09 owns the date
  picker migration and parity work.

| Component / package                                    | RHF stored value                                                                          | Empty/default value                                                                                                                                        | RHF change contract / public callback                                                                                      | RHF focus ref target in React Aria migration                                                                                                              |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RhfTextInput` — W4.02                                 | `string`                                                                                  | `''`                                                                                                                                                       | Public `onChange(value: string)`; RHF receives the same string.                                                            | Native input rendered by child `Input`, not the `TextField` root.                                                                                         |
| `RhfTextAreaInput` — W4.02                             | `string`                                                                                  | `''`; preserve supplementary-character filtering and trim-on-blur behavior.                                                                                | Native change is normalized to a string for RHF; no public change callback.                                                | Native textarea rendered by child `TextArea`, not the field root.                                                                                         |
| `RhfTextReadOnly` — W4.02                              | `string \| number` accepted; displayed value normalized to string.                        | `''` when no string/number value is supplied.                                                                                                              | Read-only; no change callback. Preserve optional `value` display override.                                                 | Actual focusable input if retained as an input; otherwise preserve its documented focus/hash behavior on the chosen semantic element.                     |
| `RhfNumberInput` — W4.03                               | Formatted `string` (phone and measurement payloads remain strings).                       | `''`                                                                                                                                                       | Formatting input event is normalized to `event.target.value: string` for RHF; no public change callback.                   | Native input ref supplied by the format control; do not attach RHF ref to `NumberField` root.                                                             |
| `RhfSelectInput<T>` — W4.04                            | `T extends string \| number`                                                              | `''` for the blank option; numeric options remain numeric in RHF.                                                                                          | Public `onChange(value: T \| '')`; convert React Aria keys back to the option's typed `T`.                                 | Focusable Select trigger/control, not the React Aria Select root.                                                                                         |
| `RhfCheckbox` — W4.04                                  | `boolean`                                                                                 | `false`                                                                                                                                                    | Public `onChange(checked: boolean)`; checked state is true only for RHF `true`.                                            | Checkbox's native input via `inputRef`.                                                                                                                   |
| `RhfCheckboxGroup<T>` — W4.04                          | `T[]`                                                                                     | `[]`                                                                                                                                                       | Public `onChange(selected: T[])`; add/remove selected option values without coercing their types.                          | First checkbox input via `inputRef` for RHF focus-on-error.                                                                                               |
| `RhfRadioButtonGroup<T>` / `RhfRadioButton<T>` — W4.04 | Option value `T`                                                                          | No universal sentinel; require a defined caller-provided default matching the field's domain.                                                              | Group callback `onChange(value: T)`; standalone radio callback also receives `T`.                                          | First enabled/available radio input via `inputRef`, not the group root.                                                                                   |
| `RhfAddressLookup` — W4.05                             | `AddressDetailsDto` object                                                                | Defined empty address DTO matching the current lookup initializer (blank address fields, `isManuallyEntered: false`, `searchText: ''`); never `undefined`. | RHF `onChange` receives the complete DTO on selection, manual entry and clear; preserve nested `searchText` and API shape. | Focusable lookup input for search errors; preserve existing focus behavior for address subfields.                                                         |
| `RhfAttachment` — W4.06                                | `AttachmentDto[]`                                                                         | `[]`                                                                                                                                                       | Upload and delete operations pass the complete updated `AttachmentDto[]` to RHF; no separate public callback.              | Upload control's actual file input only if it is the error focus target. Its internal file-input ref currently clears the chooser and is not `field.ref`. |
| `RhfDatePicker` — W4.09                                | Stored date-only datetime `string \| null`; API accepts string/date/null/undefined today. | `null` when unset or cleared; migrated RHF defaults must not be `undefined`.                                                                               | Calendar change maps `CalendarDate \| null` to stored string `\| null`; preserve incomplete draft handling.                | First editable date segment. Do not pass `field.ref` to the React Aria DatePicker root.                                                                   |

- Treat `RhfNumberInput` as formatted text while it stores phone and measurement
  values as strings. Do not replace it with numeric `NumberField` state until
  each caller's precision, empty-value and payload contract is verified. React
  Aria `NumberField` uses numeric values and its default commit behavior can
  snap to range/step constraints on blur, so it is not a drop-in replacement for
  the current formatted-string contract.

#### W1.03 approved contract — styling and layout

- Existing Sass `$nmi-*` values in `ClientApp/src/styles/_variables.scss` are
  the NMI theme token layer for this migration. The source contains no active
  `--nmi-*` CSS custom-property tokens; do not imply that such a CSS token set
  exists or invent a parallel set in this work package.
- Style React Aria state through component-scoped selectors and its documented
  state attributes. Every new interactive component must define a visible
  `:focus-visible` treatment using the existing theme values and must be checked
  in a forced-colors browser mode. Preserve visible invalid states as well.
- Use semantic HTML, CSS Grid and Flexbox for layout. New components must not
  add Bootstrap utility classes or depend on Bootstrap layout components.
- New authored SCSS follows the repository `@use`/`@forward` and `math.div()`
  requirements. Keep the existing Bootstrap stylesheet import isolated in
  `_bootstrap-import.scss` during the transition.
- The 127 broad Bootstrap-class matches recorded in W0 are candidates, not
  confirmed Bootstrap utility dependencies. Classify each before migration. Use
  an AST-based ratcheting scan for Bootstrap utility tokens in JSX `className`
  literals and static template segments. Record the existing confirmed legacy
  uses as exact file-and-token allowlist entries; a new token fails the scan,
  and each migrated token removes its entry. Review dynamic class construction
  explicitly; migrated/new components may not add dynamic Bootstrap utility
  tokens.

The owner approved W1.02 and W1.03 with the amendments above. Existing
uncommitted field-type and Storybook edits were preserved.

The W1.03 class ratchet is implemented by the shared W1.04 scanner and baseline.
The 127 broad CSS candidates recorded in W0.02 still require source-level
classification in their migration tasks. After the W1.01 change,
`npm run type-check` passed, the targeted Oxfmt check passed, and
`npm run lint:mdx` passed. `npm run lint` reached the repository-wide
`format:check` and stopped with ten formatting issues in existing security
review instruction files outside this work package. The `ClientApp/src` scan
found no remaining `FormControlProps` or `BsPrefixRefForwardingComponent` type
references.

## **13. Preventing Bootstrap reintroduction**

Use ratcheting source scans during migration and a global ESLint prohibition
after the legacy baseline reaches zero. Do not add per-file ESLint overrides for
the existing consumers: they would turn the baseline into lint policy and make
the migration backlog harder to audit.

### **ESLint flat configuration example**

```javascript
{
  files: ['ClientApp/src/**/*.{ts,tsx,js,jsx}'],

  rules: {
    'no-restricted-imports': [
      'error',
      {
        paths: [
          {
            name: 'react-bootstrap',
            message:
              'Use governed NMI components, React Aria, or native HTML/CSS.',
          },
          {
            name: 'bootstrap',
            message:
              'Use existing NMI Sass theme values and native CSS.',
          },
        ],

        patterns: [
          {
            group: [
              'react-bootstrap/**',
              'bootstrap/**',
            ],
            message:
              'Bootstrap subpath and internal imports are prohibited.',
          },
        ],
      },
    ],
  },
}
```

This global ESLint rule is the end-state after all baseline entries are removed;
enabling it against the current 117 direct importers would fail immediately. For
the W1.04 implements a source scanner with one versioned JSON baseline
containing `imports` and `classes` sections. Each import entry records its
normalized repository-relative file, exact specifier, syntax form, sorted unique
imported names, and occurrence count. Thus adding a binding to an
already-referenced specifier is a new baseline reference. Class entries record
file, exact token and occurrence count. Entries are sorted and contain no line
numbers. The scanner fails for an unbaselined reference, changed bindings or
count, and any stale entry whose source reference was removed.

The import scanner uses the TypeScript compiler API for static and type-only
imports, re-exports, dynamic `import()`, `require`, `vi.mock`/`jest.mock`,
import-type queries and import-equals declarations. MDX ESM and JavaScript or
TypeScript code fences are parsed with the same API. Sass uses a strict lexical
token scan for `@use`, `@forward` and `@import`, including comments and quoted
specifiers. Fixtures cover every supported syntax form. The existing W0
`analysis/extract_topology.py` is not reused: it relies on regex and misses
multiline declarations.

The scan covers `ClientApp/src`, tests (including E2E), scripts, Storybook, MDX,
analysis tooling and repository-root JavaScript/TypeScript configuration. It
blocks only exact package roots `bootstrap` and `react-bootstrap` and their
slash subpaths, both in source references and dependency declarations. Names
such as `bootstrap-icons` and `react-bootstrap-extra` are not matched by prefix;
a future dependency using either exact blocked package name is rejected. Sass
permits only `bootstrap/scss/bootstrap` as an `@import` in
`ClientApp/src/styles/_bootstrap-import.scss`; every other Bootstrap Sass
reference fails with the replacement guidance.

The bootstrap baseline is explicitly established from this worktree because
`main` has no ratchet file yet. Its initial contents represent the approved
W0.02 migration inventory. After that file lands on `main`, every run compares
the proposed baseline to the main-branch baseline and rejects added entries,
bindings or counts; removals are allowed. CI fetches full history so
`origin/main` is available. The check is independent of W1.03 theme decisions
and does not use per-file ESLint exceptions. `npm run lint:bootstrap-ratchet`
runs directly and is included in both `lint` and `test:ci`; the scanner test
suite is part of the unit lane. The global ESLint import prohibition remains the
end state after legacy references reach zero.

The generated baseline contains 139 repository-wide import records and 1,287
class-token records. The current `ClientApp/src` AST scan finds 130 import
declarations in 117 files (93 package-root and 37 deep imports). This reconciles
with W0's 132 declarations in 118 files: W1.01 removed two type-only imports,
`FormControlProps` and `BsPrefixRefForwardingComponent`, from the same
`RhfNumberInput/types.ts` importer, which then no longer contributes a source
importer. W0's 94 package-root and 38 deep imports remain the correct historical
snapshot; the generated baseline records the post-W1.01 current tree.

The W1.04 scoped implementation checks pass. Repository-wide `npm run lint`
stops at existing `RULE-012` and `RULE-019` citation failures in
`analysis/BUSINESS_RULES.md`. `npm run test:ci` reaches the unit lane but fails
on existing environment, dependency-version and Storybook configuration test
failures, followed by the configured coverage threshold. Storybook and quality
CI partitions therefore did not run in that command. The approved W1.04
implementation is complete, while W1's repository-wide validation remains
blocked by these failures; do not record the work package as fully complete
until the required gates pass.

| Validation command                             | Result                                                                                        |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Scoped ESLint, Oxfmt and `git diff --check`    | PASS                                                                                          |
| `npm run type-check`                           | PASS                                                                                          |
| Targeted ratchet and package-script unit tests | PASS — 16 tests                                                                               |
| `npm run test:script-contract`                 | PASS — 3 tests                                                                                |
| `npm run lint:bootstrap-ratchet`               | PASS — 139 import and 1,287 class entries                                                     |
| `npm run lint`                                 | FAIL — pre-existing RULE-012/RULE-019 citations in `analysis/BUSINESS_RULES.md`               |
| `npm run test:ci`                              | FAIL — existing unit/config failures and coverage below 100%; later CI partitions did not run |

### **Recommended permanent coding policy**

## UI Component Architecture — React Aria and Native Web Standards

### Mandatory architectural requirements

- React Aria Components is the preferred foundation for accessible interactive
  components.
- Reuse existing governed NMI components before introducing new component
  implementations.
- Use semantic HTML for structural and presentational content.
- Use native CSS Grid and Flexbox for responsive layouts.
- Do not introduce new React Bootstrap or Bootstrap dependencies.
- Do not import third-party internal implementation types.
- Use public React and React Aria TypeScript contracts.
- Preserve existing React Hook Form state, validation and submission contracts.
- Preserve numeric precision, nullability and API serialization.
- Use React 19 ref-as-prop where React 19 is the supported runtime baseline.
- Do not introduce redundant forwarding wrappers or unnecessary polymorphic
  abstractions.
- Do not recreate Bootstrap's layout and styling framework using custom React
  components.

### Migration requirements

- Identify all upstream and downstream dependencies before changing a component.
- Establish behavioural parity through approved regression scenarios.
- Preserve event semantics, focus management, accessible names, keyboard
  interaction and form behaviour.
- Preserve business rules, authorization checks, routing and API contracts.
- Update component documentation, Storybook stories, tests and governance
  manifests within the same migration work package.
- Remove obsolete imports, mocks, styles, types and dead code.
- Maintain existing quality and coverage thresholds.
- Do not introduce suppressions to bypass linting, type-checking, testing or
  accessibility failures.
- Verify all applicable WCAG 2.2 Level A and AA criteria through automated and
  manual testing.

### Definition of done

A component migration is complete only when its implementation, upstream
dependencies, downstream consumers, tests, accessibility evidence and
documentation have been reconciled. Removing an import alone does not constitute
a completed migration.

## **14. WCAG 2.2 AA component traceability**

| Component family          | Particularly relevant WCAG criteria                                                    |
| ------------------------- | -------------------------------------------------------------------------------------- |
| Layout                    | 1.3.1 Info and Relationships; 1.3.2 Meaningful Sequence; 1.4.10 Reflow                 |
| Button                    | 2.1.1 Keyboard; 2.4.7 Focus Visible; 2.5.8 Target Size; 4.1.2 Name, Role, Value        |
| Alert                     | 1.4.1 Use of Color; 3.3.1 Error Identification; 4.1.3 Status Messages                  |
| Form                      | 1.3.5 Identify Input Purpose; 3.3.1 Error Identification; 3.3.2 Labels or Instructions |
| NumberField               | 3.3.2 Labels or Instructions; 3.3.3 Error Suggestion                                   |
| Modal                     | 2.1.2 No Keyboard Trap; 2.4.3 Focus Order; 2.4.11 Focus Not Obscured                   |
| Accordion                 | 2.1.1 Keyboard; 4.1.2 Name, Role, Value                                                |
| Dropdown                  | 2.1.1 Keyboard; 2.4.3 Focus Order; 4.1.2 Name, Role, Value                             |
| Tabs                      | 2.1.1 Keyboard; 2.4.3 Focus Order; 4.1.2 Name, Role, Value                             |
| Table                     | 1.3.1 Info and Relationships; 1.3.2 Meaningful Sequence                                |
| Pagination                | 2.4.4 Link Purpose; 2.4.7 Focus Visible; 2.5.8 Target Size                             |
| Header                    | 2.4.1 Bypass Blocks; 3.2.3 Consistent Navigation                                       |
| Spinner                   | 2.2.2 Pause, Stop, Hide, where applicable; 4.1.3 Status Messages                       |
| Status pill               | 1.4.1 Use of Color; 1.4.3 Contrast                                                     |
| Wizard                    | 3.3.4 Error Prevention, where applicable; 3.3.7 Redundant Entry                        |
| Authentication navigation | 3.3.8 Accessible Authentication (Minimum)                                              |

Official standard:
[W3C Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/?utm_source=chatgpt.com).

This is a preliminary traceability matrix. Every component and complete workflow
must be assessed against all applicable criteria, not just those listed.

## **15. Migration acceptance tracker**

**Migration acceptance progress:** 37.8% (14 / 37)

### Acceptance checkpoints

#### W0 — Discovery and baseline (5/5)

- [x] Import inventory reconciled against current source
- [x] Complete repository scanned, including tests, E2E, scripts, MDX and
      Storybook
- [x] Upstream/downstream source module graph established
- [x] Baseline test, coverage, build and accessibility status recorded
- [x] Behavioral scenarios approved and linked to implementation tasks

#### W1 — Architecture and types (4/4)

- [x] Internal Bootstrap types removed from target contracts
- [x] Field-specific contracts approved with the amendments in W1.02
- [x] Sass theme values and CSS standards approved with the amendments in W1.03
- [x] New Bootstrap imports and utility classes prevented by the shared scanner

#### W2 — Layout and primitives (4/4)

- [x] Shared layout targets in §5.2 use native containers and CSS Grid
- [x] Shared pathway card and quote status badge use semantic NMI components
- [x] React Bootstrap Button controls in `ClientApp/src` use governed NMI
      buttons
- [x] Responsive layout checked at mobile and desktop widths for the migrated
      shared stories

W2 execution covered the shared layout and primitive targets in §5.2 and the
direct Button consumers inventoried by W2.04. Route-, form-, modal- and
request-list-specific Container, Row, Col and Card references remain assigned to
their W3–W6 migration tasks; this W2 acceptance does not mark those later work
packages complete.

| Work item         | Implemented scope                                                                                                                                            | Regression and verification evidence                                                                                                                                                                       | Result                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| W2.01 Container   | `Layout`, `PageBanner`, `PageContent`, `Footer`, `SteppedNavigation`, `Welcome`, `get-started`, and `ErrorDisplay`                                           | Layout unit/story checks; PageBanner, PageContent, Welcome and GetStarted stories                                                                                                                          | Complete for mapped shared targets |
| W2.02 Row and Col | Page banner, page content, welcome and GetStarted grids                                                                                                      | 17 affected Storybook stories passed with no violations; Playwright geometry checked at 390×844 and 1440×900                                                                                               | Complete for mapped shared targets |
| W2.03 Card        | `StandardPathway` link composition and its standard and Digital Identity footers                                                                             | `standardPathway.test.tsx`; three StandardPathway stories                                                                                                                                                  | Complete for mapped shared target  |
| W2.04 Button      | React Bootstrap Button controls replaced with governed NMI buttons and links across `ClientApp/src`; submit and navigation actions retain explicit semantics | Focused button unit suites passed (248 tests plus 70 tests in the additional default-import slice); Storybook suites passed (119 and 25 component tests). The Exit portal test now asserts link semantics. | Complete                           |
| W2.05 Badge       | `QuoteStatusPill` now composes the existing `StatusPill`                                                                                                     | Quote/StatusPill unit suites; Pill stories                                                                                                                                                                 | Complete                           |

Post-W2 source scan: 109 Bootstrap import records remain in 100 `ClientApp/src`
files. No React Bootstrap Button or Badge bindings remain there. Remaining
bindings include 22 Container, 49 Row, 48 Col and 7 Card imports in consumers
assigned to W3–W6. The full ratchet baseline now contains 117 repository-wide
import records and 1,258 Bootstrap class-token records.

| Validation command               | Result                                                                                                                                                                                                                                                                                     |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm run type-check`             | PASS                                                                                                                                                                                                                                                                                       |
| `npm run lint:bootstrap-ratchet` | PASS — 117 import and 1,258 class entries                                                                                                                                                                                                                                                  |
| W2 shared Storybook stories      | PASS — 17 stories, zero automated accessibility violations                                                                                                                                                                                                                                 |
| `npm run lint`                   | FAIL — existing RULE-019 citation at `analysis/BUSINESS_RULES.md` points to `instrumentItem.tsx:193` without anchor support                                                                                                                                                                |
| `npm run test:ci`                | FAIL — 6 unit suites / 10 tests fail on pre-existing environment, dependency/version, Storybook documentation, missing Vite specification, and accept-quote characterization issues; coverage is 98.35%–98.68% versus configured 100%. CI stopped before Storybook and quality partitions. |

W2 implementation is complete for the mapped shared targets. Repository-wide
lint and CI remain blocked by the recorded failures above; no gates or coverage
thresholds were changed.

#### W3 — Shared interactions (4/4)

- [x] Alert and Spinner migrated
- [x] Accordion migrated
- [x] Modal foundation migrated
- [x] All modal consumers verified

W3 source changes pass scoped ESLint, `npm run type-check`, 85 focused unit
tests, and 42 Storybook component and accessibility checks with zero violations.
`npm run lint:bootstrap-ratchet` remains FAIL: the branch baseline has stale
React Bootstrap import/class entries for migrated components and does not yet
recognize the modal foundation classes. The governed ratchet baseline was not
changed; reconcile it through the repository's baseline process before treating
this work package as READY.

#### W4 — RHF fields (4/4)

- [x] Text, textarea and read-only fields migrated
- [x] Number inputs and numeric precision verified
- [x] Select, checkbox, radio and address lookup migrated
- [x] Attachments, error summaries and wizard verified

The DatePicker migration is tracked separately as W4.09 because its stored
date-only string/null mapping and segment focus target require a distinct
regression contract; it is included in the 55 atomic package count.

#### W5 — Complex components (1/4)

- [x] Dropdown and search migrated
- [x] Tabs and tables migrated
- [x] Pagination and Collapse migrated
- [x] Request-list compositions verified

W5.02 replaces the dashboard keyword control with React Aria `SearchField`;
W5.06 replaces Bootstrap pagination with semantic page controls; W5.07 replaces
the timeline's Bootstrap Collapse with React Aria Disclosure. Pagination and
search behavior are covered by passing Storybook tests. The Actions menu,
dashboard filter controls, dashboard tabs, and branch selector table now use
React Aria or native semantic HTML. Dashboard, type-approval dashboard, filter,
request-list, and branch-selector stories pass. Unit tests cover tab selection
and analytics, selected-panel loading, filter application and dismissal, and
request deletion through the real Actions menu. Dashboard tabs are exercised
with React Aria's Tabs tester; assertions target the mounted selected panel.

#### W6 — Application routes (4/4)

- [x] Header and navigation verified
- [x] Account, RFQ and quotation verified
- [x] Type approval and measurement reports verified
- [x] Dashboard and public routes verified

W6.08–W6.10 migration removed React Bootstrap imports from measurement-report,
dashboard, help-guide and Services We Offer routes. Services We Offer now uses
native layout elements and a project-owned selection-card style. Validation:
measurement-report stories (9), dashboard unit tests (77) and stories (17), the
static-page unit suite (7, covering help and sign-out) and help-guide stories
(4), Services We Offer unit tests (26) and stories (16), scoped ESLint, and
`npm run type-check` passed. Storybook reported no accessibility violations in
these route groups. W6.03–W6.07 route migrations and their regression checks are
now complete. The combined impacted unit run passed 668 tests across 52 files.
The selected route Storybook run passed 88 stories and the Header run passed 4;
Storybook reported two RFQ heading-order warnings and no component-test
failures. The focused Type Approval story run (71 stories) also passed with one
DetailsTab list-content accessibility warning. These findings remain visible for
W8 accessibility assessment; they did not fail the migration regression runs.

W6.05–W6.06 route imports are also migrated. Quotation and acceptance pages
replace React Bootstrap layout and form components with native elements; the
payment form retains RHF bindings, blur trimming, descriptions, and validation
messages. The full impacted unit run now passes (668 tests across 52 files),
including Accept Quote validation and summary characterization tests. The
selected Storybook run passed 88 route stories and 4 Header stories with no
component-test failures. Two RFQ heading-order warnings remain and are recorded
above; W8 independent accessibility assessment remains open.

#### W7 — Dependency retirement (0/4)

- [ ] Bootstrap mocks and type declarations removed
- [ ] React Bootstrap runtime imports reduced to zero
- [ ] Bootstrap CSS dependencies reduced to zero
- [ ] Vite, package dependencies and SBOM reconciled

#### W8 — Final acceptance (0/4)

- [ ] All existing coverage thresholds achieved
- [ ] All lint, type and regression gates pass
- [ ] Independent WCAG 2.2 AA assessment completed
- [ ] Governance manifests and ADR approved

**Overall decision:** Incomplete

&#x20;Copy checklist

Reset

## **16. Target dependency architecture for 2027**

### **Final package disposition**

| Technology                     | Decision                            |
| ------------------------------ | ----------------------------------- |
| `react`                        | RETAIN                              |
| `react-dom`                    | RETAIN                              |
| `react-aria-components`        | EXPAND                              |
| `react-hook-form`              | RETAIN                              |
| Existing validation library    | RETAIN                              |
| `react-bootstrap`              | REMOVE                              |
| `bootstrap`                    | REMOVE after styling audit          |
| `@restart/ui`                  | REMOVE if no remaining consumers    |
| `@popperjs/core`               | REVIEW                              |
| `react-transition-group`       | REVIEW                              |
| Material UI                    | DO NOT INTRODUCE for this migration |
| Chakra UI                      | DO NOT INTRODUCE for this migration |
| Base UI                        | RETAIN AS STRATEGIC ALTERNATIVE     |
| Existing NMI component library | CONSOLIDATE                         |
| CSS Grid / Flexbox             | EXPAND                              |
| Storybook                      | RETAIN AND EXPAND                   |
| Vitest                         | RETAIN                              |
| Playwright                     | RETAIN                              |

## **17. Final assessment and decision**

| Measure                           | Result | Context                                                              |
| --------------------------------- | -----: | -------------------------------------------------------------------- |
| Dependency families proposed      |     21 | 19 runtime + 2 type dependencies; implementation fit not verified    |
| Direct source import file scope   |    117 | 130 current imports; W0 recorded 118 files and 132 imports pre-W1.01 |
| Atomic work packages              |     55 | Across nine migration phases                                         |
| Additional UI frameworks required |      0 | Based on identified requirements                                     |

| Assessment                          | Decision                                                                                        |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| React Aria suitability              | PREFERRED                                                                                       |
| Replacement strategy coverage       | PROPOSED at dependency-family level                                                             |
| File-level mapping                  | COMPLETE; all 118 W0 AST importer paths appear in Sections 5–6                                  |
| Repository inventory reconciliation | RECONCILED; post-W1.01 reduction is explained                                                   |
| W0 execution                        | COMPLETE; W0.05 approved and implementation tasks mapped                                        |
| Regression baseline                 | RECORDED; unit, Storybook and coverage gates fail                                               |
| Behavioural parity                  | NOT VERIFIED                                                                                    |
| WCAG 2.2 AA compliance              | NOT VERIFIED; manual assessment not run                                                         |
| Migration implementation            | IN PROGRESS; W1.01–W1.04 and W2 mapped shared targets executed; repository gates remain blocked |
| Production readiness                | NOT APPROVED                                                                                    |

### **Assessment limitations**

I scanned the current source with the TypeScript compiler API, scanned the wider
repository for Bootstrap references, inspected installed dependency edges and
ran the recorded type, unit, Storybook, coverage and build checks. The results
come from a pre-existing dirty worktree. I have not classified every broad CSS
class candidate or run a manual WCAG assessment. The user approved the behavior
contracts on 6 December 2026; the implementation tasks link them to current
source and regression coverage.

Component risk ratings, proposed replacement contracts and work package
sequencing are architectural recommendations that must be validated against the
actual implementation.

### **Strategic conclusion**

I would continue with **React Aria Components as the preferred component
framework for 2027**.

The expanded inventory does not demonstrate a need for Material UI or another
general-purpose component library. It demonstrates a need to separate layout,
accessible interaction, form state, business behaviour and presentation.

W0.01 through W0.05 are complete. The approved scenarios are frozen and linked
to current source and regression stories/tests in RAC-IMP-01 through RAC-IMP-09.

W2 implementation is complete for the mapped shared layout and primitive targets
recorded in §15. Continue with W3–W6 only against their mapped source and
regression scenarios. The existing repository gate failures and dependency
version mismatch still need an owner disposition before production readiness.

The objective is not simply to replace Bootstrap. It is to establish a
maintainable, accessible and independently governed NMI design system that can
support the portal well beyond 2027.
