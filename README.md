# N8N Chat Interface

A fullscreen chat interface built with React and TypeScript that integrates with n8n workflows through webhooks. This application provides a clean, modern chat UI that can be easily embedded or deployed as a standalone service.

## Features

- **Fullscreen Chat Interface**: Clean, modern chat UI optimized for fullscreen experience
- **N8N Webhook Integration**: Direct integration with n8n workflows via webhook URLs
- **Session Management**: Persistent chat sessions with automatic session restoration
- **Docker Support**: Complete containerization with multi-stage builds
- **Runtime Configuration**: Environment-based configuration without rebuilding
- **TypeScript Support**: Full TypeScript implementation for better development experience

## Quick Start

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Docker (optional, for containerized deployment)

### Local Development

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd n8n_chat
   npm install
   ```

2. **Configure Environment**
   Set the webhook URL in your environment or update the configuration:
   ```bash
   export WEBHOOK_URL="https://your-n8n-instance.com/webhook/your-webhook-id"
   ```

3. **Start Development Server**
   ```bash
   npm start
   ```
   
   The application will open at [http://localhost:3000](http://localhost:3000)

### Docker Deployment

1. **Build the Image**
   ```bash
   docker build -t n8n-chat .
   ```

2. **Run the Container**
   ```bash
   docker run -d \
     -p 80:80 \
     -e WEBHOOK_URL="https://your-n8n-instance.com/webhook/your-webhook-id" \
     --name n8n-chat \
     n8n-chat
   ```

3. **Access the Application**
   Open [http://localhost](http://localhost) in your browser

## Configuration

The application uses environment variables for configuration:

| Variable | Description | Required |
|----------|-------------|----------|
| `WEBHOOK_URL` | The n8n webhook URL for message processing | Yes |

### Runtime Configuration

When deployed with Docker, the application supports runtime configuration through environment variables. The entrypoint script dynamically creates the configuration file, allowing you to change the webhook URL without rebuilding the image.

## Architecture

- **Frontend**: React 19 with TypeScript
- **Chat Component**: [@n8n/chat](https://www.npmjs.com/package/@n8n/chat) library
- **Build Tool**: Create React App with React Scripts 5.0.1
- **Containerization**: Multi-stage Docker build with Nginx serving
- **Styling**: CSS with n8n chat component styles

## Available Scripts

### Development
- `npm start` - Start development server
- `npm test` - Run test suite
- `npm run build` - Build for production

### Production Build
The build process creates an optimized production build in the `build/` folder with:
- Minified and optimized bundles
- Hashed filenames for caching
- Production-ready static assets

## Chat Configuration

The chat interface supports various configuration options:

- **Full Screen Mode**: Optimized for fullscreen display
- **Session Management**: Automatic session persistence and restoration
- **Internationalization**: Multi-language support (default: English)
- **Custom Styling**: Customizable appearance and branding
- **Streaming**: Optional message streaming support

## Development

### Project Structure
```
n8n_chat/
├── src/
│   ├── App.tsx          # Main application component
│   ├── App.css          # Application styles
│   └── index.css        # Global styles
├── public/              # Static assets
├── docker/
│   └── entrypoint.sh    # Docker runtime configuration
├── Dockerfile           # Multi-stage container build
└── package.json         # Dependencies and scripts
```

### Adding Features

The application is built on the n8n chat component. To extend functionality:

1. Modify the `createChat` configuration in `App.tsx`
2. Add custom styling in `App.css`
3. Update the TypeScript types as needed

## Deployment

### Docker Production Deployment

For production deployment, the Docker container includes:
- Optimized multi-stage build
- Nginx web server
- Runtime environment configuration
- Health checks and proper signal handling

### Manual Deployment

1. Build the application: `npm run build`
2. Serve the `build/` folder with any web server
3. Ensure the `WEBHOOK_URL` is properly configured in your environment

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is private and not licensed for public use.