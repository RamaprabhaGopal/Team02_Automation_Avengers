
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
