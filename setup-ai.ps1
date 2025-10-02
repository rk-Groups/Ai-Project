# AI Project Setup Script

Write-Host "🚀 Starting AI-Centric Project Setup..." -ForegroundColor Cyan

# Check if Docker is running
Write-Host "`n1️⃣ Checking Docker..." -ForegroundColor Yellow
$dockerRunning = docker ps 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Docker is not running. Please start Docker Desktop first." -ForegroundColor Red
    exit 1
}
Write-Host "✅ Docker is running" -ForegroundColor Green

# Start Ollama container
Write-Host "`n2️⃣ Starting Ollama AI container..." -ForegroundColor Yellow
docker-compose up -d ollama
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Ollama container started" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to start Ollama" -ForegroundColor Red
    exit 1
}

# Wait for Ollama to be ready
Write-Host "`n3️⃣ Waiting for Ollama to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Pull the AI model
Write-Host "`n4️⃣ Pulling Llama 3.2 model (this may take a few minutes)..." -ForegroundColor Yellow
docker exec ai-project-ollama ollama pull llama3.2
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Llama 3.2 model ready" -ForegroundColor Green
} else {
    Write-Host "⚠️  Model pull may have failed, but continuing..." -ForegroundColor Yellow
}

# Start Open WebUI (optional)
Write-Host "`n5️⃣ Starting Open WebUI (optional management interface)..." -ForegroundColor Yellow
docker-compose up -d open-webui
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Open WebUI started at http://localhost:3001" -ForegroundColor Green
} else {
    Write-Host "⚠️  Open WebUI failed to start (optional)" -ForegroundColor Yellow
}

# Check if .env.local exists
Write-Host "`n6️⃣ Checking environment configuration..." -ForegroundColor Yellow
if (!(Test-Path ".env.local")) {
    Copy-Item ".env.example" ".env.local"
    Write-Host "✅ Created .env.local from .env.example" -ForegroundColor Green
} else {
    Write-Host "✅ .env.local already exists" -ForegroundColor Green
}

Write-Host "`n✨ Setup Complete! ✨" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "  1. Run: npm run dev" -ForegroundColor White
Write-Host "  2. Open: http://localhost:3000" -ForegroundColor White
Write-Host "  3. Optional WebUI: http://localhost:3001" -ForegroundColor White
Write-Host "`nTo stop AI services: docker-compose down" -ForegroundColor Yellow
Write-Host "To view logs: docker-compose logs -f ollama" -ForegroundColor Yellow