
# Facbook — Manual Acceptance Testing

## CSC 642 | Team PEAR | Phase 5

## Testing Overview

This document describes the manual acceptance tests used to evaluate the Facbook functional prototype.

Testing focuses on functional user flows, navigation, interface usability, data persistence, and recovery through the Reset Demo feature.

## Testing Environment

- GitHub Codespaces
- Python 3 local HTTP server
- Modern web browser
- HTML, CSS, and vanilla JavaScript
- Browser localStorage

## Starting the Application

Run the following command from the project directory:

```bash
python3 -m http.server 8000
```

Open forwarded port 8000 in the browser.

For a clean testing environment, navigate to Profile, select Settings, and use Reset Demo.

## Test Result Definitions

- Pass — The expected behavior has been verified.
- Fail — The actual behavior does not match the expected result.
- Pending — The individual test requires explicit verification.

## 1. Picture Posting

| ID | Test case | Expected result | Result |
|---|---|---|---|
| P01 | Select Create | Create menu opens | Pass |
| P02 | Select Picture post | Photo gallery opens | Pass |
| P03 | Open gallery without selecting a photo | Next is disabled | Pass |
| P04 | Select a photograph | Photograph is selected | Pass |
| P05 | Select multiple photographs | Multiple photographs can be selected | Pass |
| P06 | Deselect a photograph | Selection and count are updated | Pass |
| P07 | Select Next | Confirmation dialog appears | Pass |
| P08 | Cancel confirmation | No post is published and selection is preserved | Pass |
| P09 | Select Proceed | Picture post is published | Pass |
| P10 | Complete publishing | Success confirmation appears | Pass |
| P11 | Return to Home | Newly published post appears in the feed | Pass |
| P12 | Open Profile | Published photographs appear in the profile grid | Pass |
| P13 | Refresh the application | Published posts remain available | Pass |

## 2. Profile Editing

| ID | Test case | Expected result | Result |
|---|---|---|---|
| E01 | Open Profile | Profile information is displayed | Pass |
| E02 | Select Edit Profile | Profile editing form opens | Pass |
| E03 | Change profile name | New name can be saved | Pass |
| E04 | Change biography | New biography can be saved | Pass |
| E05 | Change location | New location can be saved | Pass |
| E06 | Select Save Changes | Success confirmation appears | Pass |
| E07 | Reopen Profile | Updated information is displayed | Pass |
| E08 | Cancel editing | Previously saved information remains unchanged | Pass |
| E09 | Submit an empty name | Invalid name is rejected | Pass |
| E10 | Submit a whitespace-only name | Invalid name is rejected | Pass |
| E11 | Refresh the application | Saved profile information remains available | Pass |

## 3. Privacy Controls

| ID | Test case | Expected result | Result |
|---|---|---|---|
| PR01 | Open original profile | Personal information is hidden by default | Pass |
| PR02 | Enable Show on Profile | Personal information becomes visible after saving | Pass |
| PR03 | Disable Show on Profile | Personal information becomes hidden after saving | Pass |
| PR04 | Review privacy explanation | Visibility behavior is clearly explained | Pass |
| PR05 | Refresh the application | Privacy preference remains saved | Pass |

## 4. User Search and Profile Viewing

| ID | Test case | Expected result | Result |
|---|---|---|---|
| S01 | Open Search | Search interface appears | Pass |
| S02 | Search for a name | Matching accounts appear | Pass |
| S03 | Search using a partial name | Relevant accounts appear | Pass |
| S04 | Search using a username | Matching account appears | Pass |
| S05 | Search using different capitalization | Matching accounts appear | Pass |
| S06 | Search for a nonexistent account | No matching accounts message appears | Pass |
| S07 | Leave search field empty | Search instructions appear | Pass |
| S08 | Select a matching account | Correct account profile appears | Pass |
| S09 | View account posts | Example posts are displayed when available | Pass |
| S10 | Return to Search | Previous search query and results remain | Pass |
| S11 | Select Clear search | Search field and results are cleared | Pass |
| S12 | View another user's profile | Profile is read-only | Pass |

## 5. Interactive Stories

| ID | Test case | Expected result | Result |
|---|---|---|---|
| ST01 | Open Home | Available stories are displayed | Pass |
| ST02 | Select a story | Story viewer opens | Pass |
| ST03 | View story content | Name, photograph, and caption appear | Pass |
| ST04 | Select Next | Next story appears | Pass |
| ST05 | Select Previous | Previous story appears | Pass |
| ST06 | View first story | Previous button is disabled | Pass |
| ST07 | View last story | Next button is disabled | Pass |
| ST08 | Review story progress | Current story position is displayed | Pass |
| ST09 | Close story viewer | Application returns to Home | Pass |
| ST10 | View a story | Story is marked as Viewed | Pass |
| ST11 | Refresh the application | Viewed status remains saved | Pass |
| ST12 | Leave a story open | Story does not advance automatically | Pass |

## 6. Settings Menu

| ID | Test case | Expected result | Result |
|---|---|---|---|
| SE01 | Open Home | Create and Messages appear in the header | Pass |
| SE02 | Open Profile | Settings and Alerts appear in the header | Pass |
| SE03 | Select Settings | Settings menu opens | Pass |
| SE04 | View Settings | Reset Demo option is displayed | Pass |
| SE05 | Select Back to profile | Application returns to Profile | Pass |
| SE06 | Open Settings | Profile navigation remains highlighted | Pass |

## 7. Reset Demo

Before testing Reset Demo, publish a picture post, modify the profile, change the privacy setting, view a story, and perform a search.

| ID | Test case | Expected result | Result |
|---|---|---|---|
| R01 | Select Reset Demo | Confirmation dialog appears | Pass |
| R02 | Select Cancel | Saved changes remain unchanged | Pass |
| R03 | Confirm Reset | Demo data is restored to its original state | Pass |
| R04 | Complete reset | Success confirmation appears | Pass |
| R05 | Complete reset | Application returns to Home | Pass |
| R06 | Review Home feed | Newly published posts are removed | Pass |
| R07 | Review profile name | Original name is restored | Pass |
| R08 | Review biography and location | Original values are restored | Pass |
| R09 | Review privacy preference | Personal information is hidden by default | Pass |
| R10 | Review Profile posts | Original profile content remains available | Pass |
| R11 | Review stories | Stories return to their original unviewed state | Pass |
| R12 | Open Search | Previous search query is cleared | Pass |
| R13 | Open picture gallery | No photographs are selected | Pass |
| R14 | Open Profile | Posts is the default profile tab | Pass |
| R15 | Refresh after resetting | Original application state remains restored | Pass |

## 8. Navigation

| ID | Test case | Expected result | Result |
|---|---|---|---|
| N01 | Select Home | Home feed opens | Pass |
| N02 | Select Video | Video feed opens | Pass |
| N03 | Select Search | Search interface opens | Pass |
| N04 | Select Market | Marketplace opens | Pass |
| N05 | Select Profile | Profile opens | Pass |
| N06 | Switch navigation tabs | Correct tab is highlighted | Pass |
| N07 | Select Messages | Messages preview opens | Pass |
| N08 | Select Alerts from Profile | Alerts page opens | Pass |
| N09 | Select Create from Home | Create menu opens | Pass |
| N10 | Select Settings from Profile | Settings menu opens | Pass |

## 9. Interface and Visual Design

| ID | Test case | Expected result | Result |
|---|---|---|---|
| V01 | Review Create button | Circular plus icon and label appear | Pass |
| V02 | Review Messages button | Speech bubble icon and label appear | Pass |
| V03 | Review Settings button | Gear icon and label appear | Pass |
| V04 | Review Market button | Shopping basket icon appears | Pass |
| V05 | Review Profile button | Outlined person icon appears | Pass |
| V06 | Review application branding | Facbook name appears throughout the application | Pass |
| V07 | Review photo gallery | High-resolution photographs load correctly | Pass |
| V08 | Review Home feed | Feed images load correctly | Pass |
| V09 | Review profile images | Profile photographs load correctly | Pass |
| V10 | Review Marketplace | Product images load correctly | Pass |
| V11 | Review Video page | Video thumbnails load correctly | Pass |
| V12 | Review Alerts | Alert profile images load correctly | Pass |
| V13 | Review active navigation | Selected tab is visually distinguishable | Pass |
| V14 | Review Edit Profile | Edit Profile button is prominent | Pass |
| V15 | Review confirmation dialogs | Dialog text and actions are readable | Pass |
| V16 | Test narrow mobile viewport | Interface remains readable and usable | Pass |
| V17 | Test keyboard navigation | Interactive elements can be accessed by keyboard | Pass |
| V18 | Review focus indicators | Keyboard focus remains visible | Pass |
| V19 | Press Escape in confirmation dialog | Dialog closes without performing the action | Pass |

## 10. Code Validation

Run the following commands in the project terminal:

```bash
node --check script.js
git diff --check
git status
```

| ID | Test case | Expected result | Result |
|---|---|---|---|
| C01 | JavaScript syntax check | No syntax errors | Pass |
| C02 | Git whitespace check | No whitespace errors | Pass |
| C03 | Review browser console | No unexpected JavaScript errors | Pass |
| C04 | Verify GitHub synchronization | Local and remote branches are synchronized | Pass |
| C05 | Verify repository contents | Required project files are present | Pass |

## 11. Regression Testing

After modifying the application, verify that previously implemented functionality continues to work.

| ID | Test case | Expected result | Result |
|---|---|---|---|
| RG01 | Publish a picture post | Posting remains functional | Pass |
| RG02 | Edit profile information | Profile editing remains functional | Pass |
| RG03 | Modify privacy preferences | Privacy controls remain functional | Pass |
| RG04 | Search for an account | Search remains functional | Pass |
| RG05 | View another account | Profile viewing remains functional | Pass |
| RG06 | Open stories | Story viewing remains functional | Pass |
| RG07 | Navigate between pages | Navigation remains functional | Pass |
| RG08 | Reset the application | Reset Demo remains functional | Pass |


## Testing Summary

Final manual acceptance testing was completed on December 16, 2026.

All seven final testing groups passed successfully:

- Picture posting
- Profile editing and privacy controls
- User search and profile viewing
- Interactive stories
- Settings and Reset Demo
- Accessibility and responsive layout
- Browser console and final code validation

All four major functional user flows were verified successfully.

Data persistence was verified by refreshing the application after publishing posts, modifying profile information, changing privacy preferences, and viewing stories.

Reset Demo successfully restored the original application state and removed saved demo activity.

Keyboard navigation, visible focus indicators, dialog cancellation, and simulated mobile layout were tested successfully.

JavaScript syntax validation and Git whitespace checks passed without errors.

During browser console testing, a cross-origin security message involving GitHub Codespaces authentication appeared. The console was cleared and application functionality was retested. No additional errors appeared during testing, and no application functionality was affected.

No unresolved functional defects were identified during the final manual acceptance tests.


## Known Testing Limitations

- Testing is primarily manual.
- No automated browser testing framework is included.
- The application uses mock accounts and local data.
- Production authentication, security, and backend integration are outside the project scope.
- Comprehensive cross-browser and device testing has not been documented.
