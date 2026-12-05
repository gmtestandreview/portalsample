# **NMI Service Portal — Intelligent ABN Lookup System**

Solution architecture | Expert panel assessment | Devil’s Advocate review

## **1. Executive recommendation**

I recommend that NMI implement a reusable **Organisation Verification and
Intelligent Prefill capability**, rather than simply adding an ABN Lookup API
call to the account creation form.

The solution should automatically retrieve information from authoritative
sources, populate the relevant portal fields, identify discrepancies, allow
users to confirm information and improve the quality of data ultimately stored
in Dynamics 365 CRM.

However, there is an important distinction: **verifying an organisation's
registered identity is not the same as verifying its contact details,
operational address or the user's authority to represent that organisation.**

The proposed system should combine four sources of information.

**Australian Business Register:**

ABN, registered entity name, status and business names

**Authenticated user profile:**

Contact name, email and available phone details

**Dynamics 365 CRM:**

Existing organisations, contacts, addresses and relationships

**User confirmation:**

Business, postal, billing and operational address details

**NMI Organisation Verification and Prefill Service:**

Validation · Normalisation · Reconciliation · Data provenance

**NMI Service Portal:**

Organisation details · Contact details · Address details

**Confirmed and traceable customer information:**

Dynamics 365 CRM

This builds on your supplied design, which already establishes a backend ABR
integration, editable profile-based contact information, user-confirmed
addresses and manual continuation when ABR is unavailable.&#x20;

Pasted text(20261202-154135).txt

The architectural improvement is to treat **data quality as an end-to-end
business capability**, not merely a frontend convenience.

## **2. Evidence-based assessment of ABN Lookup**

### **2.1 What information can actually be obtained?**

The ABN Lookup documentation confirms that form validation and pre-population
are supported use cases. Access is free, but NMI must register, accept the
service agreement and obtain an authentication GUID.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://abr.business.gov.au&sz=32)

ABN Lookup+1

| Data attribute                          | ABN Lookup availability             | Proposed portal behaviour               |
| --------------------------------------- | ----------------------------------- | --------------------------------------- |
| ABN                                     | Yes                                 | Validate against registry               |
| ABN status                              | Yes                                 | Display automatically                   |
| Registered entity name                  | Yes, unless suppressed              | Automatically populate and confirm      |
| Registered business names               | Where available                     | Select from available names             |
| Entity type                             | Where available                     | Automatically populate                  |
| ACN                                     | Where applicable                    | Automatically populate                  |
| GST registration                        | Where available                     | Optional registry information           |
| Main business state                     | Where available                     | Display as location information         |
| Main business postcode                  | Where available                     | Display as location information         |
| Street address                          | Not generally available             | Existing address lookup                 |
| Postal address                          | Limited, conditional schema support | Suggest only if supported and permitted |
| Contact name                            | No general business contact data    | Authenticated user profile              |
| Contact email                           | No                                  | Authenticated user profile              |
| Contact phone                           | No                                  | Authenticated user profile              |
| Branch/location name                    | No                                  | CRM or user entry                       |
| Authority to represent the organisation | No                                  | Existing identity and access controls   |

The public service does not generally supply street addresses, telephone numbers
or email addresses. Its postal-address fields appear in the extended
`businessEntity200709` data dictionary, but their presence in the schema does
not establish that they are populated for ordinary businesses.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://abr.business.gov.au&sz=32)

ABN Lookup+2

### **2.2 An additional opportunity specific to NMI**

There is another integration pathway worth investigating because NMI operates
within the Australian Government.

The Australian Business Register provides eligible government agencies with
access to **non-public ABR data** through partnership arrangements and
government agency services, including Agency Connect.

This potentially includes information beyond what the public ABN Lookup service
exposes.

### **Public ABN Lookup**

Recommended for Release 1

Registered identity, business names, registration status and limited location
data.

### **ABR Agency Connect**

Separate government data-access investigation

Potential access to protected business information, subject to eligibility,
authorised purpose and disclosure restrictions.

There is a significant restriction, however. ABR guidance specifically prohibits
disclosing non-public ABR information through forms or applications available
outside the agency. Government access alone does not authorise NMI to prefill
those details in a customer-facing portal.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.abr.gov.au&sz=32)

abr.gov.au+2

NMI should therefore investigate its parent department's existing ABR
partnership arrangements, but **protected information must remain outside the
customer-facing solution unless an appropriate lawful pathway is explicitly
established.**

Relevant resources:

- [ABR Agency Connect](https://www.abr.gov.au/government-agencies/accessing-abr-data/abr-data-products-and-services/agency-connect?utm_source=chatgpt.com)
- [Government agency access to ABR data](https://www.abr.gov.au/government-agencies/accessing-abr-data?utm_source=chatgpt.com)
- [ABR protected information requirements](https://www.abr.gov.au/government-agencies/accessing-abr-data/abr-data/australian-business-register-abr-protected-information?utm_source=chatgpt.com)

## **3. A-Team — Four expert panel assessment**

I have structured the assessment around four complementary expert perspectives,
with a separate Devil’s Advocate challenging the consolidated design. This is a
simulated multidisciplinary review, not an assessment conducted by independent
human specialists.

### **Expert 1 — Enterprise and Solution Architect**

Reuse the existing .NET backend, authentication boundaries and CRM integration.
Introduce a reusable ABR adapter rather than a separate microservice.

### **Expert 2 — Senior Full-Stack Integration Engineer**

Establish a contract-first API, strongly typed C# models, a generated TypeScript
client, reusable React components and deterministic asynchronous behaviour.

### **Expert 3 — Data Architect and Dynamics 365 Specialist**

Establish field-level data ownership, organisation reconciliation, duplicate
prevention, verification provenance and controlled CRM updates.

### **Expert 4 — Cybersecurity, Privacy and Quality Engineer**

Protect credentials and personal information, prevent unauthorised organisation
access, maintain service resilience and enforce accessibility and testing
standards.

### **Devil’s Advocate — Independent Design Challenge**

Challenge the accuracy assumptions, unnecessary complexity, data integrity
risks, failure behaviour and operational readiness.

## **4. Branching architectural assessment**

The panel considered six solution pathways against the common objective of
improving data quality without unnecessarily increasing complexity or customer
effort.

### **4.1 Architectural options — Comparative scoring**

The panel uses the following proposed weighted criteria.

| Assessment criterion               | Weight  |
| ---------------------------------- | ------- |
| Data quality and accuracy          | 25      |
| Security and privacy               | 20      |
| Customer experience                | 15      |
| Portal architectural compatibility | 15      |
| Resilience and availability        | 10      |
| Maintainability                    | 10      |
| Implementation complexity and cost | 5       |
| **Total**                          | **100** |

### **Solution suitability assessment**

Indicative design scores, not measured implementation results

Multi-source backend integration

96/100

Live backend ABN Lookup only

88/100

Live lookup with bulk fallback

82/100

Government agency data integration

70/100

Local bulk XML database

65/100

Direct browser integration

43/100

**Selected architecture:** Live backend ABN Lookup combined with existing CRM
records, authenticated contact details and the portal's address-entry or
address-validation capability.

There is insufficient justification for introducing a new database, message
queue, bulk import pipeline or microservice in the first release.

## **5. Current NMI Service Portal assessment**

I accessed the `gmtestandreview/portalsample` GitHub repository through the
GitHub integration and examined relevant account and contact files.

| Existing component                                                                                                                                                  | Finding                                                              | Recommended treatment                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------- |
| [createAccountProps.ts](https://github.com/gmtestandreview/portalsample/blob/main/ClientApp/src/routes/account/create/createAccountProps.ts?utm_source=chatgpt.com) | Uses `getNewAccountDetails()`                                        | Integrate organisation enrichment with account loading    |
| [updateAccountProps.ts](https://github.com/gmtestandreview/portalsample/blob/main/ClientApp/src/routes/account/update/updateAccountProps.ts?utm_source=chatgpt.com) | Loads an organisation using `getAccountDetailsByOrgId()`             | Retrieve ABR information and reconcile differences        |
| `OrganisationDetailsFields.tsx`                                                                                                                                     | Supplied design identifies read-only ABN and entity fields           | Introduce verification status and controlled confirmation |
| [contactDetails.tsx](https://github.com/gmtestandreview/portalsample/blob/main/ClientApp/src/routes/contact/contactDetails.tsx?utm_source=chatgpt.com)              | Separate contact details form                                        | Preserve profile-backed contact prefill                   |
| `AccountsClient.completeAccountDetails()`                                                                                                                           | Existing account persistence method                                  | Extend contract for server-validated verification         |
| `GET /api/organisations/byabn`                                                                                                                                      | Identified in the supplied design as an internal organisation lookup | Retain for CRM organisation and branch discovery          |
| Generated API client                                                                                                                                                | Existing frontend/backend integration boundary                       | Regenerate following OpenAPI contract changes             |

The supplied design identifies additional integration points and confirms the
distinction between internal organisation lookup and external ABR Lookup.&#x20;

Pasted text(20261202-154135).txt

### **Repository discrepancy**

The GitHub `main` branch did not contain `OrganisationDetailsFields.tsx` at the
path specified in your supplied design. That file may exist only in your
`w4-account-contact` worktree or another branch.

The companion .NET backend repository was also not established.

Consequently, the architecture can be designed, but exact file-level
implementation requirements must be reconciled against the intended development
branch before coding.

## **6. Proposed user story**

**Epic:** Customer and Organisation Data Quality

**Feature:** Intelligent Organisation Verification and Prefill

### User Story — Automatic ABN Lookup and Customer Data Prefill

**As an** NMI team member,

**I want** the NMI Service Portal to automatically validate an organisation's
Australian Business Number (ABN), retrieve available registered organisation
information and pre-populate organisation, contact and address details from
appropriate trusted sources,

**So that** customers spend less time entering information, NMI receives more
accurate and consistent customer data, duplicate records are reduced, and the
source and verification status of customer information can be established.

### Business outcomes

- Reduce manual customer data entry.
- Improve the accuracy and consistency of organisation information.
- Reduce avoidable customer record duplication.
- Identify invalid, cancelled and unmatched ABNs.
- Maintain traceability of registry-sourced information.
- Preserve customer access when external verification services are unavailable.
- Protect customer information and existing organisation access controls.

## **7. Target solution architecture**

The proposed architecture is compatible with the NMI Azure-hosted React SPA,
TypeScript frontend and .NET 10 backend.

\#chatgpt-mermaid-\_r_2rq\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes
edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes
dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2rq\_
.edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash
50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2rq\_
.edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash
20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2rq\_
.error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_2rq\_
.error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13,
13);}#chatgpt-mermaid-\_r_2rq\_
.edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2rq\_
.edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2rq\_
.edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2rq\_
.edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2rq\_
.edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2rq\_
.edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2rq\_
.marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143,
143);}#chatgpt-mermaid-\_r_2rq\_ .marker.cross{stroke:rgb(143, 143,
143);}#chatgpt-mermaid-\_r_2rq\_
svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";font-size:16px;}#chatgpt-mermaid-\_r_2rq\_
p{margin:0;}#chatgpt-mermaid-\_r_2rq\_
.label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_2rq\_ .cluster-label
text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_2rq\_ .cluster-label
span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_2rq\_ .cluster-label span
p{background-color:transparent;}#chatgpt-mermaid-\_r_2rq\_ .label
text,#chatgpt-mermaid-\_r_2rq\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13,
13);}#chatgpt-mermaid-\_r_2rq\_ .node rect,#chatgpt-mermaid-\_r_2rq\_ .node
circle,#chatgpt-mermaid-\_r_2rq\_ .node ellipse,#chatgpt-mermaid-\_r_2rq\_ .node
polygon,#chatgpt-mermaid-\_r_2rq\_ .node path{fill:rgb(222, 234,
251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_2rq\_
.rough-node .label text,#chatgpt-mermaid-\_r_2rq\_ .node .label
text,#chatgpt-mermaid-\_r_2rq\_ .image-shape .label,#chatgpt-mermaid-\_r_2rq\_
.icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2rq\_ .node .katex
path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2rq\_
.rough-node .label,#chatgpt-mermaid-\_r_2rq\_ .node
.label,#chatgpt-mermaid-\_r_2rq\_ .image-shape .label,#chatgpt-mermaid-\_r_2rq\_
.icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2rq\_
.node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2rq\_ .root .anchor
path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143,
143);}#chatgpt-mermaid-\_r_2rq\_ .arrowheadPath{fill:rgb(143, 143,
143);}#chatgpt-mermaid-\_r_2rq\_ .edgePath .path{stroke:rgb(143, 143,
143);stroke-width:1px;}#chatgpt-mermaid-\_r_2rq\_
.flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_2rq\_
.edgeLabel{background-color:rgb(252, 252,
252);text-align:center;}#chatgpt-mermaid-\_r_2rq\_ .edgeLabel
p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_2rq\_ .edgeLabel
rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252,
252);}#chatgpt-mermaid-\_r_2rq\_ .labelBkg{background-color:rgba(252, 252, 252,
0.5);}#chatgpt-mermaid-\_r_2rq\_ .cluster rect{fill:rgb(243, 243,
243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2rq\_
.cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_2rq\_ .cluster
span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_2rq\_
div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0,
0,
0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2rq\_
.flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13,
13);}#chatgpt-mermaid-\_r_2rq\_
rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2rq\_
.icon-shape,#chatgpt-mermaid-\_r_2rq\_ .image-shape{background-color:rgb(252,
252, 252);text-align:center;}#chatgpt-mermaid-\_r_2rq\_ .icon-shape
p,#chatgpt-mermaid-\_r_2rq\_ .image-shape p{background-color:rgb(252, 252,
252);padding:2px;}#chatgpt-mermaid-\_r_2rq\_ .icon-shape .label
rect,#chatgpt-mermaid-\_r_2rq\_ .image-shape .label
rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252,
252);}#chatgpt-mermaid-\_r_2rq\_
.label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2rq\_
.node .label-icon
path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2rq\_
.node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_2rq\_
[data-look="neo"].node rect,#chatgpt-mermaid-\_r_2rq\_ [data-look="neo"].cluster
rect,#chatgpt-mermaid-\_r_2rq\_ [data-look="neo"].node
polygon{stroke:url(#chatgpt-mermaid-\_r_2rq\_-gradient);filter:drop-shadow( 1px
2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2rq\_
[data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2rq\_
[data-look="neo"].node
path{stroke:url(#chatgpt-mermaid-\_r_2rq\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2rq\_
[data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px
rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2rq\_ [data-look="neo"].node
.neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_2rq\_
[data-look="neo"].node
circle{stroke:url(#chatgpt-mermaid-\_r_2rq\_-gradient);filter:drop-shadow( 1px
2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2rq\_ [data-look="neo"].node
circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2rq\_
[data-look="neo"].icon-shape
.icon{fill:url(#chatgpt-mermaid-\_r_2rq\_-gradient);filter:drop-shadow( 1px 2px
2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2rq\_
[data-look="neo"].icon-shape .icon-neo
path{stroke:url(#chatgpt-mermaid-\_r_2rq\_-gradient);filter:drop-shadow( 1px 2px
2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2rq\_ .node
text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79,
153);}#chatgpt-mermaid-\_r_2rq\_ .edgeLabels
text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79,
153);}#chatgpt-mermaid-\_r_2rq\_ .node
tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2rq\_ .edgeLabels
tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2rq\_
.edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250,
255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_2rq\_
.node rect,#chatgpt-mermaid-\_r_2rq\_ .node circle,#chatgpt-mermaid-\_r_2rq\_
.node ellipse,#chatgpt-mermaid-\_r_2rq\_ .node
polygon,#chatgpt-mermaid-\_r_2rq\_ .node path{fill:rgb(229, 243,
255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2rq\_
.node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2rq\_ .mermaid-decision
.label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219,
229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_2rq\_ .edgePaths
.flowchart-link{stroke:rgb(143, 143,
143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2rq\_
.marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143,
143);}#chatgpt-mermaid-\_r_2rq\_
:root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";}Azure Application BoundaryASP.NET Core 10 API / BFFOrganisation Prefill
ServiceABN Lookup AdapterExisting CRM ServicesAuthenticated Contact ServiceAzure
Key VaultValidation and ReconciliationApplication InsightsPortal CustomerReact
and TypeScript SPAExisting AuthenticationPublic ABN LookupDynamics 365
CRMExisting Address LookupUser Review and Confirmation

### **7.1 Architectural principles**

| Principle         | Application                                                                             |
| ----------------- | --------------------------------------------------------------------------------------- |
| SRP               | Separate ABN validation, transport, mapping and reconciliation responsibilities         |
| DRY               | One shared ABN verification capability across portal workflows                          |
| KISS              | Extend the existing API rather than introduce separate infrastructure                   |
| YAGNI             | No bulk ingestion, distributed cache or background processing without demonstrated need |
| Contract-first    | Define OpenAPI contracts before frontend implementation                                 |
| Privacy by design | Retrieve and expose only information required for the workflow                          |
| Defence in depth  | Backend validation, authorisation, rate limiting and restricted credentials             |
| Data provenance   | Distinguish registry, CRM, profile and user-confirmed information                       |
| Fail gracefully   | Maintain manual workflows without incorrectly marking data as verified                  |

### **7.2 Proposed component responsibilities**

| Component                           | Responsibility                                                     |
| ----------------------------------- | ------------------------------------------------------------------ |
| `AbnValidator`                      | Normalise and validate ABN format and checksum                     |
| `IAbnLookupClient`                  | Define external registry integration boundary                      |
| `AbrAbnLookupClient`                | Execute secure ABR requests                                        |
| `AbrResponseMapper`                 | Map external XML into internal typed models                        |
| `OrganisationPrefillService`        | Coordinate registry and authorised account information             |
| `OrganisationReconciliationService` | Detect discrepancies and protect existing data                     |
| Existing account service            | Apply business rules and persist confirmed records                 |
| `AbnVerificationStatus`             | Reusable React status component                                    |
| `AbnLookupConfirmation`             | Manage differences and user confirmation                           |
| `useAbnLookup`                      | Encapsulate lookup lifecycle where a separate request is necessary |

These are proposed logical components. They should be mapped into existing
repository conventions rather than automatically creating a class or file for
every responsibility.

## **8. Recommended ABR integration method**

The current ABN Lookup documentation identifies `SearchByABNv202001` as the
latest version of the ABN search method.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://abr.business.gov.au&sz=32)

ABN Lookup

| Property               | Recommended configuration                                    |
| ---------------------- | ------------------------------------------------------------ |
| Provider               | Australian Business Register — ABN Lookup                    |
| Method                 | `SearchByABNv202001`                                         |
| Protocol               | SOAP 1.1 over HTTPS                                          |
| Request method         | POST                                                         |
| Response format        | XML                                                          |
| Historical information | `N`                                                          |
| Authentication         | Registered GUID                                              |
| Credential storage     | Azure Key Vault                                              |
| Request execution      | Server-side only                                             |
| Endpoint               | `https://abr.business.gov.au/ABRXMLSearch/AbrXmlSearch.asmx` |

### **8.1 SOAP request**

```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope
    xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
    <soap:Body>
        <SearchByABNv202001
            xmlns="http://abr.business.gov.au/ABRXMLSearch/">
            <searchString>ABN_VALUE</searchString>
            <includeHistoricalDetails>N</includeHistoricalDetails>
            <authenticationGuid>SERVER_SIDE_GUID</authenticationGuid>
        </SearchByABNv202001>
    </soap:Body>
</soap:Envelope>
```

The SOAP action and request structure are documented in the official
[ABR operation specification](https://abr.business.gov.au/abrxmlsearch/Forms/SearchByABNv202001.aspx?utm_source=chatgpt.com).&#x20;

[image](https://www.google.com/s2/favicons?domain=https://abr.business.gov.au&sz=32)

abr.business.gov.au

### **8.2 GitHub sample code assessment**

I reviewed the official C# sample's
[SoapDocumentSearch.cs](https://github.com/ABN-SFLookupTechnicalSupport/ABNLookupSampleCode/blob/master/ABNLookupSampleCodeCSharp35/SampleAbnLookupClient/SoapDocumentSearch.cs?utm_source=chatgpt.com)
and
[XmlMessageParser.cs](https://github.com/ABN-SFLookupTechnicalSupport/ABNLookupSampleCode/blob/master/ABNLookupSampleCodeCSharp35/SampleAbnLookupClient/XmlMessageParser.cs?utm_source=chatgpt.com).

The sample is useful for understanding the SOAP protocol, but should not be
adopted directly into NMI's .NET 10 environment.

| Sample implementation               | NMI implementation                    |
| ----------------------------------- | ------------------------------------- |
| .NET Framework 3.5-era architecture | .NET 10                               |
| Legacy `ABRSearchByABN` operation   | `SearchByABNv202001`                  |
| String concatenation for XML        | Structured XML serialization          |
| Legacy XML document parsing         | Secure, namespace-aware XML parsing   |
| `DataTable` results                 | Strongly typed records and DTOs       |
| Desktop-oriented architecture       | Dependency-injected backend service   |
| Generic exception handling          | Classified integration failures       |
| Synchronous legacy patterns         | Async methods and cancellation tokens |

The preferred implementation is a typed `HttpClient` integration using
`IHttpClientFactory`, secure XML parsing and explicit response mapping. A
generated SOAP client is also viable if it is already the established NMI
integration pattern.

## **9. ABN validation**

Before making any external request, validate the ABN locally and again on the
backend.

The ABN checksum uses modulus 89 and the official weighting algorithm.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://abr.business.gov.au&sz=32)

ABN Lookup

### **Interactive ABN checksum demonstration**

Demonstrates local validation only. It does not perform a live registry
lookup.Australian Business Number

Weighted sum: **534**

Modulus 89 remainder: **0**

Valid ABN checksum

Eligible for registry lookup. Registration status remains unverified.

Three validation levels must remain distinct:

| Level                                          | Meaning                                                   |
| ---------------------------------------------- | --------------------------------------------------------- |
| Level 1 — Format validated                     | Contains 11 digits and passes checksum                    |
| Level 2 — Registry checked                     | Matching ABN returned by ABN Lookup                       |
| Level 3 — Organisation relationship authorised | User is permitted to represent or access the organisation |

Passing Level 1 or Level 2 must never automatically grant Level 3.

## **10. Proposed customer experience**

### **10.1 Organisation details**

The following interactive wireframe demonstrates the proposed portal behaviour
using fictional organisation information.

Australian Government

## **National Measurement Institute**

NMI Service Portal

Interactive design prototype — simulated responses onlySimulate lookup
outcomeActive ABN — match found

### Organisation details

Australian Business Number (ABN)

Active registration — ABR match found

Organisation information retrieved from ABN Lookup

Registered entity name

Example Calibration Pty Ltd

Source: simulated ABR responseBusiness nameExample Calibration Services

ABR main business location: ACT 2609

I confirm these organisation details are correct.

### Contact details

Pre-populated using the signed-in user's profile, not ABN Lookup.

First name

Last name

Email address

Telephone

### Business address

Use an existing CRM address or enter and confirm a service address.Street
address

Suburb

State or territoryACT

Postcode

Review and confirm organisation information

In production, existing read-only ABN fields should remain protected where the
ABN is supplied through an authorised account relationship. The editable ABN
shown above demonstrates the potential future entry workflow, not a proposed
removal of existing access controls.

## **11. End-to-end process flow**

\#chatgpt-mermaid-\_r_2ud\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes
edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes
dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2ud\_
.edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash
50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2ud\_
.edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash
20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2ud\_
.error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_2ud\_
.error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13,
13);}#chatgpt-mermaid-\_r_2ud\_
.edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2ud\_
.edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2ud\_
.edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2ud\_
.edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2ud\_
.edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2ud\_
.edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2ud\_
.marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143,
143);}#chatgpt-mermaid-\_r_2ud\_ .marker.cross{stroke:rgb(143, 143,
143);}#chatgpt-mermaid-\_r_2ud\_
svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";font-size:16px;}#chatgpt-mermaid-\_r_2ud\_
p{margin:0;}#chatgpt-mermaid-\_r_2ud\_
.label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_2ud\_ .cluster-label
text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_2ud\_ .cluster-label
span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_2ud\_ .cluster-label span
p{background-color:transparent;}#chatgpt-mermaid-\_r_2ud\_ .label
text,#chatgpt-mermaid-\_r_2ud\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13,
13);}#chatgpt-mermaid-\_r_2ud\_ .node rect,#chatgpt-mermaid-\_r_2ud\_ .node
circle,#chatgpt-mermaid-\_r_2ud\_ .node ellipse,#chatgpt-mermaid-\_r_2ud\_ .node
polygon,#chatgpt-mermaid-\_r_2ud\_ .node path{fill:rgb(222, 234,
251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_2ud\_
.rough-node .label text,#chatgpt-mermaid-\_r_2ud\_ .node .label
text,#chatgpt-mermaid-\_r_2ud\_ .image-shape .label,#chatgpt-mermaid-\_r_2ud\_
.icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2ud\_ .node .katex
path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2ud\_
.rough-node .label,#chatgpt-mermaid-\_r_2ud\_ .node
.label,#chatgpt-mermaid-\_r_2ud\_ .image-shape .label,#chatgpt-mermaid-\_r_2ud\_
.icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2ud\_
.node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2ud\_ .root .anchor
path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143,
143);}#chatgpt-mermaid-\_r_2ud\_ .arrowheadPath{fill:rgb(143, 143,
143);}#chatgpt-mermaid-\_r_2ud\_ .edgePath .path{stroke:rgb(143, 143,
143);stroke-width:1px;}#chatgpt-mermaid-\_r_2ud\_
.flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_2ud\_
.edgeLabel{background-color:rgb(252, 252,
252);text-align:center;}#chatgpt-mermaid-\_r_2ud\_ .edgeLabel
p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_2ud\_ .edgeLabel
rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252,
252);}#chatgpt-mermaid-\_r_2ud\_ .labelBkg{background-color:rgba(252, 252, 252,
0.5);}#chatgpt-mermaid-\_r_2ud\_ .cluster rect{fill:rgb(243, 243,
243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2ud\_
.cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_2ud\_ .cluster
span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_2ud\_
div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0,
0,
0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2ud\_
.flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13,
13);}#chatgpt-mermaid-\_r_2ud\_
rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2ud\_
.icon-shape,#chatgpt-mermaid-\_r_2ud\_ .image-shape{background-color:rgb(252,
252, 252);text-align:center;}#chatgpt-mermaid-\_r_2ud\_ .icon-shape
p,#chatgpt-mermaid-\_r_2ud\_ .image-shape p{background-color:rgb(252, 252,
252);padding:2px;}#chatgpt-mermaid-\_r_2ud\_ .icon-shape .label
rect,#chatgpt-mermaid-\_r_2ud\_ .image-shape .label
rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252,
252);}#chatgpt-mermaid-\_r_2ud\_
.label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2ud\_
.node .label-icon
path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2ud\_
.node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_2ud\_
[data-look="neo"].node rect,#chatgpt-mermaid-\_r_2ud\_ [data-look="neo"].cluster
rect,#chatgpt-mermaid-\_r_2ud\_ [data-look="neo"].node
polygon{stroke:url(#chatgpt-mermaid-\_r_2ud\_-gradient);filter:drop-shadow( 1px
2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2ud\_
[data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2ud\_
[data-look="neo"].node
path{stroke:url(#chatgpt-mermaid-\_r_2ud\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2ud\_
[data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px
rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2ud\_ [data-look="neo"].node
.neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_2ud\_
[data-look="neo"].node
circle{stroke:url(#chatgpt-mermaid-\_r_2ud\_-gradient);filter:drop-shadow( 1px
2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2ud\_ [data-look="neo"].node
circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2ud\_
[data-look="neo"].icon-shape
.icon{fill:url(#chatgpt-mermaid-\_r_2ud\_-gradient);filter:drop-shadow( 1px 2px
2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2ud\_
[data-look="neo"].icon-shape .icon-neo
path{stroke:url(#chatgpt-mermaid-\_r_2ud\_-gradient);filter:drop-shadow( 1px 2px
2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2ud\_ .node
text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79,
153);}#chatgpt-mermaid-\_r_2ud\_ .edgeLabels
text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79,
153);}#chatgpt-mermaid-\_r_2ud\_ .node
tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2ud\_ .edgeLabels
tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2ud\_
.edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250,
255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_2ud\_
.node rect,#chatgpt-mermaid-\_r_2ud\_ .node circle,#chatgpt-mermaid-\_r_2ud\_
.node ellipse,#chatgpt-mermaid-\_r_2ud\_ .node
polygon,#chatgpt-mermaid-\_r_2ud\_ .node path{fill:rgb(229, 243,
255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2ud\_
.node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2ud\_ .mermaid-decision
.label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219,
229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_2ud\_ .edgePaths
.flowchart-link{stroke:rgb(143, 143,
143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2ud\_
.marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143,
143);}#chatgpt-mermaid-\_r_2ud\_
:root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";}Load account detailsRetrieve authorised ABNValid format and
checksum?Display validation errorExecute backend ABN LookupRegistry outcomeMap
entity and business namesWarn and apply exceptionpolicyManual verification
workflowUse permitted available fieldsCompare existing CRM detailsDifferences
found?Display differences for reviewPresent existing matchingdetailsCustomer
confirmationPrefill editable contact detailsSelect or enter addressSubmit
confirmed informationServer authorisation andvalidationSave permitted?Update CRM
and verificationmetadataReturn actionable
validationerrorNoYesActiveCancelledUnavailable or no matchSuppressedYesNoYesNo

A service failure must not cause the portal to lose existing information or
prevent a customer from saving a draft.

Whether a customer may fully complete account registration with an unverified or
cancelled ABN is a separate business-policy decision.

## **12. API contract design**

I recommend retaining the existing account endpoints and introducing a reusable
backend lookup service.

Where an independent frontend lookup is required, expose an authenticated
endpoint.

### **Proposed endpoint**

```http
POST /api/abn-lookup
Content-Type: application/json
Authorization: Bearer <access-token>
```

### **Request contract**

```json
{
  "abn": "51824753556"
}
```

### **Proposed TypeScript response contract**

```ts
export type AbnLookupOutcome =
  | 'matched'
  | 'notFound'
  | 'unavailable'
  | 'invalidAbn';

export type AbnRegistrationStatus = 'active' | 'cancelled' | 'unknown';

export interface AbnBusinessLocation {
  stateCode: string | null;
  postcode: string | null;
}

export interface AbnPostalAddress {
  addressLine1: string | null;
  addressLine2: string | null;
  suburb: string | null;
  stateCode: string | null;
  postcode: string | null;
  countryName: string | null;
}

export interface AbnRegistryDetails {
  abn: string;
  registrationStatus: AbnRegistrationStatus;
  entityName: string | null;
  entityTypeCode: string | null;
  entityTypeDescription: string | null;
  businessNames: string[];
  asicNumber: string | null;
  mainBusinessLocation: AbnBusinessLocation | null;
  postalAddress: AbnPostalAddress | null;
  registerLastUpdatedDate: string | null;
  retrievedAtUtc: string;
  isPartial: boolean;
}

export type AbnLookupResponse =
  | {
      outcome: 'matched';
      organisation: AbnRegistryDetails;
      verificationReference: string;
    }
  | {
      outcome: Exclude<AbnLookupOutcome, 'matched'>;
      organisation: null;
      verificationReference: null;
    };
```

This is an illustrative contract. The authoritative contract should be defined
in the backend OpenAPI specification, with the TypeScript client and DTOs
generated from it.

### **API response handling**

| HTTP status | Meaning                                                              |
| ----------- | -------------------------------------------------------------------- |
| 200         | Registry response processed, including matched or not-found outcomes |
| 400         | Invalid ABN or malformed request                                     |
| 401         | Unauthenticated request                                              |
| 403         | Request not permitted                                                |
| 429         | Lookup request limit exceeded                                        |
| 503         | External lookup unavailable or temporarily disabled                  |

The final contract must explicitly specify how non-200 responses map to the
frontend's `invalidAbn` and `unavailable` states, using the portal's established
error-handling conventions.

### **Important security improvement**

The frontend must not be able to submit:

```json
{
  "abnVerified": true
}
```

and have the backend accept it as evidence of verification.

Instead, the backend should issue a short-lived, integrity-protected
verification reference or reuse an existing server-side transaction context. It
must bind the lookup to the ABN, user and relevant workflow, validate it at
submission and prevent inappropriate replay.

This ensures verification status originates from the backend rather than the
browser.

## **13. Data mapping specification**

### **Organisation mapping**

| ABR source                              | Portal destination          | Rule                                 |
| --------------------------------------- | --------------------------- | ------------------------------------ |
| `ABN/identifierValue`                   | Organisation ABN            | Exact match to requested ABN         |
| `entityStatus/entityStatusCode`         | Registration status         | Map supported status values          |
| `mainName/organisationName`             | Registered entity name      | Non-individual entity                |
| `legalName/givenName`                   | Registered entity name      | Combine individual name components   |
| `legalName/otherGivenName`              | Registered entity name      | Optional component                   |
| `legalName/familyName`                  | Registered entity name      | Individual entity                    |
| `businessName/organisationName`         | Business name options       | Current registered names only        |
| `entityType/entityTypeCode`             | Entity type                 | Preserve authoritative code          |
| `entityType/entityDescription`          | Entity description          | Display where useful                 |
| `ASICNumber`                            | ASIC identifier             | Optional                             |
| `mainBusinessPhysicalAddress/stateCode` | Registry location state     | Do not equate to operational address |
| `mainBusinessPhysicalAddress/postcode`  | Registry location postcode  | Do not infer street or suburb        |
| `dateRegisterLastUpdated`               | Registry freshness metadata | Separate from lookup time            |
| `dateTimeRetrieved`                     | Registry retrieval metadata | Preserve timestamp meaning           |

ABR distinguishes individual legal names, non-individual main names and
registered business names. Historical trading names should not be used as
current business names.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://abr.business.gov.au&sz=32)

ABN Lookup+1

### **Contact mapping**

| Portal field              | Primary source             | Fallback                                  |
| ------------------------- | -------------------------- | ----------------------------------------- |
| First name                | Existing contact profile   | Manual entry                              |
| Last name                 | Existing contact profile   | Manual entry                              |
| Email                     | Existing contact profile   | Permitted identity claims or manual entry |
| Telephone                 | Existing contact profile   | Manual entry                              |
| Mobile                    | Existing contact profile   | Manual entry                              |
| Role                      | Existing contact profile   | Manual entry                              |
| Organisation relationship | CRM/access-control service | Authorised association process            |

### **Address mapping**

| Address type                 | Recommended source                       |
| ---------------------------- | ---------------------------------------- |
| Principal registry location  | ABR                                      |
| Business street address      | CRM or customer-confirmed address lookup |
| Postal address               | CRM or customer-confirmed postal entry   |
| Billing address              | CRM or customer entry                    |
| Calibration/service location | CRM branch or customer entry             |
| Delivery address             | Customer-confirmed address               |

The registered business location may be different from the physical site where
NMI provides measurement or calibration services. The data model must preserve
that distinction.

## **14. Data architecture and Dynamics 365 CRM**

The most significant data architecture decision is separating legal entity
identity from service delivery locations.

An ABN identifies an entity. A single entity can operate multiple branches and
have multiple contacts, business names and addresses.

### **Proposed conceptual entity relationship model**

\#chatgpt-mermaid-\_r_2vb\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes
edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes
dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2vb\_
.edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash
50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2vb\_
.edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash
20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2vb\_
.error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_2vb\_
.error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13,
13);}#chatgpt-mermaid-\_r_2vb\_
.edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2vb\_
.edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2vb\_
.edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2vb\_
.edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2vb\_
.edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2vb\_
.edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2vb\_
.marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143,
143);}#chatgpt-mermaid-\_r_2vb\_ .marker.cross{stroke:rgb(143, 143,
143);}#chatgpt-mermaid-\_r_2vb\_
svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";font-size:16px;}#chatgpt-mermaid-\_r_2vb\_
p{margin:0;}#chatgpt-mermaid-\_r_2vb\_ .entityBox{fill:rgb(222, 234,
251);stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_2vb\_
.relationshipLabelBox{fill:rgb(243, 243,
243);opacity:0.7;background-color:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_2vb\_
.relationshipLabelBox rect{opacity:0.5;}#chatgpt-mermaid-\_r_2vb\_
.labelBkg{background-color:rgba(243, 243, 243, 0.5);}#chatgpt-mermaid-\_r_2vb\_
.edgeLabel{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_2vb\_
.edgeLabel .label rect{fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_2vb\_
.edgeLabel .label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_2vb\_
.edgeLabel .label{fill:rgb(83, 154,
248);font-size:14px;}#chatgpt-mermaid-\_r_2vb\_
.label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_2vb\_
.edge-pattern-dashed{stroke-dasharray:8,8;}#chatgpt-mermaid-\_r_2vb\_ .node
rect,#chatgpt-mermaid-\_r_2vb\_ .node circle,#chatgpt-mermaid-\_r_2vb\_ .node
ellipse,#chatgpt-mermaid-\_r_2vb\_ .node polygon{fill:rgb(222, 234,
251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_2vb\_
.relationshipLine{stroke:rgb(143, 143,
143);stroke-width:1px;fill:none;}#chatgpt-mermaid-\_r_2vb\_
.marker{fill:none!important;stroke:rgb(143, 143,
143)!important;stroke-width:1;}#chatgpt-mermaid-\_r_2vb\_
[data-look=neo].labelBkg{background-color:rgba(243, 243, 243,
0.5);}#chatgpt-mermaid-\_r_2vb\_ .node .neo-node{stroke:rgb(83, 154,
248);}#chatgpt-mermaid-\_r_2vb\_ [data-look="neo"].node
rect,#chatgpt-mermaid-\_r_2vb\_ [data-look="neo"].cluster
rect,#chatgpt-mermaid-\_r_2vb\_ [data-look="neo"].node
polygon{stroke:url(#chatgpt-mermaid-\_r_2vb\_-gradient);filter:drop-shadow( 1px
2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2vb\_
[data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2vb\_
[data-look="neo"].node
path{stroke:url(#chatgpt-mermaid-\_r_2vb\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2vb\_
[data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px
rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2vb\_ [data-look="neo"].node
.neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_2vb\_
[data-look="neo"].node
circle{stroke:url(#chatgpt-mermaid-\_r_2vb\_-gradient);filter:drop-shadow( 1px
2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2vb\_ [data-look="neo"].node
circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2vb\_
[data-look="neo"].icon-shape
.icon{fill:url(#chatgpt-mermaid-\_r_2vb\_-gradient);filter:drop-shadow( 1px 2px
2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2vb\_
[data-look="neo"].icon-shape .icon-neo
path{stroke:url(#chatgpt-mermaid-\_r_2vb\_-gradient);filter:drop-shadow( 1px 2px
2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2vb\_
:root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe
UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI
Symbol";}LEGAL_ENTITYstringentityIdPKstringabnstringregisteredNamestringentityTypestringregistrationStatusBUSINESS_NAMEstringbusinessNameIdPKstringentityIdFKstringregisteredBusinessNameORGANISATION_BRANCHstringbranchIdPKstringentityIdFKstringbranchNameABN_VERIFICATIONstringverificationIdPKstringentityIdFKstringoutcomestringregistrationStatusdatetimecheckedAtUtcstringconfirmationStatusCONTACT_RELATIONSHIPstringrelationshipIdPKstringcontactIdFKstringentityIdFKstringroleCONTACTstringcontactIdPKstringgivenNamestringfamilyNamestringemailstringphoneADDRESSstringaddressIdPKstringbranchIdFKstringaddressTypestringstreetAddressstringsuburbstringstatestringpostcoderegistersoperateschecked_byhasparticipatesuses

This is a **logical target model**, not a recommendation to create seven new
Dataverse tables. Existing CRM entities and relationships should be reused
wherever possible.

### **14.1 Duplicate prevention**

| Scenario                                             | Expected behaviour                             |
| ---------------------------------------------------- | ---------------------------------------------- |
| New ABN, no existing legal entity                    | Create through the authorised account workflow |
| Existing ABN with one organisation                   | Reuse the legal entity where permitted         |
| Existing ABN with multiple branches                  | Permit selection only from authorised branches |
| Existing organisation but unauthorised user          | Start the organisation association process     |
| Existing ABN with different entity name              | Present a controlled reconciliation workflow   |
| Multiple records representing the same legal entity  | Flag for data-quality review                   |
| Multiple users create the same entity simultaneously | Enforce server-side duplicate prevention       |

Do not enforce ABN uniqueness indiscriminately across existing CRM account or
branch records. Uniqueness belongs at the appropriate legal-entity boundary
after the existing CRM model is understood.

### **14.2 Verification metadata**

I recommend retaining the following minimum logical attributes, subject to
records-management and privacy approval.

| Attribute                      | Purpose                                    |
| ------------------------------ | ------------------------------------------ |
| `AbnLookupOutcome`             | Matched, unavailable, invalid or not found |
| `AbnRegistrationStatus`        | Registry-reported status                   |
| `AbnLastCheckedAtUtc`          | Most recent lookup attempt                 |
| `AbnLastMatchedAtUtc`          | Most recent successful registry match      |
| `EntityNameConfirmationStatus` | Matched, confirmed, overridden or pending  |
| `EntityNameConfirmedAtUtc`     | Confirmation timestamp                     |
| `VerificationSource`           | ABN Lookup or authorised manual process    |
| `VerificationPolicyVersion`    | Applicable verification rules              |

Recording only lookup time and registration status, as suggested in the original
design, is insufficient to distinguish a recent failed lookup from an older
successful one.

Full raw ABR responses should not be retained by default.

## **15. Security, privacy and resilience**

### **15.1 Credential and data protection**

| Control             | Required implementation                                              |
| ------------------- | -------------------------------------------------------------------- |
| Secret management   | ABR GUID in Azure Key Vault                                          |
| Managed identity    | Backend access to Key Vault                                          |
| Transport security  | HTTPS with normal certificate validation                             |
| Authentication      | Existing portal authentication service                               |
| Authorisation       | Organisation and workflow-level checks                               |
| XML security        | Prohibit DTDs and external entity resolution                         |
| Response limits     | Limit payload size and XML parsing complexity                        |
| Endpoint protection | Rate limiting and duplicate-request controls                         |
| Telemetry           | No ABN, names, addresses, GUIDs or raw XML in general telemetry      |
| Frontend storage    | Do not persist raw registry responses in browser storage             |
| Data withdrawal     | Process ABR notifications requiring removal of withdrawn information |
| CRM persistence     | Server-side field validation and controlled writes                   |

The ABN Lookup agreement includes obligations concerning information that is
subsequently withdrawn from the register. It also makes service availability
conditional rather than guaranteed.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://abr.business.gov.au&sz=32)

ABN Lookup

### **15.2 Resilience configuration**

The following are proposed initial engineering values, not ABR-published service
guarantees.

| Configuration                | Initial proposal                             |
| ---------------------------- | -------------------------------------------- |
| Overall lookup time budget   | 5 seconds                                    |
| Automatic retries            | None initially                               |
| Manual retry                 | Available                                    |
| Duplicate in-flight requests | Suppress                                     |
| Request cancellation         | On navigation, account change or ABN change  |
| Circuit breaker              | Configure against measured failure behaviour |
| Persistent lookup cache      | Not required for Release 1                   |
| Feature flag                 | Enable or disable ABR integration            |
| Manual fallback              | Available under NMI policy                   |

### **15.3 React lifecycle protection**

The frontend must prevent stale responses from updating the wrong organisation.

For example, if a user changes the selected organisation before the first ABN
Lookup completes, the original response must be discarded.

Required protections include cancellation through `AbortSignal`, matching
responses to the current ABN and organisation identity, preserving dirty form
values, suppressing duplicate requests under `StrictMode`, and preventing
network requests or form-state mutations during render.

## **16. Bulk extract assessment**

The `public_split_1_10.zip` attachment represents the alternative bulk-data
integration pathway.

ABR publishes the bulk extract weekly and provides a subset of public registry
attributes in XML. It does not resolve the missing contact and full-address
requirement.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://abr.business.gov.au&sz=32)

ABN Lookup

| Criterion               | Live lookup                      | Bulk XML extract                     |
| ----------------------- | -------------------------------- | ------------------------------------ |
| Data freshness          | Registry response at lookup time | Weekly snapshot                      |
| Infrastructure          | Existing API integration         | Ingestion and storage infrastructure |
| Single ABN retrieval    | Well suited                      | Requires indexing                    |
| Mass reconciliation     | Multiple requests                | Well suited                          |
| Contact information     | Not generally available          | Not available                        |
| Full business addresses | Not generally available          | Not available                        |
| Operational overhead    | Lower                            | Higher                               |
| Data retention exposure | Limited                          | Substantial                          |
| Release 1 suitability   | Excellent                        | Poor                                 |

The supplied design also identifies the bulk extract as unnecessary for the
initial interactive workflow.&#x20;

Pasted text(20261202-154135).txt

**Recommendation:** Retain bulk data processing as a future option for existing
CRM data cleansing, organisation reconciliation and duplicate discovery, rather
than adding it to the first customer-facing implementation.

## **17. Business rules and failure handling**

| ID     | Scenario                                     | Required outcome                                         |
| ------ | -------------------------------------------- | -------------------------------------------------------- |
| BR-001 | Valid, active ABN                            | Retrieve available registry details                      |
| BR-002 | Invalid checksum                             | Reject before external request                           |
| BR-003 | Cancelled ABN                                | Warn and apply approved exception policy                 |
| BR-004 | ABN not found                                | Mark unverified and offer permitted manual pathway       |
| BR-005 | ABR unavailable                              | Preserve existing data and permit draft continuation     |
| BR-006 | Suppressed details                           | Populate only available permitted attributes             |
| BR-007 | Registry entity name differs from CRM        | Require controlled reconciliation                        |
| BR-008 | Multiple registered business names           | Allow explicit selection                                 |
| BR-009 | Existing user-entered information            | Do not silently overwrite                                |
| BR-010 | ABN changes                                  | Invalidate previous verification                         |
| BR-011 | Returned ABN differs from request            | Reject response                                          |
| BR-012 | No contact details from registry             | Use existing profile-backed workflow                     |
| BR-013 | No street address from registry              | Use existing address-entry workflow                      |
| BR-014 | User lacks organisation permission           | Deny organisation access                                 |
| BR-015 | Client verification status manipulated       | Reject untrusted verification evidence                   |
| BR-016 | Foreign organisation or customer without ABN | Preserve supported non-ABN pathways                      |
| BR-017 | Registration status changes                  | Preserve previous check history and apply current policy |
| BR-018 | Lookup returns unknown status                | Mark verification incomplete                             |
| BR-019 | Concurrent CRM updates                       | Prevent lost updates                                     |
| BR-020 | ABR withdraws previously supplied data       | Apply approved removal and remediation process           |

## **18. Behaviour-driven development — Gherkin acceptance criteria**

```gherkin
Feature: Automatic organisation verification and prefill

  Background:
    Given the customer is authenticated
    And the customer is authorised for the account workflow

  @organisation @happy-path
  Scenario: Automatically populate an organisation with an active ABN
    Given the account API supplies a valid ABN
    And ABN Lookup contains an active registration
    When the organisation details form loads
    Then the portal shall retrieve the registered entity details
    And populate the available organisation information
    And display the registration status
    And require confirmation of the applicable entity details

  @validation
  Scenario: Reject an invalid ABN
    Given an ABN fails the checksum validation
    When organisation verification is requested
    Then the portal shall display an ABN validation error
    And no external ABR request shall be made

  @business-name
  Scenario: Select from multiple registered business names
    Given the ABN has multiple current registered business names
    When the lookup completes
    Then all permitted current business names shall be available
    And historical trading names shall not be included
    And the customer shall be able to select a business name

  @reconciliation
  Scenario: Protect existing organisation details
    Given the CRM entity name differs from the ABR entity name
    When the customer views the organisation update form
    Then both entity names shall be presented
    And the existing entity name shall not be overwritten
    Until the change is confirmed and authorised

  @contact
  Scenario: Prefill the authenticated customer's contact information
    Given the customer has an existing portal contact profile
    When the contact details form loads
    Then available contact details shall be populated
    And the customer shall be able to edit permitted fields

  @address
  Scenario: Prevent an incomplete registry address being used
    Given ABN Lookup returns only a state and postcode
    When the address details are displayed
    Then the registry location shall be identified separately
    And the business street address shall remain user-confirmed

  @resilience
  Scenario: ABN Lookup is unavailable
    Given the external ABN Lookup service is unavailable
    When the organisation form loads
    Then an availability warning shall be displayed
    And existing organisation information shall be preserved
    And the customer shall be able to continue editing
    And the organisation shall not be marked as verified

  @security
  Scenario: Prevent unauthorised organisation association
    Given the customer provides an active ABN
    And the customer is not authorised for the organisation
    When the lookup completes successfully
    Then no protected organisation information shall be disclosed
    And no organisation access shall be granted

  @data-integrity
  Scenario: Discard an outdated lookup response
    Given a lookup is pending for an organisation
    When the selected organisation changes
    And the previous lookup subsequently completes
    Then the outdated response shall be discarded
    And the newly selected organisation shall remain unchanged

  @verification
  Scenario: Prevent fabricated verification
    Given the customer submits a fabricated verification reference
    When the backend validates the account submission
    Then the verification claim shall be rejected
    And the organisation shall not be recorded as verified
```

These scenarios form the initial BDD specification. Each business rule should be
traced to one or more acceptance scenarios before implementation approval.

## **19. Test and quality assurance strategy**

The solution should comply with the existing NMI quality gates rather than
introduce exceptions to accommodate the new integration.

| Test layer                | Required coverage                                                     |
| ------------------------- | --------------------------------------------------------------------- |
| .NET unit tests           | ABN validation, XML mapping, status mapping, reconciliation           |
| Backend integration tests | SOAP requests, exceptions, timeouts, credential failures              |
| API contract tests        | OpenAPI request and response compatibility                            |
| Vitest unit tests         | React lifecycle, hooks, validation and state transitions              |
| Storybook                 | All verification, warning, loading and failure states                 |
| Accessibility tests       | Labels, live announcements, keyboard interaction and focus            |
| Playwright E2E            | Account creation, update, confirmation and fallback workflows         |
| CRM integration tests     | Duplicate prevention, mapping and authorised persistence              |
| Security tests            | XXE, credential exposure, fabricated evidence and unauthorised access |
| Performance tests         | Concurrent lookups, cancellation and response latency                 |
| Regression tests          | Existing account, contact and organisation workflows                  |

### **Proposed quality gates**

Line coverage: **100%**

Statement coverage: **100%**

Branch coverage: **100%**

Failed tests: **0**

New lint errors: **0**

New lint warnings: **0**

Required acceptance targets, not executed test results.

Routine CI tests should use controlled XML fixtures. Live ABR contract testing
should be separately controlled and performed using approved credentials and
test cases.

Coverage thresholds must not be reduced, generated clients must not be manually
edited, and legitimate test warnings must not be suppressed to achieve a passing
result.

## **20. Devil’s Advocate — Independent design challenge**

The Devil’s Advocate identifies weaknesses in the original proposal that could
undermine the stated data-quality objective.

| ID    | Severity | Challenge                                                  | Required design correction                       |
| ----- | -------- | ---------------------------------------------------------- | ------------------------------------------------ |
| DA-01 | Critical | An active ABN does not establish customer authority        | Separate registry and organisation authorisation |
| DA-02 | Critical | Protected ABR data could be disclosed improperly           | Exclude protected information from public portal |
| DA-03 | Critical | Browser-supplied verification can be fabricated            | Server-issued verification evidence              |
| DA-04 | High     | ABR does not guarantee information accuracy                | Use qualified verification terminology           |
| DA-05 | High     | Cancelled ABNs may be accepted without sufficient controls | Establish approved exception policy              |
| DA-06 | High     | Existing CRM information may be overwritten                | Require reconciliation and confirmation          |
| DA-07 | High     | One ABN may represent multiple operational branches        | Separate legal entity and branch identity        |
| DA-08 | High     | Registry postcode may be mistaken for service address      | Separate address purposes                        |
| DA-09 | High     | Delayed responses can update the wrong account             | Bind requests to workflow identity               |
| DA-10 | High     | Concurrent account creation can introduce duplicates       | Atomic duplicate prevention                      |
| DA-11 | High     | XML parsing can introduce security vulnerabilities         | Secure parser configuration                      |
| DA-12 | High     | Withdrawn registry information can remain stored           | Establish withdrawal remediation process         |
| DA-13 | Medium   | Bulk ingestion introduces unnecessary overhead             | Exclude from Release 1                           |
| DA-14 | Medium   | Legacy sample code may introduce outdated patterns         | Modern .NET implementation                       |
| DA-15 | Medium   | Lookup time alone provides insufficient provenance         | Separate attempts, matches and confirmations     |
| DA-16 | Medium   | Uncontrolled requests increase external dependency risk    | Rate limits, cancellation and bounded requests   |
| DA-17 | Medium   | Backend ownership and CRM schema are unconfirmed           | Complete repository and contract discovery       |
| DA-18 | Medium   | Non-ABN customers could become unable to register          | Preserve applicable existing alternatives        |

### **20.1 Devil’s Advocate scoring rubric**

| Assessment area                 | Maximum | Original proposal\* | Revised design |
| ------------------------------- | ------- | ------------------- | -------------- |
| Business requirements           | 10      | 9                   | 10             |
| Architectural compatibility     | 15      | 12                  | 14             |
| Data quality and reconciliation | 15      | 10                  | 14             |
| Security and privacy            | 15      | 10                  | 14             |
| Customer experience             | 10      | 9                   | 10             |
| Resilience                      | 10      | 8                   | 9              |
| Maintainability                 | 10      | 9                   | 10             |
| Testability                     | 10      | 8                   | 9              |
| Operational governance          | 5       | 3                   | 4              |
| **Total**                       | **100** | **78**              | **94**         |

Original design: **78/100**

Revised design: **94/100**

+16 points

Target: at least 96/100

\*The original score refers to the supplied design document, not the current
production portal. Both scores are qualitative design-review assessments.

The revised design does not yet reach 96/100 because backend implementation
compatibility, CRM constraints, business exception policies and live service
behaviour have not been verified.

## **21. Implementation roadmap**

0

### **Discovery and governance**

Identify backend repository, reconcile development branch, confirm CRM model,
register NMI for ABN Lookup and approve information-handling rules.

Gate 0: Scope and dependencies approved

1

### **Contract-first design**

Approve OpenAPI contract, mapping specification, verification metadata, error
taxonomy and architecture decision records.

Gate 1: Contracts approved

2

### **Backend ABR integration**

Implement validation, typed client, secure XML parsing, mapping, Key Vault
access and resilience controls.

Gate 2: Backend tests pass

3

### **React portal integration**

Regenerate API client, integrate account loading, introduce reusable
verification states and confirmation components.

Gate 3: Gherkin, Vitest and Storybook acceptance

4

### **CRM integration**

Implement duplicate prevention, confirmed-value persistence, controlled
reconciliation and verification provenance.

Gate 4: Data integrity and security acceptance

5

### **Release verification**

Execute full regression, accessibility, security, contract and E2E tests.
Validate feature-flag rollback.

Gate 5: Production readiness

6

### **Continuous data-quality improvement**

Measure outcomes and investigate existing CRM data reconciliation, bulk extract
processing and permitted government agency data services.

Gate 6: Benefits realisation

Unlike the original design, I recommend formal architecture decision records for
the verification trust boundary, CRM reconciliation policy and external-service
failure behaviour. These are consequential decisions even though no new
datastore is proposed.

## **22. Success measures**

The following are suggested initial targets to be validated against production
baselines.

| KPI                                                      | Proposed target |
| -------------------------------------------------------- | --------------- |
| Reduction in eligible manual organisation-field entry    | ≥80%            |
| Reduction in median account form completion time         | ≥30%            |
| Successful lookup response time, P95                     | ≤2 seconds      |
| Registry-backed identity for eligible completed accounts | ≥95%            |
| Invalid checksum reaching ABR                            | 0%              |
| Unauthorised organisation associations through lookup    | 0               |
| Silent overwrites of customer information                | 0               |
| False verified status following failed lookup            | 0               |
| ABR credentials exposed to browser or logs               | 0               |
| Accessibility regressions introduced                     | 0               |

The objective is not simply to maximise successful lookup counts. It is to
reduce incorrect customer information and manual rework while preserving
legitimate customer access.

## **23. Three clarification questions**

The expert panel can progress the design based on the information already
supplied. However, three outstanding business and architectural decisions
materially affect implementation.

**1. How should the lookup integrate with the existing backend?**

Extend existing account APIs with a reusable ABR service (recommended)

Create a separate authenticated lookup endpoint called by React

Support both automatic account enrichment and an independent lookup endpoint

.NET backend repository name or URL (if available)

**2. What should happen when the ABN is cancelled, not found or cannot be
verified?**

Block account completion until verification succeeds

Allow continuation with unverified status and controlled NMI review
(recommended)

Allow completion following a customer warning and acknowledgement

**3. When ABR information differs from an existing CRM record, what should
happen?**

Automatically replace CRM registry-owned fields

Require customer confirmation and authorised reconciliation (recommended)

Require NMI staff approval for every registered identity change

Apply design decisions

## **24. Final A-Team recommendation**

| Decision area                 | Recommendation                                             |
| ----------------------------- | ---------------------------------------------------------- |
| Overall solution              | Organisation Verification and Intelligent Prefill          |
| Architecture                  | Extend existing .NET 10 backend                            |
| External provider             | Public ABN Lookup web services                             |
| API method                    | `SearchByABNv202001`                                       |
| Organisation information      | ABR registry-sourced data                                  |
| Contact information           | Authenticated profile and CRM                              |
| Address information           | Existing CRM and confirmed address lookup                  |
| Verification                  | Server-controlled evidence                                 |
| CRM discrepancies             | Controlled reconciliation                                  |
| Credentials                   | Azure Key Vault                                            |
| Bulk dataset                  | Defer                                                      |
| Protected government ABR data | Separate governance investigation                          |
| First release                 | Account creation, contact details and organisation updates |
| Future expansion              | RFQ, type approval, branch creation and CRM data cleansing |
| Design assessment             | 94/100                                                     |
| Readiness                     | Conditional design approval                                |

### **Evidence limitations and outstanding blockers**

The GitHub inspection and official ABR documentation support the proposed
integration. However:

- Direct archive inspection of `AbnLookupSchema.zip` and `public_split_1_10.zip`
  failed in the available execution environment. Their individual contents have
  not been independently validated.
- The intended account-development worktree has not been reconciled against
  GitHub `main`.
- The .NET backend implementation and Dynamics 365 physical data model have not
  been inspected.
- No live authenticated ABR request or integration test has been executed.
- The API structure, verification-reference mechanism, timeout settings, KPI
  targets and exception-handling recommendations are proposed design decisions
  requiring NMI approval.
- No repository files have been modified.

**Final decision: CONDITIONAL GO — Solution design and discovery. Production
implementation approval remains pending.**

The best outcome for NMI is a reusable customer data-quality capability that
obtains information from the appropriate source, validates it, records its
provenance and protects it throughout the entire customer lifecycle.

ABN Lookup is the first integration in that capability, not the entire solution.

Yes. **All four Gherkin scenarios are relevant to the proposed NMI Organisation
Verification and Intelligent Prefill solution.** They provide a good foundation
for the functional acceptance criteria, particularly for account creation,
organisation maintenance and service resilience.

However, I would not approve them as the complete BDD specification. They cover
the primary customer journeys but do not adequately address data integrity,
security, verification provenance, asynchronous behaviour or CRM reconciliation.

The Devil’s Advocate would also challenge two significant assumptions:

- ABR will provide a usable postal address for an ordinary organisation.
- A cancelled ABN should not prevent account completion.

The first requires technical validation, while the second requires an approved
NMI business rule.

## **1. Individual scenario assessment**

| Scenario                                                                   | Relevance | Decision                      | Score  |
| -------------------------------------------------------------------------- | --------- | ----------------------------- | ------ |
| New account uses ABR details and signed-in contact information             | Critical  | Retain and refactor           | 80/100 |
| Organisation name change requires confirmation                             | Critical  | Retain and enhance            | 85/100 |
| Cancelled ABN requires acknowledgement but does not block account creation | High      | Conditional business approval | 65/100 |
| Account creation can continue when ABR is unavailable                      | Critical  | Retain and enhance            | 80/100 |

These scores assess the quality and completeness of each scenario as a
behavioural specification, not the underlying implementation.

## **2. Detailed Devil’s Advocate review**

### **Scenario 1 — New account uses ABR details and signed-in contact information**

Retain with amendments

This is your primary happy-path scenario. However, it combines four distinct
capabilities that should also be tested independently.

| Capability                        | Assessment              |
| --------------------------------- | ----------------------- |
| Automatic ABN Lookup              | Correct                 |
| Registered entity name population | Correct                 |
| Postal address suggestion         | Conditionally supported |
| Signed-in contact prefill         | Correct                 |
| Customer confirmation             | Correct                 |
| Account completion                | Correct                 |
| Verification metadata persistence | Missing                 |
| Organisation authorisation        | Missing                 |
| Automatic lookup trigger          | Not explicitly tested   |

**Significant concern:** ABN Lookup explicitly states that public registry
information does not generally include street addresses, email addresses or
telephone numbers. Although its web-service data dictionary defines optional
postal-address attributes, their availability cannot be assumed.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://abr.business.gov.au&sz=32)

ABN Lookup+1

I recommend retaining the postal-address suggestion as a separate conditional
scenario rather than making it a dependency of the primary happy path.

### **Scenario 2 — Organisation name change requires confirmation**

Retain with amendments

This is essential to maintaining CRM data integrity.

The scenario needs to additionally establish that the customer is authorised to
update the organisation, the existing name remains unchanged until confirmation,
rejecting the suggestion preserves the existing name, and the server records the
verification and confirmation metadata.

An organisation name change must not inadvertently modify the ABN, branch
identity, existing contacts or unrelated CRM information.

### **Scenario 3 — Cancelled ABN requires acknowledgement**

Business decision required

This scenario is relevant, but it embeds an unapproved business policy.

A cancelled ABN is no longer a current registration.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://abr.business.gov.au&sz=32)

ABN Lookup

There should be a distinction between allowing the customer to continue
completing their information and allowing the account to become fully
operational.

| Action                                | Recommended behaviour |
| ------------------------------------- | --------------------- |
| Continue entering contact information | Allow                 |
| Save account details                  | Allow where supported |
| Mark ABN as active or verified        | Prohibit              |
| Activate account                      | Subject to NMI policy |
| Submit a service request              | Subject to NMI policy |
| Refer organisation for NMI review     | Recommended           |

My recommendation is **conditional continuation with an exception status**,
rather than unconditional account activation.

### **Scenario 4 — ABR unavailable**

Retain with amendments

This scenario is essential for operational resilience.

However, successful form submission alone is insufficient. The scenario must
ensure the outage is communicated, manual data entry is available, existing
information is preserved, a retry is possible, and manually entered information
is not incorrectly recorded as registry-verified.

## **3. Recommended revised Gherkin feature**

I would rename the feature to reflect the broader data-quality capability.

```gherkin
Feature: Automatic organisation verification and intelligent prefill

  As an NMI team member
  I want organisation details to be verified against ABN Lookup
  And customer details to be populated from appropriate trusted sources
  So that customer effort is reduced
  And the quality and provenance of NMI customer data is improved

  Rule: Registry verification does not establish organisation access

  Rule: Registry information must not silently overwrite existing data

  Rule: Unavailable registry information must not be recorded as verified

  Rule: Contact and address information must be sourced independently
        where it is not available from ABN Lookup
```

### **AC-001 — Account creation happy path**

```gherkin
@account-creation @organisation @contact @happy-path
Scenario: A new account uses current ABR details and signed-in contact information
  Given a first-time customer is authenticated
  And the customer has accepted the terms of use
  And the customer is authorised for the account workflow
  And the account API supplies a valid ABN
  And an active ABR record exists for that ABN
  And the registered entity name is "NMI Services Pty Ltd"
  When the organisation details form is displayed
  Then an automatic ABN Lookup is performed
  And the current registered entity name is populated
  And the active ABN status is displayed
  And the source of the registered entity name is identified as ABN Lookup

  When the customer confirms the registered entity name
  And completes the required business and postal address information
  And submits the organisation form
  Then the contact form is displayed
  And available signed-in customer contact information is prefilled
  And permitted contact fields remain editable

  When the customer completes the required contact fields
  And submits the contact form
  Then the confirmed account details are saved
  And the registry verification outcome is recorded
  And the verification timestamp is recorded
  And the completed account dashboard is displayed
```

### **AC-002 — Organisation name reconciliation**

```gherkin
@account-maintenance @reconciliation @data-integrity
Scenario: An organisation name change requires confirmation
  Given the customer is authenticated
  And the customer is authorised to update the organisation
  And the organisation has an existing saved entity name
  And ABR returns a different current registered entity name
  When the customer opens the organisation for editing
  Then the saved entity name is displayed
  And the current ABR entity name is displayed
  And the discrepancy is identified
  And the saved organisation name remains unchanged

  When the customer confirms the ABR entity name
  And submits the account maintenance form
  Then the backend validates the verification evidence
  And the organisation is saved with the confirmed entity name
  And the ABN registration status is recorded
  And the verification timestamp is recorded
  And the confirmation timestamp is recorded
  And unrelated organisation information remains unchanged
```

### **AC-003 — Cancelled ABN handling**

```gherkin
@account-creation @cancelled-abn @exception
Scenario: A cancelled ABN permits conditional account continuation
  Given a first-time customer is authenticated
  And the customer has accepted the terms of use
  And a cancelled ABR record exists for the account ABN
  And NMI policy permits conditional account continuation
  When the organisation details form is displayed
  Then an automatic ABN Lookup is performed
  And the cancelled registration status is displayed
  And a warning explains that the registration is no longer current
  And the organisation is not marked as having an active ABN

  When the customer acknowledges the cancelled ABN
  And submits the organisation form
  Then the contact form is displayed
  And the cancelled ABN status is retained
  And the customer acknowledgement is recorded
  And the account remains subject to NMI exception policy
```

### **AC-004 — External service unavailable**

```gherkin
@account-creation @resilience @manual-fallback
Scenario: Account creation can continue when ABN Lookup is unavailable
  Given a first-time customer is authenticated
  And the customer has accepted the terms of use
  And the account API supplies a valid ABN
  And ABN Lookup is unavailable
  When the organisation details form is displayed
  Then an automatic ABN Lookup is attempted
  And a temporary service availability warning is displayed
  And a lookup retry option is available
  And manual entity name entry is available
  And existing form information is preserved
  And the organisation verification outcome is unavailable

  When the customer enters entity name "NMI Services Pty Ltd"
  And completes the required organisation fields
  And submits the organisation form
  Then the contact form is displayed
  And the manually entered entity name is retained
  And the lookup failure is recorded
  And the entity name source is recorded as customer supplied
  And the organisation is not marked as registry verified
```

### **AC-005 — Optional postal address suggestion**

This separates the conditional address capability from the primary account
creation journey.

```gherkin
@address @optional-registry-data
Scenario: A permitted registry postal address is offered as a suggestion
  Given the customer is authenticated
  And a matching ABR record exists
  And the response contains a usable postal address
  And the postal address is permitted for customer-facing use
  When the organisation details form is displayed
  Then the registry postal address is offered as a suggestion
  And the source of the address is displayed
  And the existing postal address remains unchanged

  When the customer accepts the suggested postal address
  Then the postal address fields are populated
  And the customer can review and amend the address
  And the business street address remains unchanged
```

**Implementation condition:** AC-005 should only become mandatory once the
availability and permitted use of these address attributes have been established
through integration discovery.

## **4. Missing acceptance scenarios**

The original four scenarios should be expanded into a comprehensive acceptance
suite.

| ID     | Acceptance scenario                                                  | Priority |
| ------ | -------------------------------------------------------------------- | -------- |
| AC-001 | Successful automatic organisation and contact prefill                | P1       |
| AC-002 | Organisation name reconciliation                                     | P1       |
| AC-003 | Cancelled ABN exception handling                                     | P1       |
| AC-004 | ABR unavailable and manual fallback                                  | P1       |
| AC-005 | Optional postal address suggestion                                   | P2       |
| AC-006 | Invalid ABN format                                                   | P1       |
| AC-007 | Invalid ABN checksum                                                 | P1       |
| AC-008 | ABN not found in registry                                            | P1       |
| AC-009 | Multiple current registered business names                           | P1       |
| AC-010 | Historical business names excluded                                   | P1       |
| AC-011 | Suppressed or incomplete registry information                        | P1       |
| AC-012 | Individual or sole trader legal name mapping                         | P1       |
| AC-013 | Customer rejects suggested entity name                               | P1       |
| AC-014 | Customer rejects suggested postal address                            | P2       |
| AC-015 | Existing customer-entered information preserved                      | P1       |
| AC-016 | ABR returns state and postcode only                                  | P1       |
| AC-017 | Existing contact profile contains incomplete information             | P1       |
| AC-018 | Customer changes organisation during pending lookup                  | P1       |
| AC-019 | Previous verification invalidated when ABN changes                   | P1       |
| AC-020 | Duplicate requests prevented                                         | P2       |
| AC-021 | Lookup retry succeeds following temporary outage                     | P1       |
| AC-022 | Returned ABN differs from requested ABN                              | P1       |
| AC-023 | Malformed upstream XML response                                      | P1       |
| AC-024 | Unauthorised organisation access prevented                           | P1       |
| AC-025 | Fabricated verification evidence rejected                            | P1       |
| AC-026 | Existing legal entity identified without creating duplicates         | P1       |
| AC-027 | Multiple branches associated with the same ABN                       | P1       |
| AC-028 | Concurrent account creation prevents duplicate entities              | P1       |
| AC-029 | Verification metadata persists correctly                             | P1       |
| AC-030 | Existing non-ABN customer pathway remains operational                | P1       |
| AC-031 | Sensitive information excluded from telemetry                        | P1       |
| AC-032 | ABR authentication GUID remains server-side                          | P1       |
| AC-033 | Keyboard and screen reader accessibility                             | P1       |
| AC-034 | Lookup cancellation when navigating away                             | P2       |
| AC-035 | Feature flag disables integration without breaking account workflows | P1       |

### **Recommended acceptance suite**

Original scenarios: **4**

Recommended scenarios: **35**

P1 — Essential: **30**

P2 — Supporting: **5**

Proposed scenario inventory, not executed tests or measured code coverage.

## **5. Recommended test allocation**

Not all 35 scenarios should become expensive Playwright E2E tests. They should
be allocated to the appropriate testing layer.

| Testing layer          | Responsibility                                                            |
| ---------------------- | ------------------------------------------------------------------------- |
| .NET unit tests        | ABN validation, response mapping and business rules                       |
| .NET integration tests | ABR communication, XML security and CRM persistence                       |
| API contract tests     | Request, response and error contracts                                     |
| Vitest                 | React state, form behaviour, asynchronous lifecycle and data preservation |
| Storybook              | Loading, success, warning, failure and confirmation states                |
| Playwright BDD         | Critical end-to-end customer journeys                                     |
| Accessibility tests    | WCAG compliance and assistive technology behaviour                        |
| Security tests         | Authorisation, credential protection and verification integrity           |

This approach supports your existing NMI requirement for 100% line, statement
and branch coverage without unnecessarily duplicating every assertion across
every test layer.

## **6. Devil’s Advocate — BDD specification scoring**

| Assessment criterion         | Maximum | Original scenarios | Proposed specification\* |
| ---------------------------- | ------- | ------------------ | ------------------------ |
| Business objective alignment | 10      | 9                  | 10                       |
| Functional completeness      | 15      | 8                  | 14                       |
| Data quality and provenance  | 15      | 7                  | 14                       |
| Data integrity               | 10      | 5                  | 10                       |
| Security and privacy         | 15      | 2                  | 14                       |
| Failure and recovery         | 10      | 7                  | 10                       |
| Scenario atomicity           | 10      | 6                  | 9                        |
| Testability                  | 10      | 8                  | 9                        |
| Traceability                 | 5       | 2                  | 5                        |
| **Total**                    | **100** | **54**             | **95**                   |

\*The proposed score is indicative of the revised scenarios and expanded
inventory as a design specification. The remaining 30 scenarios have not yet
been fully written or executed.

The principal outstanding decisions are the cancelled-ABN policy, the actual
availability of postal-address information and the backend verification and CRM
persistence contracts.

## **7. Final recommendation**

**Retain all four original scenarios, but treat them as high-level customer
journey acceptance tests rather than the complete behavioural specification.**

I recommend incorporating the expanded scenario inventory into the solution
design and organising the BDD specification into eight feature files:

```text
features/
└── abn-lookup/
    ├── organisation-prefill.feature
    ├── organisation-reconciliation.feature
    ├── abn-validation.feature
    ├── contact-prefill.feature
    ├── address-prefill.feature
    ├── lookup-resilience.feature
    ├── verification-security.feature
    └── crm-data-integrity.feature
```

This structure provides separation of concerns, supports atomic testing and
makes it easier to trace business requirements through Gherkin acceptance
criteria, Storybook stories, Vitest tests, backend tests and Playwright E2E
journeys.

The fundamental acceptance principle should be:

**NMI must never represent information as verified merely because it has been
automatically populated. Its source, verification status and customer
confirmation must remain distinguishable.**
