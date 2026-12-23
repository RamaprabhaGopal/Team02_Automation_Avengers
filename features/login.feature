@login @noauth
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

  @login @UIValidation
Scenario: Login button is displayed
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see login button

  @login @UIValidation
Scenario: User field placeholder text colour
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see user text in gray color

 @login @UIValidation
  Scenario: Password field placeholder text colour
  Given Admin is on the browser
  When Admin enters the valid LMS app URL
  Then Admin should see password text in gray color
 @login @FunctionalValidation
Scenario: Login with special characters in username
  Given Admin is on login Page
  When Admin clicks login in button after entering special character in username
  Then Admin should see Error message "Invalid username and password Please try again"
@login @FunctionalValidation
  Scenario: Login attempt with empty username
  Given Admin is on login Page
  When Admin has entered only the password and selected a role
  Then Admin should see Error message "Please enter your user name"
@login @FunctionalValidation
  Scenario: Login attempt with empty password
  Given Admin is on login Page
  When Admin has entered only the username and selected a role
  Then Admin should see Error message "Please enter your password"

@login @FunctionalValidation
  Scenario: Login attempt with wrong password
  Given Admin is on login Page
  When Admin clicks login in button after entering valid username , role and wrong password
  Then Admin should see Error message "Invalid username and password Please try again"
@login @FunctionalValidation
  Scenario: Login attempt without selecting any role
  Given Admin is on login Page
  When Admin has entered a valid username and password without selecting a role
  Then Admin should see Error message "Please select your role"
@login @FunctionalValidation
  Scenario: Login attempt with invalid role
  Given Admin is on login Page
  When Admin clicks login in button after selecting a invalid role and entering valid username ,password
  Then Admin should see Error message "Please select correct role"
@login @FunctionalValidation
  Scenario: Login Attempt using Keyboard
  Given Admin is on login Page
  When Admin clicks login in button after entering a valid credential through keyboard
  Then Admin should land on home page
@login @FunctionalValidation
  Scenario: Login Attempt using Mouse
  Given Admin is on login Page
  When Admin clicks login in button after entering a valid credential through mouse
  Then Admin should land on home page