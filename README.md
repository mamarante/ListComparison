# Followers/Following Comparison Tool

A web-based tool to analyze and compare your social media followers and following lists. This tool helps you identify new followers, mutual followers, and track changes over time.

## Features

- **Upload and Clean Lists**: Upload .txt files of followers and following lists. The tool automatically removes display names (entries with spaces) and keeps only usernames/handles.

- **Current Analysis**:
  - View cleaned followers and following lists
  - Identify mutual followers (people who follow you AND you follow back)
  - Find users you follow but who don't follow you back
  - Find users who follow you but you don't follow back

- **Historical Comparison**:
  - Compare current lists with previous versions
  - Identify new followers
  - Identify lost followers (unfollowed you)
  - Track who you recently followed
  - Track who you recently unfollowed

- **Export Results**: Export any list as a cleaned .txt file for future comparisons or record-keeping.

## How to Use

### 1. Getting Your Follower/Following Lists

Many social media platforms export follower/following lists in a format that alternates between handles and display names. The files typically look like this:

```
popeofpizza
Matt Amarante
darrol_harrison
Darrol Harrison
jane_smith
Jane Smith
tech_guru
someuser
someuser
emoji_user
Cool User 😎
```

The tool will automatically clean these lists by:
- **Removing display names**: Lines with spaces (like "Matt Amarante" or "Jane Smith") are filtered out
- **Removing emoji-containing entries**: Lines with emojis (like "Cool User 😎") are filtered out, since handles cannot contain emojis
- **Removing duplicates**: Some users have their handle as their display name, so duplicates are automatically removed
- **Keeping only valid handles**: Only lines without spaces or emojis (like "popeofpizza", "darrol_harrison") are kept

Note: Some users don't have display names, so the tool intelligently identifies which lines are handles vs display names rather than assuming a strict alternating pattern.

### 2. Running the Application

1. Open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge)
2. No server or installation required - it runs entirely in your browser

### 3. Uploading Files

**Required Files:**
- **Followers List**: Your current followers .txt file
- **Following List**: Your current following .txt file

**Optional Files (for comparison):**
- **Previous Followers**: A previous version of your followers list
- **Previous Following**: A previous version of your following list

### 4. Analyzing Results

Click the "Analyze Lists" button to process your files. The tool will display:

#### Current Lists Section
- **Current Followers**: Cleaned list of all your current followers
- **Current Following**: Cleaned list of all users you're currently following

#### Relationship Analysis
- **Mutual Followers**: Users who follow you AND you follow back (highlighted)
- **You Follow (Not Following Back)**: Users you follow but who don't follow you
- **Following You (You Don't Follow)**: Users who follow you but you don't follow back

#### Change Detection (if previous lists uploaded)
- **New Followers**: Users who recently started following you (highlighted)
- **Lost Followers**: Users who unfollowed you
- **New Following**: Users you recently followed (highlighted)
- **Unfollowed**: Users you recently unfollowed

### 5. Exporting Lists

Each result card has an "Export List" button that downloads a cleaned .txt file. These exported files can be:
- Used as "previous" lists in future comparisons
- Kept as historical records
- Imported into other tools

## Tips

1. **Regular Monitoring**: Export your cleaned followers and following lists regularly to track changes over time
2. **File Organization**: Keep your exported files organized by date (e.g., `followers_2026-01-12.txt`)
3. **Privacy**: All processing happens in your browser - no data is uploaded to any server
4. **Format Flexibility**: The tool handles various text file formats as long as usernames are on separate lines

## Technical Details

- **Client-Side Processing**: All file processing happens in your browser using JavaScript
- **No Server Required**: Pure HTML/CSS/JavaScript application
- **No Data Collection**: Your data never leaves your computer
- **Browser Compatibility**: Works in all modern browsers

## Example Workflow

1. Week 1: Upload followers.txt and following.txt, analyze, export cleaned versions
2. Week 2: Upload new followers.txt and following.txt as "current", upload Week 1 exports as "previous"
3. Review who's new, who unfollowed, and track your mutual followers
4. Export Week 2 cleaned lists for next week's comparison
5. Repeat weekly or whenever you want to track changes

## File Structure

```
ListComparison/
├── index.html      # Main application page
├── app.js          # JavaScript logic for file processing and analysis
├── styles.css      # Styling for the user interface
└── README.md       # This file
```

## Support

This tool processes standard text files with one username per line. If you encounter issues:
- Ensure files are .txt format
- Check that usernames are on separate lines
- Verify files aren't corrupted or empty

Enjoy tracking your social media connections!
