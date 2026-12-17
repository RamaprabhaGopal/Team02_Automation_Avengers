@program
Feature: Program

  Background:
    Given Admin is logged in to LMS Portal


  @Navigation
  Scenario: Program page navigation
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should be navigated to Program page

  @MenuBar
  Scenario: Program-Sub menu displayed
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see sub menu in menu bar as "Add New Program"

  @UIValidation
  Scenario: Manage program heading presence
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see the heading "Manage Program"

  @UIValidation
  Scenario: Manage program heading alignment
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see manage program heading aligned on the left side

  @UIValidation
  Scenario: Multiple Delete button state
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see a Delete button in left top is disabled

  @UIValidation
  Scenario: Search box is displayed
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see Search bar

  @UIValidation
  Scenario: Search placeholder presence
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see search... placeholder text

  @UIValidation
  Scenario: Column header name of data table
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see data table with column header on the Manage Program Page as Program Name, Program Description, Program Status, Edit/Delete

  @UIValidation
  Scenario: Checkbox default state - header
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see checkbox default state as unchecked beside Program Name column header

   @UIValidation
  Scenario: Checkbox default state - datatable each rows
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see check box default state as unchecked on the left side in all rows against program name

  @UIValidation
  Scenario: Sort icon presence
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see the sort arrow icon beside to each column header except Edit and Delete

  @UIValidation
  Scenario: Edit and delete icon presence
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see the Edit and Delete buttons on each row of the data table

  @UIValidation
  Scenario: Pagination controls are displayed
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see the text as "Showing x to y of z entries" along with Pagination controls below the table

  @UIValidation
  Scenario: Footer message is displayed
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see the footer as "In total there are z programs"

  










  # Scenario: Admin creates a program with valid mandatory fields
  #   Given Admin is on Program details dialog box
  #   When Admin enter valid details for mandatory fields and Click on save button
  #   Then Admin gets message "Successful"