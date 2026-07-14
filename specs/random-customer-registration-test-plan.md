# Random Customer Registration Test Plan

## Application Overview

This test plan covers creating a new random customer through the Customer/Company registration screen in the KBZMS UAT application.

- Application URL: https://kbzms-iuat.kgisl.com/#/general/registration/customer-reg/create-new-customer
- Username: ADMIN
- Password: Admin@123

## Preconditions

- A fresh browser session is used for each test run.
- The user has access to the Customer/Company registration module.
- The target screen is reachable after login.

## Test Scenario

### 1. Login and open the customer registration screen

**Seed:** `tests/seed.spec.ts`

**File:** `tests/create-customer.spec.ts`

**Steps:**
  1. Open the login page and sign in with the provided credentials.
    - expect: The user is authenticated successfully and lands on the main dashboard.
  2. Navigate to Registration > Customer/Company.
    - expect: The Customer/Company registration module is displayed.
  3. Open the create-new-customer flow from the Customer/Company screen.
    - expect: The create customer form opens without errors.

### 2. Create a new random customer with all mandatory fields

**File:** `tests/create-customer.spec.ts`

**Steps:**
  1. Generate unique random values for the mandatory customer fields, for example:
    - Customer type
    - Full name or first/last name
    - Identification code
    - Identification number
    - Gender
    - Date of birth
    - Status
    - Contact code and contact value
    - Address details such as street, country, and township
    - expect: The generated values are unique for each test run and suitable for form submission.
  2. Fill all mandatory fields in the Basic Details section.
    - expect: The form accepts the entered values and does not reset them unexpectedly.
  3. Move to the Contact Details section and enter a valid contact method.
    - expect: The contact information is accepted and the tab switches correctly.
  4. Move to the Address Details section and enter the required address information.
    - expect: The address details are accepted and saved in the form state.
  5. Click Save.
    - expect: The customer is created successfully.
    - expect: The application shows a success state, confirmation message, redirect, or a visible new customer record.

### 3. Validate required fields before save

**File:** `tests/create-customer.spec.ts`

**Steps:**
  1. Open a new customer form.
  2. Leave one or more mandatory fields empty.
  3. Click Save.
    - expect: The system blocks submission and shows validation messages for the missing mandatory fields.

### 4. Verify save and record creation

**File:** `tests/create-customer.spec.ts`

**Steps:**
  1. After saving the newly created customer, verify that the system shows the created record or returns to a customer list with the new customer visible.
    - expect: The newly created customer is present in the system after save.

## Success Criteria

- The user can log in successfully with the provided credentials.
- The user can open the Customer/Company registration create-new-customer screen.
- The user can fill all mandatory fields with random unique data.
- The customer is successfully saved without validation errors.
- The created customer is visible in the application after submission.
