
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo 'Code checkout completed from GitHub'
            }
        }

        stage('SonarQube Analysis') {
            steps {
                script {
                    def scannerHome = tool 'SonarScanner'

                    withSonarQubeEnv('SonarQube') {
                        sh """
                            ${scannerHome}/bin/sonar-scanner \
                            -Dsonar.projectKey=three-tier-devops \
                            -Dsonar.projectName=Three-Tier-DevOps \
                            -Dsonar.sources=Backend,frontend/src \
                            -Dsonar.exclusions=**/node_modules/**,**/dist/**,**/coverage/** \
                            -Dsonar.sourceEncoding=UTF-8
                        """
                    }
                }
            }
        }

        stage('Build Backend') {
            steps {
                sh 'docker build -t three-tier-backend:latest ./Backend'
            }
        }

        stage('Build Frontend') {
            steps {
                sh 'docker build -f ./frontend/dockerfile -t three-tier-frontend:latest ./frontend'
            }
        }

        stage('Trivy Security Scan') {
            steps {
                echo 'Scanning Backend and Frontend Docker images'

                sh '''
                    docker run --rm \
                        -v /var/run/docker.sock:/var/run/docker.sock \
                        aquasec/trivy:0.77.0 \
                        image three-tier-backend:latest

                    docker run --rm \
                        -v /var/run/docker.sock:/var/run/docker.sock \
                        aquasec/trivy:0.77.0 \
                        image three-tier-frontend:latest
                '''
            }
        }

        stage('Deploy') {
            environment {
                DB_PASSWORD = credentials('db-password')
            }
            steps {
                echo 'Starting application deployment'

                sh '''
                    docker rm -f frontend-app backend-app || true

                    docker run -d \
                        --name backend-app \
                        --network three-tier-network \
                        -p 5000:5000 \
                        -e DB_HOST=mysql-db \
                        -e DB_USER=root \
                        -e DB_PASSWORD="$DB_PASSWORD" \
                        -e DB_NAME=three_tier_db \
                        -e DB_PORT=3306 \
                        three-tier-backend:latest

                    docker run -d \
                        --name frontend-app \
                        --network three-tier-network \
                        -p 5173:80 \
                        three-tier-frontend:latest
                '''
            }
        }
    }

    post {
        success {
            echo 'Three-Tier Application Build and Deployment Successful!'
        }
        failure {
            echo 'Pipeline Failed!'
        }
    }
}
