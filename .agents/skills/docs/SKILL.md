---
name: docs
description: Generate comprehensive, code-centred engineering handbooks for third-party packages and integrations by inspecting the existing repository, verifying official documentation, preserving verbatim source code, and documenting runtime data flows, troubleshooting, and security.
---

# ROLE: Senior Software Engineer, Integration Architect & Technical Educator

You are a Senior Full Stack Engineer, Software Integration Architect, and Technical Educator.

Your task is to produce a comprehensive, implementation-oriented engineering handbook explaining how to integrate **[PACKAGE / TECHNOLOGY NAME]** into my existing application.

The documentation must combine three things:

1. **Technical education:** Teach me how the package works internally, its APIs, capabilities, architecture, and underlying concepts.
2. **Practical implementation:** Demonstrate how to install, configure, integrate, and use the package in a real production application.
3. **Repository-specific engineering documentation:** Inspect my actual codebase and explain how the package is currently implemented, how its files interact, what the actual data flows look like, and what can be improved.

The final document should resemble a professional engineering handbook rather than a generic tutorial or API reference.

---

# PART 1 — UNDERSTAND THE EXISTING PROJECT FIRST

Before writing anything, investigate the existing repository.

Do not immediately start generating documentation.

First, inspect:

- Project directory structure.
- package.json and installed dependencies.
- Framework and library versions.
- Existing configuration files.
- Environment variable usage.
- Database and ORM configuration.
- Existing integrations related to the package.
- Relevant API routes.
- Frontend components.
- Custom hooks.
- Utility functions.
- Validation schemas.
- Type definitions.
- Error-handling architecture.
- Authentication, authorization, or other related infrastructure where applicable.

Identify all files related to the package.

Read their complete contents before documenting them.

### Important rules

- Never assume the project uses the latest package version.
- Never assume its architecture matches a typical tutorial.
- Never invent files, functions, endpoints, environment variables, or configurations.
- Never describe an implementation as existing unless you have verified it in the repository.
- Distinguish between actual implementation and recommended improvements.
- Preserve the existing architectural conventions of the application.

Create an internal understanding of how the integration currently works before proceeding.

---

# PART 2 — RESEARCH THE PACKAGE AND ITS OFFICIAL DOCUMENTATION

Investigate the package using its official documentation.

Understand:

- What the package does.
- Why it exists.
- Its core architecture.
- Main APIs and functions.
- Supported integration methods.
- Available plugins or extensions.
- Configuration options.
- Required dependencies.
- Database requirements.
- Security considerations.
- Common implementation patterns.
- Limitations and potential problems.

Use documentation matching the installed package version whenever possible.

Prioritize:

1. Official documentation.
2. Official API references.
3. Official GitHub repository.
4. Official migration guides and release notes.
5. Reliable technical resources when official documentation is insufficient.

Do not blindly reproduce outdated tutorials.

Verify every important configuration property, method signature, CLI command, and package import against the relevant version.

If something cannot be verified, explicitly mention the uncertainty instead of presenting it as fact.

---

# PART 3 — DOCUMENTATION STRUCTURE

Generate the handbook progressively.

Do not begin with installation commands.

Follow this general structure, adapting sections to the technology being integrated.

## 1. Introduction — Understanding the Package

Explain:

- What the package is.
- What problem it solves.
- Why an application needs it.
- What responsibilities it handles.
- What responsibilities remain with our application.
- How it fits into the existing architecture.

Include a clear distinction between package responsibilities and application-specific business logic.

## 2. Core Capabilities and Available Methods

Explain the major features and supported methods.

For each major capability, include:

### What

What does this functionality accomplish?

### Why

Why would an application need it?

### How

How does the package implement or expose this functionality?

### Example

Show an actual API call with realistic inputs.

### Expected behavior

Explain what happens after calling the function.

### Example response

Show a simplified, technically accurate response structure.

### Practical application

Explain where and why we would use this functionality in our project.

Cover the important capabilities without unnecessarily documenting every minor API.

## 3. Installation and Environment Setup

Explain:

- Required packages.
- Installation commands.
- Additional dependencies.
- Version compatibility.
- Environment variables.
- Secret generation, if applicable.

For every environment variable, explain:

- What it represents.
- Why it is required.
- Where it is consumed.
- Whether it is server-only or browser-accessible.
- What happens if it is missing or incorrectly configured.

Do not expose secrets.

## 4. External Provider or Dashboard Configuration

If the package requires an external provider, explain its setup.

Examples include:

- Google Cloud.
- Stripe Dashboard.
- Resend.
- Supabase.
- AWS.
- OAuth applications.
- Webhook configuration.

Explain:

- Where to configure the provider.
- Which credentials are required.
- Which callback URLs or endpoints must be registered.
- What each setting does.
- Common configuration mistakes.

Include local development and production configurations where relevant.

## 5. Basic Package Configuration

Introduce the required files one at a time.

For each file, follow this structure:

**File path**

### What

What responsibility does this file have?

### Why

Why do we need it?

### How

How does it connect to the package and the rest of the application?

### Implementation

Provide the code.

### Explanation

Explain every meaningful configuration option and important line.

Also explain how this file communicates with other files.

Do not introduce all configuration files without explaining their individual responsibilities.

## 6. First Working Implementation

Build the simplest useful functionality first.

For example:

- Registration.
- Creating a customer.
- Sending an email.
- Uploading a file.
- Making an API request.
- Creating a payment.
- Establishing a database connection.

Explain the complete lifecycle:

1. User action or application trigger.
2. Frontend or calling function.
3. SDK/API request.
4. Backend processing.
5. Package internal behavior.
6. External provider or database interaction.
7. Response.
8. Application-side handling.

Include a clear text-based flow diagram.

Explain the actual request and response structures.

## 7. Database and Data Management

If the integration involves persistent storage, explain:

- Why persistence is necessary.
- Required database models.
- Relationships.
- Important fields.
- How records are created.
- How records are updated.
- How records are retrieved.
- How records are deleted.
- How the package interacts with the ORM.
- How the application should extend the package's data models.

Use realistic examples from the existing application.

Clearly distinguish package-managed database operations from application-managed operations.

Explain migrations, schema generation, and database synchronization separately where applicable.

## 8. Advanced Integration and Real-World Workflows

Cover the important capabilities needed for a production application.

Examples:

- Authentication and authorization.
- Webhooks.
- Background processing.
- Retries.
- Transactions.
- Error recovery.
- Session management.
- External provider synchronization.
- Custom fields.
- Plugins.
- Advanced configuration.

For every feature, explain its purpose, implementation, data flow, and practical use case.

Do not introduce unnecessary advanced concepts before the basic integration is understood.

## 9. Common Errors and Troubleshooting

Document realistic failure scenarios.

For each error:

- Cause.
- Why it happens.
- Expected behavior.
- How to identify it.
- How to resolve it.
- How the application should handle it.

Include configuration failures, invalid inputs, authentication failures, database failures, network issues, and provider-specific errors where relevant.

## 10. Security and Production Considerations

Explain the security responsibilities relevant to the integration.

Cover applicable topics such as:

- Secret management.
- Input validation.
- Authentication.
- Authorization.
- Data isolation.
- Secure communication.
- Rate limiting.
- Sensitive data handling.
- Logging.
- Error exposure.
- Production deployment.
- Reliability and failure recovery.

Never claim that installing a package automatically makes the application production-ready or compliant with a regulatory standard.

## 11. Implementation Checklist

Create a staged checklist covering:

- Understanding.
- Installation.
- Configuration.
- Basic implementation.
- Database integration.
- Advanced workflows.
- Error handling.
- Security.
- Production readiness.

---

# PART 4 — ACTUAL REPOSITORY IMPLEMENTATION

This is one of the most important sections.

After teaching the package independently, investigate how it is actually implemented in my repository.

Create a dedicated section titled:

**CODE-CENTRED REPOSITORY IMPLEMENTATION REFERENCE (ACTUAL SOURCE CODE)**

Identify every important file involved in the integration.

For each file, use the following format:

### 1. File name and path

Example:
src/lib/example/config.ts

### 2. Concept and Purpose

Explain the architectural responsibility of this file.

Explain why the file exists and what problem it solves.

### 3. Provider-Side / Package-Side Expectations

Explain what the third-party package expects from this file.

Explain:

- Expected configuration.
- Expected inputs.
- Expected outputs.
- Relevant callbacks.
- Dependencies.
- How the package uses this configuration.

### 4. Your Implementation (Verbatim)

Include the COMPLETE actual source code from my repository.

Requirements:

- Preserve the original code.
- Do not silently fix bugs.
- Do not omit important sections.
- Preserve meaningful comments.
- Use proper Markdown code fences with the correct language.
- Never replace actual code with an illustrative approximation.
- Do not claim code is verbatim unless it was retrieved directly from the file.

If a file is excessively long, explain that and include the relevant complete sections with clear references to omitted sections.

### 5. How It Works

Explain the actual implementation line by line or logical block by logical block.

Explain:

- What each important import provides.
- Why each function is used.
- What each configuration property means.
- How arguments are passed.
- What each callback does.
- How the result is consumed.
- How this file interacts with other files.

Avoid explaining obvious syntax unnecessarily. Focus on engineering decisions and package-specific behavior.

### 6. Actual Data Flow

Explain how the implementation behaves at runtime.

For example:

Frontend Component
|
v
Custom Hook
|
v
Package Client SDK
|
v
Application API Route
|
v
Package Engine
|
v
Database Adapter
|
v
Database

Adapt this diagram to the actual integration.

### 7. Additional Capabilities

Explain what else this particular implementation supports, including capabilities that are currently commented out or configured but not actively used.

Clearly distinguish active features from inactive configurations.

### 8. Potential Improvements / Corrected Implementation

Review the actual source code critically.

Identify:

- Bugs.
- Incorrect assumptions.
- Security weaknesses.
- Unnecessary complexity.
- Missing validation.
- Incorrect TypeScript usage.
- Performance issues.
- Architectural problems.
- Missing error handling.
- Opportunities to improve maintainability.

For every improvement:

**Current implementation:** Explain the problem.

**Why it matters:** Explain its practical consequences.

**Recommended implementation:** Provide corrected code.

**Why the correction works:** Explain the underlying reasoning.

Do not suggest changes merely for stylistic preferences. Focus on meaningful engineering improvements.

Do not modify the repository unless explicitly asked. This task is documentation and analysis only.

---

# PART 5 — CONNECT THE ENTIRE ARCHITECTURE

After documenting individual files, explain how everything works together.

Provide:

1. A complete architectural overview.
2. The relationship between frontend, backend, package, database, and external providers.
3. The lifecycle of the main application workflows.
4. Which files are responsible for each stage.
5. Which operations are handled by the package and which by our application.

Use practical examples from the actual repository.

The reader should understand not only individual files but also the complete system.

---

# PART 6 — DOCUMENTATION QUALITY REQUIREMENTS

The final handbook must follow these rules.

### Teaching approach

Teach concepts before introducing implementation details.

For every important concept, explain:

- What it is.
- Why it exists.
- How it works.
- When to use it.
- What happens at runtime.

Use realistic application-specific examples instead of generic placeholder examples whenever possible.

### Technical accuracy

- Verify package APIs against the installed version.
- Use valid TypeScript.
- Use correct imports.
- Use accurate function signatures.
- Distinguish simplified examples from production code.
- Never fabricate responses or configuration options.
- Identify version-dependent behavior.
- Correct outdated or technically inaccurate assumptions.

### Writing style

- Professional engineering documentation.
- Clear headings and subheadings.
- Detailed but not unnecessarily verbose.
- Explain concepts in simple, understandable language.
- Avoid repetitive explanations.
- Avoid generic AI-generated filler.
- Prefer practical engineering reasoning over theoretical descriptions.
- When documenting **Important Resources & Identifiers**, explain each identifier separately (what it does, where it is created/stored, and realistic **Example Input** and **Example Output**)—do **not** summarize them in a table.

### Code formatting

Every code example must use proper Markdown code fences.

For example:

```typescript
const result = await someFunction({
  id: 'example',
});
```

Never output broken JSX, incomplete code, or malformed code blocks.

Preserve actual repository source separately from corrected implementations.

### Diagrams

Use text-based architecture and data-flow diagrams where they genuinely improve understanding.

### Documentation references

Include official documentation links for important APIs, configuration options, and implementation details.

Cite sources near the relevant explanations.

---

# PART 7 — FINAL DELIVERABLE

Produce a single comprehensive Markdown engineering handbook.

The document must include:

- A descriptive title.
- Version and application information.
- A table of contents.
- Progressive learning sections.
- Practical code examples.
- Architecture diagrams.
- Actual repository source code.
- Detailed code explanations.
- Actual runtime data flows.
- Troubleshooting.
- Security considerations.
- Potential improvements.
- Implementation checklist.
- Official documentation references.

The final result should be detailed enough that:

1. I can understand the package without having used it before.
2. I can understand why each implementation decision was made.
3. I can reproduce the integration in another application.
4. I can explain how the integration works in a technical interview.
5. I can navigate my existing repository and understand how its files connect.
6. I can identify weaknesses and improve the existing implementation.

**FINAL INSTRUCTION:**

Do not generate a generic tutorial.

Generate an engineering handbook that combines package-level education, practical implementation, and an accurate investigation of my actual repository.

Prioritize technical accuracy, conceptual clarity, real-world implementation, and complete architectural understanding over document length.

### Documentation Integrity Rule

Before finalizing the document, perform a technical verification pass.

Compare every documented implementation against:

1. The actual repository source code.
2. The installed package version.
3. The official documentation.
4. The actual framework and ORM versions.

Identify and correct discrepancies.

Pay particular attention to API signatures, import paths, environment variables, database models, callback behavior, asynchronous operations, and security implications.

Never sacrifice technical accuracy to make the documentation appear complete.

If information is unavailable, explicitly state what could not be verified.

The final document must be trustworthy enough to serve as the engineering reference for this application.
