@login
Feature: Login

  # Scenario: Admin logs in with valid credentials
  #   Given Admin is on login Page
  #   When Admin clicks login in button after entering a valid credential
  #   Then Admin should land on home page

  # Scenario Outline: Login fails with invalid data
  #   Given Admin is on login Page
  #   When Admin logs in using the "<scenario>" data from Excel
  #   Then Admin should see the error message from Excel

<<<<<<< HEAD
  #   Examples:
  #     | scenario            |
  #     | invalid_credentials |
=======
    Examples:
      | scenario            |
      | invalid_credentials |
      | empty_username      |
      | empty_password      |

      Scenario: Login page is displayed successfully
   Given Admin is on login Page
    Then Admin should land on the login page
>>>>>>> rama
