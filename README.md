# Node.js CI/CD Demo App

A simple Node.js web application witha an automated CI/CD pipeline using Github Action and Docker.

## Tools Used
- Node.js
- Github
- Github Actions
- Docker
- Docker Hub

## Application
The application runs an HTTP server on port 3000and displays a welcome message.

##CI/CD Workflow
When code is pushed to the main branch, Github Actions:
1. Checks out the source code.
2. Sets up Node.js.
3. Installs dependencies.
4. Checks application syntax.
5. Logs in to Docker Hub.
6. Builds and pushes the Docker image.

## Run locally
```bash
node app.js
