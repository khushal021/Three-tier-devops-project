pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Code checkout completed from GitHub'
            }
        }

        stage('Build Backend') {
            steps {
                sh 'docker build -t three-tier-backend:latest ./Backend'
            }
        }

        stage('Build Frontend') {
            steps {
                sh 'docker build -t three-tier-frontend:latest ./frontend'
            }
        }
    }

    post {
        success {
            echo 'Three-Tier Application Build Successful!'
        }
        failure {
            echo 'Pipeline Failed!'
        }
    }
}