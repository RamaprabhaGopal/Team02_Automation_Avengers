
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
    When Admin clicks Batch on the navigation bar
    Then Admin should see the "<Dialog>" after clicking Add New Batch

    Examples:
      | Dialog       |
      | Batch Details |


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