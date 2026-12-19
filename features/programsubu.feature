@manage
Feature: Program

  Background:
    Given Admin is logged in to LMS Portal

    Scenario: Sorting of  Program name in Ascending order
    Given Admin is on Program page
    When Admin clicks on Arrow next to programName
    Then Admin should  See the Program Name is sorted in Ascending order