import { NextRequest, NextResponse } from 'next/server'

// In-memory storage for demo purposes
// In a real application, you would use a database
let projects: Array<{
  id: string
  name: string
  description: string
  createdAt: string
  files?: Array<{ name: string; content: string; type: string }>
}> = [
  {
    id: '1',
    name: 'Sample Project',
    description: 'A sample project to get you started',
    createdAt: new Date().toISOString(),
    files: []
  }
]

export async function GET() {
  return NextResponse.json({ 
    projects,
    success: true 
  })
}

export async function POST(request: NextRequest) {
  try {
    const { name, description, files } = await request.json()

    if (!name) {
      return NextResponse.json(
        { error: 'Project name is required' },
        { status: 400 }
      )
    }

    const newProject = {
      id: Date.now().toString(),
      name,
      description: description || '',
      createdAt: new Date().toISOString(),
      files: files || []
    }

    projects.push(newProject)

    return NextResponse.json({ 
      project: newProject,
      success: true 
    })
  } catch (error) {
    console.error('Projects API error:', error)
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, name, description, files } = await request.json()

    const projectIndex = projects.findIndex(p => p.id === id)
    if (projectIndex === -1) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    projects[projectIndex] = {
      ...projects[projectIndex],
      name: name || projects[projectIndex].name,
      description: description !== undefined ? description : projects[projectIndex].description,
      files: files || projects[projectIndex].files
    }

    return NextResponse.json({ 
      project: projects[projectIndex],
      success: true 
    })
  } catch (error) {
    console.error('Projects API error:', error)
    return NextResponse.json(
      { error: 'Failed to update project' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Project ID is required' },
        { status: 400 }
      )
    }

    const projectIndex = projects.findIndex(p => p.id === id)
    if (projectIndex === -1) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    projects.splice(projectIndex, 1)

    return NextResponse.json({ 
      success: true 
    })
  } catch (error) {
    console.error('Projects API error:', error)
    return NextResponse.json(
      { error: 'Failed to delete project' },
      { status: 500 }
    )
  }
}