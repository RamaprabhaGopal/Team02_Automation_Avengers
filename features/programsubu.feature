@manage
Feature: Program

  Background:
    Given Admin is logged in to LMS Portal

    Scenario: Sorting of  Program name in Ascending order
    Given Admin is on Program page
    When Admin clicks on Arrow next to programName
    Then Admin should  See the Program Name is sorted in Ascending order

    Scenario: Sorting of  Program name in Descending order
    Given Admin is in program page where Program names are sorted in ascending order
    When Admin clicks on Arrow next to programName
    Then Admin should See the Program Name is sorted in Descending order

     Scenario: Sorting of  Program Description in Ascending order
    Given Admin is on Program page
    When Admin clicks on Arrow next to ProgramDescription
    Then Admin should See the program Description is sorted in Ascending order

     Scenario: Sorting of  Program Description in Descending order
    Given Admin is in program page where Program description are sorted in ascending order
    When Admin clicks on Arrow next to ProgramDescription for descending order
    Then Admin should See the program Description is sorted in Descending order

     Scenario: Sorting of program status in Ascending order
    Given Admin is on Program page
    When Admin clicks on Arrow next to Program status
    Then Admin should see the Program status sorted in Ascending order

     Scenario: Sorting of Program status in Descending order
    Given Admin is in program page where Program status are sorted in ascending order
    When Admin clicks on Arrow next to Program status for descending order
    Then Admin should see the Program status sorted in Descending order