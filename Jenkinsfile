pipeline {
  agent any

tools { nodejs 'NodeJS-26' }

  environment {
    BASE_URL = 'https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com'
    CI = 'true'
  }

  parameters {
    string(name: 'TAG', defaultValue: '', description: 'Optional tag, e.g. @program')
    choice(name: 'BROWSER', choices: ['chromium', 'firefox', 'webkit'], description: 'Browser project')
  }

  stages {
    stage('Install') {
      steps {
        sh 'npm ci'
        sh 'npx playwright install --with-deps'
      }
    }

    stage('Test') {
      steps {
        sh 'rm -rf allure-results allure-report'
        sh '''
          npx bddgen
          if [ -n "$TAG" ]; then
            npx playwright test --project=$BROWSER --grep "$TAG"
          else
            npx playwright test --project=$BROWSER
          fi
        '''
      }
    }
  }

  post {
    always {
      allure includeProperties: false, results: [[path: 'allure-results']]
      publishHTML(target: [
        reportDir: 'playwright-report',
        reportFiles: 'index.html',
        reportName: 'Playwright Report',
        keepAll: true,
        alwaysLinkToLastBuild: true,
        allowMissing: true
      ])
      archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true
    }
  }
}
