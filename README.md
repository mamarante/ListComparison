# List Comparison Tool

A simple web-based tool to compare old and new lists of followers/following to identify who's new and who was removed.

## Features

- **List Cleaner**: Upload or paste raw unedited lists and clean them with point-and-click deletion
  - Click any line to mark/unmark it for deletion
  - Undo/Redo functionality for accidental deletions
  - Visual feedback with strikethrough and color coding
  - Export cleaned lists for use in comparisons
- **Compare Followers**: Upload old and new followers lists to see who started following you and who unfollowed
- **Compare Following**: Upload old and new following lists to see who you started following and who you unfollowed
- **Export Results**: Download any result list as a .txt file
- **Privacy First**: All processing happens in your browser - no data is uploaded to any server

## How to Use

### 1. Open the App

Simply open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge). No installation or server required.

### 2. Clean Your Raw Lists (Optional)

If you have unedited lists with display names mixed in, use the List Cleaner:

1. **Upload or Paste** your raw list:
   - Click "Choose File" to upload a .txt file, OR
   - Paste your raw text directly into the text area

2. Click **Load List** to load your data into the editor

3. **Click lines to delete them**:
   - Click any line to mark it for deletion (it will show strikethrough and turn red)
   - Click again to unmark it (undo the deletion)
   - Lines marked for deletion will NOT be included in the exported file

4. **Use Undo/Redo** if you make mistakes:
   - Click "↶ Undo" to undo the last deletion/undeletion
   - Click "↷ Redo" to redo an undone action
   - Supports up to 50 undo levels

5. **Export your cleaned list**:
   - Click "Export Cleaned List" to download a .txt file
   - This file will contain only the lines you didn't mark for deletion
   - Use this cleaned file in the comparison sections below

**Tip**: The cleaner shows statistics at the top:
- Total lines in your list
- How many are marked for deletion
- How many will be kept

### 3. Prepare Your Lists

For comparison, you need cleaned lists with **only usernames**, one per line. You can either:
- Use the List Cleaner above to create them, OR
- Manually clean your files beforehand

Cleaned lists should look like this:

```
popeofpizza
darrol_harrison
jane_smith
tech_guru
```

### 4. Compare Followers

1. Click "Choose File" for **Old Followers List** and select your previous followers file
2. Click "Choose File" for **New Followers List** and select your current followers file
3. Click the **Compare Followers** button

The app will show:
- **New Followers**: People who started following you (in new list but not in old list)
- **Lost Followers**: People who unfollowed you (in old list but not in new list)

### 5. Compare Following

1. Click "Choose File" for **Old Following List** and select your previous following file
2. Click "Choose File" for **New Following List** and select your current following file
3. Click the **Compare Following** button

The app will show:
- **New Following**: People you started following (in new list but not in old list)
- **Unfollowed**: People you unfollowed (in old list but not in new list)

### 6. Export Results

Each result card has an **Export** button. Click it to download a .txt file of that specific list. You can save these files for:
- Future comparisons
- Record keeping
- Sharing with others

## Tips

1. **Use the List Cleaner**: If your exported lists have display names mixed in, use the built-in List Cleaner to remove them quickly
2. **Cleaning Strategy**:
   - Lines with spaces are usually display names (like "Matt Amarante")
   - Lines without spaces are usually handles (like "popeofpizza")
   - Lines with emojis are usually display names
3. **Regular Tracking**: Export your cleaned lists periodically and use previous exports as "old" lists for future comparisons
4. **Organization**: Keep exported files organized by date (e.g., `followers_2026-01-15.txt`)
5. **Undo Is Your Friend**: Don't worry about accidentally deleting the wrong line - just click Undo!
6. **Browser Compatibility**: Works in all modern browsers with JavaScript enabled

## How It Works

**List Cleaner:**
1. Loads your raw list from file or paste
2. Displays each line as a clickable item
3. Tracks deletions and maintains undo/redo history
4. Exports only the lines you didn't delete

**List Comparison:**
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
