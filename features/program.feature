@program
Feature: Program

  Background:
    Given Admin is logged in to LMS Portal

  Scenario: Admin creates a program with valid mandatory fields
    Given Admin is on Program details dialog box
    When Admin enter valid details for mandatory fields and Click on save button
    Then Admin gets message "Successful"