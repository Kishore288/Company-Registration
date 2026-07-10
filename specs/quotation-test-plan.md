# Quotation Creation Test Plan

## Application Overview

Test plan for the quotation workflow in the KBZMS UAT application at https://kbzms-iuat.kgisl.com/#/auth/login. The plan covers authentication, navigation to the Quotation screen through the global search bar, and creating a new quotation for a motor policy from a fresh authenticated session.

## Preconditions

- Application URL: https://kbzms-iuat.kgisl.com/#/auth/login
- Username: ADMIN
- Password: Admin@123
- User has access to the Quotation module in the UAT environment.
- Test starts from a fresh browser session unless otherwise stated.

## Test Scenarios

### 1. Login and access the Quotation module

**Seed:** `tests/seed.spec.ts`

#### 1.1. User can sign in and reach the main dashboard

**File:** `tests/quotation.spec.ts`

**Steps:**
  1. Open the login page.
    - expect: The login screen loads successfully and shows the username and password fields.
  2. Enter the provided credentials and click Sign In.
    - expect: The user is authenticated successfully and lands on the dashboard.
  3. Confirm the dashboard is displayed with the main header and global search control.
    - expect: The application is fully loaded and the user is signed in.

#### 1.2. User can navigate to the Quotation screen via the global search bar

**File:** `tests/quotation.spec.ts`

**Steps:**
  1. In the header, use the global search bar.
  2. Type “Quotation” and select the matching result for “Transaction > Quotation”.
    - expect: The Quotation screen opens successfully.
    - expect: The user is taken to the quotation listing or quotation management page without a blank screen or navigation error.

### 2. Create a new quotation for a motor policy

#### 2.1. User can open the create quotation flow

**File:** `tests/quotation.spec.ts`

**Steps:**
  1. From the Quotation screen, locate and click the action to create a new quotation.
    - expect: The create quotation form or wizard opens.
    - expect: The screen shows the relevant quotation creation controls and sections.
  2. Confirm the form is ready for data entry.
    - expect: The page is not blocked by loading errors and the primary fields are visible and interactive.

#### 2.2. User can create a quotation for the motor policy

**File:** `tests/quotation.spec.ts`

**Steps:**
  1. Select or enter the motor policy context, including the policy type or product relevant to motor coverage.
    - expect: The selection is accepted and the relevant form fields become available.
  2. Complete the required quotation details for the motor policy, such as customer, vehicle, coverage, premium-related fields, and any mandatory business fields.
    - expect: The form accepts the entered values without resetting or freezing.
  3. Review the entered data and click the action that saves/submits the quotation.
    - expect: The quotation is created successfully.
    - expect: The user sees a success confirmation, redirect, or quotation reference/record confirmation.

### 3. Validation and error handling

#### 3.1. Required fields are validated before submission

**File:** `tests/quotation.spec.ts`

**Steps:**
  1. Open the create quotation screen and leave mandatory fields empty.
    - expect: The system blocks submission and shows relevant validation messages.
  2. Enter incomplete or invalid values in required fields.
    - expect: The form highlights the issue and prevents quotation creation until the data is corrected.

#### 3.2. User can cancel or close the quotation creation flow

**File:** `tests/quotation.spec.ts`

**Steps:**
  1. Open the create quotation form and enter partial information.
  2. Click Close, Cancel, or Back as available.
    - expect: The user is returned safely to the previous screen or prompted with a confirmation step, depending on application behavior.
    - expect: No unintended quotation record is created without confirmation.

## Success Criteria

- The user can log in successfully with the provided credentials.
- The user can navigate to the Quotation module through the search bar.
- The user can start the create quotation flow and successfully create a quotation for a motor policy.
- The system displays clear validation feedback when required information is missing or invalid.
- The user can cancel the flow without creating an unintended record.
