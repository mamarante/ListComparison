# List Comparison Tool

A simple web-based tool to compare old and new lists of followers/following to identify who's new and who was removed.

## Features

- **Compare Followers**: Upload old and new followers lists to see who started following you and who unfollowed
- **Compare Following**: Upload old and new following lists to see who you started following and who you unfollowed
- **Export Results**: Download any result list as a .txt file
- **Privacy First**: All processing happens in your browser - no data is uploaded to any server

## How to Use

### 1. Prepare Your Lists

Clean your exported lists so they contain **only usernames**, one per line. Remove any display names, emojis, or extra information. Your files should look like this:

```
popeofpizza
darrol_harrison
jane_smith
tech_guru
```

### 2. Open the App

Simply open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge). No installation or server required.

### 3. Compare Followers

1. Click "Choose File" for **Old Followers List** and select your previous followers file
2. Click "Choose File" for **New Followers List** and select your current followers file
3. Click the **Compare Followers** button

The app will show:
- **New Followers**: People who started following you (in new list but not in old list)
- **Lost Followers**: People who unfollowed you (in old list but not in new list)

### 4. Compare Following

1. Click "Choose File" for **Old Following List** and select your previous following file
2. Click "Choose File" for **New Following List** and select your current following file
3. Click the **Compare Following** button

The app will show:
- **New Following**: People you started following (in new list but not in old list)
- **Unfollowed**: People you unfollowed (in old list but not in new list)

### 5. Export Results

Each result card has an **Export** button. Click it to download a .txt file of that specific list. You can save these files for:
- Future comparisons
- Record keeping
- Sharing with others

## Tips

1. **File Preparation**: Make sure your lists are cleaned before uploading (one username per line, no display names or emojis)
2. **Regular Tracking**: Export your lists periodically and use the previous exports as "old" lists for future comparisons
3. **Organization**: Keep exported files organized by date (e.g., `followers_2026-01-15.txt`)
4. **Browser Compatibility**: Works in all modern browsers with JavaScript enabled

## How It Works

The app:
1. Reads your uploaded text files
2. Splits them into lines, trims whitespace, and normalizes to lowercase
3. Removes duplicates automatically
4. Compares the two lists to find differences
5. Displays who was added (new) and who was removed

## Technical Details

- **100% Client-Side**: All processing happens in your browser using JavaScript
- **No Server Required**: Pure HTML/CSS/JavaScript - just open the file
- **No Data Collection**: Your data never leaves your computer
- **No Dependencies**: No external libraries or frameworks needed

## File Structure

```
ListComparison/
├── index.html      # Main application page
├── app.js          # JavaScript for file processing and comparison
├── styles.css      # Styling for the user interface
└── README.md       # This file
```

## Privacy & Security

This tool processes all data locally in your browser. No information is sent to any server. Your follower/following lists remain completely private on your device.

## Troubleshooting

**App doesn't load:**
- Make sure JavaScript is enabled in your browser
- Try opening the file directly (file:/// protocol should work fine)
- Check browser console for any error messages

**Results look wrong:**
- Ensure your input files are properly cleaned (one username per line)
- Check that files don't have extra blank lines or special characters
- Make sure you're uploading the files in the correct order (old vs new)

**Can't export results:**
- Check that your browser allows downloads
- Try a different browser if downloads are blocked

Enjoy tracking your social media connections!
