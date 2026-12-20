pipeline {
  agent any

  tools { nodejs 'NodeJS-26' }

  environment {
    BASE_URL = 'https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com'
    INVALID_URL = 'https://lms-frontend-hackathon-6dcccb9p.com/login/invalid-url-xyz'
    CI = 'true'
    BROWSER_NAME = "${params.BROWSER ?: 'all'}"
    TEST_TAG = "${params.TAG ?: ''}"
    LOGIN_USERNAME = credentials('lms-login-username')
    LOGIN_PASSWORD = credentials('lms-login-password')
    LOGIN_ROLE     = 'Admin'
  }

  parameters {
    string(name: 'TAG', defaultValue: '', description: 'Optional tag, e.g. @login')
    choice(name: 'BROWSER', choices: ['all', 'chromium', 'firefox', 'webkit'],
         description: 'Run one browser, or all')
  }

  stages {
    stage('Install') {
      steps {
        sh 'npm ci'
        sh 'npx playwright install'
      }
    }

    stage('Test') {
      steps {
        sh 'rm -rf allure-results allure-report'
        sh '''
          npx bddgen

          if [ -n "$TEST_TAG" ]; then
            GREP="--grep $TEST_TAG"
          else
            GREP=""
          fi

          if [ "$BROWSER_NAME" = "all" ]; then
            npx playwright test $GREP
          else
            npx playwright test --project="$BROWSER_NAME" $GREP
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