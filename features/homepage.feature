

@home
Feature: LMS Homepage Validation

  Background:
    Given Admin is logged in to LMS Portal

 
  Scenario: Verify the title of the LMS
    Then Admin should see LMS -Learning management system as title

  Scenario: Verify Title alignment
    Then LMS title should be on the top left corner of page  

  Scenario: Verify Navigation bar text spelling
    Then Admin should see correct spelling in navigation bar text

  Scenario: Verify LMS title spelling and space
    Then Admin should see correct spelling and space in LMS title

  Scenario: Verify Navigation bar Alignment
    Then Admin should see the navigation bar text on the top right side

  Scenario: Navigation bar order - 1st home
    Then Admin should see home in the 1st place

  Scenario: Navigation bar order - 2nd Program
    Then Admin should see Program in the 2nd place      

 Scenario: Navigation bar order  - 3rd  batch
    Then Admin should see batch in the  3rd place

  Scenario: Navigation bar order - 4th logout
    Then Admin should see logout in the 4th place 
   
     Scenario: Welcome Message is displayed 
     Then Admin should see welcome message with user name and role

    Scenario: Bar chart presence 
     Then Admin should see bar chart for Active and inactive user

      Scenario: User count card presence 
      Then "Admin should see user count Note : count includes Active and inactive "

        Scenario: Program count card presence
      Then Admin should see Program count

         Scenario: Staff Count card presence
      Then Admin should see Staff count

      Scenario:Batch count card presence
      Then Admin should see Batch count

      Scenario: Staff Table Presence
      Then Admin should see the Staff Data table
     
     Scenario: Staff Table header Presence
      Then Admin should see the headers #, First Name, Last Name, Phone in the Staff Data table