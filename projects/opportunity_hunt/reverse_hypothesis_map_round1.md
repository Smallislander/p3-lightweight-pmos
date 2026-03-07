# Old West Gold — Reverse Hypothesis Map (Round 1)

## Scope
Top two sectors from signal sweep:
1) Logistics / Field Service / Dispatch
2) Property Management / Real Estate Ops

This document maps primary consulting disruption signals to testable operator pain hypotheses and early bottom-up checks.

---

## A) Logistics / Field Service / Dispatch

### Primary top-down sources (consulting-domain first)
1. BCG — *AI and the Next Frontier of Field Service*  
   https://www.bcg.com/publications/2025/the-next-frontier-of-field-service
2. BCG — *Agentic AI in Logistics: A Strategic Imperative*  
   https://www.bcg.com/publications/2025/ai-in-logistics-a-strategic-imperative
3. BCG — *Future of Field Service with AI* (Executive Perspectives PDF)  
   https://media-publications.bcg.com/BCG-Executive-Perspectives-Future-of-Field-Service-with-AI-2025-EP13-18Mar2025.pdf
4. Gartner — *Market Guide for Field Service Management* (index/summary availability)  
   https://www.gartner.com/en/documents/6311147

### Reverse pain hypotheses (testable)
H1. **Cross-tool scheduling friction intensifies** as teams bolt on AI features to already fragmented FSM stacks.
- First role impacted: dispatcher / service coordinator
- Predicted failure mode: high context switching, manual exception routing
- ROI metric candidate: dispatch planning time per day, schedule-change churn, utilization

H2. **Automation creates exception-overload** rather than full autonomy.
- First role impacted: ops manager
- Predicted failure mode: more alerts/recommendations than teams can triage
- ROI metric candidate: exception resolution time, reopened work orders, SLA misses

H3. **SMB/mid-market field teams remain over-served by suites and under-served for pure dispatch quality.**
- First role impacted: owner-operator / dispatcher
- Predicted failure mode: teams using broad tools but still patching with spreadsheets/messages
- ROI metric candidate: first-time-right %, missed appointments, reschedule rate

### Early bottom-up falsification artifacts (Reddit)
- r/FieldService: scheduling program limitations in Dynamics calendar workflows  
  https://www.reddit.com/r/FieldService/comments/1bqxuda/field_service_scheduling_program_recommendations/
- r/CRM: “piecing together 5–6 tools” for service workflow basics  
  https://www.reddit.com/r/CRM/comments/1jf4dng/what_am_i_even_looking_for_crm_fsm_erp/
- r/HVAC: explicit demand for better dispatch/scheduling than spreadsheet or current stack  
  https://www.reddit.com/r/HVAC/comments/1mwetsd/field_service_scheduling_software/
  https://www.reddit.com/r/HVAC/comments/1dlldcp/dispatch_software/
  https://www.reddit.com/r/hvacadvice/comments/1hhyk7z/in_need_of_a_schedulingdispatch_software_that/

### Round-1 assessment
- H1: **Medium-High confidence**
- H2: **Medium confidence**
- H3: **High confidence**

---

## B) Property Management / Real Estate Ops

### Primary top-down sources (consulting-domain first)
1. McKinsey — *How agentic AI can reshape real estate’s operating model*  
   https://www.mckinsey.com/industries/real-estate/our-insights/how-agentic-ai-can-reshape-real-estates-operating-model
2. Deloitte — *2026 Commercial Real Estate Outlook*  
   https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook.html
3. PwC — *Emerging Trends in Real Estate 2026* (AI/operations trend sections)  
   https://www.pwc.com/us/en/industries/financial-services/asset-wealth-management/real-estate/emerging-trends-in-real-estate-pwc-uli.html
4. PwC trend pages:
   - https://www.pwc.com/us/en/industries/financial-services/asset-wealth-management/real-estate/emerging-trends-in-real-estate-pwc-uli/trends/ai-moves-into-real-estate.html
   - https://www.pwc.com/us/en/industries/financial-services/asset-wealth-management/real-estate/emerging-trends-in-real-estate-pwc-uli/trends/proptech-to-propos.html

### Reverse pain hypotheses (testable)
H1. **Tenant/service communication fragmentation becomes more expensive** as response-speed expectations rise.
- First role impacted: property manager / leasing coordinator
- Predicted failure mode: work-order lag + message-channel sprawl
- ROI metric candidate: time-to-first-response, issue-cycle time, tenant satisfaction proxy

H2. **Maintenance coordination remains operational bottleneck despite software adoption.**
- First role impacted: maintenance coordinator / PM
- Predicted failure mode: weak handoffs among tenant, PM, vendor, and accounting records
- ROI metric candidate: repeat tickets, vendor turnaround, backlog aging

H3. **Smaller landlords/managers resist heavyweight suites; they want narrow workflow wins.**
- First role impacted: owner-operator
- Predicted failure mode: tool switching, partial adoption, parallel manual workflows
- ROI metric candidate: admin hours/week, rent/repair leakage events, no-show rate

### Early bottom-up falsification artifacts (Reddit)
- r/PropertyManagement: maintenance software + interoperability discussions  
  https://www.reddit.com/r/PropertyManagement/comments/1duyirk/property_maintenance_software_suggestions/
- r/PropertyManagement: request for software to manage tenant requests + maintenance  
  https://www.reddit.com/r/PropertyManagement/comments/1qzaf58/what_software_do_you_use_to_manage_the_properties/
- r/Landlord / r/PropertyManagement: recurring “simple tools vs overkill suites” pattern  
  https://www.reddit.com/r/Landlord/comments/13rft38/landlord_can_anyone_suggest_a_basic_and_free/
  https://www.reddit.com/r/PropertyManagement/comments/1cc5be1/what_is_the_best_property_management_software/

### Round-1 assessment
- H1: **Medium confidence**
- H2: **Medium confidence**
- H3: **High confidence**

---

## Kill / Continue Gate (Round 1)
Continue only hypotheses that satisfy all:
1. clear buyer role,
2. recurring workflow failure,
3. measurable 30–60 day ROI,
4. feasible overlay-first MVP.

Current status:
- Continue: Logistics H1/H3, Property H3
- Continue with caution: Logistics H2, Property H1/H2
- Killed this round: none yet (insufficient falsification depth)

---

## Next Step (already queued)
1. Convert surviving hypotheses into 3–5 wedge candidates per top sector.
2. Attach scorecard pre-scores and apply hard-kill criteria.
3. Run deeper bottom-up validation pass (reviews/job-post signals) before allowing deep spend.
