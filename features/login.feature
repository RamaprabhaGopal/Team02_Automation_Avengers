@login
Feature: Login

  Scenario: Admin logs in with valid credentials
    Given Admin is on login Page
    When Admin clicks login in button after entering a valid credential
    Then Admin should land on home page

  Scenario Outline: Login fails with invalid data
    Given Admin is on login Page
    When Admin logs in using the "<scenario>" data from Excel
    Then Admin should see the error message from Excel

    Examples:
      | scenario            |
      | invalid_credentials |
      | empty_username      |
      | empty_password      |

      Scenario: Login page is displayed successfully
   Given Admin is on login Page
    Then Admin should land on the login page

    Scenario: Access app with invalid URL
  Given Admin is on the browser
  When Admin enters the invalid LMS app URL
  Then Admin should receive application error

  Scenario: Broken link verification
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see the link is not broken

  Scenario: Application title is displayed
    Given Admin is on the browser
    When Admin enters the valid LMS app URL
    Then Admin should see the page title "LMS"

  Scenario: Application Logo is displayed
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see the application logo

  Scenario: Company name is displayed
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see company name below the app name
