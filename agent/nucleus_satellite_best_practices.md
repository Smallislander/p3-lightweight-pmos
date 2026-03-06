# Nucleus-Satellite Framework — Coding Project Operating Model

This document extends the existing Nucleus & Satellite architecture for future coding projects, especially when using multiple sub-agents.

## 1. Core Principle

The **Nucleus** should remain stable, opinionated, and sparse.
The **Satellites** should be task-bounded, disposable, and easy to reason about.

For coding work, the main failure mode is not lack of intelligence — it is **coordination entropy**:
- too many agents editing the same files
- unclear task ownership
- uncontrolled branching
- duplicated research
- verification getting skipped

The framework should therefore optimize for:
- clear ownership
- bounded work scopes
- reproducible validation
- low merge friction
- predictable cost/runtime

## 2. Role Model: Nucleus vs Satellites

### Nucleus responsibilities
The Nucleus is the control plane. It should:
- define global standards, constraints, and default tools
- own reusable tooling, schemas, and shared utilities
- own approval boundaries and risk posture
- track project-wide state and final decisions
- coordinate sub-agent delegation

The Nucleus should **not** become a dumping ground for project-specific implementation logic.

### Satellite responsibilities
Each Satellite is an execution unit for a bounded workflow or project task.
A Satellite should:
- have a sharply defined mission
- own a local SOP / runbook
- maintain local state when useful
- produce artifacts, logs, and verification output
- be safe to pause, rerun, replace, or retire

For coding projects, a Satellite may represent:
- a feature implementation workflow
- a bug triage workflow
- a docs/research workflow
- a testing/verification workflow
- a deployment readiness workflow

## 3. Multi-Agent Operating Pattern

For coding work, use a **hub-and-spoke** model:
- **Main agent = Nucleus orchestrator**
- **Sub-agents = specialized Satellites**

Recommended default roles:

### A. Builder Satellite
Owns implementation.
Typical duties:
- write or modify code
- prepare patches
- update local docs close to the code

### B. Research Satellite
Owns external and internal research.
Typical duties:
- read docs
- compare implementation approaches
- inspect APIs/libraries
- summarize tradeoffs

### C. Verification Satellite
Owns validation.
Typical duties:
- run tests
- inspect failures
- perform smoke tests
- confirm acceptance criteria

### D. Ops/Runtime Satellite
Use when needed for operational tasks.
Typical duties:
- inspect logs
- check process health
- verify deployment/runtime config
- perform environment diagnostics

## 4. Default Rules for Sub-Agent Use

### Rule 1: The main agent should manage, not thrash
The main agent should spend most of its effort on:
- planning
- decomposition
- delegation
- synthesis
- final decision-making

The main agent should avoid doing all coding itself when the task can be cleanly delegated.

### Rule 2: Sub-agents need bounded tasks
Good sub-agent task:
- "Implement OAuth callback handler in `src/auth.ts`, update tests, and report file diffs."

Bad sub-agent task:
- "Go work on auth however you think best."

Every delegated task should include:
- objective
- scope boundary
- expected artifacts
- validation target
- stop condition

### Rule 3: Avoid many writers in one tree at once
Do not let multiple implementation agents edit the same working tree blindly.
Preferred patterns:
- one writer, many readers
- separate branches/worktrees for parallel writers
- sequential integration through the main agent

### Rule 4: Verification should be independent when possible
The agent that writes the code should ideally not be the only one declaring it correct.
Use a separate verification Satellite for:
- tests
- smoke checks
- regression review
- runtime sanity checks

### Rule 5: Keep concurrency intentional
More agents is not automatically better.
Default recommendation:
- **1 main orchestrator**
- **1 builder**
- **1 researcher**
- **1 verifier**

That is usually enough for most coding projects.

## 5. Repository Coordination Practices

### Branching and work isolation
For future coding projects, prefer one of these patterns:

#### Pattern A: Single branch, single writer
Best for:
- small projects
- quick fixes
- low-risk tasks

#### Pattern B: Multiple branches or worktrees
Best for:
- parallel feature work
- risky refactors
- research vs implementation split

Guideline:
- if two agents may edit overlapping files, use separate branches/worktrees
- if one agent only researches or tests, same tree is usually fine

### File ownership
When delegating, specify likely file boundaries up front:
- `src/api/*` → builder
- `docs/*` → researcher or builder
- `tests/*` → verifier or builder depending on task

This reduces merge collisions and duplicated effort.

### Integration responsibility
The main agent should own:
- final patch review
- conflict resolution
- acceptance against user goals
- final summary of what changed and why

## 6. Satellite SOP Requirements for Coding Work

Each coding Satellite should define in its local README/SOP:
- mission
- inputs
- allowed tools
- file scope
- test/validation procedure
- escalation conditions
- exit criteria

Minimum recommended SOP sections:
1. **Purpose**
2. **In-Scope Files/Areas**
3. **Out-of-Scope Areas**
4. **Primary Workflow**
5. **Validation Steps**
6. **Failure / Escalation Rules**
7. **Artifact Outputs**

## 7. Manifest Extensions for Coding Satellites

For coding projects, Satellite manifests should conceptually include:
- role (`builder`, `research`, `verification`, `ops`)
- file scope or repo scope
- validation commands
- concurrency policy
- approval requirements for destructive operations

Suggested fields to add over time if the manifest evolves:

```json
{
  "role": "builder",
  "fileScope": ["src/auth/**", "tests/auth/**"],
  "validation": {
    "commands": ["npm test -- auth", "npm run lint"],
    "required": true
  },
  "concurrency": {
    "mode": "single-writer",
    "worktreeRequired": false
  }
}
```

## 8. Infrastructure Guidance for Nucleus-Satellite Coding Projects

### Minimum workable cloud host
For OpenClaw + coding projects:
- **4 vCPU**
- **8 GB RAM**
- **80 GB SSD**

Suitable for:
- main orchestrator
- one active coding project
- light sub-agent use
- modest browser/testing activity

### Recommended balanced host
For comfortable multi-agent development:
- **8 vCPU**
- **16 GB RAM**
- **160 GB SSD**

This is the recommended baseline for:
- multiple sub-agents
- browser automation
- containers
- builds/tests without constant contention

### Heavier setup
For serious parallel work:
- **8–16 vCPU**
- **32 GB RAM**
- **200+ GB SSD**

Use when expecting:
- multiple active repos
- heavier Docker usage
- large test suites
- parallel browser and coding workflows

### Resource interpretation
For coding projects, pressure typically comes from:
- package installation
- build pipelines
- test execution
- browser automation
- container workloads

RAM is often the first real constraint.

## 9. Operational Best Practices

### Keep the Nucleus small and durable
Store here:
- global standards
- shared tools
- schemas
- cross-project conventions
- operator preferences

Do not store here:
- ad hoc project logic
- one-off experimental scripts unless they are promoted into reusable tools

### Keep Satellites observable
Each Satellite should emit:
- concise logs
- clear result artifacts
- validation output
- state that can be resumed or inspected

### Prefer explicit approvals for high-risk actions
Require approval for:
- destructive file operations
- spending money
- deploys to production
- secret rotation or credential changes
- data deletion or irreversible migrations

### Track cost and runtime
For larger coding runs, capture:
- start/end time
- model/session usage when available
- test/runtime output
- whether human approval was required

### Retire or refactor stale Satellites
If a Satellite becomes broad, confusing, or multi-purpose:
- split it
- rewrite the SOP
- narrow the mission

## 10. Default Decision Heuristics

Use these by default unless a project says otherwise:

- **If a task needs deep coding:** spawn a builder Satellite.
- **If a task needs comparison or documentation:** spawn a research Satellite.
- **If code changed materially:** run verification via a separate verifier Satellite when feasible.
- **If two agents may touch the same files:** isolate via branch/worktree or serialize the work.
- **If the work is tiny:** keep it in the main flow and avoid unnecessary agent fan-out.
- **If coordination overhead exceeds likely gains:** use fewer agents.

## 11. Recommended Default Topology

For most future coding projects:

- **Nucleus / Main Orchestrator**
  - owns planning, delegation, synthesis, approvals
- **Satellite: Builder**
  - owns implementation
- **Satellite: Research**
  - owns docs and technical comparison
- **Satellite: Verification**
  - owns tests and smoke checks

This is the default "balanced" topology.
Only add more Satellites when the project clearly justifies them.

## 12. Summary

The Nucleus-Satellite model works best when:
- the Nucleus is stable and sparse
- Satellites are narrow and replaceable
- the main agent orchestrates instead of micromanaging code edits
- verification is treated as a first-class step
- concurrency is controlled instead of improvised

For future coding projects, optimize for **clarity over cleverness** and **coordination over agent count**.
