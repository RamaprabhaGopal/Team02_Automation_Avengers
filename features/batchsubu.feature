# @batchsubu
# Feature: Batch Sorting (subu)

#   Background:
#     Given Admin is logged in to LMS Portal

#   @Batch_Sort_Name_Asc
#   Scenario: Sorting of batch name in Ascending order
#     Given Admin is on Batch page
#     When Admin clicks on Arrow next to batch name
#     Then Admin should see the batch details sorted by batch Name in Ascending order

#       @Batch_Sort_Name_Desc
#   Scenario: Sorting of batch name in Descending order
#     Given Admin is in Batch page where Batch names are sorted in ascending order
#     When Admin clicks on Arrow next to batch name
#     Then Admin should see the batch Name is sorted in Descending order

#       @Batch_Sort_Description_Asc
#   Scenario: Sorting of batch description in Ascending order
#     Given Admin is on Batch page
#     When Admin clicks on Arrow next to batch description
#     Then Admin should see the batch Description is sorted in Ascending order

#       @Batch_Sort_Description_Desc
#   Scenario: Sorting of batch description in Descending order
#     Given Admin is in batch page where batch description are sorted in ascending order
#     When Admin clicks on Arrow next to batch description
#     Then Admin should see the batch Description is sorted in Descending order

#       @Batch_Sort_Classes_Asc
#   Scenario: Sorting of Number of classes in Ascending Order
#     Given Admin is on Batch page
#     When Admin clicks on arrow next to number of classes
#     Then Admin should see the batch details sorted by number of classes in ascending order

#       @Batch_Sort_Classes_Desc
#   Scenario: Sorting of Number of classes in Descending Order
#     Given Admin is in batch page where number of classes are sorted in ascending order
#     When Admin clicks on arrow next to number of classes
#     Then Admin should see the batch details sorted by number of classes in descending order

#       @Batch_Sort_Status_Asc
#   Scenario: Sorting of batch status in Ascending order
#     Given Admin is on Batch page
#     When Admin clicks on Arrow next to batch status
#     Then Admin should see the batch status sorted in Ascending order

#       @Batch_Sort_Status_Desc
#   Scenario: Sorting of batch status in Descending order
#     Given Admin is on batch where batch status are sorted in ascending order
#     When Admin clicks on Arrow next to batch status
#     Then Admin should see the batch status sorted in Descending order