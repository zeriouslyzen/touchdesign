# ICEBURG Web Deployment Guide

## Overview

ICEBURG can be deployed as a web service, allowing remote users to generate applications through a web browser interface. This enables distributed app generation without requiring local ICEBURG installation.

## Web Interface Architecture

### Core Components

- **FastAPI Backend**: RESTful API for app generation requests
- **WebSocket Support**: Real-time status updates and progress tracking
- **Background Task Processing**: Asynchronous app generation with job queuing
- **File Management**: Secure temporary file handling and cleanup
- **Download System**: ZIP package generation for generated applications

### Security Features

- **CORS Configuration**: Configurable cross-origin resource sharing
- **Job Isolation**: Separate working directories for each generation job
- **Automatic Cleanup**: Temporary files and directories are automatically removed
- **Resource Limits**: Configurable limits on concurrent jobs and file sizes

## Deployment Options

### Local Development Server

```bash
# Install dependencies
pip install -r web/requirements.txt

# Start development server
python web/iceburg_web_interface.py
```

The web interface will be available at `http://localhost:8000`

### Production Deployment

#### Docker Deployment

```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY . /app

RUN pip install -r web/requirements.txt

EXPOSE 8000
CMD ["python", "web/iceburg_web_interface.py"]
```

#### Cloud Deployment

**AWS EC2:**
```bash
# Install dependencies
sudo apt update
sudo apt install python3-pip
pip3 install -r web/requirements.txt

# Configure nginx reverse proxy
sudo apt install nginx
# Configure nginx.conf for reverse proxy to port 8000

# Start with systemd
sudo systemctl enable iceburg-web
sudo systemctl start iceburg-web
```

**Google Cloud Platform:**
```bash
# Deploy to App Engine
gcloud app deploy web/app.yaml

# Or use Cloud Run
gcloud run deploy iceburg-web --source . --platform managed
```

**Azure:**
```bash
# Deploy to Azure App Service
az webapp up --name iceburg-web --resource-group myResourceGroup
```

## API Endpoints

### Application Generation

**POST /api/generate**
- **Description**: Start a new app generation job
- **Request Body**: JSON with app description, type, framework, features
- **Response**: Job ID and initial status

**GET /api/status/{job_id}**
- **Description**: Get current status of a generation job
- **Response**: Job status, progress percentage, current message

**GET /api/download/{job_id}**
- **Description**: Download generated application as ZIP file
- **Response**: Binary file download

### Job Management

**GET /api/jobs**
- **Description**: List all generation jobs
- **Response**: Array of job summaries with status and metadata

**DELETE /api/jobs/{job_id}**
- **Description**: Delete a job and its associated files
- **Response**: Confirmation message

**GET /api/health**
- **Description**: Health check endpoint
- **Response**: Service status and metrics

## Configuration

### Environment Variables

```bash
# Server configuration
ICEBURG_HOST=0.0.0.0
ICEBURG_PORT=8000
ICEBURG_WORKERS=4

# Security
ICEBURG_CORS_ORIGINS=*
ICEBURG_MAX_JOBS=10
ICEBURG_MAX_FILE_SIZE=100MB

# Storage
ICEBURG_TEMP_DIR=/tmp/iceburg
ICEBURG_CLEANUP_INTERVAL=3600

# ICEBURG specific
ICEBURG_VERBOSE=true
ICEBURG_RED_TEAM_ENABLED=true
ICEBURG_REVIEW_GATE_ENABLED=true
```

### Nginx Configuration

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    location /static/ {
        alias /path/to/iceburg/web/static/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## Usage Examples

### Web Interface Usage

1. **Navigate to Web Interface**: Open browser to deployed URL
2. **Describe Application**: Enter detailed description of desired app
3. **Select Options**: Choose app type, framework, and features
4. **Submit Request**: Click generate button to start process
5. **Monitor Progress**: Watch real-time status updates
6. **Download Result**: Download generated application when complete

### API Usage

**Start Generation Job:**
```bash
curl -X POST "https://your-domain.com/api/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "I want a VS Code IDE with Monaco editor",
    "app_type": "desktop",
    "framework": "swiftui",
    "features": ["monaco-editor", "file-explorer", "terminal"],
    "platform": "macos"
  }'
```

**Check Job Status:**
```bash
curl "https://your-domain.com/api/status/job_20241201_143022_1234"
```

**Download Generated App:**
```bash
curl -O "https://your-domain.com/api/download/job_20241201_143022_1234"
```

## Security Considerations

### Access Control

- **Authentication**: Implement user authentication for production use
- **Rate Limiting**: Configure request rate limits to prevent abuse
- **Resource Quotas**: Set limits on job duration and file sizes
- **Input Validation**: Sanitize all user inputs to prevent injection attacks

### Data Protection

- **Temporary Files**: Secure handling of temporary generation files
- **Cleanup Policies**: Automatic removal of old jobs and files
- **Encryption**: Encrypt sensitive data in transit and at rest
- **Audit Logging**: Log all generation requests and outcomes

### Network Security

- **HTTPS**: Always use HTTPS in production
- **Firewall Rules**: Restrict access to necessary ports only
- **VPN Access**: Consider VPN for internal deployments
- **DDoS Protection**: Implement protection against distributed attacks

## Monitoring and Maintenance

### Health Monitoring

- **Service Health**: Regular health checks via `/api/health`
- **Resource Usage**: Monitor CPU, memory, and disk usage
- **Job Queue**: Track active and queued generation jobs
- **Error Rates**: Monitor failed generations and error patterns

### Maintenance Tasks

- **Log Rotation**: Configure log file rotation and archival
- **Database Cleanup**: Regular cleanup of old job records
- **Security Updates**: Keep dependencies and system updated
- **Backup Procedures**: Regular backup of configuration and data

### Performance Optimization

- **Caching**: Implement caching for static assets and common requests
- **Load Balancing**: Distribute load across multiple server instances
- **Resource Scaling**: Auto-scaling based on demand
- **CDN Integration**: Use CDN for static file delivery

## Troubleshooting

### Common Issues

**Generation Jobs Failing:**
- Check ICEBURG agent logs for detailed error messages
- Verify all dependencies are installed correctly
- Ensure sufficient disk space and memory available
- Check network connectivity for external dependencies

**Web Interface Not Loading:**
- Verify FastAPI server is running on correct port
- Check nginx configuration and proxy settings
- Ensure static files are properly served
- Verify CORS settings for cross-origin requests

**Download Issues:**
- Check file permissions on generated applications
- Verify ZIP creation process is working correctly
- Ensure sufficient disk space for temporary files
- Check network timeouts for large file downloads

### Debug Mode

Enable debug logging for detailed troubleshooting:

```bash
export ICEBURG_DEBUG=true
export ICEBURG_VERBOSE=true
python web/iceburg_web_interface.py
```

## Future Enhancements

### Planned Features

- **User Authentication**: Multi-user support with authentication
- **Project Management**: Save and manage multiple app projects
- **Collaboration**: Real-time collaborative app development
- **Version Control**: Git integration for generated applications
- **Advanced Analytics**: Detailed usage and performance analytics

### Integration Options

- **CI/CD Integration**: Automated deployment pipelines
- **Cloud Storage**: Integration with AWS S3, Google Cloud Storage
- **Container Registry**: Docker image generation and deployment
- **Mobile Deployment**: Direct deployment to app stores
