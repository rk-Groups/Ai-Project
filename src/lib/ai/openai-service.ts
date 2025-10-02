import { OpenAI } from 'openai'

// Get AI provider from environment
const AI_PROVIDER = process.env.AI_PROVIDER || 'ollama'

// Initialize OpenAI-compatible client (works with Ollama too!)
const client = new OpenAI({
  apiKey: AI_PROVIDER === 'ollama' ? 'ollama' : process.env.OPENAI_API_KEY,
  baseURL: AI_PROVIDER === 'ollama' 
    ? (process.env.OLLAMA_BASE_URL || 'http://localhost:11434/v1')
    : undefined,
})

// Get model based on provider
const getModel = () => {
  if (AI_PROVIDER === 'ollama') {
    return process.env.OLLAMA_MODEL || 'llama3.2'
  }
  return process.env.OPENAI_MODEL || 'gpt-4-turbo-preview'
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export interface ProjectContext {
  id: string
  name: string
  description: string
  files?: Array<{ name: string; content: string }>
  metadata?: Record<string, any>
}

/**
 * Get AI response for a chat message with project context
 */
export async function getAIResponse(
  userMessage: string,
  projectContext?: ProjectContext,
  conversationHistory: ChatMessage[] = []
): Promise<string> {
  try {
    // Build system message with project context
    const systemMessage = buildSystemMessage(projectContext)
    
    // Prepare messages for OpenAI
    const messages: ChatMessage[] = [
      { role: 'system', content: systemMessage },
      ...conversationHistory.slice(-10), // Keep last 10 messages for context
      { role: 'user', content: userMessage },
    ]

    const response = await client.chat.completions.create({
      model: getModel(),
      messages: messages as any,
      temperature: 0.7,
      max_tokens: 1000,
    })

    return response.choices[0]?.message?.content || 'I apologize, but I could not generate a response.'
  } catch (error) {
    console.error('OpenAI API Error:', error)
    throw new Error('Failed to get AI response')
  }
}

/**
 * Build system message with project context
 */
function buildSystemMessage(projectContext?: ProjectContext): string {
  let systemMessage = `You are an intelligent project management assistant. You help users:
- Plan and organize projects
- Break down tasks into manageable steps
- Provide insights and suggestions
- Answer questions about their projects
- Generate reports and analytics

You are helpful, professional, and focused on delivering actionable advice.`

  if (projectContext) {
    systemMessage += `\n\nCurrent Project Context:
- Project Name: ${projectContext.name}
- Description: ${projectContext.description}
- Project ID: ${projectContext.id}`

    if (projectContext.files && projectContext.files.length > 0) {
      systemMessage += `\n- Files: ${projectContext.files.map(f => f.name).join(', ')}`
    }

    if (projectContext.metadata) {
      systemMessage += `\n- Additional Context: ${JSON.stringify(projectContext.metadata, null, 2)}`
    }
  }

  return systemMessage
}

/**
 * Generate project inception plan using AI
 */
export async function generateProjectPlan(
  projectIdea: string,
  additionalContext?: string
): Promise<{
  name: string
  description: string
  tasks: Array<{ title: string; description: string; priority: string }>
  recommendations: string[]
}> {
  try {
    const prompt = `Based on this project idea: "${projectIdea}"${
      additionalContext ? `\n\nAdditional context: ${additionalContext}` : ''
    }

Please provide a structured project plan with:
1. A clear project name
2. A comprehensive description
3. 5-7 main tasks to accomplish this project
4. 3-5 recommendations for success

Format your response as JSON with this structure:
{
  "name": "Project Name",
  "description": "Detailed description",
  "tasks": [
    {"title": "Task title", "description": "Task details", "priority": "high|medium|low"}
  ],
  "recommendations": ["Recommendation 1", "Recommendation 2"]
}`

    const response = await client.chat.completions.create({
      model: getModel(),
      messages: [
        {
          role: 'system',
          content: 'You are a project planning expert. Provide detailed, actionable project plans in JSON format.',
        },
        { role: 'user', content: prompt },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.8,
    })

    const content = response.choices[0]?.message?.content
    if (!content) throw new Error('No response from AI')

    return JSON.parse(content)
  } catch (error) {
    console.error('Project plan generation error:', error)
    throw new Error('Failed to generate project plan')
  }
}

/**
 * Break down a task into subtasks using AI
 */
export async function breakDownTask(
  taskDescription: string,
  projectContext?: string
): Promise<Array<{ title: string; description: string; estimatedHours?: number }>> {
  try {
    const prompt = `Break down this task into smaller, actionable subtasks: "${taskDescription}"${
      projectContext ? `\n\nProject context: ${projectContext}` : ''
    }

Provide 3-6 specific subtasks that together complete the main task.

Format as JSON:
{
  "subtasks": [
    {"title": "Subtask title", "description": "What to do", "estimatedHours": 2}
  ]
}`

    const response = await client.chat.completions.create({
      model: getModel(),
      messages: [
        {
          role: 'system',
          content: 'You are a task planning expert. Break down tasks into clear, actionable subtasks.',
        },
        { role: 'user', content: prompt },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    })

    const content = response.choices[0]?.message?.content
    if (!content) throw new Error('No response from AI')

    const parsed = JSON.parse(content)
    return parsed.subtasks || []
  } catch (error) {
    console.error('Task breakdown error:', error)
    throw new Error('Failed to break down task')
  }
}

/**
 * Analyze project and generate insights
 */
export async function generateProjectInsights(
  projectContext: ProjectContext,
  tasks?: Array<{ title: string; status: string; priority: string }>
): Promise<{
  summary: string
  risks: string[]
  suggestions: string[]
  nextSteps: string[]
}> {
  try {
    const prompt = `Analyze this project and provide insights:

Project: ${projectContext.name}
Description: ${projectContext.description}
${tasks ? `\nTasks (${tasks.length} total):
${tasks.map(t => `- [${t.status}] ${t.title} (${t.priority} priority)`).join('\n')}` : ''}

Provide:
1. A brief summary of the project status
2. 2-3 potential risks or challenges
3. 3-4 actionable suggestions for improvement
4. 3 recommended next steps

Format as JSON:
{
  "summary": "Status summary",
  "risks": ["Risk 1", "Risk 2"],
  "suggestions": ["Suggestion 1", "Suggestion 2"],
  "nextSteps": ["Step 1", "Step 2"]
}`

    const response = await client.chat.completions.create({
      model: getModel(),
      messages: [
        {
          role: 'system',
          content: 'You are a project analysis expert. Provide insightful, actionable recommendations.',
        },
        { role: 'user', content: prompt },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    })

    const content = response.choices[0]?.message?.content
    if (!content) throw new Error('No response from AI')

    return JSON.parse(content)
  } catch (error) {
    console.error('Insights generation error:', error)
    throw new Error('Failed to generate insights')
  }
}