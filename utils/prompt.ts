import _ from 'lodash'

export function buildPrompt(oldCode: string, newCode: string) {
	const trimmedOld = _.trim(oldCode)
	const trimmedNew = _.trim(newCode)
	return `You are an expert AI code reviewer. Compare the two code versions like an advanced git diff with reasoning. 
Identify the exact changes (line shifts, logic alterations, additions, deletions). 
Highlight missing parts, subtle modifications, and potential issues introduced. 
Return only the core differences in concise bullet points, focusing on what changed and why it matters.

--- OLD CODE ---
${trimmedOld}

--- NEW CODE ---
${trimmedNew}`
}
