Feature: Login
  As a user
  I want to authenticate to the system
  So that I can access the main dashboard

  Scenario: Login with valid credentials
    Given I am on the login page
    When I fill in the 'username' field with "testuser"
    And I fill in the 'password' field with "password123"
    And I click the "Entrar" button
    Then I should be redirected to the main dashboard page