Feature: Swag Labs Login Functionality

  @smoke @login
  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I login with "standard_user" and "secret_sauce"
    Then I should see the inventory page

  @regression @negative
  Scenario Outline: Failed login attempts
    Given I am on the login page
    When I login with "<username>" and "<password>"
    Then I should see the error message "<error_message>"

    Examples:
      | username        | password     | error_message                                               |
      | locked_out_user | secret_sauce | Epic sadface: Sorry, this user has been locked out.Error         |
      | invalid_user    | wrong_pass   | Epic sadface: Username and password do not match any user in this service |