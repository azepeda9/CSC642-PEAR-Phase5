
# CSC 642 — PEAR | Phase 5

## Facbook — Functional Prototype

Facbook is a student-built, mobile-first functional prototype of a Facebook redesign for older adults. The project focuses on improving accessibility, usability, navigation, privacy awareness, and user confidence when interacting with social media.

Facbook is a local simulation created for an academic project. It is not Facebook or an official Meta product.

## Technologies Used

- HTML5 — Application structure and content
- CSS3 — Interface styling and responsive layout
- Vanilla JavaScript — Application logic and user interactions
- localStorage — Persistent local demo data
- GitHub — Version control and team collaboration
- GitHub Codespaces — Development and testing environment

## Setup Instructions

### Requirements

- A modern web browser
- Python 3 if using the recommended local web server

No external JavaScript packages, database, user account, or API key are required to run the application.

### Running in GitHub Codespaces

1. Open the project repository on GitHub.
2. Select Code and open the Codespaces tab.
3. Create or open a Codespace.
4. Open the terminal.
5. Run the following command:

```bash
python3 -m http.server 8000
```

6. Open forwarded port 8000 in the browser.

### Running Locally

Clone or download the repository and open a terminal in the project directory.

Run:

```bash
python3 -m http.server 8000
```

Open the following address in a web browser:

http://localhost:8000

On Windows, the following command may be used instead:

```bash
py -m http.server 8000
```

The application can also be opened directly through index.html, although using a local web server is recommended for consistent browser storage behavior.

## Implemented Functional User Flows

### 1. Creating a Picture Post

Users can create and publish picture posts using the provided photo gallery.

- Select Create from the header.
- Select Picture post.
- Select one or more photographs.
- View the number of selected photographs.
- Select Next to open the confirmation dialog.
- Select Cancel to return to the gallery without publishing.
- Select Proceed to publish the selected photographs.
- Receive a success confirmation.
- View the published post on the Home page and Profile page.

The Next button is disabled until at least one photograph is selected. Published posts are saved using localStorage and remain available after refreshing the application.

### 2. Editing a Profile and Managing Privacy

Users can modify their personal profile information and control its visibility.

- Navigate to Profile.
- Select Edit Profile.
- Modify the name, biography, and location.
- Enable or disable the Show on Profile privacy setting.
- Select Save Changes.
- Receive a success confirmation.
- View the updated profile information.

Empty or whitespace-only names are rejected. Canceling an edit preserves the previously saved information.

Personal information is hidden by default. The privacy setting controls whether the biography and location appear in the simulated public profile and whether the location appears in the feed.

Profile changes and privacy preferences are saved using localStorage.

### 3. User Search and Profile Viewing

Users can search for mock accounts and view their profiles.

- Navigate to Search.
- Enter a name or username.
- View matching accounts.
- Select an account to open its profile.
- View profile information and example posts.
- Return to the previous search results.
- Clear the search when finished.

Search supports partial names, usernames, and different capitalization. Feedback is displayed when the search field is empty or no matching accounts are found.

Other users' profiles are read-only.

### 4. Interactive Facbook Stories

Users can open and view stories from the Home page.

- Select a story.
- View the account name, photograph, caption, and story progress.
- Navigate using Previous and Next.
- Close the story viewer to return to Home.
- Identify previously viewed stories through their Viewed labels.

Viewed story status is saved using localStorage and remains available after refreshing the application.

Stories do not advance automatically, allowing users to view content at their own pace.

## Settings and Reset Demo

The Profile page replaces the Create button with a Settings button.

The Settings menu provides a Reset Demo option that allows users and presenters to restore the application to its original state.

### Reset Instructions

1. Navigate to Profile.
2. Select Settings in the top-left corner.
3. Select Reset Demo.
4. Review the confirmation dialog.
5. Select Reset to restore the original application state.

Selecting Cancel closes the confirmation dialog without removing saved changes.

Reset Demo restores the following:

- Original profile name, biography, and location
- Default privacy preferences
- Original posts and profile content
- Unviewed story status
- Empty search query
- Empty photo selection
- Default profile tab

After resetting, the application returns to Home and displays a success confirmation.

Reset Demo only removes the application's saved demo data from the current browser. It does not modify project files, the GitHub repository, or other users' saved activity.

## Interface and Accessibility Improvements

The functional prototype incorporates design improvements identified during earlier project phases and usability evaluations.

- Larger, more readable text
- Clearly labeled navigation buttons
- Highlighted active navigation tabs
- Prominent Edit Profile button
- Create button with a circular plus icon and text label
- Messages button with a speech bubble icon and text label
- Settings button with a gear icon and text label
- Shopping basket icon for Marketplace
- Outlined person icon for Profile
- Alerts relocated to the Profile header
- Confirmation dialogs to prevent unintended actions
- Explicit privacy explanations and visibility controls
- User-controlled story navigation
- High-resolution image assets from the team's prototype
- Consistent Facbook branding throughout the application

These improvements are intended to reduce confusion, improve recognition of interface elements, and help older adults interact with the application more confidently.

## Data and Persistence

The application uses mock accounts and local image assets.

Browser localStorage is used to preserve:

- Published picture posts
- Profile information
- Privacy preferences
- Viewed story status

No information is transmitted to a backend server or other users.

Saved information is specific to the browser and website origin. The Reset Demo feature can be used to remove saved application data.

## Project Structure

```text
CSC642-PEAR-Phase5/
├── assets/
├── index.html
├── style.css
├── script.js
├── README.md
└── TESTING.md
```

- assets/ — Local photographs and interface image assets
- index.html — Main application structure
- style.css — Interface styling and responsive design
- script.js — Navigation, interactions, and local data management
- README.md — Project documentation and setup instructions
- TESTING.md — Manual functionality and acceptance tests

## Known Limitations

Facbook is an academic functional prototype rather than a production social media platform.

- Real account registration and authentication are not implemented.
- Real messaging is not implemented.
- Marketplace listings are demonstration content only.
- Video thumbnails are displayed, but video playback is not implemented.
- Real profile sharing is not implemented.
- Picture posts use a predefined local gallery rather than external photo uploads.
- Accounts, stories, alerts, and other example content use mock data.
- The application does not connect to Facebook or external social media services.
- Privacy controls simulate information visibility and are not a production security mechanism.
- Posting confirmation is always enabled rather than being an optional user preference.
- The interface follows the revised prototype but does not reproduce every Figma dimension exactly.

## Development Process

HTML, CSS, and vanilla JavaScript were selected to minimize setup requirements and support straightforward team collaboration.

The initial implementation was AI-assisted using the team's revised prototype screenshots and assignment requirements. The team subsequently reviewed, modified, integrated, and manually tested the application.

GitHub and GitHub Codespaces were used to coordinate development, manage changes, and integrate team contributions.

## Testing

The application is evaluated through manual browser testing of its functional user flows, navigation, visual design, data persistence, and reset behavior.

See TESTING.md for detailed test cases and expected results.

## Repository

https://github.com/azepeda9/CSC642-PEAR-Phase5

## Academic Project

Course: CSC 642

Team: PEAR

Project Phase: Phase 5 — Functional Prototype
