Feature: Confirm account details with ABR
  The portal checks an organisation's ABN against ABR and offers current registry details for review.
  Users confirm the information and can continue when the lookup service is unavailable.

  Scenario: A new account uses ABR details and signed-in contact information
    Given an active ABR record exists for the account ABN with entity name "NMI Services Pty Ltd"
    And the ABR record includes postal address "10 Example Street"
    And a first-time user is signed in as "newuser@example.com"
    And the user has accepted the terms of use
    And the organisation form is displayed
    Then the current entity name and ABN status are displayed
    And the postal address is offered as a suggestion
    When the user confirms the registered entity name
    And the user accepts the postal address suggestion
    And the user submits the organisation form
    Then the contact form is displayed
    And the signed-in user's contact details are prefilled
    When the user fills in the contact first name "Alex"
    And the user submits the contact form
    Then the completed account dashboard is displayed

  Scenario: An organisation name change requires confirmation
    Given an ABR record has a current entity name different from the saved organisation name
    And the user is signed in as "test@example.com"
    And the user opens organisation 1 for editing
    Then the saved and ABR entity names are shown for review
    When the user confirms the ABR entity name
    And the user submits the account maintenance form
    Then the organisation is saved with the confirmed name and ABN status

  Scenario: A cancelled ABN requires acknowledgement but does not block account creation
    Given a cancelled ABR record exists for the account ABN
    And a first-time user is signed in as "newuser@example.com"
    And the user has accepted the terms of use
    Then a cancelled ABN warning is displayed
    When the user acknowledges the cancelled ABN
    And the user submits the organisation form
    Then the contact form is displayed

  Scenario: Account creation can continue when ABR is unavailable
    Given ABR Lookup is unavailable
    And a first-time user is signed in as "newuser@example.com"
    And the user has accepted the terms of use
    Then the entity name can be entered manually
    When the user enters entity name "NMI Services Pty Ltd"
    And the user submits the organisation form
    Then the contact form is displayed
