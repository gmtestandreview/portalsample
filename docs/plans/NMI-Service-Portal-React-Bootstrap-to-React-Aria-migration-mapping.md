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

- **Reported import statements:** 116 within `ClientApp/src`.
- **Reported affected files:** 107 source files.
- **Unique runtime components:** 19 Bootstrap component families.
- **Unique type dependencies:** 2, including one internal implementation import.
- **Package-root imports:** 79 (68.1% of reported imports).
- **Deep imports:** 37 (31.9% of reported imports).

The import and file totals above are taken from your supplied inventory, not an
independent repository scan.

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

## **3. Inventory reconciliation — discrepancy identified**

I expanded the grouped file names and brace expressions in your supplied
inventory and counted the listed occurrences.

| Inventory metric                | Reported | Recounted from supplied list | Difference |
| ------------------------------- | -------- | ---------------------------- | ---------- |
| Package-root import occurrences | 79       | 94                           | +15        |
| Deep import occurrences         | 37       | 38                           | +1         |
| Total listed import occurrences | 116      | 132                          | +16        |
| Unique file paths               | 107      | 118                          | +11        |

UNRECONCILED

The supplied summary totals do not reconcile with the detailed file listing.
This does not necessarily mean the original repository scan was incorrect, but
the discrepancy must be resolved before using the figures as a formal migration
baseline.

For the following assessment, I have used the expanded file listing as the
mapping scope so that potentially affected files are not omitted.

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

| ID    | Work package                            | Required outcome                                        | Predecessor         |
| ----- | --------------------------------------- | ------------------------------------------------------- | ------------------- |
| W0.01 | Reconcile import inventory              | Authoritative file and import counts                    | —                   |
| W0.02 | Scan complete repository                | Include tests, E2E, scripts, MDX and Storybook          | W0.01               |
| W0.03 | Build component dependency graph        | Identify all upstream/downstream consumers              | W0.02               |
| W0.04 | Establish regression baseline           | Record tests, accessibility, build and coverage         | W0.03               |
| W0.05 | Freeze migration contracts              | Approved behavioural scenarios                          | W0.04               |
| W1.01 | Audit internal Bootstrap type usage     | Remove unsupported internal types from target contracts | W0                  |
| W1.02 | Design field-specific contracts         | Preserve RHF value and ref requirements                 | W1.01               |
| W1.03 | Establish layout and styling standards  | Approved design tokens and CSS conventions              | W0                  |
| W1.04 | Introduce migration import restrictions | Prevent new Bootstrap dependencies                      | W1.03               |
| W2.01 | Container migration                     | Native content layout                                   | W1                  |
| W2.02 | Row and Col migration                   | CSS Grid and Flexbox                                    | W2.01               |
| W2.03 | Card migration                          | Semantic content components                             | W2.02               |
| W2.04 | Button consolidation                    | Governed accessible buttons and links                   | W1                  |
| W2.05 | Badge migration                         | Governed status pill                                    | W2.03               |
| W3.01 | Alert migration                         | Accessible notification contract                        | W2                  |
| W3.02 | Spinner migration                       | Accessible loading indicator                            | W2                  |
| W3.03 | Accordion migration                     | Accessible disclosures                                  | W2.04               |
| W3.04 | Modal foundation migration              | Shared modal behaviour                                  | W2.04               |
| W3.05 | Modal consumer migration                | Preserve individual business flows                      | W3.01–04            |
| W4.01 | RHF field layout migration              | Label, description and error contracts                  | W1, W2              |
| W4.02 | Text and textarea migration             | Preserve string value contracts                         | W4.01               |
| W4.03 | Number input migration                  | Preserve numeric precision and payloads                 | W4.02               |
| W4.04 | Select and checkbox migration           | Preserve selection and validation                       | W4.01               |
| W4.05 | Address lookup migration                | Preserve lookup and manual entry                        | W4.02, W4.04        |
| W4.06 | Attachment migration                    | Preserve upload and deletion lifecycle                  | W4.01               |
| W4.07 | Error summary migration                 | Preserve focus and validation announcements             | W3.01, W4.01        |
| W4.08 | Wizard form migration                   | Preserve route and form state                           | W4.01–07            |
| W5.01 | Actions dropdown migration              | Accessible action menu                                  | W2.04               |
| W5.02 | Search field migration                  | Preserve search behaviour                               | W4                  |
| W5.03 | Filter menu migration                   | Accessible filter controls                              | W5.02               |
| W5.04 | Tabs migration                          | Preserve selection and routing                          | W2                  |
| W5.05 | Table migration                         | Correct table semantics                                 | W2                  |
| W5.06 | Pagination migration                    | Preserve paging contracts                               | W2                  |
| W5.07 | Timeline collapse migration             | Accessible expansion                                    | W3.03               |
| W5.08 | Request-list migration                  | Consolidated interaction composition                    | W5.01, W5.04–06     |
| W6.01 | Header and Navbar migration             | Accessible responsive navigation                        | W2, W5.01           |
| W6.02 | FormBanner migration                    | Governed transactional navigation                       | W6.01               |
| W6.03 | Account and contact migration           | Preserved contact contracts                             | W4                  |
| W6.04 | RFQ migration                           | Complete workflow parity                                | W6.03               |
| W6.05 | Quotation migration                     | Complete quotation parity                               | W4–5                |
| W6.06 | Accept quotation migration              | Complete acceptance parity                              | W6.05               |
| W6.07 | Type approval migration                 | Complete TA parity                                      | W4–5                |
| W6.08 | Measurement report migration            | Report access and table parity                          | W5.05               |
| W6.09 | Dashboard migration                     | State, notification and tab parity                      | W5, relevant routes |
| W6.10 | Public route migration                  | Responsive content parity                               | W2–3                |
| W7.01 | Storybook and test remediation closeout | Zero obsolete Bootstrap mocks or types                  | W2–6                |
| W7.02 | Remove React Bootstrap package          | Zero remaining consumers                                | W7.01               |
| W7.03 | Remove Bootstrap styling dependencies   | Zero unapproved Bootstrap CSS reliance                  | W7.02               |
| W7.04 | Update Vite chunking strategy           | Valid production build                                  | W7.03               |
| W7.05 | Dependency and SBOM audit               | Updated security and licence evidence                   | W7.04               |
| W8.01 | Execute complete regression suite       | All mandatory quality gates pass                        | W7                  |
| W8.02 | Independent accessibility assessment    | WCAG 2.2 AA evidence                                    | W8.01               |
| W8.03 | Governance and architecture sign-off    | Approved migration closure                              | W8.02               |

**Total: 54 proposed atomic work packages.**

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

Run from the frontend workspace or appropriate pnpm workspace context:

```sh
pnpm why react-bootstrap
pnpm why bootstrap
pnpm why react-aria-components
pnpm why @restart/ui
pnpm why @popperjs/core
pnpm why react-transition-group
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
| `pnpm-lock.yaml`     | Transitive dependencies                                 |
| Governance manifests | Component records, evidence and digests                 |
| CI workflows         | Build and dependency validation                         |
| CSS / SCSS           | Bootstrap variables, mixins, utility classes and resets |

## **13. Preventing Bootstrap reintroduction**

I would introduce an enforceable ESLint restriction alongside the documentation
rules.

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
              'Use NMI design tokens and native CSS.',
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

During the transitional period, a repository-level baseline should prevent
**new** Bootstrap consumers while allowing the existing migration backlog to be
progressively reduced. Once migration is complete, enforce the prohibition
globally.

The configuration must be merged with any existing `no-restricted-imports`
policy rather than accidentally replacing unrelated restrictions. Additional
controls are needed for dynamic imports, stylesheets and non-JavaScript
references.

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

**Migration acceptance progress:** 0% (0 / 36)

### Acceptance checkpoints

#### W0 — Discovery and baseline (0/4)

- [ ] Import inventory discrepancy resolved
- [ ] Complete repository scanned
- [ ] Upstream/downstream graph established
- [ ] Baseline tests and accessibility evidence recorded

#### W1 — Architecture and types (0/4)

- [ ] Internal Bootstrap types removed from target contracts
- [ ] Field-specific contracts approved
- [ ] CSS and design-token standards approved
- [ ] New Bootstrap imports prevented

#### W2 — Layout and primitives (0/4)

- [ ] Container, Row and Col migrated
- [ ] Card and Badge migrated
- [ ] Button contracts consolidated
- [ ] Responsive visual parity verified

#### W3 — Shared interactions (0/4)

- [ ] Alert and Spinner migrated
- [ ] Accordion migrated
- [ ] Modal foundation migrated
- [ ] All modal consumers verified

#### W4 — RHF fields (0/4)

- [ ] Text, textarea and read-only fields migrated
- [ ] Number inputs and numeric precision verified
- [ ] Select, checkbox and address lookup migrated
- [ ] Attachments, error summaries and wizard verified

#### W5 — Complex components (0/4)

- [ ] Dropdown and search migrated
- [ ] Tabs and tables migrated
- [ ] Pagination and Collapse migrated
- [ ] Request-list compositions verified

#### W6 — Application routes (0/4)

- [ ] Header and navigation verified
- [ ] Account, RFQ and quotation verified
- [ ] Type approval and measurement reports verified
- [ ] Dashboard and public routes verified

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

| Measure                           |  Result | Context                           |
| --------------------------------- | ------: | --------------------------------- |
| Dependency families mapped        | 21 / 21 | 19 runtime + 2 type dependencies  |
| Enumerated source file scope      |     118 | Pending repository reconciliation |
| Atomic work packages              |      54 | Across nine migration phases      |
| Additional UI frameworks required |       0 | Based on identified requirements  |

| Assessment                          | Decision                            |
| ----------------------------------- | ----------------------------------- |
| React Aria suitability              | PREFERRED                           |
| Replacement strategy coverage       | COMPLETE at dependency-family level |
| File-level mapping                  | COMPLETE against supplied listing   |
| Repository inventory reconciliation | UNRECONCILED                        |
| Behavioural parity                  | NOT VERIFIED                        |
| WCAG 2.2 AA compliance              | NOT VERIFIED                        |
| Migration implementation            | NOT COMMENCED                       |
| Production readiness                | NOT APPROVED                        |

### **Assessment limitations**

I have mapped the supplied imports against the documented React Aria APIs and
the portal's established component architecture. I have not inspected the actual
TSX implementations, executed repository scans, analysed the dependency graph,
modified source files or run tests.

Component risk ratings, proposed replacement contracts and work package
sequencing are architectural recommendations that must be validated against the
actual implementation.

### **Strategic conclusion**

I would continue with **React Aria Components as the preferred component
framework for 2027**.

The expanded inventory does not demonstrate a need for Material UI or another
general-purpose component library. It demonstrates a need to separate layout,
accessible interaction, form state, business behaviour and presentation.

The first approved activity should be **W0 — a forensic React Bootstrap
dependency and behavioural baseline audit**.

Do not commence mass import replacement until the discrepancy between the
reported 107 files and the enumerated 118 files has been reconciled, the
existing React Aria component inventory has been assessed, and the upstream and
downstream contracts have been established.

The objective is not simply to replace Bootstrap. It is to establish a
maintainable, accessible and independently governed NMI design system that can
support the portal well beyond 2027.
