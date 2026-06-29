pipeline {
    agent any
    
    environment {
        IMAGE_NAME = "node-app-cicd:${env.BUILD_NUMBER}"
    }
    
    stages {
        stage('Install & Test') {
            steps {
                sh 'npm install'
                sh 'npm test'
            }
        }
        stage('Build Docker Image') {
            steps {
                sh "docker build -t ${IMAGE_NAME} ."
            }
        }
        stage('Security Scan (Trivy)') {
            steps {
                sh "trivy image --exit-code 1 --severity CRITICAL ${IMAGE_NAME}"
            }
        }
        stage('Deploy') {
            when { branch 'main' }
            steps {
                echo 'Déploiement de l\'API Node.js validée...'
            }
        }
    }
}
