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

@UIValidation
Scenario: Add New Program dialog is displayed
    Given Admin is on Program page
    When Admin clicks on "Add New Program" under the "Program" menu bar
    Then Admin should see Program Details dialog

@UIValidation    
Scenario: Mandatory fields indicator
  Given Admin is on Program page
  When Admin clicks on "Add New Program" under the "Program" menu bar
  Then Admin should see red asterisk mark beside mandatory field "Name" and "status"

@UIValidation
Scenario: Name field is displayed
  Given Admin is on Program page
  When Admin clicks on "Add New Program" under the "Program" menu bar
  Then Admin should see the Name text box

@UIValidation
Scenario: Description field is displayed
  Given Admin is on Program page
  When Admin clicks on "Add New Program" under the "Program" menu bar
  Then Admin should see the Description text box

@UIValidation
Scenario: Status radio buttons are displayed
  Given Admin is on Program page
  When Admin clicks on "Add New Program" under the "Program" menu bar
  Then Admin should see Active and Inactive radio buttons

@UIValidation
Scenario: Save and cancel buttons are displayed
  Given Admin is on Program page
  When Admin clicks on "Add New Program" under the "Program" menu bar
  Then Admin should see Save and Cancel button

@AddProgramFunctional
Scenario: Empty form submission
  Given Admin is on Program details dialog box
  When Admin clicks Save button without entering mandatory
  Then Admin gets message field is required

@AddProgramFunctional
Scenario: Cancel button functionality
  Given Admin is on Program details dialog box
  When Admin clicks Cancel button
  Then Admin can see Program Details form disappears

@AddProgramFunctional
Scenario: Close button (X) functionality
  Given Admin is on Program details dialog box
  When Admin clicks X button
  Then Admin can see Program Details form disappears

@AddProgramFunctional
Scenario: Add new program with valid details
  Given Admin is on Program details dialog box
  When Admin enter valid details for mandatory fields and Click on save button
  Then Admin gets message 'Program Created Successfully'

@AddProgramFunctional
Scenario: Add new program with numeric program name
  Given Admin is on Program details dialog box
  When Admin enters a numeric value as the Program Name
  Then Admin should see error message 'Enter 4–25 characters, starting with a letter. Only letters and hyphens are allowed'

@AddProgramFunctional
Scenario: Verify added Program is created
  Given Admin is on Program page
  When Admin searches with newly created "Python"
  Then Admin should see the Records of the newly created Program details "Python"

