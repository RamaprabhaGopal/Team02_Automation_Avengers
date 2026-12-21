@program
Feature: Program

  Background:
    Given Admin is logged in to LMS Portal

  @UIValidation1
  Scenario: Program page navigation
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should be navigated to Program page

  @UIValidation1
  Scenario: Program-Sub menu displayed
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see sub menu in menu bar as "Add New Program"

  @UIValidation1
  Scenario: Manage program heading presence
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see the heading "Manage Program"

  @UIValidation1
  Scenario: Manage program heading alignment
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see manage program heading aligned on the left side

  @UIValidation1
  Scenario: Multiple Delete button state
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see a Delete button in left top is disabled

  @UIValidation1
  Scenario: Search box is displayed
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see Search bar

  @UIValidation1
  Scenario: Search placeholder presence
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see search... placeholder text

  @UIValidation1
  Scenario: Column header name of data table
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see data table with column header on the Manage Program Page as Program Name, Program Description, Program Status, Edit/Delete

  @UIValidation1
  Scenario: Checkbox default state - header
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see checkbox default state as unchecked beside Program Name column header

  @UIValidation1
  Scenario: Checkbox default state - datatable each rows
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see check box default state as unchecked on the left side in all rows against program name

  @UIValidation1
  Scenario: Sort icon presence
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see the sort arrow icon beside to each column header except Edit and Delete

  @UIValidation1
  Scenario: Edit and delete icon presence
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see the Edit and Delete buttons on each row of the data table

  @UIValidation1
  Scenario: Pagination controls are displayed
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see the text as "Showing x to y of z entries" along with Pagination controls below the table

  @UIValidation1
  Scenario: Footer message is displayed
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see the footer as "In total there are z programs"

  @UIValidation1
  Scenario: Add New Program dialog is displayed
      Given Admin is on Program page
      When Admin clicks on "Add New Program" under the "Program" menu bar
      Then Admin should see Program Details dialog

  @UIValidation1    
  Scenario: Mandatory fields indicator
    Given Admin is on Program page
    When Admin clicks on "Add New Program" under the "Program" menu bar
    Then Admin should see red asterisk mark beside mandatory field "Name" and "status"

  @UIValidation1
  Scenario: Name field is displayed
    Given Admin is on Program page
    When Admin clicks on "Add New Program" under the "Program" menu bar
    Then Admin should see the Name text box

  @UIValidation1
  Scenario: Description field is displayed
    Given Admin is on Program page
    When Admin clicks on "Add New Program" under the "Program" menu bar
    Then Admin should see the Description text box

  @UIValidation1
  Scenario: Status radio buttons are displayed
    Given Admin is on Program page
    When Admin clicks on "Add New Program" under the "Program" menu bar
    Then Admin should see Active and Inactive radio buttons

  @UIValidation1
  Scenario: Save and cancel buttons are displayed
    Given Admin is on Program page
    When Admin clicks on "Add New Program" under the "Program" menu bar
    Then Admin should see Save and Cancel button

  @AddProgramFunctional
  Scenario: Empty form submission
    Given Admin is on Program details dialog box
    When Admin clicks Save button with invalid field details
    Then Admin gets message "<scenario>" is required
    Examples:
        | scenario            |
        | Blank_Status        |
        | Blank_Programname   |
        | Numeric_Programname |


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
    When Admin enter valid "Valid_ProgramCreation" for mandatory fields and Click on save button
    Then Admin gets message Program Created Successfully
    
  @AddProgramFunctional
  Scenario: Verify added Program is created
    Given Admin is on Program page
    When Admin searches with newly created "Valid_ProgramCreation"
    Then Admin should see the Records of the newly created Program details

  @EditProgramFunctional
  Scenario: Edit icon functionality
      Given Admin is on Program page
      When Admin clicks on Edit option for particular program "Valid_ProgramCreation"
      Then Admin should see Program Details dialog
     
  @EditProgramFunctional
  Scenario: Edit Program Name
      Given Admin is on Program details dialog box with particular program "Valid_ProgramCreation"
      When Admin clicks save button after editing the program name "Valid_ProgramUpdation"
      Then Admin gets message 'Program Updated'       

  @EditProgramFunctional
  Scenario: Edit Description
      Given Admin is on Program details dialog box with particular program "Valid_ProgramUpdation"
      When Admin clicks save button after editing the description "Valid_ProgramUpdation"
      Then Admin gets message 'Program Updated'
      

  @EditProgramFunctional
  Scenario: Edit Status
      Given Admin is on Program details dialog box with particular program "Valid_ProgramUpdation"
      When Admin clicks save button after changing the status of the program "Valid_ProgramUpdation"

  @EditProgramFunctional
  Scenario: Verify edited Program details
      Given Admin is on Program page
      When Admin searches with newly Updated Program "Valid_ProgramUpdation"
      Then Admin verifies that the details are correctly updated 

  @Search
    Scenario: Search by program name
      Given Admin is on Program page
      When Admin enters the program name "Valid_ProgramUpdation" in search box
      Then Admin should see Program name, description, and status for searched program name

  @Search
    Scenario: Search by program description
      Given Admin is on Program page
      When Admin enters the program description "Valid_ProgramUpdation" in search box
      Then Admin should see Program name, description, and status for searched program description

  @Search
    Scenario: Search by Non-Existent Program Name
      Given Admin is on Program page
      When Admin enters the program "Numeric_Programname" in search box that does not exist
      Then There should be zero results

  @Searchone
    Scenario: Search by partial program name
      Given Admin is on Program page
      When Admin enters the partial name of program "Valid_ProgramUpdation" in search box
      Then Admin should be able to see Program name, description, and status for searched program name



  @DeleteProgramFunctional
  Scenario: Display Delete Confirmation
    Given Admin is on Program page
    When Admin clicks on delete icon for a program "Valid_ProgramUpdation"
    Then Admin will get confirm deletion dialog box

  @DeleteProgramFunctional
  Scenario: Cancel Program Deletion
    Given Admin is on Confirm deletion form for a program "Valid_ProgramUpdation"
    When Admin clicks on "No" button
    Then Admin can see Confirmation form disappears

  @DeleteProgramFunctional
  Scenario: Close Delete Confirmation
    Given Admin is on Confirm deletion form for a program "Valid_ProgramUpdation"
    When Admin Click on "X" button
    Then Admin can see Confirmation form disappears

  @DeleteProgramFunctional
  Scenario: Delete Program Successfully
    Given Admin is on Confirm deletion form for a program "Valid_ProgramUpdation"
    When Admin clicks on "Yes" button
    Then Admin gets message 'Program Deleted'

  @DeleteProgramFunctional
  Scenario: Deleted Program visibility
    Given Admin is on Program page
    When Admin Searches for Deleted Program name "Valid_ProgramUpdation"
    Then There should be zero results

  @MultipleDeleteProgram
  Scenario: Select multiple programs
    Given Admin is on Program page
    When Admin selects program by clicking on the checkbox
    Then Mulitple delete box under manage program must be enabled

  @MultipleDeleteProgram
  Scenario: Show mutiple delete confirmation dialog
    Given Admin is on Program page
    When Admin clicks on the delete button on the left top of the program page
    Then Admin lands on Confirmation form

  @MultipleDeleteProgram
  Scenario: Cancel Multiple Deletion and checks programs still selected
    Given Admin is on Multiple delete Confirmation form "MultipleDeleteProgram1"
    When Admin clicks on "No" button
    Then Admin can see Programs are still selected and not deleted 

  @MultipleDeleteProgram
  Scenario: Close Multiple deletion confirmation
    Given Admin is on Multiple delete Confirmation form "MultipleDeleteProgram2"
    When Admin Click on "X" button
    Then Admin can see Confirmation form disappears

  @MultipleDeleteProgram
  Scenario: Delete selected program
    Given Admin is on Multiple delete Confirmation form "MultipleDeleteProgram3"
    When Admin clicks on "Yes" button
    Then Admin gets message "Programs deleted"

  @MultipleDeleteProgram
  Scenario: Verify table after deleting program names
    Given Admin is on Program page
    When Admin searches for all deleted program names "MultipleDeleteProgram3"
    Then There should be no programs after delete "MultipleDeleteProgram3"
 
@Sortingone
Scenario: Sorting of  Program name in Ascending order
    Given Admin is on Program page
    When Admin clicks on Arrow next to programName
    Then Admin should  See the Program Name is sorted in Ascending order
@Sorting
Scenario: Sorting of  Program name in Descending order
    Given Admin is in program page where Program names are sorted in ascending order
    When Admin clicks on Arrow next to programName
    Then Admin should See the Program Name is sorted in Descending order
@Sorting
Scenario: Sorting of  Program Description in Ascending order
    Given Admin is on Program page
    When Admin clicks on Arrow next to ProgramDescription
    Then Admin should See the program Description is sorted in Ascending order
@Sorting
Scenario: Sorting of  Program Description in Descending order
    Given Admin is in program page where Program description are sorted in ascending order
    When Admin clicks on Arrow next to ProgramDescription for descending order
    Then Admin should See the program Description is sorted in Descending order
@Sorting
Scenario: Sorting of program status in Ascending order
    Given Admin is on Program page
    When Admin clicks on Arrow next to Program status
    Then Admin should see the Program status sorted in Ascending order
@Sorting
Scenario: Sorting of Program status in Descending order
    Given Admin is in program page where Program status are sorted in ascending order
    When Admin clicks on Arrow next to Program status for descending order
    Then Admin should see the Program status sorted in Descending order

@Pagination
  Scenario: Next Page Navigation
    Given Admin is on Program page with multiple program records
    When Admin clicks the next page option in the pagination control
    Then Admin should navigate to the next page and see the next set of program records

@Pagination
Scenario: Last Page Navigation
    Given Admin is on any page except the last page of Program table
    When Admin clicks the last page option in the pagination control
    Then Admin should see the last page record on the table
@Pagination
Scenario: Previous Page Navigation
    Given Admin is on the Program table on any page except the first page
    When Admin clicks the previous page option in the pagination control
    Then Admin should see the previous page record on the table
@Pagination
Scenario: First Page Navigation
    Given Admin is on any page except the first page of Program table
    When Admin clicks the first page option in the pagination control
    Then Admin should see the very first page record on the table