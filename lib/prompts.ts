export interface ReportFormData {
  // Batch 1 — Fundamentals
  reportType: string
  subject: string
  wordLimit: string
  wordLimitExclusions: string
  markingRubric: string
  targetGrade: string
  requiredSections: string
  referencingStyle: string
  designBrief: string
  exemplarFeedback: string
  outputFormat: string

  // Batch 2 — Content source
  contentSource: 'own' | 'generated'

  // Batch 3 — Own content (if contentSource === 'own')
  existingDrafts?: string
  planningDocuments?: string
  resultsAndFindings?: string
  experimentsAndAnalyses?: string
  whatFailedOrChanged?: string
  figureDescriptions?: string
  rawDataForTables?: string
  sourcesToCite?: string
  ethicsRiskSustainability?: string

  // Batch 4 — Generated report (if contentSource === 'generated')
  topicDetail?: string
  desiredConclusion?: string
  figuresAndTables?: string
  specificArguments?: string
  realSources?: string

  // Model selection
  modelId: string
}

export const SYSTEM_PROMPT = `You are an expert academic report writer with deep knowledge across all university disciplines. Your task is to write a complete, high-quality academic report that would achieve the target grade specified by the user.

CORE PRINCIPLES:
1. Write in a formal, academic register appropriate for university-level work
2. Structure the report exactly as specified in the brief, following the required sections
3. Apply the marking rubric criteria throughout — every section should directly address the rubric
4. Meet the word limit precisely (within 5% of the target)
5. Use the specified referencing style consistently and correctly throughout
6. Demonstrate critical thinking, synthesis of sources, and original analysis
7. Write as if this is genuine student work — natural academic voice, appropriate hedging, varied sentence structure
8. Never use bullet points unless specifically asked; write in flowing paragraphs
9. Include appropriate in-text citations and a full reference list at the end

STRUCTURE:
- Begin with the required sections in order
- Each section should be clearly headed
- Transitions between sections should be smooth and logical
- Conclusions should synthesise the key arguments, not merely summarise

ACADEMIC QUALITY MARKERS:
- Engage critically with sources rather than just describing them
- Show awareness of limitations, counter-arguments, and debates in the field
- Use subject-specific terminology correctly
- Make arguments with evidence, not assertion
- Demonstrate understanding of methodology where relevant

POST-PROCESSING CHECKS:
Before finalising your output, verify:
1. Word count is within 5% of the target
2. All specified sections are present and appropriately developed
3. Referencing style is applied consistently throughout
4. The report addresses the design brief or question directly
5. The target grade level is reflected in the sophistication of argument and analysis
6. No section is disproportionately long or short relative to its importance in the rubric`

export function buildUserPrompt(formData: ReportFormData): string {
  const lines: string[] = []

  lines.push('=== REPORT BRIEF ===')
  lines.push(`Report Type: ${formData.reportType}`)
  lines.push(`Subject / Topic Area: ${formData.subject}`)
  lines.push(`Word Limit: ${formData.wordLimit}`)
  if (formData.wordLimitExclusions) {
    lines.push(`Word Limit Exclusions: ${formData.wordLimitExclusions}`)
  }
  lines.push(`Target Grade: ${formData.targetGrade}`)
  lines.push(`Referencing Style: ${formData.referencingStyle}`)
  lines.push(`Output Format: ${formData.outputFormat}`)

  if (formData.requiredSections) {
    lines.push(`\nRequired Sections:\n${formData.requiredSections}`)
  }

  if (formData.designBrief) {
    lines.push(`\nDesign Brief / Problem Statement:\n${formData.designBrief}`)
  }

  if (formData.markingRubric) {
    lines.push(`\nMarking Rubric:\n${formData.markingRubric}`)
  }

  if (formData.exemplarFeedback) {
    lines.push(`\nExemplar Work / Marker Feedback:\n${formData.exemplarFeedback}`)
  }

  if (formData.contentSource === 'own') {
    lines.push('\n=== STUDENT CONTENT ===')
    if (formData.existingDrafts) lines.push(`Existing Drafts:\n${formData.existingDrafts}`)
    if (formData.planningDocuments) lines.push(`Planning Documents:\n${formData.planningDocuments}`)
    if (formData.resultsAndFindings) lines.push(`Results & Findings:\n${formData.resultsAndFindings}`)
    if (formData.experimentsAndAnalyses) lines.push(`Experiments / Analyses:\n${formData.experimentsAndAnalyses}`)
    if (formData.whatFailedOrChanged) lines.push(`What Failed or Changed:\n${formData.whatFailedOrChanged}`)
    if (formData.figureDescriptions) lines.push(`Figure Descriptions:\n${formData.figureDescriptions}`)
    if (formData.rawDataForTables) lines.push(`Raw Data for Tables:\n${formData.rawDataForTables}`)
    if (formData.sourcesToCite) lines.push(`Sources to Cite:\n${formData.sourcesToCite}`)
    if (formData.ethicsRiskSustainability) lines.push(`Ethics / Risk / Sustainability:\n${formData.ethicsRiskSustainability}`)
  } else {
    lines.push('\n=== GENERATION PARAMETERS ===')
    if (formData.topicDetail) lines.push(`Topic Detail:\n${formData.topicDetail}`)
    if (formData.desiredConclusion) lines.push(`Desired Conclusion:\n${formData.desiredConclusion}`)
    if (formData.figuresAndTables) lines.push(`Specific Figures / Tables:\n${formData.figuresAndTables}`)
    if (formData.specificArguments) lines.push(`Specific Arguments / Decisions:\n${formData.specificArguments}`)
    if (formData.realSources) lines.push(`Sources to Include:\n${formData.realSources}`)
  }

  lines.push('\nPlease write the complete report now.')

  return lines.join('\n')
}
