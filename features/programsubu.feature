# @manage
# Feature: Program

#   Background:
#     Given Admin is logged in to LMS Portal

#     Scenario: Sorting of  Program name in Ascending order
#     Given Admin is on Program page
#     When Admin clicks on Arrow next to programName
#     Then Admin should  See the Program Name is sorted in Ascending order

#     Scenario: Sorting of  Program name in Descending order
#     Given Admin is in program page where Program names are sorted in ascending order
#     When Admin clicks on Arrow next to programName
#     Then Admin should See the Program Name is sorted in Descending order

#      Scenario: Sorting of  Program Description in Ascending order
#     Given Admin is on Program page
#     When Admin clicks on Arrow next to ProgramDescription
#     Then Admin should See the program Description is sorted in Ascending order

#      Scenario: Sorting of  Program Description in Descending order
#     Given Admin is in program page where Program description are sorted in ascending order
#     When Admin clicks on Arrow next to ProgramDescription for descending order
#     Then Admin should See the program Description is sorted in Descending order

#      Scenario: Sorting of program status in Ascending order
#     Given Admin is on Program page
#     When Admin clicks on Arrow next to Program status
#     Then Admin should see the Program status sorted in Ascending order

#      Scenario: Sorting of Program status in Descending order
#     Given Admin is in program page where Program status are sorted in ascending order
#     When Admin clicks on Arrow next to Program status for descending order
#     Then Admin should see the Program status sorted in Descending order

#     @pagination
#       Scenario: Next Page Navigation
#     Given Admin is on Program page with multiple program records
#     When Admin clicks the next page option in the pagination control
#     Then Admin should navigate to the next page and see the next set of program records

#       Scenario: Last Page Navigation
#     Given Admin is on any page except the last page of Program table
#     When Admin clicks the last page option in the pagination control
#     Then Admin should see the last page record on the table

#       Scenario: Previous Page Navigation
#     Given Admin is on the Program table on any page except the first page
#     When Admin clicks the previous page option in the pagination control
#     Then Admin should see the previous page record on the table

#       Scenario: First Page Navigation
#     Given Admin is on any page except the first page of Program table
#     When Admin clicks the first page option in the pagination control
#     Then Admin should see the very first page record on the table