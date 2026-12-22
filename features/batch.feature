
@batch
Feature: Batch Page Navigation

  Background:
    Given Admin is logged in to LMS Portal
  Scenario Outline: Create Batch using Excel data
    Given Admin loads batch test data for "<Scenario>" from Excel
    When Admin creates a new Batch using Excel data
    Then Admin should see the newly created Batch

    Examples:
      | Scenario |
      | valid    |

#TC00B01
  Scenario: Admin navigates to Manage Batch page
    Given Admin is on home page after Login
    When Admin clicks Batch on the navigation bar
    Then Admin should be in the Manage Batch Page

#TC00B02
    @Batch_Submenu
    Scenario: Verify Add New Batch submenu is displayed
    Given Admin is on home page after Login
    When Admin clicks Batch on the navigation bar
    Then Admin should see submenu "Add New Batch"




  #TC00B03
  @Batch_Heading
  Scenario Outline: Batch page heading is displayed
    Given Admin is on home page after Login
    When Admin clicks Batch on the navigation bar
    Then Admin should see the "<Element>" on the Batch page

    Examples:
      | Element      |
      | Manage Batch |

  #TC00B04
  @Batch_Disabled_Delete
  Scenario Outline: Presence of disabled Delete Icon
    Given Admin is on home page after Login
    When Admin clicks Batch on the navigation bar
    Then Admin should see the "<Element>" under the header in disabled state

    Examples:
      | Element |
      | Delete  |

  #TC00B05
  @Batch_Pagination
  Scenario Outline: Pagination controls are displayed
    Given Admin is on home page after Login
    When Admin clicks Batch on the navigation bar
    Then Admin should see the "<Element>" under the data table

    Examples:
      | Element    |
      | Pagination |

  #TC00B06
  @Batch_Edit_Icon
  Scenario Outline: Edit icon in each row
    Given Admin is on home page after Login
    When Admin clicks Batch on the navigation bar
    Then Admin should see the "<Element>" icon in each row

    Examples:
      | Element |
      | Edit    |

  #TC00B07
  @Batch_Delete_Icon
  Scenario Outline: Delete icon is displayed
    Given Admin is on home page after Login
    When Admin clicks Batch on the navigation bar
    Then Admin should see the "<Element>" icon in each row

    Examples:
      | Element |
      | Delete  |

  #TC00B08
  @Batch_Row_Checkbox
  Scenario Outline: Checkbox is displayed
    Given Admin is on home page after Login
    When Admin clicks Batch on the navigation bar
    Then Admin should see the "<Element>" in each row

    Examples:
      | Element  |
      | Checkbox |

  #TC00B09
  @Batch_Table_Headers
  Scenario Outline: Verify Batch datatable headers
    Given Admin is on home page after Login
    When Admin clicks Batch on the navigation bar
    Then Admin should see the "<Header>" in the datatable

    Examples:
      | Header            |
      | Batch Name        |
      | Batch Description |
      | Batch Status      |
      | No Of Classes     |
      | Program Name      |
      | Edit / Delete     |

  #TC00B10
  @Batch_Header_Checkbox
  Scenario Outline: Verify checkbox in datatable header
    Given Admin is on home page after Login
    When Admin clicks Batch on the navigation bar
    Then Admin should see the "<Element>" in the datatable header row

    Examples:
      | Element  |
      | Checkbox |

  #TC00B11
  @Batch_Sort_Icons
  Scenario Outline: Sort icon presence
    Given Admin is on home page after Login
    When Admin clicks Batch on the navigation bar
    Then Admin should see the sort icon next to "<Header>"

    Examples:
      | Header            |
      | Batch Name        |
      | Batch Description |
      | Batch Status      |
      | No Of Classes     |
      | Program Name      |

  #TC00B12
  @Batch_Add_Dialog
  Scenario Outline: Verify Add New Batch dialog
    Given Admin is on home page after Login
   # When Admin clicks Batch on the navigation bar
     When Admin opens the Add New Batch dialog
    Then Admin should see the "<Dialog>" after clicking Add New Batch

    Examples:
      | Dialog       |
      | Batch Details |
#18th December

   #TC00B13 - TC00B17
  @Batch_Add_UI
  Scenario Outline: Verify Add New Batch UI fields
    Given Admin is on the Batch page
    When Admin clicks Add New Batch
    Then Admin should see the "<Element>" on the Batch Details dialog box

    Examples:
      | Element               |
      | Batch Name            |
      | Number of Classes     |
      | Description           |
      | Program Name dropdown |
      | Status radio buttons  |   


# TC00B18
@Batch_Program_Prefix
Scenario: Verify selected program name appears as batch prefix
  Given Admin is on the Batch Details dialog box
  When Admin selects a program from the Program Name dropdown
  Then Admin should see the selected program name in the batch name prefix

# TC00B19
@Batch_Suffix_Numeric
Scenario: Verify batch name suffix accepts only numbers
  Given Admin is on the Batch Details dialog box
  When Admin enters alphabets in the batch name suffix
  Then Admin should see a suffix validation message

# TC00B20
@Batch_Prefix_Readonly
Scenario: Verify batch name prefix cannot be edited
  Given Admin is on the Batch Details dialog box
  When Admin attempts to edit the batch name prefix
  Then Admin should see the batch name prefix as read only

# TC00B21
@Batch_Mandatory_Fields
Scenario: Create batch using only mandatory fields
  Given Admin is on the Batch Details dialog box
  When Admin enters valid mandatory fields and saves the batch
  Then Admin should see a successful batch creation message

# TC00B22
@Batch_Mandatory_Validation
Scenario Outline: Verify mandatory field validation
  Given Admin is on the Batch Details dialog box
  When Admin leaves the "<Field>" blank and saves the batch
  Then Admin should see a validation message for the "<Field>"

  Examples:
    | Field             |
    | Batch Name        |
    | Number of Classes |
    | Program Name      |

# TC00B23
@Batch_Cancel
Scenario: Verify Cancel button functionality
  Given Admin is on the Batch Details dialog box
  When Admin enters valid batch data and clicks Cancel
  Then Admin should see the Batch Details dialog closed

# TC00B24
@Batch_Close
Scenario: Verify Close icon functionality
  Given Admin is on the Batch Details dialog box
  When Admin clicks the Close icon
  Then Admin should see the Batch Details dialog closed

#18 th december 



    # TC00B26
  @Batch_Edit_Name_Disabled
  Scenario Outline: Verify Batch Name field is disabled
    Given Admin has opened the Edit Batch dialog
    When Admin checks the "<Field>" field
    Then Admin should see the field as disabled

    Examples:
      | Field      |
      | Batch Name |
  # TC00B27
  @Batch_Edit_Invalid
  Scenario Outline: Validate editing batch with invalid data
    Given Admin is on the Batch Details dialog box
    When Admin updates the "<Field>" with invalid data and clicks Save
    Then Admin should see a validation message for the "<Field>"

    Examples:
      | Field             |
      | Description       |
      | Number of Classes |

  # TC00B28
  @Batch_Edit_Valid
  Scenario: Verify successful Batch update
   Given Admin has opened the Edit Batch dialog
    When Admin updates the batch with valid data and clicks Save
    Then Admin should see a successful batch update message

  # TC00B29
  @Batch_Edit_Cancel
  Scenario: Verify Cancel button functionality while editing batch
    Given Admin is on the Batch Details dialog box
    When Admin updates the batch with valid data and clicks Cancel
    Then Admin should see the Batch Details dialog closed

    # 21 december
 @deleteBatch
Scenario: TC00B30 Display Delete Confirmation
  Given Admin is on the Batch page with navigation menu closed
  When Admin clicks the delete icon on any batch row
  Then Admin should see the delete confirmation alert box with Yes and No buttons

 @deleteBatch
Scenario: TC00B31 Delete Batch Successfully
  Given Admin is on the Batch page with navigation menu closed
  When Admin clicks the delete icon and confirms deletion by clicking Yes
  Then Admin should see the successful deletion message and verify that the batch is deleted

@deleteBatch
Scenario: TC00B32 Cancel Batch Deletion
  Given Admin is on the Batch page with navigation menu closed
  When Admin clicks the delete icon and cancels deletion by clicking No
  Then Admin should see the confirmation alert box closed and verify that the batch is not deleted

@deleteBatch
Scenario: TC00B33 Close Delete Confirmation
  Given Admin is on the Batch page with navigation menu closed
  When Admin clicks the delete icon and then clicks the close icon
  Then Admin should see the confirmation alert box closed


  # 21 December - Delete Multiple Batches

  # TC00B34
  @deleteMultipleBatch
  Scenario: TC00B34 Verify Multiple Delete button is enabled after selecting multiple batches
    Given Admin is on the Batch page with navigation menu closed
    When Admin selects more than one batch using checkbox
    Then Admin should see the Multiple Delete button enabled

  # TC00B35
  @deleteMultipleBatch
  Scenario: TC00B35 Verify Multiple Delete Confirmation form
    Given Admin is on the Batch page with navigation menu closed
    When Admin selects more than one batch using checkbox
    When Admin clicks the Multiple Delete button
    Then Admin should see the multiple delete confirmation form



  # 21 December - Batch Pagination

  # TC00B36
  @Batch_Pagination @nextPage
  Scenario: TC00B36 Verify Next Page Navigation
    Given Admin is on the Batch page with navigation menu closed
    When Admin clicks the next page option in pagination
    Then Admin should see the next page on the batch table

  # TC00B37
  @Batch_Pagination @lastPage
  Scenario: TC00B37 Verify Last Page Navigation
    Given Admin is on the Batch page except the last page
    When Admin clicks the last page option in pagination
    Then Admin should see the last page on the batch table

  # TC00B38
  @Batch_Pagination @previousPage
  Scenario: TC00B38 Verify Previous Page Navigation
    Given Admin is on the batch table on any page except the first page
    When Admin clicks the previous page option in pagination
    Then Admin should see the previous page on the batch table

  # TC00B39
  @Batch_Pagination @firstPage
  Scenario: TC00B39 Verify First Page Navigation
    Given Admin is on any page except the first page of batch table
    When Admin clicks the first page option in pagination
    Then Admin should see the very first page on the data table

  # TC00B40
  @Batch_Pagination @previousDisabled
  Scenario: TC00B40 Verify Previous arrow disabled on first page
    Given Admin is on the first page of batch table
    Then Admin should see the Previous arrow disabled

  # TC00B41
  @Batch_Pagination @firstDisabled
  Scenario: TC00B41 Verify First page arrow disabled on first page
    Given Admin is on the first page of batch table
    Then Admin should see the First page arrow disabled

  # TC00B42
  @Batch_Pagination @nextEnabled
  Scenario: TC00B42 Verify Next page arrow enabled on first page
    Given Admin is on the first page of batch table
    Then Admin should see the Next arrow enabled

  # TC00B43
  @Batch_Pagination @lastEnabled
  Scenario: TC00B43 Verify Last page arrow enabled on first page
    Given Admin is on the first page of batch table
    Then Admin should see the Last page arrow enabled
  # 21 December - Manage Batch Search

  
# --------------------------------------------------
# Manage Batch Search - Excel Driven
# --------------------------------------------------

@Batch_Search
Scenario Outline: Verify Batch Search using Excel data - <ScenarioName>
  Given Admin loads batch search data from Excel and opens Batch page for "<ScenarioName>"
  When Admin searches batch data using Excel
  Then Admin should see the expected batch search results

Examples:
  | ScenarioName       |
  | SearchBatchName    |
  | SearchDescription  |
  | SearchProgram      |
  | SearchClasses      |
  | SearchInvalidBatch |
  | SearchStatus       |


  @Batch_Sort_Name_Asc
  Scenario: Sorting of batch name in Ascending order
    Given Admin is on Batch page
    When Admin clicks on Arrow next to batch name
    Then Admin should see the batch details sorted by batch Name in Ascending order

      @Batch_Sort_Name_Desc
  Scenario: Sorting of batch name in Descending order
    Given Admin is in Batch page where Batch names are sorted in ascending order
    When Admin clicks on Arrow next to batch name
    Then Admin should see the batch Name is sorted in Descending order

      @Batch_Sort_Description_Asc
  Scenario: Sorting of batch description in Ascending order
    Given Admin is on Batch page
    When Admin clicks on Arrow next to batch description
    Then Admin should see the batch Description is sorted in Ascending order

      @Batch_Sort_Description_Desc
  Scenario: Sorting of batch description in Descending order
    Given Admin is in batch page where batch description are sorted in ascending order
    When Admin clicks on Arrow next to batch description
    Then Admin should see the batch Description is sorted in Descending order

      @Batch_Sort_Classes_Asc
  Scenario: Sorting of Number of classes in Ascending Order
    Given Admin is on Batch page
    When Admin clicks on arrow next to number of classes
    Then Admin should see the batch details sorted by number of classes in ascending order

      @Batch_Sort_Classes_Desc
  Scenario: Sorting of Number of classes in Descending Order
    Given Admin is in batch page where number of classes are sorted in ascending order
    When Admin clicks on arrow next to number of classes
    Then Admin should see the batch details sorted by number of classes in descending order

      @Batch_Sort_Status_Asc
  Scenario: Sorting of batch status in Ascending order
    Given Admin is on Batch page
    When Admin clicks on Arrow next to batch status
    Then Admin should see the batch status sorted in Ascending order

      @Batch_Sort_Status_Desc
  Scenario: Sorting of batch status in Descending order
    Given Admin is on batch where batch status are sorted in ascending order
    When Admin clicks on Arrow next to batch status
    Then Admin should see the batch status sorted in Descending order