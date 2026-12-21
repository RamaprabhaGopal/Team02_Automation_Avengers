@lifecycle
Feature: Program and Batch lifecycle chain

  Background:
    Given Admin is logged in to LMS Portal

  @Lifecycle_Create_Program
  Scenario: Create a program and save its name
    Given Admin opens the Add New Program dialog
    When Admin creates a program using the Excel lifecycle data
    Then Admin should see the created program in the program list

  @Lifecycle_Create_Batch
  Scenario: Create a batch using the saved program name
    When Admin creates a batch using the saved program name and Excel digits
    Then Admin should see the created batch in the batch list

  @Lifecycle_Delete_Batch
  Scenario: Delete the created batch
    Given Admin is on the Batch page for the saved batch
    When Admin deletes the saved batch and confirms
    Then Admin should not see the saved batch in the batch list

  @Lifecycle_Delete_Program
  Scenario: Delete the created program
    Given Admin is on the Program page for the saved program
    When Admin deletes the saved program and confirms
    Then Admin should not see the saved program in the program list