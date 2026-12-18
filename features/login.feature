@login
Feature: Login
  @login @FunctionalValidation
  Scenario: Admin logs in with valid credentials
    Given Admin is on login Page
    When Admin clicks login in button after entering a valid credential
    Then Admin should land on home page
  @login @FunctionalValidation
  Scenario Outline: Login fails with invalid data
    Given Admin is on login Page
    When Admin logs in using the "<scenario>" data from Excel
    Then Admin should see the error message from Excel

    Examples:
      | scenario            |
      | invalid_credentials |
      | empty_username      |
      | empty_password      |
  @login  @UIValidation
  Scenario: Login page is displayed successfully
    Given Admin is on login Page
    Then Admin should land on the login page
  @login @UIValidation
  Scenario: Access app with invalid URL
    Given Admin is on the browser
    When Admin enters the invalid LMS app URL
    Then Admin should receive application error
  @login @UIValidation
  Scenario: Broken link verification
    Given Admin is on the browser
    When Admin enters the valid LMS app URL
    Then Admin should see the link is not broken
  @login @UIValidation
  Scenario: Application title is displayed
    Given Admin is on the browser
    When Admin enters the valid LMS app URL
    Then Admin should see the page title "LMS"
  @login @UIValidation
  Scenario: Application Logo is displayed
    Given Admin is on the browser
    When Admin enters the valid LMS app URL
    Then Admin should see the application logo
  @login @UIValidation
  Scenario: Company name is displayed
    Given Admin is on the browser
    When Admin enters the valid LMS app URL
    Then Admin should see company name below the app name

  @login @UIValidation
  Scenario: Login instruction message is displayed
    Given Admin is on the browser
    When Admin enters the valid LMS app URL
    Then Admin should see "Please login to LMS application"

    @login @UIValidation
Scenario: Input field is displayed
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see two text field

  @login @UIValidation
Scenario: Role Dropdown is displayed
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see one dropdown

  @login @UIValidation
Scenario: Text presence on the first field
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see "User" in the first text field

  @login @UIValidation
Scenario: Text presence on the second field
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see "Password" in the second text field

  @login @UIValidation
Scenario: Asterisk is displayed for user field
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see asterisk mark(*) symbol next to text for user field

@login @UIValidation
Scenario: Asterisk is displayed for password field
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see asterisk mark symbol next to password text

  @login @UIValidation
Scenario: Placeholder presence in dropdown
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see "select the role" placeholder in dropdown

  @login @UIValidation
Scenario: Dropdown options to select role
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see "Admin", "Staff", "Student" options in dropdown


@login @UIValidation
Scenario: Login form is aligned to the centre of the page
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see login form on the centre of the page

  @login @UIValidation
Scenario: Input field label alignment
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see Username, Password and role labels left-aligned above their fields